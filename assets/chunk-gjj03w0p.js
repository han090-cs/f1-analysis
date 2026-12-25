import{n,r,e}from"./main-7hsk9fax.js";var ld=1,cd=2;var hd=0,Ua=1,Un=2;var Ha=2;var ud=4;var Ps=1000,dd=1001,fd=1002,bc=1003,pd=1004;var md=1005;var Oi=1006,gd=1007;var cs=1008;var yd=2300,Ec=2301;var _d=0,Ba=1,go=2;var Hn="srgb",wi="srgb-linear";class Is{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,so=Math.PI/180,mr=180/Math.PI;function si(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(In[t&255]+In[t>>8&255]+In[t>>16&255]+In[t>>24&255]+"-"+In[i&255]+In[i>>8&255]+"-"+In[i>>16&15|64]+In[i>>24&255]+"-"+In[s&63|128]+In[s>>8&255]+"-"+In[s>>16&255]+In[s>>24&255]+In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]).toLowerCase()}function _n(t,i,s){return Math.max(i,Math.min(s,t))}function Sc(t,i){return(t%i+i)%i}function Mp(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function vp(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function ro(t,i,s){return(1-s)*t+s*i}function bp(t,i,s,o){return ro(t,i,1-Math.exp(-s*o))}function Ep(t,i=1){return i-Math.abs(Sc(t,i*2)-i)}function Sp(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function wp(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function Tp(t,i){return t+Math.floor(Math.random()*(i-t+1))}function Rp(t,i){return t+Math.random()*(i-t)}function Ap(t){return t*(0.5-Math.random())}function Cp(t){if(t!==void 0)qh=t;let i=qh+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function Pp(t){return t*so}function Ip(t){return t*mr}function Lp(t){return(t&t-1)===0&&t!==0}function Fp(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Dp(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Np(t,i,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((i+o)/2),f=c((i+o)/2),m=l((i-o)/2),p=c((i-o)/2),x=l((o-i)/2),M=c((o-i)/2);switch(a){case"XYX":t.set(h*f,u*m,u*p,h*d);break;case"YZY":t.set(u*p,h*f,u*m,h*d);break;case"ZXZ":t.set(u*m,u*p,h*f,h*d);break;case"XZX":t.set(h*f,u*M,u*x,h*d);break;case"YXY":t.set(u*x,h*f,u*M,h*d);break;case"ZYZ":t.set(u*M,u*x,h*f,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function mi(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Qt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var xd={DEG2RAD:so,RAD2DEG:mr,generateUUID:si,clamp:_n,euclideanModulo:Sc,mapLinear:Mp,inverseLerp:vp,lerp:ro,damp:bp,pingpong:Ep,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Rp,randFloatSpread:Ap,seededRandom:Cp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Lp,ceilPowerOfTwo:Fp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Np,normalize:Qt,denormalize:mi};class Pe{constructor(t=0,i=0){Pe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(_n(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(t,i,s,o,a,l,c,h,u){if(Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u)}set(t,i,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=i,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],f=s[7],m=s[2],p=s[5],x=s[8],M=o[0],E=o[3],_=o[6],y=o[1],C=o[4],b=o[7],w=o[2],Y=o[5],P=o[8];return a[0]=l*M+c*y+h*w,a[3]=l*E+c*C+h*Y,a[6]=l*_+c*b+h*P,a[1]=u*M+d*y+f*w,a[4]=u*E+d*C+f*Y,a[7]=u*_+d*b+f*P,a[2]=m*M+p*y+x*w,a[5]=m*E+p*C+x*Y,a[8]=m*_+p*b+x*P,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return i*l*d-i*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=d*l-c*u,m=c*h-d*a,p=u*a-l*h,x=i*f+s*m+o*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(o*u-d*s)*M,t[2]=(c*s-o*l)*M,t[3]=m*M,t[4]=(d*i-o*h)*M,t[5]=(o*a-c*i)*M,t[6]=p*M,t[7]=(s*h-u*i)*M,t[8]=(l*i-s*a)*M,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+i,0,0,1),this}scale(t,i){return this.premultiply(Ul.makeScale(t,i)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,i){return this.premultiply(Ul.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Ul=new Pt;function Md(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function ho(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Op(){let t=ho("canvas");return t.style.display="block",t}var Zh={};function no(t){if(t in Zh)return;Zh[t]=!0,console.warn(t)}function Up(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Hp(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function Bp(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var Ut={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Ni(t.r),t.g=Ni(t.g),t.b=Ni(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=pr(t.r),t.g=pr(t.g),t.b=pr(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ni(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function pr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Kh=[0.64,0.33,0.3,0.6,0.15,0.06],$h=[0.2126,0.7152,0.0722],Jh=[0.3127,0.329],jh=new Pt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Qh=new Pt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Ut.define({["srgb-linear"]:{primaries:Kh,whitePoint:Jh,transfer:"linear",toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:$h,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Kh,whitePoint:Jh,transfer:"srgb",toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:$h,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Zs;class vd{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(Zs===void 0)Zs=ho("canvas");Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=Zs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=ho("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Ni(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Ni(i[s]/255)*255);else i[s]=Ni(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var kp=0;class wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Hl(o[l].image));else a.push(Hl(o[l]))}else a=Hl(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function Hl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return vd.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var zp=0;class pn extends Is{constructor(t=pn.DEFAULT_IMAGE,i=pn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=pn.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=si(),this.name="",this.source=new wc(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=300;pn.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,i=0,s=0,o=1){Yt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],f=h[8],m=h[1],p=h[5],x=h[9],M=h[2],E=h[6],_=h[10];if(Math.abs(d-m)<0.01&&Math.abs(f-M)<0.01&&Math.abs(x-E)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(f+M)<0.1&&Math.abs(x+E)<0.1&&Math.abs(u+p+_-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let C=(u+1)/2,b=(p+1)/2,w=(_+1)/2,Y=(d+m)/4,P=(f+M)/4,H=(x+E)/4;if(C>b&&C>w)if(C<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(C),o=Y/s,a=P/s;else if(b>w)if(b<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(b),s=Y/o,a=H/o;else if(w<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(w),s=P/a,o=H/a;return this.set(s,o,a,i),this}let y=Math.sqrt((E-x)*(E-x)+(f-M)*(f-M)+(m-d)*(m-d));if(Math.abs(y)<0.001)y=1;return this.x=(E-x)/y,this.y=(f-M)/y,this.z=(m-d)/y,this.w=Math.acos((u+p+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bd extends Is{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Yt(0,0,t,i),this.scissorTest=!1,this.viewport=new Yt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new pn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new wc(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class os extends bd{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class Tc extends pn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends pn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],f=s[o+3],m=a[l+0],p=a[l+1],x=a[l+2],M=a[l+3];if(c===0){t[i+0]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f;return}if(c===1){t[i+0]=m,t[i+1]=p,t[i+2]=x,t[i+3]=M;return}if(f!==M||h!==m||u!==p||d!==x){let E=1-c,_=h*m+u*p+d*x+f*M,y=_>=0?1:-1,C=1-_*_;if(C>Number.EPSILON){let w=Math.sqrt(C),Y=Math.atan2(w,_*y);E=Math.sin(E*Y)/w,c=Math.sin(c*Y)/w}let b=c*y;if(h=h*E+m*b,u=u*E+p*b,d=d*E+x*b,f=f*E+M*b,E===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+f*f);h*=w,u*=w,d*=w,f*=w}}t[i]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f}static multiplyQuaternionsFlat(t,i,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],f=a[l],m=a[l+1],p=a[l+2],x=a[l+3];return t[i]=c*x+d*f+h*p-u*m,t[i+1]=h*x+d*m+u*f-c*p,t[i+2]=u*x+d*p+c*m-h*f,t[i+3]=d*x-c*f-h*m-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),f=c(a/2),m=h(s/2),p=h(o/2),x=h(a/2);switch(l){case"XYZ":this._x=m*d*f+u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f-m*p*x;break;case"YXZ":this._x=m*d*f+u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f+m*p*x;break;case"ZXY":this._x=m*d*f-u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f-m*p*x;break;case"ZYX":this._x=m*d*f-u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f+m*p*x;break;case"YZX":this._x=m*d*f+u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f-m*p*x;break;case"XZY":this._x=m*d*f-u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10],m=s+c+f;if(m>0){let p=0.5/Math.sqrt(m+1);this._w=0.25/p,this._x=(d-h)*p,this._y=(a-u)*p,this._z=(l-o)*p}else if(s>c&&s>f){let p=2*Math.sqrt(1+s-c-f);this._w=(d-h)/p,this._x=0.25*p,this._y=(o+l)/p,this._z=(a+u)/p}else if(c>f){let p=2*Math.sqrt(1+c-s-f);this._w=(a-u)/p,this._x=(o+l)/p,this._y=0.25*p,this._z=(h+d)/p}else{let p=2*Math.sqrt(1+f-s-c);this._w=(l-o)/p,this._x=(a+u)/p,this._y=(h+d)/p,this._z=0.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=i;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-i;return this._w=p*l+i*this._w,this._x=p*s+i*this._x,this._y=p*o+i*this._y,this._z=p*a+i*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),f=Math.sin((1-i)*d)/u,m=Math.sin(i*d)/u;return this._w=l*f+this._w*m,this._x=s*f+this._x*m,this._y=o*f+this._y*m,this._z=a*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,i=0,s=0){B.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(eu.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*i-a*o),f=2*(a*s-l*i);return this.x=i+h*u+l*f-c*d,this.y=s+h*d+c*u-a*f,this.z=o+h*f+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=i;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(_n(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Bl=new B,eu=new Bn;class Gn{constructor(t=new B(1/0,1/0,1/0),i=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(di.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(di.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=di.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,di);else di.fromBufferAttribute(a,l);di.applyMatrix4(t.matrixWorld),this.expandByPoint(di)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Qo.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();Qo.copy(s.boundingBox)}Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),ea.subVectors(this.max,Xr),Ks.subVectors(t.a,Xr),$s.subVectors(t.b,Xr),Js.subVectors(t.c,Xr),ji.subVectors($s,Ks),Qi.subVectors(Js,$s),Ms.subVectors(Ks,Js);let i=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];if(!kl(i,Ks,$s,Js,ea))return!1;if(i=[1,0,0,0,1,0,0,0,1],!kl(i,Ks,$s,Js,ea))return!1;return ta.crossVectors(ji,Qi),i=[ta.x,ta.y,ta.z],kl(i,Ks,$s,Js,ea)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(di).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Ci=[new B,new B,new B,new B,new B,new B,new B,new B],di=new B,Qo=new Gn,Ks=new B,$s=new B,Js=new B,ji=new B,Qi=new B,Ms=new B,Xr=new B,ea=new B,ta=new B,vs=new B;function kl(t,i,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){vs.fromArray(t,l);let h=a.x*Math.abs(vs.x)+a.y*Math.abs(vs.y)+a.z*Math.abs(vs.z),u=i.dot(vs),d=s.dot(vs),f=o.dot(vs);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>h)return!1}return!0}var Gp=new Gn,Yr=new B,zl=new B;class oi{constructor(t=new B,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else Gp.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let i=Yr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(Yr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(zl)),this.expandByPoint(Yr.copy(t.center).sub(zl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Pi=new B,Gl=new B,na=new B,es=new B,Wl=new B,ia=new B,Vl=new B;class yo{constructor(t=new B,i=new B(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Pi.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return Pi.copy(this.origin).addScaledVector(this.direction,i),Pi.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){Gl.copy(t).add(i).multiplyScalar(0.5),na.copy(i).sub(t).normalize(),es.copy(this.origin).sub(Gl);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(na),c=es.dot(this.direction),h=-es.dot(na),u=es.lengthSq(),d=Math.abs(1-l*l),f,m,p,x;if(d>0)if(f=l*h-c,m=l*c-h,x=a*d,f>=0)if(m>=-x)if(m<=x){let M=1/d;f*=M,m*=M,p=f*(f+l*m+2*c)+m*(l*f+m+2*h)+u}else m=a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else m=-a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else if(m<=-x)f=Math.max(0,-(-l*a+c)),m=f>0?-a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else if(m<=x)f=0,m=Math.min(Math.max(-a,-h),a),p=m*(m+2*h)+u;else f=Math.max(0,-(l*a+c)),m=f>0?a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else m=l>0?-a:a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,f);if(o)o.copy(Gl).addScaledVector(na,m);return p}intersectSphere(t,i){Pi.subVectors(t.center,this.origin);let s=Pi.dot(this.direction),o=Pi.dot(Pi)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,i);return this.at(c,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(f>=0)c=(t.min.z-m.z)*f,h=(t.max.z-m.z)*f;else c=(t.max.z-m.z)*f,h=(t.min.z-m.z)*f;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,i,s,o,a){Wl.subVectors(i,t),ia.subVectors(s,t),Vl.crossVectors(Wl,ia);let l=this.direction.dot(Vl),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;es.subVectors(this.origin,t);let h=c*this.direction.dot(ia.crossVectors(es,ia));if(h<0)return null;let u=c*this.direction.dot(Wl.cross(es));if(u<0)return null;if(h+u>l)return null;let d=-c*es.dot(Vl);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E){if(At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E)}set(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E){let _=this.elements;return _[0]=t,_[4]=i,_[8]=s,_[12]=o,_[1]=a,_[5]=l,_[9]=c,_[13]=h,_[2]=u,_[6]=d,_[10]=f,_[14]=m,_[3]=p,_[7]=x,_[11]=M,_[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/js.setFromMatrixColumn(t,0).length(),a=1/js.setFromMatrixColumn(t,1).length(),l=1/js.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let m=l*d,p=l*f,x=c*d,M=c*f;i[0]=h*d,i[4]=-h*f,i[8]=u,i[1]=p+x*u,i[5]=m-M*u,i[9]=-c*h,i[2]=M-m*u,i[6]=x+p*u,i[10]=l*h}else if(t.order==="YXZ"){let m=h*d,p=h*f,x=u*d,M=u*f;i[0]=m+M*c,i[4]=x*c-p,i[8]=l*u,i[1]=l*f,i[5]=l*d,i[9]=-c,i[2]=p*c-x,i[6]=M+m*c,i[10]=l*h}else if(t.order==="ZXY"){let m=h*d,p=h*f,x=u*d,M=u*f;i[0]=m-M*c,i[4]=-l*f,i[8]=x+p*c,i[1]=p+x*c,i[5]=l*d,i[9]=M-m*c,i[2]=-l*u,i[6]=c,i[10]=l*h}else if(t.order==="ZYX"){let m=l*d,p=l*f,x=c*d,M=c*f;i[0]=h*d,i[4]=x*u-p,i[8]=m*u+M,i[1]=h*f,i[5]=M*u+m,i[9]=p*u-x,i[2]=-u,i[6]=c*h,i[10]=l*h}else if(t.order==="YZX"){let m=l*h,p=l*u,x=c*h,M=c*u;i[0]=h*d,i[4]=M-m*f,i[8]=x*f+p,i[1]=f,i[5]=l*d,i[9]=-c*d,i[2]=-u*d,i[6]=p*f+x,i[10]=m-M*f}else if(t.order==="XZY"){let m=l*h,p=l*u,x=c*h,M=c*u;i[0]=h*d,i[4]=-f,i[8]=u*d,i[1]=m*f+M,i[5]=l*d,i[9]=p*f-x,i[2]=x*f-p,i[6]=c*d,i[10]=M*f+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,Vp)}lookAt(t,i,s){let o=this.elements;if(Kn.subVectors(t,i),Kn.lengthSq()===0)Kn.z=1;if(Kn.normalize(),ts.crossVectors(s,Kn),ts.lengthSq()===0){if(Math.abs(s.z)===1)Kn.x+=0.0001;else Kn.z+=0.0001;Kn.normalize(),ts.crossVectors(s,Kn)}return ts.normalize(),sa.crossVectors(Kn,ts),o[0]=ts.x,o[4]=sa.x,o[8]=Kn.x,o[1]=ts.y,o[5]=sa.y,o[9]=Kn.y,o[2]=ts.z,o[6]=sa.z,o[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],f=s[5],m=s[9],p=s[13],x=s[2],M=s[6],E=s[10],_=s[14],y=s[3],C=s[7],b=s[11],w=s[15],Y=o[0],P=o[4],H=o[8],q=o[12],I=o[1],F=o[5],X=o[9],z=o[13],fe=o[2],R=o[6],de=o[10],j=o[14],xe=o[3],ce=o[7],Ve=o[11],We=o[15];return a[0]=l*Y+c*I+h*fe+u*xe,a[4]=l*P+c*F+h*R+u*ce,a[8]=l*H+c*X+h*de+u*Ve,a[12]=l*q+c*z+h*j+u*We,a[1]=d*Y+f*I+m*fe+p*xe,a[5]=d*P+f*F+m*R+p*ce,a[9]=d*H+f*X+m*de+p*Ve,a[13]=d*q+f*z+m*j+p*We,a[2]=x*Y+M*I+E*fe+_*xe,a[6]=x*P+M*F+E*R+_*ce,a[10]=x*H+M*X+E*de+_*Ve,a[14]=x*q+M*z+E*j+_*We,a[3]=y*Y+C*I+b*fe+w*xe,a[7]=y*P+C*F+b*R+w*ce,a[11]=y*H+C*X+b*de+w*Ve,a[15]=y*q+C*z+b*j+w*We,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],f=t[6],m=t[10],p=t[14],x=t[3],M=t[7],E=t[11],_=t[15];return x*(+a*h*f-o*u*f-a*c*m+s*u*m+o*c*p-s*h*p)+M*(+i*h*p-i*u*m+a*l*m-o*l*p+o*u*d-a*h*d)+E*(+i*u*f-i*c*p-a*l*f+s*l*p+a*c*d-s*u*d)+_*(-o*c*d-i*h*f+i*c*m+o*l*f-s*l*m+s*h*d)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=t[9],m=t[10],p=t[11],x=t[12],M=t[13],E=t[14],_=t[15],y=f*E*u-M*m*u+M*h*p-c*E*p-f*h*_+c*m*_,C=x*m*u-d*E*u-x*h*p+l*E*p+d*h*_-l*m*_,b=d*M*u-x*f*u+x*c*p-l*M*p-d*c*_+l*f*_,w=x*f*h-d*M*h-x*c*m+l*M*m+d*c*E-l*f*E,Y=i*y+s*C+o*b+a*w;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/Y;return t[0]=y*P,t[1]=(M*m*a-f*E*a-M*o*p+s*E*p+f*o*_-s*m*_)*P,t[2]=(c*E*a-M*h*a+M*o*u-s*E*u-c*o*_+s*h*_)*P,t[3]=(f*h*a-c*m*a-f*o*u+s*m*u+c*o*p-s*h*p)*P,t[4]=C*P,t[5]=(d*E*a-x*m*a+x*o*p-i*E*p-d*o*_+i*m*_)*P,t[6]=(x*h*a-l*E*a-x*o*u+i*E*u+l*o*_-i*h*_)*P,t[7]=(l*m*a-d*h*a+d*o*u-i*m*u-l*o*p+i*h*p)*P,t[8]=b*P,t[9]=(x*f*a-d*M*a-x*s*p+i*M*p+d*s*_-i*f*_)*P,t[10]=(l*M*a-x*c*a+x*s*u-i*M*u-l*s*_+i*c*_)*P,t[11]=(d*c*a-l*f*a-d*s*u+i*f*u+l*s*p-i*c*p)*P,t[12]=w*P,t[13]=(d*M*o-x*f*o+x*s*m-i*M*m-d*s*E+i*f*E)*P,t[14]=(x*c*o-l*M*o-x*s*h+i*M*h+l*s*E-i*c*E)*P,t[15]=(l*f*o-d*c*o+d*s*h-i*f*h-l*s*m+i*c*m)*P,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=i,u=a+a,d=l+l,f=c+c,m=a*u,p=a*d,x=a*f,M=l*d,E=l*f,_=c*f,y=h*u,C=h*d,b=h*f,{x:w,y:Y,z:P}=s;return o[0]=(1-(M+_))*w,o[1]=(p+b)*w,o[2]=(x-C)*w,o[3]=0,o[4]=(p-b)*Y,o[5]=(1-(m+_))*Y,o[6]=(E+y)*Y,o[7]=0,o[8]=(x+C)*P,o[9]=(E-y)*P,o[10]=(1-(m+M))*P,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=js.set(o[0],o[1],o[2]).length(),l=js.set(o[4],o[5],o[6]).length(),c=js.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],fi.copy(this);let u=1/a,d=1/l,f=1/c;return fi.elements[0]*=u,fi.elements[1]*=u,fi.elements[2]*=u,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,i.setFromRotationMatrix(fi),s.x=a,s.y=l,s.z=c,this}makePerspective(t,i,s,o,a,l,c=2000){let h=this.elements,u=2*a/(i-t),d=2*a/(s-o),f=(i+t)/(i-t),m=(s+o)/(s-o),p,x;if(c===2000)p=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(c===2001)p=-l/(l-a),x=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,s,o,a,l,c=2000){let h=this.elements,u=1/(i-t),d=1/(s-o),f=1/(l-a),m=(i+t)*u,p=(s+o)*d,x,M;if(c===2000)x=(l+a)*f,M=-2*f;else if(c===2001)x=a*f,M=-1*f;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=M,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var js=new B,fi=new At,Wp=new B(0,0,0),Vp=new B(1,1,1),ts=new B,sa=new B,Kn=new B,tu=new At,nu=new Bn;class ri{constructor(t=0,i=0,s=0,o=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],m=o[6],p=o[10];switch(i){case"XYZ":if(this._y=Math.asin(_n(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,p),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-_n(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,p),this._z=Math.atan2(h,u);else this._y=Math.atan2(-f,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(_n(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-f,p),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-_n(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(m,p),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(_n(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a);else this._x=0,this._y=Math.atan2(c,p);break;case"XZY":if(this._z=Math.asin(-_n(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,p),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Xp=0,iu=new B,Qs=new Bn,Ii=new At,ra=new B,qr=new B,Yp=new B,qp=new Bn,su=new B(1,0,0),ru=new B(0,1,0),ou=new B(0,0,1),au={type:"added"},Zp={type:"removed"},er={type:"childadded",child:null},Xl={type:"childremoved",child:null};class Wt extends Is{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let t=new B,i=new ri,s=new Bn,o=new B(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new At},normalMatrix:{value:new Pt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qs.setFromAxisAngle(t,i),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,i){return Qs.setFromAxisAngle(t,i),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,i){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)ra.copy(t);else ra.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ii.lookAt(qr,ra,this.up);else Ii.lookAt(ra,qr,this.up);if(this.quaternion.setFromRotationMatrix(Ii),o)Ii.extractRotation(o.matrixWorld),Qs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Qs.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),er.child=t,this.dispatchEvent(er),er.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(Zp),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let f=h[u];a(t.shapes,f)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(i){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),f=l(t.shapes),m=l(t.skeletons),p=l(t.animations),x=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(f.length>0)s.shapes=f;if(m.length>0)s.skeletons=m;if(p.length>0)s.animations=p;if(x.length>0)s.nodes=x}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Wt.DEFAULT_UP=new B(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new B,Li=new B,Yl=new B,Fi=new B,tr=new B,nr=new B,lu=new B,ql=new B,Zl=new B,Kl=new B,$l=new Yt,Jl=new Yt,jl=new Yt;class ii{constructor(t=new B,i=new B,s=new B){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),pi.subVectors(t,i),o.cross(pi);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){pi.subVectors(o,i),Li.subVectors(s,i),Yl.subVectors(t,i);let l=pi.dot(pi),c=pi.dot(Li),h=pi.dot(Yl),u=Li.dot(Li),d=Li.dot(Yl),f=l*u-c*c;if(f===0)return a.set(0,0,0),null;let m=1/f,p=(u*h-c*d)*m,x=(l*d-c*h)*m;return a.set(1-p-x,x,p)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,Fi)===null)return!1;return Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,i,s,o,a,l,c,h){if(this.getBarycoord(t,i,s,o,Fi)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Fi.x),h.addScaledVector(l,Fi.y),h.addScaledVector(c,Fi.z),h}static getInterpolatedAttribute(t,i,s,o,a,l){return $l.setScalar(0),Jl.setScalar(0),jl.setScalar(0),$l.fromBufferAttribute(t,i),Jl.fromBufferAttribute(t,s),jl.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector($l,a.x),l.addScaledVector(Jl,a.y),l.addScaledVector(jl,a.z),l}static isFrontFacing(t,i,s,o){return pi.subVectors(s,i),Li.subVectors(t,i),pi.cross(Li).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),pi.cross(Li).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ii.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return ii.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,c;tr.subVectors(o,s),nr.subVectors(a,s),ql.subVectors(t,s);let h=tr.dot(ql),u=nr.dot(ql);if(h<=0&&u<=0)return i.copy(s);Zl.subVectors(t,o);let d=tr.dot(Zl),f=nr.dot(Zl);if(d>=0&&f<=d)return i.copy(o);let m=h*f-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),i.copy(s).addScaledVector(tr,l);Kl.subVectors(t,a);let p=tr.dot(Kl),x=nr.dot(Kl);if(x>=0&&p<=x)return i.copy(a);let M=p*u-h*x;if(M<=0&&u>=0&&x<=0)return c=u/(u-x),i.copy(s).addScaledVector(nr,c);let E=d*x-p*f;if(E<=0&&f-d>=0&&p-x>=0)return lu.subVectors(a,o),c=(f-d)/(f-d+(p-x)),i.copy(o).addScaledVector(lu,c);let _=1/(E+M+m);return l=M*_,c=m*_,i.copy(s).addScaledVector(tr,l).addScaledVector(nr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Ql(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class Ce{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ut.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=Ut.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ut.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=Ut.workingColorSpace){if(t=Sc(t,1),i=_n(i,0,1),s=_n(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=Ql(l,a,t+0.3333333333333333),this.g=Ql(l,a,t),this.b=Ql(l,a,t-0.3333333333333333)}return Ut.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=Sd[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ut.fromWorkingColorSpace(Ln.copy(this),t),Math.round(_n(Ln.r*255,0,255))*65536+Math.round(_n(Ln.g*255,0,255))*256+Math.round(_n(Ln.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Ln.copy(this),i);let{r:s,g:o,b:a}=Ln,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let f=l-c;switch(u=d<=0.5?f/(l+c):f/(2-l-c),l){case s:h=(o-a)/f+(o<a?6:0);break;case o:h=(a-s)/f+2;break;case a:h=(s-o)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,i=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Ln.copy(this),i),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t="srgb"){Ut.fromWorkingColorSpace(Ln.copy(this),t);let{r:i,g:s,b:o}=Ln;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+i,ns.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ns),t.getHSL(oa);let s=ro(ns.h,oa.h,i),o=ro(ns.s,oa.s,i),a=ro(ns.l,oa.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ln=new Ce;Ce.NAMES=Sd;var Kp=0;class Jn extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=si(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var fn=new B,aa=new Pe;class Jt{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)aa.fromBufferAttribute(this,i),aa.applyMatrix3(t),this.setXY(i,aa.x,aa.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=mi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Qt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=mi(i,this.array);return i}setX(t,i){if(this.normalized)i=Qt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=mi(i,this.array);return i}setY(t,i){if(this.normalized)i=Qt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=mi(i,this.array);return i}setZ(t,i){if(this.normalized)i=Qt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=mi(i,this.array);return i}setW(t,i){if(this.normalized)i=Qt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array),o=Qt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array),o=Qt(o,this.array),a=Qt(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Ac extends Jt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Cc extends Jt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Ft extends Jt{constructor(t,i,s){super(new Float32Array(t),i,s)}}var $p=0,ni=new At,ec=new Wt,ir=new B,$n=new Gn,Zr=new Gn,Tn=new B;class qt extends Is{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Md(t))?Cc:Ac)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new Pt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,i,s){return ni.makeTranslation(t,i,s),this.applyMatrix4(ni),this}scale(t,i,s){return ni.makeScale(t,i,s),this.applyMatrix4(ni),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ft(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if($n.setFromBufferAttribute(a),this.morphTargetsRelative)Tn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Tn);else this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new oi;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let s=this.boundingSphere.center;if($n.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let c=i[a];if(Zr.setFromBufferAttribute(c),this.morphTargetsRelative)Tn.addVectors($n.min,Zr.min),$n.expandByPoint(Tn),Tn.addVectors($n.max,Zr.max),$n.expandByPoint(Tn);else $n.expandByPoint(Zr.min),$n.expandByPoint(Zr.max)}$n.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)Tn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(Tn));if(i)for(let a=0,l=i.length;a<l;a++){let c=i[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(Tn.fromBufferAttribute(c,u),h)ir.fromBufferAttribute(t,u),Tn.add(ir);o=Math.max(o,s.distanceToSquared(Tn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Jt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let H=0;H<s.count;H++)c[H]=new B,h[H]=new B;let u=new B,d=new B,f=new B,m=new Pe,p=new Pe,x=new Pe,M=new B,E=new B;function _(H,q,I){u.fromBufferAttribute(s,H),d.fromBufferAttribute(s,q),f.fromBufferAttribute(s,I),m.fromBufferAttribute(a,H),p.fromBufferAttribute(a,q),x.fromBufferAttribute(a,I),d.sub(u),f.sub(u),p.sub(m),x.sub(m);let F=1/(p.x*x.y-x.x*p.y);if(!isFinite(F))return;M.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),E.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),c[H].add(M),c[q].add(M),c[I].add(M),h[H].add(E),h[q].add(E),h[I].add(E)}let y=this.groups;if(y.length===0)y=[{start:0,count:t.count}];for(let H=0,q=y.length;H<q;++H){let I=y[H],{start:F,count:X}=I;for(let z=F,fe=F+X;z<fe;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let C=new B,b=new B,w=new B,Y=new B;function P(H){w.fromBufferAttribute(o,H),Y.copy(w);let q=c[H];C.copy(q),C.sub(w.multiplyScalar(w.dot(q))).normalize(),b.crossVectors(Y,q);let F=b.dot(h[H])<0?-1:1;l.setXYZW(H,C.x,C.y,C.z,F)}for(let H=0,q=y.length;H<q;++H){let I=y[H],{start:F,count:X}=I;for(let z=F,fe=F+X;z<fe;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Jt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let m=0,p=s.count;m<p;m++)s.setXYZ(m,0,0,0);let o=new B,a=new B,l=new B,c=new B,h=new B,u=new B,d=new B,f=new B;if(t)for(let m=0,p=t.count;m<p;m+=3){let x=t.getX(m+0),M=t.getX(m+1),E=t.getX(m+2);o.fromBufferAttribute(i,x),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,E),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),c.fromBufferAttribute(s,x),h.fromBufferAttribute(s,M),u.fromBufferAttribute(s,E),c.add(d),h.add(d),u.add(d),s.setXYZ(x,c.x,c.y,c.z),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(E,u.x,u.y,u.z)}else for(let m=0,p=i.count;m<p;m+=3)o.fromBufferAttribute(i,m+0),a.fromBufferAttribute(i,m+1),l.fromBufferAttribute(i,m+2),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Tn.fromBufferAttribute(t,i),Tn.normalize(),t.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:f}=c,m=new u.constructor(h.length*d),p=0,x=0;for(let M=0,E=h.length;M<E;M++){if(c.isInterleavedBufferAttribute)p=h[M]*c.data.stride+c.offset;else p=h[M]*d;for(let _=0;_<d;_++)m[x++]=u[p++]}return new Jt(m,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new qt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);i.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++){let m=u[d],p=t(m,s);h.push(p)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let f=0,m=u.length;f<m;f++){let p=u[f];d.push(p.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(i))}let a=t.morphAttributes;for(let u in a){let d=[],f=a[u];for(let m=0,p=f.length;m<p;m++)d.push(f[m].clone(i));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let f=l[u];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var cu=new At,bs=new yo,la=new oi,hu=new B,ca=new B,ha=new B,ua=new B,tc=new B,da=new B,uu=new B,fa=new B;class oe extends Wt{constructor(t=new qt,i=new bn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){da.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],f=a[h];if(d===0)continue;if(tc.fromBufferAttribute(f,t),l)da.addScaledVector(tc,d);else da.addScaledVector(tc.sub(i),d)}i.add(da)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(la.copy(s.boundingSphere),la.applyMatrix4(a),bs.copy(t.ray).recast(t.near),la.containsPoint(bs.origin)===!1){if(bs.intersectSphere(la,hu)===null)return;if(bs.origin.distanceToSquared(hu)>(t.far-t.near)**2)return}if(cu.copy(a).invert(),bs.copy(t.ray).applyMatrix4(cu),s.boundingBox!==null){if(bs.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,bs)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,{groups:m,drawRange:p}=a;if(c!==null)if(Array.isArray(l))for(let x=0,M=m.length;x<M;x++){let E=m[x],_=l[E.materialIndex],y=Math.max(E.start,p.start),C=Math.min(c.count,Math.min(E.start+E.count,p.start+p.count));for(let b=y,w=C;b<w;b+=3){let Y=c.getX(b),P=c.getX(b+1),H=c.getX(b+2);if(o=pa(this,_,t,s,u,d,f,Y,P,H),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=E.materialIndex,i.push(o)}}else{let x=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let E=x,_=M;E<_;E+=3){let y=c.getX(E),C=c.getX(E+1),b=c.getX(E+2);if(o=pa(this,l,t,s,u,d,f,y,C,b),o)o.faceIndex=Math.floor(E/3),i.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let x=0,M=m.length;x<M;x++){let E=m[x],_=l[E.materialIndex],y=Math.max(E.start,p.start),C=Math.min(h.count,Math.min(E.start+E.count,p.start+p.count));for(let b=y,w=C;b<w;b+=3){let Y=b,P=b+1,H=b+2;if(o=pa(this,_,t,s,u,d,f,Y,P,H),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=E.materialIndex,i.push(o)}}else{let x=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let E=x,_=M;E<_;E+=3){let y=E,C=E+1,b=E+2;if(o=pa(this,l,t,s,u,d,f,y,C,b),o)o.faceIndex=Math.floor(E/3),i.push(o)}}}}function Jp(t,i,s,o,a,l,c,h){let u;if(i.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,i.side===0,h);if(u===null)return null;fa.copy(h),fa.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(fa);if(d<s.near||d>s.far)return null;return{distance:d,point:fa.clone(),object:t}}function pa(t,i,s,o,a,l,c,h,u,d){t.getVertexPosition(h,ca),t.getVertexPosition(u,ha),t.getVertexPosition(d,ua);let f=Jp(t,i,s,o,ca,ha,ua,uu);if(f){let m=new B;if(ii.getBarycoord(uu,ca,ha,ua,m),a)f.uv=ii.getInterpolatedAttribute(a,h,u,d,m,new Pe);if(l)f.uv1=ii.getInterpolatedAttribute(l,h,u,d,m,new Pe);if(c){if(f.normal=ii.getInterpolatedAttribute(c,h,u,d,m,new B),f.normal.dot(o.direction)>0)f.normal.multiplyScalar(-1)}let p={a:h,b:u,c:d,normal:new B,materialIndex:0};ii.getNormal(ca,ha,ua,p.normal),f.face=p,f.barycoord=m}return f}class ke extends qt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],f=[],m=0,p=0;x("z","y","x",-1,-1,s,i,t,l,a,0),x("z","y","x",1,-1,s,i,-t,l,a,1),x("x","z","y",1,1,t,s,i,o,l,2),x("x","z","y",1,-1,t,s,-i,o,l,3),x("x","y","z",1,-1,t,i,s,o,a,4),x("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function x(M,E,_,y,C,b,w,Y,P,H,q){let I=b/P,F=w/H,X=b/2,z=w/2,fe=Y/2,R=P+1,de=H+1,j=0,xe=0,ce=new B;for(let Ve=0;Ve<de;Ve++){let We=Ve*F-z;for(let st=0;st<R;st++){let mt=st*I-X;ce[M]=mt*y,ce[E]=We*C,ce[_]=fe,u.push(ce.x,ce.y,ce.z),ce[M]=0,ce[E]=0,ce[_]=Y>0?1:-1,d.push(ce.x,ce.y,ce.z),f.push(st/P),f.push(1-Ve/H),j+=1}}for(let Ve=0;Ve<H;Ve++)for(let We=0;We<P;We++){let st=m+We+R*Ve,mt=m+We+R*(Ve+1),ve=m+(We+1)+R*(Ve+1),Re=m+(We+1)+R*Ve;h.push(st,mt,Re),h.push(mt,ve,Re),xe+=6}c.addGroup(p,xe,q),p+=xe,m+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function On(t){let i={};for(let s=0;s<t.length;s++){let o=gr(t[s]);for(let a in o)i[a]=o[a]}return i}function jp(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function wd(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return Ut.workingColorSpace}var Qp={clone:gr,merge:On},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Pc extends Wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var is=new B,du=new Pe,fu=new Pe;class xn extends Pc{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(so*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){is.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,i){return this.getViewBounds(t,du,fu),i.subVectors(fu,du)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(so*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,i-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var sr=-90,rr=1;class Td extends Wt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new xn(sr,rr,t,i);o.layers=this.layers,this.add(o);let a=new xn(sr,rr,t,i);a.layers=this.layers,this.add(a);let l=new xn(sr,rr,t,i);l.layers=this.layers,this.add(l);let c=new xn(sr,rr,t,i);c.layers=this.layers,this.add(c);let h=new xn(sr,rr,t,i);h.layers=this.layers,this.add(h);let u=new xn(sr,rr,t,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,c,h]=i;for(let u of i)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of i)this.add(u),u.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,c),t.setRenderTarget(s,3,o),t.render(i,h),t.setRenderTarget(s,4,o),t.render(i,u),s.texture.generateMipmaps=M,t.setRenderTarget(s,5,o),t.render(i,d),t.setRenderTarget(f,m,p),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class Ic extends pn{constructor(t,i,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rd extends os{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Ic(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ke(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:gr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new oe(o,a),c=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new Td(1,10,this).update(t,l),i.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var nc=new B,n0=new B,i0=new Pt;class ss{constructor(t=new B(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=nc.subVectors(s,i).cross(n0.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(nc),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||i0.getNormalMatrix(t),o=this.coplanarPoint(nc).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Es=new oi,ma=new B;class ka{constructor(t=new ss,i=new ss,s=new ss,o=new ss,a=new ss,l=new ss){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(i),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],m=o[7],p=o[8],x=o[9],M=o[10],E=o[11],_=o[12],y=o[13],C=o[14],b=o[15];if(s[0].setComponents(h-a,m-u,E-p,b-_).normalize(),s[1].setComponents(h+a,m+u,E+p,b+_).normalize(),s[2].setComponents(h+l,m+d,E+x,b+y).normalize(),s[3].setComponents(h-l,m-d,E-x,b-y).normalize(),s[4].setComponents(h-c,m-f,E-M,b-C).normalize(),i===2000)s[5].setComponents(h+c,m+f,E+M,b+C).normalize();else if(i===2001)s[5].setComponents(c,f,M,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();Es.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=0.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(ma.x=o.normal.x>0?t.max.x:t.min.x,ma.y=o.normal.y>0?t.max.y:t.min.y,ma.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ad(){let t=null,i=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function s0(t){let i=new WeakMap;function s(h,u){let{array:d,usage:f}=h,m=d.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,d,f),h.onUploadCallback();let x;if(d instanceof Float32Array)x=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=t.SHORT;else if(d instanceof Uint32Array)x=t.UNSIGNED_INT;else if(d instanceof Int32Array)x=t.INT;else if(d instanceof Int8Array)x=t.BYTE;else if(d instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:f,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,f);else{m.sort((x,M)=>x.start-M.start);let p=0;for(let x=1;x<m.length;x++){let M=m[p],E=m[x];if(E.start<=M.start+M.count+1)M.count=Math.max(M.count,E.start+E.count-M.start);else++p,m[p]=E}m.length=p+1;for(let x=0,M=m.length;x<M;x++){let E=m[x];t.bufferSubData(d,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return i.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=i.get(h);if(u)t.deleteBuffer(u.buffer),i.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let f=i.get(h);if(!f||f.version<h.version)i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class mn extends qt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,f=t/c,m=i/h,p=[],x=[],M=[],E=[];for(let _=0;_<d;_++){let y=_*m-l;for(let C=0;C<u;C++){let b=C*f-a;x.push(b,-y,0),M.push(0,0,1),E.push(C/c),E.push(1-_/h)}}for(let _=0;_<h;_++)for(let y=0;y<c;y++){let C=y+u*_,b=y+u*(_+1),w=y+1+u*(_+1),Y=y+1+u*_;p.push(C,b,Y),p.push(b,w,Y)}this.setIndex(p),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`;var rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:y0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:E0,color_fragment:S0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:R0,common:A0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:F0,emissivemap_pars_fragment:D0,colorspace_fragment:N0,colorspace_pars_fragment:O0,envmap_fragment:U0,envmap_common_pars_fragment:H0,envmap_pars_fragment:B0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:J0,envmap_vertex:z0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:V0,fog_pars_fragment:X0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:q0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:ym,morphcolor_vertex:_m,morphnormal_vertex:xm,morphtarget_pars_vertex:Mm,morphtarget_vertex:vm,normal_fragment_begin:bm,normal_fragment_maps:Em,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Fm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Om,dithering_pars_fragment:Um,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:zm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Wm,skinbase_vertex:Vm,skinning_pars_vertex:Xm,skinning_vertex:Ym,skinnormal_vertex:qm,specularmap_fragment:Zm,specularmap_pars_fragment:Km,tonemapping_fragment:$m,tonemapping_pars_fragment:Jm,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:yg,meshbasic_vert:_g,meshbasic_frag:xg,meshlambert_vert:Mg,meshlambert_frag:vg,meshmatcap_vert:bg,meshmatcap_frag:Eg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Rg,meshphysical_vert:Ag,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Lg,points_frag:Fg,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Og,sprite_frag:Ug},qe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Si={basic:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:On([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:On([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:On([qe.points,qe.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:On([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:On([qe.common,qe.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:On([qe.sprite,qe.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:On([qe.common,qe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:On([qe.lights,qe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Si.physical={uniforms:On([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var ga={r:0,b:0,g:0},Ss=new ri,Hg=new At;function Bg(t,i,s,o,a,l,c){let h=new Ce(0),u=l===!0?0:1,d,f,m=null,p=0,x=null;function M(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture)b=(C.backgroundBlurriness>0?s:i).get(b);return b}function E(C){let b=!1,w=M(C);if(w===null)y(h,u);else if(w&&w.isColor)y(w,1),b=!0;let Y=t.xr.getEnvironmentBlendMode();if(Y==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(Y==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||b)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function _(C,b){let w=M(b);if(w&&(w.isCubeTexture||w.mapping===306)){if(f===void 0)f=new oe(new ke(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:gr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(Y,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f);if(Ss.copy(b.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)Ss.y*=-1,Ss.z*=-1;if(f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ss)),f.material.toneMapped=Ut.getTransfer(w.colorSpace)!=="srgb",m!==w||p!==w.version||x!==t.toneMapping)f.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new oe(new mn(2,2),new gi({name:"BackgroundMaterial",uniforms:gr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Ut.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||p!==w.version||x!==t.toneMapping)d.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)}}function y(C,b){C.getRGB(ga,wd(t)),o.buffers.color.setClear(ga.r,ga.g,ga.b,b,c)}return{getClearColor:function(){return h},setClearColor:function(C,b=1){h.set(C),u=b,y(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(C){u=C,y(h,u)},render:E,addToRenderList:_}}function kg(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=p(null),l=a,c=!1;function h(F,X,z,fe,R){let de=!1,j=m(fe,z,X);if(l!==j)l=j,d(l.object);if(de=x(F,fe,z,R),de)M(F,fe,z,R);if(R!==null)i.update(R,t.ELEMENT_ARRAY_BUFFER);if(de||c){if(c=!1,w(F,X,z,fe),R!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(R).buffer)}}function u(){return t.createVertexArray()}function d(F){return t.bindVertexArray(F)}function f(F){return t.deleteVertexArray(F)}function m(F,X,z){let fe=z.wireframe===!0,R=o[F.id];if(R===void 0)R={},o[F.id]=R;let de=R[X.id];if(de===void 0)de={},R[X.id]=de;let j=de[fe];if(j===void 0)j=p(u()),de[fe]=j;return j}function p(F){let X=[],z=[],fe=[];for(let R=0;R<s;R++)X[R]=0,z[R]=0,fe[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:fe,object:F,attributes:{},index:null}}function x(F,X,z,fe){let R=l.attributes,de=X.attributes,j=0,xe=z.getAttributes();for(let ce in xe)if(xe[ce].location>=0){let We=R[ce],st=de[ce];if(st===void 0){if(ce==="instanceMatrix"&&F.instanceMatrix)st=F.instanceMatrix;if(ce==="instanceColor"&&F.instanceColor)st=F.instanceColor}if(We===void 0)return!0;if(We.attribute!==st)return!0;if(st&&We.data!==st.data)return!0;j++}if(l.attributesNum!==j)return!0;if(l.index!==fe)return!0;return!1}function M(F,X,z,fe){let R={},de=X.attributes,j=0,xe=z.getAttributes();for(let ce in xe)if(xe[ce].location>=0){let We=de[ce];if(We===void 0){if(ce==="instanceMatrix"&&F.instanceMatrix)We=F.instanceMatrix;if(ce==="instanceColor"&&F.instanceColor)We=F.instanceColor}let st={};if(st.attribute=We,We&&We.data)st.data=We.data;R[ce]=st,j++}l.attributes=R,l.attributesNum=j,l.index=fe}function E(){let F=l.newAttributes;for(let X=0,z=F.length;X<z;X++)F[X]=0}function _(F){y(F,0)}function y(F,X){let z=l.newAttributes,fe=l.enabledAttributes,R=l.attributeDivisors;if(z[F]=1,fe[F]===0)t.enableVertexAttribArray(F),fe[F]=1;if(R[F]!==X)t.vertexAttribDivisor(F,X),R[F]=X}function C(){let F=l.newAttributes,X=l.enabledAttributes;for(let z=0,fe=X.length;z<fe;z++)if(X[z]!==F[z])t.disableVertexAttribArray(z),X[z]=0}function b(F,X,z,fe,R,de,j){if(j===!0)t.vertexAttribIPointer(F,X,z,R,de);else t.vertexAttribPointer(F,X,z,fe,R,de)}function w(F,X,z,fe){E();let R=fe.attributes,de=z.getAttributes(),j=X.defaultAttributeValues;for(let xe in de){let ce=de[xe];if(ce.location>=0){let Ve=R[xe];if(Ve===void 0){if(xe==="instanceMatrix"&&F.instanceMatrix)Ve=F.instanceMatrix;if(xe==="instanceColor"&&F.instanceColor)Ve=F.instanceColor}if(Ve!==void 0){let We=Ve.normalized,st=Ve.itemSize,mt=i.get(Ve);if(mt===void 0)continue;let{buffer:ve,type:Re,bytesPerElement:Ge}=mt,tt=Re===t.INT||Re===t.UNSIGNED_INT||Ve.gpuType===1013;if(Ve.isInterleavedBufferAttribute){let He=Ve.data,ut=He.stride,rt=Ve.offset;if(He.isInstancedInterleavedBuffer){for(let nt=0;nt<ce.locationSize;nt++)y(ce.location+nt,He.meshPerAttribute);if(F.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0)fe._maxInstanceCount=He.meshPerAttribute*He.count}else for(let nt=0;nt<ce.locationSize;nt++)_(ce.location+nt);t.bindBuffer(t.ARRAY_BUFFER,ve);for(let nt=0;nt<ce.locationSize;nt++)b(ce.location+nt,st/ce.locationSize,Re,We,ut*Ge,(rt+st/ce.locationSize*nt)*Ge,tt)}else{if(Ve.isInstancedBufferAttribute){for(let He=0;He<ce.locationSize;He++)y(ce.location+He,Ve.meshPerAttribute);if(F.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0)fe._maxInstanceCount=Ve.meshPerAttribute*Ve.count}else for(let He=0;He<ce.locationSize;He++)_(ce.location+He);t.bindBuffer(t.ARRAY_BUFFER,ve);for(let He=0;He<ce.locationSize;He++)b(ce.location+He,st/ce.locationSize,Re,We,st*Ge,st/ce.locationSize*He*Ge,tt)}}else if(j!==void 0){let We=j[xe];if(We!==void 0)switch(We.length){case 2:t.vertexAttrib2fv(ce.location,We);break;case 3:t.vertexAttrib3fv(ce.location,We);break;case 4:t.vertexAttrib4fv(ce.location,We);break;default:t.vertexAttrib1fv(ce.location,We)}}}}C()}function Y(){q();for(let F in o){let X=o[F];for(let z in X){let fe=X[z];for(let R in fe)f(fe[R].object),delete fe[R];delete X[z]}delete o[F]}}function P(F){if(o[F.id]===void 0)return;let X=o[F.id];for(let z in X){let fe=X[z];for(let R in fe)f(fe[R].object),delete fe[R];delete X[z]}delete o[F.id]}function H(F){for(let X in o){let z=o[X];if(z[F.id]===void 0)continue;let fe=z[F.id];for(let R in fe)f(fe[R].object),delete fe[R];delete z[F.id]}}function q(){if(I(),c=!0,l===a)return;l=a,d(l.object)}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:q,resetDefaultState:I,dispose:Y,releaseStatesOfGeometry:P,releaseStatesOfProgram:H,initAttributes:E,enableAttribute:_,disableUnusedAttributes:C}}function zg(t,i,s){let o;function a(d){o=d}function l(d,f){t.drawArrays(o,d,f),s.update(f,o,1)}function c(d,f,m){if(m===0)return;t.drawArraysInstanced(o,d,f,m),s.update(f,o,m)}function h(d,f,m){if(m===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,f,0,m);let x=0;for(let M=0;M<m;M++)x+=f[M];s.update(x,o,1)}function u(d,f,m,p){if(m===0)return;let x=i.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<d.length;M++)c(d[M],f[M],p[M]);else{x.multiDrawArraysInstancedWEBGL(o,d,0,f,0,p,0,m);let M=0;for(let E=0;E<m;E++)M+=f[E]*p[E];s.update(M,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let H=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(H){if(H!==1023&&o.convert(H)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(H){let q=H===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(H!==1009&&o.convert(H)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==1015&&!q)return!1;return!0}function u(H){if(H==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";H="mediump"}if(H==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",f=u(d);if(f!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",f,"instead."),d=f;let m=s.logarithmicDepthBuffer===!0,p=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),C=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),Y=M>0,P=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:Y,maxSamples:P}}function Wg(t){let i=this,s=null,o=0,a=!1,l=!1,c=new ss,h=new Pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||o!==0||a;return a=p,o=m.length,x},this.beginShadows=function(){l=!0,f(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,p){s=f(m,p,0)},this.setState=function(m,p,x){let{clippingPlanes:M,clipIntersection:E,clipShadows:_}=m,y=t.get(m);if(!a||M===null||M.length===0||l&&!_)if(l)f(null);else d();else{let C=l?0:o,b=C*4,w=y.clippingState||null;u.value=w,w=f(M,p,b,x);for(let Y=0;Y!==b;++Y)w[Y]=s[Y];y.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=C}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function f(m,p,x,M){let E=m!==null?m.length:0,_=null;if(E!==0){if(_=u.value,M!==!0||_===null){let y=x+E*4,C=p.matrixWorldInverse;if(h.getNormalMatrix(C),_===null||_.length<y)_=new Float32Array(y);for(let b=0,w=x;b!==E;++b,w+=4)c.copy(m[b]).applyMatrix4(C,h),c.normal.toArray(_,w),_[w+3]=c.constant}u.value=_,u.needsUpdate=!0}return i.numPlanes=E,i.numIntersection=0,_}}function Vg(t){let i=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(i.has(c)){let u=i.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Rd(u.height);return d.fromEquirectangularTexture(t,c),i.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=i.get(h);if(u!==void 0)i.delete(h),u.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class _o extends Pc{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+i,h=o-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var dr=4,pu=[0.125,0.215,0.35,0.446,0.526,0.582],Rs=20,ic=new _o,mu=new Ce,sc=null,rc=0,oc=0,ac=!1,Ts=(1+Math.sqrt(5))/2,or=1/Ts,gu=[new B(-Ts,or,0),new B(Ts,or,0),new B(-or,0,Ts),new B(or,0,Ts),new B(0,Ts,-or),new B(0,Ts,or),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class uo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sc,rc,oc),this._renderer.xr.enabled=ac,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=yu(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=yu(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(a)),this._blurMaterial=Yg(a,t,i)}return o}_compileMaterial(t){let i=new oe(this._lodPlanes[0],t);this._renderer.compile(i,ic)}_sceneToCubeUV(t,i,s,o){let c=new xn(90,1,i,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:f,toneMapping:m}=d;d.getClearColor(mu),d.toneMapping=0,d.autoClear=!1;let p=new bn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new oe(new ke,p),M=!1,E=t.background;if(E){if(E.isColor)p.color.copy(E),t.background=null,M=!0}else p.color.copy(mu),M=!0;for(let _=0;_<6;_++){let y=_%3;if(y===0)c.up.set(0,h[_],0),c.lookAt(u[_],0,0);else if(y===1)c.up.set(0,0,h[_]),c.lookAt(0,u[_],0);else c.up.set(0,h[_],0),c.lookAt(0,0,u[_]);let C=this._cubeSize;if(ya(o,y*C,_>2?C:0,C,C),d.setRenderTarget(o),M)d.render(x,c);d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=E}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=xu();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=_u();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new oe(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;ya(i,0,0,3*h,2*h),s.setRenderTarget(i),s.render(l,ic)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=gu[(o-a-1)%gu.length];this._blur(t,a-1,a,l,c)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new oe(this._lodPlanes[o],u),m=u.uniforms,p=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),M=a/x,E=isFinite(a)?1+Math.floor(d*M):Rs;if(E>Rs)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${Rs}`);let _=[],y=0;for(let P=0;P<Rs;++P){let H=P/M,q=Math.exp(-H*H/2);if(_.push(q),P===0)y+=q;else if(P<E)y+=2*q}for(let P=0;P<_.length;P++)_[P]=_[P]/y;if(m.envMap.value=t.texture,m.samples.value=E,m.weights.value=_,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:C}=this;m.dTheta.value=x,m.mipInt.value=C-s;let b=this._sizeLods[o],w=3*b*(o>C-dr?o-C+dr:0),Y=4*(this._cubeSize-b);ya(i,w,Y,3*b,2*b),h.setRenderTarget(i),h.render(f,ic)}}function Xg(t){let i=[],s=[],o=[],a=t,l=t-dr+1+pu.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-dr)u=pu[c-t+dr-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),f=-d,m=1+d,p=[f,f,m,f,m,m,f,f,m,m,f,m],x=6,M=6,E=3,_=2,y=1,C=new Float32Array(E*M*x),b=new Float32Array(_*M*x),w=new Float32Array(y*M*x);for(let P=0;P<x;P++){let H=P%3*2/3-1,q=P>2?0:-1,I=[H,q,0,H+0.6666666666666666,q,0,H+0.6666666666666666,q+1,0,H,q,0,H+0.6666666666666666,q+1,0,H,q+1,0];C.set(I,E*M*P),b.set(p,_*M*P);let F=[P,P,P,P,P,P];w.set(F,y*M*P)}let Y=new qt;if(Y.setAttribute("position",new Jt(C,E)),Y.setAttribute("uv",new Jt(b,_)),Y.setAttribute("faceIndex",new Jt(w,y)),i.push(Y),a>dr)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function yu(t,i,s){let o=new os(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function ya(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function Yg(t,i,s){let o=new Float32Array(Rs),a=new B(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _u(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function xu(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function qg(t){let i=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,f=u===301||u===302;if(d||f){let m=i.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(s===null)s=new uo(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(d&&x&&x.height>0||f&&x&&a(x)){if(s===null)s=new uo(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let f=0;f<d;f++)if(h[f]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=i.get(u);if(d!==void 0)i.delete(u),d.dispose()}function c(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function Zg(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)no("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function Kg(t,i,s,o){let a={},l=new WeakMap;function c(m){let p=m.target;if(p.index!==null)i.remove(p.index);for(let M in p.attributes)i.remove(p.attributes[M]);for(let M in p.morphAttributes){let E=p.morphAttributes[M];for(let _=0,y=E.length;_<y;_++)i.remove(E[_])}p.removeEventListener("dispose",c),delete a[p.id];let x=l.get(p);if(x)i.remove(x),l.delete(p);if(o.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;s.memory.geometries--}function h(m,p){if(a[p.id]===!0)return p;return p.addEventListener("dispose",c),a[p.id]=!0,s.memory.geometries++,p}function u(m){let p=m.attributes;for(let M in p)i.update(p[M],t.ARRAY_BUFFER);let x=m.morphAttributes;for(let M in x){let E=x[M];for(let _=0,y=E.length;_<y;_++)i.update(E[_],t.ARRAY_BUFFER)}}function d(m){let p=[],x=m.index,M=m.attributes.position,E=0;if(x!==null){let C=x.array;E=x.version;for(let b=0,w=C.length;b<w;b+=3){let Y=C[b+0],P=C[b+1],H=C[b+2];p.push(Y,P,P,H,H,Y)}}else if(M!==void 0){let C=M.array;E=M.version;for(let b=0,w=C.length/3-1;b<w;b+=3){let Y=b+0,P=b+1,H=b+2;p.push(Y,P,P,H,H,Y)}}else return;let _=new((Md(p))?Cc:Ac)(p,1);_.version=E;let y=l.get(m);if(y)i.remove(y);l.set(m,_)}function f(m){let p=l.get(m);if(p){let x=m.index;if(x!==null){if(p.version<x.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:f}}function $g(t,i,s){let o;function a(p){o=p}let l,c;function h(p){l=p.type,c=p.bytesPerElement}function u(p,x){t.drawElements(o,x,l,p*c),s.update(x,o,1)}function d(p,x,M){if(M===0)return;t.drawElementsInstanced(o,x,l,p*c,M),s.update(x,o,M)}function f(p,x,M){if(M===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,l,p,0,M);let _=0;for(let y=0;y<M;y++)_+=x[y];s.update(_,o,1)}function m(p,x,M,E){if(M===0)return;let _=i.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<p.length;y++)d(p[y]/c,x[y],E[y]);else{_.multiDrawElementsInstancedWEBGL(o,x,0,l,p,0,E,0,M);let y=0;for(let C=0;C<M;C++)y+=x[C]*E[C];s.update(y,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Jg(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function jg(t,i,s){let o=new WeakMap,a=new Yt;function l(c,h,u){let d=c.morphTargetInfluences,f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,p=o.get(h);if(p===void 0||p.count!==m){let I=function(){H.dispose(),o.delete(h),h.removeEventListener("dispose",I)};if(p!==void 0)p.texture.dispose();let x=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],b=0;if(x===!0)b=1;if(M===!0)b=2;if(E===!0)b=3;let w=h.attributes.position.count*b,Y=1;if(w>i.maxTextureSize)Y=Math.ceil(w/i.maxTextureSize),w=i.maxTextureSize;let P=new Float32Array(w*Y*4*m),H=new Tc(P,w,Y,m);H.type=1015,H.needsUpdate=!0;let q=b*4;for(let F=0;F<m;F++){let X=_[F],z=y[F],fe=C[F],R=w*Y*4*F;for(let de=0;de<X.count;de++){let j=de*q;if(x===!0)a.fromBufferAttribute(X,de),P[R+j+0]=a.x,P[R+j+1]=a.y,P[R+j+2]=a.z,P[R+j+3]=0;if(M===!0)a.fromBufferAttribute(z,de),P[R+j+4]=a.x,P[R+j+5]=a.y,P[R+j+6]=a.z,P[R+j+7]=0;if(E===!0)a.fromBufferAttribute(fe,de),P[R+j+8]=a.x,P[R+j+9]=a.y,P[R+j+10]=a.z,P[R+j+11]=fe.itemSize===4?a.w:1}}p={count:m,texture:H,size:new Pe(w,Y)},o.set(h,p),h.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let x=0;for(let E=0;E<d.length;E++)x+=d[E];let M=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",M),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",p.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:l}}function Qg(t,i,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,f=u.geometry,m=i.get(u,f);if(a.get(m)!==d)i.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let p=u.skeleton;if(a.get(p)!==d)p.update(),a.set(p,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class Fc extends pn{constructor(t,i,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var Cd=new pn,Mu=new Fc(1,1),Pd=new Tc,Id=new Ed,Ld=new Ic,vu=[],bu=[],Eu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function _r(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=vu[a];if(l===void 0)l=new Float32Array(a),vu[a]=l;if(i!==0){o.toArray(l,0);for(let c=1,h=0;c!==i;++c)h+=s,t[c].toArray(l,h)}return l}function Mn(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function vn(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function za(t,i){let s=bu[i];if(s===void 0)s=new Int32Array(i),bu[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function ey(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function ty(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Mn(s,i))return;t.uniform2fv(this.addr,i),vn(s,i)}}function ny(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(Mn(s,i))return;t.uniform3fv(this.addr,i),vn(s,i)}}function iy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Mn(s,i))return;t.uniform4fv(this.addr,i),vn(s,i)}}function sy(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(Mn(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),vn(s,i)}else{if(Mn(s,o))return;wu.set(o),t.uniformMatrix2fv(this.addr,!1,wu),vn(s,o)}}function ry(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(Mn(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),vn(s,i)}else{if(Mn(s,o))return;Su.set(o),t.uniformMatrix3fv(this.addr,!1,Su),vn(s,o)}}function oy(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(Mn(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),vn(s,i)}else{if(Mn(s,o))return;Eu.set(o),t.uniformMatrix4fv(this.addr,!1,Eu),vn(s,o)}}function ay(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function ly(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Mn(s,i))return;t.uniform2iv(this.addr,i),vn(s,i)}}function cy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(Mn(s,i))return;t.uniform3iv(this.addr,i),vn(s,i)}}function hy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Mn(s,i))return;t.uniform4iv(this.addr,i),vn(s,i)}}function uy(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function dy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Mn(s,i))return;t.uniform2uiv(this.addr,i),vn(s,i)}}function fy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(Mn(s,i))return;t.uniform3uiv(this.addr,i),vn(s,i)}}function py(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Mn(s,i))return;t.uniform4uiv(this.addr,i),vn(s,i)}}function my(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Mu.compareFunction=515,l=Mu;else l=Cd;s.setTexture2D(i||l,a)}function gy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||Id,a)}function yy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||Ld,a)}function _y(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||Pd,a)}function xy(t){switch(t){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}function My(t,i){t.uniform1fv(this.addr,i)}function vy(t,i){let s=_r(i,this.size,2);t.uniform2fv(this.addr,s)}function by(t,i){let s=_r(i,this.size,3);t.uniform3fv(this.addr,s)}function Ey(t,i){let s=_r(i,this.size,4);t.uniform4fv(this.addr,s)}function Sy(t,i){let s=_r(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function wy(t,i){let s=_r(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Ty(t,i){let s=_r(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Ry(t,i){t.uniform1iv(this.addr,i)}function Ay(t,i){t.uniform2iv(this.addr,i)}function Cy(t,i){t.uniform3iv(this.addr,i)}function Py(t,i){t.uniform4iv(this.addr,i)}function Iy(t,i){t.uniform1uiv(this.addr,i)}function Ly(t,i){t.uniform2uiv(this.addr,i)}function Fy(t,i){t.uniform3uiv(this.addr,i)}function Dy(t,i){t.uniform4uiv(this.addr,i)}function Ny(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!Mn(o,l))t.uniform1iv(this.addr,l),vn(o,l);for(let c=0;c!==a;++c)s.setTexture2D(i[c]||Cd,l[c])}function Oy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!Mn(o,l))t.uniform1iv(this.addr,l),vn(o,l);for(let c=0;c!==a;++c)s.setTexture3D(i[c]||Id,l[c])}function Uy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!Mn(o,l))t.uniform1iv(this.addr,l),vn(o,l);for(let c=0;c!==a;++c)s.setTextureCube(i[c]||Ld,l[c])}function Hy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!Mn(o,l))t.uniform1iv(this.addr,l),vn(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(i[c]||Pd,l[c])}function By(t){switch(t){case 5126:return My;case 35664:return vy;case 35665:return by;case 35666:return Ey;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ry;case 35667:case 35671:return Ay;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Fy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Hy}}class Fd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=xy(i.type)}}class Dd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=By(i.type)}}class Nd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,i[c.id],s)}}}var lc=/(\w+)(\])?(\[|\.)?/g;function Tu(t,i){t.seq.push(i),t.map[i.id]=i}function ky(t,i,s){let o=t.name,a=o.length;lc.lastIndex=0;while(!0){let l=lc.exec(o),c=lc.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){Tu(s,d===void 0?new Fd(h,t,i):new Dd(h,t,i));break}else{let m=s.map[h];if(m===void 0)m=new Nd(h),Tu(s,m);s=m}}}class oo{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);ky(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let c=i[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function Ru(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var zy=37297,Gy=0;function Wy(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===i?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var Au=new Pt;function Vy(t){Ut._getMatrix(Au,Ut.workingColorSpace,t);let i=`mat3( ${Au.elements.map((s)=>s.toFixed(4))} )`;switch(Ut.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function Cu(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+Wy(t.getShaderSource(i),c)}else return a}function Xy(t,i){let s=Vy(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Yy(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var _a=new B;function qy(){Ut.getLuminanceCoefficients(_a);let t=_a.x.toFixed(4),i=_a.y.toFixed(4),s=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Zy(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Ky(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function $y(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(i,c),locationSize:h}}return s}function io(t){return t!==""}function Pu(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function Iu(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(t){return t.replace(Jy,Qy)}var jy=new Map;function Qy(t,i){let s=It[i];if(s===void 0){let o=jy.get(i);if(o!==void 0)s=It[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return _c(s)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(t){return t.replace(e_,t_)}function t_(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Fu(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function n_(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function i_(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function s_(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function r_(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function o_(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function a_(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=n_(s),d=i_(s),f=s_(s),m=r_(s),p=o_(s),x=Zy(s),M=Ky(l),E=a.createProgram(),_,y,C=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(io).join(`
`),_.length>0)_+=`
`;if(y=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(io).join(`
`),y.length>0)y+=`
`}else _=[Fu(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),y=[Fu(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+f:"",s.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?It.tonemapping_pars_fragment:"",s.toneMapping!==0?Yy("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Xy("linearToOutputTexel",s.outputColorSpace),qy(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(io).join(`
`);if(c=_c(c),c=Pu(c,s),c=Iu(c,s),h=_c(h),h=Pu(h,s),h=Iu(h,s),c=Lu(c),h=Lu(h),s.isRawShaderMaterial!==!0)C=`#version 300 es
`,_=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y;let b=C+_+c,w=C+y+h,Y=Ru(a,a.VERTEX_SHADER,b),P=Ru(a,a.FRAGMENT_SHADER,w);if(a.attachShader(E,Y),a.attachShader(E,P),s.index0AttributeName!==void 0)a.bindAttribLocation(E,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(E,0,"position");a.linkProgram(E);function H(X){if(t.debug.checkShaderErrors){let z=a.getProgramInfoLog(E).trim(),fe=a.getShaderInfoLog(Y).trim(),R=a.getShaderInfoLog(P).trim(),de=!0,j=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(de=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,E,Y,P);else{let xe=Cu(a,Y,"vertex"),ce=Cu(a,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+z+`
`+xe+`
`+ce)}else if(z!=="")console.warn("THREE.WebGLProgram: Program Info Log:",z);else if(fe===""||R==="")j=!1;if(j)X.diagnostics={runnable:de,programLog:z,vertexShader:{log:fe,prefix:_},fragmentShader:{log:R,prefix:y}}}a.deleteShader(Y),a.deleteShader(P),q=new oo(a,E),I=$y(a,E)}let q;this.getUniforms=function(){if(q===void 0)H(this);return q};let I;this.getAttributes=function(){if(I===void 0)H(this);return I};let F=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(F===!1)F=a.getProgramParameter(E,zy);return F},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Gy++,this.cacheKey=i,this.usedTimes=1,this.program=E,this.vertexShader=Y,this.fragmentShader=P,this}var l_=0;class Od{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Ud(t),i.set(t,s);return s}}class Ud{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}}function c_(t,i,s,o,a,l,c){let h=new Rc,u=new Od,d=new Set,f=[],{logarithmicDepthBuffer:m,vertexTextures:p,precision:x}=a,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(I){if(d.add(I),I===0)return"uv";return`uv${I}`}function _(I,F,X,z,fe){let R=z.fog,de=fe.geometry,j=I.isMeshStandardMaterial?z.environment:null,xe=(I.isMeshStandardMaterial?s:i).get(I.envMap||j),ce=!!xe&&xe.mapping===306?xe.image.height:null,Ve=M[I.type];if(I.precision!==null){if(x=a.getMaxPrecision(I.precision),x!==I.precision)console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",x,"instead.")}let We=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,st=We!==void 0?We.length:0,mt=0;if(de.morphAttributes.position!==void 0)mt=1;if(de.morphAttributes.normal!==void 0)mt=2;if(de.morphAttributes.color!==void 0)mt=3;let ve,Re,Ge,tt;if(Ve){let Et=Si[Ve];ve=Et.vertexShader,Re=Et.fragmentShader}else ve=I.vertexShader,Re=I.fragmentShader,u.update(I),Ge=u.getVertexShaderID(I),tt=u.getFragmentShaderID(I);let He=t.getRenderTarget(),ut=t.state.buffers.depth.getReversed(),rt=fe.isInstancedMesh===!0,nt=fe.isBatchedMesh===!0,Se=!!I.map,De=!!I.matcap,G=!!xe,it=!!I.aoMap,Fe=!!I.lightMap,lt=!!I.bumpMap,Ie=!!I.normalMap,xt=!!I.displacementMap,ze=!!I.emissiveMap,O=!!I.metalnessMap,A=!!I.roughnessMap,S=I.anisotropy>0,D=I.clearcoat>0,Q=I.dispersion>0,V=I.iridescence>0,ee=I.sheen>0,_e=I.transmission>0,pe=S&&!!I.anisotropyMap,we=D&&!!I.clearcoatMap,ot=D&&!!I.clearcoatNormalMap,Ae=D&&!!I.clearcoatRoughnessMap,Ne=V&&!!I.iridescenceMap,Je=V&&!!I.iridescenceThicknessMap,ct=ee&&!!I.sheenColorMap,Xe=ee&&!!I.sheenRoughnessMap,ht=!!I.specularMap,yt=!!I.specularColorMap,wt=!!I.specularIntensityMap,K=_e&&!!I.transmissionMap,Le=_e&&!!I.thicknessMap,Me=!!I.gradientMap,Ee=!!I.alphaMap,Ze=I.alphaTest>0,Ye=!!I.alphaHash,Ke=!!I.extensions,Qe=0;if(I.toneMapped){if(He===null||He.isXRRenderTarget===!0)Qe=t.toneMapping}let Tt={shaderID:Ve,shaderType:I.type,shaderName:I.name,vertexShader:ve,fragmentShader:Re,defines:I.defines,customVertexShaderID:Ge,customFragmentShaderID:tt,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:x,batching:nt,batchingColor:nt&&fe._colorsTexture!==null,instancing:rt,instancingColor:rt&&fe.instanceColor!==null,instancingMorph:rt&&fe.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:He===null?t.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:"srgb-linear",alphaToCoverage:!!I.alphaToCoverage,map:Se,matcap:De,envMap:G,envMapMode:G&&xe.mapping,envMapCubeUVHeight:ce,aoMap:it,lightMap:Fe,bumpMap:lt,normalMap:Ie,displacementMap:p&&xt,emissiveMap:ze,normalMapObjectSpace:Ie&&I.normalMapType===1,normalMapTangentSpace:Ie&&I.normalMapType===0,metalnessMap:O,roughnessMap:A,anisotropy:S,anisotropyMap:pe,clearcoat:D,clearcoatMap:we,clearcoatNormalMap:ot,clearcoatRoughnessMap:Ae,dispersion:Q,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:Je,sheen:ee,sheenColorMap:ct,sheenRoughnessMap:Xe,specularMap:ht,specularColorMap:yt,specularIntensityMap:wt,transmission:_e,transmissionMap:K,thicknessMap:Le,gradientMap:Me,opaque:I.transparent===!1&&I.blending===1&&I.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ze,alphaHash:Ye,combine:I.combine,mapUv:Se&&E(I.map.channel),aoMapUv:it&&E(I.aoMap.channel),lightMapUv:Fe&&E(I.lightMap.channel),bumpMapUv:lt&&E(I.bumpMap.channel),normalMapUv:Ie&&E(I.normalMap.channel),displacementMapUv:xt&&E(I.displacementMap.channel),emissiveMapUv:ze&&E(I.emissiveMap.channel),metalnessMapUv:O&&E(I.metalnessMap.channel),roughnessMapUv:A&&E(I.roughnessMap.channel),anisotropyMapUv:pe&&E(I.anisotropyMap.channel),clearcoatMapUv:we&&E(I.clearcoatMap.channel),clearcoatNormalMapUv:ot&&E(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&E(I.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&E(I.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&E(I.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&E(I.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&E(I.sheenRoughnessMap.channel),specularMapUv:ht&&E(I.specularMap.channel),specularColorMapUv:yt&&E(I.specularColorMap.channel),specularIntensityMapUv:wt&&E(I.specularIntensityMap.channel),transmissionMapUv:K&&E(I.transmissionMap.channel),thicknessMapUv:Le&&E(I.thicknessMap.channel),alphaMapUv:Ee&&E(I.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(Ie||S),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:fe.isPoints===!0&&!!de.attributes.uv&&(Se||Ee),fog:!!R,useFog:I.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ut,skinning:fe.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:mt,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:I.dithering,shadowMapEnabled:t.shadowMap.enabled&&X.length>0,shadowMapType:t.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Se&&I.map.isVideoTexture===!0&&Ut.getTransfer(I.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ze&&I.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(I.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===2,flipSided:I.side===1,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Ke&&I.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&I.extensions.multiDraw===!0||nt)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Tt.vertexUv1s=d.has(1),Tt.vertexUv2s=d.has(2),Tt.vertexUv3s=d.has(3),d.clear(),Tt}function y(I){let F=[];if(I.shaderID)F.push(I.shaderID);else F.push(I.customVertexShaderID),F.push(I.customFragmentShaderID);if(I.defines!==void 0)for(let X in I.defines)F.push(X),F.push(I.defines[X]);if(I.isRawShaderMaterial===!1)C(F,I),b(F,I),F.push(t.outputColorSpace);return F.push(I.customProgramCacheKey),F.join()}function C(I,F){I.push(F.precision),I.push(F.outputColorSpace),I.push(F.envMapMode),I.push(F.envMapCubeUVHeight),I.push(F.mapUv),I.push(F.alphaMapUv),I.push(F.lightMapUv),I.push(F.aoMapUv),I.push(F.bumpMapUv),I.push(F.normalMapUv),I.push(F.displacementMapUv),I.push(F.emissiveMapUv),I.push(F.metalnessMapUv),I.push(F.roughnessMapUv),I.push(F.anisotropyMapUv),I.push(F.clearcoatMapUv),I.push(F.clearcoatNormalMapUv),I.push(F.clearcoatRoughnessMapUv),I.push(F.iridescenceMapUv),I.push(F.iridescenceThicknessMapUv),I.push(F.sheenColorMapUv),I.push(F.sheenRoughnessMapUv),I.push(F.specularMapUv),I.push(F.specularColorMapUv),I.push(F.specularIntensityMapUv),I.push(F.transmissionMapUv),I.push(F.thicknessMapUv),I.push(F.combine),I.push(F.fogExp2),I.push(F.sizeAttenuation),I.push(F.morphTargetsCount),I.push(F.morphAttributeCount),I.push(F.numDirLights),I.push(F.numPointLights),I.push(F.numSpotLights),I.push(F.numSpotLightMaps),I.push(F.numHemiLights),I.push(F.numRectAreaLights),I.push(F.numDirLightShadows),I.push(F.numPointLightShadows),I.push(F.numSpotLightShadows),I.push(F.numSpotLightShadowsWithMaps),I.push(F.numLightProbes),I.push(F.shadowMapType),I.push(F.toneMapping),I.push(F.numClippingPlanes),I.push(F.numClipIntersection),I.push(F.depthPacking)}function b(I,F){if(h.disableAll(),F.supportsVertexTextures)h.enable(0);if(F.instancing)h.enable(1);if(F.instancingColor)h.enable(2);if(F.instancingMorph)h.enable(3);if(F.matcap)h.enable(4);if(F.envMap)h.enable(5);if(F.normalMapObjectSpace)h.enable(6);if(F.normalMapTangentSpace)h.enable(7);if(F.clearcoat)h.enable(8);if(F.iridescence)h.enable(9);if(F.alphaTest)h.enable(10);if(F.vertexColors)h.enable(11);if(F.vertexAlphas)h.enable(12);if(F.vertexUv1s)h.enable(13);if(F.vertexUv2s)h.enable(14);if(F.vertexUv3s)h.enable(15);if(F.vertexTangents)h.enable(16);if(F.anisotropy)h.enable(17);if(F.alphaHash)h.enable(18);if(F.batching)h.enable(19);if(F.dispersion)h.enable(20);if(F.batchingColor)h.enable(21);if(I.push(h.mask),h.disableAll(),F.fog)h.enable(0);if(F.useFog)h.enable(1);if(F.flatShading)h.enable(2);if(F.logarithmicDepthBuffer)h.enable(3);if(F.reverseDepthBuffer)h.enable(4);if(F.skinning)h.enable(5);if(F.morphTargets)h.enable(6);if(F.morphNormals)h.enable(7);if(F.morphColors)h.enable(8);if(F.premultipliedAlpha)h.enable(9);if(F.shadowMapEnabled)h.enable(10);if(F.doubleSided)h.enable(11);if(F.flipSided)h.enable(12);if(F.useDepthPacking)h.enable(13);if(F.dithering)h.enable(14);if(F.transmission)h.enable(15);if(F.sheen)h.enable(16);if(F.opaque)h.enable(17);if(F.pointsUvs)h.enable(18);if(F.decodeVideoTexture)h.enable(19);if(F.decodeVideoTextureEmissive)h.enable(20);if(F.alphaToCoverage)h.enable(21);I.push(h.mask)}function w(I){let F=M[I.type],X;if(F){let z=Si[F];X=Qp.clone(z.uniforms)}else X=I.uniforms;return X}function Y(I,F){let X;for(let z=0,fe=f.length;z<fe;z++){let R=f[z];if(R.cacheKey===F){X=R,++X.usedTimes;break}}if(X===void 0)X=new a_(t,F,I,l),f.push(X);return X}function P(I){if(--I.usedTimes===0){let F=f.indexOf(I);f[F]=f[f.length-1],f.pop(),I.destroy()}}function H(I){u.remove(I)}function q(){u.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:w,acquireProgram:Y,releaseProgram:P,releaseShaderCache:H,programs:f,dispose:q}}function h_(){let t=new WeakMap;function i(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function u_(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Du(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function Nu(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function c(m,p,x,M,E,_){let y=t[i];if(y===void 0)y={id:m.id,object:m,geometry:p,material:x,groupOrder:M,renderOrder:m.renderOrder,z:E,group:_},t[i]=y;else y.id=m.id,y.object=m,y.geometry=p,y.material=x,y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=E,y.group=_;return i++,y}function h(m,p,x,M,E,_){let y=c(m,p,x,M,E,_);if(x.transmission>0)o.push(y);else if(x.transparent===!0)a.push(y);else s.push(y)}function u(m,p,x,M,E,_){let y=c(m,p,x,M,E,_);if(x.transmission>0)o.unshift(y);else if(x.transparent===!0)a.unshift(y);else s.unshift(y)}function d(m,p){if(s.length>1)s.sort(m||u_);if(o.length>1)o.sort(p||Du);if(a.length>1)a.sort(p||Du)}function f(){for(let m=i,p=t.length;m<p;m++){let x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:f,sort:d}}function d_(){let t=new WeakMap;function i(o,a){let l=t.get(o),c;if(l===void 0)c=new Nu,t.set(o,[c]);else if(a>=l.length)c=new Nu,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:i,dispose:s}}function f_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new B,color:new Ce};break;case"SpotLight":s={position:new B,direction:new B,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new B,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":s={direction:new B,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":s={color:new Ce,position:new B,halfWidth:new B,halfHeight:new B};break}return t[i.id]=s,s}}}function p_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var m_=0;function g_(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function y_(t){let i=new f_,s=p_(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new B);let a=new B,l=new At,c=new At;function h(d){let f=0,m=0,p=0;for(let I=0;I<9;I++)o.probe[I].set(0,0,0);let x=0,M=0,E=0,_=0,y=0,C=0,b=0,w=0,Y=0,P=0,H=0;d.sort(g_);for(let I=0,F=d.length;I<F;I++){let X=d[I],{color:z,intensity:fe,distance:R}=X,de=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)f+=z.r*fe,m+=z.g*fe,p+=z.b*fe;else if(X.isLightProbe){for(let j=0;j<9;j++)o.probe[j].addScaledVector(X.sh.coefficients[j],fe);H++}else if(X.isDirectionalLight){let j=i.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let xe=X.shadow,ce=s.get(X);ce.shadowIntensity=xe.intensity,ce.shadowBias=xe.bias,ce.shadowNormalBias=xe.normalBias,ce.shadowRadius=xe.radius,ce.shadowMapSize=xe.mapSize,o.directionalShadow[x]=ce,o.directionalShadowMap[x]=de,o.directionalShadowMatrix[x]=X.shadow.matrix,C++}o.directional[x]=j,x++}else if(X.isSpotLight){let j=i.get(X);j.position.setFromMatrixPosition(X.matrixWorld),j.color.copy(z).multiplyScalar(fe),j.distance=R,j.coneCos=Math.cos(X.angle),j.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),j.decay=X.decay,o.spot[E]=j;let xe=X.shadow;if(X.map){if(o.spotLightMap[Y]=X.map,Y++,xe.updateMatrices(X),X.castShadow)P++}if(o.spotLightMatrix[E]=xe.matrix,X.castShadow){let ce=s.get(X);ce.shadowIntensity=xe.intensity,ce.shadowBias=xe.bias,ce.shadowNormalBias=xe.normalBias,ce.shadowRadius=xe.radius,ce.shadowMapSize=xe.mapSize,o.spotShadow[E]=ce,o.spotShadowMap[E]=de,w++}E++}else if(X.isRectAreaLight){let j=i.get(X);j.color.copy(z).multiplyScalar(fe),j.halfWidth.set(X.width*0.5,0,0),j.halfHeight.set(0,X.height*0.5,0),o.rectArea[_]=j,_++}else if(X.isPointLight){let j=i.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),j.distance=X.distance,j.decay=X.decay,X.castShadow){let xe=X.shadow,ce=s.get(X);ce.shadowIntensity=xe.intensity,ce.shadowBias=xe.bias,ce.shadowNormalBias=xe.normalBias,ce.shadowRadius=xe.radius,ce.shadowMapSize=xe.mapSize,ce.shadowCameraNear=xe.camera.near,ce.shadowCameraFar=xe.camera.far,o.pointShadow[M]=ce,o.pointShadowMap[M]=de,o.pointShadowMatrix[M]=X.shadow.matrix,b++}o.point[M]=j,M++}else if(X.isHemisphereLight){let j=i.get(X);j.skyColor.copy(X.color).multiplyScalar(fe),j.groundColor.copy(X.groundColor).multiplyScalar(fe),o.hemi[y]=j,y++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=qe.LTC_FLOAT_1,o.rectAreaLTC2=qe.LTC_FLOAT_2;else o.rectAreaLTC1=qe.LTC_HALF_1,o.rectAreaLTC2=qe.LTC_HALF_2;o.ambient[0]=f,o.ambient[1]=m,o.ambient[2]=p;let q=o.hash;if(q.directionalLength!==x||q.pointLength!==M||q.spotLength!==E||q.rectAreaLength!==_||q.hemiLength!==y||q.numDirectionalShadows!==C||q.numPointShadows!==b||q.numSpotShadows!==w||q.numSpotMaps!==Y||q.numLightProbes!==H)o.directional.length=x,o.spot.length=E,o.rectArea.length=_,o.point.length=M,o.hemi.length=y,o.directionalShadow.length=C,o.directionalShadowMap.length=C,o.pointShadow.length=b,o.pointShadowMap.length=b,o.spotShadow.length=w,o.spotShadowMap.length=w,o.directionalShadowMatrix.length=C,o.pointShadowMatrix.length=b,o.spotLightMatrix.length=w+Y-P,o.spotLightMap.length=Y,o.numSpotLightShadowsWithMaps=P,o.numLightProbes=H,q.directionalLength=x,q.pointLength=M,q.spotLength=E,q.rectAreaLength=_,q.hemiLength=y,q.numDirectionalShadows=C,q.numPointShadows=b,q.numSpotShadows=w,q.numSpotMaps=Y,q.numLightProbes=H,o.version=m_++}function u(d,f){let m=0,p=0,x=0,M=0,E=0,_=f.matrixWorldInverse;for(let y=0,C=d.length;y<C;y++){let b=d[y];if(b.isDirectionalLight){let w=o.directional[m];w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(_),m++}else if(b.isSpotLight){let w=o.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(_),x++}else if(b.isRectAreaLight){let w=o.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),c.identity(),l.copy(b.matrixWorld),l.premultiply(_),c.extractRotation(l),w.halfWidth.set(b.width*0.5,0,0),w.halfHeight.set(0,b.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(b.isPointLight){let w=o.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let w=o.hemi[E];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(_),E++}}}return{setup:h,setupView:u,state:o}}function Ou(t){let i=new y_(t),s=[],o=[];function a(f){d.camera=f,s.length=0,o.length=0}function l(f){s.push(f)}function c(f){o.push(f)}function h(){i.setup(s)}function u(f){i.setupView(s,f)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function __(t){let i=new WeakMap;function s(a,l=0){let c=i.get(a),h;if(c===void 0)h=new Ou(t),i.set(a,[h]);else if(l>=c.length)h=new Ou(t),c.push(h);else h=c[l];return h}function o(){i=new WeakMap}return{get:s,dispose:o}}class Hd extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bd extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`;function v_(t,i,s){let o=new ka,a=new Pe,l=new Pe,c=new Yt,h=new Hd({depthPacking:3201}),u=new Bd,d={},f=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:x_,fragmentShader:M_}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let M=new qt;M.setAttribute("position",new Jt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let E=new oe(M,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(P,H,q){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(P.length===0)return;let I=t.getRenderTarget(),F=t.getActiveCubeFace(),X=t.getActiveMipmapLevel(),z=t.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let fe=y!==3&&this.type===3,R=y===3&&this.type!==3;for(let de=0,j=P.length;de<j;de++){let xe=P[de],ce=xe.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",xe,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;a.copy(ce.mapSize);let Ve=ce.getFrameExtents();if(a.multiply(Ve),l.copy(ce.mapSize),a.x>f||a.y>f){if(a.x>f)l.x=Math.floor(f/Ve.x),a.x=l.x*Ve.x,ce.mapSize.x=l.x;if(a.y>f)l.y=Math.floor(f/Ve.y),a.y=l.y*Ve.y,ce.mapSize.y=l.y}if(ce.map===null||fe===!0||R===!0){let st=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(ce.map!==null)ce.map.dispose();ce.map=new os(a.x,a.y,st),ce.map.texture.name=xe.name+".shadowMap",ce.camera.updateProjectionMatrix()}t.setRenderTarget(ce.map),t.clear();let We=ce.getViewportCount();for(let st=0;st<We;st++){let mt=ce.getViewport(st);c.set(l.x*mt.x,l.y*mt.y,l.x*mt.z,l.y*mt.w),z.viewport(c),ce.updateMatrices(xe,st),o=ce.getFrustum(),w(H,q,ce.camera,xe,this.type)}if(ce.isPointLightShadow!==!0&&this.type===3)C(ce,q);ce.needsUpdate=!1}y=this.type,_.needsUpdate=!1,t.setRenderTarget(I,F,X)};function C(P,H){let q=i.update(E);if(p.defines.VSM_SAMPLES!==P.blurSamples)p.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new os(a.x,a.y);p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(H,null,q,p,E,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(H,null,q,x,E,null)}function b(P,H,q,I){let F=null,X=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(X!==void 0)F=X;else if(F=q.isPointLight===!0?u:h,t.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){let z=F.uuid,fe=H.uuid,R=d[z];if(R===void 0)R={},d[z]=R;let de=R[fe];if(de===void 0)de=F.clone(),R[fe]=de,H.addEventListener("dispose",Y);F=de}if(F.visible=H.visible,F.wireframe=H.wireframe,I===3)F.side=H.shadowSide!==null?H.shadowSide:H.side;else F.side=H.shadowSide!==null?H.shadowSide:m[H.side];if(F.alphaMap=H.alphaMap,F.alphaTest=H.alphaTest,F.map=H.map,F.clipShadows=H.clipShadows,F.clippingPlanes=H.clippingPlanes,F.clipIntersection=H.clipIntersection,F.displacementMap=H.displacementMap,F.displacementScale=H.displacementScale,F.displacementBias=H.displacementBias,F.wireframeLinewidth=H.wireframeLinewidth,F.linewidth=H.linewidth,q.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let z=t.properties.get(F);z.light=q}return F}function w(P,H,q,I,F){if(P.visible===!1)return;if(P.layers.test(H.layers)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&F===3)&&(!P.frustumCulled||o.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let fe=i.update(P),R=P.material;if(Array.isArray(R)){let de=fe.groups;for(let j=0,xe=de.length;j<xe;j++){let ce=de[j],Ve=R[ce.materialIndex];if(Ve&&Ve.visible){let We=b(P,Ve,I,F);P.onBeforeShadow(t,P,H,q,fe,We,ce),t.renderBufferDirect(q,null,fe,We,P,ce),P.onAfterShadow(t,P,H,q,fe,We,ce)}}}else if(R.visible){let de=b(P,R,I,F);P.onBeforeShadow(t,P,H,q,fe,de,null),t.renderBufferDirect(q,null,fe,de,P,null),P.onAfterShadow(t,P,H,q,fe,de,null)}}}let z=P.children;for(let fe=0,R=z.length;fe<R;fe++)w(z[fe],H,q,I,F)}function Y(P){P.target.removeEventListener("dispose",Y);for(let q in d){let I=d[q],F=P.target.uuid;if(F in I)I[F].dispose(),delete I[F]}}}var b_={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function E_(t,i){function s(){let K=!1,Le=new Yt,Me=null,Ee=new Yt(0,0,0,0);return{setMask:function(Ze){if(Me!==Ze&&!K)t.colorMask(Ze,Ze,Ze,Ze),Me=Ze},setLocked:function(Ze){K=Ze},setClear:function(Ze,Ye,Ke,Qe,Tt){if(Tt===!0)Ze*=Qe,Ye*=Qe,Ke*=Qe;if(Le.set(Ze,Ye,Ke,Qe),Ee.equals(Le)===!1)t.clearColor(Ze,Ye,Ke,Qe),Ee.copy(Le)},reset:function(){K=!1,Me=null,Ee.set(-1,0,0,0)}}}function o(){let K=!1,Le=!1,Me=null,Ee=null,Ze=null;return{setReversed:function(Ye){if(Le!==Ye){let Ke=i.get("EXT_clip_control");if(Le)Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT);else Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Qe=Ze;Ze=null,this.setClear(Qe)}Le=Ye},getReversed:function(){return Le},setTest:function(Ye){if(Ye)He(t.DEPTH_TEST);else ut(t.DEPTH_TEST)},setMask:function(Ye){if(Me!==Ye&&!K)t.depthMask(Ye),Me=Ye},setFunc:function(Ye){if(Le)Ye=b_[Ye];if(Ee!==Ye){switch(Ye){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=Ye}},setLocked:function(Ye){K=Ye},setClear:function(Ye){if(Ze!==Ye){if(Le)Ye=1-Ye;t.clearDepth(Ye),Ze=Ye}},reset:function(){K=!1,Me=null,Ee=null,Ze=null,Le=!1}}}function a(){let K=!1,Le=null,Me=null,Ee=null,Ze=null,Ye=null,Ke=null,Qe=null,Tt=null;return{setTest:function(Et){if(!K)if(Et)He(t.STENCIL_TEST);else ut(t.STENCIL_TEST)},setMask:function(Et){if(Le!==Et&&!K)t.stencilMask(Et),Le=Et},setFunc:function(Et,nn,sn){if(Me!==Et||Ee!==nn||Ze!==sn)t.stencilFunc(Et,nn,sn),Me=Et,Ee=nn,Ze=sn},setOp:function(Et,nn,sn){if(Ye!==Et||Ke!==nn||Qe!==sn)t.stencilOp(Et,nn,sn),Ye=Et,Ke=nn,Qe=sn},setLocked:function(Et){K=Et},setClear:function(Et){if(Tt!==Et)t.clearStencil(Et),Tt=Et},reset:function(){K=!1,Le=null,Me=null,Ee=null,Ze=null,Ye=null,Ke=null,Qe=null,Tt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,f={},m={},p=new WeakMap,x=[],M=null,E=!1,_=null,y=null,C=null,b=null,w=null,Y=null,P=null,H=new Ce(0,0,0),q=0,I=!1,F=null,X=null,z=null,fe=null,R=null,de=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,xe=0,ce=t.getParameter(t.VERSION);if(ce.indexOf("WebGL")!==-1)xe=parseFloat(/^WebGL (\d)/.exec(ce)[1]),j=xe>=1;else if(ce.indexOf("OpenGL ES")!==-1)xe=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),j=xe>=2;let Ve=null,We={},st=t.getParameter(t.SCISSOR_BOX),mt=t.getParameter(t.VIEWPORT),ve=new Yt().fromArray(st),Re=new Yt().fromArray(mt);function Ge(K,Le,Me,Ee){let Ze=new Uint8Array(4),Ye=t.createTexture();t.bindTexture(K,Ye),t.texParameteri(K,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(K,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ke=0;Ke<Me;Ke++)if(K===t.TEXTURE_3D||K===t.TEXTURE_2D_ARRAY)t.texImage3D(Le,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,Ze);else t.texImage2D(Le+Ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ze);return Ye}let tt={};tt[t.TEXTURE_2D]=Ge(t.TEXTURE_2D,t.TEXTURE_2D,1),tt[t.TEXTURE_CUBE_MAP]=Ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[t.TEXTURE_2D_ARRAY]=Ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),tt[t.TEXTURE_3D]=Ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),He(t.DEPTH_TEST),c.setFunc(3),lt(!1),Ie(1),He(t.CULL_FACE),it(0);function He(K){if(f[K]!==!0)t.enable(K),f[K]=!0}function ut(K){if(f[K]!==!1)t.disable(K),f[K]=!1}function rt(K,Le){if(m[K]!==Le){if(t.bindFramebuffer(K,Le),m[K]=Le,K===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=Le;if(K===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=Le;return!0}return!1}function nt(K,Le){let Me=x,Ee=!1;if(K){if(Me=p.get(Le),Me===void 0)Me=[],p.set(Le,Me);let Ze=K.textures;if(Me.length!==Ze.length||Me[0]!==t.COLOR_ATTACHMENT0){for(let Ye=0,Ke=Ze.length;Ye<Ke;Ye++)Me[Ye]=t.COLOR_ATTACHMENT0+Ye;Me.length=Ze.length,Ee=!0}}else if(Me[0]!==t.BACK)Me[0]=t.BACK,Ee=!0;if(Ee)t.drawBuffers(Me)}function Se(K){if(M!==K)return t.useProgram(K),M=K,!0;return!1}let De={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};De[103]=t.MIN,De[104]=t.MAX;let G={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function it(K,Le,Me,Ee,Ze,Ye,Ke,Qe,Tt,Et){if(K===0){if(E===!0)ut(t.BLEND),E=!1;return}if(E===!1)He(t.BLEND),E=!0;if(K!==5){if(K!==_||Et!==I){if(y!==100||w!==100)t.blendEquation(t.FUNC_ADD),y=100,w=100;if(Et)switch(K){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}C=null,b=null,Y=null,P=null,H.set(0,0,0),q=0,_=K,I=Et}return}if(Ze=Ze||Le,Ye=Ye||Me,Ke=Ke||Ee,Le!==y||Ze!==w)t.blendEquationSeparate(De[Le],De[Ze]),y=Le,w=Ze;if(Me!==C||Ee!==b||Ye!==Y||Ke!==P)t.blendFuncSeparate(G[Me],G[Ee],G[Ye],G[Ke]),C=Me,b=Ee,Y=Ye,P=Ke;if(Qe.equals(H)===!1||Tt!==q)t.blendColor(Qe.r,Qe.g,Qe.b,Tt),H.copy(Qe),q=Tt;_=K,I=!1}function Fe(K,Le){K.side===2?ut(t.CULL_FACE):He(t.CULL_FACE);let Me=K.side===1;if(Le)Me=!Me;lt(Me),K.blending===1&&K.transparent===!1?it(0):it(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),c.setFunc(K.depthFunc),c.setTest(K.depthTest),c.setMask(K.depthWrite),l.setMask(K.colorWrite);let Ee=K.stencilWrite;if(h.setTest(Ee),Ee)h.setMask(K.stencilWriteMask),h.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),h.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass);ze(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?He(t.SAMPLE_ALPHA_TO_COVERAGE):ut(t.SAMPLE_ALPHA_TO_COVERAGE)}function lt(K){if(F!==K){if(K)t.frontFace(t.CW);else t.frontFace(t.CCW);F=K}}function Ie(K){if(K!==0){if(He(t.CULL_FACE),K!==X)if(K===1)t.cullFace(t.BACK);else if(K===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ut(t.CULL_FACE);X=K}function xt(K){if(K!==z){if(j)t.lineWidth(K);z=K}}function ze(K,Le,Me){if(K){if(He(t.POLYGON_OFFSET_FILL),fe!==Le||R!==Me)t.polygonOffset(Le,Me),fe=Le,R=Me}else ut(t.POLYGON_OFFSET_FILL)}function O(K){if(K)He(t.SCISSOR_TEST);else ut(t.SCISSOR_TEST)}function A(K){if(K===void 0)K=t.TEXTURE0+de-1;if(Ve!==K)t.activeTexture(K),Ve=K}function S(K,Le,Me){if(Me===void 0)if(Ve===null)Me=t.TEXTURE0+de-1;else Me=Ve;let Ee=We[Me];if(Ee===void 0)Ee={type:void 0,texture:void 0},We[Me]=Ee;if(Ee.type!==K||Ee.texture!==Le){if(Ve!==Me)t.activeTexture(Me),Ve=Me;t.bindTexture(K,Le||tt[K]),Ee.type=K,Ee.texture=Le}}function D(){let K=We[Ve];if(K!==void 0&&K.type!==void 0)t.bindTexture(K.type,null),K.type=void 0,K.texture=void 0}function Q(){try{t.compressedTexImage2D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function V(){try{t.compressedTexImage3D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ee(){try{t.texSubImage2D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function _e(){try{t.texSubImage3D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function we(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ot(){try{t.texStorage2D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ae(){try{t.texStorage3D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ne(){try{t.texImage2D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Je(){try{t.texImage3D.apply(t,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ct(K){if(ve.equals(K)===!1)t.scissor(K.x,K.y,K.z,K.w),ve.copy(K)}function Xe(K){if(Re.equals(K)===!1)t.viewport(K.x,K.y,K.z,K.w),Re.copy(K)}function ht(K,Le){let Me=d.get(Le);if(Me===void 0)Me=new WeakMap,d.set(Le,Me);let Ee=Me.get(K);if(Ee===void 0)Ee=t.getUniformBlockIndex(Le,K.name),Me.set(K,Ee)}function yt(K,Le){let Ee=d.get(Le).get(K);if(u.get(Le)!==Ee)t.uniformBlockBinding(Le,Ee,K.__bindingPointIndex),u.set(Le,Ee)}function wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Ve=null,We={},m={},p=new WeakMap,x=[],M=null,E=!1,_=null,y=null,C=null,b=null,w=null,Y=null,P=null,H=new Ce(0,0,0),q=0,I=!1,F=null,X=null,z=null,fe=null,R=null,ve.set(0,0,t.canvas.width,t.canvas.height),Re.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:He,disable:ut,bindFramebuffer:rt,drawBuffers:nt,useProgram:Se,setBlending:it,setMaterial:Fe,setFlipSided:lt,setCullFace:Ie,setLineWidth:xt,setPolygonOffset:ze,setScissorTest:O,activeTexture:A,bindTexture:S,unbindTexture:D,compressedTexImage2D:Q,compressedTexImage3D:V,texImage2D:Ne,texImage3D:Je,updateUBOMapping:ht,uniformBlockBinding:yt,texStorage2D:ot,texStorage3D:Ae,texSubImage2D:ee,texSubImage3D:_e,compressedTexSubImage2D:pe,compressedTexSubImage3D:we,scissor:ct,viewport:Xe,reset:wt}}function Uu(t,i,s,o){let a=S_(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function S_(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function w_(t,i,s,o,a,l,c){let h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Pe,f=new WeakMap,m,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function M(A,S){return x?new OffscreenCanvas(A,S):ho("canvas")}function E(A,S,D){let Q=1,V=O(A);if(V.width>D||V.height>D)Q=D/Math.max(V.width,V.height);if(Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ee=Math.floor(Q*V.width),_e=Math.floor(Q*V.height);if(m===void 0)m=M(ee,_e);let pe=S?M(ee,_e):m;return pe.width=ee,pe.height=_e,pe.getContext("2d").drawImage(A,0,0,ee,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+ee+"x"+_e+")."),pe}else{if("data"in A)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+").");return A}return A}function _(A){return A.generateMipmaps}function y(A){t.generateMipmap(A)}function C(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function b(A,S,D,Q,V=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=S;if(S===t.RED){if(D===t.FLOAT)ee=t.R32F;if(D===t.HALF_FLOAT)ee=t.R16F;if(D===t.UNSIGNED_BYTE)ee=t.R8}if(S===t.RED_INTEGER){if(D===t.UNSIGNED_BYTE)ee=t.R8UI;if(D===t.UNSIGNED_SHORT)ee=t.R16UI;if(D===t.UNSIGNED_INT)ee=t.R32UI;if(D===t.BYTE)ee=t.R8I;if(D===t.SHORT)ee=t.R16I;if(D===t.INT)ee=t.R32I}if(S===t.RG){if(D===t.FLOAT)ee=t.RG32F;if(D===t.HALF_FLOAT)ee=t.RG16F;if(D===t.UNSIGNED_BYTE)ee=t.RG8}if(S===t.RG_INTEGER){if(D===t.UNSIGNED_BYTE)ee=t.RG8UI;if(D===t.UNSIGNED_SHORT)ee=t.RG16UI;if(D===t.UNSIGNED_INT)ee=t.RG32UI;if(D===t.BYTE)ee=t.RG8I;if(D===t.SHORT)ee=t.RG16I;if(D===t.INT)ee=t.RG32I}if(S===t.RGB_INTEGER){if(D===t.UNSIGNED_BYTE)ee=t.RGB8UI;if(D===t.UNSIGNED_SHORT)ee=t.RGB16UI;if(D===t.UNSIGNED_INT)ee=t.RGB32UI;if(D===t.BYTE)ee=t.RGB8I;if(D===t.SHORT)ee=t.RGB16I;if(D===t.INT)ee=t.RGB32I}if(S===t.RGBA_INTEGER){if(D===t.UNSIGNED_BYTE)ee=t.RGBA8UI;if(D===t.UNSIGNED_SHORT)ee=t.RGBA16UI;if(D===t.UNSIGNED_INT)ee=t.RGBA32UI;if(D===t.BYTE)ee=t.RGBA8I;if(D===t.SHORT)ee=t.RGBA16I;if(D===t.INT)ee=t.RGBA32I}if(S===t.RGB){if(D===t.UNSIGNED_INT_5_9_9_9_REV)ee=t.RGB9_E5}if(S===t.RGBA){let _e=V?"linear":Ut.getTransfer(Q);if(D===t.FLOAT)ee=t.RGBA32F;if(D===t.HALF_FLOAT)ee=t.RGBA16F;if(D===t.UNSIGNED_BYTE)ee=_e==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(D===t.UNSIGNED_SHORT_4_4_4_4)ee=t.RGBA4;if(D===t.UNSIGNED_SHORT_5_5_5_1)ee=t.RGB5_A1}if(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)i.get("EXT_color_buffer_float");return ee}function w(A,S){let D;if(A){if(S===null||S===1014||S===1020)D=t.DEPTH24_STENCIL8;else if(S===1015)D=t.DEPTH32F_STENCIL8;else if(S===1012)D=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===1014||S===1020)D=t.DEPTH_COMPONENT24;else if(S===1015)D=t.DEPTH_COMPONENT32F;else if(S===1012)D=t.DEPTH_COMPONENT16;return D}function Y(A,S){if(_(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006)return Math.log2(Math.max(S.width,S.height))+1;else if(A.mipmaps!==void 0&&A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return S.mipmaps.length;else return 1}function P(A){let S=A.target;if(S.removeEventListener("dispose",P),q(S),S.isVideoTexture)f.delete(S)}function H(A){let S=A.target;S.removeEventListener("dispose",H),F(S)}function q(A){let S=o.get(A);if(S.__webglInit===void 0)return;let D=A.source,Q=p.get(D);if(Q){let V=Q[S.__cacheKey];if(V.usedTimes--,V.usedTimes===0)I(A);if(Object.keys(Q).length===0)p.delete(D)}o.remove(A)}function I(A){let S=o.get(A);t.deleteTexture(S.__webglTexture);let D=A.source,Q=p.get(D);delete Q[S.__cacheKey],c.memory.textures--}function F(A){let S=o.get(A);if(A.depthTexture)A.depthTexture.dispose(),o.remove(A.depthTexture);if(A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let V=0;V<S.__webglFramebuffer[Q].length;V++)t.deleteFramebuffer(S.__webglFramebuffer[Q][V]);else t.deleteFramebuffer(S.__webglFramebuffer[Q]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)t.deleteFramebuffer(S.__webglFramebuffer[Q]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)if(S.__webglColorRenderbuffer[Q])t.deleteRenderbuffer(S.__webglColorRenderbuffer[Q])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let D=A.textures;for(let Q=0,V=D.length;Q<V;Q++){let ee=o.get(D[Q]);if(ee.__webglTexture)t.deleteTexture(ee.__webglTexture),c.memory.textures--;o.remove(D[Q])}o.remove(A)}let X=0;function z(){X=0}function fe(){let A=X;if(A>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures);return X+=1,A}function R(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function de(A,S){let D=o.get(A);if(A.isVideoTexture)xt(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(D,A,S);return}}s.bindTexture(t.TEXTURE_2D,D.__webglTexture,t.TEXTURE0+S)}function j(A,S){let D=o.get(A);if(A.version>0&&D.__version!==A.version){Re(D,A,S);return}s.bindTexture(t.TEXTURE_2D_ARRAY,D.__webglTexture,t.TEXTURE0+S)}function xe(A,S){let D=o.get(A);if(A.version>0&&D.__version!==A.version){Re(D,A,S);return}s.bindTexture(t.TEXTURE_3D,D.__webglTexture,t.TEXTURE0+S)}function ce(A,S){let D=o.get(A);if(A.version>0&&D.__version!==A.version){Ge(D,A,S);return}s.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+S)}let Ve={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},We={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},st={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function mt(A,S){if(S.type===1015&&i.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(A,t.TEXTURE_WRAP_S,Ve[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Ve[S.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,Ve[S.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,We[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,We[S.minFilter]),S.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,st[S.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||o.get(S).__currentAnisotropy){let D=i.get("EXT_texture_filter_anisotropic");t.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),o.get(S).__currentAnisotropy=S.anisotropy}}}function ve(A,S){let D=!1;if(A.__webglInit===void 0)A.__webglInit=!0,S.addEventListener("dispose",P);let Q=S.source,V=p.get(Q);if(V===void 0)V={},p.set(Q,V);let ee=R(S);if(ee!==A.__cacheKey){if(V[ee]===void 0)V[ee]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,D=!0;V[ee].usedTimes++;let _e=V[A.__cacheKey];if(_e!==void 0){if(V[A.__cacheKey].usedTimes--,_e.usedTimes===0)I(S)}A.__cacheKey=ee,A.__webglTexture=V[ee].texture}return D}function Re(A,S,D){let Q=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)Q=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)Q=t.TEXTURE_3D;let V=ve(A,S),ee=S.source;s.bindTexture(Q,A.__webglTexture,t.TEXTURE0+D);let _e=o.get(ee);if(ee.version!==_e.__version||V===!0){s.activeTexture(t.TEXTURE0+D);let pe=Ut.getPrimaries(Ut.workingColorSpace),we=S.colorSpace===""?null:Ut.getPrimaries(S.colorSpace),ot=S.colorSpace===""||pe===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ae=E(S.image,!1,a.maxTextureSize);Ae=ze(S,Ae);let Ne=l.convert(S.format,S.colorSpace),Je=l.convert(S.type),ct=b(S.internalFormat,Ne,Je,S.colorSpace,S.isVideoTexture);mt(Q,S);let Xe,ht=S.mipmaps,yt=S.isVideoTexture!==!0,wt=_e.__version===void 0||V===!0,K=ee.dataReady,Le=Y(S,Ae);if(S.isDepthTexture){if(ct=w(S.format===1027,S.type),wt)if(yt)s.texStorage2D(t.TEXTURE_2D,1,ct,Ae.width,Ae.height);else s.texImage2D(t.TEXTURE_2D,0,ct,Ae.width,Ae.height,0,Ne,Je,null)}else if(S.isDataTexture)if(ht.length>0){if(yt&&wt)s.texStorage2D(t.TEXTURE_2D,Le,ct,ht[0].width,ht[0].height);for(let Me=0,Ee=ht.length;Me<Ee;Me++)if(Xe=ht[Me],yt){if(K)s.texSubImage2D(t.TEXTURE_2D,Me,0,0,Xe.width,Xe.height,Ne,Je,Xe.data)}else s.texImage2D(t.TEXTURE_2D,Me,ct,Xe.width,Xe.height,0,Ne,Je,Xe.data);S.generateMipmaps=!1}else if(yt){if(wt)s.texStorage2D(t.TEXTURE_2D,Le,ct,Ae.width,Ae.height);if(K)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Ne,Je,Ae.data)}else s.texImage2D(t.TEXTURE_2D,0,ct,Ae.width,Ae.height,0,Ne,Je,Ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(yt&&wt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Le,ct,ht[0].width,ht[0].height,Ae.depth);for(let Me=0,Ee=ht.length;Me<Ee;Me++)if(Xe=ht[Me],S.format!==1023)if(Ne!==null)if(yt){if(K)if(S.layerUpdates.size>0){let Ze=Uu(Xe.width,Xe.height,S.format,S.type);for(let Ye of S.layerUpdates){let Ke=Xe.data.subarray(Ye*Ze/Xe.data.BYTES_PER_ELEMENT,(Ye+1)*Ze/Xe.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,Ye,Xe.width,Xe.height,1,Ne,Ke)}S.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,Xe.width,Xe.height,Ae.depth,Ne,Xe.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Me,ct,Xe.width,Xe.height,Ae.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(yt){if(K)s.texSubImage3D(t.TEXTURE_2D_ARRAY,Me,0,0,0,Xe.width,Xe.height,Ae.depth,Ne,Je,Xe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,Me,ct,Xe.width,Xe.height,Ae.depth,0,Ne,Je,Xe.data)}else{if(yt&&wt)s.texStorage2D(t.TEXTURE_2D,Le,ct,ht[0].width,ht[0].height);for(let Me=0,Ee=ht.length;Me<Ee;Me++)if(Xe=ht[Me],S.format!==1023)if(Ne!==null)if(yt){if(K)s.compressedTexSubImage2D(t.TEXTURE_2D,Me,0,0,Xe.width,Xe.height,Ne,Xe.data)}else s.compressedTexImage2D(t.TEXTURE_2D,Me,ct,Xe.width,Xe.height,0,Xe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(yt){if(K)s.texSubImage2D(t.TEXTURE_2D,Me,0,0,Xe.width,Xe.height,Ne,Je,Xe.data)}else s.texImage2D(t.TEXTURE_2D,Me,ct,Xe.width,Xe.height,0,Ne,Je,Xe.data)}else if(S.isDataArrayTexture)if(yt){if(wt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Le,ct,Ae.width,Ae.height,Ae.depth);if(K)if(S.layerUpdates.size>0){let Me=Uu(Ae.width,Ae.height,S.format,S.type);for(let Ee of S.layerUpdates){let Ze=Ae.data.subarray(Ee*Me/Ae.data.BYTES_PER_ELEMENT,(Ee+1)*Me/Ae.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ee,Ae.width,Ae.height,1,Ne,Je,Ze)}S.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ne,Je,Ae.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,ct,Ae.width,Ae.height,Ae.depth,0,Ne,Je,Ae.data);else if(S.isData3DTexture)if(yt){if(wt)s.texStorage3D(t.TEXTURE_3D,Le,ct,Ae.width,Ae.height,Ae.depth);if(K)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ne,Je,Ae.data)}else s.texImage3D(t.TEXTURE_3D,0,ct,Ae.width,Ae.height,Ae.depth,0,Ne,Je,Ae.data);else if(S.isFramebufferTexture){if(wt)if(yt)s.texStorage2D(t.TEXTURE_2D,Le,ct,Ae.width,Ae.height);else{let Me=Ae.width,Ee=Ae.height;for(let Ze=0;Ze<Le;Ze++)s.texImage2D(t.TEXTURE_2D,Ze,ct,Me,Ee,0,Ne,Je,null),Me>>=1,Ee>>=1}}else if(ht.length>0){if(yt&&wt){let Me=O(ht[0]);s.texStorage2D(t.TEXTURE_2D,Le,ct,Me.width,Me.height)}for(let Me=0,Ee=ht.length;Me<Ee;Me++)if(Xe=ht[Me],yt){if(K)s.texSubImage2D(t.TEXTURE_2D,Me,0,0,Ne,Je,Xe)}else s.texImage2D(t.TEXTURE_2D,Me,ct,Ne,Je,Xe);S.generateMipmaps=!1}else if(yt){if(wt){let Me=O(Ae);s.texStorage2D(t.TEXTURE_2D,Le,ct,Me.width,Me.height)}if(K)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ne,Je,Ae)}else s.texImage2D(t.TEXTURE_2D,0,ct,Ne,Je,Ae);if(_(S))y(Q);if(_e.__version=ee.version,S.onUpdate)S.onUpdate(S)}A.__version=S.version}function Ge(A,S,D){if(S.image.length!==6)return;let Q=ve(A,S),V=S.source;s.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+D);let ee=o.get(V);if(V.version!==ee.__version||Q===!0){s.activeTexture(t.TEXTURE0+D);let _e=Ut.getPrimaries(Ut.workingColorSpace),pe=S.colorSpace===""?null:Ut.getPrimaries(S.colorSpace),we=S.colorSpace===""||_e===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,Ae=S.image[0]&&S.image[0].isDataTexture,Ne=[];for(let Ee=0;Ee<6;Ee++){if(!ot&&!Ae)Ne[Ee]=E(S.image[Ee],!0,a.maxCubemapSize);else Ne[Ee]=Ae?S.image[Ee].image:S.image[Ee];Ne[Ee]=ze(S,Ne[Ee])}let Je=Ne[0],ct=l.convert(S.format,S.colorSpace),Xe=l.convert(S.type),ht=b(S.internalFormat,ct,Xe,S.colorSpace),yt=S.isVideoTexture!==!0,wt=ee.__version===void 0||Q===!0,K=V.dataReady,Le=Y(S,Je);mt(t.TEXTURE_CUBE_MAP,S);let Me;if(ot){if(yt&&wt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ht,Je.width,Je.height);for(let Ee=0;Ee<6;Ee++){Me=Ne[Ee].mipmaps;for(let Ze=0;Ze<Me.length;Ze++){let Ye=Me[Ze];if(S.format!==1023)if(ct!==null)if(yt){if(K)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,Ye.width,Ye.height,ct,Ye.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,ht,Ye.width,Ye.height,0,Ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(yt){if(K)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,Ye.width,Ye.height,ct,Xe,Ye.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,ht,Ye.width,Ye.height,0,ct,Xe,Ye.data)}}}else{if(Me=S.mipmaps,yt&&wt){if(Me.length>0)Le++;let Ee=O(Ne[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ht,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ae){if(yt){if(K)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ne[Ee].width,Ne[Ee].height,ct,Xe,Ne[Ee].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ht,Ne[Ee].width,Ne[Ee].height,0,ct,Xe,Ne[Ee].data);for(let Ze=0;Ze<Me.length;Ze++){let Ke=Me[Ze].image[Ee].image;if(yt){if(K)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,Ke.width,Ke.height,ct,Xe,Ke.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,ht,Ke.width,Ke.height,0,ct,Xe,Ke.data)}}else{if(yt){if(K)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ct,Xe,Ne[Ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ht,ct,Xe,Ne[Ee]);for(let Ze=0;Ze<Me.length;Ze++){let Ye=Me[Ze];if(yt){if(K)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,ct,Xe,Ye.image[Ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,ht,ct,Xe,Ye.image[Ee])}}}if(_(S))y(t.TEXTURE_CUBE_MAP);if(ee.__version=V.version,S.onUpdate)S.onUpdate(S)}A.__version=S.version}function tt(A,S,D,Q,V,ee){let _e=l.convert(D.format,D.colorSpace),pe=l.convert(D.type),we=b(D.internalFormat,_e,pe,D.colorSpace),ot=o.get(S),Ae=o.get(D);if(Ae.__renderTarget=S,!ot.__hasExternalTextures){let Ne=Math.max(1,S.width>>ee),Je=Math.max(1,S.height>>ee);if(V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY)s.texImage3D(V,ee,we,Ne,Je,S.depth,0,_e,pe,null);else s.texImage2D(V,ee,we,Ne,Je,0,_e,pe,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,A),Ie(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,V,Ae.__webglTexture,0,lt(S));else if(V===t.TEXTURE_2D||V>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,Q,V,Ae.__webglTexture,ee);s.bindFramebuffer(t.FRAMEBUFFER,null)}function He(A,S,D){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let Q=S.depthTexture,V=Q&&Q.isDepthTexture?Q.type:null,ee=w(S.stencilBuffer,V),_e=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=lt(S);if(Ie(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,ee,S.width,S.height);else if(D)t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,ee,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,ee,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,A)}else{let Q=S.textures;for(let V=0;V<Q.length;V++){let ee=Q[V],_e=l.convert(ee.format,ee.colorSpace),pe=l.convert(ee.type),we=b(ee.internalFormat,_e,pe,ee.colorSpace),ot=lt(S);if(D&&Ie(S)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,we,S.width,S.height);else if(Ie(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot,we,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,we,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ut(A,S){if(S&&S.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=o.get(S.depthTexture);if(Q.__renderTarget=S,!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0;de(S.depthTexture,0);let V=Q.__webglTexture,ee=lt(S);if(S.depthTexture.format===1026)if(Ie(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,V,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,V,0);else if(S.depthTexture.format===1027)if(Ie(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,V,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,V,0);else throw Error("Unknown depthTexture format")}function rt(A){let S=o.get(A),D=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(Q){let V=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",V)};Q.addEventListener("dispose",V),S.__depthDisposeCallback=V}S.__boundDepthTexture=Q}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(D)throw Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,A)}else if(D){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=t.createRenderbuffer(),He(S.__webglDepthbuffer[Q],A,!1);else{let V=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[Q];t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,V,t.RENDERBUFFER,ee)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),He(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,V=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,V),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,V)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function nt(A,S,D){let Q=o.get(A);if(S!==void 0)tt(Q.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(D!==void 0)rt(A)}function Se(A){let S=A.texture,D=o.get(A),Q=o.get(S);A.addEventListener("dispose",H);let V=A.textures,ee=A.isWebGLCubeRenderTarget===!0,_e=V.length>1;if(!_e){if(Q.__webglTexture===void 0)Q.__webglTexture=t.createTexture();Q.__version=S.version,c.memory.textures++}if(ee){D.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer[pe]=[];for(let we=0;we<S.mipmaps.length;we++)D.__webglFramebuffer[pe][we]=t.createFramebuffer()}else D.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)D.__webglFramebuffer[pe]=t.createFramebuffer()}else D.__webglFramebuffer=t.createFramebuffer();if(_e)for(let pe=0,we=V.length;pe<we;pe++){let ot=o.get(V[pe]);if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture(),c.memory.textures++}if(A.samples>0&&Ie(A)===!1){D.__webglMultisampledFramebuffer=t.createFramebuffer(),D.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let pe=0;pe<V.length;pe++){let we=V[pe];D.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,D.__webglColorRenderbuffer[pe]);let ot=l.convert(we.format,we.colorSpace),Ae=l.convert(we.type),Ne=b(we.internalFormat,ot,Ae,we.colorSpace,A.isXRRenderTarget===!0),Je=lt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Je,Ne,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,D.__webglColorRenderbuffer[pe])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)D.__webglDepthRenderbuffer=t.createRenderbuffer(),He(D.__webglDepthRenderbuffer,A,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){s.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(t.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)tt(D.__webglFramebuffer[pe][we],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,we);else tt(D.__webglFramebuffer[pe],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);if(_(S))y(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(_e){for(let pe=0,we=V.length;pe<we;pe++){let ot=V[pe],Ae=o.get(ot);if(s.bindTexture(t.TEXTURE_2D,Ae.__webglTexture),mt(t.TEXTURE_2D,ot),tt(D.__webglFramebuffer,A,ot,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,0),_(ot))y(t.TEXTURE_2D)}s.unbindTexture()}else{let pe=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)pe=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(pe,Q.__webglTexture),mt(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)tt(D.__webglFramebuffer[we],A,S,t.COLOR_ATTACHMENT0,pe,we);else tt(D.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,pe,0);if(_(S))y(pe);s.unbindTexture()}if(A.depthBuffer)rt(A)}function De(A){let S=A.textures;for(let D=0,Q=S.length;D<Q;D++){let V=S[D];if(_(V)){let ee=C(A),_e=o.get(V).__webglTexture;s.bindTexture(ee,_e),y(ee),s.unbindTexture()}}}let G=[],it=[];function Fe(A){if(A.samples>0){if(Ie(A)===!1){let{textures:S,width:D,height:Q}=A,V=t.COLOR_BUFFER_BIT,ee=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=o.get(A),pe=S.length>1;if(pe)for(let we=0;we<S.length;we++)s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let we=0;we<S.length;we++){if(A.resolveDepthBuffer){if(A.depthBuffer)V|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)V|=t.STENCIL_BUFFER_BIT}if(pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);let ot=o.get(S[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ot,0)}if(t.blitFramebuffer(0,0,D,Q,0,0,D,Q,V,t.NEAREST),u===!0){if(G.length=0,it.length=0,G.push(t.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1)G.push(ee),it.push(ee),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,it);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,G)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<S.length;we++){s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);let ot=o.get(S[we]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,ot,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&u){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function lt(A){return Math.min(a.maxSamples,A.samples)}function Ie(A){let S=o.get(A);return A.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(A){let S=c.render.frame;if(f.get(A)!==S)f.set(A,S),A.update()}function ze(A,S){let{colorSpace:D,format:Q,type:V}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return S;if(D!=="srgb-linear"&&D!=="")if(Ut.getTransfer(D)==="srgb"){if(Q!==1023||V!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",D);return S}function O(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)d.width=A.displayWidth,d.height=A.displayHeight;else d.width=A.width,d.height=A.height;return d}this.allocateTextureUnit=fe,this.resetTextureUnits=z,this.setTexture2D=de,this.setTexture2DArray=j,this.setTexture3D=xe,this.setTextureCube=ce,this.rebindTextures=nt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Ie}function T_(t,i){function s(o,a=""){let l,c=Ut.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class kd extends xn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Lt extends Wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var R_={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let M of t.hand.values()){let E=i.getJointPose(M,s),_=this._getHandJoint(u,M);if(E!==null)_.matrix.fromArray(E.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=E.radius;_.visible=E!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],m=d.position.distanceTo(f.position),p=0.02,x=0.005;if(u.inputState.pinching&&m>p+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=p-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(R_)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Lt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`;class zd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new pn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new gi({vertexShader:A_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new oe(new mn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gd extends Is{constructor(t,i){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,f=null,m=null,p=null,x=null,M=new zd,E=i.getContextAttributes(),_=null,y=null,C=[],b=[],w=new Pe,Y=null,P=new xn;P.viewport=new Yt;let H=new xn;H.viewport=new Yt;let q=[P,H],I=new kd,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let Re=C[ve];if(Re===void 0)Re=new La,C[ve]=Re;return Re.getTargetRaySpace()},this.getControllerGrip=function(ve){let Re=C[ve];if(Re===void 0)Re=new La,C[ve]=Re;return Re.getGripSpace()},this.getHand=function(ve){let Re=C[ve];if(Re===void 0)Re=new La,C[ve]=Re;return Re.getHandSpace()};function z(ve){let Re=b.indexOf(ve.inputSource);if(Re===-1)return;let Ge=C[Re];if(Ge!==void 0)Ge.update(ve.inputSource,ve.frame,u||l),Ge.dispatchEvent({type:ve.type,data:ve.inputSource})}function fe(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",fe),o.removeEventListener("inputsourceschange",R);for(let ve=0;ve<C.length;ve++){let Re=b[ve];if(Re===null)continue;b[ve]=null,C[ve].disconnect(Re)}F=null,X=null,M.reset(),t.setRenderTarget(_),p=null,m=null,f=null,o=null,y=null,mt.stop(),s.isPresenting=!1,t.setPixelRatio(Y),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){if(a=ve,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){if(c=ve,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(ve){u=ve},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(ve){if(o=ve,o!==null){if(_=t.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",fe),o.addEventListener("inputsourceschange",R),E.xrCompatible!==!0)await i.makeXRCompatible();if(Y=t.getPixelRatio(),t.getSize(w),o.renderState.layers===void 0){let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(o,i,Re),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new os(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil})}else{let Re=null,Ge=null,tt=null;if(E.depth)tt=E.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Re=E.stencil?1027:1026,Ge=E.stencil?1020:1014;let He={colorFormat:i.RGBA8,depthFormat:tt,scaleFactor:a};f=new XRWebGLBinding(o,i),m=f.createProjectionLayer(He),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new os(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Fc(m.textureWidth,m.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),mt.setContext(o),mt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function R(ve){for(let Re=0;Re<ve.removed.length;Re++){let Ge=ve.removed[Re],tt=b.indexOf(Ge);if(tt>=0)b[tt]=null,C[tt].disconnect(Ge)}for(let Re=0;Re<ve.added.length;Re++){let Ge=ve.added[Re],tt=b.indexOf(Ge);if(tt===-1){for(let ut=0;ut<C.length;ut++)if(ut>=b.length){b.push(Ge),tt=ut;break}else if(b[ut]===null){b[ut]=Ge,tt=ut;break}if(tt===-1)break}let He=C[tt];if(He)He.connect(Ge)}}let de=new B,j=new B;function xe(ve,Re,Ge){de.setFromMatrixPosition(Re.matrixWorld),j.setFromMatrixPosition(Ge.matrixWorld);let tt=de.distanceTo(j),He=Re.projectionMatrix.elements,ut=Ge.projectionMatrix.elements,rt=He[14]/(He[10]-1),nt=He[14]/(He[10]+1),Se=(He[9]+1)/He[5],De=(He[9]-1)/He[5],G=(He[8]-1)/He[0],it=(ut[8]+1)/ut[0],Fe=rt*G,lt=rt*it,Ie=tt/(-G+it),xt=Ie*-G;if(Re.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.translateX(xt),ve.translateZ(Ie),ve.matrixWorld.compose(ve.position,ve.quaternion,ve.scale),ve.matrixWorldInverse.copy(ve.matrixWorld).invert(),He[10]===-1)ve.projectionMatrix.copy(Re.projectionMatrix),ve.projectionMatrixInverse.copy(Re.projectionMatrixInverse);else{let ze=rt+Ie,O=nt+Ie,A=Fe-xt,S=lt+(tt-xt),D=Se*nt/O*ze,Q=De*nt/O*ze;ve.projectionMatrix.makePerspective(A,S,D,Q,ze,O),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert()}}function ce(ve,Re){if(Re===null)ve.matrixWorld.copy(ve.matrix);else ve.matrixWorld.multiplyMatrices(Re.matrixWorld,ve.matrix);ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(o===null)return;let{near:Re,far:Ge}=ve;if(M.texture!==null){if(M.depthNear>0)Re=M.depthNear;if(M.depthFar>0)Ge=M.depthFar}if(I.near=H.near=P.near=Re,I.far=H.far=P.far=Ge,F!==I.near||X!==I.far)o.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,X=I.far;P.layers.mask=ve.layers.mask|2,H.layers.mask=ve.layers.mask|4,I.layers.mask=P.layers.mask|H.layers.mask;let tt=ve.parent,He=I.cameras;ce(I,tt);for(let ut=0;ut<He.length;ut++)ce(He[ut],tt);if(He.length===2)xe(I,P,H);else I.projectionMatrix.copy(P.projectionMatrix);Ve(ve,I,tt)};function Ve(ve,Re,Ge){if(Ge===null)ve.matrix.copy(Re.matrixWorld);else ve.matrix.copy(Ge.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(Re.matrixWorld);if(ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(Re.projectionMatrix),ve.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ve.isPerspectiveCamera)ve.fov=mr*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(m===null&&p===null)return;return h},this.setFoveation=function(ve){if(h=ve,m!==null)m.fixedFoveation=ve;if(p!==null&&p.fixedFoveation!==void 0)p.fixedFoveation=ve},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(I)};let We=null;function st(ve,Re){if(d=Re.getViewerPose(u||l),x=Re,d!==null){let Ge=d.views;if(p!==null)t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y);let tt=!1;if(Ge.length!==I.cameras.length)I.cameras.length=0,tt=!0;for(let ut=0;ut<Ge.length;ut++){let rt=Ge[ut],nt=null;if(p!==null)nt=p.getViewport(rt);else{let De=f.getViewSubImage(m,rt);if(nt=De.viewport,ut===0)t.setRenderTargetTextures(y,De.colorTexture,m.ignoreDepthValues?void 0:De.depthStencilTexture),t.setRenderTarget(y)}let Se=q[ut];if(Se===void 0)Se=new xn,Se.layers.enable(ut),Se.viewport=new Yt,q[ut]=Se;if(Se.matrix.fromArray(rt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(rt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(nt.x,nt.y,nt.width,nt.height),ut===0)I.matrix.copy(Se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(tt===!0)I.cameras.push(Se)}let He=o.enabledFeatures;if(He&&He.includes("depth-sensing")){let ut=f.getDepthInformation(Ge[0]);if(ut&&ut.isValid&&ut.texture)M.init(t,ut,o.renderState)}}for(let Ge=0;Ge<C.length;Ge++){let tt=b[Ge],He=C[Ge];if(tt!==null&&He!==void 0)He.update(tt,Re,u||l)}if(We)We(ve,Re);if(Re.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:Re});x=null}let mt=new Ad;mt.setAnimationLoop(st),this.setAnimationLoop=function(ve){We=ve},this.dispose=function(){}}}var ws=new ri,P_=new At;function I_(t,i){function s(_,y){if(_.matrixAutoUpdate===!0)_.updateMatrix();y.value.copy(_.matrix)}function o(_,y){if(y.color.getRGB(_.fogColor.value,wd(t)),y.isFog)_.fogNear.value=y.near,_.fogFar.value=y.far;else if(y.isFogExp2)_.fogDensity.value=y.density}function a(_,y,C,b,w){if(y.isMeshBasicMaterial)l(_,y);else if(y.isMeshLambertMaterial)l(_,y);else if(y.isMeshToonMaterial)l(_,y),m(_,y);else if(y.isMeshPhongMaterial)l(_,y),f(_,y);else if(y.isMeshStandardMaterial){if(l(_,y),p(_,y),y.isMeshPhysicalMaterial)x(_,y,w)}else if(y.isMeshMatcapMaterial)l(_,y),M(_,y);else if(y.isMeshDepthMaterial)l(_,y);else if(y.isMeshDistanceMaterial)l(_,y),E(_,y);else if(y.isMeshNormalMaterial)l(_,y);else if(y.isLineBasicMaterial){if(c(_,y),y.isLineDashedMaterial)h(_,y)}else if(y.isPointsMaterial)u(_,y,C,b);else if(y.isSpriteMaterial)d(_,y);else if(y.isShadowMaterial)_.color.value.copy(y.color),_.opacity.value=y.opacity;else if(y.isShaderMaterial)y.uniformsNeedUpdate=!1}function l(_,y){if(_.opacity.value=y.opacity,y.color)_.diffuse.value.copy(y.color);if(y.emissive)_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity);if(y.map)_.map.value=y.map,s(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.bumpMap){if(_.bumpMap.value=y.bumpMap,s(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===1)_.bumpScale.value*=-1}if(y.normalMap){if(_.normalMap.value=y.normalMap,s(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===1)_.normalScale.value.negate()}if(y.displacementMap)_.displacementMap.value=y.displacementMap,s(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias;if(y.emissiveMap)_.emissiveMap.value=y.emissiveMap,s(y.emissiveMap,_.emissiveMapTransform);if(y.specularMap)_.specularMap.value=y.specularMap,s(y.specularMap,_.specularMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest;let C=i.get(y),{envMap:b,envMapRotation:w}=C;if(b){if(_.envMap.value=b,ws.copy(w),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)ws.y*=-1,ws.z*=-1;_.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ws)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio}if(y.lightMap)_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,s(y.lightMap,_.lightMapTransform);if(y.aoMap)_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,s(y.aoMap,_.aoMapTransform)}function c(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map)_.map.value=y.map,s(y.map,_.mapTransform)}function h(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function u(_,y,C,b){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*C,_.scale.value=b*0.5,y.map)_.map.value=y.map,s(y.map,_.uvTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function d(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map)_.map.value=y.map,s(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function f(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,0.0001)}function m(_,y){if(y.gradientMap)_.gradientMap.value=y.gradientMap}function p(_,y){if(_.metalness.value=y.metalness,y.metalnessMap)_.metalnessMap.value=y.metalnessMap,s(y.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=y.roughness,y.roughnessMap)_.roughnessMap.value=y.roughnessMap,s(y.roughnessMap,_.roughnessMapTransform);if(y.envMap)_.envMapIntensity.value=y.envMapIntensity}function x(_,y,C){if(_.ior.value=y.ior,y.sheen>0){if(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap)_.sheenColorMap.value=y.sheenColorMap,s(y.sheenColorMap,_.sheenColorMapTransform);if(y.sheenRoughnessMap)_.sheenRoughnessMap.value=y.sheenRoughnessMap,s(y.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(y.clearcoat>0){if(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap)_.clearcoatMap.value=y.clearcoatMap,s(y.clearcoatMap,_.clearcoatMapTransform);if(y.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,s(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(y.clearcoatNormalMap){if(_.clearcoatNormalMap.value=y.clearcoatNormalMap,s(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===1)_.clearcoatNormalScale.value.negate()}}if(y.dispersion>0)_.dispersion.value=y.dispersion;if(y.iridescence>0){if(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap)_.iridescenceMap.value=y.iridescenceMap,s(y.iridescenceMap,_.iridescenceMapTransform);if(y.iridescenceThicknessMap)_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,s(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(y.transmission>0){if(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=C.texture,_.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap)_.transmissionMap.value=y.transmissionMap,s(y.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=y.thickness,y.thicknessMap)_.thicknessMap.value=y.thicknessMap,s(y.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)}if(y.anisotropy>0){if(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap)_.anisotropyMap.value=y.anisotropyMap,s(y.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap)_.specularColorMap.value=y.specularColorMap,s(y.specularColorMap,_.specularColorMapTransform);if(y.specularIntensityMap)_.specularIntensityMap.value=y.specularIntensityMap,s(y.specularIntensityMap,_.specularIntensityMapTransform)}function M(_,y){if(y.matcap)_.matcap.value=y.matcap}function E(_,y){let C=i.get(y).light;_.referencePosition.value.setFromMatrixPosition(C.matrixWorld),_.nearDistance.value=C.shadow.camera.near,_.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function L_(t,i,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(C,b){let w=b.program;o.uniformBlockBinding(C,w)}function d(C,b){let w=a[C.id];if(w===void 0)M(C),w=f(C),a[C.id]=w,C.addEventListener("dispose",_);let Y=b.program;o.updateUBOMapping(C,Y);let P=i.render.frame;if(l[C.id]!==P)p(C),l[C.id]=P}function f(C){let b=m();C.__bindingPointIndex=b;let w=t.createBuffer(),{__size:Y,usage:P}=C;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,Y,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function m(){for(let C=0;C<h;C++)if(c.indexOf(C)===-1)return c.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let b=a[C.id],{uniforms:w,__cache:Y}=C;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let P=0,H=w.length;P<H;P++){let q=Array.isArray(w[P])?w[P]:[w[P]];for(let I=0,F=q.length;I<F;I++){let X=q[I];if(x(X,P,I,Y)===!0){let z=X.__offset,fe=Array.isArray(X.value)?X.value:[X.value],R=0;for(let de=0;de<fe.length;de++){let j=fe[de],xe=E(j);if(typeof j==="number"||typeof j==="boolean")X.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,z+R,X.__data);else if(j.isMatrix3)X.__data[0]=j.elements[0],X.__data[1]=j.elements[1],X.__data[2]=j.elements[2],X.__data[3]=0,X.__data[4]=j.elements[3],X.__data[5]=j.elements[4],X.__data[6]=j.elements[5],X.__data[7]=0,X.__data[8]=j.elements[6],X.__data[9]=j.elements[7],X.__data[10]=j.elements[8],X.__data[11]=0;else j.toArray(X.__data,R),R+=xe.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,z,X.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(C,b,w,Y){let P=C.value,H=b+"_"+w;if(Y[H]===void 0){if(typeof P==="number"||typeof P==="boolean")Y[H]=P;else Y[H]=P.clone();return!0}else{let q=Y[H];if(typeof P==="number"||typeof P==="boolean"){if(q!==P)return Y[H]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function M(C){let b=C.uniforms,w=0,Y=16;for(let H=0,q=b.length;H<q;H++){let I=Array.isArray(b[H])?b[H]:[b[H]];for(let F=0,X=I.length;F<X;F++){let z=I[F],fe=Array.isArray(z.value)?z.value:[z.value];for(let R=0,de=fe.length;R<de;R++){let j=fe[R],xe=E(j),ce=w%Y,Ve=ce%xe.boundary,We=ce+Ve;if(w+=Ve,We!==0&&Y-We<xe.storage)w+=Y-We;z.__data=new Float32Array(xe.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=xe.storage}}}let P=w%Y;if(P>0)w+=Y-P;return C.__size=w,C.__cache={},this}function E(C){let b={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")b.boundary=4,b.storage=4;else if(C.isVector2)b.boundary=8,b.storage=8;else if(C.isVector3||C.isColor)b.boundary=16,b.storage=12;else if(C.isVector4)b.boundary=16,b.storage=16;else if(C.isMatrix3)b.boundary=48,b.storage=48;else if(C.isMatrix4)b.boundary=64,b.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return b}function _(C){let b=C.target;b.removeEventListener("dispose",_);let w=c.indexOf(b.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete l[b.id]}function y(){for(let C in a)t.deleteBuffer(a[C]);c=[],a={},l={}}return{bind:u,update:d,dispose:y}}class Dc{constructor(t={}){let{canvas:i=Op(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=l;let x=new Uint32Array(4),M=new Int32Array(4),E=null,_=null,y=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let b=this,w=!1,Y=0,P=0,H=null,q=-1,I=null,F=new Yt,X=new Yt,z=null,fe=new Ce(0),R=0,{width:de,height:j}=i,xe=1,ce=null,Ve=null,We=new Yt(0,0,de,j),st=new Yt(0,0,de,j),mt=!1,ve=new ka,Re=!1,Ge=!1,tt=new At,He=new At,ut=new B,rt=new Yt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function De(){return H===null?xe:1}let G=s;function it(L,se){return i.getContext(L,se)}try{let L={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",Me,!1),i.addEventListener("webglcontextrestored",Ee,!1),i.addEventListener("webglcontextcreationerror",Ze,!1),G===null){if(G=it("webgl2",L),G===null)if(it("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,lt,Ie,xt,ze,O,A,S,D,Q,V,ee,_e,pe,we,ot,Ae,Ne,Je,ct,Xe,ht,yt,wt;function K(){if(Fe=new Zg(G),Fe.init(),ht=new T_(G,Fe),lt=new Gg(G,Fe,t,ht),Ie=new E_(G,Fe),lt.reverseDepthBuffer&&m)Ie.buffers.depth.setReversed(!0);xt=new Jg(G),ze=new h_,O=new w_(G,Fe,Ie,ze,lt,ht,xt),A=new Vg(b),S=new qg(b),D=new s0(G),yt=new kg(G,D),Q=new Kg(G,D,xt,yt),V=new Qg(G,Q,D,xt),Je=new jg(G,lt,O),ot=new Wg(ze),ee=new c_(b,A,S,Fe,lt,yt,ot),_e=new I_(b,ze),pe=new d_,we=new __(Fe),Ne=new Bg(b,A,S,Ie,V,p,h),Ae=new v_(b,V,lt),wt=new L_(G,xt,lt,Ie),ct=new zg(G,Fe,xt),Xe=new $g(G,Fe,xt),xt.programs=ee.programs,b.capabilities=lt,b.extensions=Fe,b.properties=ze,b.renderLists=pe,b.shadowMap=Ae,b.state=Ie,b.info=xt}K();let Le=new Gd(b,G);this.xr=Le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(L){if(L===void 0)return;xe=L,this.setSize(de,j,!1)},this.getSize=function(L){return L.set(de,j)},this.setSize=function(L,se,ue=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(de=L,j=se,i.width=Math.floor(L*xe),i.height=Math.floor(se*xe),ue===!0)i.style.width=L+"px",i.style.height=se+"px";this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(de*xe,j*xe).floor()},this.setDrawingBufferSize=function(L,se,ue){de=L,j=se,xe=ue,i.width=Math.floor(L*ue),i.height=Math.floor(se*ue),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(We)},this.setViewport=function(L,se,ue,he){if(L.isVector4)We.set(L.x,L.y,L.z,L.w);else We.set(L,se,ue,he);Ie.viewport(F.copy(We).multiplyScalar(xe).round())},this.getScissor=function(L){return L.copy(st)},this.setScissor=function(L,se,ue,he){if(L.isVector4)st.set(L.x,L.y,L.z,L.w);else st.set(L,se,ue,he);Ie.scissor(X.copy(st).multiplyScalar(xe).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(L){Ie.setScissorTest(mt=L)},this.setOpaqueSort=function(L){ce=L},this.setTransparentSort=function(L){Ve=L},this.getClearColor=function(L){return L.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(L=!0,se=!0,ue=!0){let he=0;if(L){let re=!1;if(H!==null){let Ue=H.texture.format;re=Ue===1033||Ue===1031||Ue===1029}if(re){let Ue=H.texture.type,$e=Ue===1009||Ue===1014||Ue===1012||Ue===1020||Ue===1017||Ue===1018,pt=Ne.getClearColor(),dt=Ne.getClearAlpha(),{r:Mt,g:St,b:Oe}=pt;if($e)x[0]=Mt,x[1]=St,x[2]=Oe,x[3]=dt,G.clearBufferuiv(G.COLOR,0,x);else M[0]=Mt,M[1]=St,M[2]=Oe,M[3]=dt,G.clearBufferiv(G.COLOR,0,M)}else he|=G.COLOR_BUFFER_BIT}if(se)he|=G.DEPTH_BUFFER_BIT;if(ue)he|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);G.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Me,!1),i.removeEventListener("webglcontextrestored",Ee,!1),i.removeEventListener("webglcontextcreationerror",Ze,!1),pe.dispose(),we.dispose(),ze.dispose(),A.dispose(),S.dispose(),V.dispose(),yt.dispose(),wt.dispose(),ee.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",sn),Le.removeEventListener("sessionend",un),kn.stop()};function Me(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=xt.autoReset,se=Ae.enabled,ue=Ae.autoUpdate,he=Ae.needsUpdate,re=Ae.type;K(),xt.autoReset=L,Ae.enabled=se,Ae.autoUpdate=ue,Ae.needsUpdate=he,Ae.type=re}function Ze(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ye(L){let se=L.target;se.removeEventListener("dispose",Ye),Ke(se)}function Ke(L){Qe(L),ze.remove(L)}function Qe(L){let se=ze.get(L).programs;if(se!==void 0){if(se.forEach(function(ue){ee.releaseProgram(ue)}),L.isShaderMaterial)ee.releaseShaderCache(L)}}this.renderBufferDirect=function(L,se,ue,he,re,Ue){if(se===null)se=nt;let $e=re.isMesh&&re.matrixWorld.determinant()<0,pt=al(L,se,ue,he,re);Ie.setMaterial(he,$e);let dt=ue.index,Mt=1;if(he.wireframe===!0){if(dt=Q.getWireframeAttribute(ue),dt===void 0)return;Mt=2}let St=ue.drawRange,Oe=ue.attributes.position,Dt=St.start*Mt,Vt=(St.start+St.count)*Mt;if(Ue!==null)Dt=Math.max(Dt,Ue.start*Mt),Vt=Math.min(Vt,(Ue.start+Ue.count)*Mt);if(dt!==null)Dt=Math.max(Dt,0),Vt=Math.min(Vt,dt.count);else if(Oe!==void 0&&Oe!==null)Dt=Math.max(Dt,0),Vt=Math.min(Vt,Oe.count);let Ot=Vt-Dt;if(Ot<0||Ot===1/0)return;yt.setup(re,he,pt,ue,dt);let Gt,Bt=ct;if(dt!==null)Gt=D.get(dt),Bt=Xe,Bt.setIndex(Gt);if(re.isMesh)if(he.wireframe===!0)Ie.setLineWidth(he.wireframeLinewidth*De()),Bt.setMode(G.LINES);else Bt.setMode(G.TRIANGLES);else if(re.isLine){let gt=he.linewidth;if(gt===void 0)gt=1;if(Ie.setLineWidth(gt*De()),re.isLineSegments)Bt.setMode(G.LINES);else if(re.isLineLoop)Bt.setMode(G.LINE_LOOP);else Bt.setMode(G.LINE_STRIP)}else if(re.isPoints)Bt.setMode(G.POINTS);else if(re.isSprite)Bt.setMode(G.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Bt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(!Fe.get("WEBGL_multi_draw")){let{_multiDrawStarts:gt,_multiDrawCounts:jn,_multiDrawCount:kt}=re,zn=dt?D.get(dt).bytesPerElement:1,Fn=ze.get(he).currentProgram.getUniforms();for(let dn=0;dn<kt;dn++)Fn.setValue(G,"_gl_DrawID",dn),Bt.render(gt[dn]/zn,jn[dn])}else Bt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)Bt.renderInstances(Dt,Ot,re.count);else if(ue.isInstancedBufferGeometry){let gt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,jn=Math.min(ue.instanceCount,gt);Bt.renderInstances(Dt,Ot,jn)}else Bt.render(Dt,Ot)};function Tt(L,se,ue){if(L.transparent===!0&&L.side===2&&L.forceSinglePass===!1)L.side=1,L.needsUpdate=!0,ks(L,se,ue),L.side=0,L.needsUpdate=!0,ks(L,se,ue),L.side=2;else ks(L,se,ue)}this.compile=function(L,se,ue=null){if(ue===null)ue=L;if(_=we.get(ue),_.init(se),C.push(_),ue.traverseVisible(function(re){if(re.isLight&&re.layers.test(se.layers)){if(_.pushLight(re),re.castShadow)_.pushShadow(re)}}),L!==ue)L.traverseVisible(function(re){if(re.isLight&&re.layers.test(se.layers)){if(_.pushLight(re),re.castShadow)_.pushShadow(re)}});_.setupLights();let he=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let pt=Ue[$e];Tt(pt,ue,re),he.add(pt)}else Tt(Ue,ue,re),he.add(Ue)}),C.pop(),_=null,he},this.compileAsync=function(L,se,ue=null){let he=this.compile(L,se,ue);return new Promise((re)=>{function Ue(){if(he.forEach(function($e){if(ze.get($e).currentProgram.isReady())he.delete($e)}),he.size===0){re(L);return}setTimeout(Ue,10)}if(Fe.get("KHR_parallel_shader_compile")!==null)Ue();else setTimeout(Ue,10)})};let Et=null;function nn(L){if(Et)Et(L)}function sn(){kn.stop()}function un(){kn.start()}let kn=new Ad;if(kn.setAnimationLoop(nn),typeof self<"u")kn.setContext(self);this.setAnimationLoop=function(L){Et=L,Le.setAnimationLoop(L),L===null?kn.stop():kn.start()},Le.addEventListener("sessionstart",sn),Le.addEventListener("sessionend",un),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(se.parent===null&&se.matrixWorldAutoUpdate===!0)se.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0){if(Le.cameraAutoUpdate===!0)Le.updateCamera(se);se=Le.getCamera()}if(L.isScene===!0)L.onBeforeRender(b,L,se,H);if(_=we.get(L,C.length),_.init(se),C.push(_),He.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),ve.setFromProjectionMatrix(He),Ge=this.localClippingEnabled,Re=ot.init(this.clippingPlanes,Ge),E=pe.get(L,y.length),E.init(),y.push(E),Le.enabled===!0&&Le.isPresenting===!0){let Ue=b.xr.getDepthSensingMesh();if(Ue!==null)Gi(Ue,se,-1/0,b.sortObjects)}if(Gi(L,se,0,b.sortObjects),E.finish(),b.sortObjects===!0)E.sort(ce,Ve);if(Se=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Se)Ne.addToRenderList(E,L);if(this.info.render.frame++,Re===!0)ot.beginShadows();let ue=_.state.shadowsArray;if(Ae.render(ue,L,se),Re===!0)ot.endShadows();if(this.info.autoReset===!0)this.info.reset();let he=E.opaque,re=E.transmissive;if(_.setupLights(),se.isArrayCamera){let Ue=se.cameras;if(re.length>0)for(let $e=0,pt=Ue.length;$e<pt;$e++){let dt=Ue[$e];ms(he,re,L,dt)}if(Se)Ne.render(L);for(let $e=0,pt=Ue.length;$e<pt;$e++){let dt=Ue[$e];Bs(E,L,dt,dt.viewport)}}else{if(re.length>0)ms(he,re,L,se);if(Se)Ne.render(L);Bs(E,L,se)}if(H!==null)O.updateMultisampleRenderTarget(H),O.updateRenderTargetMipmap(H);if(L.isScene===!0)L.onAfterRender(b,L,se);if(yt.resetDefaultState(),q=-1,I=null,C.pop(),C.length>0){if(_=C[C.length-1],Re===!0)ot.setGlobalState(b.clippingPlanes,_.state.camera)}else _=null;if(y.pop(),y.length>0)E=y[y.length-1];else E=null};function Gi(L,se,ue,he){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(se)}else if(L.isLight){if(_.pushLight(L),L.castShadow)_.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||ve.intersectsSprite(L)){if(he)rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(He);let $e=V.update(L),pt=L.material;if(pt.visible)E.push(L,$e,pt,ue,rt.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||ve.intersectsObject(L)){let $e=V.update(L),pt=L.material;if(he){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();rt.copy(L.boundingSphere.center)}else{if($e.boundingSphere===null)$e.computeBoundingSphere();rt.copy($e.boundingSphere.center)}rt.applyMatrix4(L.matrixWorld).applyMatrix4(He)}if(Array.isArray(pt)){let dt=$e.groups;for(let Mt=0,St=dt.length;Mt<St;Mt++){let Oe=dt[Mt],Dt=pt[Oe.materialIndex];if(Dt&&Dt.visible)E.push(L,$e,Dt,ue,rt.z,Oe)}}else if(pt.visible)E.push(L,$e,pt,ue,rt.z,null)}}}let Ue=L.children;for(let $e=0,pt=Ue.length;$e<pt;$e++)Gi(Ue[$e],se,ue,he)}function Bs(L,se,ue,he){let{opaque:re,transmissive:Ue,transparent:$e}=L;if(_.setupLightsView(ue),Re===!0)ot.setGlobalState(b.clippingPlanes,ue);if(he)Ie.viewport(F.copy(he));if(re.length>0)gs(re,se,ue);if(Ue.length>0)gs(Ue,se,ue);if($e.length>0)gs($e,se,ue);Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function ms(L,se,ue,he){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[he.id]===void 0)_.state.transmissionRenderTarget[he.id]=new os(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace});let Ue=_.state.transmissionRenderTarget[he.id],$e=he.viewport||F;Ue.setSize($e.z,$e.w);let pt=b.getRenderTarget();if(b.setRenderTarget(Ue),b.getClearColor(fe),R=b.getClearAlpha(),R<1)b.setClearColor(16777215,0.5);if(b.clear(),Se)Ne.render(ue);let dt=b.toneMapping;b.toneMapping=0;let Mt=he.viewport;if(he.viewport!==void 0)he.viewport=void 0;if(_.setupLightsView(he),Re===!0)ot.setGlobalState(b.clippingPlanes,he);if(gs(L,ue,he),O.updateMultisampleRenderTarget(Ue),O.updateRenderTargetMipmap(Ue),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Oe=0,Dt=se.length;Oe<Dt;Oe++){let Vt=se[Oe],{object:Ot,geometry:Gt,material:Bt,group:gt}=Vt;if(Bt.side===2&&Ot.layers.test(he.layers)){let jn=Bt.side;Bt.side=1,Bt.needsUpdate=!0,Po(Ot,ue,he,Gt,Bt,gt),Bt.side=jn,Bt.needsUpdate=!0,St=!0}}if(St===!0)O.updateMultisampleRenderTarget(Ue),O.updateRenderTargetMipmap(Ue)}if(b.setRenderTarget(pt),b.setClearColor(fe,R),Mt!==void 0)he.viewport=Mt;b.toneMapping=dt}function gs(L,se,ue){let he=se.isScene===!0?se.overrideMaterial:null;for(let re=0,Ue=L.length;re<Ue;re++){let $e=L[re],{object:pt,geometry:dt}=$e,Mt=he===null?$e.material:he,St=$e.group;if(pt.layers.test(ue.layers))Po(pt,se,ue,dt,Mt,St)}}function Po(L,se,ue,he,re,Ue){if(L.onBeforeRender(b,se,ue,he,re,Ue),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(b,se,ue,he,L,Ue),re.transparent===!0&&re.side===2&&re.forceSinglePass===!1)re.side=1,re.needsUpdate=!0,b.renderBufferDirect(ue,se,he,re,L,Ue),re.side=0,re.needsUpdate=!0,b.renderBufferDirect(ue,se,he,re,L,Ue),re.side=2;else b.renderBufferDirect(ue,se,he,re,L,Ue);L.onAfterRender(b,se,ue,he,re,Ue)}function ks(L,se,ue){if(se.isScene!==!0)se=nt;let he=ze.get(L),re=_.state.lights,Ue=_.state.shadowsArray,$e=re.state.version,pt=ee.getParameters(L,re.state,Ue,se,ue),dt=ee.getProgramCacheKey(pt),Mt=he.programs;if(he.environment=L.isMeshStandardMaterial?se.environment:null,he.fog=se.fog,he.envMap=(L.isMeshStandardMaterial?S:A).get(L.envMap||he.environment),he.envMapRotation=he.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,Mt===void 0)L.addEventListener("dispose",Ye),Mt=new Map,he.programs=Mt;let St=Mt.get(dt);if(St!==void 0){if(he.currentProgram===St&&he.lightsStateVersion===$e)return Tr(L,pt),St}else pt.uniforms=ee.getUniforms(L),L.onBeforeCompile(pt,b),St=ee.acquireProgram(pt,dt),Mt.set(dt,St),he.uniforms=pt.uniforms;let Oe=he.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)Oe.clippingPlanes=ot.uniform;if(Tr(L,pt),he.needsLights=cl(L),he.lightsStateVersion=$e,he.needsLights)Oe.ambientLightColor.value=re.state.ambient,Oe.lightProbe.value=re.state.probe,Oe.directionalLights.value=re.state.directional,Oe.directionalLightShadows.value=re.state.directionalShadow,Oe.spotLights.value=re.state.spot,Oe.spotLightShadows.value=re.state.spotShadow,Oe.rectAreaLights.value=re.state.rectArea,Oe.ltc_1.value=re.state.rectAreaLTC1,Oe.ltc_2.value=re.state.rectAreaLTC2,Oe.pointLights.value=re.state.point,Oe.pointLightShadows.value=re.state.pointShadow,Oe.hemisphereLights.value=re.state.hemi,Oe.directionalShadowMap.value=re.state.directionalShadowMap,Oe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Oe.spotShadowMap.value=re.state.spotShadowMap,Oe.spotLightMatrix.value=re.state.spotLightMatrix,Oe.spotLightMap.value=re.state.spotLightMap,Oe.pointShadowMap.value=re.state.pointShadowMap,Oe.pointShadowMatrix.value=re.state.pointShadowMatrix;return he.currentProgram=St,he.uniformsList=null,St}function wr(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=oo.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Tr(L,se){let ue=ze.get(L);ue.outputColorSpace=se.outputColorSpace,ue.batching=se.batching,ue.batchingColor=se.batchingColor,ue.instancing=se.instancing,ue.instancingColor=se.instancingColor,ue.instancingMorph=se.instancingMorph,ue.skinning=se.skinning,ue.morphTargets=se.morphTargets,ue.morphNormals=se.morphNormals,ue.morphColors=se.morphColors,ue.morphTargetsCount=se.morphTargetsCount,ue.numClippingPlanes=se.numClippingPlanes,ue.numIntersection=se.numClipIntersection,ue.vertexAlphas=se.vertexAlphas,ue.vertexTangents=se.vertexTangents,ue.toneMapping=se.toneMapping}function al(L,se,ue,he,re){if(se.isScene!==!0)se=nt;O.resetTextureUnits();let Ue=se.fog,$e=he.isMeshStandardMaterial?se.environment:null,pt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:"srgb-linear",dt=(he.isMeshStandardMaterial?S:A).get(he.envMap||$e),Mt=he.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,St=!!ue.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Oe=!!ue.morphAttributes.position,Dt=!!ue.morphAttributes.normal,Vt=!!ue.morphAttributes.color,Ot=0;if(he.toneMapped){if(H===null||H.isXRRenderTarget===!0)Ot=b.toneMapping}let Gt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Bt=Gt!==void 0?Gt.length:0,gt=ze.get(he),jn=_.state.lights;if(Re===!0){if(Ge===!0||L!==I){let Rn=L===I&&he.id===q;ot.setState(he,L,Rn)}}let kt=!1;if(he.version===gt.__version){if(gt.needsLights&&gt.lightsStateVersion!==jn.state.version)kt=!0;else if(gt.outputColorSpace!==pt)kt=!0;else if(re.isBatchedMesh&&gt.batching===!1)kt=!0;else if(!re.isBatchedMesh&&gt.batching===!0)kt=!0;else if(re.isBatchedMesh&&gt.batchingColor===!0&&re.colorTexture===null)kt=!0;else if(re.isBatchedMesh&&gt.batchingColor===!1&&re.colorTexture!==null)kt=!0;else if(re.isInstancedMesh&&gt.instancing===!1)kt=!0;else if(!re.isInstancedMesh&&gt.instancing===!0)kt=!0;else if(re.isSkinnedMesh&&gt.skinning===!1)kt=!0;else if(!re.isSkinnedMesh&&gt.skinning===!0)kt=!0;else if(re.isInstancedMesh&&gt.instancingColor===!0&&re.instanceColor===null)kt=!0;else if(re.isInstancedMesh&&gt.instancingColor===!1&&re.instanceColor!==null)kt=!0;else if(re.isInstancedMesh&&gt.instancingMorph===!0&&re.morphTexture===null)kt=!0;else if(re.isInstancedMesh&&gt.instancingMorph===!1&&re.morphTexture!==null)kt=!0;else if(gt.envMap!==dt)kt=!0;else if(he.fog===!0&&gt.fog!==Ue)kt=!0;else if(gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==ot.numPlanes||gt.numIntersection!==ot.numIntersection))kt=!0;else if(gt.vertexAlphas!==Mt)kt=!0;else if(gt.vertexTangents!==St)kt=!0;else if(gt.morphTargets!==Oe)kt=!0;else if(gt.morphNormals!==Dt)kt=!0;else if(gt.morphColors!==Vt)kt=!0;else if(gt.toneMapping!==Ot)kt=!0;else if(gt.morphTargetsCount!==Bt)kt=!0}else kt=!0,gt.__version=he.version;let zn=gt.currentProgram;if(kt===!0)zn=ks(he,se,re);let Fn=!1,dn=!1,Wi=!1,en=zn.getUniforms(),Yn=gt.uniforms;if(Ie.useProgram(zn.program))Fn=!0,dn=!0,Wi=!0;if(he.id!==q)q=he.id,dn=!0;if(Fn||I!==L){if(Ie.buffers.depth.getReversed())tt.copy(L.projectionMatrix),Hp(tt),Bp(tt),en.setValue(G,"projectionMatrix",tt);else en.setValue(G,"projectionMatrix",L.projectionMatrix);en.setValue(G,"viewMatrix",L.matrixWorldInverse);let Qn=en.map.cameraPosition;if(Qn!==void 0)Qn.setValue(G,ut.setFromMatrixPosition(L.matrixWorld));if(lt.logarithmicDepthBuffer)en.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)en.setValue(G,"isOrthographic",L.isOrthographicCamera===!0);if(I!==L)I=L,dn=!0,Wi=!0}if(re.isSkinnedMesh){en.setOptional(G,re,"bindMatrix"),en.setOptional(G,re,"bindMatrixInverse");let Rn=re.skeleton;if(Rn){if(Rn.boneTexture===null)Rn.computeBoneTexture();en.setValue(G,"boneTexture",Rn.boneTexture,O)}}if(re.isBatchedMesh){if(en.setOptional(G,re,"batchingTexture"),en.setValue(G,"batchingTexture",re._matricesTexture,O),en.setOptional(G,re,"batchingIdTexture"),en.setValue(G,"batchingIdTexture",re._indirectTexture,O),en.setOptional(G,re,"batchingColorTexture"),re._colorsTexture!==null)en.setValue(G,"batchingColorTexture",re._colorsTexture,O)}let Vi=ue.morphAttributes;if(Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)Je.update(re,ue,zn);if(dn||gt.receiveShadow!==re.receiveShadow)gt.receiveShadow=re.receiveShadow,en.setValue(G,"receiveShadow",re.receiveShadow);if(he.isMeshGouraudMaterial&&he.envMap!==null)Yn.envMap.value=dt,Yn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1;if(he.isMeshStandardMaterial&&he.envMap===null&&se.environment!==null)Yn.envMapIntensity.value=se.environmentIntensity;if(dn){if(en.setValue(G,"toneMappingExposure",b.toneMappingExposure),gt.needsLights)ll(Yn,Wi);if(Ue&&he.fog===!0)_e.refreshFogUniforms(Yn,Ue);_e.refreshMaterialUniforms(Yn,he,xe,j,_.state.transmissionRenderTarget[L.id]),oo.upload(G,wr(gt),Yn,O)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0)oo.upload(G,wr(gt),Yn,O),he.uniformsNeedUpdate=!1;if(he.isSpriteMaterial)en.setValue(G,"center",re.center);if(en.setValue(G,"modelViewMatrix",re.modelViewMatrix),en.setValue(G,"normalMatrix",re.normalMatrix),en.setValue(G,"modelMatrix",re.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Rn=he.uniformsGroups;for(let Qn=0,ei=Rn.length;Qn<ei;Qn++){let ys=Rn[Qn];wt.update(ys,zn),wt.bind(ys,zn)}}return zn}function ll(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function cl(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}if(this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,se,ue){ze.get(L.texture).__webglTexture=se,ze.get(L.depthTexture).__webglTexture=ue;let he=ze.get(L);if(he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ue===void 0,!he.__autoAllocateDepthBuffer){if(Fe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,se){let ue=ze.get(L);ue.__webglFramebuffer=se,ue.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,ue=0){H=L,Y=se,P=ue;let he=!0,re=null,Ue=!1,$e=!1;if(L){let dt=ze.get(L);if(dt.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(G.FRAMEBUFFER,null),he=!1;else if(dt.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(dt.__hasExternalTextures)O.rebindTextures(L,ze.get(L.texture).__webglTexture,ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Oe=L.depthTexture;if(dt.__boundDepthTexture!==Oe){if(Oe!==null&&ze.has(Oe)&&(L.width!==Oe.image.width||L.height!==Oe.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}let Mt=L.texture;if(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)$e=!0;let St=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(St[se]))re=St[se][ue];else re=St[se];Ue=!0}else if(L.samples>0&&O.useMultisampledRTT(L)===!1)re=ze.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(St))re=St[ue];else re=St;F.copy(L.viewport),X.copy(L.scissor),z=L.scissorTest}else F.copy(We).multiplyScalar(xe).floor(),X.copy(st).multiplyScalar(xe).floor(),z=mt;if(Ie.bindFramebuffer(G.FRAMEBUFFER,re)&&he)Ie.drawBuffers(L,re);if(Ie.viewport(F),Ie.scissor(X),Ie.setScissorTest(z),Ue){let dt=ze.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+se,dt.__webglTexture,ue)}else if($e){let dt=ze.get(L.texture),Mt=se||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.__webglTexture,ue||0,Mt)}q=-1},this.readRenderTargetPixels=function(L,se,ue,he,re,Ue,$e){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&$e!==void 0)pt=pt[$e];if(pt){Ie.bindFramebuffer(G.FRAMEBUFFER,pt);try{let dt=L.texture,{format:Mt,type:St}=dt;if(!lt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(se>=0&&se<=L.width-he&&(ue>=0&&ue<=L.height-re))G.readPixels(se,ue,he,re,ht.convert(Mt),ht.convert(St),Ue)}finally{let dt=H!==null?ze.get(H).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(L,se,ue,he,re,Ue,$e){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&$e!==void 0)pt=pt[$e];if(pt){let dt=L.texture,{format:Mt,type:St}=dt;if(!lt.textureFormatReadable(Mt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(St))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-he&&(ue>=0&&ue<=L.height-re)){Ie.bindFramebuffer(G.FRAMEBUFFER,pt);let Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,Ue.byteLength,G.STREAM_READ),G.readPixels(se,ue,he,re,ht.convert(Mt),ht.convert(St),0);let Dt=H!==null?ze.get(H).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,Dt);let Vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Up(G,Vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ue),G.deleteBuffer(Oe),G.deleteSync(Vt),Ue}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,ue=0){if(L.isTexture!==!0)no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1];let he=Math.pow(2,-ue),re=Math.floor(L.image.width*he),Ue=Math.floor(L.image.height*he),$e=se!==null?se.x:0,pt=se!==null?se.y:0;O.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,ue,0,0,$e,pt,re,Ue),Ie.unbindTexture()},this.copyTextureToTexture=function(L,se,ue=null,he=null,re=0){if(L.isTexture!==!0)no("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,L=arguments[1],se=arguments[2],re=arguments[3]||0,ue=null;let Ue,$e,pt,dt,Mt,St,Oe,Dt,Vt,Ot=L.isCompressedTexture?L.mipmaps[re]:L.image;if(ue!==null)Ue=ue.max.x-ue.min.x,$e=ue.max.y-ue.min.y,pt=ue.isBox3?ue.max.z-ue.min.z:1,dt=ue.min.x,Mt=ue.min.y,St=ue.isBox3?ue.min.z:0;else Ue=Ot.width,$e=Ot.height,pt=Ot.depth||1,dt=0,Mt=0,St=0;if(he!==null)Oe=he.x,Dt=he.y,Vt=he.z;else Oe=0,Dt=0,Vt=0;let Gt=ht.convert(se.format),Bt=ht.convert(se.type),gt;if(se.isData3DTexture)O.setTexture3D(se,0),gt=G.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)O.setTexture2DArray(se,0),gt=G.TEXTURE_2D_ARRAY;else O.setTexture2D(se,0),gt=G.TEXTURE_2D;G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,se.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,se.unpackAlignment);let jn=G.getParameter(G.UNPACK_ROW_LENGTH),kt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),zn=G.getParameter(G.UNPACK_SKIP_PIXELS),Fn=G.getParameter(G.UNPACK_SKIP_ROWS),dn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ot.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,dt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Mt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,St);let Wi=L.isDataArrayTexture||L.isData3DTexture,en=se.isDataArrayTexture||se.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Yn=ze.get(L),Vi=ze.get(se),Rn=ze.get(Yn.__renderTarget),Qn=ze.get(Vi.__renderTarget);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ei=0;ei<pt;ei++){if(Wi)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,re,St+ei);if(L.isDepthTexture){if(en)G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(se).__webglTexture,re,Vt+ei);G.blitFramebuffer(dt,Mt,Ue,$e,Oe,Dt,Ue,$e,G.DEPTH_BUFFER_BIT,G.NEAREST)}else if(en)G.copyTexSubImage3D(gt,re,Oe,Dt,Vt+ei,dt,Mt,Ue,$e);else G.copyTexSubImage2D(gt,re,Oe,Dt,Vt+ei,dt,Mt,Ue,$e)}Ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(en)if(L.isDataTexture||L.isData3DTexture)G.texSubImage3D(gt,re,Oe,Dt,Vt,Ue,$e,pt,Gt,Bt,Ot.data);else if(se.isCompressedArrayTexture)G.compressedTexSubImage3D(gt,re,Oe,Dt,Vt,Ue,$e,pt,Gt,Ot.data);else G.texSubImage3D(gt,re,Oe,Dt,Vt,Ue,$e,pt,Gt,Bt,Ot);else if(L.isDataTexture)G.texSubImage2D(G.TEXTURE_2D,re,Oe,Dt,Ue,$e,Gt,Bt,Ot.data);else if(L.isCompressedTexture)G.compressedTexSubImage2D(G.TEXTURE_2D,re,Oe,Dt,Ot.width,Ot.height,Gt,Ot.data);else G.texSubImage2D(G.TEXTURE_2D,re,Oe,Dt,Ue,$e,Gt,Bt,Ot);if(G.pixelStorei(G.UNPACK_ROW_LENGTH,jn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,kt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,zn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Fn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,dn),re===0&&se.generateMipmaps)G.generateMipmap(gt);Ie.unbindTexture()},this.copyTextureToTexture3D=function(L,se,ue=null,he=null,re=0){if(L.isTexture!==!0)no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,he=arguments[1]||null,L=arguments[2],se=arguments[3],re=arguments[4]||0;return no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,ue,he,re)},this.initRenderTarget=function(L){if(ze.get(L).__webglFramebuffer===void 0)O.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)O.setTextureCube(L,0);else if(L.isData3DTexture)O.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)O.setTexture2DArray(L,0);else O.setTexture2D(L,0);Ie.unbindTexture()},this.resetState=function(){Y=0,P=0,H=null,Ie.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ut._getUnpackColorSpace()}}class Ga{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new Ce(t),this.near=i,this.far=s}clone(){return new Ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xo extends Wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Mo{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Nn=new B;class As{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=mi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Qt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Qt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Qt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Qt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Qt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=mi(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=mi(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=mi(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=mi(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array),o=Qt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=Qt(i,this.array),s=Qt(s,this.array),o=Qt(o,this.array),a=Qt(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new Jt(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new As(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class xr extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ar,Kr=new B,lr=new B,cr=new B,hr=new Pe,$r=new Pe,Wd=new At,xa=new B,Jr=new B,Ma=new B,Hu=new Pe,cc=new Pe,Bu=new Pe;class vo extends Wt{constructor(t=new xr){super();if(this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new qt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new Mo(i,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new As(s,3,0,!1)),ar.setAttribute("uv",new As(s,2,3,!1))}this.geometry=ar,this.material=t,this.center=new Pe(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(lr.setFromMatrixScale(this.matrixWorld),Wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)lr.multiplyScalar(-cr.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;va(xa.set(-0.5,-0.5,0),cr,l,lr,o,a),va(Jr.set(0.5,-0.5,0),cr,l,lr,o,a),va(Ma.set(0.5,0.5,0),cr,l,lr,o,a),Hu.set(0,0),cc.set(1,0),Bu.set(1,1);let c=t.ray.intersectTriangle(xa,Jr,Ma,!1,Kr);if(c===null){if(va(Jr.set(-0.5,0.5,0),cr,l,lr,o,a),cc.set(0,1),c=t.ray.intersectTriangle(xa,Ma,Jr,!1,Kr),c===null)return}let h=t.ray.origin.distanceTo(Kr);if(h<t.near||h>t.far)return;i.push({distance:h,point:Kr.clone(),uv:ii.getInterpolation(Kr,xa,Jr,Ma,Hu,cc,Bu,new Pe),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function va(t,i,s,o,a,l){if(hr.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)$r.x=l*hr.x-a*hr.y,$r.y=a*hr.x+l*hr.y;else $r.copy(hr);t.copy(i),t.x+=$r.x,t.y+=$r.y,t.applyMatrix4(Wd)}var ku=new B,zu=new Yt,Gu=new Yt,F_=new B,Wu=new At,ba=new B,hc=new oi,Vu=new At,uc=new yo;class Nc extends oe{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Gn;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new oi;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,ba),this.boundingSphere.expandByPoint(ba)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(hc.copy(this.boundingSphere),hc.applyMatrix4(o),t.ray.intersectsSphere(hc)===!1)return;if(Vu.copy(o).invert(),uc.copy(t.ray).applyMatrix4(Vu),this.boundingBox!==null){if(uc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,uc)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Yt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;zu.fromBufferAttribute(o.attributes.skinIndex,t),Gu.fromBufferAttribute(o.attributes.skinWeight,t),ku.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=Gu.getComponent(a);if(l!==0){let c=zu.getComponent(a);Wu.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),i.addScaledVector(F_.copy(ku).applyMatrix4(Wu),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Wa extends Wt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Oc extends pn{constructor(t=null,i=1,s=1,o,a,l,c,h,u=1003,d=1003,f,m){super(null,l,c,h,u,d,o,a,f,m);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Xu=new At,D_=new At;class Va{constructor(t=[],i=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new At;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:D_;Xu.multiplyMatrices(c,i[a]),Xu.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new Va(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Oc(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new Wa;this.bones.push(l),this.boneInverses.push(new At().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class yr extends Jt{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ur=new At,Yu=new At,Ea=[],qu=new Gn,N_=new At,jr=new oe,Qr=new oi;class Ht extends oe{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,N_)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new Gn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ur),qu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new oi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ur),Qr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Qr)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,i){let s=this.matrixWorld,o=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Qr.copy(this.boundingSphere),Qr.applyMatrix4(s),t.ray.intersectsSphere(Qr)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,ur),Yu.multiplyMatrices(s,ur),jr.matrixWorld=Yu,jr.raycast(t,Ea);for(let l=0,c=Ea.length;l<c;l++){let h=Ea[l];h.instanceId=a,h.object=this,i.push(h)}Ea.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Oc(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Xa extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Fa=new B,Da=new B,Zu=new At,eo=new yo,Sa=new oi,dc=new B,Ku=new B;class bo extends Wt{constructor(t=new qt,i=new Xa){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)Fa.fromBufferAttribute(i,o-1),Da.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=Fa.distanceTo(Da);t.setAttribute("lineDistance",new Ft(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Sa.copy(s.boundingSphere),Sa.applyMatrix4(o),Sa.radius+=a,t.ray.intersectsSphere(Sa)===!1)return;Zu.copy(o).invert(),eo.copy(t.ray).applyMatrix4(Zu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let p=Math.max(0,l.start),x=Math.min(d.count,l.start+l.count);for(let M=p,E=x-1;M<E;M+=u){let _=d.getX(M),y=d.getX(M+1),C=wa(this,t,eo,h,_,y);if(C)i.push(C)}if(this.isLineLoop){let M=d.getX(x-1),E=d.getX(p),_=wa(this,t,eo,h,M,E);if(_)i.push(_)}}else{let p=Math.max(0,l.start),x=Math.min(m.count,l.start+l.count);for(let M=p,E=x-1;M<E;M+=u){let _=wa(this,t,eo,h,M,M+1);if(_)i.push(_)}if(this.isLineLoop){let M=wa(this,t,eo,h,x-1,p);if(M)i.push(M)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function wa(t,i,s,o,a,l){let c=t.geometry.attributes.position;if(Fa.fromBufferAttribute(c,a),Da.fromBufferAttribute(c,l),s.distanceSqToSegment(Fa,Da,dc,Ku)>o)return;dc.applyMatrix4(t.matrixWorld);let u=i.ray.origin.distanceTo(dc);if(u<i.near||u>i.far)return;return{distance:u,point:Ku.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var $u=new B,Ju=new B;class Uc extends bo{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)$u.fromBufferAttribute(i,o),Ju.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+$u.distanceTo(Ju);t.setAttribute("lineDistance",new Ft(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hc extends bo{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class Ui extends Jn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ju=new At,xc=new yo,Ta=new oi,Ra=new B;class Hi extends Wt{constructor(t=new qt,i=new Ui){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ta.copy(s.boundingSphere),Ta.applyMatrix4(o),Ta.radius+=a,t.ray.intersectsSphere(Ta)===!1)return;ju.copy(o).invert(),xc.copy(t.ray).applyMatrix4(ju);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,f=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),p=Math.min(u.count,l.start+l.count);for(let x=m,M=p;x<M;x++){let E=u.getX(x);Ra.fromBufferAttribute(f,E),Qu(Ra,E,h,o,t,i,this)}}else{let m=Math.max(0,l.start),p=Math.min(f.count,l.start+l.count);for(let x=m,M=p;x<M;x++)Ra.fromBufferAttribute(f,x),Qu(Ra,x,h,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Qu(t,i,s,o,a,l,c){let h=xc.distanceSqToPoint(t);if(h<s){let u=new B;xc.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:i,face:null,faceIndex:null,barycoord:null,object:c})}}class Bi extends pn{constructor(t,i,s,o,a,l,c,h,u){super(t,i,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,p=(l-d)/m;return(o+p)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=i||(l.isVector2?new Pe:new B);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new B,o=[],a=[],l=[],c=new B,h=new At;for(let p=0;p<=t;p++){let x=p/t;o[p]=this.getTangentAt(x,new B)}a[0]=new B,l[0]=new B;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),f=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(f<=u)u=f,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),l[p]=l[p-1].clone(),c.crossVectors(o[p-1],o[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(_n(o[p-1].dot(o[p]),-1,1));a[p].applyMatrix4(h.makeRotationAxis(c,x))}l[p].crossVectors(o[p],a[p])}if(i===!0){let p=Math.acos(_n(a[0].dot(a[t]),-1,1));if(p/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)p=-p;for(let x=1;x<=t;x++)a[x].applyMatrix4(h.makeRotationAxis(o[x],p*x)),l[x].crossVectors(o[x],a[x])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ya extends yi{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,i=new Pe){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=h-this.aX,p=u-this.aY;h=m*d-p*f+this.aX,u=m*f+p*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vd extends Ya{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let t=0,i=0,s=0,o=0;function a(l,c,h,u){t=l,i=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,f,m){let p=(c-l)/d-(h-l)/(d+f)+(h-c)/f,x=(h-c)/f-(u-c)/(f+m)+(u-h)/m;p*=f,x*=f,a(c,h,p,x)},calc:function(l){let c=l*l,h=c*l;return t+i*l+s*c+o*h}}}var Aa=new B,fc=new Bc,pc=new Bc,mc=new Bc;class qa extends yi{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new B){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else Aa.subVectors(o[0],o[1]).add(o[0]),u=Aa;let f=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else Aa.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=Aa;if(this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(m),p),E=Math.pow(m.distanceToSquared(d),p);if(M<0.0001)M=1;if(x<0.0001)x=M;if(E<0.0001)E=M;fc.initNonuniformCatmullRom(u.x,f.x,m.x,d.x,x,M,E),pc.initNonuniformCatmullRom(u.y,f.y,m.y,d.y,x,M,E),mc.initNonuniformCatmullRom(u.z,f.z,m.z,d.z,x,M,E)}else if(this.curveType==="catmullrom")fc.initCatmullRom(u.x,f.x,m.x,d.x,this.tension),pc.initCatmullRom(u.y,f.y,m.y,d.y,this.tension),mc.initCatmullRom(u.z,f.z,m.z,d.z,this.tension);return s.set(fc.calc(h),pc.calc(h),mc.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new B().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ed(t,i,s,o,a){let l=(o-i)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function O_(t,i){let s=1-t;return s*s*i}function U_(t,i){return 2*(1-t)*t*i}function H_(t,i){return t*t*i}function ao(t,i,s,o){return O_(t,i)+U_(t,s)+H_(t,o)}function B_(t,i){let s=1-t;return s*s*s*i}function k_(t,i){let s=1-t;return 3*s*s*t*i}function z_(t,i){return 3*(1-t)*t*t*i}function G_(t,i){return t*t*t*i}function lo(t,i,s,o,a){return B_(t,i)+k_(t,s)+z_(t,o)+G_(t,a)}class kc extends yi{constructor(t=new Pe,i=new Pe,s=new Pe,o=new Pe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Pe){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(lo(t,o.x,a.x,l.x,c.x),lo(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends yi{constructor(t=new B,i=new B,s=new B,o=new B){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(lo(t,o.x,a.x,l.x,c.x),lo(t,o.y,a.y,l.y,c.y),lo(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zc extends yi{constructor(t=new Pe,i=new Pe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Pe){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Pe){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yd extends yi{constructor(t=new B,i=new B){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new B){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new B){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends yi{constructor(t=new Pe,i=new Pe,s=new Pe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Pe){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ao(t,o.x,a.x,l.x),ao(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wc extends yi{constructor(t=new B,i=new B,s=new B){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ao(t,o.x,a.x,l.x),ao(t,o.y,a.y,l.y),ao(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vc extends yi{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Pe){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],f=o[l>o.length-3?o.length-1:l+2];return s.set(ed(c,h.x,u.x,d.x,f.x),ed(c,h.y,u.y,d.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Pe().fromArray(o))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:qa,CubicBezierCurve:kc,CubicBezierCurve3:Xd,EllipseCurve:Ya,LineCurve:zc,LineCurve3:Yd,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,SplineCurve:Vc});class qd extends yi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;i.push(d),s=d}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new Na[o.type]().fromJSON(o))}return this}}class Oa extends qd{constructor(t){super();if(this.type="Path",this.currentPoint=new Pe,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new zc(this.currentPoint.clone(),new Pe(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new Gc(this.currentPoint.clone(),new Pe(t,i),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let c=new kc(this.currentPoint.clone(),new Pe(t,i),new Pe(s,o),new Pe(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Vc(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,i+h,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,i+d,s,o,a,l,c,h),this}absellipse(t,i,s,o,a,l,c,h){let u=new Ya(t,i,s,o,a,l,c,h);if(this.curves.length>0){let f=u.getPoint(0);if(!f.equals(this.currentPoint))this.lineTo(f.x,f.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Eo extends qt{constructor(t=[new Pe(0,-0.5),new Pe(0.5,0),new Pe(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=_n(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/i,f=new B,m=new Pe,p=new B,x=new B,M=new B,E=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:E=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-E,p.z=_*0,M.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(M.x,M.y,M.z);break;default:E=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-E,p.z=_*0,x.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),h.push(p.x,p.y,p.z),M.copy(x)}for(let y=0;y<=i;y++){let C=s+y*d*o,b=Math.sin(C),w=Math.cos(C);for(let Y=0;Y<=t.length-1;Y++){f.x=t[Y].x*b,f.y=t[Y].y,f.z=t[Y].x*w,l.push(f.x,f.y,f.z),m.x=y/i,m.y=Y/(t.length-1),c.push(m.x,m.y);let P=h[3*Y+0]*b,H=h[3*Y+1],q=h[3*Y+0]*w;u.push(P,H,q)}}for(let y=0;y<i;y++)for(let C=0;C<t.length-1;C++){let b=C+y*t.length,w=b,Y=b+t.length,P=b+t.length+1,H=b+1;a.push(w,Y,H),a.push(P,H,Y)}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2)),this.setAttribute("normal",new Ft(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.points,t.segments,t.phiStart,t.phiLength)}}class Mr extends Eo{constructor(t=1,i=1,s=4,o=8){let a=new Oa;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new Mr(t.radius,t.length,t.capSegments,t.radialSegments)}}class So extends qt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],u=new B,d=new Pe;l.push(0,0,0),c.push(0,0,1),h.push(0.5,0.5);for(let f=0,m=3;f<=i;f++,m+=3){let p=s+f/i*o;u.x=t*Math.cos(p),u.y=t*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(l[m]/t+1)/2,d.y=(l[m+1]/t+1)/2,h.push(d.x,d.y)}for(let f=1;f<=i;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ln extends qt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],f=[],m=[],p=[],x=0,M=[],E=s/2,_=0;if(y(),l===!1){if(t>0)C(!0);if(i>0)C(!1)}this.setIndex(d),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(m,3)),this.setAttribute("uv",new Ft(p,2));function y(){let b=new B,w=new B,Y=0,P=(i-t)/s;for(let H=0;H<=a;H++){let q=[],I=H/a,F=I*(i-t)+t;for(let X=0;X<=o;X++){let z=X/o,fe=z*h+c,R=Math.sin(fe),de=Math.cos(fe);w.x=F*R,w.y=-I*s+E,w.z=F*de,f.push(w.x,w.y,w.z),b.set(R,P,de).normalize(),m.push(b.x,b.y,b.z),p.push(z,1-I),q.push(x++)}M.push(q)}for(let H=0;H<o;H++)for(let q=0;q<a;q++){let I=M[q][H],F=M[q+1][H],X=M[q+1][H+1],z=M[q][H+1];if(t>0||q!==0)d.push(I,F,z),Y+=3;if(i>0||q!==a-1)d.push(F,X,z),Y+=3}u.addGroup(_,Y,0),_+=Y}function C(b){let w=x,Y=new Pe,P=new B,H=0,q=b===!0?t:i,I=b===!0?1:-1;for(let X=1;X<=o;X++)f.push(0,E*I,0),m.push(0,I,0),p.push(0.5,0.5),x++;let F=x;for(let X=0;X<=o;X++){let fe=X/o*h+c,R=Math.cos(fe),de=Math.sin(fe);P.x=q*de,P.y=E*I,P.z=q*R,f.push(P.x,P.y,P.z),m.push(0,I,0),Y.x=R*0.5+0.5,Y.y=de*0.5*I+0.5,p.push(Y.x,Y.y),x++}for(let X=0;X<o;X++){let z=w+X,fe=F+X;if(b===!0)d.push(fe,fe+1,z);else d.push(fe+1,fe,z);H+=3}u.addGroup(_,H,b===!0?1:2),_+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za extends ln{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,i,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Za(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xc extends qt{constructor(t=[],i=[],s=1,o=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:o};let a=[],l=[];if(c(o),u(s),d(),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(a.slice(),3)),this.setAttribute("uv",new Ft(l,2)),o===0)this.computeVertexNormals();else this.normalizeNormals();function c(y){let C=new B,b=new B,w=new B;for(let Y=0;Y<i.length;Y+=3)p(i[Y+0],C),p(i[Y+1],b),p(i[Y+2],w),h(C,b,w,y)}function h(y,C,b,w){let Y=w+1,P=[];for(let H=0;H<=Y;H++){P[H]=[];let q=y.clone().lerp(b,H/Y),I=C.clone().lerp(b,H/Y),F=Y-H;for(let X=0;X<=F;X++)if(X===0&&H===Y)P[H][X]=q;else P[H][X]=q.clone().lerp(I,X/F)}for(let H=0;H<Y;H++)for(let q=0;q<2*(Y-H)-1;q++){let I=Math.floor(q/2);if(q%2===0)m(P[H][I+1]),m(P[H+1][I]),m(P[H][I]);else m(P[H][I+1]),m(P[H+1][I+1]),m(P[H+1][I])}}function u(y){let C=new B;for(let b=0;b<a.length;b+=3)C.x=a[b+0],C.y=a[b+1],C.z=a[b+2],C.normalize().multiplyScalar(y),a[b+0]=C.x,a[b+1]=C.y,a[b+2]=C.z}function d(){let y=new B;for(let C=0;C<a.length;C+=3){y.x=a[C+0],y.y=a[C+1],y.z=a[C+2];let b=E(y)/2/Math.PI+0.5,w=_(y)/Math.PI+0.5;l.push(b,1-w)}x(),f()}function f(){for(let y=0;y<l.length;y+=6){let C=l[y+0],b=l[y+2],w=l[y+4],Y=Math.max(C,b,w),P=Math.min(C,b,w);if(Y>0.9&&P<0.1){if(C<0.2)l[y+0]+=1;if(b<0.2)l[y+2]+=1;if(w<0.2)l[y+4]+=1}}}function m(y){a.push(y.x,y.y,y.z)}function p(y,C){let b=y*3;C.x=t[b+0],C.y=t[b+1],C.z=t[b+2]}function x(){let y=new B,C=new B,b=new B,w=new B,Y=new Pe,P=new Pe,H=new Pe;for(let q=0,I=0;q<a.length;q+=9,I+=6){y.set(a[q+0],a[q+1],a[q+2]),C.set(a[q+3],a[q+4],a[q+5]),b.set(a[q+6],a[q+7],a[q+8]),Y.set(l[I+0],l[I+1]),P.set(l[I+2],l[I+3]),H.set(l[I+4],l[I+5]),w.copy(y).add(C).add(b).divideScalar(3);let F=E(w);M(Y,I+0,y,F),M(P,I+2,C,F),M(H,I+4,b,F)}}function M(y,C,b,w){if(w<0&&y.x===1)l[C]=y.x-1;if(b.x===0&&b.z===0)l[C]=w/2/Math.PI+0.5}function E(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.vertices,t.indices,t.radius,t.details)}}class Ka extends Oa{constructor(t){super(t);this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new Oa().fromJSON(o))}return this}}var W_={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=Zd(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,f,m,p,x;if(o)l=Z_(t,i,l,s);if(t.length>80*s){h=d=t[0],u=f=t[1];for(let M=s;M<a;M+=s){if(m=t[M],p=t[M+1],m<h)h=m;if(p<u)u=p;if(m>d)d=m;if(p>f)f=p}x=Math.max(d-h,f-u),x=x!==0?32767/x:0}return fo(l,c,s,h,u,x,0),c}};function Zd(t,i,s,o,a){let l,c;if(a===rx(t,i,s,o)>0)for(l=i;l<s;l+=o)c=td(l,t[l],t[l+1],c);else for(l=s-o;l>=i;l-=o)c=td(l,t[l],t[l+1],c);if(c&&$a(c,c.next))mo(c),c=c.next;return c}function Cs(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&($a(s,s.next)||cn(s.prev,s,s.next)===0)){if(mo(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function fo(t,i,s,o,a,l,c){if(!t)return;if(!c&&l)Q_(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?X_(t,o,a,l):V_(t)){i.push(u.i/s|0),i.push(t.i/s|0),i.push(d.i/s|0),mo(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)fo(Cs(t),i,s,o,a,l,1);else if(c===1)t=Y_(Cs(t),i,s),fo(t,i,s,o,a,l,2);else if(c===2)q_(t,i,s,o,a,l);break}}}function V_(t){let i=t.prev,s=t,o=t.next;if(cn(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,p=a>l?a>c?a:c:l>c?l:c,x=h>u?h>d?h:d:u>d?u:d,M=o.next;while(M!==i){if(M.x>=f&&M.x<=p&&M.y>=m&&M.y<=x&&fr(a,h,l,u,c,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function X_(t,i,s,o){let a=t.prev,l=t,c=t.next;if(cn(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,f=a.y,m=l.y,p=c.y,x=h<u?h<d?h:d:u<d?u:d,M=f<m?f<p?f:p:m<p?m:p,E=h>u?h>d?h:d:u>d?u:d,_=f>m?f>p?f:p:m>p?m:p,y=Mc(x,M,i,s,o),C=Mc(E,_,i,s,o),{prevZ:b,nextZ:w}=t;while(b&&b.z>=y&&w&&w.z<=C){if(b.x>=x&&b.x<=E&&b.y>=M&&b.y<=_&&b!==a&&b!==c&&fr(h,f,u,m,d,p,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,w.x>=x&&w.x<=E&&w.y>=M&&w.y<=_&&w!==a&&w!==c&&fr(h,f,u,m,d,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(b&&b.z>=y){if(b.x>=x&&b.x<=E&&b.y>=M&&b.y<=_&&b!==a&&b!==c&&fr(h,f,u,m,d,p,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(w&&w.z<=C){if(w.x>=x&&w.x<=E&&w.y>=M&&w.y<=_&&w!==a&&w!==c&&fr(h,f,u,m,d,p,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Y_(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!$a(a,l)&&Kd(a,o,o.next,l)&&po(a,l)&&po(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),mo(o),mo(o.next),o=t=l;o=o.next}while(o!==t);return Cs(o)}function q_(t,i,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&nx(c,h)){let u=$d(c,h);c=Cs(c,c.next),u=Cs(u,u.next),fo(c,i,s,o,a,l,0),fo(u,i,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function Z_(t,i,s,o){let a=[],l,c,h,u,d;for(l=0,c=i.length;l<c;l++){if(h=i[l]*o,u=l<c-1?i[l+1]*o:t.length,d=Zd(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(tx(d))}a.sort(K_);for(l=0;l<a.length;l++)s=$_(a[l],s);return s}function K_(t,i){return t.x-i.x}function $_(t,i){let s=J_(t,i);if(!s)return i;let o=$d(s,t);return Cs(o,o.next),Cs(s,s.next)}function J_(t,i){let s=i,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let p=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(p<=l&&p>o){if(o=p,a=s.x<s.next.x?s:s.next,p===l)return a}}s=s.next}while(s!==i);if(!a)return null;let h=a,u=a.x,d=a.y,f=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&fr(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),po(s,t)&&(m<f||m===f&&(s.x>a.x||s.x===a.x&&j_(a,s))))a=s,f=m}s=s.next}while(s!==h);return a}function j_(t,i){return cn(t.prev,t,i.prev)<0&&cn(i.next,t,t.next)<0}function Q_(t,i,s,o){let a=t;do{if(a.z===0)a.z=Mc(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,ex(a)}function ex(t){let i,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(i=0;i<d;i++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function Mc(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function tx(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function fr(t,i,s,o,a,l,c,h){return(a-c)*(i-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(i-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function nx(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!ix(t,i)&&(po(t,i)&&po(i,t)&&sx(t,i)&&(cn(t.prev,t,i.prev)||cn(t,i.prev,i))||$a(t,i)&&cn(t.prev,t,t.next)>0&&cn(i.prev,i,i.next)>0)}function cn(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function $a(t,i){return t.x===i.x&&t.y===i.y}function Kd(t,i,s,o){let a=Pa(cn(t,i,s)),l=Pa(cn(t,i,o)),c=Pa(cn(s,o,t)),h=Pa(cn(s,o,i));if(a!==l&&c!==h)return!0;if(a===0&&Ca(t,s,i))return!0;if(l===0&&Ca(t,o,i))return!0;if(c===0&&Ca(s,t,o))return!0;if(h===0&&Ca(s,i,o))return!0;return!1}function Ca(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function Pa(t){return t>0?1:t<0?-1:0}function ix(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Kd(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function po(t,i){return cn(t.prev,t,t.next)<0?cn(t,i,t.next)>=0&&cn(t,t.prev,i)>=0:cn(t,i,t.prev)<0||cn(t,t.next,i)<0}function sx(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function $d(t,i){let s=new vc(t.i,t.x,t.y),o=new vc(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function td(t,i,s,o){let a=new vc(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function mo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function vc(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rx(t,i,s,o){let a=0;for(let l=i,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class co{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return co.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];nd(t),id(s,t);let l=t.length;i.forEach(nd);for(let h=0;h<i.length;h++)o.push(l),l+=i[h].length,id(s,i[h]);let c=W_.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function nd(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function id(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class Ja extends qt{constructor(t=new Ka([new Pe(0.5,0.5),new Pe(-0.5,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.computeVertexNormals();function l(c){let h=[],u=i.curveSegments!==void 0?i.curveSegments:12,d=i.steps!==void 0?i.steps:1,f=i.depth!==void 0?i.depth:1,m=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:0.2,x=i.bevelSize!==void 0?i.bevelSize:p-0.1,M=i.bevelOffset!==void 0?i.bevelOffset:0,E=i.bevelSegments!==void 0?i.bevelSegments:3,_=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:ox,C,b=!1,w,Y,P,H;if(_)C=_.getSpacedPoints(d),b=!0,m=!1,w=_.computeFrenetFrames(d,!1),Y=new B,P=new B,H=new B;if(!m)E=0,p=0,x=0,M=0;let q=c.extractPoints(u),{shape:I,holes:F}=q;if(!co.isClockWise(I)){I=I.reverse();for(let Se=0,De=F.length;Se<De;Se++){let G=F[Se];if(co.isClockWise(G))F[Se]=G.reverse()}}let z=co.triangulateShape(I,F),fe=I;for(let Se=0,De=F.length;Se<De;Se++){let G=F[Se];I=I.concat(G)}function R(Se,De,G){if(!De)console.error("THREE.ExtrudeGeometry: vec does not exist");return Se.clone().addScaledVector(De,G)}let de=I.length,j=z.length;function xe(Se,De,G){let it,Fe,lt,Ie=Se.x-De.x,xt=Se.y-De.y,ze=G.x-Se.x,O=G.y-Se.y,A=Ie*Ie+xt*xt,S=Ie*O-xt*ze;if(Math.abs(S)>Number.EPSILON){let D=Math.sqrt(A),Q=Math.sqrt(ze*ze+O*O),V=De.x-xt/D,ee=De.y+Ie/D,_e=G.x-O/Q,pe=G.y+ze/Q,we=((_e-V)*O-(pe-ee)*ze)/(Ie*O-xt*ze);it=V+Ie*we-Se.x,Fe=ee+xt*we-Se.y;let ot=it*it+Fe*Fe;if(ot<=2)return new Pe(it,Fe);else lt=Math.sqrt(ot/2)}else{let D=!1;if(Ie>Number.EPSILON){if(ze>Number.EPSILON)D=!0}else if(Ie<-Number.EPSILON){if(ze<-Number.EPSILON)D=!0}else if(Math.sign(xt)===Math.sign(O))D=!0;if(D)it=-xt,Fe=Ie,lt=Math.sqrt(A);else it=Ie,Fe=xt,lt=Math.sqrt(A/2)}return new Pe(it/lt,Fe/lt)}let ce=[];for(let Se=0,De=fe.length,G=De-1,it=Se+1;Se<De;Se++,G++,it++){if(G===De)G=0;if(it===De)it=0;ce[Se]=xe(fe[Se],fe[G],fe[it])}let Ve=[],We,st=ce.concat();for(let Se=0,De=F.length;Se<De;Se++){let G=F[Se];We=[];for(let it=0,Fe=G.length,lt=Fe-1,Ie=it+1;it<Fe;it++,lt++,Ie++){if(lt===Fe)lt=0;if(Ie===Fe)Ie=0;We[it]=xe(G[it],G[lt],G[Ie])}Ve.push(We),st=st.concat(We)}for(let Se=0;Se<E;Se++){let De=Se/E,G=p*Math.cos(De*Math.PI/2),it=x*Math.sin(De*Math.PI/2)+M;for(let Fe=0,lt=fe.length;Fe<lt;Fe++){let Ie=R(fe[Fe],ce[Fe],it);tt(Ie.x,Ie.y,-G)}for(let Fe=0,lt=F.length;Fe<lt;Fe++){let Ie=F[Fe];We=Ve[Fe];for(let xt=0,ze=Ie.length;xt<ze;xt++){let O=R(Ie[xt],We[xt],it);tt(O.x,O.y,-G)}}}let mt=x+M;for(let Se=0;Se<de;Se++){let De=m?R(I[Se],st[Se],mt):I[Se];if(!b)tt(De.x,De.y,0);else P.copy(w.normals[0]).multiplyScalar(De.x),Y.copy(w.binormals[0]).multiplyScalar(De.y),H.copy(C[0]).add(P).add(Y),tt(H.x,H.y,H.z)}for(let Se=1;Se<=d;Se++)for(let De=0;De<de;De++){let G=m?R(I[De],st[De],mt):I[De];if(!b)tt(G.x,G.y,f/d*Se);else P.copy(w.normals[Se]).multiplyScalar(G.x),Y.copy(w.binormals[Se]).multiplyScalar(G.y),H.copy(C[Se]).add(P).add(Y),tt(H.x,H.y,H.z)}for(let Se=E-1;Se>=0;Se--){let De=Se/E,G=p*Math.cos(De*Math.PI/2),it=x*Math.sin(De*Math.PI/2)+M;for(let Fe=0,lt=fe.length;Fe<lt;Fe++){let Ie=R(fe[Fe],ce[Fe],it);tt(Ie.x,Ie.y,f+G)}for(let Fe=0,lt=F.length;Fe<lt;Fe++){let Ie=F[Fe];We=Ve[Fe];for(let xt=0,ze=Ie.length;xt<ze;xt++){let O=R(Ie[xt],We[xt],it);if(!b)tt(O.x,O.y,f+G);else tt(O.x,O.y+C[d-1].y,C[d-1].x+G)}}}ve(),Re();function ve(){let Se=o.length/3;if(m){let De=0,G=de*De;for(let it=0;it<j;it++){let Fe=z[it];He(Fe[2]+G,Fe[1]+G,Fe[0]+G)}De=d+E*2,G=de*De;for(let it=0;it<j;it++){let Fe=z[it];He(Fe[0]+G,Fe[1]+G,Fe[2]+G)}}else{for(let De=0;De<j;De++){let G=z[De];He(G[2],G[1],G[0])}for(let De=0;De<j;De++){let G=z[De];He(G[0]+de*d,G[1]+de*d,G[2]+de*d)}}s.addGroup(Se,o.length/3-Se,0)}function Re(){let Se=o.length/3,De=0;Ge(fe,De),De+=fe.length;for(let G=0,it=F.length;G<it;G++){let Fe=F[G];Ge(Fe,De),De+=Fe.length}s.addGroup(Se,o.length/3-Se,1)}function Ge(Se,De){let G=Se.length;while(--G>=0){let it=G,Fe=G-1;if(Fe<0)Fe=Se.length-1;for(let lt=0,Ie=d+E*2;lt<Ie;lt++){let xt=de*lt,ze=de*(lt+1),O=De+it+xt,A=De+Fe+xt,S=De+Fe+ze,D=De+it+ze;ut(O,A,S,D)}}}function tt(Se,De,G){h.push(Se),h.push(De),h.push(G)}function He(Se,De,G){rt(Se),rt(De),rt(G);let it=o.length/3,Fe=y.generateTopUV(s,o,it-3,it-2,it-1);nt(Fe[0]),nt(Fe[1]),nt(Fe[2])}function ut(Se,De,G,it){rt(Se),rt(De),rt(it),rt(De),rt(G),rt(it);let Fe=o.length/3,lt=y.generateSideWallUV(s,o,Fe-6,Fe-3,Fe-2,Fe-1);nt(lt[0]),nt(lt[1]),nt(lt[3]),nt(lt[1]),nt(lt[2]),nt(lt[3])}function rt(Se){o.push(h[Se*3+0]),o.push(h[Se*3+1]),o.push(h[Se*3+2])}function nt(Se){a.push(Se.x),a.push(Se.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return ax(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=i[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new Na[o.type]().fromJSON(o);return new Ja(s,t.options)}}var ox={generateTopUV:function(t,i,s,o,a){let l=i[s*3],c=i[s*3+1],h=i[o*3],u=i[o*3+1],d=i[a*3],f=i[a*3+1];return[new Pe(l,c),new Pe(h,u),new Pe(d,f)]},generateSideWallUV:function(t,i,s,o,a,l){let c=i[s*3],h=i[s*3+1],u=i[s*3+2],d=i[o*3],f=i[o*3+1],m=i[o*3+2],p=i[a*3],x=i[a*3+1],M=i[a*3+2],E=i[l*3],_=i[l*3+1],y=i[l*3+2];if(Math.abs(h-f)<Math.abs(c-d))return[new Pe(c,1-u),new Pe(d,1-m),new Pe(p,1-M),new Pe(E,1-y)];else return[new Pe(h,1-u),new Pe(f,1-m),new Pe(x,1-M),new Pe(_,1-y)]}};function ax(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class wo extends Xc{constructor(t=1,i=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,t,i);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new wo(t.radius,t.detail)}}class hs extends qt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],f=new B,m=new B,p=[],x=[],M=[],E=[];for(let _=0;_<=s;_++){let y=[],C=_/s,b=0;if(_===0&&l===0)b=0.5/i;else if(_===s&&h===Math.PI)b=-0.5/i;for(let w=0;w<=i;w++){let Y=w/i;f.x=-t*Math.cos(o+Y*a)*Math.sin(l+C*c),f.y=t*Math.cos(l+C*c),f.z=t*Math.sin(o+Y*a)*Math.sin(l+C*c),x.push(f.x,f.y,f.z),m.copy(f).normalize(),M.push(m.x,m.y,m.z),E.push(Y+b,1-C),y.push(u++)}d.push(y)}for(let _=0;_<s;_++)for(let y=0;y<i;y++){let C=d[_][y+1],b=d[_][y],w=d[_+1][y],Y=d[_+1][y+1];if(_!==0||l>0)p.push(C,b,Y);if(_!==s-1||h<Math.PI)p.push(b,w,Y)}this.setIndex(p),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends qt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new B,f=new B,m=new B;for(let p=0;p<=s;p++)for(let x=0;x<=o;x++){let M=x/o*a,E=p/s*Math.PI*2;f.x=(t+i*Math.cos(E))*Math.cos(M),f.y=(t+i*Math.cos(E))*Math.sin(M),f.z=i*Math.sin(E),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/o),u.push(p/s)}for(let p=1;p<=s;p++)for(let x=1;x<=o;x++){let M=(o+1)*p+x-1,E=(o+1)*(p-1)+x-1,_=(o+1)*(p-1)+x,y=(o+1)*p+x;l.push(M,E,y),l.push(E,_,y)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ja extends qt{constructor(t=new Wc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new B,h=new B,u=new Pe,d=new B,f=[],m=[],p=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(m,3)),this.setAttribute("uv",new Ft(p,2));function M(){for(let C=0;C<i;C++)E(C);E(a===!1?i:0),y(),_()}function E(C){d=t.getPointAt(C/i,d);let b=l.normals[C],w=l.binormals[C];for(let Y=0;Y<=o;Y++){let P=Y/o*Math.PI*2,H=Math.sin(P),q=-Math.cos(P);h.x=q*b.x+H*w.x,h.y=q*b.y+H*w.y,h.z=q*b.z+H*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,f.push(c.x,c.y,c.z)}}function _(){for(let C=1;C<=i;C++)for(let b=1;b<=o;b++){let w=(o+1)*(C-1)+(b-1),Y=(o+1)*C+(b-1),P=(o+1)*C+b,H=(o+1)*(C-1)+b;x.push(w,Y,H),x.push(Y,P,H)}}function y(){for(let C=0;C<=i;C++)for(let b=0;b<=o;b++)u.x=C/i,u.y=b/o,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ja(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ge extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wn extends ge{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Ia(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function lx(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function cx(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function sd(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*i;for(let u=0;u!==i;++u)a[c++]=t[h+u]}return a}function Jd(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)i.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)i.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)i.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class Ls{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let c=i[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<i[c])l=c;else s=c+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class jd extends Ls{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*i-s;break;case 2402:a=o.length-2,c=i+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-i;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=i}let u=(s-i)*0.5,d=this.valueSize;this._weightPrev=u/(i-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(s-i)/(o-i),M=x*x,E=M*x,_=-m*E+2*m*M-m*x,y=(1+m)*E+(-1.5-2*m)*M+(-0.5+m)*x+1,C=(-1-p)*E+(1.5+p)*M+0.5*x,b=p*E-p*M;for(let w=0;w!==c;++w)a[w]=_*l[d+w]+y*l[u+w]+C*l[h+w]+b*l[f+w];return a}}class Qd extends Ls{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-i)/(o-i),f=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*f+l[h+m]*d;return a}}class ef extends Ls{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class _i{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(i,this.TimeBufferType),this.values=Ia(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new ef(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(lx(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let f=c*s,m=f-s,p=f+s;for(let x=0;x!==s;++x){let M=i[f+x];if(M!==i[m+x]||M!==i[p+x]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let f=c*s,m=l*s;for(let p=0;p!==s;++p)i[m+p]=i[f+p]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)i[h+u]=i[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=2301;class Fs extends _i{constructor(t,i,s){super(t,i,s)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=2300;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Yc extends _i{}Yc.prototype.ValueTypeName="color";class as extends _i{}as.prototype.ValueTypeName="number";class tf extends Ls{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-i)/(o-i),u=t*c;for(let d=u+c;u!==d;u+=4)Bn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class us extends _i{InterpolantFactoryMethodLinear(t){return new tf(this.times,this.values,this.getValueSize(),t)}}us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;class Ds extends _i{constructor(t,i,s){super(t,i,s)}}Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=2300;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends _i{}ls.prototype.ValueTypeName="vector";class qc{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=si(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)i.push(ux(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(_i.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=cx(h);if(h=sd(h,1,d),u=sd(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new as(".morphTargetInfluences["+i[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let f=d[1],m=o[f];if(!m)o[f]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(f,m,p,x,M){if(p.length!==0){let E=[],_=[];if(Jd(p,E,_,x),E.length!==0)M.push(new f(m,E,_))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let f=0;f<u.length;f++){let m=u[f].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let p={},x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let M=0;M<m[x].morphTargets.length;M++)p[m[x].morphTargets[M]]=-1;for(let M in p){let E=[],_=[];for(let y=0;y!==m[x].morphTargets.length;++y){let C=m[x];E.push(C.time),_.push(C.morphTarget===M?1:0)}o.push(new as(".morphTargetInfluence["+M+"]",E,_))}h=p.length*l}else{let p=".bones["+i[f].name+"]";s(ls,p+".position",m,"pos",o),s(us,p+".quaternion",m,"rot",o),s(ls,p+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function hx(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return Yc;case"quaternion":return us;case"bool":case"boolean":return Fs;case"string":return Ds}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function ux(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=hx(t.type);if(t.times===void 0){let s=[],o=[];Jd(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var rs={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class nf{constructor(t,i,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);if(f!==-1)u.splice(f,2);return this},this.getHandler=function(d){for(let f=0,m=u.length;f<m;f+=2){let p=u[f],x=u[f+1];if(p.global)p.lastIndex=0;if(p.test(d))return x}return null}}}var dx=new nf;class ds{constructor(t){this.manager=t!==void 0?t:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={};class sf extends Error{constructor(t,i){super(t);this.response=i}}class Qa extends ds{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=rs.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(Di[t]!==void 0){Di[t].push({onLoad:i,onProgress:s,onError:o});return}Di[t]=[],Di[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Di[t],f=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),p=m?parseInt(m):0,x=p!==0,M=0,E=new ReadableStream({start(_){y();function y(){f.read().then(({done:C,value:b})=>{if(C)_.close();else{M+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:p});for(let Y=0,P=d.length;Y<P;Y++){let H=d[Y];if(H.onProgress)H.onProgress(w)}_.enqueue(b),y()}},(C)=>{_.error(C)})}}});return new Response(E)}else throw new sf(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let f=/charset="?([^;"\s]*)"?/i.exec(c),m=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(m);return u.arrayBuffer().then((x)=>p.decode(x))}}}).then((u)=>{rs.add(t,u);let d=Di[t];delete Di[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onLoad)p.onLoad(u)}}).catch((u)=>{let d=Di[t];if(d===void 0)throw this.manager.itemError(t),u;delete Di[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onError)p.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class rf extends ds{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=rs.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let c=ho("img");function h(){if(d(),rs.add(t,this),i)i(this);a.manager.itemEnd(t)}function u(f){if(d(),o)o(f);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class Zc extends ds{constructor(t){super(t)}load(t,i,s,o){let a=new pn,l=new rf(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class To extends Wt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class Kc extends To{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var gc=new At,rd=new B,od=new B;class el{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),i.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(od),i.updateMatrixWorld(),gc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class of extends el{constructor(){super(new xn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=mr*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class $c extends To{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var ad=new At,to=new B,yc=new B;class af extends el{constructor(){super(new xn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();to.setFromMatrixPosition(t.matrixWorld),s.position.copy(to),yc.copy(s.position),yc.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(yc),s.updateMatrixWorld(),o.makeTranslation(-to.x,-to.y,-to.z),ad.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}}class Ns extends To{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new af}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lf extends el{constructor(){super(new _o(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class vr extends To{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Os{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class Jc extends ds{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=rs.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(i)i(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(rs.add(t,u),i)i(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);rs.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});rs.add(t,h),a.manager.itemStart(t)}}var jc="\\[\\]\\.:\\/",fx=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",px="[^"+jc.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",Qc),gx=/(WCOD+)?/.source.replace("WCOD",px),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),xx=new RegExp("^"+mx+gx+yx+_x+"$"),Mx=["material","materials","bones","map"];class cf{constructor(t,i,s){let o=s||$t.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class $t{constructor(t,i,s){this.path=i,this.parsedPath=s||$t.parseTrackName(i),this.node=$t.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new $t(t,i,s);else return new $t.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(t){let i=xx.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(Mx.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===i||c.uuid===i)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=$t.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$t.Composite=cf;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function eh(t,i){if(i===_d)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===go||i===Ba){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===go)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class oh extends ds{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new yf(i)}),this.register(function(i){return new _f(i)}),this.register(function(i){return new Rf(i)}),this.register(function(i){return new Af(i)}),this.register(function(i){return new Cf(i)}),this.register(function(i){return new Mf(i)}),this.register(function(i){return new vf(i)}),this.register(function(i){return new bf(i)}),this.register(function(i){return new Ef(i)}),this.register(function(i){return new gf(i)}),this.register(function(i){return new Sf(i)}),this.register(function(i){return new xf(i)}),this.register(function(i){return new Tf(i)}),this.register(function(i){return new wf(i)}),this.register(function(i){return new pf(i)}),this.register(function(i){return new Pf(i)}),this.register(function(i){return new If(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Os.extractUrlBase(t);l=Os.resolveURL(u,this.path)}else l=Os.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new Qa(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){i(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Lf){try{l[Nt.KHR_BINARY_GLTF]=new Ff(t)}catch(f){if(o)o(f);return}a=JSON.parse(l[Nt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Hf(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](u);if(!f.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[f.name]=f,l[f.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let f=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(f){case Nt.KHR_MATERIALS_UNLIT:l[f]=new mf;break;case Nt.KHR_DRACO_MESH_COMPRESSION:l[f]=new Df(a,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:l[f]=new Nf;break;case Nt.KHR_MESH_QUANTIZATION:l[f]=new Of;break;default:if(m.indexOf(f)>=0&&c[f]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function bx(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pf{constructor(t){this.parser=t,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new Ce(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],wi);let f=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new vr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ns(d),u.distance=f;break;case"spot":u=new $c(d),u.distance=f,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ki(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=i.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(i.cache,c,h)})}}class mf{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(t,i,s){let o=[];t.color=new Ce(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],wi),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Hn))}return Promise.all(o)}}class gf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class yf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Pe(c,c)}}return Promise.all(a)}}class _f{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class xf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Mf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new Ce(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;i.sheenColor.setRGB(c[0],c[1],c[2],wi)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,Hn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class vf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class bf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return i.attenuationColor=new Ce().setRGB(c[0],c[1],c[2],wi),Promise.all(a)}}class Ef{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Sf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(i.specularColor=new Ce().setRGB(c[0],c[1],c[2],wi),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,Hn));return Promise.all(a)}}class wf{constructor(t){this.parser=t,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Tf{constructor(t){this.parser=t,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class Rf{constructor(t){this.parser=t,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class Af{constructor(t){this.parser=t,this.name=Nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Cf{constructor(t){this.parser=t,this.name=Nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Pf{constructor(t){this.name=Nt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:f}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,f,m,o.mode,o.filter).then(function(p){return p.buffer});else return l.ready.then(function(){let p=new ArrayBuffer(d*f);return l.decodeGltfBuffer(new Uint8Array(p),d,f,m,o.mode,o.filter),p})})}else return null}}class If{constructor(t){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==li.TRIANGLES&&u.mode!==li.TRIANGLE_STRIP&&u.mode!==li.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),f=d.isGroup?d.children:[d],m=u[0].count,p=[];for(let x of f){let M=new At,E=new B,_=new Bn,y=new B(1,1,1),C=new Ht(x.geometry,x.material,m);for(let b=0;b<m;b++){if(h.TRANSLATION)E.fromBufferAttribute(h.TRANSLATION,b);if(h.ROTATION)_.fromBufferAttribute(h.ROTATION,b);if(h.SCALE)y.fromBufferAttribute(h.SCALE,b);C.setMatrixAt(b,M.compose(E,_,y))}for(let b in h)if(b==="_COLOR_0"){let w=h[b];C.instanceColor=new yr(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE")x.geometry.setAttribute(b,h[b]);Wt.prototype.copy.call(C,x),this.parser.assignFinalMaterial(C),p.push(C)}if(d.isGroup)return d.clear(),d.add(...p),d;return p[0]})}}var Lf="glTF",Ro=12,hf={JSON:1313821514,BIN:5130562};class Ff{constructor(t){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,Ro),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Lf)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-Ro,a=new DataView(t,Ro),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===hf.JSON){let u=new Uint8Array(t,Ro+l,c);this.content=s.decode(u)}else if(h===hf.BIN){let u=Ro+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Df{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let f=sh[d]||d.toLowerCase();c[f]=l[d]}for(let d in t.attributes){let f=sh[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],p=br[m.componentType];u[f]=p.name,h[f]=m.normalized===!0}}return i.getDependency("bufferView",a).then(function(d){return new Promise(function(f,m){o.decodeDracoFile(d,function(p){for(let x in p.attributes){let M=p.attributes[x],E=h[x];if(E!==void 0)M.normalized=E}f(p)},c,u,wi,m)})})}}class Nf{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class Of{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}}class ah extends Ls{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-i,f=(s-i)/d,m=f*f,p=m*f,x=t*u,M=x-u,E=-2*p+3*m,_=p-m,y=1-E,C=_-m+f;for(let b=0;b!==c;b++){let w=l[M+b+c],Y=l[M+b+h]*d,P=l[x+b+c],H=l[x+b]*d;a[b]=y*w+C*Y+E*P+_*H}return a}}var Ex=new Bn;class Uf extends ah{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return Ex.fromArray(a).normalize().toArray(a),a}}var li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uf={9728:bc,9729:Oi,9984:pd,9985:gd,9986:md,9987:cs},df={33071:dd,33648:fd,10497:Ps},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sx={CUBICSPLINE:void 0,LINEAR:Ec,STEP:yd},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wx(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new ge({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hd});return t.DefaultMaterial}function Us(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function ki(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function Tx(t,i,s){let o=!1,a=!1,l=!1;for(let d=0,f=i.length;d<f;d++){let m=i[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,f=i.length;d<f;d++){let m=i[d];if(o){let p=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(p)}if(a){let p=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(p)}if(l){let p=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(p)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],p=d[2];if(o)t.morphAttributes.position=f;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=p;return t.morphTargetsRelative=!0,t})}function Rx(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ax(t){let i,s=t.extensions&&t.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+ih(s.attributes);else i=t.indices+":"+ih(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+ih(t.targets[o]);return i}function ih(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function rh(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Px=new At;class Hf{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new bx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new Zc(this.options.manager);else this.textureLoader=new Jc(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Us(a,c,o),ki(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Os.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=th[o.type],c=br[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Jt(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=th[o.type],u=br[o.componentType],d=u.BYTES_PER_ELEMENT,f=d*h,m=o.byteOffset||0,p=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,x=o.normalized===!0,M,E;if(p&&p!==f){let _=Math.floor(m/p),y="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+_+":"+o.count,C=i.cache.get(y);if(!C)M=new u(c,_*p,o.count*p/d),C=new Mo(M,p/d),i.cache.add(y,C);E=new As(C,h,m%p/d,x)}else{if(c===null)M=new u(o.count*h);else M=new u(c,m,o.count*h);E=new Jt(M,h,x)}if(o.sparse!==void 0){let _=th.SCALAR,y=br[o.sparse.indices.componentType],C=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,w=new y(l[1],C,o.sparse.count*_),Y=new u(l[2],b,o.sparse.count*h);if(c!==null)E=new Jt(E.array.slice(),E.itemSize,E.normalized);E.normalized=!1;for(let P=0,H=w.length;P<H;P++){let q=w[P];if(E.setX(q,Y[P*h]),h>=2)E.setY(q,Y[P*h+1]);if(h>=3)E.setZ(q,Y[P*h+2]);if(h>=4)E.setW(q,Y[P*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}E.normalized=x}return E})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],c=a.images[i],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(i,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=uf[m.magFilter]||Oi,d.minFilter=uf[m.minFilter]||cs,d.wrapS=df[m.wrapS]||Ps,d.wrapT=df[m.wrapT]||Ps,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==bc&&d.minFilter!==Oi,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((f)=>f.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(f){u=!0;let m=new Blob([f],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(f){return new Promise(function(m,p){let x=m;if(i.isImageBitmapLoader===!0)x=function(M){let E=new pn(M);E.needsUpdate=!0,m(E)};i.load(Os.resolveURL(f,a.path),x,void 0,p)})}).then(function(f){if(u===!0)c.revokeObjectURL(h);return ki(f,l),f.userData.mimeType=l.mimeType||Cx(l.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[t]=d,d}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Nt.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Ui,Jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Xa,Jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return ge}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[Nt.KHR_MATERIALS_UNLIT]){let f=o[Nt.KHR_MATERIALS_UNLIT];l=f.getMaterialType(),u.push(f.extendParams(c,a,i))}else{let f=a.pbrMetallicRoughness||{};if(c.color=new Ce(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let m=f.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],wi),c.opacity=m[3]}if(f.baseColorTexture!==void 0)u.push(i.assignTexture(c,"map",f.baseColorTexture,Hn));if(c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0)u.push(i.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),u.push(i.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Un;let d=a.alphaMode||nh.OPAQUE;if(d===nh.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===nh.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==bn){if(u.push(i.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new Pe(1,1),a.normalTexture.scale!==void 0){let f=a.normalTexture.scale;c.normalScale.set(f,f)}}if(a.occlusionTexture!==void 0&&l!==bn){if(u.push(i.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==bn){let f=a.emissiveFactor;c.emissive=new Ce().setRGB(f[0],f[1],f[2],wi)}if(a.emissiveTexture!==void 0&&l!==bn)u.push(i.assignTexture(c,"emissiveMap",a.emissiveTexture,Hn));return Promise.all(u).then(function(){let f=new l(c);if(a.name)f.name=a.name;if(ki(f,a),i.associations.set(f,{materials:t}),a.extensions)Us(o,f,a);return f})}createUniqueName(t){let i=$t.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,i).then(function(h){return ff(h,c,i)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Ax(u),f=o[d];if(f)l.push(f.promise);else{let m;if(u.extensions&&u.extensions[Nt.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=ff(new qt,u,i);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?wx(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(i.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],f=[];for(let p=0,x=d.length;p<x;p++){let M=d[p],E=l[p],_,y=u[p];if(E.mode===li.TRIANGLES||E.mode===li.TRIANGLE_STRIP||E.mode===li.TRIANGLE_FAN||E.mode===void 0){if(_=a.isSkinnedMesh===!0?new Nc(M,y):new oe(M,y),_.isSkinnedMesh===!0)_.normalizeSkinWeights();if(E.mode===li.TRIANGLE_STRIP)_.geometry=eh(_.geometry,Ba);else if(E.mode===li.TRIANGLE_FAN)_.geometry=eh(_.geometry,go)}else if(E.mode===li.LINES)_=new Uc(M,y);else if(E.mode===li.LINE_STRIP)_=new bo(M,y);else if(E.mode===li.LINE_LOOP)_=new Hc(M,y);else if(E.mode===li.POINTS)_=new Hi(M,y);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+E.mode);if(Object.keys(_.geometry.morphAttributes).length>0)Rx(_,a);if(_.name=i.createUniqueName(a.name||"mesh_"+t),ki(_,a),E.extensions)Us(o,_,E);i.assignFinalMaterial(_),f.push(_)}for(let p=0,x=f.length;p<x;p++)i.associations.set(f[p],{meshes:t,primitives:p});if(f.length===1){if(a.extensions)Us(o,f[0],a);return f[0]}let m=new Lt;if(a.extensions)Us(o,m,a);i.associations.set(m,{meshes:t});for(let p=0,x=f.length;p<x;p++)m.add(f[p]);return m})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new xn(xd.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new _o(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return ki(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];if(f){c.push(f);let m=new At;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[u])}return new Va(c,h)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let f=0,m=o.channels.length;f<m;f++){let p=o.channels[f],x=o.samplers[p.sampler],M=p.target,E=M.node,_=o.parameters!==void 0?o.parameters[x.input]:x.input,y=o.parameters!==void 0?o.parameters[x.output]:x.output;if(M.node===void 0)continue;l.push(this.getDependency("node",E)),c.push(this.getDependency("accessor",_)),h.push(this.getDependency("accessor",y)),u.push(x),d.push(M)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(f){let m=f[0],p=f[1],x=f[2],M=f[3],E=f[4],_=[];for(let y=0,C=m.length;y<C;y++){let b=m[y],w=p[y],Y=x[y],P=M[y],H=E[y];if(b===void 0)continue;if(b.updateMatrix)b.updateMatrix();let q=s._createAnimationTracks(b,w,Y,P,H);if(q)for(let I=0;I<q.length;I++)_.push(q[I])}return new qc(a,void 0,_)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],f=u[1],m=u[2];if(m!==null)d.traverse(function(p){if(!p.isSkinnedMesh)return;p.bind(m,Px)});for(let p=0,x=f.length;p<x;p++)d.add(f[p]);return d})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new Wa;else if(u.length>1)d=new Lt;else if(u.length===1)d=u[0];else d=new Wt;if(d!==u[0])for(let f=0,m=u.length;f<m;f++)d.add(u[f]);if(a.name)d.userData.name=a.name,d.name=l;if(ki(d,a),a.extensions)Us(s,d,a);if(a.matrix!==void 0){let f=new At;f.fromArray(a.matrix),d.applyMatrix4(f)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Lt;if(s.name)a.name=o.createUniqueName(s.name);if(ki(a,s),s.extensions)Us(i,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,f=h.length;d<f;d++)a.add(h[d]);let u=(d)=>{let f=new Map;for(let[m,p]of o.associations)if(m instanceof Jn||m instanceof pn)f.set(m,p);return d.traverse((m)=>{let p=o.associations.get(m);if(p!=null)f.set(m,p)}),f};return o.associations=u(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(fs[a.path]===fs.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(fs[a.path]){case fs.weights:u=as;break;case fs.rotation:u=us;break;case fs.position:case fs.scale:u=ls;break;default:switch(s.itemSize){case 1:u=as;break;case 2:case 3:default:u=ls;break}break}let d=o.interpolation!==void 0?Sx[o.interpolation]:Ec,f=this._getArrayFromAccessor(s);for(let m=0,p=h.length;m<p;m++){let x=new u(h[m]+"."+fs[a.path],i.array,f,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);l.push(x)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=rh(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof us?Uf:ah)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ix(t,i,s){let o=i.attributes,a=new Gn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new B(u[0],u[1],u[2]),new B(d[0],d[1],d[2])),h.normalized){let f=rh(br[h.componentType]);a.min.multiplyScalar(f),a.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let h=new B,u=new B;for(let d=0,f=l.length;d<f;d++){let m=l[d];if(m.POSITION!==void 0){let p=s.json.accessors[m.POSITION],{min:x,max:M}=p;if(x!==void 0&&M!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(M[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(M[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(M[2]))),p.normalized){let E=rh(br[p.componentType]);u.multiplyScalar(E)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new oi;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function ff(t,i,s){let o=i.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=sh[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(i.indices!==void 0&&!t.index){let c=s.getDependency("accessor",i.indices).then(function(h){t.setIndex(h)});a.push(c)}if(Ut.workingColorSpace!==wi&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ut.workingColorSpace}" not supported.`);return ki(t,i),Ix(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?Tx(t,i.targets,s):t})}class lh extends xo{constructor(){super();let t=new ke;t.deleteAttribute("uv");let i=new ge({side:Ua}),s=new ge,o=new Ns(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new oe(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new oe(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new oe(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new oe(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new oe(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new oe(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new oe(t,s);f.position.set(-2.193,-0.369,-5.547),f.rotation.set(0,0.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let m=new oe(t,Er(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let p=new oe(t,Er(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(0.1,2.425,2.751),this.add(p);let x=new oe(t,Er(17));x.position.set(14.904,12.198,-1.832),x.scale.set(0.15,4.265,6.331),this.add(x);let M=new oe(t,Er(43));M.position.set(-0.462,8.89,14.52),M.scale.set(4.38,5.441,0.088),this.add(M);let E=new oe(t,Er(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let _=new oe(t,Er(100));_.position.set(0,20,0),_.scale.set(1,0.1,1),this.add(_)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function Er(t){let i=new bn;return i.color.setScalar(t),i}var Bf="./cone-nkg3wyn5.glb";var kf="./tyre-ew7dp6ps.glb";var zf="./barrier-red-sagyc5bd.glb";var Gf="./barrier-white-z7a6s81z.glb";var Wf="./fence-d380zts6.glb";var Vf="./light-post-124gww23.glb";var Hx=(t)=>new URL(t,import.meta.url).href,tl=["classic","twin","diagonal","retro","split","chevron"],ep={helmet:"#ffd12e",helmetStripe:"#16161d",suit:"#e10600",gloves:"#f2f0ea",pattern:"stripe"},Xf={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},Bx=new Set;function Vn(t,i,s,o){let l=[],c=[],h=[];t.forEach((m)=>{let p=(m.y0+m.y1)/2,x=Math.max(0.01,(m.y1-m.y0)/2);for(let M=0;M<14;M++){let E=M/14*Math.PI*2,_=Math.cos(E),y=Math.sin(E),C=Math.sign(_)*Math.pow(Math.abs(_),0.72)*m.w,b=p+Math.sign(y)*Math.pow(Math.abs(y),0.8)*x;l.push(m.x,b,C),c.push(m.x*0.45,M/14*2)}});for(let m=0;m<t.length-1;m++)for(let p=0;p<14;p++){let x=(p+1)%14,M=m*14+p,E=m*14+x,_=(m+1)*14+p,y=(m+1)*14+x;h.push(M,_,E,E,_,y)}let u=(m,p)=>{let x=l.length/3;l.push(m.x,(m.y0+m.y1)/2,0),c.push(m.x*0.45,0.5);let M=t.indexOf(m)*14;for(let E=0;E<14;E++){let _=(E+1)%14;if(p)h.push(x,M+_,M+E);else h.push(x,M+E,M+_)}};u(t[0],!0),u(t[t.length-1],!1);let d=new qt;d.setAttribute("position",new Ft(l,3)),d.setAttribute("uv",new Ft(c,2)),d.setIndex(h),d.computeVertexNormals();let f=new oe(d,i);return f.castShadow=!o,s.add(f),f}var Yf=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],xi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},tp={"2026":{...xi},"2022":{...xi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...xi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...xi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...xi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...xi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...xi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...xi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...xi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},Xn=new ke(1,1,1),Co=new ln(0.5,0.5,1,10),Hs=new hs(1,20,14),ch=new mn(1,1),qf=new Map,Ti=new Map,Zf=new Map;function En(t,i){let s=qf.get(t);if(!s)s=i(),qf.set(t,s);return s}function ol(t,i,s,o){let a=Zf.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Bi(l),a.anisotropy=8,a.generateMipmaps=!0,a.minFilter=cs,a.magFilter=Oi,a.colorSpace=Hn,Zf.set(t,a)}return a}function kx(t){return ol(`tyre-${t}`,1024,256,(i)=>{i.scale(2,2),i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function zx(t,i,s){return ol(`roundel-${t}-${i}-${s}`,512,512,(o)=>{o.scale(2,2),o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}function nl(){let t=ol("brick-seams",512,512,(i)=>{i.scale(2,2),i.fillStyle="#f5f5f5",i.fillRect(0,0,256,256);let s=64,o=128;for(let a=0;a<4;a++){let l=a%2?-o/2:0;for(let c=-1;c<3;c++){let h=l+c*o,u=a*s,d=i.createLinearGradient(0,u,0,u+s);d.addColorStop(0,"rgba(255,255,255,0.20)"),d.addColorStop(0.18,"rgba(255,255,255,0)"),d.addColorStop(0.86,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.13)"),i.fillStyle=d,i.fillRect(h,u,o,s),i.strokeStyle="rgba(0,0,0,0.20)",i.lineWidth=3,i.strokeRect(h+1.5,u+1.5,o-3,s-3),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=1.5,i.beginPath(),i.moveTo(h+3,u+4),i.lineTo(h+o-3,u+4),i.stroke()}}});return t.wrapS=t.wrapT=Ps,t}var Kf=["stripe","split","band","plain"];function Gx(t,i){let s=[...t].reduce((a,l)=>a+l.charCodeAt(0)*7,0),o=["#ffd12e","#f2f0ea","#3671c6","#e10600","#2fbf71","#f47600","#16161d","#9b5de5"];return{helmet:o[s%o.length],helmetStripe:o[(s+3)%o.length],suit:i,gloves:o[(s+5)%o.length],pattern:Kf[s%Kf.length]}}function il(t,i,s,o=!1,a="",l="2026",c="classic",h=ep){let u=tp[l]??xi,d=new Lt,f=new Lt;d.add(f);let m=(O,A=0.3)=>{let S=`p-${O}-${A}-${o}`,D=Ti.get(S);if(!D)D=new Wn({color:new Ce(O),map:nl(),bumpMap:nl(),bumpScale:0.6,roughness:Math.max(0.38,A),metalness:0,clearcoat:o?0:0.35,clearcoatRoughness:0.35,envMapIntensity:o?0.3:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ti.set(S,D);return D},p=(O,A=0.6)=>{let S=`f-${O}-${A}-${o}`,D=Ti.get(S);if(!D)D=new ge({color:new Ce(O),map:nl(),bumpMap:nl(),bumpScale:0.6,roughness:Math.min(0.92,A+0.18),metalness:0,envMapIntensity:o?0.3:0.45,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ti.set(S,D);return D},x=m(t),M=m(i,0.36),E=m(s,0.4),_=m(`#${new Ce(t).multiplyScalar(0.52).getHexString()}`,0.42),y=p("#141419",0.55),C=m("#1b1b22",0.34),b=p("#2c2c34",0.42),w=p("#c8ccd4",0.22),Y=p("#0a0d14",0.14),P=(O,A,S,D,Q,V,ee,_e=f,pe=!0)=>{let we=new oe(Xn,ee);return we.scale.set(O,A,S),we.position.set(D,Q,V),we.castShadow=pe&&!o,_e.add(we),we},H=(O,A,S,D,Q,V=1,ee=1,_e=1)=>{let pe=new oe(Hs,Q);return pe.scale.set(O*V,O*ee,O*_e),pe.position.set(A,S,D),pe.castShadow=!o,f.add(pe),pe},q=(O,A,S,D,Q=f)=>{let V=new B(...O),ee=new B(...A),_e=ee.clone().sub(V),pe=_e.length(),we=new oe(Co,D);return we.scale.set(S*2,pe,S*2),we.position.copy(V).add(ee).multiplyScalar(0.5),we.quaternion.setFromUnitVectors(new B(0,1,0),_e.normalize()),we.castShadow=!o,Q.add(we),we},I=(O,A,S=0.1,D=0.028)=>{let Q=A[0]-O[0],V=A[2]-O[2],ee=Math.hypot(Q,V),_e=P(ee,D,S,(O[0]+A[0])/2,(O[1]+A[1])/2,(O[2]+A[2])/2,y);return _e.rotation.y=-Math.atan2(V,Q),_e.rotation.z=Math.atan2(A[1]-O[1],ee),_e},F=(O,A,S,D,Q)=>{let V=En(O,()=>{let _e=new Ka;return A.forEach(([pe,we],ot)=>ot===0?_e.moveTo(pe,we):_e.lineTo(pe,we)),_e.closePath(),new Ja(_e,{depth:S,bevelEnabled:!1})}),ee=new oe(V,D);return ee.position.z=Q,ee.castShadow=!o,f.add(ee),ee},X=(O,A,S,D,Q,V=0,ee=0)=>{if(!a)return;let _e=`rm-${a}-${i}-${t}-${o}`,pe=Ti.get(_e);if(!pe)pe=new ge({map:zx(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ti.set(_e,pe);let we=new oe(ch,pe);we.scale.set(D,D,1),we.position.set(O,A,S),we.rotation.set(V,Q,ee),we.renderOrder=2,f.add(we)};if(u.floor!=="none"){let O=u.halfW-0.14,A=F(`floor-${l}`,[[u.frontX+0.35,-0.5],[u.frontX+0.35,0.5],[0.9,O-0.04],[u.rearX-0.1,O],[u.tailX+0.05,O-0.2],[u.tailX+0.05,-(O-0.2)],[u.rearX-0.1,-O],[0.9,-(O-0.04)]],0.045,y,0);if(A.rotation.x=Math.PI/2,A.position.y=0.115,u.floor==="diffuser"||u.floor==="ground"){let S=P(0.58,0.035,0.98,u.tailX+0.3,0.38,0,y);S.rotation.z=0.34;let D=u.floor==="ground"?5:4;for(let Q=0;Q<D;Q++){let V=(Q/(D-1)-0.5)*1.05,ee=P(0.52,0.2,0.022,u.tailX+0.28,0.24,V*0.88,y,f,!1);ee.rotation.z=0.34}for(let Q of[-1,1]){let V=P(0.54,0.24,0.03,u.tailX+0.28,0.26,Q*0.5,y);V.rotation.z=0.34}}if(u.floor==="ground")for(let S of[-1,1]){let D=P(1.9,0.025,0.17,-0.55,0.16,S*(u.halfW-0.1),C);D.rotation.x=S*0.22;for(let V=0;V<3;V++){let ee=P(0.5,0.13,0.02,0.15-V*0.55,0.13,S*(u.halfW-0.16),y,f,!1);ee.rotation.y=S*0.1}let Q=P(1.9,0.05,0.02,-0.55,0.21,S*(u.halfW-0.02),M,f,!1);Q.rotation.x=S*0.22}}let z=u.helmetX;if(u.style==="classic50"){Vn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],x,f,o),Vn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],x,f,o);let O=H(0.24,2.26,0.48,0,y,0.28,0.82,0.95);O.castShadow=!1;let A=new oe(En("grille-ring",()=>new ai(0.23,0.022,8,28)),w);A.position.set(2.28,0.48,0),A.rotation.y=Math.PI/2,A.scale.set(1,0.84,1),f.add(A),P(0.03,0.34,0.035,2.3,0.48,0,w,f,!1);let S=P(2.1,0.02,0.16,1.05,0.785,0,M,f,!1);S.rotation.z=-0.05;for(let D of[-1,1]){for(let Q=0;Q<5;Q++)P(0.16,0.018,0.02,1.55-Q*0.24,0.62,D*0.305,_,f,!1);X(-1.25,0.58,D*0.285,0.42,D>0?0:Math.PI)}H(0.05,-1.35,0.76,0,w,1,0.5,1),Vn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],M,f,o)}else if(u.style==="cigar60"){Vn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],x,f,o),Vn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],x,f,o);let O=P(1.9,0.02,0.13,1.15,0.71,0,M,f,!1);O.rotation.z=-0.09,H(0.13,2.17,0.45,0,y,0.3,0.62,1.15),P(0.62,0.3,0.42,-0.92,0.66,0,b);for(let A of[-1,1]){let S=P(0.58,0.1,0.13,-0.92,0.82,A*0.16,w);S.rotation.x=A*0.35;for(let D=0;D<4;D++)q([-1.12+D*0.14,0.8,A*0.07],[-1.16+D*0.14,0.95,A*0.1],0.032,w);X(0.55,0.52,A*0.285,0.4,A>0?0:Math.PI)}}else{let O=u.style==="ground22"||u.style==="active26",A=u.style==="raised90"||u.style==="groove00";if(u.style==="wedge70"||u.style==="turbo80"){Vn([{x:u.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],x,f,o);let D=P(1.7,0.02,0.3,1.62,0.535,0,M,f,!1);D.rotation.z=-0.24,X(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(u.style==="hybrid14"){Vn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],x,f,o);let D=P(1.85,0.022,0.12,1.62,0.635,0,M,f,!1);D.rotation.z=-0.2,X(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let D=A?0.42:0.27;Vn([{x:u.noseTip,w:0.085,y0:D-0.07,y1:D+0.07},{x:2.3,w:0.11,y0:D-0.02,y1:D+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],x,f,o);let Q=P(1.95,0.024,0.13,1.72,A?0.605:0.585,0,M,f,!1);Q.rotation.z=A?-0.16:-0.2;let V=P(1.95,0.02,0.035,1.72,A?0.59:0.57,0.085,_,f,!1);if(V.rotation.z=Q.rotation.z,X(2,A?0.575:0.535,0,0.27,0,-Math.PI/2+Q.rotation.z,-Math.PI/2),O){for(let _e of[-1,1]){let pe=P(0.42,0.16,0.02,1.05,0.3,_e*0.3,y,f,!1);pe.rotation.y=_e*0.4;let we=P(0.3,0.12,0.02,0.72,0.28,_e*0.38,y,f,!1);we.rotation.y=_e*-0.3}q([2.05,0.56,0],[2.05,0.72,0],0.012,b),q([2.05,0.72,0],[2.22,0.72,0],0.01,b);let ee=P(0.16,0.07,0.02,1.35,0.72,0,C,f,!1);ee.rotation.z=0.1}}if(Vn([{x:0.95,w:u.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:u.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:u.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:u.bodyHalf-0.03,y0:0.3,y1:0.86}],x,f,o),u.sidepod!=="none"){let D=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,Q=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26;for(let V of[-1,1]){let ee=Vn([{x:0.72,w:Q-0.06,y0:0.3,y1:0.66},{x:0.25,w:Q,y0:0.24,y1:0.72},{x:-0.45,w:Q-0.01,y0:0.24,y1:0.74},{x:-1.25,w:Q-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],x,f,o);ee.position.z=V*D;let _e=P(2.3,0.2,0.02,-0.5,0.36,V*(D+Q-0.015),_,f,!1);_e.rotation.z=0.02;let pe=P(1.85,0.075,0.02,-0.38,0.58,V*(D+Q-0.005),M,f,!1);pe.rotation.z=-0.035;let we=u.sidepod==="sculpted"?0.36:0.3,ot=P(0.1,we,Q*1.25,0.74,0.5,V*D,y);if(ot.rotation.z=-0.08,P(0.05,0.035,Q*1.32,0.76,0.5+we/2,V*D,M,f,!1),P(0.16,0.02,0.03,0.72,0.5,V*D,C,f,!1),u.sidepod==="rad")for(let Ne=0;Ne<4;Ne++)P(0.02,0.02,Q*1.2,0.8,0.4+Ne*0.07,V*D,w,f,!1);let Ae=O||u.style==="hybrid14"?5:3;for(let Ne=0;Ne<Ae;Ne++){let Je=P(0.3,0.016,Q*1.05,-0.42-Ne*0.19,0.735,V*D,y,f,!1);Je.rotation.z=0.18}if(u.chimneys){let Ne=P(0.3,0.22,0.05,-0.85,0.8,V*(D+0.12),C,f,!1);Ne.rotation.z=0.25;let Je=P(0.34,0.025,0.3,-1.35,0.72,V*(D+0.1),E,f,!1);Je.rotation.z=0.2}if(X(-0.15,0.5,V*(D+Q+0.02),0.34,V>0?0:Math.PI),u.barge){let Ne=P(0.55,0.3,0.025,0.95,0.42,V*0.7,y);Ne.rotation.y=V*0.35;let Je=P(0.4,0.22,0.02,0.78,0.38,V*0.6,C,f,!1);Je.rotation.y=V*0.5}if(O)P(0.4,0.02,0.22,0.55,0.74,V*(D+0.18),C,f,!1).rotation.set(V*0.15,V*-0.25,0.12)}}if(Vn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:u.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],x,f,o),u.fin)F(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[u.tailX+0.4,0.98],[u.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,M,-0.0175);if(u.gills)for(let D of[-1,1])for(let Q=0;Q<4;Q++){let V=P(0.26,0.018,0.02,-1.05-Q*0.24,0.8-Q*0.03,D*(0.27-Q*0.028),y,f,!1);V.rotation.z=0.3}if(u.airbox==="tall")Vn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],M,f,o),H(0.15,-0.28,1.16,0,y,0.35,1.05,0.95);else if(u.airbox==="small")Vn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],C,f,o),H(0.11,-0.38,0.94,0,y,0.35,0.8,1.1);else if(u.airbox==="modern"){Vn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],C,f,o),H(0.16,-0.3,1,0,y,0.32,0.78,1.05);let D=new oe(En("airbox-lip",()=>new ai(0.155,0.018,8,26)),M);D.position.set(-0.31,1,0),D.rotation.y=Math.PI/2,D.scale.set(1,0.8,1),f.add(D),P(0.2,0.05,0.3,-0.55,1.19,0,M,f,!1);for(let Q of[-1,1])P(0.16,0.07,0.07,-0.48,1.08,Q*0.24,M,f,!1),q([-0.7,1.1,Q*0.1],[-0.78,1.3,Q*0.12],0.008,y)}}let fe=P(0.82,0.06,0.44,z+0.08,u.openFace?Math.min(0.8,u.helmetY-0.14):u.helmetY-0.14,0,y);fe.rotation.z=0.03,P(0.34,0.24,0.44,z-0.4,u.helmetY-0.12,0,C);for(let O of[-1,1]){let A=P(0.66,0.085,0.09,z+0.06,u.helmetY-0.155,O*0.275,C,f,!1);A.rotation.z=0.04,A.rotation.x=O*-0.18}if(u.windscreen){let O=P(0.03,0.2,0.42,z+0.52,u.helmetY-0.02,0,Y,f,!1);O.rotation.z=-0.5}if(u.rollbar)q([z-0.42,u.helmetY-0.18,-0.2],[z-0.5,u.helmetY+0.22,0],0.028,w),q([z-0.42,u.helmetY-0.18,0.2],[z-0.5,u.helmetY+0.22,0],0.028,w);let R=new Lt;f.add(R);let de=u.openFace?p("#e8e2d4",0.8):m(h.suit,0.62),j=m(h.helmet,0.22),xe=m(h.helmetStripe,0.3),ce=p(h.gloves,0.75),Ve=(O,A,S,D,Q,V=1,ee=1,_e=1)=>{let pe=new oe(Hs,Q);return pe.scale.set(O*V,O*ee,O*_e),pe.position.set(A,S,D),pe.castShadow=!o,R.add(pe),pe};{let O=new oe(En("brick-torso",()=>new ln(0.19,0.26,0.42,4)),de);O.position.set(z-0.08,u.helmetY-0.32,0),O.rotation.y=Math.PI/4,O.scale.set(1.15,1,1.35),O.castShadow=!o,R.add(O)}let We=[];for(let O of[-1,1]){let A=new oe(Xn,de);A.scale.set(0.2,0.16,0.16),A.position.set(z-0.02,u.helmetY-0.2,O*0.25),A.castShadow=!o,R.add(A);let S=[z+0.16,u.helmetY-0.3,O*0.27];q([z-0.02,u.helmetY-0.22,O*0.24],S,0.052,de,f);let D=new oe(Co,de);if(D.castShadow=!o,f.add(D),We.push({mesh:D,elbow:new B(...S),side:O}),h.pattern!=="plain"&&!u.openFace)q([z-0.02,u.helmetY-0.18,O*0.25],[S[0],S[1]+0.035,S[2]],0.02,xe,R)}if(!u.openFace){let O=P(0.3,0.16,0.34,z+0.08,u.helmetY-0.26,0,xe,R,!1);O.rotation.z=0.35;for(let A of[-1,1]){let S=P(0.34,0.05,0.07,z+0.02,u.helmetY-0.2,A*0.1,y,R,!1);S.rotation.z=0.5}}let st=Ve(0.19,z,u.helmetY,0,j,1.12,0.98,0.95);st.castShadow=!o;{let O=new oe(En("helmet-stud",()=>new ln(0.062,0.062,0.045,14)),xe);O.position.set(z-0.02,u.helmetY+0.19,0),O.castShadow=!o,R.add(O)}if(h.pattern==="stripe"||h.pattern==="band"){let O=new oe(En("helmet-band",()=>new ai(0.185,h.pattern==="band"?0.07:0.042,8,22,Math.PI)),xe);O.position.set(z,u.helmetY,0),O.scale.set(1.12,0.95,1.7),R.add(O)}else if(h.pattern==="split"){let O=Ve(0.188,z,u.helmetY+0.004,0.055,xe,1.12,0.95,0.62);O.castShadow=!1}if(u.openFace){Ve(0.13,z+0.1,u.helmetY-0.04,0,p("#c89878",0.7),0.85,0.9,0.9);let O=P(0.1,0.07,0.26,z+0.15,u.helmetY+0.03,0,Y,R,!1);O.rotation.z=-0.1,P(0.3,0.035,0.34,z-0.02,u.helmetY+0.03,0,y,R,!1)}else{let O=P(0.16,0.09,0.27,z+0.15,u.helmetY+0.03,0,Y,R,!1);O.rotation.z=-0.18;let A=P(0.02,0.025,0.24,z+0.2,u.helmetY+0.085,0,p("#dfe8f2",0.25),R,!1);A.rotation.z=-0.18,P(0.14,0.07,0.2,z+0.14,u.helmetY-0.11,0,j,R,!1)}let mt=u.openFace?0.21:0.205,ve=new B(z+0.42,u.helmetY-0.1,0),Re=new Lt;Re.position.copy(ve),Re.rotation.z=-0.1,f.add(Re);let Ge=new oe(En(`steer-${mt}`,()=>new ai(mt,u.openFace?0.017:0.021,10,32)),u.openFace?p("#5a3a22",0.6):y);Ge.rotation.y=Math.PI/2,Ge.scale.set(1,0.84,1),Ge.castShadow=!o,Re.add(Ge);let tt=[],He=null;if(!u.openFace){P(0.035,0.045,mt*1.72,0,-0.01,0,C,Re,!1),P(0.035,mt*0.95,0.05,0,-mt*0.42,0,C,Re,!1),P(0.05,0.125,0.2,0.005,0.01,0,C,Re,!1);let O=document.createElement("canvas");O.width=384,O.height=240;let A=O.getContext("2d"),S=new Bi(O);S.colorSpace=Hn,S.anisotropy=8,S.generateMipmaps=!0,S.minFilter=cs,S.magFilter=Oi,He={canvas:O,ctx:A,tex:S,key:""};let D=new oe(ch,new bn({map:S,toneMapped:!1}));D.scale.set(0.2,0.125,1),D.position.set(-0.022,0.012,0),D.rotation.y=-Math.PI/2,Re.add(D);for(let V=0;V<10;V++){let ee=V<5?"#2fbf71":V<8?"#ffd12e":"#e10600",_e=new ge({color:"#1c1c22",emissive:new Ce(ee),emissiveIntensity:0.06,roughness:0.4}),pe=new oe(Hs,_e);pe.scale.setScalar(0.0095),pe.position.set(-0.038,0.082,(V-4.5)*0.0195),Re.add(pe),tt.push(_e)}["#e10600","#ffd12e","#2fbf71","#3671c6","#f47600","#e8e4da"].forEach((V,ee)=>{let _e=ee%2===0?-1:1,pe=new oe(Hs,p(V,0.45));pe.scale.set(0.01,0.01,0.013),pe.position.set(-0.024,0.045-Math.floor(ee/2)*0.042,_e*0.128),Re.add(pe)});for(let V of[-1,1]){let ee=new oe(Co,b);ee.scale.set(0.034,0.02,0.034),ee.rotation.z=Math.PI/2,ee.position.set(-0.02,-0.062,V*0.075),Re.add(ee)}}else P(0.03,0.035,mt*1.8,0,0,0,p("#5a3a22",0.6),Re,!1),P(0.03,mt*1.5,0.035,0,0,0,p("#5a3a22",0.6),Re,!1);q([z+0.52,u.helmetY-0.14,0],[z+0.74,u.helmetY-0.26,0],0.028,b);for(let O of[-1,1]){let A=new oe(Hs,u.openFace?p("#7a5a3a",0.75):ce);A.scale.set(0.044,0.062,0.054),A.rotation.x=O*0.35,A.position.set(-0.015,0.035,O*mt*0.94),A.castShadow=!o,Re.add(A);let S=new oe(Hs,de);S.scale.set(0.03,0.038,0.033),S.position.set(-0.07,0.022,O*mt*0.9),Re.add(S)}if(u.halo){let O=[new B(-0.52,0.84,-0.32),new B(-0.28,0.99,-0.46),new B(0.22,1.03,-0.48),new B(0.62,0.97,-0.32),new B(0.78,0.9,0),new B(0.62,0.97,0.32),new B(0.22,1.03,0.48),new B(-0.28,0.99,0.46),new B(-0.52,0.84,0.32)],A=new oe(En("halo",()=>new ja(new qa(O),42,0.021,10)),x);A.castShadow=!o,f.add(A);let S=P(0.38,0.15,0.035,0.86,0.78,0,x);S.rotation.z=-0.62}for(let O of[-1,1]){let A=u.openFace?0.42:0.52;if(q([z+0.62,u.helmetY-0.14,O*(u.bodyHalf-0.02)],[z+0.7,u.helmetY-0.04,O*A],0.014,y),u.mirrors==="round"){let S=H(0.055,z+0.7,u.helmetY-0.02,O*(A+0.02),w,0.45,1,1);S.castShadow=!1}else P(0.05,0.085,0.16,z+0.72,u.helmetY-0.01,O*(A+0.02),x,f,!1),P(0.016,0.07,0.14,z+0.69,u.helmetY-0.01,O*(A+0.02),p("#a9c4d8",0.08),f,!1)}let ut=new Lt;f.add(ut);let rt=null;if(u.fw!=="none"){let O=u.noseTip-0.18,A=u.fwW/2,S=u.fw==="small"||u.fw==="simple"?2:u.fw==="standard"?3:4;for(let D=0;D<S;D++){let Q=u.fwW-D*0.14,V=P(0.5-D*0.07,0.03,Q,O-D*0.1,0.09+D*0.075,0,D===0?C:D===S-1?M:E,ut);V.rotation.z=-0.04+D*0.17}for(let D of[-1,1]){let Q=P(0.46,0.025,0.3,O,0.13,D*(A-0.12),C,ut,!1);if(Q.rotation.x=D*-0.38,D===1)rt=Q;ut.add(F(`fw-ep-${l}`,[[O-0.34,0.05],[O+0.3,0.05],[O+0.3,0.28],[O-0.05,0.37],[O-0.34,0.29]],0.03,E,D*A-0.015));for(let V=0;V<3;V++){let ee=P(0.3,0.016,0.02,O-0.02,0.16+V*0.07,D*(A+0.012),y,ut,!1);ee.rotation.z=0.22}if(S>=3)P(0.26,0.022,0.32,O-0.12,0.36,D*(A-0.18),C,ut,!1).rotation.set(D*0.12,D*-0.2,0.3),P(0.2,0.02,0.16,O+0.05,0.3,D*(A-0.05),M,ut,!1).rotation.set(D*0.3,0,0.15);q([O,0.13,D*0.1],[u.noseTip-0.05,0.28,D*0.05],0.022,y)}}let nt;if(u.rw==="none"||u.rw==="lip"){if(u.rw==="lip"){let O=P(0.22,0.025,u.rwW,u.tailX+0.08,u.rwY,0,x);O.rotation.z=0.3}nt=new oe(Xn,y),nt.scale.set(0.001,0.001,0.001),nt.visible=!1,f.add(nt)}else{let O=u.tailX+0.16;if(u.beam)for(let D=0;D<2;D++){let Q=P(0.28-D*0.05,0.032,u.rwW*0.92,O+0.02-D*0.07,0.56+D*0.11,0,C);Q.rotation.z=0.3+D*0.12}let A=P(0.42,0.04,u.rwW,O,u.rwY-0.08,0,E);A.rotation.z=0.34,nt=new oe(En(`drs-${u.rwW}`,()=>new ke(0.36,0.035,u.rwW)),E),nt.position.set(O-0.16,u.rwY+0.04,0),nt.rotation.z=0.42,nt.castShadow=!o,f.add(nt);let S=new oe(Xn,M);if(S.scale.set(0.02,0.055,u.rwW),S.position.set(-0.18,0.03,0),nt.add(S),!u.drs){let D=new oe(Xn,y);D.scale.set(0.001,0.001,0.001),D.visible=!1,f.add(D),nt=D}if(q([O+0.24,0.66,0],[O,u.rwY-0.08,0],0.045,y),u.drs)P(0.2,0.12,0.14,O-0.06,u.rwY-0.02,0,y,f,!1);for(let D of[-1,1]){F(`rw-ep-${l}`,[[O+0.3,u.rwY-0.46],[O-0.32,u.rwY-0.38],[O-0.32,u.rwY+0.16],[O+0.08,u.rwY+0.14],[O+0.3,u.rwY-0.12]],0.03,x,D*(u.rwW/2+0.005)-0.015);for(let V=0;V<3;V++){let ee=P(0.38,0.018,0.02,O-0.1,u.rwY-0.28+V*0.09,D*(u.rwW/2+0.028),y,f,!1);ee.rotation.z=0.25}let Q=P(0.5,0.06,0.015,O-0.02,u.rwY+0.08,D*(u.rwW/2+0.025),M,f,!1);if(Q.rotation.z=0.06,X(O-0.02,u.rwY-0.08,D*(u.rwW/2+0.034),0.28,D>0?0:Math.PI),u.rw==="high")q([u.rearX-0.55,0.55,D*0.18],[O-0.05,u.rwY-0.1,D*0.3],0.03,b)}}if(u.exhaust==="side")for(let O of[-1,1])q([1.5,0.5,O*0.3],[-0.6,0.44,O*0.36],0.045,w),q([-0.6,0.44,O*0.36],[-1.7,0.5,O*0.24],0.05,w);else if(u.exhaust==="trumpet")for(let O of[-1,1])q([-0.7,0.6,O*0.24],[-1.8,0.52,O*0.2],0.04,w);else{let O=new oe(En("exhaust",()=>new ln(0.055,0.068,0.24,12)),b);if(O.rotation.z=Math.PI/2,O.position.set(u.tailX+0.24,0.62,0),f.add(O),u.exhaust==="modern"||u.exhaust==="turbo")for(let A of[-1,1]){let S=new oe(En("wastegate",()=>new ln(0.026,0.03,0.18,8)),w);S.rotation.z=Math.PI/2,S.position.set(u.tailX+0.26,0.56,A*0.11),f.add(S)}if(u.exhaust==="rear"){let A=O.clone();A.position.z=0.14,O.position.z=-0.14,f.add(A)}}let Se=new ge({color:"#550000",emissive:new Ce("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(u.floor!=="none")P(0.06,0.24,0.13,u.tailX+0.02,0.52,0,Se,f,!1);else H(0.045,u.tailX+0.06,0.55,0,Se,0.6,1,1);let De=`tyre-mat-${u.tyre}-${o}`,G=Ti.get(De);if(!G)G=new ge({map:kx(u.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ti.set(De,G);let it=p("#8f96a3",0.3),Fe=[],lt=[],Ie=[],xt=[],ze=[[u.frontX,-1,!0],[u.frontX,1,!0],[u.rearX,-1,!1],[u.rearX,1,!1]];for(let[O,A,S]of ze){let D=S?u.tyreRF:u.tyreRR,Q=S?u.tyreWF:u.tyreWR,V=Q/2,ee=new Lt;ee.position.set(O,D,A*(u.halfW-V));let _e=new Lt;ee.add(_e);let pe=En(`tyre-${D}-${Q}`,()=>{let ht=[new Pe(D*0.52,-V),new Pe(D*0.86,-V),new Pe(D*0.985,-V*0.82),new Pe(D,-V*0.45),new Pe(D,V*0.45),new Pe(D*0.985,V*0.82),new Pe(D*0.86,V),new Pe(D*0.52,V)];return new Eo(ht,40)}),we=new oe(pe,G);we.rotation.x=Math.PI/2,we.castShadow=!o,_e.add(we);let ot=A*(V+0.004);if(u.rim==="spoke"){let ht=new oe(En(`rimring-${D}`,()=>new ai(D*0.54,0.028,8,28)),w);ht.position.z=ot,_e.add(ht);for(let wt=0;wt<12;wt++){let K=new oe(Xn,w);K.scale.set(0.012,D*1.04,0.012),K.position.z=ot,K.rotation.z=wt/12*Math.PI*2,_e.add(K)}let yt=new oe(Hs,w);yt.scale.set(0.07,0.07,0.05),yt.position.z=ot,_e.add(yt)}else{let ht=new oe(En(`rim-${D}-${Q}`,()=>new ln(D*0.54,D*0.54,Q*0.92,28)),u.rim==="cover"?C:it);if(ht.rotation.x=Math.PI/2,_e.add(ht),u.rim==="cover"){let wt=new oe(En(`coverring-${D}`,()=>new ai(D*0.4,0.02,8,32)),M);wt.position.z=ot,_e.add(wt);let K=new oe(Xn,M);K.scale.set(0.07,D*0.95,0.02),K.position.z=ot,_e.add(K)}else for(let wt=0;wt<5;wt++){let K=new oe(Xn,u.rim==="steel"?it:C);K.scale.set(0.07,D*1.02,0.035),K.position.z=ot,K.rotation.z=wt/5*Math.PI*2,_e.add(K)}let yt=new oe(En("hubnut",()=>new ln(0.062,0.062,0.06,6)),M);yt.rotation.x=Math.PI/2,yt.position.z=A*(V+0.02),_e.add(yt)}if(u.tyre!=="tread"){let ht=new ge({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),yt=new oe(En(`ring-${D}`,()=>new ai(D*0.8,0.018,8,40)),ht);yt.position.z=A*(V+0.002),_e.add(yt),xt.push(ht)}let Ae=new ge({color:"#1a0500",emissive:new Ce("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ne=new oe(En("brakedisc",()=>new ln(0.13,0.13,0.05,16)),Ae);if(Ne.rotation.x=Math.PI/2,Ne.position.z=A*(V-0.05),ee.add(Ne),Ie.push(Ae),u.fw!=="none"){let ht=P(S?0.36:0.28,S?0.36:0.3,0.14,O+0.05,D+0.02,A*(u.halfW-Q-0.06),y);ht.rotation.z=-0.06,P(0.2,0.2,0.03,O+0.22,D+0.04,A*(u.halfW-Q-0.06),C,f,!1)}if(f.add(ee),lt.push(_e),S)Fe.push(ee);let Je=D,ct=A*(u.halfW-Q+0.04),Xe=A*(u.bodyHalf-0.06);if(u.openFace)q([O+0.3,Je+0.12,Xe],[O,Je+0.14,ct],0.024,b),q([O-0.3,Je+0.12,Xe],[O,Je+0.14,ct],0.024,b),q([O+0.32,Je-0.14,Xe],[O,Je-0.12,ct],0.024,b),q([O-0.32,Je-0.14,Xe],[O,Je-0.12,ct],0.024,b);else I([O+0.34,Je+0.15,Xe],[O+0.04,Je+0.17,ct]),I([O-0.34,Je+0.15,Xe],[O-0.04,Je+0.17,ct]),I([O+0.36,Je-0.15,Xe],[O+0.04,Je-0.13,ct],0.11,0.032),I([O-0.36,Je-0.15,Xe],[O-0.04,Je-0.13,ct],0.11,0.032),q([O+(S?0.18:-0.2),Je+0.42,A*0.24],[O,Je+0.18,ct],0.02,b),q([O-0.3,Je+0.02,Xe],[O-0.06,Je,ct],0.018,b)}if(c!=="classic"){let O=u.style==="classic50"||u.style==="cigar60",A=u.style==="wedge70"||u.style==="turbo80",S=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,D=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26,Q=O?0.3:S+D-0.005,V=u.style==="cigar60"?1.15:O?1.7:2.25,ee=u.style==="cigar60"?-0.32:O?0.05:-0.48,_e=O?0.36:0.3,pe=O?0.72:0.7,we=u.style==="hybrid14"?1.5:O?1.1:A?1.62:1.68,ot=u.style==="classic50"?0.78:u.style==="cigar60"?0.71:A?0.535:u.style==="hybrid14"?0.64:0.6,Ae=O?-0.06:A?-0.24:-0.2,Ne=O?1.7:A?1.6:1.55,Je=u.style!=="cigar60",ct=O?-1.35:-1.38,Xe=O?0.72:0.905,ht=O?0.18:0.14,yt=O?0.95:1.3,wt=(Ke,Qe,Tt,Et,nn,sn,un,kn=0,Gi=0,Bs=0)=>{let ms=P(Ke,Qe,Tt,Et,nn,sn,un,f,!1);return ms.rotation.set(kn,Gi,Bs),ms},K=(Ke,Qe,Tt,Et,nn,sn=0,un=0)=>wt(Ke,0.024,Qe,we+Tt,ot+Tt*Ae+sn,Et,nn,0,un,Ae),Le=(Ke,Qe,Tt,Et,nn,sn=0,un=0)=>{if(Je)wt(Ke,0.024,Qe,ct+Tt,Xe+Tt*ht+sn,Et,nn,0,un,ht)},Me=(Ke,Qe,Tt,Et,nn)=>{for(let sn of[-1,1])wt(Ke,Qe,0.028,Tt,Et,sn*Q,nn)},Ee=(Ke,Qe,Tt,Et=0)=>{for(let nn of[-1,1])F(`pat-${Ke}`,Qe,0.028+Et,Tt,nn*Q-0.014-Et/2)},Ze=ee-V/2,Ye=ee+V/2;if(c==="twin"){let Ke=O?0.115:0.07,Qe=O?0.095:0.075;K(Ne,O?0.09:0.07,0,0,x,0.014),Le(yt,O?0.09:0.07,0,0,x,0.014);for(let Tt of[-1,1])K(Ne*0.86,Qe,-0.06,Tt*Ke,M),Le(yt,Qe,0,Tt*Ke,M);Me(V,0.055,ee,O?0.64:0.66,M),Me(V,0.04,ee,O?0.55:0.575,E)}else if(c==="diagonal"){let Ke=O?Ze:-1.325,Qe=O?Ye:0.625;Ee(`diag-main-${l}`,[[Ke,pe],[Ke+0.45,pe],[Qe-0.35,_e],[Qe-0.8,_e]],M),Ee(`diag-wing-${l}`,[[Qe-0.55,pe],[Qe-0.36,pe],[Qe,_e+0.1],[Qe-0.19,_e+0.1]],E);let Tt=O?0.42:A?0.44:0.16;K(O||A?0.26:0.22,Tt,0.34,0,M,0.02,0.52),K(0.2,Tt*1.08,-0.08,0,E,0.02,0.52),Le(0.24,O?0.34:0.36,0.05,0,M,0.02,0.52)}else if(c==="retro"){let Ke=(_e+pe)/2;Me(V,0.11,ee,pe-0.055,M),Me(V,0.07,ee,Ke+0.015,E),Me(V,0.11,ee,_e+0.085,M);let Qe=O?[0.4,0.44,0.48]:A?[0.5,0.56,0.62]:[0.2,0.24,0.28];K(0.16,Qe[0],0.44,0,M,0.012),K(0.14,Qe[1],0.16,0,E,0.012),K(0.16,Qe[2],-0.14,0,M,0.012),Le(0.18,O?0.36:0.4,0.1,0,E,0.012),Le(0.14,O?0.32:0.36,-0.16,0,M,0.012)}else if(c==="split"){Me(V,O?0.32:0.3,ee,O?0.46:0.42,E),Me(V,0.055,ee,O?0.655:0.6,M);let Ke=O?0.24:A?0.3:0.11,Qe=O?0.12:A?0.15:0.057;K(Ne*0.88,Ke,-0.04,-Qe,M,0.002),K(Ne*0.88,Ke,-0.04,Qe,E,0.002);let Tt=O?0.2:0.2;Le(yt,Tt,0,-Tt/2,M,0.002),Le(yt,Tt,0,Tt/2,E,0.002)}else if(c==="chevron"){let Ke=(_e+pe)/2,Qe=O?Ze:-1.3,Tt=O?Ye:0.35;Ee(`chev-main-${l}`,[[Qe,pe],[Tt,Ke],[Qe,_e],[Qe,_e+0.14],[Qe+0.75,Ke],[Qe,pe-0.14]],M),Ee(`chev-wing-${l}`,[[Qe,pe-0.08],[Qe+0.95,Ke],[Qe,_e+0.08],[Qe,_e+0.16],[Qe+0.38,Ke],[Qe,pe-0.16]],E,0.004);let Et=O?0.66:A?0.6:0.46,nn=O?0.14:0.09,sn=O?0.15:A?0.14:0.075;for(let un of[-1,1])if(wt(Et,0.024,nn,we+0.12,ot+0.12*Ae+0.01,un*sn,M,un*0.3,un*0.52,Ae),wt(Et*0.8,0.024,nn*0.8,we-0.34,ot-0.34*Ae+0.01,un*sn*0.9,E,un*0.3,un*0.52,Ae),Je)wt(Et*0.85,0.024,nn,ct+0.05,Xe+0.05*ht+0.01,un*sn*0.95,M,un*0.34,un*0.52,ht)}}if(!o){let O=[],A=(V,ee,_e,pe,we,ot=0.24)=>{for(let Ae=V;Ae<=ee+0.001;Ae+=ot)O.push([Ae,_e,pe,we])};if(u.floor!=="none")for(let V of[-1,1])A(u.tailX+0.55,u.frontX+0.1,0.155,V*(u.halfW-0.24),s);if(u.sidepod!=="none"){let V=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5;for(let ee of[-1,1])A(-1.15,0.35,0.755,ee*V,t),A(-1.15,0.35,0.755,ee*(V+0.17),i)}if(u.fw!=="none"){let V=u.noseTip-0.18;for(let ee=-u.fwW/2+0.16;ee<=u.fwW/2-0.15;ee+=0.24)O.push([V,0.135,ee,s])}if(u.rw!=="none"&&u.rw!=="lip")for(let V=-u.rwW/2+0.13;V<=u.rwW/2-0.12;V+=0.24)O.push([u.tailX+0.02,u.rwY+0.1,V,i]);let S=u.style==="classic50"?0.8:u.style==="cigar60"?0.72:0.66;for(let V=0;V<5;V++){let ee=1.05+V*0.26;O.push([ee,S-V*0.055,0,i])}let D=new Ht(En("brick-stud",()=>new ln(0.052,0.052,0.038,12)),new ge({roughness:0.5,metalness:0}),O.length),Q=new Wt;O.forEach(([V,ee,_e,pe],we)=>{Q.position.set(V,ee,_e),Q.rotation.set(0,0,0),Q.scale.set(1,1,1),Q.updateMatrix(),D.setMatrixAt(we,Q.matrix),D.setColorAt(we,new Ce(pe))}),D.castShadow=!0,f.add(D)}if(!o){let O=ol("blob",128,64,(Q)=>{let V=Q.createRadialGradient(64,32,4,64,32,62);V.addColorStop(0,"rgba(0,0,0,0.5)"),V.addColorStop(0.72,"rgba(0,0,0,0.28)"),V.addColorStop(1,"rgba(0,0,0,0)"),Q.fillStyle=V,Q.save(),Q.translate(64,32),Q.scale(1,0.5),Q.translate(-64,-32),Q.fillRect(0,-32,128,128),Q.restore()}),A="blob-mat",S=Ti.get("blob-mat");if(!S)S=new bn({map:O,transparent:!0,depthWrite:!1}),Ti.set("blob-mat",S);let D=new oe(ch,S);D.scale.set(u.noseTip-u.tailX+0.5,u.halfW*2+0.45,1),D.rotation.x=-Math.PI/2,D.position.set((u.noseTip+u.tailX)/2,0.012,0),D.renderOrder=1,f.add(D)}return{group:d,proc:f,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:Fe,extraFront:Fe,extraSpin:lt,allWheels:[],steering:Re,forearms:We,wheelR:mt,wheelCentre:ve,driverBody:R,shiftLights:tt,dash:He,frontWing:ut,fwFlap:rt,drsFlap:nt,brakeGlow:Ie,rainLight:Se,compoundRings:xt}}function an(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Bi(o);return l.wrapS=l.wrapT=Ps,l.repeat.set(i,i),l.anisotropy=8,l.generateMipmaps=!0,l.minFilter=cs,l.magFilter=Oi,l.colorSpace=Hn,l}function zi(t,i,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],f=0;for(let p=0;p<c;p++){let x=t[p],M=t[(p+1)%c],E=t[(p-1+c)%c],_=M[0]-E[0],y=M[1]-E[1],C=Math.hypot(_,y)||1;_/=C,y/=C;let b=-y,w=_,Y=x[0]+b*o,P=x[1]+w*o,H=s+(l?l[p]??0:0);h.set([Y+b*i,H,P+w*i],p*6),h.set([Y-b*i,H,P-w*i],p*6+3),u.set([f*a,1],p*4),u.set([f*a,0],p*4+2),f+=Math.hypot(M[0]-x[0],M[1]-x[1]);let q=(p+1)%c;d.push(p*2,q*2,p*2+1,p*2+1,q*2,q*2+1)}let m=new qt;return m.setAttribute("position",new Jt(h,3)),m.setAttribute("uv",new Jt(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function ps(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let c=l.getContext("2d");c.fillStyle=i,c.fillRect(0,0,l.width,l.height),c.strokeStyle=s,c.lineWidth=Math.max(4,l.height*0.045),c.strokeRect(c.lineWidth,c.lineWidth,l.width-c.lineWidth*2,l.height-c.lineWidth*2),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=l.height*0.54;c.font=`bold ${h}px sans-serif`;while(c.measureText(t).width>l.width*0.88&&h>12)h*=0.9,c.font=`bold ${h}px sans-serif`;c.fillText(t,l.width/2,l.height/2+h*0.04);let u=new Bi(l);return u.colorSpace=Hn,u.anisotropy=8,u.generateMipmaps=!0,u.minFilter=cs,u.magFilter=Oi,new oe(new mn(o,a),new ge({map:u,roughness:0.55}))}function Wx(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),c=[],h=0;for(let d=0;d<o;d++){let f=t[d],m=t[(d+1)%o],p=t[(d-1+o)%o],x=m[0]-p[0],M=m[1]-p[1],E=Math.hypot(x,M)||1;x/=E,M/=E;let _=-M,y=x,C=i[d]??0,b=s+Math.min(26,C*1.1);a.set([f[0]+_*s,C-0.04,f[1]+y*s],d*12),a.set([f[0]+_*b,-0.12,f[1]+y*b],d*12+3),a.set([f[0]-_*s,C-0.04,f[1]-y*s],d*12+6),a.set([f[0]-_*b,-0.12,f[1]-y*b],d*12+9);let w=h*0.045;l.set([w,1,w,0,w,1,w,0],d*8),h+=Math.hypot(m[0]-f[0],m[1]-f[1]);let Y=(d+1)%o;c.push(d*4,Y*4,d*4+1,d*4+1,Y*4,Y*4+1),c.push(d*4+2,d*4+3,Y*4+2,d*4+3,Y*4+3,Y*4+2)}let u=new qt;return u.setAttribute("position",new Jt(a,3)),u.setAttribute("uv",new Jt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function Vx(t,i,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,f=(p)=>{let x=(p%l+l)%l,M=t[x],E=t[(x+1)%l],_=t[(x-1+l)%l],y=E[0]-_[0],C=E[1]-_[1],b=Math.hypot(y,C)||1;return y/=b,C/=b,[M[0]-C*s,i[x]??0,M[1]+y*s]};for(let p=0;p<l;p++){let[x,M,E]=f(p);c.push(x,M-0.05,E,x,M+o,E),h.push(d*0.14,0,d*0.14,1);let _=t[p],y=t[(p+1)%l];d+=Math.hypot(y[0]-_[0],y[1]-_[1]);let C=(p+1)%l,b=p<l*0.055||p>l*0.945;if(a&&b)continue;u.push(p*2,C*2,p*2+1,p*2+1,C*2,C*2+1)}let m=new qt;return m.setAttribute("position",new Ft(c,3)),m.setAttribute("uv",new Ft(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var Xx=["#2fbf71","#ffd12e","#e10600"];function $f(t,i,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],f=new Ce;for(let p=0;p<c;p++){let x=t[p],M=t[(p+1)%c],E=t[(p-1+c)%c],_=M[0]-E[0],y=M[1]-E[1],C=Math.hypot(_,y)||1;_/=C,y/=C;let b=-y,w=_,Y=i[p]??0,P=x[0]+b*Y,H=x[1]+w*Y,q=(o[p]??0)+0.1,I=s[p]??0,F=l&&I===0?0:a;h.set([P+b*F,q,H+w*F],p*6),h.set([P-b*F,q,H-w*F],p*6+3),f.set(Xx[I]??"#2fbf71"),u.set([f.r,f.g,f.b],p*6),u.set([f.r,f.g,f.b],p*6+3);let X=(p+1)%c;d.push(p*2,X*2,p*2+1,p*2+1,X*2,X*2+1)}let m=new qt;return m.setAttribute("position",new Jt(h,3)),m.setAttribute("color",new Jt(u,3)),m.setIndex(d),m}var Jf=new Bn,jf=new Bn,Qf=new Bn,Yx=new B(0,1,0),qx=new B(0,0,1),Zx=new B(1,0,0);function sl(t,i,s,o){Jf.setFromAxisAngle(Yx,-i),jf.setFromAxisAngle(qx,s),Qf.setFromAxisAngle(Zx,o),t.quaternion.copy(Jf).multiply(jf).multiply(Qf)}var Kx={day:{bg:"#7fb2dd",fog:[270,1550],hemi:0.94,sun:2.75,sunColor:"#fff2dd",exposure:1.08},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.54,sun:1.7,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},hn={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},rl={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},Sr={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},Ao={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},$x={generic:{...hn},"generic-dry":{...hn,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...hn,...Ao,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...hn,...Sr,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...hn,...Sr,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...hn,...rl,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...hn,...Sr,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...hn,...Ao,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...hn,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...hn,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...hn,...Ao,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...hn,...rl,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...hn,...rl,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...hn,...rl,...Sr,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...hn,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...hn,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...hn,...Sr,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...hn,...Ao,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...hn,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...hn,...Sr,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...hn,...Ao,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...hn,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...hn,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function Jx(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((c)=>s.includes(c)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let c=0;c<s.length;c++)l=l*31+s.charCodeAt(c)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return $x[a]}function E1(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,n(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",f=window.matchMedia?.("(pointer: coarse)").matches===!0&&Math.min(window.screen.width,window.screen.height)<=820,m=h.current.batterySaver??f,p=d==="auto"&&f?"medium":d,x=p!=="low"&&(!m||d==="high"),M=p==="high"&&!m&&!f?2048:p==="medium"&&!f?1024:512,E=m||f?p==="low"?1.15:p==="high"&&!m?1.5:1.35:p==="low"?1:p==="medium"?1.25:p==="high"?2:1.6,_=E,y=f||m?_:1.85,C=m?0.25:f?0.5:1,b=new Dc({antialias:p!=="low",alpha:!1,stencil:!1,powerPreference:m?"low-power":"high-performance"});b.setPixelRatio(Math.min(E,window.devicePixelRatio||1)),b.shadowMap.enabled=x,b.shadowMap.type=M>=2048?cd:ld,b.toneMappingExposure=f?1.12:1,b.toneMapping=ud,b.outputColorSpace=Hn,u.appendChild(b.domElement),b.domElement.style.display="block",b.domElement.style.width="100%",b.domElement.style.height="100%",b.domElement.style.touchAction="none";let w=new xo,Y=new uo(b);w.environment=Y.fromScene(new lh,0.04).texture,w.environmentIntensity=0.5;let P=new xn(54,1.6,0.18,4200),H=new Kc(14674175,2764582,1.15);w.add(H);let q=new vr(16773853,2.2);q.castShadow=x,q.shadow.mapSize.set(M,M),q.shadow.radius=2.5,q.shadow.bias=-0.0004,q.shadow.normalBias=0.045;let I=M<=512?62:p==="medium"?78:105;q.shadow.camera.left=-I,q.shadow.camera.right=I,q.shadow.camera.top=I,q.shadow.camera.bottom=-I,q.shadow.camera.far=420,w.add(q),w.add(q.target);let F=new vr(13623540,0.3);F.position.set(-140,170,-110),w.add(F);let X=new Ns(13624575,0,260,1.4);w.add(X);let z=Jx(i.name,i.outlineId),fe=1234567;for(let g=0;g<i.name.length;g++)fe=(fe*31+i.name.charCodeAt(g))%2147483648;let R=()=>(fe=(fe*1103515245+12345)%2147483648,fe/2147483648),de=i.pts,j=de.length,xe=(g)=>{let v=de[(g%j+j)%j],T=de[((g+4)%j+j)%j];return Math.atan2(T[1]-v[1],T[0]-v[0])},ce=(g,v)=>{let T=(g%j+j)%j,N=de[T],k=xe(T);return[N[0]-Math.sin(k)*v,N[1]+Math.cos(k)*v]},Ve=Math.max(1,...i.elevation??[0]),We=Math.max(0.16,Math.min(0.62,16/Ve)),st=de.map((g,v)=>(i.elevation?.[v]??0)*We),mt=(g)=>st[(g%j+j)%j]??0,ve=(g)=>{let v=(g%1+1)%1*j,T=Math.floor(v)%j,N=(T+1)%j,k=v-Math.floor(v);return(st[T]??0)*(1-k)+(st[N]??0)*k},Re=(g)=>{let v=Math.floor((g%1+1)%1*j)%j;return i.grade?.[v]??0},Ge=(g,v)=>{let T=mt(g);if(T<=0.05||v<=12.5)return T;let N=12.5+Math.min(26,T*1.1);if(v>=N)return 0;return T*(1-(v-12.5)/(N-12.5))},tt=(g,v)=>{let T=0,N=1/0;for(let k=0;k<j;k+=3){let te=de[k],Z=(te[0]-g)**2+(te[1]-v)**2;if(Z<N)N=Z,T=k}return st[T]??0},He=25,ut=new Map;for(let g of de){let v=`${Math.floor(g[0]/He)},${Math.floor(g[1]/He)}`,T=ut.get(v)??[];T.push(g),ut.set(v,T)}let rt=(g,v,T)=>{let N=T,k=Math.ceil(T/He),te=Math.floor(g/He),Z=Math.floor(v/He);for(let W=te-k;W<=te+k;W++)for(let U=Z-k;U<=Z+k;U++)for(let ne of ut.get(`${W},${U}`)??[]){let ie=Math.hypot(ne[0]-g,ne[1]-v);if(ie<N)N=ie}return N},nt=(g,v,T,N,k,te)=>{let Z=xe(g),[W,U]=ce(g,v),ne=Math.cos(Z),ie=Math.sin(Z),ye=-Math.sin(Z),J=Math.cos(Z),ae=v>=0?1:-1;for(let me=-T;me<=T+0.01;me+=4)for(let Te of[N,(N+k)/2,k]){let et=W+ne*me+ye*ae*Te,je=U+ie*me+J*ae*Te;if(rt(et,je,te)<te)return!1}return!0},Se=an((g,v)=>{g.fillStyle=z.grassBase,g.fillRect(0,0,v,v);for(let T=0;T<8;T++)g.fillStyle=T%2?"rgba(255,255,235,0.055)":"rgba(0,40,10,0.06)",g.fillRect(T*v/8,0,v/8,v);for(let T=0;T<26000;T++){let N=R()*v,k=R()*v,te=2+R()*5;g.strokeStyle=["rgba(20,70,25,0.5)","rgba(70,140,55,0.45)","rgba(130,175,80,0.35)","rgba(165,160,90,0.28)"][T%4],g.lineWidth=1,g.beginPath(),g.moveTo(N,k),g.lineTo(N+(R()-0.5)*2,k-te),g.stroke()}for(let T=0;T<900;T++)g.fillStyle="rgba(90,70,40,0.18)",g.fillRect(R()*v,R()*v,2,1.5)},150,512),De=an((g,v)=>{g.fillStyle="#33363c",g.fillRect(0,0,v,v);for(let T=0;T<70;T++)g.fillStyle=T%2?"rgba(255,255,255,0.028)":"rgba(0,0,0,0.05)",g.beginPath(),g.ellipse(R()*v,R()*v,30+R()*90,14+R()*40,R()*3,0,7),g.fill();for(let T=0;T<30000;T++)g.fillStyle=["rgba(210,214,220,0.10)","rgba(140,146,155,0.12)","rgba(12,13,16,0.22)","rgba(95,98,105,0.14)"][T%4],g.fillRect(R()*v,R()*v,1.6,1.3);for(let T of[0.24,0.63]){let N=g.createLinearGradient(0,v*T,0,v*(T+0.14));N.addColorStop(0,"rgba(5,5,7,0)"),N.addColorStop(0.5,"rgba(5,5,7,0.34)"),N.addColorStop(1,"rgba(5,5,7,0)"),g.fillStyle=N,g.fillRect(0,v*T,v,v*0.14)}g.strokeStyle="rgba(10,10,12,0.55)",g.lineWidth=3;for(let T of[0.08,0.5,0.92])g.beginPath(),g.moveTo(0,v*T),g.lineTo(v,v*T+(R()-0.5)*8),g.stroke();g.lineWidth=1.4,g.strokeStyle="rgba(15,15,18,0.5)";for(let T=0;T<14;T++){let N=R()*v,k=R()*v;g.beginPath(),g.moveTo(N,k);for(let te=0;te<6;te++)N+=(R()-0.3)*36,k+=(R()-0.5)*22,g.lineTo(N,k);g.stroke()}},1,512),G=an((g,v)=>{g.fillStyle="#2e6b3e",g.fillRect(0,0,v,v);for(let N=0;N<16000;N++)g.fillStyle=["rgba(255,255,255,0.07)","rgba(0,0,0,0.14)","rgba(190,200,180,0.10)"][N%3],g.fillRect(R()*v,R()*v,2,1.6);let T=v*0.125;for(let N of[!0,!1]){let k=N?0:v-T;for(let te=0;te<22;te++){g.strokeStyle="rgba(15,15,17,0.35)",g.lineWidth=3+R()*5;let Z=R()*v;g.beginPath(),g.moveTo(Z,k),g.lineTo(Z+(R()-0.5)*70,k+T),g.stroke()}g.fillStyle="rgba(240,238,228,0.95)",g.fillRect(0,N?1:v-5,v,4),g.fillStyle="rgba(8,14,10,0.5)",g.fillRect(0,N?T-3:v-T,v,3)}}),it=an((g,v)=>{for(let T=0;T<4;T++)g.fillStyle=T%2?"#e9e5da":z.kerb,g.fillRect(T*v/4,0,v/4,v),g.fillStyle="rgba(255,255,255,0.12)",g.fillRect(T*v/4,0,v/4,v*0.05),g.fillRect(T*v/4,v*0.95,v/4,v*0.05),g.fillStyle="rgba(20,16,14,0.55)",g.fillRect(T*v/4,0,4,v);for(let T=0;T<9000;T++)g.fillStyle=["rgba(60,55,48,0.22)","rgba(255,255,255,0.16)","rgba(20,18,16,0.28)"][T%3],g.fillRect(R()*v,R()*v,2.4,1.8);for(let T=0;T<30;T++){g.strokeStyle="rgba(18,17,18,0.42)",g.lineWidth=4+R()*7;let N=R()*v;g.beginPath(),g.moveTo(N,R()>0.5?0:v),g.lineTo(N+(R()-0.5)*90,v/2+(R()-0.5)*v*0.5),g.stroke()}}),Fe=an((g,v)=>{g.fillStyle="#a68f66",g.fillRect(0,0,v,v);for(let T=0;T<15000;T++){let N=R()*v,k=R()*v,te=1.4+R()*3.2;g.fillStyle=["#c9b183","#b39b6e","#8f7a54","#d8c49a","#77644a"][T%5],g.beginPath(),g.ellipse(N,k,te,te*0.72,R()*3,0,7),g.fill(),g.fillStyle="rgba(255,250,230,0.25)",g.fillRect(N-te*0.4,k-te*0.5,te*0.7,1.2)}}),lt=an((g,v)=>{g.fillStyle="#cfc9ba",g.fillRect(0,0,v,v);for(let T=0;T<12000;T++)g.fillStyle=["rgba(90,84,70,0.14)","rgba(255,255,250,0.16)","rgba(60,56,48,0.10)"][T%3],g.fillRect(R()*v,R()*v,2,1.6);g.strokeStyle="rgba(80,74,62,0.55)",g.lineWidth=3;for(let T=0;T<=4;T++)g.beginPath(),g.moveTo(T*v/4,0),g.lineTo(T*v/4,v),g.stroke(),g.beginPath(),g.moveTo(0,T*v/4),g.lineTo(v,T*v/4),g.stroke();for(let T=0;T<26;T++){let N=R()*v,k=g.createLinearGradient(0,0,0,v);k.addColorStop(0,"rgba(70,64,52,0.20)"),k.addColorStop(1,"rgba(70,64,52,0)"),g.fillStyle=k,g.fillRect(N,0,3+R()*7,v*(0.3+R()*0.7))}},1,512);for(let g of[Se,De,G,it,Fe,lt])g.anisotropy=16;let Ie=de.map((g)=>g[0]),xt=de.map((g)=>g[1]),ze=(Math.min(...Ie)+Math.max(...Ie))/2,O=(Math.min(...xt)+Math.max(...xt))/2,A=Math.max(Math.max(...Ie)-Math.min(...Ie),Math.max(...xt)-Math.min(...xt)),S=(g,v,T)=>{let N=Math.cos(g.ang),k=Math.sin(g.ang),te=v-g.cxr,Z=T-g.cyr,W=Math.abs(te*N+Z*k)-g.hw,U=Math.abs(-te*k+Z*N)-g.hd;return Math.hypot(Math.max(W,0),Math.max(U,0))+Math.min(Math.max(W,U),0)},D=(g,v,T)=>{let N=null,k=-1/0;for(let te of T)for(let Z=0;Z<24;Z++){let W=Z/24*Math.PI*2,U={cxr:ze+Math.cos(W)*A*te,cyr:O+Math.sin(W)*A*te,ang:W+Math.PI/2,hw:A*g,hd:A*v},ne=1/0;for(let ie of de){let ye=S(U,ie[0],ie[1]);if(ye<ne)ne=ye;if(ne<20)break}if(ne>=20)return U;if(ne>k)k=ne,N=U}return k>=20?N:null},Q=z.water?D(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,V=z.landmark==="hangars"?D(0.62,0.045,[0.72,0.88,1.05]):null,ee=(g,v,T=0)=>Q!==null&&S(Q,g,v)<T,_e=(g,v,T=0)=>V!==null&&S(V,g,v)<T,pe=(g,v,T)=>{let N=Math.min(1,Math.max(0,(T-g)/(v-g)));return N*N*(3-2*N)},we=(g,v)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(v*0.0062)*2.1)*Math.cos(v*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+v*0.017)*Math.cos(v*0.019-g*0.013),ot=(g,v,T)=>{let N=Math.hypot(g-ze,v-O),k=Math.pow(Math.max(0,we(g,v)),1.5)*z.moundAmp*pe(65,260,T),te=pe(A*z.hillStart,A*(z.hillStart+0.5),N)*(24+we(g*0.6+900,v*0.6)*52)*z.hillAmp*pe(90,280,T),Z=k+te;if(Q){let W=S(Q,g,v);if(W<30)Z=Math.min(Z,-0.8+pe(-18,14,W)*2.2)}if(V){let W=S(V,g,v);if(W<26)Z=Math.min(Z,-0.25+pe(-4,24,W)*2.4)}return Z},Ae=(g,v)=>{let T=1/0;for(let N=0;N<j;N+=3){let k=de[N],te=(k[0]-g)**2+(k[1]-v)**2;if(te<T)T=te}return Math.sqrt(T)},Ne=p==="low"?72:p==="medium"?96:128,Je=new mn(A*2.6,A*2.6,Ne,Ne);Je.rotateX(-Math.PI/2);{let g=Je.attributes.position,v=new Float32Array(g.count*3),T=z.ground,N=new Ce(...T.dark),k=new Ce(...T.light),te=new Ce(...T.dry),Z=new Ce(...T.hill),W=new Ce(...T.meadow),U=new Ce(...T.rock),ne=new Ce(...T.dip),ie=new Ce;for(let ye=0;ye<g.count;ye++){let J=ze+g.getX(ye),ae=O+g.getZ(ye),me=Ae(J,ae),Te=ot(J,ae,me);g.setY(ye,Te);let et=we(J*1.7+400,ae*1.7);if(ie.copy(N).lerp(k,Math.min(1,Math.max(0,et))),et>0.78)ie.lerp(te,(et-0.78)*2.2);let je=we(J*0.32-700,ae*0.32+250);if(je>0.72)ie.lerp(W,Math.min(0.55,(je-0.72)*1.8));if(je<0.3&&Te<1.5)ie.lerp(ne,(0.3-je)*1.1);if(Te>4)ie.lerp(Z,Math.min(0.75,(Te-4)/46));if(Te>26)ie.lerp(U,Math.min(0.5,(Te-26)/60));if(me<48)ie.lerp(new Ce(...T.apron),0.55);v.set([ie.r,ie.g,ie.b],ye*3)}Je.setAttribute("color",new Jt(v,3)),Je.computeVertexNormals()}let ct=new oe(Je,new ge({map:Se,bumpMap:Se,bumpScale:0.18,roughness:1,vertexColors:!0}));ct.position.set(ze,-0.08,O),ct.receiveShadow=!0,w.add(ct);{let g=Math.round((p==="low"?120:300)*z.hillTreeMul),v=new Ht(new ln(0.45,1,1,8),new ge({color:"#ffffff",roughness:1}),g),T=new Wt,N=0;for(let k=0;k<g*4&&N<g;k++){let te=R()*Math.PI*2,Z=A*(0.84+R()*0.36),W=ze+Math.cos(te)*Z,U=O+Math.sin(te)*Z,ne=Ae(W,U);if(ne<120||ee(W,U,12)||_e(W,U,12))continue;let ie=(17+R()*19)*z.treeH;T.position.set(W,ot(W,U,ne)-0.5+ie/2,U),T.scale.set(6+R()*7,ie,6+R()*7),T.rotation.set(0,R()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(N,T.matrix),v.setColorAt(N,new Ce(z.hillTreeCols[N%z.hillTreeCols.length])),N++}v.count=N,w.add(v)}let Xe=an((g,v)=>{g.scale(2,2);let T=v/2;g.fillStyle="#e9e7e1",g.fillRect(0,0,T,T);for(let N=0;N<5000;N++)g.fillStyle="rgba(90,82,68,0.12)",g.fillRect(R()*T,R()*T,2,1.6);g.fillStyle="rgba(80,72,60,0.4)";for(let N=0;N<=12;N++)g.fillRect(0,N*T/12,T,2);for(let N=0;N<12;N++)for(let k=0;k<8;k++){let te=12+k*30,Z=12+N*20;g.fillStyle="#e8e2d4",g.fillRect(te-2,Z-2,18,15);let W=R()>0.96;g.fillStyle=W?"#e3c184":["#46586a","#3c4e60","#55697c","#425466"][Math.floor(R()*4)],g.fillRect(te,Z,14,11),g.fillStyle="rgba(255,255,255,0.28)",g.fillRect(te,Z,14,3),g.fillStyle="rgba(30,40,52,0.5)",g.fillRect(te+6,Z,2,11)}g.fillStyle="rgba(70,64,54,0.8)",g.fillRect(0,0,T,8),g.fillStyle="rgba(255,255,255,0.25)",g.fillRect(0,8,T,3)},1,512),ht=new ge({map:Xe,roughness:0.92,emissive:new Ce("#ffd98a"),emissiveMap:Xe,emissiveIntensity:0.01}),yt=[];{let g=Math.round((p==="low"?70:120)*z.skylineMul),v=new Ht(new ke(1,1,1),ht,g),T=new Wt,N=z.skylinePalette,k=0;for(let te=0;te<g*6&&k<g;te++){let Z=R()*Math.PI*2,W=A*(z.skylineR[0]+R()*(z.skylineR[1]-z.skylineR[0])),U=ze+Math.cos(Z)*W,ne=O+Math.sin(Z)*W,ie=Ae(U,ne);if(ie<z.skylineMinDist||ee(U,ne,20)||_e(U,ne,20))continue;let ye=z.skylineH[0]+R()*(z.skylineH[1]-z.skylineH[0]);T.position.set(U,ot(U,ne,ie)+ye/2-2,ne),T.scale.set(18+R()*26,ye,18+R()*26),T.rotation.set(0,R()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(k,T.matrix),v.setColorAt(k,new Ce(N[Math.floor(R()*N.length)]).multiplyScalar(0.86+R()*0.2)),k++}v.count=k,w.add(v)}let wt={top:{value:new Ce("#5f93c4")},horizon:{value:new Ce("#cfe0ee")}},K=new oe(new hs(2600,24,14),new gi({side:Ua,depthWrite:!1,fog:!1,uniforms:wt,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float y = normalize(vP).y; float h = clamp(y * 1.45 + 0.1, 0.0, 1.0); vec3 col = mix(horizon, top, pow(h, 0.62)); col = mix(col, horizon * 1.04, smoothstep(0.16, 0.0, abs(y - 0.015)) * 0.45); gl_FragColor = vec4(col, 1.0); }"}));K.position.set(ze,0,O),w.add(K);let Le=an((g,v)=>{g.clearRect(0,0,v,v);for(let T=0;T<16;T++){let N=v*(0.22+R()*0.56),k=v*(0.56+R()*0.1),te=22+R()*40,Z=g.createRadialGradient(N,k,2,N,k,te);Z.addColorStop(0,"rgba(168,182,198,0.42)"),Z.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=Z,g.beginPath(),g.arc(N,k,te,0,7),g.fill()}for(let T=0;T<30;T++){let N=v*(0.18+R()*0.64),k=v*(0.34+R()*0.26),te=16+R()*44,Z=g.createRadialGradient(N,k-te*0.25,2,N,k,te);Z.addColorStop(0,"rgba(255,255,255,0.62)"),Z.addColorStop(0.7,"rgba(248,250,252,0.28)"),Z.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=Z,g.beginPath(),g.arc(N,k,te,0,7),g.fill()}}),Me=[new xr({map:Le,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new xr({map:Le,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],Ee=new Lt;w.add(Ee);let Ze=Math.round((p==="low"?28:p==="medium"?36:56)*(m?0.6:1));for(let g=0;g<Ze;g++){let v=g%3===0,T=new vo(Me[v?1:0]),N=R()*Math.PI*2,k=A*(v?0.55+R()*0.5:0.85+R()*0.85);T.position.set(ze+Math.cos(N)*k,(v?170:250)+R()*210,O+Math.sin(N)*k);let te=v?200+R()*240:380+R()*460;T.scale.set(te,te*(0.24+R()*0.12),1),Ee.add(T)}let Ye=an((g,v)=>{g.clearRect(0,0,v,v);let T=g.createRadialGradient(v/2,v/2,2,v/2,v/2,v/2);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(0.14,"rgba(255,246,220,0.95)"),T.addColorStop(0.3,"rgba(255,230,180,0.38)"),T.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=T,g.fillRect(0,0,v,v)}),Ke=new xr({map:Ye,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),Qe=new vo(Ke);Qe.position.set(ze+1250,640,O+700),Qe.scale.set(560,560,1),w.add(Qe);let Tt=Se.clone();Tt.repeat.set(1,1),Tt.needsUpdate=!0;let Et=new oe(Wx(de,st,12.5),new ge({map:Tt,color:z.skirtTint,roughness:1,side:Un}));Et.receiveShadow=!0,w.add(Et);let nn=new oe(zi(de,13.6,-0.03,0,0.14,st),new ge({map:Fe,bumpMap:Fe,bumpScale:0.25,roughness:1,color:z.runoffTint}));nn.receiveShadow=!0,w.add(nn);let sn=new oe(zi(de,11.1,-0.005,0,0.1,st),new ge({map:G,bumpMap:G,bumpScale:0.06,roughness:0.94,color:z.paintedTint}));sn.receiveShadow=!0,w.add(sn);let un=new oe(zi(de,8.55,0.012,0,0.26,st),new ge({map:it,bumpMap:it,bumpScale:0.08,roughness:0.85}));un.receiveShadow=!0,w.add(un);let kn=new ge({map:De,bumpMap:De,bumpScale:0.12,roughness:0.96,metalness:0.02}),Gi=new oe(zi(de,7.5,0.03,0,0.13,st),kn);Gi.receiveShadow=!0,w.add(Gi);let Bs=an((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);for(let T=0;T<2600;T++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][T%3],g.fillRect(R()*v,R()*v,3,2);for(let T=0;T<26;T++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+R()*6;let N=R()*v;g.beginPath(),g.moveTo(N,-6),g.lineTo(N+(R()-0.5)*60,v+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,v,5),g.fillRect(0,v-5,v,5)}),ms=new ge({map:Bs,roughness:0.82});for(let g of[-7.15,7.15]){let v=new oe(zi(de,0.18,0.055,g,0.05,st),ms);v.receiveShadow=!0,w.add(v)}let gs=(g,v)=>an((T,N)=>{T.clearRect(0,0,N,N);for(let k=0;k<v;k++){let te=R()*N,Z=R()*N,W=Math.max(0,1-Math.abs(Z/N-0.5)*2);T.globalAlpha=W*(0.35+R()*0.6),T.fillStyle=g[k%g.length];let U=2+R()*4;T.fillRect(te,Z,U,U*0.75)}T.globalAlpha=1}),Po=gs(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),ks=gs(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),wr=new ge({map:Po,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),Tr=wr.clone();Tr.opacity=0.6;let al=new ge({map:ks,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let v=new oe(zi(de,1.15,0.005,g*13.35,0.11,st),wr);v.renderOrder=1,v.receiveShadow=!0,w.add(v);let T=new oe(zi(de,0.85,0.008,g*11.75,0.09,st),Tr);T.renderOrder=1,T.receiveShadow=!0,w.add(T);let N=new oe(zi(de,0.34,0.052,g*7.92,0.14,st),al);N.renderOrder=1,N.receiveShadow=!0,w.add(N)}let ll=an((g,v)=>{g.fillStyle="#9aa1a9",g.fillRect(0,0,v,v);for(let T=0;T<3;T++){let N=v*(0.14+T*0.3),k=g.createLinearGradient(0,N,0,N+v*0.24);k.addColorStop(0,"#c8ced6"),k.addColorStop(0.45,"#8d959f"),k.addColorStop(0.72,"#6e767f"),k.addColorStop(1,"#aab1ba"),g.fillStyle=k,g.fillRect(0,N,v,v*0.24),g.fillStyle="rgba(30,34,40,0.55)",g.fillRect(0,N+v*0.24,v,3)}for(let T=0;T<8;T++)g.fillStyle="#565d66",g.beginPath(),g.arc((T+0.5)*v/8,v*0.5,5,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.5)",g.fillRect((T+0.5)*v/8-3,v*0.5-3,6,2);for(let T=0;T<4000;T++)g.fillStyle=["rgba(60,64,70,0.20)","rgba(230,235,240,0.18)","rgba(120,90,60,0.14)"][T%3],g.fillRect(R()*v,R()*v,2.4,1.6);for(let T=0;T<4;T++)g.fillStyle=T%2?"#e9e5da":"#c8102e",g.fillRect(T*v/4,0,v/4,v*0.09)}),cl=new ge({map:ll,roughness:0.42,metalness:0.72,side:Un});for(let g of[-14.3,14.3]){let v=new oe(Vx(de,st,g,1.02,g<0),cl);v.castShadow=!1,v.receiveShadow=!0,w.add(v)}{let g=an((J,ae)=>{J.fillStyle="#f4f2ec",J.fillRect(0,0,ae,ae),J.fillStyle="#23232b",J.beginPath(),J.arc(ae*0.14,ae*0.5,ae*0.3,0,7),J.fill(),J.fillStyle="#f4f2ec",J.beginPath(),J.arc(ae*0.14,ae*0.5,ae*0.19,0,7),J.fill(),J.fillStyle="#23232b",J.fillRect(ae*0.3,ae*0.3,ae*0.58,ae*0.17),J.fillRect(ae*0.3,ae*0.56,ae*0.4,ae*0.13),J.fillStyle="rgba(35,35,43,0.55)",J.fillRect(0,ae*0.88,ae,ae*0.12);for(let me=0;me<500;me++)J.fillStyle="rgba(80,76,66,0.16)",J.fillRect(R()*ae,R()*ae,3,2)}),T=Math.max(2,Math.round((p==="low"?30:20)/i.total*j)),N=[],te=Math.max(2,Math.round((p==="low"?18:12)/i.total*j)),Z=[],W=(J,ae)=>ae<0&&(J<j*0.06||J>j*0.94);for(let J=0;J<j;J+=T)for(let ae of[-1,1]){if(W(J,ae))continue;let[me,Te]=ce(J,ae*15.15),et=xe(J),je=6.5;if(rt(me,Te,16)<14.6)continue;if(rt(me+Math.cos(et)*je,Te+Math.sin(et)*je,16)<14.35)continue;if(rt(me-Math.cos(et)*je,Te-Math.sin(et)*je,16)<14.35)continue;N.push({idx:J,side:ae,x:me,y:Te})}for(let J=0;J<j;J+=te)for(let ae of[-1,1]){if(W(J,ae))continue;let[me,Te]=ce(J,ae*15.62);if(rt(me,Te,16)<14.9)continue;Z.push({idx:J,side:ae,x:me,y:Te})}let U=new Wt,ne=new Ht(new ke(13,1.2,0.12),new ge({map:g,roughness:0.62}),Math.max(1,N.length)),ie=z.hoardPalette;N.forEach((J,ae)=>{let me=Math.max(Ge(J.idx,15.15),mt(J.idx)-0.55);U.position.set(J.x,me+0.6,J.y),U.rotation.set(0,-xe(J.idx),0),U.scale.set(1,1,1),U.updateMatrix(),ne.setMatrixAt(ae,U.matrix),ne.setColorAt(ae,new Ce(ie[(ae+(J.side>0?3:0))%ie.length]))}),ne.count=N.length,ne.castShadow=!1,ne.receiveShadow=!0,w.add(ne);let ye=new Ht(new ke(0.13,3.2,0.13),new ge({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,Z.length));Z.forEach((J,ae)=>{let me=Math.max(Ge(J.idx,15.62),mt(J.idx)-0.6);U.position.set(J.x,me+1.5,J.y),U.rotation.set(0,-xe(J.idx),0),U.scale.set(1,1,1),U.updateMatrix(),ye.setMatrixAt(ae,U.matrix)}),ye.count=Z.length,ye.castShadow=!1,w.add(ye)}let L=new bn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),se=new oe($f(de,i.lineOffset??[],i.lineZone??[],st,0.2,!1),L);se.renderOrder=2,w.add(se);let ue=new bn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),he=new oe($f(de,i.lineOffset??[],i.lineZone??[],st,0.3,!0),ue);he.renderOrder=3,w.add(he);let re=new ge({color:"#3a3a44",roughness:0.6}),Ue=new ge({color:"#e8e4da",roughness:0.8}),$e=[];for(let g=-70;g<=70;g+=2)$e.push(ce(g,-13.5));let pt=[...$e,...[...$e].reverse()],dt=new oe(zi(pt,3.4,mt(0)+0.02,0,0.06),new ge({map:De,roughness:0.95,color:"#b9b9c2"}));dt.receiveShadow=!0,w.add(dt);let Mt=de[0],St=xe(0),Oe=new Lt,Dt=new ge({color:"#ddd6c6",map:(()=>{let g=lt.clone();return g.repeat.set(10,1),g.needsUpdate=!0,g})(),roughness:0.88}),Vt=an((g,v)=>{g.fillStyle="#ddd6c6",g.fillRect(0,0,v,v);for(let T=0;T<4;T++)for(let N=0;N<10;N++){let k=6+N*25,te=8+T*62;g.fillStyle="#f4f0e6",g.fillRect(k-2,te-2,23,54),g.fillStyle=R()>0.88?"#e8c88a":["#5a7a96","#4c6a86","#67849e"][Math.floor(R()*3)],g.fillRect(k,te,19,50),g.fillStyle="rgba(255,255,255,0.35)",g.fillRect(k,te,19,9),g.fillStyle="rgba(30,44,58,0.55)",g.fillRect(k+8,te,3,50),g.fillRect(k,te+24,19,3)}g.fillStyle="rgba(90,82,68,0.6)";for(let T=0;T<=4;T++)g.fillRect(0,T*62+2,v,4)},6),Ot=88;while(Ot>44&&!nt(0,-9.9,Ot,0,0,9))Ot-=8;let Gt=84;while(Gt>40&&!nt(0,-31,Gt,-8,8,19))Gt-=8;let Bt=new oe(new ke(Gt*2,10.5,14),Dt);Bt.position.set(0,5.25,-31),Bt.castShadow=!0,Oe.add(Bt),Vt.repeat.set(9,1);let gt=new ge({map:Vt,roughness:0.28,metalness:0.35,emissive:new Ce("#ffd98a"),emissiveIntensity:0.15,emissiveMap:Vt}),jn=new oe(new ke(Gt*2,4.6,0.25),gt);jn.position.set(0,7.9,-23.85),Oe.add(jn);let kt=new oe(new ke(Gt*2+4,0.35,16),new ge({color:"#454a55",roughness:0.6,metalness:0.25}));kt.position.set(0,10.75,-31),kt.castShadow=!0,Oe.add(kt);let zn=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Fn=Gt*2/10;for(let g=0;g<10;g++){let v=-Gt+(g+0.5)*Fn,T=new oe(new ke(Fn-3,4.9,0.3),new ge({color:"#101216",roughness:0.85}));T.position.set(v,2.45,-23.85),Oe.add(T);let N=new oe(new ke(Fn-3,1.15,0.34),new ge({color:zn[g],roughness:0.5}));N.position.set(v,5.45,-23.85),Oe.add(N);let k=new oe(new ke(0.14,4.9,0.34),new ge({color:"#3c4048",roughness:0.7}));k.position.set(v,2.45,-23.83),Oe.add(k);let te=new oe(new ke(Fn-4.5,0.32,0.1),new ge({color:"#3a2c14",emissive:new Ce("#ffc46b"),emissiveIntensity:1.15}));te.position.set(v,4.45,-23.66),Oe.add(te);let Z=new oe(new ke(2.6,1.5,0.24),new ge({color:"#23262e",roughness:0.8}));Z.position.set(v-Fn*0.22,0.78,-23.68),Oe.add(Z);let W=new oe(new ke(0.5,2.1,0.24),new ge({color:"#0c0c0f",roughness:0.95}));W.position.set(v+Fn*0.3,1.08,-23.68),Oe.add(W);let U=new oe(new ke(0.55,6.1,0.55),new ge({color:"#454a55",roughness:0.6,metalness:0.3}));U.position.set(v-Fn/2,3.05,-23.7),Oe.add(U);let ne=new oe(new ke(Fn-3,0.04,0.28),Ue);ne.position.set(v,0.07,-16.4),Oe.add(ne)}let dn=Math.min(19,Gt*0.55);while(dn>7&&!nt(0,-23.4,dn,0,0,19))dn-=3;let Wi=ps("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",dn*2,2.1);Wi.position.set(0,12.15,-23.4),Oe.add(Wi);let en=new oe(new ke(dn*2,2.1,0.16),new ge({color:"#101014",roughness:0.6}));en.position.set(0,12.15,-23.52),Oe.add(en);for(let g of[-dn*0.7,dn*0.7]){let v=new oe(new ke(0.24,1.6,0.24),re);v.position.set(g,10.9,-23.5),Oe.add(v)}let Yn=new oe(new ke(Gt*2+4,0.55,0.3),new ge({color:"#59606c",roughness:0.55,metalness:0.3}));Yn.position.set(0,11.15,-23.15),Oe.add(Yn);for(let g=0;g<9;g++){let v=new oe(new ke(2.6+R()*2.4,1.1+R()*0.7,2+R()*1.6),new ge({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));v.position.set(-Gt*0.85+g/8*Gt*1.7,11.45,-33+R()*6),v.castShadow=!0,Oe.add(v)}let Vi=new oe(new ke(Gt*2,0.09,0.09),new ge({color:"#9aa0ac",roughness:0.4,metalness:0.65}));Vi.position.set(0,6.35,-23.45),Oe.add(Vi);let Rn=Gt;while(Rn>30&&!nt(0,-20.4,Rn,-3.4,3.4,16.4))Rn-=6;let Qn=an((g,v)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,v,v);for(let T=0;T<9000;T++){let N=118+Math.floor(R()*44);g.fillStyle=`rgb(${N},${N-3},${N-10})`,g.fillRect(R()*v,R()*v,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,v,3),g.fillRect(0,0,3,v);for(let T=0;T<16;T++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(R()*v,R()*v,12+R()*30,5+R()*10,R()*3,0,7),g.fill()},10),ei=new oe(new ke(Rn*2,0.07,6.8),new ge({map:Qn,roughness:0.95}));ei.position.set(0,0.035,-20.4),ei.receiveShadow=!0,Oe.add(ei);let ys=Ot;while(ys>30&&!nt(0,-13.5,ys,-3.4,3.4,9.8))ys-=6;for(let[g,v]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let T=new oe(new ke(ys*2,0.045,0.24),new ge({color:v,roughness:0.8}));T.position.set(0,0.06,g),Oe.add(T)}let hl=ps("60","#f2f0ea","#16161d",1.5,1.5);if(hl.position.set(-Ot*0.82,2.6,-10.6),hl.rotation.y=-Math.PI/2,Oe.add(hl),nt(0,-47,Gt,-5,5,20)){let g=new oe(new ke(Gt*2,0.06,11),new ge({map:Qn,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,Oe.add(g);for(let v=0;v<6;v++){let T=-Gt*0.78+v/5*Gt*1.56,N=new Lt,k=new oe(new ke(11.5,3.3,2.7),new ge({color:zn[v*2%10],roughness:0.45,metalness:0.15}));k.position.y=2.15,k.castShadow=!0,N.add(k);let te=new oe(new ke(11.54,0.55,2.74),new ge({color:"#f2f0ea",roughness:0.5}));te.position.y=1.15,N.add(te);let Z=new oe(new ke(2.4,2.5,2.5),new ge({color:"#22242c",roughness:0.5}));Z.position.set(7.1,1.55,0),N.add(Z);for(let W of[-4.2,-2.8,5.6,7.6]){let U=new oe(new ln(0.52,0.52,0.3,14),new ge({color:"#101013",roughness:0.95}));U.rotation.x=Math.PI/2,U.position.set(W,0.52,1.32),N.add(U)}N.position.set(T,0,-48.5),Oe.add(N)}}let ul=new oe(new ke(Ot*2,1.05,0.45),new ge({color:"#cfccc2",roughness:0.85}));ul.position.set(0,0.52,-9.9),ul.castShadow=!0,Oe.add(ul);let hh=new oe(new ke(Ot*2,0.16,0.55),new ge({color:"#c8102e",roughness:0.6}));hh.position.set(0,1.12,-9.9),Oe.add(hh);for(let g=0;g<=Math.floor(Ot/4);g++){let v=new oe(new ke(0.22,2.5,0.22),re);v.position.set(-Ot+g*8,2.2,-9.9),Oe.add(v)}let uh=new oe(new ke(Ot*2,1.7,0.05),new ge({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Un}));uh.position.set(0,2.5,-9.9),Oe.add(uh),Oe.position.set(Mt[0],mt(0),Mt[1]),Oe.rotation.y=-St,w.add(Oe);let An=new Lt,_s=new ge({color:"#3a3a44",roughness:0.6}),Rr=new ge({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let T of[-0.55,0.55]){let N=new oe(new ke(0.32,8.6,0.32),Rr);N.position.set(T,4.3,g),N.castShadow=!0,An.add(N)}for(let T=0;T<5;T++){let N=new oe(new ke(1.35,0.14,0.14),Rr);N.position.set(0,1+T*1.7,g),N.rotation.z=T%2?0.7:-0.7,An.add(N)}let v=new oe(new ke(1.8,0.7,1.4),new ge({color:"#8f8c82",roughness:0.9}));v.position.set(0,0.35,g),An.add(v)}for(let[g,v]of[[8.35,0],[7.35,0]]){let T=new oe(new ke(0.3,0.3,31.6),Rr);T.position.set(0,g,v),T.castShadow=!0,An.add(T)}for(let g=0;g<=12;g++){let v=new oe(new ke(0.13,1.25,0.13),Rr);v.position.set(0,7.85,-14.4+g*2.4),v.rotation.x=g%2?0.62:-0.62,An.add(v)}let Io=document.createElement("canvas");Io.width=1024,Io.height=96;{let g=Io.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let dl=new Bi(Io);dl.colorSpace=Hn,dl.anisotropy=8;let dh=new oe(new ke(0.18,1.5,16),new ge({color:"#101014",roughness:0.55}));dh.position.set(0.32,7.85,0),An.add(dh);let fh=new ge({map:dl,roughness:0.55}),fl=new oe(new mn(16,1.5),fh);fl.rotation.y=-Math.PI/2,fl.position.set(0.225,7.85,0),An.add(fl);let pl=new oe(new mn(16,1.5),fh);pl.rotation.y=Math.PI/2,pl.position.set(0.41500000000000004,7.85,0),An.add(pl);let ph=new oe(new ke(0.34,0.85,3.4),new ge({color:"#0c0c10",roughness:0.6}));ph.position.set(-0.45,6.55,0),An.add(ph);for(let g=0;g<5;g++){let v=new oe(new ln(0.21,0.21,0.1,18),new ge({color:"#2a0505",emissive:new Ce("#ff1a1a"),emissiveIntensity:0.12}));v.rotation.z=Math.PI/2,v.position.set(-0.66,6.55,-1.28+g*0.64),An.add(v)}{let g=document.createElement("canvas");g.width=128,g.height=512;let v=g.getContext("2d");v.fillStyle="#101014",v.fillRect(0,0,128,512),v.fillStyle="#e10600",v.fillRect(0,0,128,64),v.fillRect(0,448,128,64),v.fillStyle="#f2f0ea",v.font="bold 44px sans-serif",v.textAlign="center",v.save(),v.translate(64,256),v.rotate(-Math.PI/2),v.fillText("F1 ANALYSIS",0,15),v.restore();let T=new Bi(g);T.colorSpace=Hn,T.anisotropy=8;let N=new ge({map:T,roughness:0.6,side:Un});for(let ne of[-15.4,15.4]){let ie=new oe(new mn(1.15,4.6),N);ie.rotation.y=-Math.PI/2,ie.position.set(-0.78,4.35,ne),An.add(ie)}let k=document.createElement("canvas");k.width=256,k.height=128;let te=k.getContext("2d");for(let ne=0;ne<6;ne++)for(let ie=0;ie<12;ie++)te.fillStyle=(ne+ie)%2?"#101014":"#f2f0ea",te.fillRect(ie*22,ne*22,22,22);let Z=new Bi(k);Z.colorSpace=Hn;let W=new oe(new mn(3.2,1.6),new ge({map:Z,roughness:0.65,side:Un}));W.rotation.y=-Math.PI/2,W.position.set(-0.1,9.45,0),An.add(W);let U=new oe(new ke(0.09,1.9,0.09),Rr);U.position.set(-0.1,9.1,-1.65),An.add(U)}for(let g=0;g<10;g++)for(let v=0;v<2;v++){let T=new oe(new ke(0.75,0.06,1.5),new ge({color:(g+v)%2?"#101014":"#f2f0ea",roughness:0.8}));T.position.set(-0.38+v*0.76,0.06,-6.75+g*1.5),An.add(T)}An.position.set(Mt[0],mt(0),Mt[1]),An.rotation.y=-St,w.add(An);let np=new ge({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let v=Math.floor(g/2),T=g%2===0?-3.2:3.2,N=18+v*16,k=Math.round((1-N/i.total)*j)%j,[te,Z]=ce(k,T),W=new Lt;for(let[U,ne,ie,ye]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let J=new oe(new ke(U,0.045,ne),np);J.position.set(ie,0,ye),W.add(J)}W.position.set(te,mt(k)+0.065,Z),W.rotation.y=-xe(k),w.add(W)}let mh=an((g,v)=>{let T=["#3671c6","#c8102e","#3671c6","#f2f0ea"],N=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#ff87bc","#64c4ff","#2fbf71"],k=v/14;for(let te=0;te<14;te++){let Z=te*k;g.fillStyle=T[te%T.length],g.fillRect(0,Z,v,k),g.fillStyle="rgba(0,0,0,0.18)",g.fillRect(0,Z+k-4,v,4);for(let W=6;W<v;W+=13){if(W%128>112)continue;if(R()>0.9)continue;g.fillStyle=N[Math.floor(R()*N.length)],g.beginPath(),g.ellipse(W,Z+k*0.72,4.6,k*0.34,0,Math.PI,0),g.fill(),g.fillRect(W-4.2,Z+k*0.62,8.4,k*0.36),g.fillStyle=["#e8b98a","#c98d5f","#8a5a3b","#f0c8a0"][Math.floor(R()*4)],g.beginPath(),g.arc(W,Z+k*0.34,3.4,0,7),g.fill(),g.fillStyle=["#2a2118","#4a3421","#111111","#6b5636"][Math.floor(R()*4)],g.beginPath(),g.arc(W,Z+k*0.3,3.4,Math.PI,0),g.fill(),g.fillStyle=N[Math.floor(R()*N.length)],g.fillRect(W-3.8,Z+k*0.3-4,7.6,3)}}for(let te=112;te<v;te+=128){g.fillStyle="#d8d2c4",g.fillRect(te,0,16,v),g.fillStyle="rgba(0,0,0,0.25)";for(let Z=0;Z<v;Z+=18)g.fillRect(te,Z,16,3)}},3,512);mh.repeat.set(7,1);let ip=an((g,v)=>{g.fillStyle="#d9d5ca",g.fillRect(0,0,v,v);for(let T=0;T<v;T+=16){let N=g.createLinearGradient(T,0,T+16,0);N.addColorStop(0,"rgba(70,72,76,0.42)"),N.addColorStop(0.4,"rgba(255,255,255,0.34)"),N.addColorStop(1,"rgba(70,72,76,0.30)"),g.fillStyle=N,g.fillRect(T,0,16,v)}g.fillStyle="rgba(80,78,70,0.5)";for(let T=0;T<=v;T+=64)g.fillRect(0,T,v,3);for(let T=0;T<5000;T++)g.fillStyle="rgba(100,92,76,0.16)",g.fillRect(R()*v,R()*v,2.4,1.6)},6),Ar=[],Lo=(g,v,T)=>{for(let N of[T,T*0.8,T*0.62])for(let k of[30,35,40,46])for(let te of[0,0.01,-0.01,0.025,-0.025]){let Z=Math.floor(g+te*j),W=v*k;if(!nt(Z,W,N/2,-6.5,7,19))continue;let U=new Lt,ne=new ge({color:"#d5cfbf",map:(()=>{let be=Qn.clone();return be.repeat.set(7,1),be.needsUpdate=!0,be})(),roughness:0.9}),ie=new ge({map:mh,roughness:0.95});for(let be=0;be<5;be++){let bt=new oe(new ke(N,1.5,2.7),[ne,ne,ie,ne,ne,ie]);bt.position.set(0,0.95+be*1.35,-4.5+be*2.5),bt.castShadow=!0,U.add(bt)}let ye=new oe(new ke(N,7.8,0.35),ne);ye.position.set(0,3.9,6.6),U.add(ye);let J=new oe(new ke(N,1.4,0.3),new ge({color:"#c8102e",roughness:0.6}));J.position.set(0,0.7,-6.1),U.add(J);let ae=ps("F1 ANALYSIS","#101014","#f2f0ea",Math.min(N*0.62,30),1.15);ae.rotation.y=Math.PI,ae.position.set(0,0.72,-6.28),U.add(ae);for(let be of[-N/2,N/2]){let bt=new oe(new ke(0.35,7.6,13),ne);bt.position.set(be,3.8,0.4),U.add(bt);let _t=new oe(new ke(2.6,8.6,3.2),new ge({color:"#6a6e78",roughness:0.85}));_t.position.set(be*0.94,4.3,4.6),_t.castShadow=!0,U.add(_t);let vt=new oe(new ke(0.7,6.8,0.18),new ge({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new Ce("#ffd98a"),emissiveIntensity:0.22}));vt.position.set(be*0.94,4.4,2.95),U.add(vt)}let me=new oe(new ke(N+3,0.28,13.5),new ge({map:ip,roughness:0.5,metalness:0.35}));me.position.set(0,9.4,0.4),me.rotation.x=0.045,me.castShadow=!0,U.add(me);let Te=new oe(new ke(N+3,0.55,0.25),new ge({color:"#16161d",roughness:0.6}));Te.position.set(0,9.15,-6.3),U.add(Te);let et=ps("GRANDSTAND","#e10600","#ffffff",Math.min(N*0.5,24),0.95);et.rotation.y=Math.PI,et.position.set(0,8.35,-6.32),U.add(et);for(let be of[-N/2+2,-N/4,0,N/4,N/2-2]){let bt=new oe(new ke(0.38,9.4,0.38),_s);bt.position.set(be,4.7,6.2),U.add(bt);let _t=new oe(new ke(0.16,0.16,12.4),_s);_t.position.set(be,8.55,0.2),_t.rotation.x=-0.1,U.add(_t)}let je=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let be=0;be<6;be++){let bt=-N/2+3+be/5*(N-6),_t=new oe(new ln(0.045,0.045,2.6,6),_s);_t.position.set(bt,10.7,5.6),U.add(_t);let vt=new oe(new mn(1.7,1),new ge({color:je[be],roughness:0.8,side:Un}));vt.position.set(bt+0.87,11.45,5.6),vt.rotation.y=0.35,U.add(vt)}let[Rt,le]=ce(Z,W);U.position.set(Rt,Ge(Z,30),le),U.rotation.y=-xe(Z)+(W>0?0:Math.PI),gh.add(U),Ar.push([Rt,le,N/2+9]);return}},gh=new Lt;w.add(gh),Lo(0,1,56),Lo(Math.floor(j*0.3),1,42),Lo(Math.floor(j*0.55),-1,42),Lo(Math.floor(j*0.8),1,42);let Fo=Vt.clone();Fo.repeat.set(3,1),Fo.needsUpdate=!0;let yh=new ge({map:Fo,roughness:0.28,metalness:0.35,emissive:new Ce("#ffd98a"),emissiveMap:Fo,emissiveIntensity:0.15});{let g=new ge({color:"#454a55",roughness:0.6,metalness:0.25}),v=new ge({color:"#6a707c",roughness:0.6,metalness:0.35}),T=new ge({color:"#22242c",roughness:0.55}),N=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[k,te,Z]of N){let W=Math.floor(k*j)%j,U=!1;for(let ne of[te,-te]){if(U)break;if(ne<0&&(W<j*0.1||W>j*0.9))continue;for(let ie of[36,42,48,55]){let ye=ne*ie,[J,ae]=ce(W,ye);if(!nt(W,ye,12.5,-6,6,20))continue;if(!Ar.every(([le,be,bt])=>Math.hypot(le-J,be-ae)>bt+14))continue;let me=new Lt,Te=new oe(new ke(24,7.5,11),[Dt,Dt,g,Dt,Dt,yh]);Te.position.y=3.75,Te.castShadow=!0,Te.receiveShadow=!0,me.add(Te);let et=new oe(new ke(25,0.35,12),g);et.position.y=7.68,et.castShadow=!0,me.add(et);for(let le of[-7,0.5,7.5]){let be=new oe(new ke(3.2,1.1,2.4),v);be.position.set(le,8.4,1.5-Math.abs(le)*0.12),be.castShadow=!0,me.add(be)}let je=new oe(new ke(9,0.25,2.4),T);je.position.set(0,2.7,-6.6),je.castShadow=!0,me.add(je);let Rt=ps(Z,"#101014","#f2f0ea",11,1.15);Rt.rotation.y=Math.PI,Rt.position.set(0,6.45,-5.62),me.add(Rt),me.position.set(J,Ge(W,ie),ae),me.rotation.y=-xe(W)+(ye>0?0:Math.PI),w.add(me),U=!0;break}}}}let Cr=p==="low"?0.45:p==="medium"?0.75:1,at=new Wt,Sn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},Do=null,Pr=(g,v,T)=>Ar.every(([N,k,te])=>Math.hypot(N-g,k-v)>te+T),Ir=(g,v)=>v<0&&(g<j*0.1||g>j*0.9),No=(g,v,T,N,k)=>{let te=new B(...g),Z=new B(...v),W=Z.clone().sub(te),U=new oe(Co,N);return U.scale.set(T*2,W.length(),T*2),U.position.copy(te).add(Z).multiplyScalar(0.5),U.quaternion.setFromUnitVectors(new B(0,1,0),W.normalize()),U.castShadow=p!=="low",k.add(U),U},Oo=(g,v,T)=>{for(let N of g){let k=Math.floor(N*j)%j;for(let te of[1,-1]){if(Ir(k,te))continue;for(let Z of v){let[W,U]=ce(k,te*Z);if(rt(W,U,T+21)<T+20)continue;if(ee(W,U,T)||_e(W,U,T))continue;if(!Pr(W,U,T))continue;return{idx:k,x:W,y:U,side:te,offAbs:Z}}}}return null},Xi=(g,v,T,N)=>Math.max(Ge(g,v),ot(T,N,v))-0.15;if(z.water&&Q){let g=Q,v=an((U,ne)=>{U.fillStyle="#cfe2e8",U.fillRect(0,0,ne,ne);for(let ie=0;ie<240;ie++){U.strokeStyle=ie%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",U.lineWidth=2;let ye=R()*ne,J=R()*ne,ae=14+R()*42;U.beginPath(),U.moveTo(ye,J),U.quadraticCurveTo(ye+ae/2,J-3-R()*4,ye+ae,J),U.stroke()}},1,256);v.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),Sn.waterTex=v,Do=new ge({map:v,color:z.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new Ce(z.water.color),emissiveIntensity:0.06});let T=new oe(new mn(g.hw*2,g.hd*2),Do);T.rotation.set(-Math.PI/2,0,0);let N=new Lt;N.add(T),N.position.set(g.cxr,0.1,g.cyr),N.rotation.y=-g.ang,T.receiveShadow=!0,w.add(N);let k=new ge({color:"#9a968c",roughness:0.95}),te=new oe(new ke(g.hw*2,1.1,5),k);te.position.set(0,0.35,g.hd-2.5),te.receiveShadow=!0,N.add(te);let Z=new oe(new ke(g.hw*2,0.24,0.7),new ge({color:"#e8e4da",roughness:0.8}));Z.position.set(0,0.95,g.hd-0.4),N.add(Z);let W=Math.round(z.water.boats*Cr);if(W>0){let U=new Lt,ne=new Ht(Xn,new ge({color:"#ffffff",roughness:0.55}),W),ie=new Ht(Xn,new ge({color:"#f2f0ea",roughness:0.6}),W),ye=new Ht(Co,new ge({color:"#6a707c",roughness:0.5,metalness:0.4}),W),J=new mn(1,1);J.translate(0.5,0.5,0);let ae=new Ht(J,new ge({color:"#f6f2e8",roughness:0.85,side:Un}),W),me=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],Te=Math.cos(g.ang),et=Math.sin(g.ang);for(let je=0;je<W;je++){let Rt=je<W*0.7,le=(R()*2-1)*g.hw*0.92,be=Rt?g.hd-9-R()*16:(R()*2-1)*g.hd*0.72,bt=g.cxr+le*Te-be*et,_t=g.cyr+le*et+be*Te,vt=6.5+R()*8,tn=Rt?-g.ang+(R()-0.5)*0.25:R()*Math.PI*2;at.position.set(bt,0.55,_t),at.rotation.set(0,tn,0),at.scale.set(vt,1.15,2.4+R()*0.9),at.updateMatrix(),ne.setMatrixAt(je,at.matrix),ne.setColorAt(je,new Ce(me[je%me.length])),at.position.y=1.45,at.scale.set(vt*0.42,0.95,1.9),at.updateMatrix(),ie.setMatrixAt(je,at.matrix);let jt=6+R()*5;at.position.y=1+jt/2,at.scale.set(0.16,jt,0.16),at.updateMatrix(),ye.setMatrixAt(je,at.matrix),at.position.y=1.2,at.scale.set(vt*0.34,jt*0.82,1),at.updateMatrix(),ae.setMatrixAt(je,at.matrix)}U.add(ne,ie,ye,ae),w.add(U),Sn.boats=U}}if(z.nearBuildings){let g=z.nearBuildings,v=(Z)=>an((W,U)=>{W.fillStyle=Z===2?"#dfe5ea":"#ece9e2",W.fillRect(0,0,U,U);for(let ie=0;ie<7000;ie++)W.fillStyle=ie%2?"rgba(90,84,72,0.10)":"rgba(255,255,252,0.14)",W.fillRect(R()*U,R()*U,2.4,2);let ne=(ie,ye,J,ae)=>{let me=R()>0.96;W.fillStyle=me?"#e3c184":["#46586a","#3c4e60","#5a6e80","#425466","#6b7f8e"][Math.floor(R()*5)],W.fillRect(ie,ye,J,ae),W.fillStyle="rgba(255,255,255,0.30)",W.fillRect(ie,ye,J,Math.max(3,ae*0.16)),W.fillStyle="rgba(24,32,42,0.45)",W.fillRect(ie+J/2-1.5,ye,3,ae)};if(Z===0){W.fillStyle="rgba(96,90,78,0.35)";for(let ie=0;ie<=7;ie++)W.fillRect(0,ie*U/7.6,U,3);for(let ie=0;ie<7;ie++)for(let ye=0;ye<6;ye++){let J=26+ye*78,ae=24+ie*64;W.fillStyle="#f4f1e8",W.fillRect(J-4,ae-4,52,42),ne(J,ae,44,34)}}else if(Z===1)for(let ie=0;ie<5;ie++){let ye=30+ie*96;W.fillStyle="rgba(96,90,78,0.30)",W.fillRect(ye-10,0,5,U);for(let J=0;J<7;J++){let ae=22+J*64;ne(ye,ae,58,40),W.fillStyle="rgba(70,66,58,0.55)",W.fillRect(ye-6,ae+44,70,6)}}else{for(let ie=0;ie<8;ie++)for(let ye=0;ye<6;ye++)ne(10+ye*84,12+ie*58,74,48);W.fillStyle="rgba(38,44,52,0.65)";for(let ie=0;ie<=6;ie++)W.fillRect(6+ie*84,0,5,U);for(let ie=0;ie<=8;ie++)W.fillRect(0,8+ie*58,U,4)}W.fillStyle="rgba(64,60,52,0.85)",W.fillRect(0,0,U,12),W.fillStyle="rgba(255,255,255,0.28)",W.fillRect(0,12,U,4),W.fillStyle="rgba(52,50,46,0.88)",W.fillRect(0,U-44,U,44),W.fillStyle="rgba(190,205,218,0.75)";for(let ie=0;ie<5;ie++)W.fillRect(34+ie*100,U-36,44,30)},1,512),T=[0,1,2].map((Z)=>{let W=v(Z),U=new ge({map:W,roughness:Z===2?0.5:0.88,metalness:Z===2?0.1:0,emissive:new Ce("#ffd98a"),emissiveMap:W,emissiveIntensity:0.01});return yt.push(U),U}),N=g.stepM/Cr,k=Math.max(2,Math.round(N/i.total*j)),te=[];for(let Z=0;Z<j;Z+=k)for(let W of[-1,1]){if(Ir(Z,W)||R()>0.68)continue;let U=13+R()*14,ne=12+R()*11,ie=(g.h[0]+R()*(g.h[1]-g.h[0]))*(0.42+R()*0.18);for(let ye of[50,60,72,86]){let J=W*ye,[ae,me]=ce(Z,J);if(!nt(Z,J,U/2,-ne/2,ne/2,20))continue;if(ee(ae,me,Math.max(U,ne)/2)||_e(ae,me,Math.max(U,ne)/2))continue;if(!Pr(ae,me,Math.max(U,ne)/2))continue;te.push({x:ae,y:me,base:Xi(Z,ye,ae,me),rotY:-xe(Z)+(R()-0.5)*0.2,w:U,h:ie,d:ne,kind:Math.floor(R()*3)});break}}if(te.length>0){for(let W=0;W<3;W++){let U=te.filter((ie)=>ie.kind===W);if(U.length===0)continue;let ne=new Ht(Xn,T[W],U.length);U.forEach((ie,ye)=>{at.position.set(ie.x,ie.base+ie.h/2,ie.y),at.rotation.set(0,ie.rotY,0),at.scale.set(ie.w,ie.h,ie.d),at.updateMatrix(),ne.setMatrixAt(ye,at.matrix);let J=new Ce(g.palette[Math.floor(R()*g.palette.length)]).multiplyScalar(0.86+R()*0.2);if(W===2)J.lerp(new Ce("#b9c9d6"),0.55);else if(R()<0.22)J.lerp(new Ce("#c9d4de"),0.5);ne.setColorAt(ye,J)}),ne.castShadow=!1,ne.receiveShadow=!0,w.add(ne)}let Z=new Ht(Xn,new ge({color:"#ffffff",roughness:0.92}),te.length*2);te.forEach((W,U)=>{let ne=0.42+U*37%10*0.022;at.rotation.set(0,W.rotY,0),at.position.set(W.x,W.base+W.h+0.28,W.y),at.scale.set(W.w*1.01,0.56,W.d*1.01),at.updateMatrix(),Z.setMatrixAt(U*2,at.matrix),Z.setColorAt(U*2,new Ce(ne,ne*0.98,ne*0.94));let ie=Math.sin(U*12.9898)*W.w*0.22,ye=Math.cos(U*7.233)*W.d*0.22;at.position.set(W.x+ie*Math.cos(W.rotY)+ye*Math.sin(W.rotY),W.base+W.h+1.1,W.y-ie*Math.sin(W.rotY)+ye*Math.cos(W.rotY)),at.scale.set(W.w*0.34,1.7,W.d*0.36),at.updateMatrix(),Z.setMatrixAt(U*2+1,at.matrix),Z.setColorAt(U*2+1,new Ce(ne*1.12,ne*1.1,ne*1.05))}),Z.receiveShadow=!0,w.add(Z)}}if(z.landmark==="ferris"){let g=Oo([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??Oo([0.3,0.55,0.78],[58,70],26);if(g){let v=g.offAbs>=70?25:19,T=v+4.5,N=new Lt,k=new ge({color:"#d8dde4",roughness:0.4,metalness:0.55}),te=new ge({color:"#c8102e",roughness:0.5});for(let me of[-3.2,3.2])No([-v*0.58,0,me],[0,T,0],0.42,k,N),No([v*0.58,0,me],[0,T,0],0.42,k,N),No([-v*0.4,T*0.42,me],[v*0.4,T*0.42,me],0.18,k,N);let Z=new oe(new ke(v*1.5,0.7,11),new ge({color:"#8f8c82",roughness:0.95}));Z.position.y=0.35,Z.receiveShadow=!0,N.add(Z);let W=new oe(new ke(5,3,4),te);W.position.set(v*0.62,1.5,5.5),W.castShadow=p!=="low",N.add(W);let U=new Lt;U.position.y=T;let ne=new oe(new ai(v,0.34,8,48),k);ne.castShadow=p!=="low",U.add(ne);let ie=new oe(new ai(v*0.7,0.2,8,40),k);U.add(ie);for(let me=0;me<12;me++){let Te=me/12*Math.PI*2;No([0,0,0],[Math.cos(Te)*v,Math.sin(Te)*v,0],0.13,k,U)}let ye=new oe(new ln(1.5,1.5,7.6,14),te);ye.rotation.x=Math.PI/2,U.add(ye),N.add(U);let J=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],ae=p==="low"?10:16;for(let me=0;me<ae;me++){let Te=new oe(new ke(3.1,2.7,3.1),new ge({color:J[me%J.length],roughness:0.5,emissive:new Ce("#ffd98a"),emissiveIntensity:0.12}));Te.castShadow=p!=="low",N.add(Te),Sn.cabins.push({m:Te,ph:me/ae*Math.PI*2})}N.position.set(g.x,Xi(g.idx,g.offAbs,g.x,g.y),g.y),N.rotation.y=g.side>0?-xe(g.idx):Math.PI-xe(g.idx),w.add(N),Sn.ferrisWheel=U,Sn.ferrisR=v,Sn.ferrisHubY=T}}else if(z.landmark==="hangars"){if(V){let k=V,te=an((U,ne)=>{U.fillStyle="#3c3c44",U.fillRect(0,0,ne,ne);for(let ie=0;ie<5000;ie++){let ye=48+Math.floor(R()*36);U.fillStyle=`rgb(${ye},${ye},${ye+5})`,U.fillRect(R()*ne,R()*ne,2,2)}U.fillStyle="#e8e4da",U.fillRect(0,6,ne,5),U.fillRect(0,ne-11,ne,5);for(let ie=8;ie<ne;ie+=42)U.fillRect(ie,ne/2-3,24,6);for(let ie=0;ie<6;ie++)U.fillRect(10,18+ie*36,34,14)},1,256);te.repeat.set(Math.max(3,k.hw/60),1);let Z=new oe(new mn(k.hw*2,k.hd*2),new ge({map:te,roughness:0.95}));Z.rotation.set(-Math.PI/2,0,0);let W=new Lt;W.add(Z),W.position.set(k.cxr,0.06,k.cyr),W.rotation.y=-k.ang,Z.receiveShadow=!0,w.add(W)}let g=new ge({color:"#7c828c",roughness:0.75,metalness:0.25}),v=new ge({color:"#5d646e",roughness:0.65,metalness:0.35}),T=new ge({color:"#3a4048",roughness:0.7,metalness:0.3}),N=0;for(let k of[0.16,0.38,0.6,0.82]){if(N>=3)break;let te=Oo([k],[118,145,175,98],30);if(!te)continue;let Z=new Lt,W=new oe(new ke(36,7,27),g);W.position.y=3.5,W.castShadow=p!=="low",W.receiveShadow=!0,Z.add(W);let U=new oe(new ln(13.5,13.5,36,16),v);U.rotation.z=Math.PI/2,U.scale.set(1,1,0.52),U.position.y=6.4,U.castShadow=p!=="low",Z.add(U);let ne=new oe(new ke(26,6.4,0.4),T);ne.position.set(0,3.2,-13.6),Z.add(ne);for(let ie=-2;ie<=2;ie++){let ye=new oe(new ke(0.35,6.4,0.5),g);ye.position.set(ie*5.2,3.2,-13.65),Z.add(ye)}if(Z.position.set(te.x,Xi(te.idx,te.offAbs,te.x,te.y),te.y),Z.rotation.y=-xe(te.idx)+(te.side>0?0:Math.PI),w.add(Z),N++,N===1){let ie=new Lt,ye=new oe(new ke(4.2,17,4.2),g);ye.position.y=8.5,ye.castShadow=p!=="low",ie.add(ye);let J=new oe(new ke(7.5,3.2,7.5),new ge({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new Ce("#ffd98a"),emissiveIntensity:0.3}));J.position.y=18.6,ie.add(J);let ae=new oe(new ke(8.4,0.5,8.4),v);if(ae.position.y=20.4,ie.add(ae),ie.position.set(te.x+30,Xi(te.idx,te.offAbs,te.x,te.y),te.y+14),rt(ie.position.x,ie.position.z,42)>=41&&!ee(ie.position.x,ie.position.z,8))w.add(ie)}}}else if(z.landmark==="banking"){let g=Oo([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let v=new Lt,T=new ge({color:"#8a877e",roughness:0.95}),N=new ge({color:"#6e6b62",roughness:0.95}),k=p==="low"?16:26,te=58,Z=new Ht(Xn,T,k),W=new Ht(Xn,new ge({color:"#c8102e",roughness:0.7}),k);for(let U=0;U<k;U++){let ne=-1.05+U/(k-1)*2.1,ie=Math.sin(ne)*58,ye=(Math.cos(ne)-1)*58,J=5.5+Math.cos(ne*0.8)*1.6;if(at.position.set(ie,J,ye),at.rotation.order="YXZ",at.rotation.set(0,-ne,0.52),at.scale.set(121.80000000000001/k+0.6,0.85,13.5),at.updateMatrix(),Z.setMatrixAt(U,at.matrix),at.position.set(ie-Math.cos(ne)*5.4,J+3.1,ye+Math.sin(ne)*5.4),at.scale.set(121.80000000000001/k+0.6,0.7,0.8),at.updateMatrix(),W.setMatrixAt(U,at.matrix),U%4===0){let ae=new oe(new ke(1.6,J,1.6),N);ae.position.set(ie,J/2-0.4,ye),v.add(ae)}}at.rotation.order="XYZ",Z.castShadow=p!=="low",Z.receiveShadow=!0,v.add(Z,W),v.position.set(g.x,Xi(g.idx,g.offAbs,g.x,g.y),g.y),v.rotation.y=-xe(g.idx)+(g.side>0?0:Math.PI),w.add(v)}}else if(z.landmark==="dunes"){let g=Math.round(95*Cr),v=new Ht(new hs(1,12,8),new ge({color:"#ffffff",roughness:1}),g),T=0;for(let N=0;N<g*9&&T<g;N++){let k=Math.floor(R()*j),te=R()>0.5?1:-1;if(Ir(k,te))continue;let Z=34+R()*85,[W,U]=ce(k,te*Z),ne=7+R()*11,ie=5+R()*8;if(rt(W,U,40)<16.5+Math.max(ne,ie)*0.8)continue;if(ee(W,U,2)||!Pr(W,U,ne))continue;let ye=1.6+R()*3.2;at.position.set(W,Xi(k,Z,W,U)-ye*0.32,U),at.rotation.set(0,R()*Math.PI,0),at.scale.set(ne,ye,ie),at.updateMatrix(),v.setMatrixAt(T,at.matrix),v.setColorAt(T,new Ce(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][T%4])),T++}v.count=T,v.receiveShadow=!0,w.add(v)}if(z.palms>0){let g=Math.round(z.palms*Cr),v=an((Z,W)=>{Z.clearRect(0,0,W,W),Z.strokeStyle="#3c7038",Z.lineWidth=5,Z.beginPath(),Z.moveTo(4,W/2),Z.lineTo(W-4,W/2),Z.stroke(),Z.lineWidth=3;for(let U=14;U<W-6;U+=11){let ne=34*(1-U/(W*1.5));Z.strokeStyle=U%22?"#478544":"#356b34",Z.beginPath(),Z.moveTo(U,W/2),Z.lineTo(U+16,W/2-ne),Z.stroke(),Z.beginPath(),Z.moveTo(U,W/2),Z.lineTo(U+16,W/2+ne),Z.stroke()}});v.repeat.set(1,1);let T=new mn(4.4,1.5);T.translate(2.2,0,0);let N=new Ht(new ln(0.16,0.3,1,7),new ge({color:"#8a7256",roughness:1}),g),k=new Ht(T,new ge({map:v,alphaTest:0.35,side:Un,roughness:1}),g*7),te=0;for(let Z=0;Z<g*12&&te<g;Z++){let W=Math.floor(R()*j),U=R()>0.5?1:-1;if(Ir(W,U))continue;let ne=23+R()*58,[ie,ye]=ce(W,U*ne);if(rt(ie,ye,21)<20.5||ee(ie,ye,1)||!Pr(ie,ye,3))continue;let J=6.5+R()*4.5,ae=0.06+R()*0.14,me=R()*Math.PI*2,Te=Xi(W,ne,ie,ye);at.position.set(ie,Te+J/2,ye),at.rotation.order="YXZ",at.rotation.set(0,me,ae),at.scale.set(1,J,1),at.updateMatrix(),N.setMatrixAt(te,at.matrix);let et=ie-Math.sin(ae)*(J/2)*Math.cos(me)*2*0.5,je=ye+Math.sin(ae)*(J/2)*Math.sin(me)*2*0.5,Rt=Te+Math.cos(ae)*J;for(let le=0;le<7;le++){at.position.set(et,Rt,je),at.rotation.set(0,me+le/7*Math.PI*2+R()*0.3,-0.38-R()*0.3);let be=0.85+R()*0.45;at.scale.set(be,be,be),at.updateMatrix(),k.setMatrixAt(te*7+le,at.matrix)}te++}at.rotation.order="XYZ",N.count=te,k.count=te*7,N.castShadow=p==="high",w.add(N,k)}if(z.cactus){let g=Math.round(70*Cr),v=new ge({color:"#ffffff",roughness:0.9}),T=new Ht(new Mr(0.42,1,3,8),v,g),N=new Ht(new Mr(0.26,1,3,8),v,g*2),k=0;for(let te=0;te<g*12&&k<g;te++){let Z=Math.floor(R()*j),W=R()>0.5?1:-1;if(Ir(Z,W))continue;let U=24+R()*72,[ne,ie]=ce(Z,W*U);if(rt(ne,ie,21)<20.5||ee(ne,ie,1)||!Pr(ne,ie,3))continue;let ye=2.2+R()*2.6,J=R()*Math.PI*2,ae=Xi(Z,U,ne,ie),me=new Ce(["#3e7038","#478544","#356b34","#528c44"][k%4]);at.position.set(ne,ae+ye/2,ie),at.rotation.set(0,J,0),at.scale.set(1,ye/1.84,1),at.updateMatrix(),T.setMatrixAt(k,at.matrix),T.setColorAt(k,me);for(let Te=0;Te<2;Te++){let et=Te===0?1:-1,je=ne+Math.cos(J)*et*0.72,Rt=ie-Math.sin(J)*et*0.72;at.position.set(je,ae+ye*(0.52+Te*0.16),Rt),at.scale.set(1,ye*0.42/1.52,1),at.updateMatrix(),N.setMatrixAt(k*2+Te,at.matrix),N.setColorAt(k*2+Te,me)}k++}T.count=k,N.count=k*2,T.castShadow=p==="high",w.add(T,N)}let Uo=Math.round((p==="low"?170:p==="medium"?300:430)*z.treeDensity*(m?0.55:1)),sp=an((g,v)=>{g.fillStyle="#6b4a2e",g.fillRect(0,0,v,v);for(let T=0;T<260;T++){let N=R()*v;g.strokeStyle=["rgba(40,26,14,0.65)","rgba(140,102,64,0.55)","rgba(90,62,36,0.6)"][T%3],g.lineWidth=1.5+R()*3,g.beginPath(),g.moveTo(N,0),g.bezierCurveTo(N+(R()-0.5)*22,v*0.33,N+(R()-0.5)*22,v*0.66,N+(R()-0.5)*14,v),g.stroke()}},2,256),_h=an((g,v)=>{g.fillStyle="#ffffff",g.fillRect(0,0,v,v);for(let T=0;T<22000;T++)g.fillStyle=["rgba(18,55,22,0.55)","rgba(45,105,42,0.5)","rgba(95,155,70,0.42)","rgba(150,190,105,0.32)"][T%4],g.beginPath(),g.ellipse(R()*v,R()*v,2.6,1.5,R()*3,0,7),g.fill()},3,512),ml=new wo(2.15,1);{let g=ml.attributes.position,v=new B;for(let T=0;T<g.count;T++){v.fromBufferAttribute(g,T);let N=1+(Math.sin(v.x*4.1+v.y*3.3)+Math.cos(v.z*4.7))*0.09;v.multiplyScalar(N),g.setXYZ(T,v.x,v.y,v.z)}ml.computeVertexNormals()}let Ho=new Ht(new ln(0.16,0.34,3.2,7),new ge({color:"#ffffff",map:sp,roughness:1}),Uo),Lr=new Ht(ml,new ge({color:"#ffffff",map:_h,roughness:1,flatShading:!0}),Uo),Fr=new Ht(new wo(1.45,1),new ge({color:"#ffffff",map:_h,roughness:1,flatShading:!0}),Uo),ft=new Wt,ci=0,xh=z.canopy;for(let g=0;g<Uo;g++){let v=0,T=0,N=0,k=!1;for(let J=0;J<14&&!k;J++){N=Math.floor(R()*j);let ae=(R()>0.5?1:-1)*(z.treeOff[0]+8+R()*Math.max(10,z.treeOff[1]-z.treeOff[0]));[v,T]=ce(N,ae),k=rt(v,T,24)>=23&&!ee(v,T,2)&&!_e(v,T,2)}if(!k)continue;let te=(0.75+R()*0.8)*z.treeH,Z=Ge(N,40),W=R()>z.pineShare,U=R()*Math.PI;ft.position.set(v,Z+1.5*te,T),ft.scale.set(te,te,te),ft.rotation.set(0,U,0),ft.updateMatrix(),Ho.setMatrixAt(ci,ft.matrix),Ho.setColorAt(ci,new Ce(["#7a4a28","#8a5a30","#6b3f22"][ci%3]));let ne=new Ce(xh[Math.floor(R()*xh.length)]),ie=W?1.3:1;ft.position.set(v,Z+4.6*te,T),ft.scale.set(te*ie,te*(W?0.82:1),te*ie),ft.updateMatrix(),Lr.setMatrixAt(ci,ft.matrix),Lr.setColorAt(ci,ne);let ye=Z+(W?6.9:7.7)*te;ft.position.set(v,ye,T),ft.scale.set(te*ie*0.92,te*(W?0.8:1),te*ie*0.92),ft.updateMatrix(),Fr.setMatrixAt(ci,ft.matrix),Fr.setColorAt(ci,ne.clone().multiplyScalar(1.16)),ci++}Ho.count=ci,Lr.count=ci,Fr.count=ci,Lr.castShadow=p!=="low",Fr.castShadow=p!=="low";let Bo=new Lt;Bo.add(Ho),Bo.add(Lr),Bo.add(Fr),w.add(Bo);let Mh=new ge({color:"#2a2a33",emissive:new Ce("#dfeaff"),emissiveIntensity:0}),vh=z.floodCount,ti=[];for(let g=0;g<vh;g++){let v=Math.floor(g/vh*j),T=g%2?1:-1;for(let N of[T,-T]){let k=!1;for(let te of[19.5,23,27]){let[Z,W]=ce(v,N*te);if(rt(Z,W,18)<17.5)continue;ti.push({idx:v,x:Z,y:W,side:N}),k=!0;break}if(k)break}}let ko=new Ht(new ln(0.16,0.22,15,6),_s,Math.max(1,ti.length)),gl=new Ht(new ke(2.6,1.1,0.35),Mh,Math.max(1,ti.length));ti.forEach((g,v)=>{ft.position.set(g.x,Ge(g.idx,20)+z.floodH/2,g.y),ft.scale.set(1,z.floodH/15,1),ft.rotation.set(0,-xe(g.idx),0),ft.updateMatrix(),ko.setMatrixAt(v,ft.matrix),ft.position.y=Ge(g.idx,20)+z.floodH-0.4,ft.scale.set(1,1,1),ft.updateMatrix(),gl.setMatrixAt(v,ft.matrix)}),ko.count=ti.length,gl.count=ti.length,w.add(ko),w.add(gl);let bh=new bn({color:"#bcd8ff",transparent:!0,opacity:0,blending:Ha,depthWrite:!1}),zo=new Ht(new hs(2.6,12,8),bh,Math.max(1,ti.length)),Eh=new bn({color:"#9fc4ee",transparent:!0,opacity:0,blending:Ha,depthWrite:!1,side:Un}),Go=new Ht(new Za(11,1,14,1,!0),Eh,Math.max(1,ti.length));ti.forEach((g,v)=>{let T=Ge(g.idx,20);ft.position.set(g.x,T+z.floodH-0.4,g.y),ft.scale.set(1.5,0.62,1.5),ft.rotation.set(0,0,0),ft.updateMatrix(),zo.setMatrixAt(v,ft.matrix),ft.position.set(g.x,T+z.floodH/2,g.y),ft.scale.set(1,z.floodH,1),ft.updateMatrix(),Go.setMatrixAt(v,ft.matrix)}),zo.count=ti.length,Go.count=ti.length,zo.renderOrder=5,Go.renderOrder=4,w.add(zo),w.add(Go);let Dr=(g,v,T,N="#16161d",k="#f2f0ea")=>{let te=Math.floor(g*j)%j,Z=0,W=0,U=!1,ne=v;for(let Rt of[v,-v])if([Z,W]=ce(te,Rt),rt(Z,W,16)>=15){U=!0,ne=Rt;break}if(!U)return;let ie=Math.max(Ge(te,Math.abs(ne)),mt(te)-0.5),ye=xe(te),J=-Math.cos(ye)-Math.sin(ye)*Math.sign(ne)*-0.35,ae=-Math.sin(ye)+Math.cos(ye)*Math.sign(ne)*-0.35,me=Math.atan2(J,ae),Te=new Lt;for(let Rt of[-1.15,1.15]){let le=new oe(new ke(0.16,3.6,0.16),_s);le.position.set(Rt,1.8,-0.14),Te.add(le)}let et=new oe(new ke(3.5,1.85,0.12),new ge({color:"#22242c",roughness:0.6}));et.position.set(0,4.35,-0.07),et.castShadow=!0,Te.add(et);let je=ps(T,N,k,3.4,1.75);je.position.set(0,4.35,0.01),Te.add(je),Te.position.set(Z,ie,W),Te.rotation.y=me,w.add(Te)};Dr(0.3333333333333333,15.8,"S2"),Dr(0.6666666666666666,15.8,"S3"),Dr(0.995,15.8,"S1");let Sh=[...i.corners??[]].sort((g,v)=>g.apexKmh-v.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of Sh)for(let[v,T]of[[150,"150"],[100,"100"],[50,"50"]]){let N=Math.round(v/i.total*j);Dr(((g.i-N)%j+j)%j/j,-g.sign*15.8,T,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((v,T)=>{let N=i.drsZone?.[(T-1+j)%j];if(v&&!N&&T-g>j*0.1)g=T,Dr(T/j,15.8,"DRS","#0d3d24","#2fbf71")})}let wh=[];{let g=(J,ae,me)=>Ar.every(([Te,et,je])=>Math.hypot(Te-J,et-ae)>je+me),v=(J,ae)=>ae<0&&(J<j*0.1||J>j*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([J,ae],me)=>{let Te=Math.floor(J*j)%j;for(let et of[ae,-ae]){if(v(Te,et))continue;let je=!1;for(let Rt of[19.5,22.5,26]){let le=et*Rt,[be,bt]=ce(Te,le);if(!nt(Te,le,2.9,-1.4,1.4,16.8))continue;if(!g(be,bt,3))continue;let _t=new Lt,vt=new oe(new ke(3.1,2.4,2.7),new ge({color:"#7a766c",roughness:0.95}));vt.position.y=-0.9,_t.add(vt);let tn=new oe(new ke(2.8,2.35,2.4),new ge({color:"#e6e1d4",roughness:0.85}));tn.position.y=1.18,tn.castShadow=!0,_t.add(tn);let jt=new oe(new ke(2.5,0.85,0.14),new ge({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new Ce("#ffd98a"),emissiveIntensity:0.18}));jt.position.set(0,1.62,-1.22),_t.add(jt);let gn=new oe(new ke(3.3,0.22,2.9),new ge({color:"#e8641c",roughness:0.65}));gn.position.y=2.48,gn.castShadow=!0,_t.add(gn);let yn=ps(`M${me+1}`,"#16161d","#f47600",1.1,0.62);yn.rotation.y=Math.PI,yn.position.set(0,0.72,-1.24),_t.add(yn);let Zn=new oe(new ln(0.04,0.04,3.4,6),_s);Zn.position.set(1.7,1.7,-0.9),_t.add(Zn);let Zt=new oe(new mn(1.05,0.65),new ge({color:"#f47600",roughness:0.85,side:Un}));Zt.position.set(2.24,3.05,-0.9),Zt.rotation.y=0.4,_t.add(Zt),_t.position.set(be,Ge(Te,Rt),bt),_t.rotation.y=-xe(Te)+(le>0?0:Math.PI),w.add(_t),je=!0;break}if(je)break}});let N=an((J,ae)=>{J.fillStyle="#0d1017",J.fillRect(0,0,ae,ae),J.fillStyle="#e10600",J.fillRect(14,14,74,34),J.fillStyle="#ffffff",J.font="bold 24px sans-serif",J.textAlign="center",J.fillText("LIVE",51,39);let me=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let Te=0;Te<8;Te++)J.fillStyle="rgba(255,255,255,0.09)",J.fillRect(14,64+Te*22,118,17),J.fillStyle=me[Te],J.fillRect(14,64+Te*22,7,17),J.fillStyle="rgba(255,255,255,0.75)",J.fillRect(30,70+Te*22,52-Te*4,6);J.strokeStyle="#f2f0ea",J.lineWidth=5,J.beginPath(),J.moveTo(168,196),J.bezierCurveTo(160,120,210,66,238,96),J.bezierCurveTo(262,122,226,150,240,186),J.bezierCurveTo(248,208,196,216,168,196),J.stroke(),J.fillStyle="#e10600",J.beginPath(),J.arc(206,84,7,0,7),J.fill(),J.fillStyle="rgba(255,255,255,0.85)",J.font="bold 19px sans-serif",J.textAlign="left",J.fillText("F1 ANALYSIS",150,36)});for(let[J,ae]of[[0.17,1],[0.44,-1],[0.7,1]]){let me=Math.floor(J*j)%j;for(let Te of[ae,-ae]){if(v(me,Te))continue;let et=!1;for(let je of[27,31,36]){let Rt=Te*je,[le,be]=ce(me,Rt);if(!nt(me,Rt,4.8,-0.6,0.6,23))continue;if(!g(le,be,4))continue;let bt=new Lt;for(let gn of[-3.4,3.4]){let yn=new oe(new ke(0.42,8.6,0.42),_s);yn.position.set(gn,2.6,0.5),yn.castShadow=!0,bt.add(yn)}let _t=new ge({map:N,roughness:0.4,emissive:new Ce("#ffffff"),emissiveMap:N,emissiveIntensity:0.5});wh.push(_t);let vt=new ge({color:"#16181f",roughness:0.6}),tn=new oe(new ke(9.4,5.3,0.4),[vt,vt,vt,vt,vt,_t]);tn.position.y=7.4,tn.castShadow=!0,bt.add(tn);let jt=ps("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);jt.rotation.y=Math.PI,jt.position.set(0,4.35,-0.24),bt.add(jt),bt.position.set(le,Ge(me,je),be),bt.rotation.y=-xe(me)+(Rt>0?0:Math.PI),w.add(bt),et=!0;break}if(et)break}}let te=Math.max(2,Math.round((p==="low"?30:20)/i.total*j)),Z=[];for(let J=0;J<j;J+=te)for(let ae of[-1,1]){if(!z.hedge||v(J,ae)||R()>0.62)continue;let[me,Te]=ce(J,ae*17.6),et=xe(J);if(rt(me,Te,18)<16.4)continue;if(rt(me+Math.cos(et)*7.5,Te+Math.sin(et)*7.5,18)<15.9)continue;if(rt(me-Math.cos(et)*7.5,Te-Math.sin(et)*7.5,18)<15.9)continue;if(!g(me,Te,-4))continue;Z.push({idx:J,x:me,y:Te})}let W=new Ht(new hs(1,10,7),new ge({color:"#ffffff",roughness:1}),Math.max(1,Z.length));Z.forEach((J,ae)=>{ft.position.set(J.x,Ge(J.idx,17.6)+0.62,J.y),ft.rotation.set(0,-xe(J.idx),0),ft.scale.set(5.4+R()*2.2,0.95+R()*0.4,1.15+R()*0.4),ft.updateMatrix(),W.setMatrixAt(ae,ft.matrix),W.setColorAt(ae,new Ce(z.hedgeCols[ae%z.hedgeCols.length]))}),W.count=Z.length,W.castShadow=p!=="low",W.receiveShadow=!0,w.add(W);let U=Math.round((p==="low"?85:210)*(z.hedge?1:0.7)),ne=new Ht(new So(1,18),new ge({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),U),ie=0;for(let J=0;J<U*5&&ie<U;J++){let ae=Math.floor(R()*j),me=19+R()*52,[Te,et]=ce(ae,(R()>0.5?1:-1)*me),je=3+R()*6,Rt=2.2+R()*4.5;if(rt(Te,et,30)<15.4+Math.max(je,Rt))continue;if(ee(Te,et,Math.max(je,Rt))||_e(Te,et,Math.max(je,Rt)))continue;ft.position.set(Te,Ge(ae,me)+0.05,et),ft.rotation.set(-Math.PI/2,0,R()*Math.PI),ft.scale.set(je,Rt,1),ft.updateMatrix(),ne.setMatrixAt(ie,ft.matrix),ne.setColorAt(ie,new Ce(z.patchCols[ie%z.patchCols.length])),ie++}ne.count=ie,ne.renderOrder=1,w.add(ne);let ye=an((J,ae)=>{J.clearRect(0,0,ae,ae);for(let me=0;me<110;me++){let Te=ae*(0.14+R()*0.72),et=(R()-0.5)*ae*0.34,je=ae*(0.06+R()*0.4);J.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][me%5],J.lineWidth=3,J.beginPath(),J.moveTo(Te,ae),J.quadraticCurveTo(Te+et*0.3,ae*0.6,Te+et,je),J.stroke()}for(let me=0;me<16;me++)J.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][me%3],J.beginPath(),J.arc(ae*(0.16+R()*0.68),ae*(0.18+R()*0.42),3.2,0,7),J.fill()});ye.repeat.set(1,1);{let J=Math.round((p==="low"?500:p==="medium"?550:950)*z.tuftMul*(m?0.4:1)),ae=new mn(1.15,0.62);ae.translate(0,0.31,0);let me=new ge({map:ye,alphaTest:0.42,side:Un,roughness:1}),Te=new Ht(ae,me,J),et=new Ht(ae,me,J),je=z.tuftTint,Rt=0;for(let le=0;le<J*6&&Rt<J;le++){let be=Math.floor(R()*j),bt=R()>0.5?1:-1;if(v(be,bt))continue;let _t=15.6+R()*20,[vt,tn]=ce(be,bt*_t);if(rt(vt,tn,17)<15.1)continue;if(ee(vt,tn,1)||_e(vt,tn,1))continue;if(!g(vt,tn,2))continue;let jt=Math.max(Ge(be,_t),ot(vt,tn,_t))-0.04,gn=0.9+R()*0.8,yn=R()*Math.PI,Zn=new Ce(je[Math.floor(R()*je.length)]);for(let[Zt,rn]of[[Te,0],[et,Math.PI/2]])ft.position.set(vt,jt,tn),ft.rotation.set(0,yn+rn,0),ft.scale.set(gn,0.7+R()*0.45,gn),ft.updateMatrix(),Zt.setMatrixAt(Rt,ft.matrix),Zt.setColorAt(Rt,Zn);Rt++}Te.count=Rt,et.count=Rt,Te.receiveShadow=!0,et.receiveShadow=!0,w.add(Te),w.add(et)}{let J=p==="low"?70:130,ae=new Ht(new So(1,20),new ge({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),J),me=0;for(let Te=0;Te<J*7&&me<J;Te++){let et=Math.floor(R()*j),je=34+R()*72,[Rt,le]=ce(et,(R()>0.5?1:-1)*je),be=16+R()*19,bt=3+R()*2.4,_t=rt(Rt,le,90);if(_t<16+be/2)continue;if(ee(Rt,le,be/2)||_e(Rt,le,be/2))continue;if(!g(Rt,le,0))continue;let vt=Math.max(Ge(et,je),ot(Rt,le,_t))-0.02;ft.position.set(Rt,vt+0.05,le),ft.rotation.set(-Math.PI/2,0,R()*Math.PI),ft.scale.set(be/2,bt/2,1),ft.updateMatrix(),ae.setMatrixAt(me,ft.matrix),ae.setColorAt(me,new Ce(z.stripCols[me%z.stripCols.length])),me++}ae.count=me,ae.renderOrder=1,w.add(ae)}}let yl=Math.round((p==="low"?350:p==="medium"?650:1100)*C),Wo=new Float32Array(yl*3);for(let g=0;g<yl;g++)Wo[g*3]=(R()-0.5)*100,Wo[g*3+1]=R()*36,Wo[g*3+2]=(R()-0.5)*100;let _l=new qt;_l.setAttribute("position",new Jt(Wo,3));let Vo=new Hi(_l,new Ui({color:"#bcd2e8",size:0.32,transparent:!0,opacity:0.5}));Vo.visible=!1,w.add(Vo);let Nr=Math.round(260*C),Mi=new Float32Array(Nr*3),Xo=new Float32Array(Nr*3),Or=new Float32Array(Nr);Mi.fill(-999);let xl=new qt;xl.setAttribute("position",new Jt(Mi,3));let Ml=new Ui({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),rp=new Hi(xl,Ml);w.add(rp);let Ur=Math.round(160*C),vi=new Float32Array(Ur*3),zs=new Float32Array(Ur*3),Hr=new Float32Array(Ur);vi.fill(-999);let vl=new qt;vl.setAttribute("position",new Jt(vi,3));let op=new Hi(vl,new Ui({color:"#ffb347",size:0.16,transparent:!0,opacity:0.95,depthWrite:!1,blending:Ha}));w.add(op);let bl=0,ap=(g,v,T,N,k,te)=>{let Z=bl;bl=(bl+1)%Ur,vi.set([g,v,T],Z*3),zs.set([N,k,te],Z*3),Hr[Z]=0.45+Math.random()*0.3},Br=Math.round(420*C),bi=new Float32Array(Br*3),Ei=new Float32Array(Br*3),kr=new Float32Array(Br);bi.fill(-999);let El=new qt;El.setAttribute("position",new Jt(bi,3));let lp=new Ui({color:"#d7e6f2",size:2.7,transparent:!0,opacity:0.26,depthWrite:!1}),Th=new Hi(El,lp);Th.renderOrder=3,w.add(Th);let Sl=0,Rh=(g,v,T,N,k,te)=>{let Z=Sl;Sl=(Sl+1)%Br,bi.set([g,v,T],Z*3),Ei.set([N,k,te],Z*3),kr[Z]=0.8+Math.random()*0.7},wl=0,Ah=(g,v,T,N,k,te)=>{let Z=wl;wl=(wl+1)%Nr,Mi.set([g,v,T],Z*3),Xo.set([N,k,te],Z*3),Or[Z]=0.9},Tl=240,Gs=new Ht(new mn(2.4,0.42),new bn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),Tl);Gs.rotation.x=0;let Rl=0,Al=0;for(let g=0;g<Tl;g++)ft.position.set(0,-10,0),ft.scale.set(1,1,1),ft.rotation.set(-Math.PI/2,0,0),ft.updateMatrix(),Gs.setMatrixAt(g,ft.matrix);w.add(Gs);let zt=il(h.current.design.body,h.current.design.stripe,h.current.design.wing,!1,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic",h.current.design.driver??ep);w.add(zt.group);let qn=null,Yi=new Lt,Ch=[];for(let g=0;g<8;g++){let v=new oe(new Mr(0.26,0.85,3,8),new ge({color:g%2?"#23232c":"#c8102e",roughness:0.8}));v.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),v.castShadow=!0,Yi.add(v),Ch.push(v);let T=new oe(new ln(0.36,0.36,0.5,14),new ge({color:"#0b0b0d",roughness:0.95}));T.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),Yi.add(T)}Yi.visible=!1,w.add(Yi);let Cl=new xn(50,3.8,0.3,900),hi=il("#2e7fd9","#bfe0ff","#1d4e79",!0,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic");hi.group.visible=!1,w.add(hi.group);let Pl=new Map,Il=!1,Ph=[],cp={leafsDark:{color:z.leafDark,map:null},leafsGreen:{color:z.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Ih=(g)=>{let v=g.clone(),T=cp[v.name];if(T?.color)v.color.set(T.color);if(T&&T.map===null)v.map=null;if(T?.emissive)v.emissive.set(T.emissive),v.emissiveIntensity=0,Ph.push(v);if(v.name==="net")v.alphaTest=0.3,v.side=Un,v.depthWrite=!0;return v.roughness=Math.max(v.roughness,0.85),v.metalness=0,v},Ws=(g,v,T=!1)=>{if(v.length===0)return;g.updateMatrixWorld(!0);let N=new Gn().setFromObject(g),k=N.getCenter(new B),te=N.getSize(new B);g.traverse((Z)=>{let W=Z;if(!W.isMesh)return;let U=W.geometry.clone();U.applyMatrix4(W.matrixWorld),U.translate(-k.x,-N.min.y,-k.z);let ne=new Ht(U,Ih(W.material),v.length),ie=new At,ye=new Bn,J=new ri;if(v.forEach((ae,me)=>{if(J.set(0,ae.rotY,ae.flat?Math.PI/2:0),ye.setFromEuler(J),ie.compose(new B(ae.x,ae.y,ae.z),ye,new B(ae.scale[0]/te.x,ae.scale[1]/te.y,ae.scale[2]/te.z)),ne.setMatrixAt(me,ie),ae.tint)ne.setColorAt(me,new Ce(ae.tint))}),ne.castShadow=T,ne.receiveShadow=!0,ne.instanceMatrix.needsUpdate=!0,ne.instanceColor)ne.instanceColor.needsUpdate=!0;w.add(ne)})},jx=(g,v,T,N,k,te,Z)=>{let W=new Gn().setFromObject(g),U=W.getCenter(new B),ne=W.getSize(new B),ie=g.clone(!0);ie.traverse((J)=>{let ae=J;if(!ae.isMesh)return;ae.castShadow=!0,ae.receiveShadow=!0,ae.material=Ih(ae.material)});let ye=new Lt;return ie.position.set(-U.x,-W.min.y,-U.z),ye.add(ie),ye.scale.set(Z[0]/ne.x,Z[1]/ne.y,Z[2]/ne.z),ye.position.set(T,N,k),ye.rotation.y=te,v.add(ye),ye},Qx=(g,v)=>{if(!Ar.every(([Z,W,U])=>Math.hypot(Z-g,W-v)>U))return!1;let T=g-Mt[0],N=v-Mt[1],k=T*Math.cos(St)+N*Math.sin(St),te=-T*Math.sin(St)+N*Math.cos(St);if(Math.abs(k)<92&&te<-17&&te>-42)return!1;return Math.hypot(T,N)>55},hp=p==="low",up=new oh,dp=async(g)=>(await up.loadAsync(Hx(g))).scene;(async()=>{let g=[[Wf,(ne)=>Ws(ne,v)],[zf,(ne)=>Ws(ne,k.red)],[Gf,(ne)=>Ws(ne,k.white)],[Bf,(ne)=>Ws(ne,te)],[kf,(ne)=>Ws(ne,Z)],[Vf,(ne)=>{Ws(ne,W),ko.visible=!1}]],v=[],T=hp?14:9,N=Math.max(2,Math.round(T/i.total*j));for(let ne=0;ne<j;ne+=N)for(let ie of[-15.5,15.5]){if(ie<0&&(ne<j*0.045||ne>j*0.955))continue;let[ye,J]=ce(ne,ie),ae=xe(ne),me=(T+0.4)/2;if(rt(ye,J,16)<14.6)continue;if(rt(ye+Math.cos(ae)*me,J+Math.sin(ae)*me,16)<14.2)continue;if(rt(ye-Math.cos(ae)*me,J-Math.sin(ae)*me,16)<14.2)continue;v.push({x:ye,y:Ge(ne,15.5),z:J,rotY:-xe(ne),scale:[T+0.4,3,0.25]})}let k={red:[],white:[]},te=[],Z=[];for(let ne of Sh){let ie=-ne.sign,ye=Math.max(1,Math.round(4.2/i.total*j)),J=0;for(let ae=-9;ae<=9;ae++){let me=ne.i+ae*ye,[Te,et]=ce(me,ie*12.9);if(rt(Te,et,14)>=11.8)k[J++%2?"white":"red"].push({x:Te,y:Ge(me,12.9),z:et,rotY:-xe(me),scale:[4.3,0.55,0.45]})}for(let ae=-1;ae<=1;ae++){let me=ne.i+ae*Math.max(1,Math.round(7/i.total*j)),[Te,et]=ce(me,-ie*9.4);if(rt(Te,et,12)>=8.6)te.push({x:Te,y:Ge(me,9.4),z:et,rotY:R()*Math.PI,scale:[0.5,0.58,0.5]})}for(let ae=0;ae<5;ae++){let me=ne.i+(ae-2)*Math.max(1,Math.round(3.2/i.total*j)),[Te,et]=ce(me,ie*14.1);if(rt(Te,et,15)<12.6)continue;for(let je=0;je<3;je++)Z.push({x:Te,y:Ge(me,14.1)+0.21+je*0.42,z:et,rotY:R()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(ae+je)%3]})}}let W=ti.map((ne)=>({x:ne.x,y:Ge(ne.idx,20),z:ne.y,rotY:-xe(ne.idx)+(ne.side>0?Math.PI:0),scale:[2.4,z.floodH,1.3]})),U=await Promise.allSettled(g.map(async([ne,ie])=>{let ye=await dp(ne);if(!Il)ie(ye)}));if(!Il&&U.some((ne)=>ne.status==="fulfilled"))Ll=""})();let fp=(g,v)=>{let T=Kx[g];w.background=new Ce(v&&g==="day"?"#5d6b78":T.bg);let N={day:[z.skyTop,z.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[k,te]=N[g];if(wt.top.value.set(v&&g==="day"?"#54626e":k),wt.horizon.value.set(v&&g==="day"?"#93a1ab":te),g==="day"&&!v)wt.top.value.lerp(new Ce("#4a7fb5"),0.35),wt.horizon.value.lerp(new Ce("#d7e5ef"),0.45);if(Me.forEach((W,U)=>{W.opacity=(g==="night"?0.1:v?0.85:0.4)*(U===0?1:0.72),W.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":v?"#8b98a3":"#ffffff")}),g==="sunset")Qe.position.set(ze-1650,190,O+620),Qe.scale.set(760,760,1),Ke.color.set("#ff8a3c"),Ke.opacity=v?0.12:0.95;else if(g==="night")Qe.position.set(ze+1150,780,O-900),Qe.scale.set(240,240,1),Ke.color.set("#cfe0f4"),Ke.opacity=v?0.08:0.85;else Qe.position.set(ze+1250,640,O+700),Qe.scale.set(560,560,1),Ke.color.set("#fff3d0"),Ke.opacity=v?0.1:0.95;let Z={day:["#dfe8ff",z.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};H.color.set(v&&g==="day"?"#aebac4":Z[g][0]),H.groundColor.set(Z[g][1]);for(let W of wh)W.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;kn.roughness=v?g==="night"?0.16:0.34:g==="night"?0.55:0.96,kn.metalness=v?0.42:g==="night"?0.18:0.02,kn.color.set(v?"#8d939e":"#ffffff"),w.fog=new Ga(g==="day"&&!v?new Ce(z.fogDay):w.background,v?T.fog[0]*0.45:T.fog[0],v?T.fog[1]*0.52:T.fog[1]),H.intensity=T.hemi*(v?0.8:1),q.intensity=T.sun*(v?0.45:1),q.color.set(T.sunColor),b.toneMappingExposure=T.exposure,w.environmentIntensity=g==="day"?v?0.3:0.35:g==="sunset"?0.4:v?0.55:0.45,Mh.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:z.floodGlow>1.4?0.35:0)*z.floodGlow;for(let W of Ph)W.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;gt.emissiveIntensity=g==="day"?0.15:0.9,yh.emissiveIntensity=g==="day"?0.15:0.85,ht.emissiveIntensity=(g==="night"?0.5:g==="sunset"?0.22:0.01)*z.skylineGlow;for(let W of yt)W.emissiveIntensity=(g==="night"?0.42:g==="sunset"?0.18:0.008)*z.skylineGlow;if(F.intensity=g==="day"?v?0.12:0.18:g==="sunset"?0.14:0.07,F.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),X.intensity=(g==="night"?850:g==="sunset"?380:0)*z.floodGlow,bh.opacity=(g==="night"?0.22:g==="sunset"?0.12:0)*Math.min(1.4,z.floodGlow),Eh.opacity=(g==="night"?0.03:g==="sunset"?0.016:0)*Math.min(1.4,z.floodGlow),Do)Do.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},Ll="",Fl=()=>{let g=u.clientWidth||640,v=u.clientHeight||400;b.setSize(g,v,!1),P.aspect=g/v,P.updateProjectionMatrix()};if(Fl(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return b.render(w,P),b.domElement.toDataURL("image/png")}catch{return null}};let Lh=new ResizeObserver(Fl);Lh.observe(u);let xs=new B(ze,60,O+80),Pn={x:0,y:0,heading:0,init:!1},zr=new B(ze,1,O),Yo=0,Fh=0,qo=performance.now(),Dh="",Dl=0,Zo=0,Nl=0,Gr=0,Vs=0,Ko=0,Nh="",qi=0,Xs=1,$o=1,Jo=0,Oh=(g)=>{qi=g;let v=[_,Math.max(1.05,_-0.17),Math.max(0.9,_-0.32),Math.max(0.75,_-0.5)];E=Math.min(y,v[g]??_),b.setPixelRatio(Math.min(E,window.devicePixelRatio||1)),Fl();let T=x&&g<2;if(b.shadowMap.enabled!==T)b.shadowMap.enabled=T,q.castShadow=T,w.traverse((N)=>{let k=N.material;if(Array.isArray(k))k.forEach((te)=>{te.needsUpdate=!0});else if(k)k.needsUpdate=!0});Xs=[1,0.75,0.5,0.3][g]??1,$o=g===0?1:g===1?2:0,Ee.visible=g<3,Gs.visible=g<3},pp=new B,mp=new B,gp=new B,yp=new Set,Ol=(g)=>{let v=h.current;if(document.hidden||v.paused&&!v.photoMode){qo=g,Fh=window.setTimeout(()=>{Yo=requestAnimationFrame(Ol)},200);return}Yo=requestAnimationFrame(Ol);let T=v.fpsCap??(m?30:60);if(!v.photoMode&&g-qo<1000/T-2)return;let N=Math.min(0.05,Math.max(0,(g-qo)/1000));qo=g,Ko+=1;let k=v,te=k.timeOfDay??"day",Z=`${te}-${k.rain}`;if(Z!==Ll)Ll=Z,fp(te,k.rain);if(Sn.ferrisWheel){Sn.ferrisWheel.rotation.z+=N*0.055;let le=Sn.ferrisWheel.rotation.z;for(let be of Sn.cabins){let bt=le+be.ph;be.m.position.set(Math.cos(bt)*Sn.ferrisR,Sn.ferrisHubY+Math.sin(bt)*Sn.ferrisR-1.9,0)}}if(Sn.boats)Sn.boats.position.y=Math.sin(g/1400)*0.09;if(Sn.waterTex)Sn.waterTex.offset.x=g/90000%1,Sn.waterTex.offset.y=Math.sin(g/7000)*0.01;if(((k.quality??"auto")==="auto"||m||f)&&N>0&&!k.photoMode){if(Dl+=N,Zo+=1,Nl+=N,Nl>1&&Zo>8){let le=Zo/Dl,be=k.fpsCap??(m?30:60),bt=le<be*0.62;if(le<be*0.82){if(Vs=bt?2:Vs+1,Gr=0,Vs>=2&&qi<3&&g-Jo>3000)Vs=0,Jo=g,Oh(qi+1)}else if(le>be*0.97&&!f&&!m&&qi>0){if(Vs=0,Gr+=1,Gr>=6&&g-Jo>6000)Gr=0,Jo=g,Oh(qi-1)}else Vs=0,Gr=0;Dl=0,Zo=0,Nl=0}}{let le=k.racingLineLevel??"full",be=k.racingLine!==!1;if(se.visible=be&&le!=="braking",he.visible=be&&le==="braking",L.vertexColors=le!=="minimal",L.color.set(le==="minimal"?"#f2f0ea":"#ffffff"),L.opacity=le==="minimal"?0.38:0.78,le!==Dh)Dh=le,L.needsUpdate=!0}let U=s.current;if(U){let le=Math.hypot(U.vx,U.vy),be=U.arc!==void 0?ve(U.arc):tt(U.x,U.y),bt=Math.atan(Math.max(-0.12,Math.min(0.12,U.grade??Re(U.arc??0))));if(!Pn.init||Math.hypot(U.x-Pn.x,U.y-Pn.y)>6)Pn.x=U.x,Pn.y=U.y,Pn.heading=U.heading,Pn.init=!0;else{let Be=1-Math.exp(-N*34);Pn.x+=(U.x+U.vx*0.018-Pn.x)*Be,Pn.y+=(U.y+U.vy*0.018-Pn.y)*Be;let Ct=U.heading-Pn.heading;while(Ct>Math.PI)Ct-=2*Math.PI;while(Ct<-Math.PI)Ct+=2*Math.PI;Pn.heading+=Ct*Be}let{x:_t,y:vt,heading:tn}=Pn;zt.group.position.set(_t,be+0.05,vt),sl(zt.group,tn,bt,-(U.steer??0)*Math.min(0.05,le*0.0006));for(let Be of zt.frontWheels)Be.rotation.y=-(U.steer??0)*0.42;for(let Be of zt.extraFront)Be.rotation.y=-(U.steer??0)*0.42;for(let Be of zt.allWheels)Be.rotation.y+=le*N/0.36;zt.glbSpin+=le*N/0.35;for(let Be of zt.extraSpin)Be.rotation.z=-zt.glbSpin;for(let Be of zt.glbWheels){if(Be.front)Be.wrap.rotation.y=-(U.steer??0)*0.42;Be.node.rotation.x=zt.glbSpin}let jt=-(U.steer??0)*1.15;zt.steering.rotation.x=jt;for(let Be of zt.forearms){let Kt=Be.side*zt.wheelR*0.94,on=new B(zt.wheelCentre.x-0.06,zt.wheelCentre.y+0.035*Math.cos(jt)-Kt*Math.sin(jt),0.035*Math.sin(jt)+Kt*Math.cos(jt)),Ys=on.clone().sub(Be.elbow),$i=Math.max(0.05,Ys.length());Be.mesh.scale.set(0.047,$i,0.047),Be.mesh.position.copy(Be.elbow).add(on).multiplyScalar(0.5),Be.mesh.quaternion.setFromUnitVectors(new B(0,1,0),Ys.normalize())}zt.driverBody.visible=k.cameraMode!=="cockpit"||Boolean(k.photoMode);{let Be=k.dashRef?.current,Ct=Math.round(le*3.6),Kt=Be?.gear??"N",on=Be?.rpm??0,Ys=Be?.redline??13600,$i=Math.max(0,Math.min(1,on/Math.max(1,Ys)));if(zt.shiftLights.forEach((Ji,qs)=>{let Xt=$i>0.52+qs*0.048;Ji.emissiveIntensity+=((Xt?2.6:0.06)-Ji.emissiveIntensity)*Math.min(1,N*18)}),zt.dash){let Ji=`${Kt}|${Ct}|${Math.round($i*20)}|${Be?.drs?1:0}`,qs=!(m||qi>=1)||Ko%3===0||Kt!==Nh;if(Ji!==zt.dash.key&&qs){Nh=Kt,zt.dash.key=Ji;let Xt=zt.dash.ctx;Xt.setTransform(1.5,0,0,1.5,0,0),Xt.fillStyle="#0b0e14",Xt.fillRect(0,0,256,160),Xt.strokeStyle="rgba(150,165,185,0.35)",Xt.lineWidth=2,Xt.strokeRect(1,1,254,158),Xt.strokeStyle="rgba(150,165,185,0.22)",Xt.lineWidth=1.5,Xt.beginPath(),Xt.moveTo(128,34),Xt.lineTo(128,146),Xt.stroke();for(let Ai=0;Ai<10;Ai++)Xt.fillStyle=$i>0.52+Ai*0.048?Ai<5?"#2fbf71":Ai<8?"#ffd12e":"#e10600":"#23232c",Xt.fillRect(14+Ai*23.4,10,19,10);if(Xt.textAlign="center",Xt.fillStyle="#f2f0ea",Xt.font="900 84px sans-serif",Xt.fillText(Kt,82,118),Xt.font="800 44px sans-serif",Xt.fillText(String(Ct),182,96),Xt.font="700 19px sans-serif",Xt.fillStyle="#9b978c",Xt.fillText("km/h",182,122),Be?.drs)Xt.fillStyle="#2fbf71",Xt.font="900 24px sans-serif",Xt.fillText("DRS",182,150);zt.dash.tex.needsUpdate=!0}}}{let Be=Math.max(0,Math.min(100,U.damage??0)),Ct=Be/100;if(zt.frontWing.rotation.x=Ct*0.16,zt.frontWing.position.y=-Ct*0.07,zt.fwFlap)zt.fwFlap.rotation.x=-0.38+(Be>25?Math.sin(g/47)*0.14*Ct+Ct*0.5:0)}zt.drsFlap.rotation.z=U.drsOpen?0.55:0.08;let gn=k.brakingRef?.current??!1;for(let Be of zt.brakeGlow)Be.emissiveIntensity+=((gn&&le>12?2.6:0)-Be.emissiveIntensity)*Math.min(1,N*9);zt.rainLight.emissiveIntensity=k.rain?Math.sin(g/130)>0?3:0.2:0;let yn=Xf[U.compound??"medium"]??"#ffd12e",Zn=U.tyreTemp??95;for(let Be of zt.compoundRings)if(Be.color.set(yn),Zn>114)Be.emissive.set("#ff4400"),Be.emissiveIntensity=Math.min(1.6,(Zn-114)*0.08);else if(Zn<82)Be.emissive.set("#2255aa"),Be.emissiveIntensity=Math.min(0.9,(82-Zn)*0.04);else Be.emissiveIntensity=0;let Zt=Math.cos(tn),rn=Math.sin(tn);if((k.throttleRef?.current??!1)&&le<14||U.offTrack){Ml.color.set(U.offTrack?"#a3916b":"#d8d5cc");for(let Be=0;Be<Math.max(1,Math.round(2*Xs));Be++)Ah(U.x-Zt*2+(R()-0.5),be+0.4,U.y-rn*2+(R()-0.5),-Zt*3+(R()-0.5)*2,1.6+R(),-rn*3+(R()-0.5)*2)}if((U.damage??0)>32&&le>6){Ml.color.set("#5a5a60");let Be=Math.max(1,Math.round(((U.damage??0)>65?3:2)*Xs));for(let Ct=0;Ct<Be;Ct++)Ah(U.x+Zt*2.2+(R()-0.5)*0.5,be+0.45,U.y+rn*2.2+(R()-0.5)*0.5,-Zt*le*0.16+(R()-0.5),1.8+R()*1.4,-rn*le*0.16+(R()-0.5))}if((U.damage??0)>48&&le>16)for(let Be=0;Be<Math.max(1,Math.round(3*Xs));Be++){let Ct=R()>0.35?1:-1;ap(U.x+Zt*2.55-rn*Ct*0.92,be+0.1,U.y+rn*2.55+Zt*Ct*0.92,-Zt*(6+R()*9)+(R()-0.5)*3,1+R()*2.6,-rn*(6+R()*9)+(R()-0.5)*3)}if(k.rain&&le>14){let Be=Math.max(1,Math.round((le>45?7:le>28?5:3)*Xs));for(let Ct=0;Ct<Be;Ct++){let Kt=Ct%2===0?-0.85:0.85;Rh(U.x-Zt*2.1-rn*Kt+(R()-0.5)*0.4,be+0.35+R()*0.3,U.y-rn*2.1+Zt*Kt+(R()-0.5)*0.4,-Zt*le*(0.3+R()*0.22)+(R()-0.5)*2.4,3.2+R()*le*0.075,-rn*le*(0.3+R()*0.22)+(R()-0.5)*2.4)}}if(Al-=N,Al<=0&&le>16&&(Math.abs(U.steer??0)>0.62||gn)){Al=0.05;for(let Be of[-0.85,0.85]){let Ct=Rl;Rl=(Rl+1)%Tl,ft.position.set(U.x-Zt*1.95-rn*Be,be+0.075,U.y-rn*1.95+Zt*Be),ft.scale.set(1,1,1),ft.rotation.set(-Math.PI/2,0,U.heading),ft.updateMatrix(),Gs.setMatrixAt(Ct,ft.matrix)}Gs.instanceMatrix.needsUpdate=!0}let ui=U.steer??0,Cn=k.cameraMode==="tv",Zi=(Cn?15.5:5.7+le*0.013)*(k.cameraDistance??1),Ki=(Cn?6.8:1.95+le*0.005)*(k.cameraHeight??1),jo=Cn?0:-ui*Math.min(0.8,le*0.012),Dn=pp.set(_t+U.vx*0.06-Zt*Zi-rn*jo,be+Ki,vt+U.vy*0.06-rn*Zi+Zt*jo);for(let Be of[1,0.78,0.58,0.4]){let Ct=_t+(Dn.x-_t)*Be,Kt=vt+(Dn.z-vt)*Be;if(rt(Ct,Kt,20)<=13||Be===0.4){Dn.x=Ct,Dn.z=Kt,Dn.y=be+Ki*(0.55+0.45*Be);break}}Dn.y=Math.max(Dn.y,tt(Dn.x,Dn.z)+Ki*0.8);let Wr=Cn?11:6.5+le*0.07,Uh=Cn?0:ui*Math.min(2.6,le*0.034),Hh=_t+Zt*Wr-rn*Uh,Bh=vt+rn*Wr+Zt*Uh,kh=mp.set(Hh,tt(Hh,Bh)+0.85,Bh);if(xs.distanceTo(Dn)>18||xs.distanceTo(gp.set(_t,be,vt))<4.2)xs.copy(Dn),zr.copy(kh);xs.lerp(Dn,1-Math.exp(-N*(4.6+le*0.032))),P.position.copy(xs),P.up.set(0,1,0);let zh=k.cameraShake??1,_p=k.brakingRef?.current??!1,Vr=zh*(0.004*Math.min(1,le/60)+(U.offTrack?0.035*Math.min(1,le/40):0)+(_p&&le>25?0.01:0));if(Vr>0.0015&&!k.photoMode&&!Cn&&k.cameraMode!=="cockpit")P.position.y+=(Math.sin(g/31)+Math.sin(g/17.3)*0.55)*Vr*0.66,P.position.x+=Math.sin(g/47)*Vr*0.5,P.position.z+=Math.sin(g/53)*Vr*0.4;zr.lerp(kh,1-Math.exp(-N*6.2)),P.lookAt(zr);let Gh=u.clientWidth/Math.max(1,u.clientHeight),Wh=Cn?44:Gh>1.9?52:Gh>1.35?56:64,Vh=k.fovEffect===!1?Wh:Wh+Math.min(8,le*0.09);if(Math.abs(P.fov-Vh)>0.05)P.fov+=(Vh-P.fov)*(1-Math.exp(-N*2.2)),P.updateProjectionMatrix();if((k.cameraMode==="cockpit"||k.cameraMode==="nose"||k.cameraMode==="pod")&&!k.photoMode){let Be=u.clientWidth/Math.max(1,u.clientHeight),Ct=Be<=1.35,Kt=tp[k.design.era??"2026"]??xi,on=k.cameraMode==="nose"?Ct?{fwd:Kt.frontX-1.83,up:Kt.helmetY+0.38,lat:0,latSteer:0,lookFwd:8,lookUp:0,lookLat:0,lookSteer:0.9,fov:70}:{fwd:Kt.frontX-1.23,up:Kt.helmetY+0.18,lat:0,latSteer:0,lookFwd:8.5,lookUp:0.05,lookLat:0,lookSteer:0.9,fov:58}:k.cameraMode==="pod"?{fwd:Kt.helmetX-0.52,up:Kt.helmetY+0.18,lat:Kt.halfW+(Ct?-0.07:0.05),latSteer:0,lookFwd:7,lookUp:0.25,lookLat:Ct?0.35:0.3,lookSteer:0.9,fov:Ct?66:58}:{fwd:-0.48,up:1.36,lat:0,latSteer:0.03,lookFwd:16,lookUp:1.36+(Be>1.9?-1.9:Be>1.35?-1.8:-1.5),lookLat:0,lookSteer:4.2,fov:Be>1.9?52:Be>1.35?56:64},Ys=Vr*(k.cameraMode==="cockpit"?1.5:1),$i=on.lat+ui*on.latSteer;P.position.set(_t+Zt*on.fwd-rn*$i,be+on.up+(Math.sin(g/29)+Math.sin(g/16.7)*0.5)*Ys*0.7,vt+rn*on.fwd+Zt*$i);let Ji=k.cameraMode==="cockpit"?ui*Math.min(0.045,le*0.0007)*zh:0;P.up.set(-rn*Ji,1,Zt*Ji).normalize();let qs=on.lookLat+ui*on.lookSteer,Xt=_t+Zt*on.lookFwd-rn*qs,Ai=vt+rn*on.lookFwd+Zt*qs,Xh=be+on.lookUp;P.lookAt(Xt,Xh,Ai),xs.copy(P.position),zr.set(Xt,Xh,Ai);let Yh=k.fovEffect===!1?on.fov:on.fov+Math.min(7,le*0.09);if(Math.abs(P.fov-Yh)>0.05)P.fov+=(Yh-P.fov)*(1-Math.exp(-N*2.2)),P.updateProjectionMatrix()}if(k.photoMode&&k.photoRef){let Be=k.photoRef.current.orbit,Ct=Math.cos(Be.el)*Math.cos(Be.az)*Be.dist,Kt=Math.cos(Be.el)*Math.sin(Be.az)*Be.dist,on=Math.sin(Be.el)*Be.dist;if(P.position.set(U.x+Ct,be+0.8+on,U.y+Kt),P.lookAt(U.x,be+0.8,U.y),xs.copy(P.position),zr.set(U.x,be+0.8,U.y),Math.abs(P.fov-55)>0.05)P.fov=55,P.updateProjectionMatrix()}let xp=k.pitTimerRef?.current??0;if(Yi.visible=xp>0,Yi.visible)Yi.position.set(U.x,be,U.y),Yi.rotation.y=-U.heading,Ch.forEach((Be,Ct)=>{Be.position.y=0.85+Math.abs(Math.sin(g/130+Ct*1.3))*0.16});let Ri=k.remoteRef?.current;if(Ri&&Date.now()-Ri.ts<4000){if(!qn){let Be=tl[[...Ri.color].reduce((Ct,Kt,on)=>Ct+Kt.charCodeAt(0)*(on+3),0)%tl.length];qn=il(Ri.color,"#f2f0ea","#16161d",!1,"","2026",Be),w.add(qn.group)}qn.group.visible=!0,qn.group.position.set(Ri.x,tt(Ri.x,Ri.y)+0.05,Ri.y),sl(qn.group,Ri.h,0,0),qn.glbSpin+=N*16;for(let Be of qn.extraSpin)Be.rotation.z=-qn.glbSpin;for(let Be of qn.glbWheels)Be.node.rotation.x=qn.glbSpin}else if(qn)qn.group.visible=!1;if(q.position.set(U.x+(te==="sunset"?-140:90),be+(te==="sunset"?42:130),U.y+50),q.target.position.set(U.x,be,U.y),X.position.set(U.x,be+26,U.y),Vo.visible=k.rain,k.rain&&(qi<2||Ko%2===0)){Vo.position.set(U.x,be,U.y);let Be=_l.attributes.position,Ct=N*(qi>=2?2:1);for(let Kt=0;Kt<yl;Kt++){let on=Be.getY(Kt)-Ct*48;if(on<0)on=36;Be.setY(Kt,on)}Be.needsUpdate=!0}}let ne=!1;for(let le=0;le<Nr;le++){if((Or[le]??0)<=0)continue;if(Or[le]=(Or[le]??0)-N,ne=!0,(Or[le]??0)<=0){Mi.set([-999,-999,-999],le*3);continue}Mi[le*3]=(Mi[le*3]??0)+(Xo[le*3]??0)*N,Mi[le*3+1]=(Mi[le*3+1]??0)+(Xo[le*3+1]??0)*N,Mi[le*3+2]=(Mi[le*3+2]??0)+(Xo[le*3+2]??0)*N}if(ne)xl.attributes.position.needsUpdate=!0;let ie=!1;for(let le=0;le<Ur;le++){if((Hr[le]??0)<=0)continue;if(ie=!0,Hr[le]=(Hr[le]??0)-N,(Hr[le]??0)<=0){vi.set([-999,-999,-999],le*3);continue}zs[le*3+1]=(zs[le*3+1]??0)-13*N,vi[le*3]=(vi[le*3]??0)+(zs[le*3]??0)*N,vi[le*3+1]=Math.max(0.03,(vi[le*3+1]??0)+(zs[le*3+1]??0)*N),vi[le*3+2]=(vi[le*3+2]??0)+(zs[le*3+2]??0)*N}if(ie)vl.attributes.position.needsUpdate=!0;let ye=!1;for(let le=0;le<Br;le++){if((kr[le]??0)<=0)continue;if(ye=!0,kr[le]=(kr[le]??0)-N,(kr[le]??0)<=0){bi.set([-999,-999,-999],le*3);continue}Ei[le*3+1]=(Ei[le*3+1]??0)-5.5*N,Ei[le*3]=(Ei[le*3]??0)*(1-N*0.9),Ei[le*3+2]=(Ei[le*3+2]??0)*(1-N*0.9),bi[le*3]=(bi[le*3]??0)+(Ei[le*3]??0)*N,bi[le*3+1]=Math.max(0.15,(bi[le*3+1]??0)+(Ei[le*3+1]??0)*N),bi[le*3+2]=(bi[le*3+2]??0)+(Ei[le*3+2]??0)*N}if(ye)El.attributes.position.needsUpdate=!0;let J=k.safetyCarRef?.current,ae=k.showAi?J?[...o.current,J]:o.current:[],me=yp;me.clear();for(let le of ae){me.add(le.code);let be=Pl.get(le.code);if(!be){let wn=le.safetyCar?"2026":k.design.aiMixedEras?Yf[[...le.code].reduce((Cn,Zi)=>Cn+Zi.charCodeAt(0),0)%Yf.length]:k.design.era??"2026",ui=le.safetyCar?"classic":tl[[...le.code].reduce((Cn,Zi,Ki)=>Cn+Zi.charCodeAt(0)*(Ki+3),0)%tl.length];if(be=il(le.color,le.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,le.safetyCar?"":le.code,wn,ui,Gx(le.code,le.color)),le.safetyCar){let Cn=new oe(new ke(0.55,0.16,1.15),new ge({color:"#16161d",roughness:0.6}));Cn.position.set(-0.1,1.18,0),be.group.add(Cn);let Zi=be.group;be.scLightMats=["#ff7a00","#ffd12e"].map((Ki,jo)=>{let Dn=new ge({color:Ki,emissive:new Ce(Ki),emissiveIntensity:2.4,roughness:0.35}),Wr=new oe(new ke(0.42,0.2,0.42),Dn);return Wr.position.set(-0.1,1.34,jo===0?-0.3:0.3),Zi.add(Wr),Dn})}Pl.set(le.code,be),w.add(be.group)}if(le.safetyCar&&be.scLightMats){let wn=Math.sin(g/110)>0;be.scLightMats[0].emissiveIntensity=wn?3.2:0.25,be.scLightMats[1].emissiveIntensity=wn?0.25:3.2}let bt=(le.arc%1+1)%1*j,_t=Math.floor(bt)%j,vt=(_t+1)%j,tn=bt-Math.floor(bt),jt=de[_t],gn=de[vt],yn=Math.atan2(gn[1]-jt[1],gn[0]-jt[0]),Zn=-Math.sin(yn),Zt=Math.cos(yn);be.group.visible=!0,be.group.position.set(jt[0]+(gn[0]-jt[0])*tn+Zn*le.lane,ve(le.arc)+0.05,jt[1]+(gn[1]-jt[1])*tn+Zt*le.lane),sl(be.group,yn,Math.atan(Math.max(-0.12,Math.min(0.12,Re(le.arc)))),0),be.glbSpin+=N*16;for(let wn of be.extraSpin)wn.rotation.z=-be.glbSpin;for(let wn of be.glbWheels)wn.node.rotation.x=be.glbSpin;if(be.drsFlap.rotation.z+=((le.drsOpen?0.55:0.08)-be.drsFlap.rotation.z)*Math.min(1,N*8),k.rain&&U&&Math.hypot(be.group.position.x-U.x,be.group.position.z-U.y)<95){let wn=yn;for(let ui=0;ui<Math.max(1,Math.round(3*Xs));ui++){let Cn=ui%2===0?-0.85:0.85;Rh(be.group.position.x-Math.cos(wn)*2.1+Math.sin(wn)*Cn,be.group.position.y+0.4,be.group.position.z-Math.sin(wn)*2.1-Math.cos(wn)*Cn,-Math.cos(wn)*13+(R()-0.5)*2.4,3.6+R()*3.4,-Math.sin(wn)*13+(R()-0.5)*2.4)}}let rn=Xf[le.compound??"medium"]??"#ffd12e";for(let wn of be.compoundRings)wn.color.set(rn);be.rainLight.emissiveIntensity=k.rain?Math.sin(g/130+_t)>0?3:0.2:0}for(let[le,be]of Pl)if(!me.has(le))be.group.visible=!1;let Te=a.current,et=l.current;if(k.showGhost&&Te&&et!==null&&Te.samples.length>1){let le=et%Te.best,be=0,bt=Te.samples.length-1;while(be<bt){let vt=Math.floor((be+bt)/2);if((Te.samples[vt]?.t??0)<le)be=vt+1;else bt=vt}let _t=Te.samples[be];if(_t){hi.group.visible=!0,hi.group.position.set(_t.x,tt(_t.x,_t.y)+0.05,_t.y),sl(hi.group,_t.h,0,0),hi.glbSpin+=N*16;for(let vt of hi.extraSpin)vt.rotation.z=-hi.glbSpin;for(let vt of hi.glbWheels)vt.node.rotation.x=hi.glbSpin}}else hi.group.visible=!1;b.render(w,P);let je=s.current,Rt=$o>0&&Ko%(m?Math.max(2,$o):$o)===0;if(je&&k.showMirror&&Rt&&!k.photoMode&&u.clientWidth>420){let le=Math.cos(je.heading),be=Math.sin(je.heading),bt=je.arc!==void 0?ve(je.arc):tt(je.x,je.y);Cl.position.set(je.x+le*0.4,bt+1.45,je.y+be*0.4),Cl.lookAt(je.x-le*60,bt+0.9,je.y-be*60);let{clientWidth:_t,clientHeight:vt}=u,tn=Math.min(112,Math.floor(_t*0.13)),jt=Math.floor(tn/3.8),gn=Math.floor((_t-tn)/2),yn=vt-jt-12,Zn=zt.group.visible;zt.group.visible=!1,b.setScissorTest(!0),b.setScissor(gn,yn,tn,jt),b.setViewport(gn,yn,tn,jt),b.render(w,Cl),b.setScissorTest(!1),b.setViewport(0,0,_t,vt),zt.group.visible=Zn}};return Yo=requestAnimationFrame(Ol),()=>{if(Il=!0,h.current.photoRef)h.current.photoRef.current.capture=null;Bx.clear(),cancelAnimationFrame(Yo),window.clearTimeout(Fh),Lh.disconnect(),b.dispose(),w.traverse((g)=>{if(g instanceof oe||g instanceof Hi||g instanceof vo){let v=g;v.geometry?.dispose();let T=v.material;if(Array.isArray(T))T.forEach((N)=>N.dispose());else T?.dispose()}}),u.removeChild(b.domElement)}},[i]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{E1 as Drive3D};
