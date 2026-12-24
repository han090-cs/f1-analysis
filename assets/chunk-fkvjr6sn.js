import{n,l,e}from"./main-qvp8qapm.js";var Ml=1;var Al=0;var gr=2;var Tl=4;var ji=1000,wl=1001,El=1002,vo=1003,Rl=1004;var Pl=1005;var _r=1006,Ll=1007;var bo=1008;var Cl=2300,Mo=2301;var zl=0,xr=1,Ms=2;var Cn="srgb",zn="srgb-linear";class xi{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let o=r.indexOf(i);if(o!==-1)r.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let r=s.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}}var Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=1234567,_s=Math.PI/180,Ki=180/Math.PI;function Tn(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Qt[t&255]+Qt[t>>8&255]+Qt[t>>16&255]+Qt[t>>24&255]+"-"+Qt[i&255]+Qt[i>>8&255]+"-"+Qt[i>>16&15|64]+Qt[i>>24&255]+"-"+Qt[s&63|128]+Qt[s>>8&255]+"-"+Qt[s>>16&255]+Qt[s>>24&255]+Qt[r&255]+Qt[r>>8&255]+Qt[r>>16&255]+Qt[r>>24&255]).toLowerCase()}function kt(t,i,s){return Math.max(i,Math.min(s,t))}function Ao(t,i){return(t%i+i)%i}function Sh(t,i,s,r,o){return r+(t-i)*(o-r)/(s-i)}function vh(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function xs(t,i,s){return(1-s)*t+s*i}function bh(t,i,s,r){return xs(t,i,1-Math.exp(-s*r))}function Mh(t,i=1){return i-Math.abs(Ao(t,i*2)-i)}function Ah(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function Th(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function wh(t,i){return t+Math.floor(Math.random()*(i-t+1))}function Eh(t,i){return t+Math.random()*(i-t)}function Rh(t){return t*(0.5-Math.random())}function Ph(t){if(t!==void 0)ha=t;let i=ha+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function Lh(t){return t*_s}function Ch(t){return t*Ki}function zh(t){return(t&t-1)===0&&t!==0}function Ih(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Oh(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Fh(t,i,s,r,o){let{cos:a,sin:c}=Math,h=a(s/2),u=c(s/2),f=a((i+r)/2),d=c((i+r)/2),m=a((i-r)/2),p=c((i-r)/2),x=a((r-i)/2),S=c((r-i)/2);switch(o){case"XYX":t.set(h*d,u*m,u*p,h*f);break;case"YZY":t.set(u*p,h*d,u*m,h*f);break;case"ZXZ":t.set(u*m,u*p,h*d,h*f);break;case"XZX":t.set(h*d,u*S,u*x,h*f);break;case"YXY":t.set(u*x,h*d,u*S,h*f);break;case"ZYZ":t.set(u*S,u*x,h*d,h*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function An(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Mt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Il={DEG2RAD:_s,RAD2DEG:Ki,generateUUID:Tn,clamp:kt,euclideanModulo:Ao,mapLinear:Sh,inverseLerp:vh,lerp:xs,damp:bh,pingpong:Mh,smoothstep:Ah,smootherstep:Th,randInt:wh,randFloat:Eh,randFloatSpread:Rh,seededRandom:Ph,degToRad:Lh,radToDeg:Ch,isPowerOfTwo:zh,ceilPowerOfTwo:Ih,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:Fh,normalize:Mt,denormalize:An};class Se{constructor(t=0,i=0){Se.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,r=t.elements;return this.x=r[0]*i+r[3]*s+r[6],this.y=r[1]*i+r[4]*s+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(kt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),r=Math.sin(i),o=this.x-t.x,a=this.y-t.y;return this.x=o*s-a*r+t.x,this.y=o*r+a*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(t,i,s,r,o,a,c,h,u){if(et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,r,o,a,c,h,u)}set(t,i,s,r,o,a,c,h,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=i,f[4]=o,f[5]=h,f[6]=s,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,r=i.elements,o=this.elements,a=s[0],c=s[3],h=s[6],u=s[1],f=s[4],d=s[7],m=s[2],p=s[5],x=s[8],S=r[0],y=r[3],g=r[6],_=r[1],M=r[4],v=r[7],w=r[2],O=r[5],R=r[8];return o[0]=a*S+c*_+h*w,o[3]=a*y+c*M+h*O,o[6]=a*g+c*v+h*R,o[1]=u*S+f*_+d*w,o[4]=u*y+f*M+d*O,o[7]=u*g+f*v+d*R,o[2]=m*S+p*_+x*w,o[5]=m*y+p*M+x*O,o[8]=m*g+p*v+x*R,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],r=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8];return i*a*f-i*c*u-s*o*f+s*c*h+r*o*u-r*a*h}invert(){let t=this.elements,i=t[0],s=t[1],r=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],d=f*a-c*u,m=c*h-f*o,p=u*o-a*h,x=i*d+s*m+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=d*S,t[1]=(r*u-f*s)*S,t[2]=(c*s-r*a)*S,t[3]=m*S,t[4]=(f*i-r*h)*S,t[5]=(r*o-c*i)*S,t[6]=p*S,t[7]=(s*h-u*i)*S,t[8]=(a*i-s*o)*S,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,r,o,a,c){let h=Math.cos(o),u=Math.sin(o);return this.set(s*h,s*u,-s*(h*a+u*c)+a+t,-r*u,r*h,-r*(-u*a+h*c)+c+i,0,0,1),this}scale(t,i){return this.premultiply(Nr.makeScale(t,i)),this}rotate(t){return this.premultiply(Nr.makeRotation(-t)),this}translate(t,i){return this.premultiply(Nr.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let r=0;r<9;r++)if(i[r]!==s[r])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Nr=new et;function Ol(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function bs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Nh(){let t=bs("canvas");return t.style.display="block",t}var ua={};function ms(t){if(t in ua)return;ua[t]=!0,console.warn(t)}function Uh(t,i,s){return new Promise(function(r,o){function a(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(a,s);break;default:r()}}setTimeout(a,s)})}function Dh(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function Bh(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var ct={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Hn(t.r),t.g=Hn(t.g),t.b=Hn(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=$i(t.r),t.g=$i(t.g),t.b=$i(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Hn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function $i(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var fa=[0.64,0.33,0.3,0.6,0.15,0.06],da=[0.2126,0.7152,0.0722],pa=[0.3127,0.329],ma=new et().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ga=new et().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);ct.define({["srgb-linear"]:{primaries:fa,whitePoint:pa,transfer:"linear",toXYZ:ma,fromXYZ:ga,luminanceCoefficients:da,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:fa,whitePoint:pa,transfer:"srgb",toXYZ:ma,fromXYZ:ga,luminanceCoefficients:da,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Li;class Fl{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(Li===void 0)Li=bs("canvas");Li.width=t.width,Li.height=t.height;let s=Li.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=Li}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=bs("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let r=s.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Hn(o[a]/255)*255;return s.putImageData(r,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Hn(i[s]/255)*255);else i[s]=Hn(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Gh=0;class To{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,c=r.length;a<c;a++)if(r[a].isDataTexture)o.push(Ur(r[a].image));else o.push(Ur(r[a]))}else o=Ur(r);s.url=o}if(!i)t.images[this.uuid]=s;return s}}function Ur(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Fl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Hh=0;class Zt extends xi{constructor(t=Zt.DEFAULT_IMAGE,i=Zt.DEFAULT_MAPPING,s=1001,r=1001,o=1006,a=1008,c=1023,h=1009,u=Zt.DEFAULT_ANISOTROPY,f=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Tn(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=300;Zt.DEFAULT_ANISOTROPY=1;class xt{constructor(t=0,i=0,s=0,r=1){xt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,r){return this.x=t,this.y=i,this.z=s,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*r+a[12]*o,this.y=a[1]*i+a[5]*s+a[9]*r+a[13]*o,this.z=a[2]*i+a[6]*s+a[10]*r+a[14]*o,this.w=a[3]*i+a[7]*s+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,r,o,a=0.01,c=0.1,h=t.elements,u=h[0],f=h[4],d=h[8],m=h[1],p=h[5],x=h[9],S=h[2],y=h[6],g=h[10];if(Math.abs(f-m)<0.01&&Math.abs(d-S)<0.01&&Math.abs(x-y)<0.01){if(Math.abs(f+m)<0.1&&Math.abs(d+S)<0.1&&Math.abs(x+y)<0.1&&Math.abs(u+p+g-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let M=(u+1)/2,v=(p+1)/2,w=(g+1)/2,O=(f+m)/4,R=(d+S)/4,C=(x+y)/4;if(M>v&&M>w)if(M<0.01)s=0,r=0.707106781,o=0.707106781;else s=Math.sqrt(M),r=O/s,o=R/s;else if(v>w)if(v<0.01)s=0.707106781,r=0,o=0.707106781;else r=Math.sqrt(v),s=O/r,o=C/r;else if(w<0.01)s=0.707106781,r=0.707106781,o=0;else o=Math.sqrt(w),s=R/o,r=C/o;return this.set(s,r,o,i),this}let _=Math.sqrt((y-x)*(y-x)+(d-S)*(d-S)+(m-f)*(m-f));if(Math.abs(_)<0.001)_=1;return this.x=(y-x)/_,this.y=(d-S)/_,this.z=(m-f)/_,this.w=Math.acos((u+p+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nl extends xi{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new xt(0,0,t,i),this.scissorTest=!1,this.viewport=new xt(0,0,t,i);let r={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let o=new Zt(r,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);o.flipY=!1,o.generateMipmaps=s.generateMipmaps,o.internalFormat=s.internalFormat,this.textures=[];let a=s.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=i,this.textures[r].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,r=t.textures.length;s<r;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new To(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Nl{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class wo extends Zt{constructor(t=null,i=1,s=1,r=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ul extends Zt{constructor(t=null,i=1,s=1,r=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(t=0,i=0,s=0,r=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=r}static slerpFlat(t,i,s,r,o,a,c){let h=s[r+0],u=s[r+1],f=s[r+2],d=s[r+3],m=o[a+0],p=o[a+1],x=o[a+2],S=o[a+3];if(c===0){t[i+0]=h,t[i+1]=u,t[i+2]=f,t[i+3]=d;return}if(c===1){t[i+0]=m,t[i+1]=p,t[i+2]=x,t[i+3]=S;return}if(d!==S||h!==m||u!==p||f!==x){let y=1-c,g=h*m+u*p+f*x+d*S,_=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let w=Math.sqrt(M),O=Math.atan2(w,g*_);y=Math.sin(y*O)/w,c=Math.sin(c*O)/w}let v=c*_;if(h=h*y+m*v,u=u*y+p*v,f=f*y+x*v,d=d*y+S*v,y===1-c){let w=1/Math.sqrt(h*h+u*u+f*f+d*d);h*=w,u*=w,f*=w,d*=w}}t[i]=h,t[i+1]=u,t[i+2]=f,t[i+3]=d}static multiplyQuaternionsFlat(t,i,s,r,o,a){let c=s[r],h=s[r+1],u=s[r+2],f=s[r+3],d=o[a],m=o[a+1],p=o[a+2],x=o[a+3];return t[i]=c*x+f*d+h*p-u*m,t[i+1]=h*x+f*m+u*d-c*p,t[i+2]=u*x+f*p+c*m-h*d,t[i+3]=f*x-c*d-h*m-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,r){return this._x=t,this._y=i,this._z=s,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:r,_z:o,_order:a}=t,{cos:c,sin:h}=Math,u=c(s/2),f=c(r/2),d=c(o/2),m=h(s/2),p=h(r/2),x=h(o/2);switch(a){case"XYZ":this._x=m*f*d+u*p*x,this._y=u*p*d-m*f*x,this._z=u*f*x+m*p*d,this._w=u*f*d-m*p*x;break;case"YXZ":this._x=m*f*d+u*p*x,this._y=u*p*d-m*f*x,this._z=u*f*x-m*p*d,this._w=u*f*d+m*p*x;break;case"ZXY":this._x=m*f*d-u*p*x,this._y=u*p*d+m*f*x,this._z=u*f*x+m*p*d,this._w=u*f*d-m*p*x;break;case"ZYX":this._x=m*f*d-u*p*x,this._y=u*p*d+m*f*x,this._z=u*f*x-m*p*d,this._w=u*f*d+m*p*x;break;case"YZX":this._x=m*f*d+u*p*x,this._y=u*p*d+m*f*x,this._z=u*f*x-m*p*d,this._w=u*f*d-m*p*x;break;case"XZY":this._x=m*f*d-u*p*x,this._y=u*p*d-m*f*x,this._z=u*f*x+m*p*d,this._w=u*f*d+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,r=Math.sin(s);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10],m=s+c+d;if(m>0){let p=0.5/Math.sqrt(m+1);this._w=0.25/p,this._x=(f-h)*p,this._y=(o-u)*p,this._z=(a-r)*p}else if(s>c&&s>d){let p=2*Math.sqrt(1+s-c-d);this._w=(f-h)/p,this._x=0.25*p,this._y=(r+a)/p,this._z=(o+u)/p}else if(c>d){let p=2*Math.sqrt(1+c-s-d);this._w=(o-u)/p,this._x=(r+a)/p,this._y=0.25*p,this._z=(h+f)/p}else{let p=2*Math.sqrt(1+d-s-c);this._w=(a-r)/p,this._x=(o+u)/p,this._y=(h+f)/p,this._z=0.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let r=Math.min(1,i/s);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:r,_z:o,_w:a}=t,{_x:c,_y:h,_z:u,_w:f}=i;return this._x=s*f+a*c+r*u-o*h,this._y=r*f+a*h+o*c-s*u,this._z=o*f+a*u+s*h-r*c,this._w=a*f-s*c-r*h-o*u,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,r=this._y,o=this._z,a=this._w,c=a*t._w+s*t._x+r*t._y+o*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=a,this._x=s,this._y=r,this._z=o,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-i;return this._w=p*a+i*this._w,this._x=p*s+i*this._x,this._y=p*r+i*this._y,this._z=p*o+i*this._z,this.normalize(),this}let u=Math.sqrt(h),f=Math.atan2(u,c),d=Math.sin((1-i)*f)/u,m=Math.sin(i*f)/u;return this._w=a*d+this._w*m,this._x=s*d+this._x*m,this._y=r*d+this._y*m,this._z=o*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),r=Math.sqrt(1-s),o=Math.sqrt(s);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(i),o*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,i=0,s=0){L.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(_a.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(_a.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,r=this.z,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6]*r,this.y=o[1]*i+o[4]*s+o[7]*r,this.z=o[2]*i+o[5]*s+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,r=this.z,o=t.elements,a=1/(o[3]*i+o[7]*s+o[11]*r+o[15]);return this.x=(o[0]*i+o[4]*s+o[8]*r+o[12])*a,this.y=(o[1]*i+o[5]*s+o[9]*r+o[13])*a,this.z=(o[2]*i+o[6]*s+o[10]*r+o[14])*a,this}applyQuaternion(t){let i=this.x,s=this.y,r=this.z,{x:o,y:a,z:c,w:h}=t,u=2*(a*r-c*s),f=2*(c*i-o*r),d=2*(o*s-a*i);return this.x=i+h*u+a*d-c*f,this.y=s+h*f+c*u-o*d,this.z=r+h*d+o*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,r=this.z,o=t.elements;return this.x=o[0]*i+o[4]*s+o[8]*r,this.y=o[1]*i+o[5]*s+o[9]*r,this.z=o[2]*i+o[6]*s+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:r,z:o}=t,{x:a,y:c,z:h}=i;return this.x=r*h-o*c,this.y=o*a-s*h,this.z=s*c-r*a,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(kt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,r=this.z-t.z;return i*i+s*s+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let r=Math.sin(i)*t;return this.x=r*Math.sin(s),this.y=Math.cos(i)*t,this.z=r*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=r,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Dr=new L,_a=new gn;class sn{constructor(t=new L(1/0,1/0,1/0),i=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(vn.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(vn.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=vn.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let o=s.getAttribute("position");if(i===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++){if(t.isMesh===!0)t.getVertexPosition(a,vn);else vn.fromBufferAttribute(o,a);vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ns.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();Ns.copy(s.boundingBox)}Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),Us.subVectors(this.max,ss),Ci.subVectors(t.a,ss),zi.subVectors(t.b,ss),Ii.subVectors(t.c,ss),Vn.subVectors(zi,Ci),Wn.subVectors(Ii,zi),ci.subVectors(Ci,Ii);let i=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ci.z,ci.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ci.z,0,-ci.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ci.y,ci.x,0];if(!Br(i,Ci,zi,Ii,Us))return!1;if(i=[1,0,0,0,1,0,0,0,1],!Br(i,Ci,zi,Ii,Us))return!1;return Ds.crossVectors(Vn,Wn),i=[Ds.x,Ds.y,Ds.z],Br(i,Ci,zi,Ii,Us)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(vn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Fn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,Ns=new sn,Ci=new L,zi=new L,Ii=new L,Vn=new L,Wn=new L,ci=new L,ss=new L,Us=new L,Ds=new L,hi=new L;function Br(t,i,s,r,o){for(let a=0,c=t.length-3;a<=c;a+=3){hi.fromArray(t,a);let h=o.x*Math.abs(hi.x)+o.y*Math.abs(hi.y)+o.z*Math.abs(hi.z),u=i.dot(hi),f=s.dot(hi),d=r.dot(hi);if(Math.max(-Math.max(u,f,d),Math.min(u,f,d))>h)return!1}return!0}var Zh=new sn,rs=new L,Gr=new L;class _n{constructor(t=new L,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else Zh.setFromPoints(t).getCenter(s);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,s.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);let i=rs.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),r=(s-this.radius)*0.5;this.center.addScaledVector(rs,r/s),this.radius+=r}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Gr)),this.expandByPoint(rs.copy(t.center).sub(Gr));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Nn=new L,Hr=new L,Bs=new L,qn=new L,Zr=new L,Gs=new L,kr=new L;class As{constructor(t=new L,i=new L(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Nn.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return Nn.copy(this.origin).addScaledVector(this.direction,i),Nn.distanceToSquared(t)}distanceSqToSegment(t,i,s,r){Hr.copy(t).add(i).multiplyScalar(0.5),Bs.copy(i).sub(t).normalize(),qn.copy(this.origin).sub(Hr);let o=t.distanceTo(i)*0.5,a=-this.direction.dot(Bs),c=qn.dot(this.direction),h=-qn.dot(Bs),u=qn.lengthSq(),f=Math.abs(1-a*a),d,m,p,x;if(f>0)if(d=a*h-c,m=a*c-h,x=o*f,d>=0)if(m>=-x)if(m<=x){let S=1/f;d*=S,m*=S,p=d*(d+a*m+2*c)+m*(a*d+m+2*h)+u}else m=o,d=Math.max(0,-(a*m+c)),p=-d*d+m*(m+2*h)+u;else m=-o,d=Math.max(0,-(a*m+c)),p=-d*d+m*(m+2*h)+u;else if(m<=-x)d=Math.max(0,-(-a*o+c)),m=d>0?-o:Math.min(Math.max(-o,-h),o),p=-d*d+m*(m+2*h)+u;else if(m<=x)d=0,m=Math.min(Math.max(-o,-h),o),p=m*(m+2*h)+u;else d=Math.max(0,-(a*o+c)),m=d>0?o:Math.min(Math.max(-o,-h),o),p=-d*d+m*(m+2*h)+u;else m=a>0?-o:o,d=Math.max(0,-(a*m+c)),p=-d*d+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,d);if(r)r.copy(Hr).addScaledVector(Bs,m);return p}intersectSphere(t,i){Nn.subVectors(t.center,this.origin);let s=Nn.dot(this.direction),r=Nn.dot(Nn)-s*s,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),c=s-a,h=s+a;if(h<0)return null;if(c<0)return this.at(h,i);return this.at(c,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,r,o,a,c,h,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,r=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,r=(t.min.x-m.x)*u;if(f>=0)o=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f;else o=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f;if(s>a||o>r)return null;if(o>s||isNaN(s))s=o;if(a<r||isNaN(r))r=a;if(d>=0)c=(t.min.z-m.z)*d,h=(t.max.z-m.z)*d;else c=(t.max.z-m.z)*d,h=(t.min.z-m.z)*d;if(s>h||c>r)return null;if(c>s||s!==s)s=c;if(h<r||r!==r)r=h;if(r<0)return null;return this.at(s>=0?s:r,i)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,i,s,r,o){Zr.subVectors(i,t),Gs.subVectors(s,t),kr.crossVectors(Zr,Gs);let a=this.direction.dot(kr),c;if(a>0){if(r)return null;c=1}else if(a<0)c=-1,a=-a;else return null;qn.subVectors(this.origin,t);let h=c*this.direction.dot(Gs.crossVectors(qn,Gs));if(h<0)return null;let u=c*this.direction.dot(Zr.cross(qn));if(u<0)return null;if(h+u>a)return null;let f=-c*qn.dot(kr);if(f<0)return null;return this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(t,i,s,r,o,a,c,h,u,f,d,m,p,x,S,y){if(Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,r,o,a,c,h,u,f,d,m,p,x,S,y)}set(t,i,s,r,o,a,c,h,u,f,d,m,p,x,S,y){let g=this.elements;return g[0]=t,g[4]=i,g[8]=s,g[12]=r,g[1]=o,g[5]=a,g[9]=c,g[13]=h,g[2]=u,g[6]=f,g[10]=d,g[14]=m,g[3]=p,g[7]=x,g[11]=S,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,r=1/Oi.setFromMatrixColumn(t,0).length(),o=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return i[0]=s[0]*r,i[1]=s[1]*r,i[2]=s[2]*r,i[3]=0,i[4]=s[4]*o,i[5]=s[5]*o,i[6]=s[6]*o,i[7]=0,i[8]=s[8]*a,i[9]=s[9]*a,i[10]=s[10]*a,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:r,z:o}=t,a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let m=a*f,p=a*d,x=c*f,S=c*d;i[0]=h*f,i[4]=-h*d,i[8]=u,i[1]=p+x*u,i[5]=m-S*u,i[9]=-c*h,i[2]=S-m*u,i[6]=x+p*u,i[10]=a*h}else if(t.order==="YXZ"){let m=h*f,p=h*d,x=u*f,S=u*d;i[0]=m+S*c,i[4]=x*c-p,i[8]=a*u,i[1]=a*d,i[5]=a*f,i[9]=-c,i[2]=p*c-x,i[6]=S+m*c,i[10]=a*h}else if(t.order==="ZXY"){let m=h*f,p=h*d,x=u*f,S=u*d;i[0]=m-S*c,i[4]=-a*d,i[8]=x+p*c,i[1]=p+x*c,i[5]=a*f,i[9]=S-m*c,i[2]=-a*u,i[6]=c,i[10]=a*h}else if(t.order==="ZYX"){let m=a*f,p=a*d,x=c*f,S=c*d;i[0]=h*f,i[4]=x*u-p,i[8]=m*u+S,i[1]=h*d,i[5]=S*u+m,i[9]=p*u-x,i[2]=-u,i[6]=c*h,i[10]=a*h}else if(t.order==="YZX"){let m=a*h,p=a*u,x=c*h,S=c*u;i[0]=h*f,i[4]=S-m*d,i[8]=x*d+p,i[1]=d,i[5]=a*f,i[9]=-c*f,i[2]=-u*f,i[6]=p*d+x,i[10]=m-S*d}else if(t.order==="XZY"){let m=a*h,p=a*u,x=c*h,S=c*u;i[0]=h*f,i[4]=-d,i[8]=u*f,i[1]=m*d+S,i[5]=a*f,i[9]=p*d-x,i[2]=x*d-p,i[6]=c*f,i[10]=S*d+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Xh)}lookAt(t,i,s){let r=this.elements;if(cn.subVectors(t,i),cn.lengthSq()===0)cn.z=1;if(cn.normalize(),Yn.crossVectors(s,cn),Yn.lengthSq()===0){if(Math.abs(s.z)===1)cn.x+=0.0001;else cn.z+=0.0001;cn.normalize(),Yn.crossVectors(s,cn)}return Yn.normalize(),Hs.crossVectors(cn,Yn),r[0]=Yn.x,r[4]=Hs.x,r[8]=cn.x,r[1]=Yn.y,r[5]=Hs.y,r[9]=cn.y,r[2]=Yn.z,r[6]=Hs.z,r[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,r=i.elements,o=this.elements,a=s[0],c=s[4],h=s[8],u=s[12],f=s[1],d=s[5],m=s[9],p=s[13],x=s[2],S=s[6],y=s[10],g=s[14],_=s[3],M=s[7],v=s[11],w=s[15],O=r[0],R=r[4],C=r[8],k=r[12],T=r[1],E=r[5],z=r[9],X=r[13],W=r[2],q=r[6],te=r[10],Y=r[14],se=r[3],V=r[7],ue=r[11],fe=r[15];return o[0]=a*O+c*T+h*W+u*se,o[4]=a*R+c*E+h*q+u*V,o[8]=a*C+c*z+h*te+u*ue,o[12]=a*k+c*X+h*Y+u*fe,o[1]=f*O+d*T+m*W+p*se,o[5]=f*R+d*E+m*q+p*V,o[9]=f*C+d*z+m*te+p*ue,o[13]=f*k+d*X+m*Y+p*fe,o[2]=x*O+S*T+y*W+g*se,o[6]=x*R+S*E+y*q+g*V,o[10]=x*C+S*z+y*te+g*ue,o[14]=x*k+S*X+y*Y+g*fe,o[3]=_*O+M*T+v*W+w*se,o[7]=_*R+M*E+v*q+w*V,o[11]=_*C+M*z+v*te+w*ue,o[15]=_*k+M*X+v*Y+w*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],r=t[8],o=t[12],a=t[1],c=t[5],h=t[9],u=t[13],f=t[2],d=t[6],m=t[10],p=t[14],x=t[3],S=t[7],y=t[11],g=t[15];return x*(+o*h*d-r*u*d-o*c*m+s*u*m+r*c*p-s*h*p)+S*(+i*h*p-i*u*m+o*a*m-r*a*p+r*u*f-o*h*f)+y*(+i*u*d-i*c*p-o*a*d+s*a*p+o*c*f-s*u*f)+g*(-r*c*f-i*h*d+i*c*m+r*a*d-s*a*m+s*h*f)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let r=this.elements;if(t.isVector3)r[12]=t.x,r[13]=t.y,r[14]=t.z;else r[12]=t,r[13]=i,r[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],r=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],d=t[9],m=t[10],p=t[11],x=t[12],S=t[13],y=t[14],g=t[15],_=d*y*u-S*m*u+S*h*p-c*y*p-d*h*g+c*m*g,M=x*m*u-f*y*u-x*h*p+a*y*p+f*h*g-a*m*g,v=f*S*u-x*d*u+x*c*p-a*S*p-f*c*g+a*d*g,w=x*d*h-f*S*h-x*c*m+a*S*m+f*c*y-a*d*y,O=i*_+s*M+r*v+o*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/O;return t[0]=_*R,t[1]=(S*m*o-d*y*o-S*r*p+s*y*p+d*r*g-s*m*g)*R,t[2]=(c*y*o-S*h*o+S*r*u-s*y*u-c*r*g+s*h*g)*R,t[3]=(d*h*o-c*m*o-d*r*u+s*m*u+c*r*p-s*h*p)*R,t[4]=M*R,t[5]=(f*y*o-x*m*o+x*r*p-i*y*p-f*r*g+i*m*g)*R,t[6]=(x*h*o-a*y*o-x*r*u+i*y*u+a*r*g-i*h*g)*R,t[7]=(a*m*o-f*h*o+f*r*u-i*m*u-a*r*p+i*h*p)*R,t[8]=v*R,t[9]=(x*d*o-f*S*o-x*s*p+i*S*p+f*s*g-i*d*g)*R,t[10]=(a*S*o-x*c*o+x*s*u-i*S*u-a*s*g+i*c*g)*R,t[11]=(f*c*o-a*d*o-f*s*u+i*d*u+a*s*p-i*c*p)*R,t[12]=w*R,t[13]=(f*S*r-x*d*r+x*s*m-i*S*m-f*s*y+i*d*y)*R,t[14]=(x*c*r-a*S*r-x*s*h+i*S*h+a*s*y-i*c*y)*R,t[15]=(a*d*r-f*c*r+f*s*h-i*d*h-a*s*m+i*c*m)*R,this}scale(t){let i=this.elements,{x:s,y:r,z:o}=t;return i[0]*=s,i[4]*=r,i[8]*=o,i[1]*=s,i[5]*=r,i[9]*=o,i[2]*=s,i[6]*=r,i[10]*=o,i[3]*=s,i[7]*=r,i[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,r))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),r=Math.sin(i),o=1-s,{x:a,y:c,z:h}=t,u=o*a,f=o*c;return this.set(u*a+s,u*c-r*h,u*h+r*c,0,u*c+r*h,f*c+s,f*h-r*a,0,u*h-r*c,f*h+r*a,o*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,r,o,a){return this.set(1,s,o,0,t,1,a,0,i,r,1,0,0,0,0,1),this}compose(t,i,s){let r=this.elements,{_x:o,_y:a,_z:c,_w:h}=i,u=o+o,f=a+a,d=c+c,m=o*u,p=o*f,x=o*d,S=a*f,y=a*d,g=c*d,_=h*u,M=h*f,v=h*d,{x:w,y:O,z:R}=s;return r[0]=(1-(S+g))*w,r[1]=(p+v)*w,r[2]=(x-M)*w,r[3]=0,r[4]=(p-v)*O,r[5]=(1-(m+g))*O,r[6]=(y+_)*O,r[7]=0,r[8]=(x+M)*R,r[9]=(y-_)*R,r[10]=(1-(m+S))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,s){let r=this.elements,o=Oi.set(r[0],r[1],r[2]).length(),a=Oi.set(r[4],r[5],r[6]).length(),c=Oi.set(r[8],r[9],r[10]).length();if(this.determinant()<0)o=-o;t.x=r[12],t.y=r[13],t.z=r[14],bn.copy(this);let u=1/o,f=1/a,d=1/c;return bn.elements[0]*=u,bn.elements[1]*=u,bn.elements[2]*=u,bn.elements[4]*=f,bn.elements[5]*=f,bn.elements[6]*=f,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,i.setFromRotationMatrix(bn),s.x=o,s.y=a,s.z=c,this}makePerspective(t,i,s,r,o,a,c=2000){let h=this.elements,u=2*o/(i-t),f=2*o/(s-r),d=(i+t)/(i-t),m=(s+r)/(s-r),p,x;if(c===2000)p=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(c===2001)p=-a/(a-o),x=-a*o/(a-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,s,r,o,a,c=2000){let h=this.elements,u=1/(i-t),f=1/(s-r),d=1/(a-o),m=(i+t)*u,p=(s+r)*f,x,S;if(c===2000)x=(a+o)*d,S=-2*d;else if(c===2001)x=o*d,S=-1*d;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*f,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=S,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let r=0;r<16;r++)if(i[r]!==s[r])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var Oi=new L,bn=new Xe,kh=new L(0,0,0),Xh=new L(1,1,1),Yn=new L,Hs=new L,cn=new L,xa=new Xe,ya=new gn;class mn{constructor(t=0,i=0,s=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,r=this._order){return this._x=t,this._y=i,this._z=s,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let r=t.elements,o=r[0],a=r[4],c=r[8],h=r[1],u=r[5],f=r[9],d=r[2],m=r[6],p=r[10];switch(i){case"XYZ":if(this._y=Math.asin(kt(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-kt(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(c,p),this._z=Math.atan2(h,u);else this._y=Math.atan2(-d,o),this._z=0;break;case"ZXY":if(this._x=Math.asin(kt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u);else this._y=0,this._z=Math.atan2(h,o);break;case"ZYX":if(this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(m,p),this._z=Math.atan2(h,o);else this._x=0,this._z=Math.atan2(-a,u);break;case"YZX":if(this._z=Math.asin(kt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,o);else this._x=0,this._y=Math.atan2(c,p);break;case"XZY":if(this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,o);else this._x=Math.atan2(-f,p),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return xa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xa,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ya.setFromEuler(this),this.setFromQuaternion(ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Eo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Vh=0,Sa=new L,Fi=new gn,Un=new Xe,Zs=new L,os=new L,Wh=new L,qh=new gn,va=new L(1,0,0),ba=new L(0,1,0),Ma=new L(0,0,1),Aa={type:"added"},Yh={type:"removed"},Ni={type:"childadded",child:null},Xr={type:"childremoved",child:null};class Tt extends xi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();let t=new L,i=new mn,s=new gn,r=new L(1,1,1);function o(){s.setFromEuler(i,!1)}function a(){i.setFromQuaternion(s,void 0,!1)}i._onChange(o),s._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new et}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Fi.setFromAxisAngle(t,i),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,i){return Fi.setFromAxisAngle(t,i),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(va,t)}rotateY(t){return this.rotateOnAxis(ba,t)}rotateZ(t){return this.rotateOnAxis(Ma,t)}translateOnAxis(t,i){return Sa.copy(t).applyQuaternion(this.quaternion),this.position.add(Sa.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(va,t)}translateY(t){return this.translateOnAxis(ba,t)}translateZ(t){return this.translateOnAxis(Ma,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)Zs.copy(t);else Zs.set(t,i,s);let r=this.parent;if(this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Un.lookAt(os,Zs,this.up);else Un.lookAt(Zs,os,this.up);if(this.quaternion.setFromRotationMatrix(Un),r)Un.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(Un),this.quaternion.premultiply(Fi.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Aa),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(Yh),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld);return t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Aa),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,r=this.children.length;s<r;s++){let a=this.children[s].getObjectByProperty(t,i);if(a!==void 0)return a}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let r={};if(r.uuid=this.uuid,r.type=this.type,this.name!=="")r.name=this.name;if(this.castShadow===!0)r.castShadow=!0;if(this.receiveShadow===!0)r.receiveShadow=!0;if(this.visible===!1)r.visible=!1;if(this.frustumCulled===!1)r.frustumCulled=!1;if(this.renderOrder!==0)r.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)r.userData=this.userData;if(r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1)r.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)r.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)r.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius};if(this.boundingBox!==null)r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}}function o(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)r.background=this.background.toJSON();else if(this.background.isTexture)r.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)r.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let d=h[u];o(t.shapes,d)}else o(t.shapes,h)}}if(this.isSkinnedMesh){if(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(o(t.materials,this.material[h]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];r.animations.push(o(t.animations,h))}}if(i){let c=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),d=a(t.shapes),m=a(t.skeletons),p=a(t.animations),x=a(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(f.length>0)s.images=f;if(d.length>0)s.shapes=d;if(m.length>0)s.skeletons=m;if(p.length>0)s.animations=p;if(x.length>0)s.nodes=x}return s.object=r,s;function a(c){let h=[];for(let u in c){let f=c[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let r=t.children[s];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new L,Dn=new L,Vr=new L,Bn=new L,Ui=new L,Di=new L,Ta=new L,Wr=new L,qr=new L,Yr=new L,$r=new xt,Kr=new xt,Jr=new xt;class pn{constructor(t=new L,i=new L,s=new L){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,r){r.subVectors(s,i),Mn.subVectors(t,i),r.cross(Mn);let o=r.lengthSq();if(o>0)return r.multiplyScalar(1/Math.sqrt(o));return r.set(0,0,0)}static getBarycoord(t,i,s,r,o){Mn.subVectors(r,i),Dn.subVectors(s,i),Vr.subVectors(t,i);let a=Mn.dot(Mn),c=Mn.dot(Dn),h=Mn.dot(Vr),u=Dn.dot(Dn),f=Dn.dot(Vr),d=a*u-c*c;if(d===0)return o.set(0,0,0),null;let m=1/d,p=(u*h-c*f)*m,x=(a*f-c*h)*m;return o.set(1-p-x,x,p)}static containsPoint(t,i,s,r){if(this.getBarycoord(t,i,s,r,Bn)===null)return!1;return Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,i,s,r,o,a,c,h){if(this.getBarycoord(t,i,s,r,Bn)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(o,Bn.x),h.addScaledVector(a,Bn.y),h.addScaledVector(c,Bn.z),h}static getInterpolatedAttribute(t,i,s,r,o,a){return $r.setScalar(0),Kr.setScalar(0),Jr.setScalar(0),$r.fromBufferAttribute(t,i),Kr.fromBufferAttribute(t,s),Jr.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector($r,o.x),a.addScaledVector(Kr,o.y),a.addScaledVector(Jr,o.z),a}static isFrontFacing(t,i,s,r){return Mn.subVectors(s,i),Dn.subVectors(t,i),Mn.cross(Dn).dot(r)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,r){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,s,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),Mn.cross(Dn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return pn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,r,o){return pn.getInterpolation(t,this.a,this.b,this.c,i,s,r,o)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,r=this.b,o=this.c,a,c;Ui.subVectors(r,s),Di.subVectors(o,s),Wr.subVectors(t,s);let h=Ui.dot(Wr),u=Di.dot(Wr);if(h<=0&&u<=0)return i.copy(s);qr.subVectors(t,r);let f=Ui.dot(qr),d=Di.dot(qr);if(f>=0&&d<=f)return i.copy(r);let m=h*d-f*u;if(m<=0&&h>=0&&f<=0)return a=h/(h-f),i.copy(s).addScaledVector(Ui,a);Yr.subVectors(t,o);let p=Ui.dot(Yr),x=Di.dot(Yr);if(x>=0&&p<=x)return i.copy(o);let S=p*u-h*x;if(S<=0&&u>=0&&x<=0)return c=u/(u-x),i.copy(s).addScaledVector(Di,c);let y=f*x-p*d;if(y<=0&&d-f>=0&&p-x>=0)return Ta.subVectors(o,r),c=(d-f)/(d-f+(p-x)),i.copy(r).addScaledVector(Ta,c);let g=1/(y+S+m);return a=S*g,c=m*g,i.copy(s).addScaledVector(Ui,a).addScaledVector(Di,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Qr(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class Le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let r=t;if(r&&r.isColor)this.copy(r);else if(typeof r==="number")this.setHex(r);else if(typeof r==="string")this.setStyle(r)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ct.toWorkingColorSpace(this,i),this}setRGB(t,i,s,r=ct.workingColorSpace){return this.r=t,this.g=i,this.b=s,ct.toWorkingColorSpace(this,r),this}setHSL(t,i,s,r=ct.workingColorSpace){if(t=Ao(t,1),i=kt(i,0,1),s=kt(s,0,1),i===0)this.r=this.g=this.b=s;else{let o=s<=0.5?s*(1+i):s+i-s*i,a=2*s-o;this.r=Qr(a,o,t+0.3333333333333333),this.g=Qr(a,o,t),this.b=Qr(a,o,t-0.3333333333333333)}return ct.toWorkingColorSpace(this,r),this}setStyle(t,i="srgb"){function s(o){if(o===void 0)return;if(parseFloat(o)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,i);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,i);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,i);else if(a===6)return this.setHex(parseInt(o,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=Dl[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ct.fromWorkingColorSpace(jt.copy(this),t),Math.round(kt(jt.r*255,0,255))*65536+Math.round(kt(jt.g*255,0,255))*256+Math.round(kt(jt.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=ct.workingColorSpace){ct.fromWorkingColorSpace(jt.copy(this),i);let{r:s,g:r,b:o}=jt,a=Math.max(s,r,o),c=Math.min(s,r,o),h,u,f=(c+a)/2;if(c===a)h=0,u=0;else{let d=a-c;switch(u=f<=0.5?d/(a+c):d/(2-a-c),a){case s:h=(r-o)/d+(r<o?6:0);break;case r:h=(o-s)/d+2;break;case o:h=(s-r)/d+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,i=ct.workingColorSpace){return ct.fromWorkingColorSpace(jt.copy(this),i),t.r=jt.r,t.g=jt.g,t.b=jt.b,t}getStyle(t="srgb"){ct.fromWorkingColorSpace(jt.copy(this),t);let{r:i,g:s,b:r}=jt;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${r.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(r*255)})`}offsetHSL(t,i,s){return this.getHSL($n),this.setHSL($n.h+t,$n.s+i,$n.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL($n),t.getHSL(ks);let s=xs($n.h,ks.h,i),r=xs($n.s,ks.s,i),o=xs($n.l,ks.l,i);return this.setHSL(s,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,r=this.b,o=t.elements;return this.r=o[0]*i+o[3]*s+o[6]*r,this.g=o[1]*i+o[4]*s+o[7]*r,this.b=o[2]*i+o[5]*s+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jt=new Le;Le.NAMES=Dl;var $h=0;class un extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Tn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(r&&r.isColor)r.set(s);else if(r&&r.isVector3&&(s&&s.isVector3))r.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function r(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}if(i){let o=r(t.textures),a=r(t.images);if(o.length>0)s.textures=o;if(a.length>0)s.images=a}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let r=i.length;s=Array(r);for(let o=0;o!==r;++o)s[o]=i[o].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wn extends un{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Ht=new L,Xs=new Se;class Ft{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=i.array[s+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Xs.fromBufferAttribute(this,i),Xs.applyMatrix3(t),this.setXY(i,Xs.x,Xs.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Ht.fromBufferAttribute(this,i),Ht.applyMatrix3(t),this.setXYZ(i,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Ht.fromBufferAttribute(this,i),Ht.applyMatrix4(t),this.setXYZ(i,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Ht.fromBufferAttribute(this,i),Ht.applyNormalMatrix(t),this.setXYZ(i,Ht.x,Ht.y,Ht.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Ht.fromBufferAttribute(this,i),Ht.transformDirection(t),this.setXYZ(i,Ht.x,Ht.y,Ht.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=An(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Mt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=An(i,this.array);return i}setX(t,i){if(this.normalized)i=Mt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=An(i,this.array);return i}setY(t,i){if(this.normalized)i=Mt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=An(i,this.array);return i}setZ(t,i){if(this.normalized)i=Mt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=An(i,this.array);return i}setW(t,i){if(this.normalized)i=Mt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,r){if(t*=this.itemSize,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=r,this}setXYZW(t,i,s,r,o){if(t*=this.itemSize,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array),o=Mt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Ro extends Ft{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Po extends Ft{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Nt extends Ft{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Kh=0,dn=new Xe,jr=new Tt,Bi=new L,hn=new sn,as=new sn,Yt=new L;class Bt extends xi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Ol(t))?Po:Ro)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let o=new et().getNormalMatrix(t);s.applyNormalMatrix(o),s.needsUpdate=!0}let r=this.attributes.tangent;if(r!==void 0)r.transformDirection(t),r.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,i,s){return dn.makeTranslation(t,i,s),this.applyMatrix4(dn),this}scale(t,i,s){return dn.makeScale(t,i,s),this.applyMatrix4(dn),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];s.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(s,3))}else{for(let s=0,r=i.count;s<r;s++){let o=t[s];i.setXYZ(s,o.x,o.y,o.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new sn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,r=i.length;s<r;s++){let o=i[s];if(hn.setFromBufferAttribute(o),this.morphTargetsRelative)Yt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Yt);else this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new _n;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let s=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),i)for(let o=0,a=i.length;o<a;o++){let c=i[o];if(as.setFromBufferAttribute(c),this.morphTargetsRelative)Yt.addVectors(hn.min,as.min),hn.expandByPoint(Yt),Yt.addVectors(hn.max,as.max),hn.expandByPoint(Yt);else hn.expandByPoint(as.min),hn.expandByPoint(as.max)}hn.getCenter(s);let r=0;for(let o=0,a=t.count;o<a;o++)Yt.fromBufferAttribute(t,o),r=Math.max(r,s.distanceToSquared(Yt));if(i)for(let o=0,a=i.length;o<a;o++){let c=i[o],h=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++){if(Yt.fromBufferAttribute(c,u),h)Bi.fromBufferAttribute(t,u),Yt.add(Bi);r=Math.max(r,s.distanceToSquared(Yt))}}if(this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:r,uv:o}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Ft(new Float32Array(4*s.count),4));let a=this.getAttribute("tangent"),c=[],h=[];for(let C=0;C<s.count;C++)c[C]=new L,h[C]=new L;let u=new L,f=new L,d=new L,m=new Se,p=new Se,x=new Se,S=new L,y=new L;function g(C,k,T){u.fromBufferAttribute(s,C),f.fromBufferAttribute(s,k),d.fromBufferAttribute(s,T),m.fromBufferAttribute(o,C),p.fromBufferAttribute(o,k),x.fromBufferAttribute(o,T),f.sub(u),d.sub(u),p.sub(m),x.sub(m);let E=1/(p.x*x.y-x.x*p.y);if(!isFinite(E))return;S.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(E),y.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(E),c[C].add(S),c[k].add(S),c[T].add(S),h[C].add(y),h[k].add(y),h[T].add(y)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let C=0,k=_.length;C<k;++C){let T=_[C],{start:E,count:z}=T;for(let X=E,W=E+z;X<W;X+=3)g(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new L,v=new L,w=new L,O=new L;function R(C){w.fromBufferAttribute(r,C),O.copy(w);let k=c[C];M.copy(k),M.sub(w.multiplyScalar(w.dot(k))).normalize(),v.crossVectors(O,k);let E=v.dot(h[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,E)}for(let C=0,k=_.length;C<k;++C){let T=_[C],{start:E,count:z}=T;for(let X=E,W=E+z;X<W;X+=3)R(t.getX(X+0)),R(t.getX(X+1)),R(t.getX(X+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ft(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let m=0,p=s.count;m<p;m++)s.setXYZ(m,0,0,0);let r=new L,o=new L,a=new L,c=new L,h=new L,u=new L,f=new L,d=new L;if(t)for(let m=0,p=t.count;m<p;m+=3){let x=t.getX(m+0),S=t.getX(m+1),y=t.getX(m+2);r.fromBufferAttribute(i,x),o.fromBufferAttribute(i,S),a.fromBufferAttribute(i,y),f.subVectors(a,o),d.subVectors(r,o),f.cross(d),c.fromBufferAttribute(s,x),h.fromBufferAttribute(s,S),u.fromBufferAttribute(s,y),c.add(f),h.add(f),u.add(f),s.setXYZ(x,c.x,c.y,c.z),s.setXYZ(S,h.x,h.y,h.z),s.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,p=i.count;m<p;m+=3)r.fromBufferAttribute(i,m+0),o.fromBufferAttribute(i,m+1),a.fromBufferAttribute(i,m+2),f.subVectors(a,o),d.subVectors(r,o),f.cross(d),s.setXYZ(m+0,f.x,f.y,f.z),s.setXYZ(m+1,f.x,f.y,f.z),s.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Yt.fromBufferAttribute(t,i),Yt.normalize(),t.setXYZ(i,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:f,normalized:d}=c,m=new u.constructor(h.length*f),p=0,x=0;for(let S=0,y=h.length;S<y;S++){if(c.isInterleavedBufferAttribute)p=h[S]*c.data.stride+c.offset;else p=h[S]*f;for(let g=0;g<f;g++)m[x++]=u[p++]}return new Ft(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Bt,s=this.index.array,r=this.attributes;for(let c in r){let h=r[c],u=t(h,s);i.setAttribute(c,u)}let o=this.morphAttributes;for(let c in o){let h=[],u=o[c];for(let f=0,d=u.length;f<d;f++){let m=u[f],p=t(m,s);h.push(p)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let r={},o=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let d=0,m=u.length;d<m;d++){let p=u[d];f.push(p.toJSON(t.data))}if(f.length>0)r[h]=f,o=!0}if(o)t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(i))}let o=t.morphAttributes;for(let u in o){let f=[],d=o[u];for(let m=0,p=d.length;m<p;m++)f.push(d[m].clone(i));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var wa=new Xe,ui=new As,Vs=new _n,Ea=new L,Ws=new L,qs=new L,Ys=new L,eo=new L,$s=new L,Ra=new L,Ks=new L;class Fe extends Tt{constructor(t=new Bt,i=new wn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let r=i[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,i){let s=this.geometry,r=s.attributes.position,o=s.morphAttributes.position,a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){$s.set(0,0,0);for(let h=0,u=o.length;h<u;h++){let f=c[h],d=o[h];if(f===0)continue;if(eo.fromBufferAttribute(d,t),a)$s.addScaledVector(eo,f);else $s.addScaledVector(eo.sub(i),f)}i.add($s)}return i}raycast(t,i){let s=this.geometry,r=this.material,o=this.matrixWorld;if(r===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Vs.copy(s.boundingSphere),Vs.applyMatrix4(o),ui.copy(t.ray).recast(t.near),Vs.containsPoint(ui.origin)===!1){if(ui.intersectSphere(Vs,Ea)===null)return;if(ui.origin.distanceToSquared(Ea)>(t.far-t.near)**2)return}if(wa.copy(o).invert(),ui.copy(t.ray).applyMatrix4(wa),s.boundingBox!==null){if(ui.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,ui)}_computeIntersections(t,i,s){let r,o=this.geometry,a=this.material,c=o.index,h=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,{groups:m,drawRange:p}=o;if(c!==null)if(Array.isArray(a))for(let x=0,S=m.length;x<S;x++){let y=m[x],g=a[y.materialIndex],_=Math.max(y.start,p.start),M=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let v=_,w=M;v<w;v+=3){let O=c.getX(v),R=c.getX(v+1),C=c.getX(v+2);if(r=Js(this,g,t,s,u,f,d,O,R,C),r)r.faceIndex=Math.floor(v/3),r.face.materialIndex=y.materialIndex,i.push(r)}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let y=x,g=S;y<g;y+=3){let _=c.getX(y),M=c.getX(y+1),v=c.getX(y+2);if(r=Js(this,a,t,s,u,f,d,_,M,v),r)r.faceIndex=Math.floor(y/3),i.push(r)}}else if(h!==void 0)if(Array.isArray(a))for(let x=0,S=m.length;x<S;x++){let y=m[x],g=a[y.materialIndex],_=Math.max(y.start,p.start),M=Math.min(h.count,Math.min(y.start+y.count,p.start+p.count));for(let v=_,w=M;v<w;v+=3){let O=v,R=v+1,C=v+2;if(r=Js(this,g,t,s,u,f,d,O,R,C),r)r.faceIndex=Math.floor(v/3),r.face.materialIndex=y.materialIndex,i.push(r)}}else{let x=Math.max(0,p.start),S=Math.min(h.count,p.start+p.count);for(let y=x,g=S;y<g;y+=3){let _=y,M=y+1,v=y+2;if(r=Js(this,a,t,s,u,f,d,_,M,v),r)r.faceIndex=Math.floor(y/3),i.push(r)}}}}function Jh(t,i,s,r,o,a,c,h){let u;if(i.side===1)u=r.intersectTriangle(c,a,o,!0,h);else u=r.intersectTriangle(o,a,c,i.side===0,h);if(u===null)return null;Ks.copy(h),Ks.applyMatrix4(t.matrixWorld);let f=s.ray.origin.distanceTo(Ks);if(f<s.near||f>s.far)return null;return{distance:f,point:Ks.clone(),object:t}}function Js(t,i,s,r,o,a,c,h,u,f){t.getVertexPosition(h,Ws),t.getVertexPosition(u,qs),t.getVertexPosition(f,Ys);let d=Jh(t,i,s,r,Ws,qs,Ys,Ra);if(d){let m=new L;if(pn.getBarycoord(Ra,Ws,qs,Ys,m),o)d.uv=pn.getInterpolatedAttribute(o,h,u,f,m,new Se);if(a)d.uv1=pn.getInterpolatedAttribute(a,h,u,f,m,new Se);if(c){if(d.normal=pn.getInterpolatedAttribute(c,h,u,f,m,new L),d.normal.dot(r.direction)>0)d.normal.multiplyScalar(-1)}let p={a:h,b:u,c:f,normal:new L,materialIndex:0};pn.getNormal(Ws,qs,Ys,p.normal),d.face=p,d.barycoord=m}return d}class Ct extends Bt{constructor(t=1,i=1,s=1,r=1,o=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:r,heightSegments:o,depthSegments:a};let c=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let h=[],u=[],f=[],d=[],m=0,p=0;x("z","y","x",-1,-1,s,i,t,a,o,0),x("z","y","x",1,-1,s,i,-t,a,o,1),x("x","z","y",1,1,t,s,i,r,a,2),x("x","z","y",1,-1,t,s,-i,r,a,3),x("x","y","z",1,-1,t,i,s,r,o,4),x("x","y","z",-1,-1,t,i,-s,r,o,5),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function x(S,y,g,_,M,v,w,O,R,C,k){let T=v/R,E=w/C,z=v/2,X=w/2,W=O/2,q=R+1,te=C+1,Y=0,se=0,V=new L;for(let ue=0;ue<te;ue++){let fe=ue*E-X;for(let Ne=0;Ne<q;Ne++){let He=Ne*T-z;V[S]=He*_,V[y]=fe*M,V[g]=W,u.push(V.x,V.y,V.z),V[S]=0,V[y]=0,V[g]=O>0?1:-1,f.push(V.x,V.y,V.z),d.push(Ne/R),d.push(1-ue/C),Y+=1}}for(let ue=0;ue<C;ue++)for(let fe=0;fe<R;fe++){let Ne=m+fe+q*ue,He=m+fe+q*(ue+1),Q=m+(fe+1)+q*(ue+1),le=m+(fe+1)+q*ue;h.push(Ne,He,le),h.push(He,Q,le),se+=6}c.addGroup(p,se,k),p+=se,m+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(t){let i={};for(let s in t){i[s]={};for(let r in t[s]){let o=t[s][r];if(o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion))if(o.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][r]=null;else i[s][r]=o.clone();else if(Array.isArray(o))i[s][r]=o.slice();else i[s][r]=o}}return i}function nn(t){let i={};for(let s=0;s<t.length;s++){let r=Ji(t[s]);for(let o in r)i[o]=r[o]}return i}function Qh(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function Bl(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return ct.workingColorSpace}var jh={clone:Ji,merge:nn},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends un{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;if(a&&a.isTexture)i.uniforms[r]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)i.uniforms[r]={type:"c",value:a.getHex()};else if(a&&a.isVector2)i.uniforms[r]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)i.uniforms[r]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)i.uniforms[r]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)i.uniforms[r]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)i.uniforms[r]={type:"m4",value:a.toArray()};else i.uniforms[r]={value:a}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let r in this.extensions)if(this.extensions[r]===!0)s[r]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Lo extends Tt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Kn=new L,Pa=new Se,La=new Se;class Xt extends Lo{constructor(t=50,i=1,s=0.1,r=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=r,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_s*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(_s*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Kn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,i){return this.getViewBounds(t,Pa,La),i.subVectors(La,Pa)}setViewOffset(t,i,s,r,o,a){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(_s*0.5*this.fov)/this.zoom,s=2*i,r=this.aspect*s,o=-0.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=a;o+=a.offsetX*r/h,i-=a.offsetY*s/u,r*=a.width/h,s*=a.height/u}let c=this.filmOffset;if(c!==0)o+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(o,o+r,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var Gi=-90,Hi=1;class Gl extends Tt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(Gi,Hi,t,i);r.layers=this.layers,this.add(r);let o=new Xt(Gi,Hi,t,i);o.layers=this.layers,this.add(o);let a=new Xt(Gi,Hi,t,i);a.layers=this.layers,this.add(a);let c=new Xt(Gi,Hi,t,i);c.layers=this.layers,this.add(c);let h=new Xt(Gi,Hi,t,i);h.layers=this.layers,this.add(h);let u=new Xt(Gi,Hi,t,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,r,o,a,c,h]=i;for(let u of i)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of i)this.add(u),u.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:r}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[o,a,c,h,u,f]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,r),t.render(i,o),t.setRenderTarget(s,1,r),t.render(i,a),t.setRenderTarget(s,2,r),t.render(i,c),t.setRenderTarget(s,3,r),t.render(i,h),t.setRenderTarget(s,4,r),t.render(i,u),s.texture.generateMipmaps=S,t.setRenderTarget(s,5,r),t.render(i,f),t.setRenderTarget(d,m,p),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class Co extends Zt{constructor(t,i,s,r,o,a,c,h,u,f){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,r,o,a,c,h,u,f);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hl extends jn{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},r=[s,s,s,s,s,s];this.texture=new Co(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ct(5,5,5),o=new Zn({name:"CubemapFromEquirect",uniforms:Ji(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=i;let a=new Fe(r,o),c=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new Gl(1,10,this).update(t,a),i.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,i,s,r){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(i,s,r);t.setRenderTarget(o)}}var to=new L,nu=new L,iu=new et;class Jn{constructor(t=new L(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,r){return this.normal.set(t,i,s),this.constant=r,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let r=to.subVectors(s,i).cross(nu.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(to),r=this.normal.dot(s);if(r===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let o=-(t.start.dot(this.normal)+this.constant)/r;if(o<0||o>1)return null;return i.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||iu.getNormalMatrix(t),r=this.coplanarPoint(to).applyMatrix4(t),o=this.normal.applyMatrix3(s).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var fi=new _n,Qs=new L;class yr{constructor(t=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn,a=new Jn){this.planes=[t,i,s,r,o,a]}set(t,i,s,r,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(i),c[2].copy(s),c[3].copy(r),c[4].copy(o),c[5].copy(a),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],m=r[7],p=r[8],x=r[9],S=r[10],y=r[11],g=r[12],_=r[13],M=r[14],v=r[15];if(s[0].setComponents(h-o,m-u,y-p,v-g).normalize(),s[1].setComponents(h+o,m+u,y+p,v+g).normalize(),s[2].setComponents(h+a,m+f,y+x,v+_).normalize(),s[3].setComponents(h-a,m-f,y-x,v-_).normalize(),s[4].setComponents(h-c,m-d,y-S,v-M).normalize(),i===2000)s[5].setComponents(h+c,m+d,y+S,v+M).normalize();else if(i===2001)s[5].setComponents(c,d,S,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();fi.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=0.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let i=this.planes,s=t.center,r=-t.radius;for(let o=0;o<6;o++)if(i[o].distanceToPoint(s)<r)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let r=i[s];if(Qs.x=r.normal.x>0?t.max.x:t.min.x,Qs.y=r.normal.y>0?t.max.y:t.min.y,Qs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zl(){let t=null,i=!1,s=null,r=null;function o(a,c){s(a,c),r=t.requestAnimationFrame(o)}return{start:function(){if(i===!0)return;if(s===null)return;r=t.requestAnimationFrame(o),i=!0},stop:function(){t.cancelAnimationFrame(r),i=!1},setAnimationLoop:function(a){s=a},setContext:function(a){t=a}}}function su(t){let i=new WeakMap;function s(h,u){let{array:f,usage:d}=h,m=f.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,f,d),h.onUploadCallback();let x;if(f instanceof Float32Array)x=t.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=t.SHORT;else if(f instanceof Uint32Array)x=t.UNSIGNED_INT;else if(f instanceof Int32Array)x=t.INT;else if(f instanceof Int8Array)x=t.BYTE;else if(f instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,f){let{array:d,updateRanges:m}=u;if(t.bindBuffer(f,h),m.length===0)t.bufferSubData(f,0,d);else{m.sort((x,S)=>x.start-S.start);let p=0;for(let x=1;x<m.length;x++){let S=m[p],y=m[x];if(y.start<=S.start+S.count+1)S.count=Math.max(S.count,y.start+y.count-S.start);else++p,m[p]=y}m.length=p+1;for(let x=0,S=m.length;x<S;x++){let y=m[x];t.bufferSubData(f,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(h){if(h.isInterleavedBufferAttribute)h=h.data;return i.get(h)}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=i.get(h);if(u)t.deleteBuffer(u.buffer),i.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let d=i.get(h);if(!d||d.version<h.version)i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=i.get(h);if(f===void 0)i.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,u),f.version=h.version}}return{get:o,remove:a,update:c}}class yi extends Bt{constructor(t=1,i=1,s=1,r=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:r};let o=t/2,a=i/2,c=Math.floor(s),h=Math.floor(r),u=c+1,f=h+1,d=t/c,m=i/h,p=[],x=[],S=[],y=[];for(let g=0;g<f;g++){let _=g*m-a;for(let M=0;M<u;M++){let v=M*d-o;x.push(v,-_,0),S.push(0,0,1),y.push(M/c),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<c;_++){let M=_+u*g,v=_+u*(g+1),w=_+1+u*(g+1),O=_+1+u*g;p.push(M,v,O),p.push(v,w,O)}this.setIndex(p),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(S,3)),this.setAttribute("uv",new Nt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}var ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,du=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xu=`#ifdef USE_IRIDESCENCE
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
#endif`,yu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ru=`#define PI 3.141592653589793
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
} // validated`,Pu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lu=`vec3 transformedNormal = objectNormal;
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
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ku=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wu=`#ifdef USE_GRADIENTMAP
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
}`,qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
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
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`;var of=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,ed=`#ifdef USE_TRANSMISSION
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
#endif`,td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,od=`uniform sampler2D t2D;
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ld=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`#include <common>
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
}`,fd=`#if DEPTH_PACKING == 3200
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
}`,dd=`#define DISTANCE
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
}`,pd=`#define DISTANCE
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`uniform float scale;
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
}`,xd=`uniform vec3 diffuse;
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
}`,yd=`#include <common>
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
}`,Sd=`uniform vec3 diffuse;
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
}`,vd=`#define LAMBERT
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
}`,bd=`#define LAMBERT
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
}`,Md=`#define MATCAP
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
}`,Ad=`#define MATCAP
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
}`,Td=`#define NORMAL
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
}`,wd=`#define NORMAL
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
}`,Ed=`#define PHONG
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
}`,Rd=`#define PHONG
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
}`,Ld=`#define STANDARD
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
}`,Cd=`#define TOON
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
}`,zd=`#define TOON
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
}`,Id=`uniform float size;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Nd=`uniform vec3 color;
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
}`,Ud=`uniform float rotation;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ru,alphahash_pars_fragment:ou,alphamap_fragment:au,alphamap_pars_fragment:lu,alphatest_fragment:cu,alphatest_pars_fragment:hu,aomap_fragment:uu,aomap_pars_fragment:fu,batching_pars_vertex:du,batching_vertex:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:_u,iridescence_fragment:xu,bumpmap_pars_fragment:yu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:vu,clipping_planes_pars_vertex:bu,clipping_planes_vertex:Mu,color_fragment:Au,color_pars_fragment:Tu,color_pars_vertex:wu,color_vertex:Eu,common:Ru,cube_uv_reflection_fragment:Pu,defaultnormal_vertex:Lu,displacementmap_pars_vertex:Cu,displacementmap_vertex:zu,emissivemap_fragment:Iu,emissivemap_pars_fragment:Ou,colorspace_fragment:Fu,colorspace_pars_fragment:Nu,envmap_fragment:Uu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Bu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:Ju,envmap_vertex:Hu,fog_vertex:Zu,fog_pars_vertex:ku,fog_fragment:Xu,fog_pars_fragment:Vu,gradientmap_pars_fragment:Wu,lightmap_pars_fragment:qu,lights_lambert_fragment:Yu,lights_lambert_pars_fragment:$u,lights_pars_begin:Ku,lights_toon_fragment:Qu,lights_toon_pars_fragment:ju,lights_phong_fragment:ef,lights_phong_pars_fragment:tf,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:rf,lights_fragment_maps:of,lights_fragment_end:af,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:uf,map_fragment:ff,map_pars_fragment:df,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:_f,morphinstance_vertex:xf,morphcolor_vertex:yf,morphnormal_vertex:Sf,morphtarget_pars_vertex:vf,morphtarget_vertex:bf,normal_fragment_begin:Mf,normal_fragment_maps:Af,normal_pars_fragment:Tf,normal_pars_vertex:wf,normal_vertex:Ef,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:zf,opaque_fragment:If,packing:Of,premultiplied_alpha_fragment:Ff,project_vertex:Nf,dithering_fragment:Uf,dithering_pars_fragment:Df,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Zf,shadowmap_vertex:kf,shadowmask_pars_fragment:Xf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:qf,skinnormal_vertex:Yf,specularmap_fragment:$f,specularmap_pars_fragment:Kf,tonemapping_fragment:Jf,tonemapping_pars_fragment:Qf,transmission_fragment:jf,transmission_pars_fragment:ed,uv_pars_fragment:td,uv_pars_vertex:nd,uv_vertex:id,worldpos_vertex:sd,background_vert:rd,background_frag:od,backgroundCube_vert:ad,backgroundCube_frag:ld,cube_vert:cd,cube_frag:hd,depth_vert:ud,depth_frag:fd,distanceRGBA_vert:dd,distanceRGBA_frag:pd,equirect_vert:md,equirect_frag:gd,linedashed_vert:_d,linedashed_frag:xd,meshbasic_vert:yd,meshbasic_frag:Sd,meshlambert_vert:vd,meshlambert_frag:bd,meshmatcap_vert:Md,meshmatcap_frag:Ad,meshnormal_vert:Td,meshnormal_frag:wd,meshphong_vert:Ed,meshphong_frag:Rd,meshphysical_vert:Pd,meshphysical_frag:Ld,meshtoon_vert:Cd,meshtoon_frag:zd,points_vert:Id,points_frag:Od,shadow_vert:Fd,shadow_frag:Nd,sprite_vert:Ud,sprite_frag:Dd},pe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Se(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ln={basic:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Le(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:nn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:nn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Le(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:nn([pe.points,pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:nn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:nn([pe.common,pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:nn([pe.sprite,pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:nn([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:nn([pe.lights,pe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ln.physical={uniforms:nn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var js={r:0,b:0,g:0},di=new mn,Bd=new Xe;function Gd(t,i,s,r,o,a,c){let h=new Le(0),u=a===!0?0:1,f,d,m=null,p=0,x=null;function S(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture)v=(M.backgroundBlurriness>0?s:i).get(v);return v}function y(M){let v=!1,w=S(M);if(w===null)_(h,u);else if(w&&w.isColor)_(w,1),v=!0;let O=t.xr.getEnvironmentBlendMode();if(O==="additive")r.buffers.color.setClear(0,0,0,1,c);else if(O==="alpha-blend")r.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||v)r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(M,v){let w=S(v);if(w&&(w.isCubeTexture||w.mapping===306)){if(d===void 0)d=new Fe(new Ct(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ji(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(O,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d);if(di.copy(v.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)di.y*=-1,di.z*=-1;if(d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Bd.makeRotationFromEuler(di)),d.material.toneMapped=ct.getTransfer(w.colorSpace)!=="srgb",m!==w||p!==w.version||x!==t.toneMapping)d.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)}else if(w&&w.isTexture){if(f===void 0)f=new Fe(new yi(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ji(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f);if(f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.toneMapped=ct.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||p!==w.version||x!==t.toneMapping)f.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)}}function _(M,v){M.getRGB(js,Bl(t)),r.buffers.color.setClear(js.r,js.g,js.b,v,c)}return{getClearColor:function(){return h},setClearColor:function(M,v=1){h.set(M),u=v,_(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,_(h,u)},render:y,addToRenderList:g}}function Hd(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},o=p(null),a=o,c=!1;function h(E,z,X,W,q){let te=!1,Y=m(W,X,z);if(a!==Y)a=Y,f(a.object);if(te=x(E,W,X,q),te)S(E,W,X,q);if(q!==null)i.update(q,t.ELEMENT_ARRAY_BUFFER);if(te||c){if(c=!1,w(E,z,X,W),q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(q).buffer)}}function u(){return t.createVertexArray()}function f(E){return t.bindVertexArray(E)}function d(E){return t.deleteVertexArray(E)}function m(E,z,X){let W=X.wireframe===!0,q=r[E.id];if(q===void 0)q={},r[E.id]=q;let te=q[z.id];if(te===void 0)te={},q[z.id]=te;let Y=te[W];if(Y===void 0)Y=p(u()),te[W]=Y;return Y}function p(E){let z=[],X=[],W=[];for(let q=0;q<s;q++)z[q]=0,X[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:W,object:E,attributes:{},index:null}}function x(E,z,X,W){let q=a.attributes,te=z.attributes,Y=0,se=X.getAttributes();for(let V in se)if(se[V].location>=0){let fe=q[V],Ne=te[V];if(Ne===void 0){if(V==="instanceMatrix"&&E.instanceMatrix)Ne=E.instanceMatrix;if(V==="instanceColor"&&E.instanceColor)Ne=E.instanceColor}if(fe===void 0)return!0;if(fe.attribute!==Ne)return!0;if(Ne&&fe.data!==Ne.data)return!0;Y++}if(a.attributesNum!==Y)return!0;if(a.index!==W)return!0;return!1}function S(E,z,X,W){let q={},te=z.attributes,Y=0,se=X.getAttributes();for(let V in se)if(se[V].location>=0){let fe=te[V];if(fe===void 0){if(V==="instanceMatrix"&&E.instanceMatrix)fe=E.instanceMatrix;if(V==="instanceColor"&&E.instanceColor)fe=E.instanceColor}let Ne={};if(Ne.attribute=fe,fe&&fe.data)Ne.data=fe.data;q[V]=Ne,Y++}a.attributes=q,a.attributesNum=Y,a.index=W}function y(){let E=a.newAttributes;for(let z=0,X=E.length;z<X;z++)E[z]=0}function g(E){_(E,0)}function _(E,z){let X=a.newAttributes,W=a.enabledAttributes,q=a.attributeDivisors;if(X[E]=1,W[E]===0)t.enableVertexAttribArray(E),W[E]=1;if(q[E]!==z)t.vertexAttribDivisor(E,z),q[E]=z}function M(){let E=a.newAttributes,z=a.enabledAttributes;for(let X=0,W=z.length;X<W;X++)if(z[X]!==E[X])t.disableVertexAttribArray(X),z[X]=0}function v(E,z,X,W,q,te,Y){if(Y===!0)t.vertexAttribIPointer(E,z,X,q,te);else t.vertexAttribPointer(E,z,X,W,q,te)}function w(E,z,X,W){y();let q=W.attributes,te=X.getAttributes(),Y=z.defaultAttributeValues;for(let se in te){let V=te[se];if(V.location>=0){let ue=q[se];if(ue===void 0){if(se==="instanceMatrix"&&E.instanceMatrix)ue=E.instanceMatrix;if(se==="instanceColor"&&E.instanceColor)ue=E.instanceColor}if(ue!==void 0){let fe=ue.normalized,Ne=ue.itemSize,He=i.get(ue);if(He===void 0)continue;let{buffer:Q,type:le,bytesPerElement:Ae}=He,ze=le===t.INT||le===t.UNSIGNED_INT||ue.gpuType===1013;if(ue.isInterleavedBufferAttribute){let me=ue.data,Be=me.stride,mt=ue.offset;if(me.isInstancedInterleavedBuffer){for(let it=0;it<V.locationSize;it++)_(V.location+it,me.meshPerAttribute);if(E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=me.meshPerAttribute*me.count}else for(let it=0;it<V.locationSize;it++)g(V.location+it);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let it=0;it<V.locationSize;it++)v(V.location+it,Ne/V.locationSize,le,fe,Be*Ae,(mt+Ne/V.locationSize*it)*Ae,ze)}else{if(ue.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)_(V.location+me,ue.meshPerAttribute);if(E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0)W._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let me=0;me<V.locationSize;me++)g(V.location+me);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let me=0;me<V.locationSize;me++)v(V.location+me,Ne/V.locationSize,le,fe,Ne*Ae,Ne/V.locationSize*me*Ae,ze)}}else if(Y!==void 0){let fe=Y[se];if(fe!==void 0)switch(fe.length){case 2:t.vertexAttrib2fv(V.location,fe);break;case 3:t.vertexAttrib3fv(V.location,fe);break;case 4:t.vertexAttrib4fv(V.location,fe);break;default:t.vertexAttrib1fv(V.location,fe)}}}}M()}function O(){k();for(let E in r){let z=r[E];for(let X in z){let W=z[X];for(let q in W)d(W[q].object),delete W[q];delete z[X]}delete r[E]}}function R(E){if(r[E.id]===void 0)return;let z=r[E.id];for(let X in z){let W=z[X];for(let q in W)d(W[q].object),delete W[q];delete z[X]}delete r[E.id]}function C(E){for(let z in r){let X=r[z];if(X[E.id]===void 0)continue;let W=X[E.id];for(let q in W)d(W[q].object),delete W[q];delete X[E.id]}}function k(){if(T(),c=!0,a===o)return;a=o,f(a.object)}function T(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:k,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Zd(t,i,s){let r;function o(f){r=f}function a(f,d){t.drawArrays(r,f,d),s.update(d,r,1)}function c(f,d,m){if(m===0)return;t.drawArraysInstanced(r,f,d,m),s.update(d,r,m)}function h(f,d,m){if(m===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,d,0,m);let x=0;for(let S=0;S<m;S++)x+=d[S];s.update(x,r,1)}function u(f,d,m,p){if(m===0)return;let x=i.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<f.length;S++)c(f[S],d[S],p[S]);else{x.multiDrawArraysInstancedWEBGL(r,f,0,d,0,p,0,m);let S=0;for(let y=0;y<m;y++)S+=d[y]*p[y];s.update(S,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kd(t,i,s,r){let o;function a(){if(o!==void 0)return o;if(i.has("EXT_texture_filter_anisotropic")===!0){let C=i.get("EXT_texture_filter_anisotropic");o=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(C){if(C!==1023&&r.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(C){let k=C===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(C!==1009&&r.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!k)return!1;return!0}function u(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let f=s.precision!==void 0?s.precision:"highp",d=u(f);if(d!==f)console.warn("THREE.WebGLRenderer:",f,"not supported, using",d,"instead."),f=d;let m=s.logarithmicDepthBuffer===!0,p=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),O=S>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:S,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:O,maxSamples:R}}function Xd(t){let i=this,s=null,r=0,o=!1,a=!1,c=new Jn,h=new et,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||r!==0||o;return o=p,r=m.length,x},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,p){s=d(m,p,0)},this.setState=function(m,p,x){let{clippingPlanes:S,clipIntersection:y,clipShadows:g}=m,_=t.get(m);if(!o||S===null||S.length===0||a&&!g)if(a)d(null);else f();else{let M=a?0:r,v=M*4,w=_.clippingState||null;u.value=w,w=d(S,p,v,x);for(let O=0;O!==v;++O)w[O]=s[O];_.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function f(){if(u.value!==s)u.value=s,u.needsUpdate=r>0;i.numPlanes=r,i.numIntersection=0}function d(m,p,x,S){let y=m!==null?m.length:0,g=null;if(y!==0){if(g=u.value,S!==!0||g===null){let _=x+y*4,M=p.matrixWorldInverse;if(h.getNormalMatrix(M),g===null||g.length<_)g=new Float32Array(_);for(let v=0,w=x;v!==y;++v,w+=4)c.copy(m[v]).applyMatrix4(M,h),c.normal.toArray(g,w),g[w+3]=c.constant}u.value=g,u.needsUpdate=!0}return i.numPlanes=y,i.numIntersection=0,g}}function Vd(t){let i=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function r(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(i.has(c)){let u=i.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let f=new Hl(u.height);return f.fromEquirectangularTexture(t,c),i.set(c,f),c.addEventListener("dispose",o),s(f.texture,c.mapping)}else return null}}return c}function o(c){let h=c.target;h.removeEventListener("dispose",o);let u=i.get(h);if(u!==void 0)i.delete(h),u.dispose()}function a(){i=new WeakMap}return{get:r,dispose:a}}class Ts extends Lo{constructor(t=-1,i=1,s=1,r=-1,o=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,r,o,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=s-t,a=s+t,c=r+i,h=r-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var Yi=4,Ca=[0.125,0.215,0.35,0.446,0.526,0.582],gi=20,no=new Ts,za=new Le,io=null,so=0,ro=0,oo=!1,mi=(1+Math.sqrt(5))/2,Zi=1/mi,Ia=[new L(-mi,Zi,0),new L(mi,Zi,0),new L(-Zi,0,mi),new L(Zi,0,mi),new L(0,mi,-Zi),new L(0,mi,Zi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,r=100){io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,s,r,o),i>0)this._blur(o,0,0,i);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Na(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Fa(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(io,so,ro),this._renderer.xr.enabled=oo,t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},r=Oa(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Oa(t,i,s);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wd(o)),this._blurMaterial=qd(o,t,i)}return r}_compileMaterial(t){let i=new Fe(this._lodPlanes[0],t);this._renderer.compile(i,no)}_sceneToCubeUV(t,i,s,r){let c=new Xt(90,1,i,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,{autoClear:d,toneMapping:m}=f;f.getClearColor(za),f.toneMapping=0,f.autoClear=!1;let p=new wn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new Fe(new Ct,p),S=!1,y=t.background;if(y){if(y.isColor)p.color.copy(y),t.background=null,S=!0}else p.color.copy(za),S=!0;for(let g=0;g<6;g++){let _=g%3;if(_===0)c.up.set(0,h[g],0),c.lookAt(u[g],0,0);else if(_===1)c.up.set(0,0,h[g]),c.lookAt(0,u[g],0);else c.up.set(0,h[g],0),c.lookAt(0,0,u[g]);let M=this._cubeSize;if(er(r,_*M,g>2?M:0,M,M),f.setRenderTarget(r),S)f.render(x,c);f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=m,f.autoClear=d,t.background=y}_textureToCubeUV(t,i){let s=this._renderer,r=t.mapping===301||t.mapping===302;if(r){if(this._cubemapMaterial===null)this._cubemapMaterial=Na();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Fa();let o=r?this._cubemapMaterial:this._equirectMaterial,a=new Fe(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let h=this._cubeSize;er(i,0,0,3*h,2*h),s.setRenderTarget(i),s.render(a,no)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Ia[(r-o-1)%Ia.length];this._blur(t,o-1,o,a,c)}i.autoClear=s}_blur(t,i,s,r,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,i,s,r,"latitudinal",o),this._halfBlur(a,t,s,s,r,"longitudinal",o)}_halfBlur(t,i,s,r,o,a,c){let h=this._renderer,u=this._blurMaterial;if(a!=="latitudinal"&&a!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Fe(this._lodPlanes[r],u),m=u.uniforms,p=this._sizeLods[s]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*gi-1),S=o/x,y=isFinite(o)?1+Math.floor(f*S):gi;if(y>gi)console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${gi}`);let g=[],_=0;for(let R=0;R<gi;++R){let C=R/S,k=Math.exp(-C*C/2);if(g.push(k),R===0)_+=k;else if(R<y)_+=2*k}for(let R=0;R<g.length;R++)g[R]=g[R]/_;if(m.envMap.value=t.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=a==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:M}=this;m.dTheta.value=x,m.mipInt.value=M-s;let v=this._sizeLods[r],w=3*v*(r>M-Yi?r-M+Yi:0),O=4*(this._cubeSize-v);er(i,w,O,3*v,2*v),h.setRenderTarget(i),h.render(d,no)}}function Wd(t){let i=[],s=[],r=[],o=t,a=t-Yi+1+Ca.length;for(let c=0;c<a;c++){let h=Math.pow(2,o);s.push(h);let u=1/h;if(c>t-Yi)u=Ca[c-t+Yi-1];else if(c===0)u=0;r.push(u);let f=1/(h-2),d=-f,m=1+f,p=[d,d,m,d,m,m,d,d,m,m,d,m],x=6,S=6,y=3,g=2,_=1,M=new Float32Array(y*S*x),v=new Float32Array(g*S*x),w=new Float32Array(_*S*x);for(let R=0;R<x;R++){let C=R%3*2/3-1,k=R>2?0:-1,T=[C,k,0,C+0.6666666666666666,k,0,C+0.6666666666666666,k+1,0,C,k,0,C+0.6666666666666666,k+1,0,C,k+1,0];M.set(T,y*S*R),v.set(p,g*S*R);let E=[R,R,R,R,R,R];w.set(E,_*S*R)}let O=new Bt;if(O.setAttribute("position",new Ft(M,y)),O.setAttribute("uv",new Ft(v,g)),O.setAttribute("faceIndex",new Ft(w,_)),i.push(O),o>Yi)o--}return{lodPlanes:i,sizeLods:s,sigmas:r}}function Oa(t,i,s){let r=new jn(t,i,s);return r.texture.mapping=306,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function er(t,i,s,r,o){t.viewport.set(i,s,r,o),t.scissor.set(i,s,r,o)}function qd(t,i,s){let r=new Float32Array(gi),o=new L(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fa(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Na(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zo(){return`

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
	`}function Yd(t){let i=new WeakMap,s=null;function r(h){if(h&&h.isTexture){let u=h.mapping,f=u===303||u===304,d=u===301||u===302;if(f||d){let m=i.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(s===null)s=new xo(t);return m=f?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(f&&x&&x.height>0||d&&x&&o(x)){if(s===null)s=new xo(t);return m=f?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),h.addEventListener("dispose",a),m.texture}else return null}}}return h}function o(h){let u=0,f=6;for(let d=0;d<f;d++)if(h[d]!==void 0)u++;return u===f}function a(h){let u=h.target;u.removeEventListener("dispose",a);let f=i.get(u);if(f!==void 0)i.delete(u),f.dispose()}function c(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:r,dispose:c}}function $d(t){let i={};function s(r){if(i[r]!==void 0)return i[r];let o;switch(r){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(r)}return i[r]=o,o}return{has:function(r){return s(r)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(r){let o=s(r);if(o===null)ms("THREE.WebGLRenderer: "+r+" extension not supported.");return o}}}function Kd(t,i,s,r){let o={},a=new WeakMap;function c(m){let p=m.target;if(p.index!==null)i.remove(p.index);for(let S in p.attributes)i.remove(p.attributes[S]);for(let S in p.morphAttributes){let y=p.morphAttributes[S];for(let g=0,_=y.length;g<_;g++)i.remove(y[g])}p.removeEventListener("dispose",c),delete o[p.id];let x=a.get(p);if(x)i.remove(x),a.delete(p);if(r.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;s.memory.geometries--}function h(m,p){if(o[p.id]===!0)return p;return p.addEventListener("dispose",c),o[p.id]=!0,s.memory.geometries++,p}function u(m){let p=m.attributes;for(let S in p)i.update(p[S],t.ARRAY_BUFFER);let x=m.morphAttributes;for(let S in x){let y=x[S];for(let g=0,_=y.length;g<_;g++)i.update(y[g],t.ARRAY_BUFFER)}}function f(m){let p=[],x=m.index,S=m.attributes.position,y=0;if(x!==null){let M=x.array;y=x.version;for(let v=0,w=M.length;v<w;v+=3){let O=M[v+0],R=M[v+1],C=M[v+2];p.push(O,R,R,C,C,O)}}else if(S!==void 0){let M=S.array;y=S.version;for(let v=0,w=M.length/3-1;v<w;v+=3){let O=v+0,R=v+1,C=v+2;p.push(O,R,R,C,C,O)}}else return;let g=new((Ol(p))?Po:Ro)(p,1);g.version=y;let _=a.get(m);if(_)i.remove(_);a.set(m,g)}function d(m){let p=a.get(m);if(p){let x=m.index;if(x!==null){if(p.version<x.version)f(m)}}else f(m);return a.get(m)}return{get:h,update:u,getWireframeAttribute:d}}function Jd(t,i,s){let r;function o(p){r=p}let a,c;function h(p){a=p.type,c=p.bytesPerElement}function u(p,x){t.drawElements(r,x,a,p*c),s.update(x,r,1)}function f(p,x,S){if(S===0)return;t.drawElementsInstanced(r,x,a,p*c,S),s.update(x,r,S)}function d(p,x,S){if(S===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,p,0,S);let g=0;for(let _=0;_<S;_++)g+=x[_];s.update(g,r,1)}function m(p,x,S,y){if(S===0)return;let g=i.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<p.length;_++)f(p[_]/c,x[_],y[_]);else{g.multiDrawElementsInstancedWEBGL(r,x,0,a,p,0,y,0,S);let _=0;for(let M=0;M<S;M++)_+=x[M]*y[M];s.update(_,r,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Qd(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(a/3);break;case t.LINES:s.lines+=h*(a/2);break;case t.LINE_STRIP:s.lines+=h*(a-1);break;case t.LINE_LOOP:s.lines+=h*a;break;case t.POINTS:s.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:o,update:r}}function jd(t,i,s){let r=new WeakMap,o=new xt;function a(c,h,u){let f=c.morphTargetInfluences,d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,p=r.get(h);if(p===void 0||p.count!==m){let T=function(){C.dispose(),r.delete(h),h.removeEventListener("dispose",T)};if(p!==void 0)p.texture.dispose();let x=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],M=h.morphAttributes.color||[],v=0;if(x===!0)v=1;if(S===!0)v=2;if(y===!0)v=3;let w=h.attributes.position.count*v,O=1;if(w>i.maxTextureSize)O=Math.ceil(w/i.maxTextureSize),w=i.maxTextureSize;let R=new Float32Array(w*O*4*m),C=new wo(R,w,O,m);C.type=1015,C.needsUpdate=!0;let k=v*4;for(let E=0;E<m;E++){let z=g[E],X=_[E],W=M[E],q=w*O*4*E;for(let te=0;te<z.count;te++){let Y=te*k;if(x===!0)o.fromBufferAttribute(z,te),R[q+Y+0]=o.x,R[q+Y+1]=o.y,R[q+Y+2]=o.z,R[q+Y+3]=0;if(S===!0)o.fromBufferAttribute(X,te),R[q+Y+4]=o.x,R[q+Y+5]=o.y,R[q+Y+6]=o.z,R[q+Y+7]=0;if(y===!0)o.fromBufferAttribute(W,te),R[q+Y+8]=o.x,R[q+Y+9]=o.y,R[q+Y+10]=o.z,R[q+Y+11]=W.itemSize===4?o.w:1}}p={count:m,texture:C,size:new Se(w,O)},r.set(h,p),h.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let x=0;for(let y=0;y<f.length;y++)x+=f[y];let S=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",S),u.getUniforms().setValue(t,"morphTargetInfluences",f)}u.getUniforms().setValue(t,"morphTargetsTexture",p.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:a}}function ep(t,i,s,r){let o=new WeakMap;function a(u){let f=r.render.frame,d=u.geometry,m=i.get(u,d);if(o.get(m)!==f)i.update(m),o.set(m,f);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(o.get(u)!==f){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);o.set(u,f)}}if(u.isSkinnedMesh){let p=u.skeleton;if(o.get(p)!==f)p.update(),o.set(p,f)}return m}function c(){o=new WeakMap}function h(u){let f=u.target;if(f.removeEventListener("dispose",h),s.remove(f.instanceMatrix),f.instanceColor!==null)s.remove(f.instanceColor)}return{update:a,dispose:c}}class Io extends Zt{constructor(t,i,s,r,o,a,c,h,u,f=1026){if(f!==1026&&f!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&f===1026)s=1014;if(s===void 0&&f===1027)s=1020;super(null,r,o,a,c,h,f,s,u);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var kl=new Zt,Ua=new Io(1,1),Xl=new wo,Vl=new Ul,Wl=new Co,Da=[],Ba=[],Ga=new Float32Array(16),Ha=new Float32Array(9),Za=new Float32Array(4);function es(t,i,s){let r=t[0];if(r<=0||r>0)return t;let o=i*s,a=Da[o];if(a===void 0)a=new Float32Array(o),Da[o]=a;if(i!==0){r.toArray(a,0);for(let c=1,h=0;c!==i;++c)h+=s,t[c].toArray(a,h)}return a}function Vt(t,i){if(t.length!==i.length)return!1;for(let s=0,r=t.length;s<r;s++)if(t[s]!==i[s])return!1;return!0}function Wt(t,i){for(let s=0,r=i.length;s<r;s++)t[s]=i[s]}function Sr(t,i){let s=Ba[i];if(s===void 0)s=new Int32Array(i),Ba[i]=s;for(let r=0;r!==i;++r)s[r]=t.allocateTextureUnit();return s}function tp(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function np(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Vt(s,i))return;t.uniform2fv(this.addr,i),Wt(s,i)}}function ip(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(Vt(s,i))return;t.uniform3fv(this.addr,i),Wt(s,i)}}function sp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Vt(s,i))return;t.uniform4fv(this.addr,i),Wt(s,i)}}function rp(t,i){let s=this.cache,r=i.elements;if(r===void 0){if(Vt(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),Wt(s,i)}else{if(Vt(s,r))return;Za.set(r),t.uniformMatrix2fv(this.addr,!1,Za),Wt(s,r)}}function op(t,i){let s=this.cache,r=i.elements;if(r===void 0){if(Vt(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),Wt(s,i)}else{if(Vt(s,r))return;Ha.set(r),t.uniformMatrix3fv(this.addr,!1,Ha),Wt(s,r)}}function ap(t,i){let s=this.cache,r=i.elements;if(r===void 0){if(Vt(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),Wt(s,i)}else{if(Vt(s,r))return;Ga.set(r),t.uniformMatrix4fv(this.addr,!1,Ga),Wt(s,r)}}function lp(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function cp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Vt(s,i))return;t.uniform2iv(this.addr,i),Wt(s,i)}}function hp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(Vt(s,i))return;t.uniform3iv(this.addr,i),Wt(s,i)}}function up(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Vt(s,i))return;t.uniform4iv(this.addr,i),Wt(s,i)}}function fp(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function dp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(Vt(s,i))return;t.uniform2uiv(this.addr,i),Wt(s,i)}}function pp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(Vt(s,i))return;t.uniform3uiv(this.addr,i),Wt(s,i)}}function mp(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(Vt(s,i))return;t.uniform4uiv(this.addr,i),Wt(s,i)}}function gp(t,i,s){let r=this.cache,o=s.allocateTextureUnit();if(r[0]!==o)t.uniform1i(this.addr,o),r[0]=o;let a;if(this.type===t.SAMPLER_2D_SHADOW)Ua.compareFunction=515,a=Ua;else a=kl;s.setTexture2D(i||a,o)}function _p(t,i,s){let r=this.cache,o=s.allocateTextureUnit();if(r[0]!==o)t.uniform1i(this.addr,o),r[0]=o;s.setTexture3D(i||Vl,o)}function xp(t,i,s){let r=this.cache,o=s.allocateTextureUnit();if(r[0]!==o)t.uniform1i(this.addr,o),r[0]=o;s.setTextureCube(i||Wl,o)}function yp(t,i,s){let r=this.cache,o=s.allocateTextureUnit();if(r[0]!==o)t.uniform1i(this.addr,o),r[0]=o;s.setTexture2DArray(i||Xl,o)}function Sp(t){switch(t){case 5126:return tp;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return rp;case 35675:return op;case 35676:return ap;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return yp}}function vp(t,i){t.uniform1fv(this.addr,i)}function bp(t,i){let s=es(i,this.size,2);t.uniform2fv(this.addr,s)}function Mp(t,i){let s=es(i,this.size,3);t.uniform3fv(this.addr,s)}function Ap(t,i){let s=es(i,this.size,4);t.uniform4fv(this.addr,s)}function Tp(t,i){let s=es(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function wp(t,i){let s=es(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Ep(t,i){let s=es(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Rp(t,i){t.uniform1iv(this.addr,i)}function Pp(t,i){t.uniform2iv(this.addr,i)}function Lp(t,i){t.uniform3iv(this.addr,i)}function Cp(t,i){t.uniform4iv(this.addr,i)}function zp(t,i){t.uniform1uiv(this.addr,i)}function Ip(t,i){t.uniform2uiv(this.addr,i)}function Op(t,i){t.uniform3uiv(this.addr,i)}function Fp(t,i){t.uniform4uiv(this.addr,i)}function Np(t,i,s){let r=this.cache,o=i.length,a=Sr(s,o);if(!Vt(r,a))t.uniform1iv(this.addr,a),Wt(r,a);for(let c=0;c!==o;++c)s.setTexture2D(i[c]||kl,a[c])}function Up(t,i,s){let r=this.cache,o=i.length,a=Sr(s,o);if(!Vt(r,a))t.uniform1iv(this.addr,a),Wt(r,a);for(let c=0;c!==o;++c)s.setTexture3D(i[c]||Vl,a[c])}function Dp(t,i,s){let r=this.cache,o=i.length,a=Sr(s,o);if(!Vt(r,a))t.uniform1iv(this.addr,a),Wt(r,a);for(let c=0;c!==o;++c)s.setTextureCube(i[c]||Wl,a[c])}function Bp(t,i,s){let r=this.cache,o=i.length,a=Sr(s,o);if(!Vt(r,a))t.uniform1iv(this.addr,a),Wt(r,a);for(let c=0;c!==o;++c)s.setTexture2DArray(i[c]||Xl,a[c])}function Gp(t){switch(t){case 5126:return vp;case 35664:return bp;case 35665:return Mp;case 35666:return Ap;case 35674:return Tp;case 35675:return wp;case 35676:return Ep;case 5124:case 35670:return Rp;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Cp;case 5125:return zp;case 36294:return Ip;case 36295:return Op;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Bp}}class ql{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Sp(i.type)}}class Yl{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Gp(i.type)}}class $l{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let c=r[o];c.setValue(t,i[c.id],s)}}}var ao=/(\w+)(\])?(\[|\.)?/g;function ka(t,i){t.seq.push(i),t.map[i.id]=i}function Hp(t,i,s){let r=t.name,o=r.length;ao.lastIndex=0;while(!0){let a=ao.exec(r),c=ao.lastIndex,h=a[1],u=a[2]==="]",f=a[3];if(u)h=h|0;if(f===void 0||f==="["&&c+2===o){ka(s,f===void 0?new ql(h,t,i):new Yl(h,t,i));break}else{let m=s.map[h];if(m===void 0)m=new $l(h),ka(s,m);s=m}}}class ys{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let o=t.getActiveUniform(i,r),a=t.getUniformLocation(i,o.name);Hp(o,a,this)}}setValue(t,i,s,r){let o=this.map[i];if(o!==void 0)o.setValue(t,s,r)}setOptional(t,i,s){let r=i[s];if(r!==void 0)this.setValue(t,s,r)}static upload(t,i,s,r){for(let o=0,a=i.length;o!==a;++o){let c=i[o],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,r)}}static seqWithValue(t,i){let s=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];if(a.id in i)s.push(a)}return s}}function Xa(t,i,s){let r=t.createShader(i);return t.shaderSource(r,s),t.compileShader(r),r}var Zp=37297,kp=0;function Xp(t,i){let s=t.split(`
`),r=[],o=Math.max(i-6,0),a=Math.min(i+6,s.length);for(let c=o;c<a;c++){let h=c+1;r.push(`${h===i?">":" "} ${h}: ${s[c]}`)}return r.join(`
`)}var Va=new et;function Vp(t){ct._getMatrix(Va,ct.workingColorSpace,t);let i=`mat3( ${Va.elements.map((s)=>s.toFixed(4))} )`;switch(ct.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function Wa(t,i,s){let r=t.getShaderParameter(i,t.COMPILE_STATUS),o=t.getShaderInfoLog(i).trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return s.toUpperCase()+`

`+o+`

`+Xp(t.getShaderSource(i),c)}else return o}function Wp(t,i){let s=Vp(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function qp(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var tr=new L;function Yp(){ct.getLuminanceCoefficients(tr);let t=tr.x.toFixed(4),i=tr.y.toFixed(4),s=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $p(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function Kp(t){let i=[];for(let s in t){let r=t[s];if(r===!1)continue;i.push("#define "+s+" "+r)}return i.join(`
`)}function Jp(t,i){let s={},r=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=t.getActiveAttrib(i,o),c=a.name,h=1;if(a.type===t.FLOAT_MAT2)h=2;if(a.type===t.FLOAT_MAT3)h=3;if(a.type===t.FLOAT_MAT4)h=4;s[c]={type:a.type,location:t.getAttribLocation(i,c),locationSize:h}}return s}function gs(t){return t!==""}function qa(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function Ya(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(t){return t.replace(Qp,em)}var jp=new Map;function em(t,i){let s=tt[i];if(s===void 0){let r=jp.get(i);if(r!==void 0)s=tt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,r);else throw Error("Can not resolve #include <"+i+">")}return yo(s)}var tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $a(t){return t.replace(tm,nm)}function nm(t,i,s,r){let o="";for(let a=parseInt(i);a<parseInt(s);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Ka(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function im(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function sm(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function rm(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function om(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function am(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,r=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:r,maxMip:s}}function lm(t,i,s,r){let o=t.getContext(),{defines:a,vertexShader:c,fragmentShader:h}=s,u=im(s),f=sm(s),d=rm(s),m=om(s),p=am(s),x=$p(s),S=Kp(a),y=o.createProgram(),g,_,M=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(gs).join(`
`),g.length>0)g+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(gs).join(`
`),_.length>0)_+=`
`}else g=[Ka(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),_=[Ka(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.envMap?"#define "+d:"",s.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?tt.tonemapping_pars_fragment:"",s.toneMapping!==0?qp("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Wp("linearToOutputTexel",s.outputColorSpace),Yp(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(gs).join(`
`);if(c=yo(c),c=qa(c,s),c=Ya(c,s),h=yo(h),h=qa(h,s),h=Ya(h,s),c=$a(c),h=$a(h),s.isRawShaderMaterial!==!0)M=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let v=M+g+c,w=M+_+h,O=Xa(o,o.VERTEX_SHADER,v),R=Xa(o,o.FRAGMENT_SHADER,w);if(o.attachShader(y,O),o.attachShader(y,R),s.index0AttributeName!==void 0)o.bindAttribLocation(y,0,s.index0AttributeName);else if(s.morphTargets===!0)o.bindAttribLocation(y,0,"position");o.linkProgram(y);function C(z){if(t.debug.checkShaderErrors){let X=o.getProgramInfoLog(y).trim(),W=o.getShaderInfoLog(O).trim(),q=o.getShaderInfoLog(R).trim(),te=!0,Y=!0;if(o.getProgramParameter(y,o.LINK_STATUS)===!1)if(te=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(o,y,O,R);else{let se=Wa(o,O,"vertex"),V=Wa(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+X+`
`+se+`
`+V)}else if(X!=="")console.warn("THREE.WebGLProgram: Program Info Log:",X);else if(W===""||q==="")Y=!1;if(Y)z.diagnostics={runnable:te,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:q,prefix:_}}}o.deleteShader(O),o.deleteShader(R),k=new ys(o,y),T=Jp(o,y)}let k;this.getUniforms=function(){if(k===void 0)C(this);return k};let T;this.getAttributes=function(){if(T===void 0)C(this);return T};let E=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=o.getProgramParameter(y,Zp);return E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=kp++,this.cacheKey=i,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=R,this}var cm=0;class Kl{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,r=this._getShaderStage(i),o=this._getShaderStage(s),a=this._getShaderCacheForMaterial(t);if(a.has(r)===!1)a.add(r),r.usedTimes++;if(a.has(o)===!1)a.add(o),o.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Jl(t),i.set(t,s);return s}}class Jl{constructor(t){this.id=cm++,this.code=t,this.usedTimes=0}}function hm(t,i,s,r,o,a,c){let h=new Eo,u=new Kl,f=new Set,d=[],{logarithmicDepthBuffer:m,vertexTextures:p,precision:x}=o,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){if(f.add(T),T===0)return"uv";return`uv${T}`}function g(T,E,z,X,W){let q=X.fog,te=W.geometry,Y=T.isMeshStandardMaterial?X.environment:null,se=(T.isMeshStandardMaterial?s:i).get(T.envMap||Y),V=!!se&&se.mapping===306?se.image.height:null,ue=S[T.type];if(T.precision!==null){if(x=o.getMaxPrecision(T.precision),x!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead.")}let fe=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ne=fe!==void 0?fe.length:0,He=0;if(te.morphAttributes.position!==void 0)He=1;if(te.morphAttributes.normal!==void 0)He=2;if(te.morphAttributes.color!==void 0)He=3;let Q,le,Ae,ze;if(ue){let pt=Ln[ue];Q=pt.vertexShader,le=pt.fragmentShader}else Q=T.vertexShader,le=T.fragmentShader,u.update(T),Ae=u.getVertexShaderID(T),ze=u.getFragmentShaderID(T);let me=t.getRenderTarget(),Be=t.state.buffers.depth.getReversed(),mt=W.isInstancedMesh===!0,it=W.isBatchedMesh===!0,lt=!!T.map,wt=!!T.matcap,D=!!se,Ut=!!T.aoMap,_t=!!T.lightMap,yt=!!T.bumpMap,Te=!!T.normalMap,Et=!!T.displacementMap,Ie=!!T.emissiveMap,Ze=!!T.metalnessMap,P=!!T.roughnessMap,b=T.anisotropy>0,B=T.clearcoat>0,ne=T.dispersion>0,ie=T.iridescence>0,K=T.sheen>0,Oe=T.transmission>0,de=b&&!!T.anisotropyMap,ve=B&&!!T.clearcoatMap,Ve=B&&!!T.clearcoatNormalMap,ae=B&&!!T.clearcoatRoughnessMap,be=ie&&!!T.iridescenceMap,Qe=ie&&!!T.iridescenceThicknessMap,Ue=K&&!!T.sheenColorMap,Me=K&&!!T.sheenRoughnessMap,ke=!!T.specularMap,qe=!!T.specularColorMap,dt=!!T.specularIntensityMap,F=Oe&&!!T.transmissionMap,oe=Oe&&!!T.thicknessMap,j=!!T.gradientMap,ee=!!T.alphaMap,ye=T.alphaTest>0,ge=!!T.alphaHash,Ke=!!T.extensions,Rt=0;if(T.toneMapped){if(me===null||me.isXRRenderTarget===!0)Rt=t.toneMapping}let zt={shaderID:ue,shaderType:T.type,shaderName:T.name,vertexShader:Q,fragmentShader:le,defines:T.defines,customVertexShaderID:Ae,customFragmentShaderID:ze,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:it,batchingColor:it&&W._colorsTexture!==null,instancing:mt,instancingColor:mt&&W.instanceColor!==null,instancingMorph:mt&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:"srgb-linear",alphaToCoverage:!!T.alphaToCoverage,map:lt,matcap:wt,envMap:D,envMapMode:D&&se.mapping,envMapCubeUVHeight:V,aoMap:Ut,lightMap:_t,bumpMap:yt,normalMap:Te,displacementMap:p&&Et,emissiveMap:Ie,normalMapObjectSpace:Te&&T.normalMapType===1,normalMapTangentSpace:Te&&T.normalMapType===0,metalnessMap:Ze,roughnessMap:P,anisotropy:b,anisotropyMap:de,clearcoat:B,clearcoatMap:ve,clearcoatNormalMap:Ve,clearcoatRoughnessMap:ae,dispersion:ne,iridescence:ie,iridescenceMap:be,iridescenceThicknessMap:Qe,sheen:K,sheenColorMap:Ue,sheenRoughnessMap:Me,specularMap:ke,specularColorMap:qe,specularIntensityMap:dt,transmission:Oe,transmissionMap:F,thicknessMap:oe,gradientMap:j,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:ge,combine:T.combine,mapUv:lt&&y(T.map.channel),aoMapUv:Ut&&y(T.aoMap.channel),lightMapUv:_t&&y(T.lightMap.channel),bumpMapUv:yt&&y(T.bumpMap.channel),normalMapUv:Te&&y(T.normalMap.channel),displacementMapUv:Et&&y(T.displacementMap.channel),emissiveMapUv:Ie&&y(T.emissiveMap.channel),metalnessMapUv:Ze&&y(T.metalnessMap.channel),roughnessMapUv:P&&y(T.roughnessMap.channel),anisotropyMapUv:de&&y(T.anisotropyMap.channel),clearcoatMapUv:ve&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(T.sheenRoughnessMap.channel),specularMapUv:ke&&y(T.specularMap.channel),specularColorMapUv:qe&&y(T.specularColorMap.channel),specularIntensityMapUv:dt&&y(T.specularIntensityMap.channel),transmissionMapUv:F&&y(T.transmissionMap.channel),thicknessMapUv:oe&&y(T.thicknessMap.channel),alphaMapUv:ee&&y(T.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Te||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!te.attributes.uv&&(lt||ee),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Be,skinning:W.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:He,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&z.length>0,shadowMapType:t.shadowMap.type,toneMapping:Rt,decodeVideoTexture:lt&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ie&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ke&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&T.extensions.multiDraw===!0||it)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return zt.vertexUv1s=f.has(1),zt.vertexUv2s=f.has(2),zt.vertexUv3s=f.has(3),f.clear(),zt}function _(T){let E=[];if(T.shaderID)E.push(T.shaderID);else E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let z in T.defines)E.push(z),E.push(T.defines[z]);if(T.isRawShaderMaterial===!1)M(E,T),v(E,T),E.push(t.outputColorSpace);return E.push(T.customProgramCacheKey),E.join()}function M(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){if(h.disableAll(),E.supportsVertexTextures)h.enable(0);if(E.instancing)h.enable(1);if(E.instancingColor)h.enable(2);if(E.instancingMorph)h.enable(3);if(E.matcap)h.enable(4);if(E.envMap)h.enable(5);if(E.normalMapObjectSpace)h.enable(6);if(E.normalMapTangentSpace)h.enable(7);if(E.clearcoat)h.enable(8);if(E.iridescence)h.enable(9);if(E.alphaTest)h.enable(10);if(E.vertexColors)h.enable(11);if(E.vertexAlphas)h.enable(12);if(E.vertexUv1s)h.enable(13);if(E.vertexUv2s)h.enable(14);if(E.vertexUv3s)h.enable(15);if(E.vertexTangents)h.enable(16);if(E.anisotropy)h.enable(17);if(E.alphaHash)h.enable(18);if(E.batching)h.enable(19);if(E.dispersion)h.enable(20);if(E.batchingColor)h.enable(21);if(T.push(h.mask),h.disableAll(),E.fog)h.enable(0);if(E.useFog)h.enable(1);if(E.flatShading)h.enable(2);if(E.logarithmicDepthBuffer)h.enable(3);if(E.reverseDepthBuffer)h.enable(4);if(E.skinning)h.enable(5);if(E.morphTargets)h.enable(6);if(E.morphNormals)h.enable(7);if(E.morphColors)h.enable(8);if(E.premultipliedAlpha)h.enable(9);if(E.shadowMapEnabled)h.enable(10);if(E.doubleSided)h.enable(11);if(E.flipSided)h.enable(12);if(E.useDepthPacking)h.enable(13);if(E.dithering)h.enable(14);if(E.transmission)h.enable(15);if(E.sheen)h.enable(16);if(E.opaque)h.enable(17);if(E.pointsUvs)h.enable(18);if(E.decodeVideoTexture)h.enable(19);if(E.decodeVideoTextureEmissive)h.enable(20);if(E.alphaToCoverage)h.enable(21);T.push(h.mask)}function w(T){let E=S[T.type],z;if(E){let X=Ln[E];z=jh.clone(X.uniforms)}else z=T.uniforms;return z}function O(T,E){let z;for(let X=0,W=d.length;X<W;X++){let q=d[X];if(q.cacheKey===E){z=q,++z.usedTimes;break}}if(z===void 0)z=new lm(t,E,T,a),d.push(z);return z}function R(T){if(--T.usedTimes===0){let E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function C(T){u.remove(T)}function k(){u.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:w,acquireProgram:O,releaseProgram:R,releaseShaderCache:C,programs:d,dispose:k}}function um(){let t=new WeakMap;function i(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function r(c){t.delete(c)}function o(c,h,u){t.get(c)[h]=u}function a(){t=new WeakMap}return{has:i,get:s,remove:r,update:o,dispose:a}}function fm(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Ja(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function Qa(){let t=[],i=0,s=[],r=[],o=[];function a(){i=0,s.length=0,r.length=0,o.length=0}function c(m,p,x,S,y,g){let _=t[i];if(_===void 0)_={id:m.id,object:m,geometry:p,material:x,groupOrder:S,renderOrder:m.renderOrder,z:y,group:g},t[i]=_;else _.id=m.id,_.object=m,_.geometry=p,_.material=x,_.groupOrder=S,_.renderOrder=m.renderOrder,_.z=y,_.group=g;return i++,_}function h(m,p,x,S,y,g){let _=c(m,p,x,S,y,g);if(x.transmission>0)r.push(_);else if(x.transparent===!0)o.push(_);else s.push(_)}function u(m,p,x,S,y,g){let _=c(m,p,x,S,y,g);if(x.transmission>0)r.unshift(_);else if(x.transparent===!0)o.unshift(_);else s.unshift(_)}function f(m,p){if(s.length>1)s.sort(m||fm);if(r.length>1)r.sort(p||Ja);if(o.length>1)o.sort(p||Ja)}function d(){for(let m=i,p=t.length;m<p;m++){let x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:r,transparent:o,init:a,push:h,unshift:u,finish:d,sort:f}}function dm(){let t=new WeakMap;function i(r,o){let a=t.get(r),c;if(a===void 0)c=new Qa,t.set(r,[c]);else if(o>=a.length)c=new Qa,a.push(c);else c=a[o];return c}function s(){t=new WeakMap}return{get:i,dispose:s}}function pm(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new L,color:new Le};break;case"SpotLight":s={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":s={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":s={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return t[i.id]=s,s}}}function mm(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var gm=0;function _m(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function xm(t){let i=new pm,s=mm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new L);let o=new L,a=new Xe,c=new Xe;function h(f){let d=0,m=0,p=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let x=0,S=0,y=0,g=0,_=0,M=0,v=0,w=0,O=0,R=0,C=0;f.sort(_m);for(let T=0,E=f.length;T<E;T++){let z=f[T],{color:X,intensity:W,distance:q}=z,te=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=X.r*W,m+=X.g*W,p+=X.b*W;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(z.sh.coefficients[Y],W);C++}else if(z.isDirectionalLight){let Y=i.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let se=z.shadow,V=s.get(z);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,r.directionalShadow[x]=V,r.directionalShadowMap[x]=te,r.directionalShadowMatrix[x]=z.shadow.matrix,M++}r.directional[x]=Y,x++}else if(z.isSpotLight){let Y=i.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(X).multiplyScalar(W),Y.distance=q,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,r.spot[y]=Y;let se=z.shadow;if(z.map){if(r.spotLightMap[O]=z.map,O++,se.updateMatrices(z),z.castShadow)R++}if(r.spotLightMatrix[y]=se.matrix,z.castShadow){let V=s.get(z);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,r.spotShadow[y]=V,r.spotShadowMap[y]=te,w++}y++}else if(z.isRectAreaLight){let Y=i.get(z);Y.color.copy(X).multiplyScalar(W),Y.halfWidth.set(z.width*0.5,0,0),Y.halfHeight.set(0,z.height*0.5,0),r.rectArea[g]=Y,g++}else if(z.isPointLight){let Y=i.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let se=z.shadow,V=s.get(z);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,V.shadowCameraNear=se.camera.near,V.shadowCameraFar=se.camera.far,r.pointShadow[S]=V,r.pointShadowMap[S]=te,r.pointShadowMatrix[S]=z.shadow.matrix,v++}r.point[S]=Y,S++}else if(z.isHemisphereLight){let Y=i.get(z);Y.skyColor.copy(z.color).multiplyScalar(W),Y.groundColor.copy(z.groundColor).multiplyScalar(W),r.hemi[_]=Y,_++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2;else r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2;r.ambient[0]=d,r.ambient[1]=m,r.ambient[2]=p;let k=r.hash;if(k.directionalLength!==x||k.pointLength!==S||k.spotLength!==y||k.rectAreaLength!==g||k.hemiLength!==_||k.numDirectionalShadows!==M||k.numPointShadows!==v||k.numSpotShadows!==w||k.numSpotMaps!==O||k.numLightProbes!==C)r.directional.length=x,r.spot.length=y,r.rectArea.length=g,r.point.length=S,r.hemi.length=_,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=w+O-R,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=C,k.directionalLength=x,k.pointLength=S,k.spotLength=y,k.rectAreaLength=g,k.hemiLength=_,k.numDirectionalShadows=M,k.numPointShadows=v,k.numSpotShadows=w,k.numSpotMaps=O,k.numLightProbes=C,r.version=gm++}function u(f,d){let m=0,p=0,x=0,S=0,y=0,g=d.matrixWorldInverse;for(let _=0,M=f.length;_<M;_++){let v=f[_];if(v.isDirectionalLight){let w=r.directional[m];w.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),m++}else if(v.isSpotLight){let w=r.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),x++}else if(v.isRectAreaLight){let w=r.rectArea[S];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),c.identity(),a.copy(v.matrixWorld),a.premultiply(g),c.extractRotation(a),w.halfWidth.set(v.width*0.5,0,0),w.halfHeight.set(0,v.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),S++}else if(v.isPointLight){let w=r.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let w=r.hemi[y];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),y++}}}return{setup:h,setupView:u,state:r}}function ja(t){let i=new xm(t),s=[],r=[];function o(d){f.camera=d,s.length=0,r.length=0}function a(d){s.push(d)}function c(d){r.push(d)}function h(){i.setup(s)}function u(d){i.setupView(s,d)}let f={lightsArray:s,shadowsArray:r,camera:null,lights:i,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:c}}function ym(t){let i=new WeakMap;function s(o,a=0){let c=i.get(o),h;if(c===void 0)h=new ja(t),i.set(o,[h]);else if(a>=c.length)h=new ja(t),c.push(h);else h=c[a];return h}function r(){i=new WeakMap}return{get:s,dispose:r}}class Ql extends un{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jl extends un{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vm=`uniform sampler2D shadow_pass;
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
}`;function bm(t,i,s){let r=new yr,o=new Se,a=new Se,c=new xt,h=new Ql({depthPacking:3201}),u=new jl,f={},d=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},p=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Sm,fragmentShader:vm}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let S=new Bt;S.setAttribute("position",new Ft(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Fe(S,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(R,C,k){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(R.length===0)return;let T=t.getRenderTarget(),E=t.getActiveCubeFace(),z=t.getActiveMipmapLevel(),X=t.state;X.setBlending(0),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=_!==3&&this.type===3,q=_===3&&this.type!==3;for(let te=0,Y=R.length;te<Y;te++){let se=R[te],V=se.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);let ue=V.getFrameExtents();if(o.multiply(ue),a.copy(V.mapSize),o.x>d||o.y>d){if(o.x>d)a.x=Math.floor(d/ue.x),o.x=a.x*ue.x,V.mapSize.x=a.x;if(o.y>d)a.y=Math.floor(d/ue.y),o.y=a.y*ue.y,V.mapSize.y=a.y}if(V.map===null||W===!0||q===!0){let Ne=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(V.map!==null)V.map.dispose();V.map=new jn(o.x,o.y,Ne),V.map.texture.name=se.name+".shadowMap",V.camera.updateProjectionMatrix()}t.setRenderTarget(V.map),t.clear();let fe=V.getViewportCount();for(let Ne=0;Ne<fe;Ne++){let He=V.getViewport(Ne);c.set(a.x*He.x,a.y*He.y,a.x*He.z,a.y*He.w),X.viewport(c),V.updateMatrices(se,Ne),r=V.getFrustum(),w(C,k,V.camera,se,this.type)}if(V.isPointLightShadow!==!0&&this.type===3)M(V,k);V.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,z)};function M(R,C){let k=i.update(y);if(p.defines.VSM_SAMPLES!==R.blurSamples)p.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new jn(o.x,o.y);p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(C,null,k,p,y,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(C,null,k,x,y,null)}function v(R,C,k,T){let E=null,z=k.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=k.isPointLight===!0?u:h,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=E.uuid,W=C.uuid,q=f[X];if(q===void 0)q={},f[X]=q;let te=q[W];if(te===void 0)te=E.clone(),q[W]=te,C.addEventListener("dispose",O);E=te}if(E.visible=C.visible,E.wireframe=C.wireframe,T===3)E.side=C.shadowSide!==null?C.shadowSide:C.side;else E.side=C.shadowSide!==null?C.shadowSide:m[C.side];if(E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let X=t.properties.get(E);X.light=k}return E}function w(R,C,k,T,E){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&E===3)&&(!R.frustumCulled||r.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,R.matrixWorld);let W=i.update(R),q=R.material;if(Array.isArray(q)){let te=W.groups;for(let Y=0,se=te.length;Y<se;Y++){let V=te[Y],ue=q[V.materialIndex];if(ue&&ue.visible){let fe=v(R,ue,T,E);R.onBeforeShadow(t,R,C,k,W,fe,V),t.renderBufferDirect(k,null,W,fe,R,V),R.onAfterShadow(t,R,C,k,W,fe,V)}}}else if(q.visible){let te=v(R,q,T,E);R.onBeforeShadow(t,R,C,k,W,te,null),t.renderBufferDirect(k,null,W,te,R,null),R.onAfterShadow(t,R,C,k,W,te,null)}}}let X=R.children;for(let W=0,q=X.length;W<q;W++)w(X[W],C,k,T,E)}function O(R){R.target.removeEventListener("dispose",O);for(let k in f){let T=f[k],E=R.target.uuid;if(E in T)T[E].dispose(),delete T[E]}}}var Mm={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Am(t,i){function s(){let F=!1,oe=new xt,j=null,ee=new xt(0,0,0,0);return{setMask:function(ye){if(j!==ye&&!F)t.colorMask(ye,ye,ye,ye),j=ye},setLocked:function(ye){F=ye},setClear:function(ye,ge,Ke,Rt,zt){if(zt===!0)ye*=Rt,ge*=Rt,Ke*=Rt;if(oe.set(ye,ge,Ke,Rt),ee.equals(oe)===!1)t.clearColor(ye,ge,Ke,Rt),ee.copy(oe)},reset:function(){F=!1,j=null,ee.set(-1,0,0,0)}}}function r(){let F=!1,oe=!1,j=null,ee=null,ye=null;return{setReversed:function(ge){if(oe!==ge){let Ke=i.get("EXT_clip_control");if(oe)Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT);else Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Rt=ye;ye=null,this.setClear(Rt)}oe=ge},getReversed:function(){return oe},setTest:function(ge){if(ge)me(t.DEPTH_TEST);else Be(t.DEPTH_TEST)},setMask:function(ge){if(j!==ge&&!F)t.depthMask(ge),j=ge},setFunc:function(ge){if(oe)ge=Mm[ge];if(ee!==ge){switch(ge){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ee=ge}},setLocked:function(ge){F=ge},setClear:function(ge){if(ye!==ge){if(oe)ge=1-ge;t.clearDepth(ge),ye=ge}},reset:function(){F=!1,j=null,ee=null,ye=null,oe=!1}}}function o(){let F=!1,oe=null,j=null,ee=null,ye=null,ge=null,Ke=null,Rt=null,zt=null;return{setTest:function(pt){if(!F)if(pt)me(t.STENCIL_TEST);else Be(t.STENCIL_TEST)},setMask:function(pt){if(oe!==pt&&!F)t.stencilMask(pt),oe=pt},setFunc:function(pt,rn,bt){if(j!==pt||ee!==rn||ye!==bt)t.stencilFunc(pt,rn,bt),j=pt,ee=rn,ye=bt},setOp:function(pt,rn,bt){if(ge!==pt||Ke!==rn||Rt!==bt)t.stencilOp(pt,rn,bt),ge=pt,Ke=rn,Rt=bt},setLocked:function(pt){F=pt},setClear:function(pt){if(zt!==pt)t.clearStencil(pt),zt=pt},reset:function(){F=!1,oe=null,j=null,ee=null,ye=null,ge=null,Ke=null,Rt=null,zt=null}}}let a=new s,c=new r,h=new o,u=new WeakMap,f=new WeakMap,d={},m={},p=new WeakMap,x=[],S=null,y=!1,g=null,_=null,M=null,v=null,w=null,O=null,R=null,C=new Le(0,0,0),k=0,T=!1,E=null,z=null,X=null,W=null,q=null,te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,se=0,V=t.getParameter(t.VERSION);if(V.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=se>=1;else if(V.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=se>=2;let ue=null,fe={},Ne=t.getParameter(t.SCISSOR_BOX),He=t.getParameter(t.VIEWPORT),Q=new xt().fromArray(Ne),le=new xt().fromArray(He);function Ae(F,oe,j,ee){let ye=new Uint8Array(4),ge=t.createTexture();t.bindTexture(F,ge),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ke=0;Ke<j;Ke++)if(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)t.texImage3D(oe,0,t.RGBA,1,1,ee,0,t.RGBA,t.UNSIGNED_BYTE,ye);else t.texImage2D(oe+Ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return ge}let ze={};ze[t.TEXTURE_2D]=Ae(t.TEXTURE_2D,t.TEXTURE_2D,1),ze[t.TEXTURE_CUBE_MAP]=Ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[t.TEXTURE_2D_ARRAY]=Ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ze[t.TEXTURE_3D]=Ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),me(t.DEPTH_TEST),c.setFunc(3),yt(!1),Te(1),me(t.CULL_FACE),Ut(0);function me(F){if(d[F]!==!0)t.enable(F),d[F]=!0}function Be(F){if(d[F]!==!1)t.disable(F),d[F]=!1}function mt(F,oe){if(m[F]!==oe){if(t.bindFramebuffer(F,oe),m[F]=oe,F===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=oe;if(F===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=oe;return!0}return!1}function it(F,oe){let j=x,ee=!1;if(F){if(j=p.get(oe),j===void 0)j=[],p.set(oe,j);let ye=F.textures;if(j.length!==ye.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Ke=ye.length;ge<Ke;ge++)j[ge]=t.COLOR_ATTACHMENT0+ge;j.length=ye.length,ee=!0}}else if(j[0]!==t.BACK)j[0]=t.BACK,ee=!0;if(ee)t.drawBuffers(j)}function lt(F){if(S!==F)return t.useProgram(F),S=F,!0;return!1}let wt={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};wt[103]=t.MIN,wt[104]=t.MAX;let D={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Ut(F,oe,j,ee,ye,ge,Ke,Rt,zt,pt){if(F===0){if(y===!0)Be(t.BLEND),y=!1;return}if(y===!1)me(t.BLEND),y=!0;if(F!==5){if(F!==g||pt!==T){if(_!==100||w!==100)t.blendEquation(t.FUNC_ADD),_=100,w=100;if(pt)switch(F){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,v=null,O=null,R=null,C.set(0,0,0),k=0,g=F,T=pt}return}if(ye=ye||oe,ge=ge||j,Ke=Ke||ee,oe!==_||ye!==w)t.blendEquationSeparate(wt[oe],wt[ye]),_=oe,w=ye;if(j!==M||ee!==v||ge!==O||Ke!==R)t.blendFuncSeparate(D[j],D[ee],D[ge],D[Ke]),M=j,v=ee,O=ge,R=Ke;if(Rt.equals(C)===!1||zt!==k)t.blendColor(Rt.r,Rt.g,Rt.b,zt),C.copy(Rt),k=zt;g=F,T=!1}function _t(F,oe){F.side===2?Be(t.CULL_FACE):me(t.CULL_FACE);let j=F.side===1;if(oe)j=!j;yt(j),F.blending===1&&F.transparent===!1?Ut(0):Ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let ee=F.stencilWrite;if(h.setTest(ee),ee)h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);Ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function yt(F){if(E!==F){if(F)t.frontFace(t.CW);else t.frontFace(t.CCW);E=F}}function Te(F){if(F!==0){if(me(t.CULL_FACE),F!==z)if(F===1)t.cullFace(t.BACK);else if(F===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Be(t.CULL_FACE);z=F}function Et(F){if(F!==X){if(Y)t.lineWidth(F);X=F}}function Ie(F,oe,j){if(F){if(me(t.POLYGON_OFFSET_FILL),W!==oe||q!==j)t.polygonOffset(oe,j),W=oe,q=j}else Be(t.POLYGON_OFFSET_FILL)}function Ze(F){if(F)me(t.SCISSOR_TEST);else Be(t.SCISSOR_TEST)}function P(F){if(F===void 0)F=t.TEXTURE0+te-1;if(ue!==F)t.activeTexture(F),ue=F}function b(F,oe,j){if(j===void 0)if(ue===null)j=t.TEXTURE0+te-1;else j=ue;let ee=fe[j];if(ee===void 0)ee={type:void 0,texture:void 0},fe[j]=ee;if(ee.type!==F||ee.texture!==oe){if(ue!==j)t.activeTexture(j),ue=j;t.bindTexture(F,oe||ze[F]),ee.type=F,ee.texture=oe}}function B(){let F=fe[ue];if(F!==void 0&&F.type!==void 0)t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function ne(){try{t.compressedTexImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{t.compressedTexImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{t.texSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{t.texSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{t.texStorage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{t.texStorage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{t.texImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(F){if(Q.equals(F)===!1)t.scissor(F.x,F.y,F.z,F.w),Q.copy(F)}function Me(F){if(le.equals(F)===!1)t.viewport(F.x,F.y,F.z,F.w),le.copy(F)}function ke(F,oe){let j=f.get(oe);if(j===void 0)j=new WeakMap,f.set(oe,j);let ee=j.get(F);if(ee===void 0)ee=t.getUniformBlockIndex(oe,F.name),j.set(F,ee)}function qe(F,oe){let ee=f.get(oe).get(F);if(u.get(oe)!==ee)t.uniformBlockBinding(oe,ee,F.__bindingPointIndex),u.set(oe,ee)}function dt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ue=null,fe={},m={},p=new WeakMap,x=[],S=null,y=!1,g=null,_=null,M=null,v=null,w=null,O=null,R=null,C=new Le(0,0,0),k=0,T=!1,E=null,z=null,X=null,W=null,q=null,Q.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:me,disable:Be,bindFramebuffer:mt,drawBuffers:it,useProgram:lt,setBlending:Ut,setMaterial:_t,setFlipSided:yt,setCullFace:Te,setLineWidth:Et,setPolygonOffset:Ie,setScissorTest:Ze,activeTexture:P,bindTexture:b,unbindTexture:B,compressedTexImage2D:ne,compressedTexImage3D:ie,texImage2D:be,texImage3D:Qe,updateUBOMapping:ke,uniformBlockBinding:qe,texStorage2D:Ve,texStorage3D:ae,texSubImage2D:K,texSubImage3D:Oe,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:Ue,viewport:Me,reset:dt}}function el(t,i,s,r){let o=Tm(r);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/o.components*o.byteLength;case 1029:return t*i/o.components*o.byteLength;case 1030:return t*i*2/o.components*o.byteLength;case 1031:return t*i*2/o.components*o.byteLength;case 1022:return t*i*3/o.components*o.byteLength;case 1023:return t*i*4/o.components*o.byteLength;case 1033:return t*i*4/o.components*o.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function Tm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function wm(t,i,s,r,o,a,c){let h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Se,d=new WeakMap,m,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function S(P,b){return x?new OffscreenCanvas(P,b):bs("canvas")}function y(P,b,B){let ne=1,ie=Ze(P);if(ie.width>B||ie.height>B)ne=B/Math.max(ie.width,ie.height);if(ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(ne*ie.width),Oe=Math.floor(ne*ie.height);if(m===void 0)m=S(K,Oe);let de=b?S(K,Oe):m;return de.width=K,de.height=Oe,de.getContext("2d").drawImage(P,0,0,K,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Oe+")."),de}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return P}return P}function g(P){return P.generateMipmaps}function _(P){t.generateMipmap(P)}function M(P){if(P.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function v(P,b,B,ne,ie=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===t.RED){if(B===t.FLOAT)K=t.R32F;if(B===t.HALF_FLOAT)K=t.R16F;if(B===t.UNSIGNED_BYTE)K=t.R8}if(b===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)K=t.R8UI;if(B===t.UNSIGNED_SHORT)K=t.R16UI;if(B===t.UNSIGNED_INT)K=t.R32UI;if(B===t.BYTE)K=t.R8I;if(B===t.SHORT)K=t.R16I;if(B===t.INT)K=t.R32I}if(b===t.RG){if(B===t.FLOAT)K=t.RG32F;if(B===t.HALF_FLOAT)K=t.RG16F;if(B===t.UNSIGNED_BYTE)K=t.RG8}if(b===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)K=t.RG8UI;if(B===t.UNSIGNED_SHORT)K=t.RG16UI;if(B===t.UNSIGNED_INT)K=t.RG32UI;if(B===t.BYTE)K=t.RG8I;if(B===t.SHORT)K=t.RG16I;if(B===t.INT)K=t.RG32I}if(b===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)K=t.RGB8UI;if(B===t.UNSIGNED_SHORT)K=t.RGB16UI;if(B===t.UNSIGNED_INT)K=t.RGB32UI;if(B===t.BYTE)K=t.RGB8I;if(B===t.SHORT)K=t.RGB16I;if(B===t.INT)K=t.RGB32I}if(b===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(B===t.UNSIGNED_INT)K=t.RGBA32UI;if(B===t.BYTE)K=t.RGBA8I;if(B===t.SHORT)K=t.RGBA16I;if(B===t.INT)K=t.RGBA32I}if(b===t.RGB){if(B===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5}if(b===t.RGBA){let Oe=ie?"linear":ct.getTransfer(ne);if(B===t.FLOAT)K=t.RGBA32F;if(B===t.HALF_FLOAT)K=t.RGBA16F;if(B===t.UNSIGNED_BYTE)K=Oe==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)i.get("EXT_color_buffer_float");return K}function w(P,b){let B;if(P){if(b===null||b===1014||b===1020)B=t.DEPTH24_STENCIL8;else if(b===1015)B=t.DEPTH32F_STENCIL8;else if(b===1012)B=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===1014||b===1020)B=t.DEPTH_COMPONENT24;else if(b===1015)B=t.DEPTH_COMPONENT32F;else if(b===1012)B=t.DEPTH_COMPONENT16;return B}function O(P,b){if(g(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006)return Math.log2(Math.max(b.width,b.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return b.mipmaps.length;else return 1}function R(P){let b=P.target;if(b.removeEventListener("dispose",R),k(b),b.isVideoTexture)d.delete(b)}function C(P){let b=P.target;b.removeEventListener("dispose",C),E(b)}function k(P){let b=r.get(P);if(b.__webglInit===void 0)return;let B=P.source,ne=p.get(B);if(ne){let ie=ne[b.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)T(P);if(Object.keys(ne).length===0)p.delete(B)}r.remove(P)}function T(P){let b=r.get(P);t.deleteTexture(b.__webglTexture);let B=P.source,ne=p.get(B);delete ne[b.__cacheKey],c.memory.textures--}function E(P){let b=r.get(P);if(P.depthTexture)P.depthTexture.dispose(),r.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ie=0;ie<b.__webglFramebuffer[ne].length;ie++)t.deleteFramebuffer(b.__webglFramebuffer[ne][ie]);else t.deleteFramebuffer(b.__webglFramebuffer[ne]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ne]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)if(b.__webglColorRenderbuffer[ne])t.deleteRenderbuffer(b.__webglColorRenderbuffer[ne])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=P.textures;for(let ne=0,ie=B.length;ne<ie;ne++){let K=r.get(B[ne]);if(K.__webglTexture)t.deleteTexture(K.__webglTexture),c.memory.textures--;r.remove(B[ne])}r.remove(P)}let z=0;function X(){z=0}function W(){let P=z;if(P>=o.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures);return z+=1,P}function q(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function te(P,b){let B=r.get(P);if(P.isVideoTexture)Et(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(B,P,b);return}}s.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function Y(P,b){let B=r.get(P);if(P.version>0&&B.__version!==P.version){le(B,P,b);return}s.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function se(P,b){let B=r.get(P);if(P.version>0&&B.__version!==P.version){le(B,P,b);return}s.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function V(P,b){let B=r.get(P);if(P.version>0&&B.__version!==P.version){Ae(B,P,b);return}s.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let ue={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},fe={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Ne={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function He(P,b){if(b.type===1015&&i.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(P,t.TEXTURE_WRAP_S,ue[b.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,ue[b.wrapT]),P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)t.texParameteri(P,t.TEXTURE_WRAP_R,ue[b.wrapR]);if(t.texParameteri(P,t.TEXTURE_MAG_FILTER,fe[b.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction)t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003)return;if(b.minFilter!==1005&&b.minFilter!==1008)return;if(b.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let B=i.get("EXT_texture_filter_anisotropic");t.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Q(P,b){let B=!1;if(P.__webglInit===void 0)P.__webglInit=!0,b.addEventListener("dispose",R);let ne=b.source,ie=p.get(ne);if(ie===void 0)ie={},p.set(ne,ie);let K=q(b);if(K!==P.__cacheKey){if(ie[K]===void 0)ie[K]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,B=!0;ie[K].usedTimes++;let Oe=ie[P.__cacheKey];if(Oe!==void 0){if(ie[P.__cacheKey].usedTimes--,Oe.usedTimes===0)T(b)}P.__cacheKey=K,P.__webglTexture=ie[K].texture}return B}function le(P,b,B){let ne=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)ne=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)ne=t.TEXTURE_3D;let ie=Q(P,b),K=b.source;s.bindTexture(ne,P.__webglTexture,t.TEXTURE0+B);let Oe=r.get(K);if(K.version!==Oe.__version||ie===!0){s.activeTexture(t.TEXTURE0+B);let de=ct.getPrimaries(ct.workingColorSpace),ve=b.colorSpace===""?null:ct.getPrimaries(b.colorSpace),Ve=b.colorSpace===""||de===ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ae=y(b.image,!1,o.maxTextureSize);ae=Ie(b,ae);let be=a.convert(b.format,b.colorSpace),Qe=a.convert(b.type),Ue=v(b.internalFormat,be,Qe,b.colorSpace,b.isVideoTexture);He(ne,b);let Me,ke=b.mipmaps,qe=b.isVideoTexture!==!0,dt=Oe.__version===void 0||ie===!0,F=K.dataReady,oe=O(b,ae);if(b.isDepthTexture){if(Ue=w(b.format===1027,b.type),dt)if(qe)s.texStorage2D(t.TEXTURE_2D,1,Ue,ae.width,ae.height);else s.texImage2D(t.TEXTURE_2D,0,Ue,ae.width,ae.height,0,be,Qe,null)}else if(b.isDataTexture)if(ke.length>0){if(qe&&dt)s.texStorage2D(t.TEXTURE_2D,oe,Ue,ke[0].width,ke[0].height);for(let j=0,ee=ke.length;j<ee;j++)if(Me=ke[j],qe){if(F)s.texSubImage2D(t.TEXTURE_2D,j,0,0,Me.width,Me.height,be,Qe,Me.data)}else s.texImage2D(t.TEXTURE_2D,j,Ue,Me.width,Me.height,0,be,Qe,Me.data);b.generateMipmaps=!1}else if(qe){if(dt)s.texStorage2D(t.TEXTURE_2D,oe,Ue,ae.width,ae.height);if(F)s.texSubImage2D(t.TEXTURE_2D,0,0,0,ae.width,ae.height,be,Qe,ae.data)}else s.texImage2D(t.TEXTURE_2D,0,Ue,ae.width,ae.height,0,be,Qe,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(qe&&dt)s.texStorage3D(t.TEXTURE_2D_ARRAY,oe,Ue,ke[0].width,ke[0].height,ae.depth);for(let j=0,ee=ke.length;j<ee;j++)if(Me=ke[j],b.format!==1023)if(be!==null)if(qe){if(F)if(b.layerUpdates.size>0){let ye=el(Me.width,Me.height,b.format,b.type);for(let ge of b.layerUpdates){let Ke=Me.data.subarray(ge*ye/Me.data.BYTES_PER_ELEMENT,(ge+1)*ye/Me.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,ge,Me.width,Me.height,1,be,Ke)}b.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,ae.depth,be,Me.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,j,Ue,Me.width,Me.height,ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(qe){if(F)s.texSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,ae.depth,be,Qe,Me.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,j,Ue,Me.width,Me.height,ae.depth,0,be,Qe,Me.data)}else{if(qe&&dt)s.texStorage2D(t.TEXTURE_2D,oe,Ue,ke[0].width,ke[0].height);for(let j=0,ee=ke.length;j<ee;j++)if(Me=ke[j],b.format!==1023)if(be!==null)if(qe){if(F)s.compressedTexSubImage2D(t.TEXTURE_2D,j,0,0,Me.width,Me.height,be,Me.data)}else s.compressedTexImage2D(t.TEXTURE_2D,j,Ue,Me.width,Me.height,0,Me.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(qe){if(F)s.texSubImage2D(t.TEXTURE_2D,j,0,0,Me.width,Me.height,be,Qe,Me.data)}else s.texImage2D(t.TEXTURE_2D,j,Ue,Me.width,Me.height,0,be,Qe,Me.data)}else if(b.isDataArrayTexture)if(qe){if(dt)s.texStorage3D(t.TEXTURE_2D_ARRAY,oe,Ue,ae.width,ae.height,ae.depth);if(F)if(b.layerUpdates.size>0){let j=el(ae.width,ae.height,b.format,b.type);for(let ee of b.layerUpdates){let ye=ae.data.subarray(ee*j/ae.data.BYTES_PER_ELEMENT,(ee+1)*j/ae.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,be,Qe,ye)}b.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,Qe,ae.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,be,Qe,ae.data);else if(b.isData3DTexture)if(qe){if(dt)s.texStorage3D(t.TEXTURE_3D,oe,Ue,ae.width,ae.height,ae.depth);if(F)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,Qe,ae.data)}else s.texImage3D(t.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,be,Qe,ae.data);else if(b.isFramebufferTexture){if(dt)if(qe)s.texStorage2D(t.TEXTURE_2D,oe,Ue,ae.width,ae.height);else{let j=ae.width,ee=ae.height;for(let ye=0;ye<oe;ye++)s.texImage2D(t.TEXTURE_2D,ye,Ue,j,ee,0,be,Qe,null),j>>=1,ee>>=1}}else if(ke.length>0){if(qe&&dt){let j=Ze(ke[0]);s.texStorage2D(t.TEXTURE_2D,oe,Ue,j.width,j.height)}for(let j=0,ee=ke.length;j<ee;j++)if(Me=ke[j],qe){if(F)s.texSubImage2D(t.TEXTURE_2D,j,0,0,be,Qe,Me)}else s.texImage2D(t.TEXTURE_2D,j,Ue,be,Qe,Me);b.generateMipmaps=!1}else if(qe){if(dt){let j=Ze(ae);s.texStorage2D(t.TEXTURE_2D,oe,Ue,j.width,j.height)}if(F)s.texSubImage2D(t.TEXTURE_2D,0,0,0,be,Qe,ae)}else s.texImage2D(t.TEXTURE_2D,0,Ue,be,Qe,ae);if(g(b))_(ne);if(Oe.__version=K.version,b.onUpdate)b.onUpdate(b)}P.__version=b.version}function Ae(P,b,B){if(b.image.length!==6)return;let ne=Q(P,b),ie=b.source;s.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+B);let K=r.get(ie);if(ie.version!==K.__version||ne===!0){s.activeTexture(t.TEXTURE0+B);let Oe=ct.getPrimaries(ct.workingColorSpace),de=b.colorSpace===""?null:ct.getPrimaries(b.colorSpace),ve=b.colorSpace===""||Oe===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,be=[];for(let ee=0;ee<6;ee++){if(!Ve&&!ae)be[ee]=y(b.image[ee],!0,o.maxCubemapSize);else be[ee]=ae?b.image[ee].image:b.image[ee];be[ee]=Ie(b,be[ee])}let Qe=be[0],Ue=a.convert(b.format,b.colorSpace),Me=a.convert(b.type),ke=v(b.internalFormat,Ue,Me,b.colorSpace),qe=b.isVideoTexture!==!0,dt=K.__version===void 0||ne===!0,F=ie.dataReady,oe=O(b,Qe);He(t.TEXTURE_CUBE_MAP,b);let j;if(Ve){if(qe&&dt)s.texStorage2D(t.TEXTURE_CUBE_MAP,oe,ke,Qe.width,Qe.height);for(let ee=0;ee<6;ee++){j=be[ee].mipmaps;for(let ye=0;ye<j.length;ye++){let ge=j[ye];if(b.format!==1023)if(Ue!==null)if(qe){if(F)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ge.width,ge.height,Ue,ge.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ke,ge.width,ge.height,0,ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(qe){if(F)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ge.width,ge.height,Ue,Me,ge.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ke,ge.width,ge.height,0,Ue,Me,ge.data)}}}else{if(j=b.mipmaps,qe&&dt){if(j.length>0)oe++;let ee=Ze(be[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,oe,ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){if(qe){if(F)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be[ee].width,be[ee].height,Ue,Me,be[ee].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,be[ee].width,be[ee].height,0,Ue,Me,be[ee].data);for(let ye=0;ye<j.length;ye++){let Ke=j[ye].image[ee].image;if(qe){if(F)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ke.width,Ke.height,Ue,Me,Ke.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ke,Ke.width,Ke.height,0,Ue,Me,Ke.data)}}else{if(qe){if(F)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ue,Me,be[ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,Ue,Me,be[ee]);for(let ye=0;ye<j.length;ye++){let ge=j[ye];if(qe){if(F)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ue,Me,ge.image[ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ke,Ue,Me,ge.image[ee])}}}if(g(b))_(t.TEXTURE_CUBE_MAP);if(K.__version=ie.version,b.onUpdate)b.onUpdate(b)}P.__version=b.version}function ze(P,b,B,ne,ie,K){let Oe=a.convert(B.format,B.colorSpace),de=a.convert(B.type),ve=v(B.internalFormat,Oe,de,B.colorSpace),Ve=r.get(b),ae=r.get(B);if(ae.__renderTarget=b,!Ve.__hasExternalTextures){let be=Math.max(1,b.width>>K),Qe=Math.max(1,b.height>>K);if(ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY)s.texImage3D(ie,K,ve,be,Qe,b.depth,0,Oe,de,null);else s.texImage2D(ie,K,ve,be,Qe,0,Oe,de,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,P),Te(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,ie,ae.__webglTexture,0,yt(b));else if(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ne,ie,ae.__webglTexture,K);s.bindFramebuffer(t.FRAMEBUFFER,null)}function me(P,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,P),b.depthBuffer){let ne=b.depthTexture,ie=ne&&ne.isDepthTexture?ne.type:null,K=w(b.stencilBuffer,ie),Oe=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=yt(b);if(Te(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,K,b.width,b.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,de,K,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,K,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Oe,t.RENDERBUFFER,P)}else{let ne=b.textures;for(let ie=0;ie<ne.length;ie++){let K=ne[ie],Oe=a.convert(K.format,K.colorSpace),de=a.convert(K.type),ve=v(K.internalFormat,Oe,de,K.colorSpace),Ve=yt(b);if(B&&Te(b)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,ve,b.width,b.height);else if(Te(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ve,ve,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ve,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(P,b){if(b&&b.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=r.get(b.depthTexture);if(ne.__renderTarget=b,!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0;te(b.depthTexture,0);let ie=ne.__webglTexture,K=yt(b);if(b.depthTexture.format===1026)if(Te(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0);else if(b.depthTexture.format===1027)if(Te(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function mt(P){let b=r.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(ne){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",ie)};ne.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=ne}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw Error("target.depthTexture not supported in Cube render targets");Be(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(s.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=t.createRenderbuffer(),me(b.__webglDepthbuffer[ne],P,!1);else{let ie=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,K)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),me(b.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ie)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function it(P,b,B){let ne=r.get(P);if(b!==void 0)ze(ne.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)mt(P)}function lt(P){let b=P.texture,B=r.get(P),ne=r.get(b);P.addEventListener("dispose",C);let ie=P.textures,K=P.isWebGLCubeRenderTarget===!0,Oe=ie.length>1;if(!Oe){if(ne.__webglTexture===void 0)ne.__webglTexture=t.createTexture();ne.__version=b.version,c.memory.textures++}if(K){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let ve=0;ve<b.mipmaps.length;ve++)B.__webglFramebuffer[de][ve]=t.createFramebuffer()}else B.__webglFramebuffer[de]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)B.__webglFramebuffer[de]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(Oe)for(let de=0,ve=ie.length;de<ve;de++){let Ve=r.get(ie[de]);if(Ve.__webglTexture===void 0)Ve.__webglTexture=t.createTexture(),c.memory.textures++}if(P.samples>0&&Te(P)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){let ve=ie[de];B.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let Ve=a.convert(ve.format,ve.colorSpace),ae=a.convert(ve.type),be=v(ve.internalFormat,Ve,ae,ve.colorSpace,P.isXRRenderTarget===!0),Qe=yt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Qe,be,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,B.__webglColorRenderbuffer[de])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),me(B.__webglDepthRenderbuffer,P,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){s.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),He(t.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)ze(B.__webglFramebuffer[de][ve],P,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else ze(B.__webglFramebuffer[de],P,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);if(g(b))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Oe){for(let de=0,ve=ie.length;de<ve;de++){let Ve=ie[de],ae=r.get(Ve);if(s.bindTexture(t.TEXTURE_2D,ae.__webglTexture),He(t.TEXTURE_2D,Ve),ze(B.__webglFramebuffer,P,Ve,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),g(Ve))_(t.TEXTURE_2D)}s.unbindTexture()}else{let de=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)de=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(de,ne.__webglTexture),He(de,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)ze(B.__webglFramebuffer[ve],P,b,t.COLOR_ATTACHMENT0,de,ve);else ze(B.__webglFramebuffer,P,b,t.COLOR_ATTACHMENT0,de,0);if(g(b))_(de);s.unbindTexture()}if(P.depthBuffer)mt(P)}function wt(P){let b=P.textures;for(let B=0,ne=b.length;B<ne;B++){let ie=b[B];if(g(ie)){let K=M(P),Oe=r.get(ie).__webglTexture;s.bindTexture(K,Oe),_(K),s.unbindTexture()}}}let D=[],Ut=[];function _t(P){if(P.samples>0){if(Te(P)===!1){let{textures:b,width:B,height:ne}=P,ie=t.COLOR_BUFFER_BIT,K=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Oe=r.get(P),de=b.length>1;if(de)for(let ve=0;ve<b.length;ve++)s.bindFramebuffer(t.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(P.resolveDepthBuffer){if(P.depthBuffer)ie|=t.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)ie|=t.STENCIL_BUFFER_BIT}if(de){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Oe.__webglColorRenderbuffer[ve]);let Ve=r.get(b[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ve,0)}if(t.blitFramebuffer(0,0,B,ne,0,0,B,ne,ie,t.NEAREST),u===!0){if(D.length=0,Ut.length=0,D.push(t.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1)D.push(K),Ut.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ut);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,D)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<b.length;ve++){s.bindFramebuffer(t.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,Oe.__webglColorRenderbuffer[ve]);let Ve=r.get(b[ve]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,Ve,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){let b=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function yt(P){return Math.min(o.maxSamples,P.samples)}function Te(P){let b=r.get(P);return P.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(P){let b=c.render.frame;if(d.get(P)!==b)d.set(P,b),P.update()}function Ie(P,b){let{colorSpace:B,format:ne,type:ie}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return b;if(B!=="srgb-linear"&&B!=="")if(ct.getTransfer(B)==="srgb"){if(ne!==1023||ie!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",B);return b}function Ze(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)f.width=P.naturalWidth||P.width,f.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)f.width=P.displayWidth,f.height=P.displayHeight;else f.width=P.width,f.height=P.height;return f}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.setTexture2D=te,this.setTexture2DArray=Y,this.setTexture3D=se,this.setTextureCube=V,this.rebindTextures=it,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Te}function Em(t,i){function s(r,o=""){let a,c=ct.getTransfer(o);if(r===1009)return t.UNSIGNED_BYTE;if(r===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===1012)return t.UNSIGNED_SHORT;if(r===1013)return t.INT;if(r===1014)return t.UNSIGNED_INT;if(r===1015)return t.FLOAT;if(r===1016)return t.HALF_FLOAT;if(r===1021)return t.ALPHA;if(r===1022)return t.RGB;if(r===1023)return t.RGBA;if(r===1024)return t.LUMINANCE;if(r===1025)return t.LUMINANCE_ALPHA;if(r===1026)return t.DEPTH_COMPONENT;if(r===1027)return t.DEPTH_STENCIL;if(r===1028)return t.RED;if(r===1029)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===1031)return t.RG_INTEGER;if(r===1033)return t.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(c==="srgb")if(a=i.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=i.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(a=i.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496)if(a=i.get("WEBGL_compressed_texture_etc"),a!==null){if(r===36196||r===37492)return c==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(a=i.get("WEBGL_compressed_texture_astc"),a!==null){if(r===37808)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(a=i.get("EXT_texture_compression_bptc"),a!==null){if(r===36492)return c==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(a=i.get("EXT_texture_compression_rgtc"),a!==null){if(r===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(r===1020)return t.UNSIGNED_INT_24_8;return t[r]!==void 0?t[r]:null}return{convert:s}}class ec extends Xt{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Dt extends Tt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Rm={type:"move"};class dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let r=null,o=null,a=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let S of t.hand.values()){let y=i.getJointPose(S,s),g=this._getHandJoint(u,S);if(y!==null)g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius;g.visible=y!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],m=f.position.distanceTo(d.position),p=0.02,x=0.005;if(u.inputState.pinching&&m>p+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=p-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(o=i.getPose(t.gripSpace,s),o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(r=i.getPose(t.targetRaySpace,s),r===null&&o!==null)r=o;if(r!==null){if(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity);else c.hasLinearVelocity=!1;if(r.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(Rm)}}}if(c!==null)c.visible=r!==null;if(h!==null)h.visible=o!==null;if(u!==null)u.visible=a!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Dt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var Pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`;class tc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let r=new Zt,o=t.properties.get(r);if(o.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=r}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new Zn({vertexShader:Pm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fe(new yi(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nc extends xi{constructor(t,i){super();let s=this,r=null,o=1,a=null,c="local-floor",h=1,u=null,f=null,d=null,m=null,p=null,x=null,S=new tc,y=i.getContextAttributes(),g=null,_=null,M=[],v=[],w=new Se,O=null,R=new Xt;R.viewport=new xt;let C=new Xt;C.viewport=new xt;let k=[R,C],T=new ec,E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let le=M[Q];if(le===void 0)le=new dr,M[Q]=le;return le.getTargetRaySpace()},this.getControllerGrip=function(Q){let le=M[Q];if(le===void 0)le=new dr,M[Q]=le;return le.getGripSpace()},this.getHand=function(Q){let le=M[Q];if(le===void 0)le=new dr,M[Q]=le;return le.getHandSpace()};function X(Q){let le=v.indexOf(Q.inputSource);if(le===-1)return;let Ae=M[le];if(Ae!==void 0)Ae.update(Q.inputSource,Q.frame,u||a),Ae.dispatchEvent({type:Q.type,data:Q.inputSource})}function W(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",q);for(let Q=0;Q<M.length;Q++){let le=v[Q];if(le===null)continue;v[Q]=null,M[Q].disconnect(le)}E=null,z=null,S.reset(),t.setRenderTarget(g),p=null,m=null,d=null,r=null,_=null,He.stop(),s.isPresenting=!1,t.setPixelRatio(O),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(o=Q,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(c=Q,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",W),r.addEventListener("inputsourceschange",q),y.xrCompatible!==!0)await i.makeXRCompatible();if(O=t.getPixelRatio(),t.getSize(w),r.renderState.layers===void 0){let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,i,le),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new jn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let le=null,Ae=null,ze=null;if(y.depth)ze=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,le=y.stencil?1027:1026,Ae=y.stencil?1020:1014;let me={colorFormat:i.RGBA8,depthFormat:ze,scaleFactor:o};d=new XRWebGLBinding(r,i),m=d.createProjectionLayer(me),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new jn(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Io(m.textureWidth,m.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await r.requestReferenceSpace(c),He.setContext(r),He.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function q(Q){for(let le=0;le<Q.removed.length;le++){let Ae=Q.removed[le],ze=v.indexOf(Ae);if(ze>=0)v[ze]=null,M[ze].disconnect(Ae)}for(let le=0;le<Q.added.length;le++){let Ae=Q.added[le],ze=v.indexOf(Ae);if(ze===-1){for(let Be=0;Be<M.length;Be++)if(Be>=v.length){v.push(Ae),ze=Be;break}else if(v[Be]===null){v[Be]=Ae,ze=Be;break}if(ze===-1)break}let me=M[ze];if(me)me.connect(Ae)}}let te=new L,Y=new L;function se(Q,le,Ae){te.setFromMatrixPosition(le.matrixWorld),Y.setFromMatrixPosition(Ae.matrixWorld);let ze=te.distanceTo(Y),me=le.projectionMatrix.elements,Be=Ae.projectionMatrix.elements,mt=me[14]/(me[10]-1),it=me[14]/(me[10]+1),lt=(me[9]+1)/me[5],wt=(me[9]-1)/me[5],D=(me[8]-1)/me[0],Ut=(Be[8]+1)/Be[0],_t=mt*D,yt=mt*Ut,Te=ze/(-D+Ut),Et=Te*-D;if(le.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Et),Q.translateZ(Te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),me[10]===-1)Q.projectionMatrix.copy(le.projectionMatrix),Q.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ie=mt+Te,Ze=it+Te,P=_t-Et,b=yt+(ze-Et),B=lt*it/Ze*Ie,ne=wt*it/Ze*Ie;Q.projectionMatrix.makePerspective(P,b,B,ne,Ie,Ze),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function V(Q,le){if(le===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(le.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let{near:le,far:Ae}=Q;if(S.texture!==null){if(S.depthNear>0)le=S.depthNear;if(S.depthFar>0)Ae=S.depthFar}if(T.near=C.near=R.near=le,T.far=C.far=R.far=Ae,E!==T.near||z!==T.far)r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,z=T.far;R.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,T.layers.mask=R.layers.mask|C.layers.mask;let ze=Q.parent,me=T.cameras;V(T,ze);for(let Be=0;Be<me.length;Be++)V(me[Be],ze);if(me.length===2)se(T,R,C);else T.projectionMatrix.copy(R.projectionMatrix);ue(Q,T,ze)};function ue(Q,le,Ae){if(Ae===null)Q.matrix.copy(le.matrixWorld);else Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(le.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(le.projectionMatrix),Q.projectionMatrixInverse.copy(le.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Ki*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(m===null&&p===null)return;return h},this.setFoveation=function(Q){if(h=Q,m!==null)m.fixedFoveation=Q;if(p!==null&&p.fixedFoveation!==void 0)p.fixedFoveation=Q},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(T)};let fe=null;function Ne(Q,le){if(f=le.getViewerPose(u||a),x=le,f!==null){let Ae=f.views;if(p!==null)t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_);let ze=!1;if(Ae.length!==T.cameras.length)T.cameras.length=0,ze=!0;for(let Be=0;Be<Ae.length;Be++){let mt=Ae[Be],it=null;if(p!==null)it=p.getViewport(mt);else{let wt=d.getViewSubImage(m,mt);if(it=wt.viewport,Be===0)t.setRenderTargetTextures(_,wt.colorTexture,m.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(_)}let lt=k[Be];if(lt===void 0)lt=new Xt,lt.layers.enable(Be),lt.viewport=new xt,k[Be]=lt;if(lt.matrix.fromArray(mt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(mt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(it.x,it.y,it.width,it.height),Be===0)T.matrix.copy(lt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(ze===!0)T.cameras.push(lt)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){let Be=d.getDepthInformation(Ae[0]);if(Be&&Be.isValid&&Be.texture)S.init(t,Be,r.renderState)}}for(let Ae=0;Ae<M.length;Ae++){let ze=v[Ae],me=M[Ae];if(ze!==null&&me!==void 0)me.update(ze,le,u||a)}if(fe)fe(Q,le);if(le.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:le});x=null}let He=new Zl;He.setAnimationLoop(Ne),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}}var pi=new mn,Cm=new Xe;function zm(t,i){function s(g,_){if(g.matrixAutoUpdate===!0)g.updateMatrix();_.value.copy(g.matrix)}function r(g,_){if(_.color.getRGB(g.fogColor.value,Bl(t)),_.isFog)g.fogNear.value=_.near,g.fogFar.value=_.far;else if(_.isFogExp2)g.fogDensity.value=_.density}function o(g,_,M,v,w){if(_.isMeshBasicMaterial)a(g,_);else if(_.isMeshLambertMaterial)a(g,_);else if(_.isMeshToonMaterial)a(g,_),m(g,_);else if(_.isMeshPhongMaterial)a(g,_),d(g,_);else if(_.isMeshStandardMaterial){if(a(g,_),p(g,_),_.isMeshPhysicalMaterial)x(g,_,w)}else if(_.isMeshMatcapMaterial)a(g,_),S(g,_);else if(_.isMeshDepthMaterial)a(g,_);else if(_.isMeshDistanceMaterial)a(g,_),y(g,_);else if(_.isMeshNormalMaterial)a(g,_);else if(_.isLineBasicMaterial){if(c(g,_),_.isLineDashedMaterial)h(g,_)}else if(_.isPointsMaterial)u(g,_,M,v);else if(_.isSpriteMaterial)f(g,_);else if(_.isShadowMaterial)g.color.value.copy(_.color),g.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function a(g,_){if(g.opacity.value=_.opacity,_.color)g.diffuse.value.copy(_.color);if(_.emissive)g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.bumpMap){if(g.bumpMap.value=_.bumpMap,s(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===1)g.bumpScale.value*=-1}if(_.normalMap){if(g.normalMap.value=_.normalMap,s(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===1)g.normalScale.value.negate()}if(_.displacementMap)g.displacementMap.value=_.displacementMap,s(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias;if(_.emissiveMap)g.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,g.emissiveMapTransform);if(_.specularMap)g.specularMap.value=_.specularMap,s(_.specularMap,g.specularMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest;let M=i.get(_),{envMap:v,envMapRotation:w}=M;if(v){if(g.envMap.value=v,pi.copy(w),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)pi.y*=-1,pi.z*=-1;g.envMapRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(pi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio}if(_.lightMap)g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,g.lightMapTransform);if(_.aoMap)g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,g.aoMapTransform)}function c(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map)g.map.value=_.map,s(_.map,g.mapTransform)}function h(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function u(g,_,M,v){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=v*0.5,_.map)g.map.value=_.map,s(_.map,g.uvTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function f(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function d(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,0.0001)}function m(g,_){if(_.gradientMap)g.gradientMap.value=_.gradientMap}function p(g,_){if(g.metalness.value=_.metalness,_.metalnessMap)g.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=_.roughness,_.roughnessMap)g.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,g.roughnessMapTransform);if(_.envMap)g.envMapIntensity.value=_.envMapIntensity}function x(g,_,M){if(g.ior.value=_.ior,_.sheen>0){if(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)g.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,g.sheenColorMapTransform);if(_.sheenRoughnessMap)g.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)g.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,g.clearcoatMapTransform);if(_.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(g.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)g.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)g.dispersion.value=_.dispersion;if(_.iridescence>0){if(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)g.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,g.iridescenceMapTransform);if(_.iridescenceThicknessMap)g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(_.transmission>0){if(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap)g.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=_.thickness,_.thicknessMap)g.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)g.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap)g.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,g.specularColorMapTransform);if(_.specularIntensityMap)g.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,g.specularIntensityMapTransform)}function S(g,_){if(_.matcap)g.matcap.value=_.matcap}function y(g,_){let M=i.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Im(t,i,s,r){let o={},a={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(M,v){let w=v.program;r.uniformBlockBinding(M,w)}function f(M,v){let w=o[M.id];if(w===void 0)S(M),w=d(M),o[M.id]=w,M.addEventListener("dispose",g);let O=v.program;r.updateUBOMapping(M,O);let R=i.render.frame;if(a[M.id]!==R)p(M),a[M.id]=R}function d(M){let v=m();M.__bindingPointIndex=v;let w=t.createBuffer(),{__size:O,usage:R}=M;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,O,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function m(){for(let M=0;M<h;M++)if(c.indexOf(M)===-1)return c.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let v=o[M.id],{uniforms:w,__cache:O}=M;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let R=0,C=w.length;R<C;R++){let k=Array.isArray(w[R])?w[R]:[w[R]];for(let T=0,E=k.length;T<E;T++){let z=k[T];if(x(z,R,T,O)===!0){let X=z.__offset,W=Array.isArray(z.value)?z.value:[z.value],q=0;for(let te=0;te<W.length;te++){let Y=W[te],se=y(Y);if(typeof Y==="number"||typeof Y==="boolean")z.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,X+q,z.__data);else if(Y.isMatrix3)z.__data[0]=Y.elements[0],z.__data[1]=Y.elements[1],z.__data[2]=Y.elements[2],z.__data[3]=0,z.__data[4]=Y.elements[3],z.__data[5]=Y.elements[4],z.__data[6]=Y.elements[5],z.__data[7]=0,z.__data[8]=Y.elements[6],z.__data[9]=Y.elements[7],z.__data[10]=Y.elements[8],z.__data[11]=0;else Y.toArray(z.__data,q),q+=se.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,X,z.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(M,v,w,O){let R=M.value,C=v+"_"+w;if(O[C]===void 0){if(typeof R==="number"||typeof R==="boolean")O[C]=R;else O[C]=R.clone();return!0}else{let k=O[C];if(typeof R==="number"||typeof R==="boolean"){if(k!==R)return O[C]=R,!0}else if(k.equals(R)===!1)return k.copy(R),!0}return!1}function S(M){let v=M.uniforms,w=0,O=16;for(let C=0,k=v.length;C<k;C++){let T=Array.isArray(v[C])?v[C]:[v[C]];for(let E=0,z=T.length;E<z;E++){let X=T[E],W=Array.isArray(X.value)?X.value:[X.value];for(let q=0,te=W.length;q<te;q++){let Y=W[q],se=y(Y),V=w%O,ue=V%se.boundary,fe=V+ue;if(w+=ue,fe!==0&&O-fe<se.storage)w+=O-fe;X.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=se.storage}}}let R=w%O;if(R>0)w+=O-R;return M.__size=w,M.__cache={},this}function y(M){let v={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")v.boundary=4,v.storage=4;else if(M.isVector2)v.boundary=8,v.storage=8;else if(M.isVector3||M.isColor)v.boundary=16,v.storage=12;else if(M.isVector4)v.boundary=16,v.storage=16;else if(M.isMatrix3)v.boundary=48,v.storage=48;else if(M.isMatrix4)v.boundary=64,v.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let w=c.indexOf(v.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(o[v.id]),delete o[v.id],delete a[v.id]}function _(){for(let M in o)t.deleteBuffer(o[M]);c=[],o={},a={}}return{bind:u,update:f,dispose:_}}class Oo{constructor(t={}){let{canvas:i=Nh(),context:s=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),S=new Int32Array(4),y=null,g=null,_=[],M=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let v=this,w=!1,O=0,R=0,C=null,k=-1,T=null,E=new xt,z=new xt,X=null,W=new Le(0),q=0,{width:te,height:Y}=i,se=1,V=null,ue=null,fe=new xt(0,0,te,Y),Ne=new xt(0,0,te,Y),He=!1,Q=new yr,le=!1,Ae=!1,ze=new Xe,me=new Xe,Be=new L,mt=new xt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function wt(){return C===null?se:1}let D=s;function Ut(A,N){return i.getContext(A,N)}try{let A={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",j,!1),i.addEventListener("webglcontextrestored",ee,!1),i.addEventListener("webglcontextcreationerror",ye,!1),D===null){if(D=Ut("webgl2",A),D===null)if(Ut("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let _t,yt,Te,Et,Ie,Ze,P,b,B,ne,ie,K,Oe,de,ve,Ve,ae,be,Qe,Ue,Me,ke,qe,dt;function F(){if(_t=new $d(D),_t.init(),ke=new Em(D,_t),yt=new kd(D,_t,t,ke),Te=new Am(D,_t),yt.reverseDepthBuffer&&m)Te.buffers.depth.setReversed(!0);Et=new Qd(D),Ie=new um,Ze=new wm(D,_t,Te,Ie,yt,ke,Et),P=new Vd(v),b=new Yd(v),B=new su(D),qe=new Hd(D,B),ne=new Kd(D,B,Et,qe),ie=new ep(D,ne,B,Et),Qe=new jd(D,yt,Ze),Ve=new Xd(Ie),K=new hm(v,P,b,_t,yt,qe,Ve),Oe=new zm(v,Ie),de=new dm,ve=new ym(_t),be=new Gd(v,P,b,Te,ie,p,h),ae=new bm(v,ie,yt),dt=new Im(D,Et,yt,Te),Ue=new Zd(D,_t,Et),Me=new Jd(D,_t,Et),Et.programs=K.programs,v.capabilities=yt,v.extensions=_t,v.properties=Ie,v.renderLists=de,v.shadowMap=ae,v.state=Te,v.info=Et}F();let oe=new nc(v,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=_t.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=_t.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){if(A===void 0)return;se=A,this.setSize(te,Y,!1)},this.getSize=function(A){return A.set(te,Y)},this.setSize=function(A,N,H=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=A,Y=N,i.width=Math.floor(A*se),i.height=Math.floor(N*se),H===!0)i.style.width=A+"px",i.style.height=N+"px";this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(te*se,Y*se).floor()},this.setDrawingBufferSize=function(A,N,H){te=A,Y=N,se=H,i.width=Math.floor(A*H),i.height=Math.floor(N*H),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,N,H,Z){if(A.isVector4)fe.set(A.x,A.y,A.z,A.w);else fe.set(A,N,H,Z);Te.viewport(E.copy(fe).multiplyScalar(se).round())},this.getScissor=function(A){return A.copy(Ne)},this.setScissor=function(A,N,H,Z){if(A.isVector4)Ne.set(A.x,A.y,A.z,A.w);else Ne.set(A,N,H,Z);Te.scissor(z.copy(Ne).multiplyScalar(se).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){Te.setScissorTest(He=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(A=!0,N=!0,H=!0){let Z=0;if(A){let U=!1;if(C!==null){let ce=C.texture.format;U=ce===1033||ce===1031||ce===1029}if(U){let ce=C.texture.type,_e=ce===1009||ce===1014||ce===1012||ce===1020||ce===1017||ce===1018,Re=be.getClearColor(),Ee=be.getClearAlpha(),{r:Ge,g:Ye,b:we}=Re;if(_e)x[0]=Ge,x[1]=Ye,x[2]=we,x[3]=Ee,D.clearBufferuiv(D.COLOR,0,x);else S[0]=Ge,S[1]=Ye,S[2]=we,S[3]=Ee,D.clearBufferiv(D.COLOR,0,S)}else Z|=D.COLOR_BUFFER_BIT}if(N)Z|=D.DEPTH_BUFFER_BIT;if(H)Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",j,!1),i.removeEventListener("webglcontextrestored",ee,!1),i.removeEventListener("webglcontextcreationerror",ye,!1),de.dispose(),ve.dispose(),Ie.dispose(),P.dispose(),b.dispose(),ie.dispose(),qe.dispose(),dt.dispose(),K.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",bt),oe.removeEventListener("sessionend",Kt),Jt.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Et.autoReset,N=ae.enabled,H=ae.autoUpdate,Z=ae.needsUpdate,U=ae.type;F(),Et.autoReset=A,ae.enabled=N,ae.autoUpdate=H,ae.needsUpdate=Z,ae.type=U}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let N=A.target;N.removeEventListener("dispose",ge),Ke(N)}function Ke(A){Rt(A),Ie.remove(A)}function Rt(A){let N=Ie.get(A).programs;if(N!==void 0){if(N.forEach(function(H){K.releaseProgram(H)}),A.isShaderMaterial)K.releaseShaderCache(A)}}this.renderBufferDirect=function(A,N,H,Z,U,ce){if(N===null)N=it;let _e=U.isMesh&&U.matrixWorld.determinant()<0,Re=an(A,N,H,Z,U);Te.setMaterial(Z,_e);let Ee=H.index,Ge=1;if(Z.wireframe===!0){if(Ee=ne.getWireframeAttribute(H),Ee===void 0)return;Ge=2}let Ye=H.drawRange,we=H.attributes.position,ut=Ye.start*Ge,St=(Ye.start+Ye.count)*Ge;if(ce!==null)ut=Math.max(ut,ce.start*Ge),St=Math.min(St,(ce.start+ce.count)*Ge);if(Ee!==null)ut=Math.max(ut,0),St=Math.min(St,Ee.count);else if(we!==void 0&&we!==null)ut=Math.max(ut,0),St=Math.min(St,we.count);let At=St-ut;if(At<0||At===1/0)return;qe.setup(U,Z,Re,H,Ee);let qt,ft=Ue;if(Ee!==null)qt=B.get(Ee),ft=Me,ft.setIndex(qt);if(U.isMesh)if(Z.wireframe===!0)Te.setLineWidth(Z.wireframeLinewidth*wt()),ft.setMode(D.LINES);else ft.setMode(D.TRIANGLES);else if(U.isLine){let Pe=Z.linewidth;if(Pe===void 0)Pe=1;if(Te.setLineWidth(Pe*wt()),U.isLineSegments)ft.setMode(D.LINES);else if(U.isLineLoop)ft.setMode(D.LINE_LOOP);else ft.setMode(D.LINE_STRIP)}else if(U.isPoints)ft.setMode(D.POINTS);else if(U.isSprite)ft.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ft.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(!_t.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pe,_multiDrawCounts:fn,_multiDrawCount:I}=U,G=Ee?B.get(Ee).bytesPerElement:1,J=Ie.get(Z).currentProgram.getUniforms();for(let xe=0;xe<I;xe++)J.setValue(D,"_gl_DrawID",xe),ft.render(Pe[xe]/G,fn[xe])}else ft.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)ft.renderInstances(ut,At,U.count);else if(H.isInstancedBufferGeometry){let Pe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,fn=Math.min(H.instanceCount,Pe);ft.renderInstances(ut,At,fn)}else ft.render(ut,At)};function zt(A,N,H){if(A.transparent===!0&&A.side===2&&A.forceSinglePass===!1)A.side=1,A.needsUpdate=!0,ai(A,N,H),A.side=0,A.needsUpdate=!0,ai(A,N,H),A.side=2;else ai(A,N,H)}this.compile=function(A,N,H=null){if(H===null)H=A;if(g=ve.get(H),g.init(N),M.push(g),H.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(g.pushLight(U),U.castShadow)g.pushShadow(U)}}),A!==H)A.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(g.pushLight(U),U.castShadow)g.pushShadow(U)}});g.setupLights();let Z=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ce=U.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let Re=ce[_e];zt(Re,H,U),Z.add(Re)}else zt(ce,H,U),Z.add(ce)}),M.pop(),g=null,Z},this.compileAsync=function(A,N,H=null){let Z=this.compile(A,N,H);return new Promise((U)=>{function ce(){if(Z.forEach(function(_e){if(Ie.get(_e).currentProgram.isReady())Z.delete(_e)}),Z.size===0){U(A);return}setTimeout(ce,10)}if(_t.get("KHR_parallel_shader_compile")!==null)ce();else setTimeout(ce,10)})};let pt=null;function rn(A){if(pt)pt(A)}function bt(){Jt.stop()}function Kt(){Jt.start()}let Jt=new Zl;if(Jt.setAnimationLoop(rn),typeof self<"u")Jt.setContext(self);this.setAnimationLoop=function(A){pt=A,oe.setAnimationLoop(A),A===null?Jt.stop():Jt.start()},oe.addEventListener("sessionstart",bt),oe.addEventListener("sessionend",Kt),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(oe.enabled===!0&&oe.isPresenting===!0){if(oe.cameraAutoUpdate===!0)oe.updateCamera(N);N=oe.getCamera()}if(A.isScene===!0)A.onBeforeRender(v,A,N,C);if(g=ve.get(A,M.length),g.init(N),M.push(g),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q.setFromProjectionMatrix(me),Ae=this.localClippingEnabled,le=Ve.init(this.clippingPlanes,Ae),y=de.get(A,_.length),y.init(),_.push(y),oe.enabled===!0&&oe.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();if(ce!==null)Ei(ce,N,-1/0,v.sortObjects)}if(Ei(A,N,0,v.sortObjects),y.finish(),v.sortObjects===!0)y.sort(V,ue);if(lt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,lt)be.addToRenderList(y,A);if(this.info.render.frame++,le===!0)Ve.beginShadows();let H=g.state.shadowsArray;if(ae.render(H,A,N),le===!0)Ve.endShadows();if(this.info.autoReset===!0)this.info.reset();let Z=y.opaque,U=y.transmissive;if(g.setupLights(),N.isArrayCamera){let ce=N.cameras;if(U.length>0)for(let _e=0,Re=ce.length;_e<Re;_e++){let Ee=ce[_e];on(Z,U,A,Ee)}if(lt)be.render(A);for(let _e=0,Re=ce.length;_e<Re;_e++){let Ee=ce[_e];Ri(y,A,Ee,Ee.viewport)}}else{if(U.length>0)on(Z,U,A,N);if(lt)be.render(A);Ri(y,A,N)}if(C!==null)Ze.updateMultisampleRenderTarget(C),Ze.updateRenderTargetMipmap(C);if(A.isScene===!0)A.onAfterRender(v,A,N);if(qe.resetDefaultState(),k=-1,T=null,M.pop(),M.length>0){if(g=M[M.length-1],le===!0)Ve.setGlobalState(v.clippingPlanes,g.state.camera)}else g=null;if(_.pop(),_.length>0)y=_[_.length-1];else y=null};function Ei(A,N,H,Z){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(N)}else if(A.isLight){if(g.pushLight(A),A.castShadow)g.pushShadow(A)}else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){if(Z)mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let _e=ie.update(A),Re=A.material;if(Re.visible)y.push(A,_e,Re,H,mt.z,null)}}else if(A.isMesh||A.isLine||A.isPoints){if(!A.frustumCulled||Q.intersectsObject(A)){let _e=ie.update(A),Re=A.material;if(Z){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();mt.copy(A.boundingSphere.center)}else{if(_e.boundingSphere===null)_e.computeBoundingSphere();mt.copy(_e.boundingSphere.center)}mt.applyMatrix4(A.matrixWorld).applyMatrix4(me)}if(Array.isArray(Re)){let Ee=_e.groups;for(let Ge=0,Ye=Ee.length;Ge<Ye;Ge++){let we=Ee[Ge],ut=Re[we.materialIndex];if(ut&&ut.visible)y.push(A,_e,ut,H,mt.z,we)}}else if(Re.visible)y.push(A,_e,Re,H,mt.z,null)}}}let ce=A.children;for(let _e=0,Re=ce.length;_e<Re;_e++)Ei(ce[_e],N,H,Z)}function Ri(A,N,H,Z){let{opaque:U,transmissive:ce,transparent:_e}=A;if(g.setupLightsView(H),le===!0)Ve.setGlobalState(v.clippingPlanes,H);if(Z)Te.viewport(E.copy(Z));if(U.length>0)On(U,N,H);if(ce.length>0)On(ce,N,H);if(_e.length>0)On(_e,N,H);Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function on(A,N,H,Z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[Z.id]===void 0)g.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace});let ce=g.state.transmissionRenderTarget[Z.id],_e=Z.viewport||E;ce.setSize(_e.z,_e.w);let Re=v.getRenderTarget();if(v.setRenderTarget(ce),v.getClearColor(W),q=v.getClearAlpha(),q<1)v.setClearColor(16777215,0.5);if(v.clear(),lt)be.render(H);let Ee=v.toneMapping;v.toneMapping=0;let Ge=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(g.setupLightsView(Z),le===!0)Ve.setGlobalState(v.clippingPlanes,Z);if(On(A,H,Z),Ze.updateMultisampleRenderTarget(ce),Ze.updateRenderTargetMipmap(ce),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let we=0,ut=N.length;we<ut;we++){let St=N[we],{object:At,geometry:qt,material:ft,group:Pe}=St;if(ft.side===2&&At.layers.test(Z.layers)){let fn=ft.side;ft.side=1,ft.needsUpdate=!0,oi(At,H,Z,qt,ft,Pe),ft.side=fn,ft.needsUpdate=!0,Ye=!0}}if(Ye===!0)Ze.updateMultisampleRenderTarget(ce),Ze.updateRenderTargetMipmap(ce)}if(v.setRenderTarget(Re),v.setClearColor(W,q),Ge!==void 0)Z.viewport=Ge;v.toneMapping=Ee}function On(A,N,H){let Z=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ce=A.length;U<ce;U++){let _e=A[U],{object:Re,geometry:Ee}=_e,Ge=Z===null?_e.material:Z,Ye=_e.group;if(Re.layers.test(H.layers))oi(Re,N,H,Ee,Ge,Ye)}}function oi(A,N,H,Z,U,ce){if(A.onBeforeRender(v,N,H,Z,U,ce),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(v,N,H,Z,A,ce),U.transparent===!0&&U.side===2&&U.forceSinglePass===!1)U.side=1,U.needsUpdate=!0,v.renderBufferDirect(H,N,Z,U,A,ce),U.side=0,U.needsUpdate=!0,v.renderBufferDirect(H,N,Z,U,A,ce),U.side=2;else v.renderBufferDirect(H,N,Z,U,A,ce);A.onAfterRender(v,N,H,Z,U,ce)}function ai(A,N,H){if(N.isScene!==!0)N=it;let Z=Ie.get(A),U=g.state.lights,ce=g.state.shadowsArray,_e=U.state.version,Re=K.getParameters(A,U.state,ce,N,H),Ee=K.getProgramCacheKey(Re),Ge=Z.programs;if(Z.environment=A.isMeshStandardMaterial?N.environment:null,Z.fog=N.fog,Z.envMap=(A.isMeshStandardMaterial?b:P).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ge===void 0)A.addEventListener("dispose",ge),Ge=new Map,Z.programs=Ge;let Ye=Ge.get(Ee);if(Ye!==void 0){if(Z.currentProgram===Ye&&Z.lightsStateVersion===_e)return is(A,Re),Ye}else Re.uniforms=K.getUniforms(A),A.onBeforeCompile(Re,v),Ye=K.acquireProgram(Re,Ee),Ge.set(Ee,Ye),Z.uniforms=Re.uniforms;let we=Z.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)we.clippingPlanes=Ve.uniform;if(is(A,Re),Z.needsLights=li(A),Z.lightsStateVersion=_e,Z.needsLights)we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix;return Z.currentProgram=Ye,Z.uniformsList=null,Ye}function Fs(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=ys.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function is(A,N){let H=Ie.get(A);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function an(A,N,H,Z,U){if(N.isScene!==!0)N=it;Ze.resetTextureUnits();let ce=N.fog,_e=Z.isMeshStandardMaterial?N.environment:null,Re=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:"srgb-linear",Ee=(Z.isMeshStandardMaterial?b:P).get(Z.envMap||_e),Ge=Z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),we=!!H.morphAttributes.position,ut=!!H.morphAttributes.normal,St=!!H.morphAttributes.color,At=0;if(Z.toneMapped){if(C===null||C.isXRRenderTarget===!0)At=v.toneMapping}let qt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ft=qt!==void 0?qt.length:0,Pe=Ie.get(Z),fn=g.state.lights;if(le===!0){if(Ae===!0||A!==T){let Je=A===T&&Z.id===k;Ve.setState(Z,A,Je)}}let I=!1;if(Z.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==fn.state.version)I=!0;else if(Pe.outputColorSpace!==Re)I=!0;else if(U.isBatchedMesh&&Pe.batching===!1)I=!0;else if(!U.isBatchedMesh&&Pe.batching===!0)I=!0;else if(U.isBatchedMesh&&Pe.batchingColor===!0&&U.colorTexture===null)I=!0;else if(U.isBatchedMesh&&Pe.batchingColor===!1&&U.colorTexture!==null)I=!0;else if(U.isInstancedMesh&&Pe.instancing===!1)I=!0;else if(!U.isInstancedMesh&&Pe.instancing===!0)I=!0;else if(U.isSkinnedMesh&&Pe.skinning===!1)I=!0;else if(!U.isSkinnedMesh&&Pe.skinning===!0)I=!0;else if(U.isInstancedMesh&&Pe.instancingColor===!0&&U.instanceColor===null)I=!0;else if(U.isInstancedMesh&&Pe.instancingColor===!1&&U.instanceColor!==null)I=!0;else if(U.isInstancedMesh&&Pe.instancingMorph===!0&&U.morphTexture===null)I=!0;else if(U.isInstancedMesh&&Pe.instancingMorph===!1&&U.morphTexture!==null)I=!0;else if(Pe.envMap!==Ee)I=!0;else if(Z.fog===!0&&Pe.fog!==ce)I=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Ve.numPlanes||Pe.numIntersection!==Ve.numIntersection))I=!0;else if(Pe.vertexAlphas!==Ge)I=!0;else if(Pe.vertexTangents!==Ye)I=!0;else if(Pe.morphTargets!==we)I=!0;else if(Pe.morphNormals!==ut)I=!0;else if(Pe.morphColors!==St)I=!0;else if(Pe.toneMapping!==At)I=!0;else if(Pe.morphTargetsCount!==ft)I=!0}else I=!0,Pe.__version=Z.version;let G=Pe.currentProgram;if(I===!0)G=ai(Z,N,U);let J=!1,xe=!1,nt=!1,re=G.getUniforms(),rt=Pe.uniforms;if(Te.useProgram(G.program))J=!0,xe=!0,nt=!0;if(Z.id!==k)k=Z.id,xe=!0;if(J||T!==A){if(Te.buffers.depth.getReversed())ze.copy(A.projectionMatrix),Dh(ze),Bh(ze),re.setValue(D,"projectionMatrix",ze);else re.setValue(D,"projectionMatrix",A.projectionMatrix);re.setValue(D,"viewMatrix",A.matrixWorldInverse);let st=re.map.cameraPosition;if(st!==void 0)st.setValue(D,Be.setFromMatrixPosition(A.matrixWorld));if(yt.logarithmicDepthBuffer)re.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)re.setValue(D,"isOrthographic",A.isOrthographicCamera===!0);if(T!==A)T=A,xe=!0,nt=!0}if(U.isSkinnedMesh){re.setOptional(D,U,"bindMatrix"),re.setOptional(D,U,"bindMatrixInverse");let Je=U.skeleton;if(Je){if(Je.boneTexture===null)Je.computeBoneTexture();re.setValue(D,"boneTexture",Je.boneTexture,Ze)}}if(U.isBatchedMesh){if(re.setOptional(D,U,"batchingTexture"),re.setValue(D,"batchingTexture",U._matricesTexture,Ze),re.setOptional(D,U,"batchingIdTexture"),re.setValue(D,"batchingIdTexture",U._indirectTexture,Ze),re.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null)re.setValue(D,"batchingColorTexture",U._colorsTexture,Ze)}let ot=H.morphAttributes;if(ot.position!==void 0||ot.normal!==void 0||ot.color!==void 0)Qe.update(U,H,G);if(xe||Pe.receiveShadow!==U.receiveShadow)Pe.receiveShadow=U.receiveShadow,re.setValue(D,"receiveShadow",U.receiveShadow);if(Z.isMeshGouraudMaterial&&Z.envMap!==null)rt.envMap.value=Ee,rt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1;if(Z.isMeshStandardMaterial&&Z.envMap===null&&N.environment!==null)rt.envMapIntensity.value=N.environmentIntensity;if(xe){if(re.setValue(D,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights)Xn(rt,nt);if(ce&&Z.fog===!0)Oe.refreshFogUniforms(rt,ce);Oe.refreshMaterialUniforms(rt,Z,se,Y,g.state.transmissionRenderTarget[A.id]),ys.upload(D,Fs(Pe),rt,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)ys.upload(D,Fs(Pe),rt,Ze),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)re.setValue(D,"center",U.center);if(re.setValue(D,"modelViewMatrix",U.modelViewMatrix),re.setValue(D,"normalMatrix",U.normalMatrix),re.setValue(D,"modelMatrix",U.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Je=Z.uniformsGroups;for(let st=0,Lt=Je.length;st<Lt;st++){let It=Je[st];dt.update(It,G),dt.bind(It,G)}}return G}function Xn(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function li(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}if(this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,N,H){Ie.get(A.texture).__webglTexture=N,Ie.get(A.depthTexture).__webglTexture=H;let Z=Ie.get(A);if(Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=H===void 0,!Z.__autoAllocateDepthBuffer){if(_t.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(A,N){let H=Ie.get(A);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,H=0){C=A,O=N,R=H;let Z=!0,U=null,ce=!1,_e=!1;if(A){let Ee=Ie.get(A);if(Ee.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Ee.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Ze.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let we=A.depthTexture;if(Ee.__boundDepthTexture!==we){if(we!==null&&Ie.has(we)&&(A.width!==we.image.width||A.height!==we.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}let Ge=A.texture;if(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)_e=!0;let Ye=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Ye[N]))U=Ye[N][H];else U=Ye[N];ce=!0}else if(A.samples>0&&Ze.useMultisampledRTT(A)===!1)U=Ie.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Ye))U=Ye[H];else U=Ye;E.copy(A.viewport),z.copy(A.scissor),X=A.scissorTest}else E.copy(fe).multiplyScalar(se).floor(),z.copy(Ne).multiplyScalar(se).floor(),X=He;if(Te.bindFramebuffer(D.FRAMEBUFFER,U)&&Z)Te.drawBuffers(A,U);if(Te.viewport(E),Te.scissor(z),Te.setScissorTest(X),ce){let Ee=Ie.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ee.__webglTexture,H)}else if(_e){let Ee=Ie.get(A.texture),Ge=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,H||0,Ge)}k=-1},this.readRenderTargetPixels=function(A,N,H,Z,U,ce,_e){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0)Re=Re[_e];if(Re){Te.bindFramebuffer(D.FRAMEBUFFER,Re);try{let Ee=A.texture,{format:Ge,type:Ye}=Ee;if(!yt.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=A.width-Z&&(H>=0&&H<=A.height-U))D.readPixels(N,H,Z,U,ke.convert(Ge),ke.convert(Ye),ce)}finally{let Ee=C!==null?Ie.get(C).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,N,H,Z,U,ce,_e){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0)Re=Re[_e];if(Re){let Ee=A.texture,{format:Ge,type:Ye}=Ee;if(!yt.textureFormatReadable(Ge))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Ye))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=A.width-Z&&(H>=0&&H<=A.height-U)){Te.bindFramebuffer(D.FRAMEBUFFER,Re);let we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(N,H,Z,U,ke.convert(Ge),ke.convert(Ye),0);let ut=C!==null?Ie.get(C).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,ut);let St=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Uh(D,St,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.deleteBuffer(we),D.deleteSync(St),ce}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,N=null,H=0){if(A.isTexture!==!0)ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,A=arguments[1];let Z=Math.pow(2,-H),U=Math.floor(A.image.width*Z),ce=Math.floor(A.image.height*Z),_e=N!==null?N.x:0,Re=N!==null?N.y:0;Ze.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,_e,Re,U,ce),Te.unbindTexture()},this.copyTextureToTexture=function(A,N,H=null,Z=null,U=0){if(A.isTexture!==!0)ms("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],N=arguments[2],U=arguments[3]||0,H=null;let ce,_e,Re,Ee,Ge,Ye,we,ut,St,At=A.isCompressedTexture?A.mipmaps[U]:A.image;if(H!==null)ce=H.max.x-H.min.x,_e=H.max.y-H.min.y,Re=H.isBox3?H.max.z-H.min.z:1,Ee=H.min.x,Ge=H.min.y,Ye=H.isBox3?H.min.z:0;else ce=At.width,_e=At.height,Re=At.depth||1,Ee=0,Ge=0,Ye=0;if(Z!==null)we=Z.x,ut=Z.y,St=Z.z;else we=0,ut=0,St=0;let qt=ke.convert(N.format),ft=ke.convert(N.type),Pe;if(N.isData3DTexture)Ze.setTexture3D(N,0),Pe=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Ze.setTexture2DArray(N,0),Pe=D.TEXTURE_2D_ARRAY;else Ze.setTexture2D(N,0),Pe=D.TEXTURE_2D;D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=D.getParameter(D.UNPACK_ROW_LENGTH),I=D.getParameter(D.UNPACK_IMAGE_HEIGHT),G=D.getParameter(D.UNPACK_SKIP_PIXELS),J=D.getParameter(D.UNPACK_SKIP_ROWS),xe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye);let nt=A.isDataArrayTexture||A.isData3DTexture,re=N.isDataArrayTexture||N.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let rt=Ie.get(A),ot=Ie.get(N),Je=Ie.get(rt.__renderTarget),st=Ie.get(ot.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Je.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Lt=0;Lt<Re;Lt++){if(nt)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,U,Ye+Lt);if(A.isDepthTexture){if(re)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,U,St+Lt);D.blitFramebuffer(Ee,Ge,ce,_e,we,ut,ce,_e,D.DEPTH_BUFFER_BIT,D.NEAREST)}else if(re)D.copyTexSubImage3D(Pe,U,we,ut,St+Lt,Ee,Ge,ce,_e);else D.copyTexSubImage2D(Pe,U,we,ut,St+Lt,Ee,Ge,ce,_e)}Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(re)if(A.isDataTexture||A.isData3DTexture)D.texSubImage3D(Pe,U,we,ut,St,ce,_e,Re,qt,ft,At.data);else if(N.isCompressedArrayTexture)D.compressedTexSubImage3D(Pe,U,we,ut,St,ce,_e,Re,qt,At.data);else D.texSubImage3D(Pe,U,we,ut,St,ce,_e,Re,qt,ft,At);else if(A.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,U,we,ut,ce,_e,qt,ft,At.data);else if(A.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,U,we,ut,At.width,At.height,qt,At.data);else D.texSubImage2D(D.TEXTURE_2D,U,we,ut,ce,_e,qt,ft,At);if(D.pixelStorei(D.UNPACK_ROW_LENGTH,fn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,I),D.pixelStorei(D.UNPACK_SKIP_PIXELS,G),D.pixelStorei(D.UNPACK_SKIP_ROWS,J),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xe),U===0&&N.generateMipmaps)D.generateMipmap(Pe);Te.unbindTexture()},this.copyTextureToTexture3D=function(A,N,H=null,Z=null,U=0){if(A.isTexture!==!0)ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],N=arguments[3],U=arguments[4]||0;return ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,N,H,Z,U)},this.initRenderTarget=function(A){if(Ie.get(A).__webglFramebuffer===void 0)Ze.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Ze.setTextureCube(A,0);else if(A.isData3DTexture)Ze.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Ze.setTexture2DArray(A,0);else Ze.setTexture2D(A,0);Te.unbindTexture()},this.resetState=function(){O=0,R=0,C=null,Te.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=ct._getDrawingBufferColorSpace(t),i.unpackColorSpace=ct._getUnpackColorSpace()}}class vr{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new Le(t),this.near=i,this.far=s}clone(){return new vr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fo extends Tt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class ws{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=i.array[s+r];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Tn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Tn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var tn=new L;class _i{constructor(t,i,s,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)tn.fromBufferAttribute(this,i),tn.applyMatrix4(t),this.setXYZ(i,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)tn.fromBufferAttribute(this,i),tn.applyNormalMatrix(t),this.setXYZ(i,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)tn.fromBufferAttribute(this,i),tn.transformDirection(t),this.setXYZ(i,tn.x,tn.y,tn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=An(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Mt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Mt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Mt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Mt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Mt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=An(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=An(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=An(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=An(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,r){if(t=t*this.data.stride+this.offset,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=r,this}setXYZW(t,i,s,r,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array),o=Mt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let r=s*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)i.push(this.data.array[r+o])}return new Ft(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new _i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let r=s*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)i.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class br extends un{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ki,ls=new L,Xi=new L,Vi=new L,Wi=new Se,cs=new Se,ic=new Xe,nr=new L,hs=new L,ir=new L,tl=new Se,lo=new Se,nl=new Se;class Mr extends Tt{constructor(t=new br){super();if(this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Bt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new ws(i,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new _i(s,3,0,!1)),ki.setAttribute("uv",new _i(s,2,3,!1))}this.geometry=ki,this.material=t,this.center=new Se(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Xi.setFromMatrixScale(this.matrixWorld),ic.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Xi.multiplyScalar(-Vi.z);let s=this.material.rotation,r,o;if(s!==0)o=Math.cos(s),r=Math.sin(s);let a=this.center;sr(nr.set(-0.5,-0.5,0),Vi,a,Xi,r,o),sr(hs.set(0.5,-0.5,0),Vi,a,Xi,r,o),sr(ir.set(0.5,0.5,0),Vi,a,Xi,r,o),tl.set(0,0),lo.set(1,0),nl.set(1,1);let c=t.ray.intersectTriangle(nr,hs,ir,!1,ls);if(c===null){if(sr(hs.set(-0.5,0.5,0),Vi,a,Xi,r,o),lo.set(0,1),c=t.ray.intersectTriangle(nr,ir,hs,!1,ls),c===null)return}let h=t.ray.origin.distanceTo(ls);if(h<t.near||h>t.far)return;i.push({distance:h,point:ls.clone(),uv:pn.getInterpolation(ls,nr,hs,ir,tl,lo,nl,new Se),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function sr(t,i,s,r,o,a){if(Wi.subVectors(t,s).addScalar(0.5).multiply(r),o!==void 0)cs.x=a*Wi.x-o*Wi.y,cs.y=o*Wi.x+a*Wi.y;else cs.copy(Wi);t.copy(i),t.x+=cs.x,t.y+=cs.y,t.applyMatrix4(ic)}var il=new L,sl=new xt,rl=new xt,Om=new L,ol=new Xe,rr=new L,co=new _n,al=new Xe,ho=new As;class No extends Fe{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new sn;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new _n;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,rr),this.boundingSphere.expandByPoint(rr)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,r=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(co.copy(this.boundingSphere),co.applyMatrix4(r),t.ray.intersectsSphere(co)===!1)return;if(al.copy(r).invert(),ho.copy(t.ray).applyMatrix4(al),this.boundingBox!==null){if(ho.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,ho)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xt,i=this.geometry.attributes.skinWeight;for(let s=0,r=i.count;s<r;s++){t.fromBufferAttribute(i,s);let o=1/t.manhattanLength();if(o!==1/0)t.multiplyScalar(o);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,r=this.geometry;sl.fromBufferAttribute(r.attributes.skinIndex,t),rl.fromBufferAttribute(r.attributes.skinWeight,t),il.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let o=0;o<4;o++){let a=rl.getComponent(o);if(a!==0){let c=sl.getComponent(o);ol.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),i.addScaledVector(Om.copy(il).applyMatrix4(ol),a)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Ar extends Tt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Uo extends Zt{constructor(t=null,i=1,s=1,r,o,a,c,h,u=1003,f=1003,d,m){super(null,a,c,h,u,f,r,o,d,m);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ll=new Xe,Fm=new Xe;class Tr{constructor(t=[],i=[]){this.uuid=Tn(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,r=this.bones.length;s<r;s++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new Xe;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,r=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let c=t[o]?t[o].matrixWorld:Fm;ll.multiplyMatrices(c,i[o]),ll.toArray(s,o*16)}if(r!==null)r.needsUpdate=!0}clone(){return new Tr(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Uo(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let r=this.bones[i];if(r.name===t)return r}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,r=t.bones.length;s<r;s++){let o=t.bones[s],a=i[o];if(a===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",o),a=new Ar;this.bones.push(a),this.boneInverses.push(new Xe().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let r=0,o=i.length;r<o;r++){let a=i[r];t.bones.push(a.uuid);let c=s[r];t.boneInverses.push(c.toArray())}return t}}class Qi extends Ft{constructor(t,i,s,r=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var qi=new Xe,cl=new Xe,or=[],hl=new sn,Nm=new Xe,us=new Fe,fs=new _n;class In extends Fe{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<s;r++)this.setMatrixAt(r,Nm)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new sn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,qi),hl.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(hl)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new _n;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,qi),fs.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(fs)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,r=this.morphTexture.source.data.data,o=s.length+1,a=t*o+1;for(let c=0;c<s.length;c++)s[c]=r[a+c]}raycast(t,i){let s=this.matrixWorld,r=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(fs.copy(this.boundingSphere),fs.applyMatrix4(s),t.ray.intersectsSphere(fs)===!1)return;for(let o=0;o<r;o++){this.getMatrixAt(o,qi),cl.multiplyMatrices(s,qi),us.matrixWorld=cl,us.raycast(t,or);for(let a=0,c=or.length;a<c;a++){let h=or[a];h.instanceId=o,h.object=this,i.push(h)}or.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,r=s.length+1;if(this.morphTexture===null)this.morphTexture=new Uo(new Float32Array(r*this.count),r,this.count,1028,1015);let o=this.morphTexture.source.data.data,a=0;for(let u=0;u<s.length;u++)a+=s[u];let c=this.geometry.morphTargetsRelative?1:1-a,h=r*t;o[h]=c,o.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class wr extends un{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var pr=new L,mr=new L,ul=new Xe,ds=new As,ar=new _n,uo=new L,fl=new L;class Es extends Tt{constructor(t=new Bt,i=new wr){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let r=1,o=i.count;r<o;r++)pr.fromBufferAttribute(i,r-1),mr.fromBufferAttribute(i,r),s[r]=s[r-1],s[r]+=pr.distanceTo(mr);t.setAttribute("lineDistance",new Nt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(ar.copy(s.boundingSphere),ar.applyMatrix4(r),ar.radius+=o,t.ray.intersectsSphere(ar)===!1)return;ul.copy(r).invert(),ds.copy(t.ray).applyMatrix4(ul);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,f=s.index,m=s.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=p,y=x-1;S<y;S+=u){let g=f.getX(S),_=f.getX(S+1),M=lr(this,t,ds,h,g,_);if(M)i.push(M)}if(this.isLineLoop){let S=f.getX(x-1),y=f.getX(p),g=lr(this,t,ds,h,S,y);if(g)i.push(g)}}else{let p=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let S=p,y=x-1;S<y;S+=u){let g=lr(this,t,ds,h,S,S+1);if(g)i.push(g)}if(this.isLineLoop){let S=lr(this,t,ds,h,x-1,p);if(S)i.push(S)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let r=i[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function lr(t,i,s,r,o,a){let c=t.geometry.attributes.position;if(pr.fromBufferAttribute(c,o),mr.fromBufferAttribute(c,a),s.distanceSqToSegment(pr,mr,uo,fl)>r)return;uo.applyMatrix4(t.matrixWorld);let u=i.ray.origin.distanceTo(uo);if(u<i.near||u>i.far)return;return{distance:u,point:fl.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}var dl=new L,pl=new L;class Do extends Es{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let r=0,o=i.count;r<o;r+=2)dl.fromBufferAttribute(i,r),pl.fromBufferAttribute(i,r+1),s[r]=r===0?0:s[r-1],s[r+1]=s[r]+dl.distanceTo(pl);t.setAttribute("lineDistance",new Nt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bo extends Es{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class Si extends un{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ml=new Xe,So=new As,cr=new _n,hr=new L;class vi extends Tt{constructor(t=new Bt,i=new Si){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,a=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(cr.copy(s.boundingSphere),cr.applyMatrix4(r),cr.radius+=o,t.ray.intersectsSphere(cr)===!1)return;ml.copy(r).invert(),So.copy(t.ray).applyMatrix4(ml);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,d=s.attributes.position;if(u!==null){let m=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=m,S=p;x<S;x++){let y=u.getX(x);hr.fromBufferAttribute(d,y),gl(hr,y,h,r,t,i,this)}}else{let m=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=m,S=p;x<S;x++)hr.fromBufferAttribute(d,x),gl(hr,x,h,r,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let r=i[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function gl(t,i,s,r,o,a,c){let h=So.distanceSqToPoint(t);if(h<s){let u=new L;So.closestPointToPoint(t,u),u.applyMatrix4(r);let f=o.ray.origin.distanceTo(u);if(f<o.near||f>o.far)return;a.push({distance:f,distanceToRay:Math.sqrt(h),point:u,index:i,face:null,faceIndex:null,barycoord:null,object:c})}}class Rs extends Zt{constructor(t,i,s,r,o,a,c,h,u){super(t,i,s,r,o,a,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,r=this.getPoint(0),o=0;i.push(0);for(let a=1;a<=t;a++)s=this.getPoint(a/t),o+=s.distanceTo(r),i.push(o),r=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),r=0,o=s.length,a;if(i)a=i;else a=t*s[o-1];let c=0,h=o-1,u;while(c<=h)if(r=Math.floor(c+(h-c)/2),u=s[r]-a,u<0)c=r+1;else if(u>0)h=r-1;else{h=r;break}if(r=h,s[r]===a)return r/(o-1);let f=s[r],m=s[r+1]-f,p=(a-f)/m;return(r+p)/(o-1)}getTangent(t,i){let r=t-0.0001,o=t+0.0001;if(r<0)r=0;if(o>1)o=1;let a=this.getPoint(r),c=this.getPoint(o),h=i||(a.isVector2?new Se:new L);return h.copy(c).sub(a).normalize(),h}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new L,r=[],o=[],a=[],c=new L,h=new Xe;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new L)}o[0]=new L,a[0]=new L;let u=Number.MAX_VALUE,f=Math.abs(r[0].x),d=Math.abs(r[0].y),m=Math.abs(r[0].z);if(f<=u)u=f,s.set(1,0,0);if(d<=u)u=d,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(r[0],s).normalize(),o[0].crossVectors(r[0],c),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(kt(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(h.makeRotationAxis(c,x))}a[p].crossVectors(r[p],o[p])}if(i===!0){let p=Math.acos(kt(o[0].dot(o[t]),-1,1));if(p/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0)p=-p;for(let x=1;x<=t;x++)o[x].applyMatrix4(h.makeRotationAxis(r[x],p*x)),a[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Er extends En{constructor(t=0,i=0,s=1,r=1,o=0,a=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(t,i=new Se){let s=i,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;while(o<0)o+=r;while(o>r)o-=r;if(o<Number.EPSILON)if(a)o=0;else o=r;if(this.aClockwise===!0&&!a)if(o===r)o=-r;else o=o-r;let c=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=h-this.aX,p=u-this.aY;h=m*f-p*d+this.aX,u=m*d+p*f+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sc extends Er{constructor(t,i,s,r,o,a){super(t,i,s,s,r,o,a);this.isArcCurve=!0,this.type="ArcCurve"}}function Go(){let t=0,i=0,s=0,r=0;function o(a,c,h,u){t=a,i=h,s=-3*a+3*c-2*h-u,r=2*a-2*c+h+u}return{initCatmullRom:function(a,c,h,u,f){o(c,h,f*(h-a),f*(u-c))},initNonuniformCatmullRom:function(a,c,h,u,f,d,m){let p=(c-a)/f-(h-a)/(f+d)+(h-c)/d,x=(h-c)/d-(u-c)/(d+m)+(u-h)/m;p*=d,x*=d,o(c,h,p,x)},calc:function(a){let c=a*a,h=c*a;return t+i*a+s*c+r*h}}}var ur=new L,fo=new Go,po=new Go,mo=new Go;class rc extends En{constructor(t=[],i=!1,s="centripetal",r=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=r}getPoint(t,i=new L){let s=i,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),h=a-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o;else if(h===0&&c===o-1)c=o-2,h=1;let u,f;if(this.closed||c>0)u=r[(c-1)%o];else ur.subVectors(r[0],r[1]).add(r[0]),u=ur;let d=r[c%o],m=r[(c+1)%o];if(this.closed||c+2<o)f=r[(c+2)%o];else ur.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=ur;if(this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(m),p),y=Math.pow(m.distanceToSquared(f),p);if(S<0.0001)S=1;if(x<0.0001)x=S;if(y<0.0001)y=S;fo.initNonuniformCatmullRom(u.x,d.x,m.x,f.x,x,S,y),po.initNonuniformCatmullRom(u.y,d.y,m.y,f.y,x,S,y),mo.initNonuniformCatmullRom(u.z,d.z,m.z,f.z,x,S,y)}else if(this.curveType==="catmullrom")fo.initCatmullRom(u.x,d.x,m.x,f.x,this.tension),po.initCatmullRom(u.y,d.y,m.y,f.y,this.tension),mo.initCatmullRom(u.z,d.z,m.z,f.z,this.tension);return s.set(fo.calc(h),po.calc(h),mo.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let r=t.points[i];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let r=this.points[i];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let r=t.points[i];this.points.push(new L().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _l(t,i,s,r,o){let a=(r-i)*0.5,c=(o-s)*0.5,h=t*t,u=t*h;return(2*s-2*r+a+c)*u+(-3*s+3*r-2*a-c)*h+a*t+s}function Um(t,i){let s=1-t;return s*s*i}function Dm(t,i){return 2*(1-t)*t*i}function Bm(t,i){return t*t*i}function Ss(t,i,s,r){return Um(t,i)+Dm(t,s)+Bm(t,r)}function Gm(t,i){let s=1-t;return s*s*s*i}function Hm(t,i){let s=1-t;return 3*s*s*t*i}function Zm(t,i){return 3*(1-t)*t*t*i}function km(t,i){return t*t*t*i}function vs(t,i,s,r,o){return Gm(t,i)+Hm(t,s)+Zm(t,r)+km(t,o)}class Ho extends En{constructor(t=new Se,i=new Se,s=new Se,r=new Se){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=r}getPoint(t,i=new Se){let s=i,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return s.set(vs(t,r.x,o.x,a.x,c.x),vs(t,r.y,o.y,a.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oc extends En{constructor(t=new L,i=new L,s=new L,r=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=r}getPoint(t,i=new L){let s=i,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return s.set(vs(t,r.x,o.x,a.x,c.x),vs(t,r.y,o.y,a.y,c.y),vs(t,r.z,o.z,a.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zo extends En{constructor(t=new Se,i=new Se){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Se){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Se){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ac extends En{constructor(t=new L,i=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new L){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new L){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ko extends En{constructor(t=new Se,i=new Se,s=new Se){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Se){let s=i,r=this.v0,o=this.v1,a=this.v2;return s.set(Ss(t,r.x,o.x,a.x),Ss(t,r.y,o.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lc extends En{constructor(t=new L,i=new L,s=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new L){let s=i,r=this.v0,o=this.v1,a=this.v2;return s.set(Ss(t,r.x,o.x,a.x),Ss(t,r.y,o.y,a.y),Ss(t,r.z,o.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xo extends En{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Se){let s=i,r=this.points,o=(r.length-1)*t,a=Math.floor(o),c=o-a,h=r[a===0?a:a-1],u=r[a],f=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return s.set(_l(c,h.x,u.x,f.x,d.x),_l(c,h.y,u.y,f.y,d.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let r=t.points[i];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let r=this.points[i];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let r=t.points[i];this.points.push(new Se().fromArray(r))}return this}}var xl=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:Ho,CubicBezierCurve3:oc,EllipseCurve:Er,LineCurve:Zo,LineCurve3:ac,QuadraticBezierCurve:ko,QuadraticBezierCurve3:lc,SplineCurve:Xo});class cc extends En{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),r=this.getCurveLengths(),o=0;while(o<r.length){if(r[o]>=s){let a=r[o]-s,c=this.curves[o],h=c.getLength(),u=h===0?0:1-a/h;return c.getPointAt(u,i)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,r=this.curves.length;s<r;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(c);for(let u=0;u<h.length;u++){let f=h[u];if(s&&s.equals(f))continue;i.push(f),s=f}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let r=t.curves[i];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let r=this.curves[i];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let r=t.curves[i];this.curves.push(new xl[r.type]().fromJSON(r))}return this}}class hc extends cc{constructor(t){super();if(this.type="Path",this.currentPoint=new Se,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new Zo(this.currentPoint.clone(),new Se(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,r){let o=new ko(this.currentPoint.clone(),new Se(t,i),new Se(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}bezierCurveTo(t,i,s,r,o,a){let c=new Ho(this.currentPoint.clone(),new Se(t,i),new Se(s,r),new Se(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Xo(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,r,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,i+h,s,r,o,a),this}absarc(t,i,s,r,o,a){return this.absellipse(t,i,s,s,r,o,a),this}ellipse(t,i,s,r,o,a,c,h){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,i+f,s,r,o,a,c,h),this}absellipse(t,i,s,r,o,a,c,h){let u=new Er(t,i,s,r,o,a,c,h);if(this.curves.length>0){let d=u.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vo extends Bt{constructor(t=[new Se(0,-0.5),new Se(0.5,0),new Se(0,0.5)],i=12,s=0,r=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:r},i=Math.floor(i),r=kt(r,0,Math.PI*2);let o=[],a=[],c=[],h=[],u=[],f=1/i,d=new L,m=new Se,p=new L,x=new L,S=new L,y=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:y=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-y,p.z=g*0,S.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(S.x,S.y,S.z);break;default:y=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-y,p.z=g*0,x.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),h.push(p.x,p.y,p.z),S.copy(x)}for(let _=0;_<=i;_++){let M=s+_*f*r,v=Math.sin(M),w=Math.cos(M);for(let O=0;O<=t.length-1;O++){d.x=t[O].x*v,d.y=t[O].y,d.z=t[O].x*w,a.push(d.x,d.y,d.z),m.x=_/i,m.y=O/(t.length-1),c.push(m.x,m.y);let R=h[3*O+0]*v,C=h[3*O+1],k=h[3*O+0]*w;u.push(R,C,k)}}for(let _=0;_<i;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,w=v,O=v+t.length,R=v+t.length+1,C=v+1;o.push(w,O,C),o.push(R,C,O)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2)),this.setAttribute("normal",new Nt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.points,t.segments,t.phiStart,t.phiLength)}}class Rr extends Vo{constructor(t=1,i=1,s=4,r=8){let o=new hc;o.absarc(0,-i/2,t,Math.PI*1.5,0),o.absarc(0,i/2,t,0,Math.PI*0.5);super(o.getPoints(s),r);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:r}}static fromJSON(t){return new Rr(t.radius,t.length,t.capSegments,t.radialSegments)}}class Rn extends Bt{constructor(t=1,i=1,s=1,r=32,o=1,a=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:h};let u=this;r=Math.floor(r),o=Math.floor(o);let f=[],d=[],m=[],p=[],x=0,S=[],y=s/2,g=0;if(_(),a===!1){if(t>0)M(!0);if(i>0)M(!1)}this.setIndex(f),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(p,2));function _(){let v=new L,w=new L,O=0,R=(i-t)/s;for(let C=0;C<=o;C++){let k=[],T=C/o,E=T*(i-t)+t;for(let z=0;z<=r;z++){let X=z/r,W=X*h+c,q=Math.sin(W),te=Math.cos(W);w.x=E*q,w.y=-T*s+y,w.z=E*te,d.push(w.x,w.y,w.z),v.set(q,R,te).normalize(),m.push(v.x,v.y,v.z),p.push(X,1-T),k.push(x++)}S.push(k)}for(let C=0;C<r;C++)for(let k=0;k<o;k++){let T=S[k][C],E=S[k+1][C],z=S[k+1][C+1],X=S[k][C+1];if(t>0||k!==0)f.push(T,E,X),O+=3;if(i>0||k!==o-1)f.push(E,z,X),O+=3}u.addGroup(g,O,0),g+=O}function M(v){let w=x,O=new Se,R=new L,C=0,k=v===!0?t:i,T=v===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,y*T,0),m.push(0,T,0),p.push(0.5,0.5),x++;let E=x;for(let z=0;z<=r;z++){let W=z/r*h+c,q=Math.cos(W),te=Math.sin(W);R.x=k*te,R.y=y*T,R.z=k*q,d.push(R.x,R.y,R.z),m.push(0,T,0),O.x=q*0.5+0.5,O.y=te*0.5*T+0.5,p.push(O.x,O.y),x++}for(let z=0;z<r;z++){let X=w+z,W=E+z;if(v===!0)f.push(W,W+1,X);else f.push(W+1,W,X);C+=3}u.addGroup(g,C,v===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pr extends Rn{constructor(t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(0,t,i,s,r,o,a,c);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Pr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Bt{constructor(t=1,i=32,s=16,r=0,o=Math.PI*2,a=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:r,phiLength:o,thetaStart:a,thetaLength:c},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let h=Math.min(a+c,Math.PI),u=0,f=[],d=new L,m=new L,p=[],x=[],S=[],y=[];for(let g=0;g<=s;g++){let _=[],M=g/s,v=0;if(g===0&&a===0)v=0.5/i;else if(g===s&&h===Math.PI)v=-0.5/i;for(let w=0;w<=i;w++){let O=w/i;d.x=-t*Math.cos(r+O*o)*Math.sin(a+M*c),d.y=t*Math.cos(a+M*c),d.z=t*Math.sin(r+O*o)*Math.sin(a+M*c),x.push(d.x,d.y,d.z),m.copy(d).normalize(),S.push(m.x,m.y,m.z),y.push(O+v,1-M),_.push(u++)}f.push(_)}for(let g=0;g<s;g++)for(let _=0;_<i;_++){let M=f[g][_+1],v=f[g][_],w=f[g+1][_],O=f[g+1][_+1];if(g!==0||a>0)p.push(M,v,O);if(g!==s-1||h<Math.PI)p.push(v,w,O)}this.setIndex(p),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(S,3)),this.setAttribute("uv",new Nt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ni extends Bt{constructor(t=1,i=0.4,s=12,r=48,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:r,arc:o},s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],u=[],f=new L,d=new L,m=new L;for(let p=0;p<=s;p++)for(let x=0;x<=r;x++){let S=x/r*o,y=p/s*Math.PI*2;d.x=(t+i*Math.cos(y))*Math.cos(S),d.y=(t+i*Math.cos(y))*Math.sin(S),d.z=i*Math.sin(y),c.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/r),u.push(p/s)}for(let p=1;p<=s;p++)for(let x=1;x<=r;x++){let S=(r+1)*p+x-1,y=(r+1)*(p-1)+x-1,g=(r+1)*(p-1)+x,_=(r+1)*p+x;a.push(S,y,_),a.push(y,g,_)}this.setIndex(a),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ht extends un{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xn extends ht{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function fr(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function Xm(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Vm(t){function i(o,a){return t[o]-t[a]}let s=t.length,r=Array(s);for(let o=0;o!==s;++o)r[o]=o;return r.sort(i),r}function yl(t,i,s){let r=t.length,o=new t.constructor(r);for(let a=0,c=0;c!==r;++a){let h=s[a]*i;for(let u=0;u!==i;++u)o[c++]=t[h+u]}return o}function uc(t,i,s,r){let o=1,a=t[0];while(a!==void 0&&a[r]===void 0)a=t[o++];if(a===void 0)return;let c=a[r];if(c===void 0)return;if(Array.isArray(c))do{if(c=a[r],c!==void 0)i.push(a.time),s.push.apply(s,c);a=t[o++]}while(a!==void 0);else if(c.toArray!==void 0)do{if(c=a[r],c!==void 0)i.push(a.time),c.toArray(s,s.length);a=t[o++]}while(a!==void 0);else do{if(c=a[r],c!==void 0)i.push(a.time),s.push(c);a=t[o++]}while(a!==void 0)}class bi{constructor(t,i,s,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,r=i[s],o=i[s-1];n:{e:{let a;t:{i:if(!(t<r)){for(let c=s+2;;){if(r===void 0){if(t<o)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(o=r,r=i[++s],t<r)break e}a=i.length;break t}if(!(t>=o)){let c=i[1];if(t<c)s=2,o=c;for(let h=s-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(r=o,o=i[--s-1],t>=o)break e}a=s,s=0;break t}break n}while(s<a){let c=s+a>>>1;if(t<i[c])a=c;else s=c+1}if(r=i[s],o=i[s-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,o,r)}return this.interpolate_(s,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)i[a]=s[o+a];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class fc extends bi{constructor(t,i,s,r){super(t,i,s,r);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let r=this.parameterPositions,o=t-2,a=t+1,c=r[o],h=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:o=t,c=2*i-s;break;case 2402:o=r.length-2,c=i+r[o]-r[o+1];break;default:o=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,h=2*s-i;break;case 2402:a=1,h=s+r[1]-r[0];break;default:a=t-1,h=i}let u=(s-i)*0.5,f=this.valueSize;this._weightPrev=u/(i-c),this._weightNext=u/(h-s),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,i,s,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(s-i)/(r-i),S=x*x,y=S*x,g=-m*y+2*m*S-m*x,_=(1+m)*y+(-1.5-2*m)*S+(-0.5+m)*x+1,M=(-1-p)*y+(1.5+p)*S+0.5*x,v=p*y-p*S;for(let w=0;w!==c;++w)o[w]=g*a[f+w]+_*a[u+w]+M*a[h+w]+v*a[d+w];return o}}class dc extends bi{constructor(t,i,s,r){super(t,i,s,r)}interpolate_(t,i,s,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=(s-i)/(r-i),d=1-f;for(let m=0;m!==c;++m)o[m]=a[u+m]*d+a[h+m]*f;return o}}class pc extends bi{constructor(t,i,s,r){super(t,i,s,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class Pn{constructor(t,i,s,r){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(i,this.TimeBufferType),this.values=fr(s,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let r=t.getInterpolation();if(r!==t.DefaultInterpolation)s.interpolation=r}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,r=i.length;s!==r;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,r=i.length;s!==r;++s)i[s]*=t}return this}trim(t,i){let s=this.times,r=s.length,o=0,a=r-1;while(o!==r&&s[o]<t)++o;while(a!==-1&&s[a]>i)--a;if(++a,o!==0||a!==r){if(o>=a)a=Math.max(a,1),o=a-1;let c=this.getValueSize();this.times=s.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,r=this.values,o=s.length;if(o===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let c=0;c!==o;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(r!==void 0){if(Xm(r))for(let c=0,h=r.length;c!==h;++c){let u=r[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),r=this.getInterpolation()===2302,o=t.length-1,a=1;for(let c=1;c<o;++c){let h=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(!r){let d=c*s,m=d-s,p=d+s;for(let x=0;x!==s;++x){let S=i[d+x];if(S!==i[m+x]||S!==i[p+x]){h=!0;break}}}else h=!0;if(h){if(c!==a){t[a]=t[c];let d=c*s,m=a*s;for(let p=0;p!==s;++p)i[m+p]=i[d+p]}++a}}if(o>0){t[a]=t[o];for(let c=o*s,h=a*s,u=0;u!==s;++u)i[h+u]=i[c+u];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=i.slice(0,a*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),r=new this.constructor(this.name,t,i);return r.createInterpolant=this.createInterpolant,r}}Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=2301;class Mi extends Pn{constructor(t,i,s){super(t,i,s)}}Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=2300;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Wo extends Pn{}Wo.prototype.ValueTypeName="color";class ei extends Pn{}ei.prototype.ValueTypeName="number";class mc extends bi{constructor(t,i,s,r){super(t,i,s,r)}interpolate_(t,i,s,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(s-i)/(r-i),u=t*c;for(let f=u+c;u!==f;u+=4)gn.slerpFlat(o,0,a,u-c,a,u,h);return o}}class ii extends Pn{InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}}ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;class Ai extends Pn{constructor(t,i,s){super(t,i,s)}}Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=2300;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;class ti extends Pn{}ti.prototype.ValueTypeName="vector";class qo{constructor(t="",i=-1,s=[],r=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=r,this.uuid=Tn(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,r=1/(t.fps||1);for(let a=0,c=s.length;a!==c;++a)i.push(qm(s[a]).scale(r));let o=new this(t.name,t.duration,i,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){let i=[],s=t.tracks,r={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,a=s.length;o!==a;++o)i.push(Pn.toJSON(s[o]));return r}static CreateFromMorphTargetSequence(t,i,s,r){let o=i.length,a=[];for(let c=0;c<o;c++){let h=[],u=[];h.push((c+o-1)%o,c,(c+1)%o),u.push(0,1,0);let f=Vm(h);if(h=yl(h,1,f),u=yl(u,1,f),!r&&h[0]===0)h.push(o),u.push(u[0]);a.push(new ei(".morphTargetInfluences["+i[c].name+"]",h,u).scale(1/s))}return new this(t,-1,a)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let r=t;s=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<s.length;r++)if(s[r].name===i)return s[r];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let r={},o=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.name.match(o);if(f&&f.length>1){let d=f[1],m=r[d];if(!m)r[d]=m=[];m.push(u)}}let a=[];for(let c in r)a.push(this.CreateFromMorphTargetSequence(c,r[c],i,s));return a}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(d,m,p,x,S){if(p.length!==0){let y=[],g=[];if(uc(p,y,g,x),y.length!==0)S.push(new d(m,y,g))}},r=[],o=t.name||"default",a=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let d=0;d<u.length;d++){let m=u[d].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let p={},x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let S=0;S<m[x].morphTargets.length;S++)p[m[x].morphTargets[S]]=-1;for(let S in p){let y=[],g=[];for(let _=0;_!==m[x].morphTargets.length;++_){let M=m[x];y.push(M.time),g.push(M.morphTarget===S?1:0)}r.push(new ei(".morphTargetInfluence["+S+"]",y,g))}h=p.length*a}else{let p=".bones["+i[d].name+"]";s(ti,p+".position",m,"pos",r),s(ii,p+".quaternion",m,"rot",r),s(ti,p+".scale",m,"scl",r)}}if(r.length===0)return null;return new this(o,h,r,c)}resetDuration(){let t=this.tracks,i=0;for(let s=0,r=t.length;s!==r;++s){let o=this.tracks[s];i=Math.max(i,o.times[o.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Wm(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ti;case"color":return Wo;case"quaternion":return ii;case"bool":case"boolean":return Mi;case"string":return Ai}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function qm(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=Wm(t.type);if(t.times===void 0){let s=[],r=[];uc(t.keys,s,r,"value"),t.times=s,t.values=r}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var Qn={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class gc{constructor(t,i,s){let r=this,o=!1,a=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(f){if(c++,o===!1){if(r.onStart!==void 0)r.onStart(f,a,c)}o=!0},this.itemEnd=function(f){if(a++,r.onProgress!==void 0)r.onProgress(f,a,c);if(a===c){if(o=!1,r.onLoad!==void 0)r.onLoad()}},this.itemError=function(f){if(r.onError!==void 0)r.onError(f)},this.resolveURL=function(f){if(h)return h(f);return f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);if(d!==-1)u.splice(d,2);return this},this.getHandler=function(f){for(let d=0,m=u.length;d<m;d+=2){let p=u[d],x=u[d+1];if(p.global)p.lastIndex=0;if(p.test(f))return x}return null}}}var Ym=new gc;class si{constructor(t){this.manager=t!==void 0?t:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(r,o){s.load(t,r,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gn={};class _c extends Error{constructor(t,i){super(t);this.response=i}}class Cr extends si{constructor(t){super(t)}load(t,i,s,r){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=Qn.get(t);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(o);this.manager.itemEnd(t)},0),o;if(Gn[t]!==void 0){Gn[t].push({onLoad:i,onProgress:s,onError:r});return}Gn[t]=[],Gn[t].push({onLoad:i,onProgress:s,onError:r});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(a).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let f=Gn[t],d=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),p=m?parseInt(m):0,x=p!==0,S=0,y=new ReadableStream({start(g){_();function _(){d.read().then(({done:M,value:v})=>{if(M)g.close();else{S+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:p});for(let O=0,R=f.length;O<R;O++){let C=f[O];if(C.onProgress)C.onProgress(w)}g.enqueue(v),_()}},(M)=>{g.error(M)})}}});return new Response(y)}else throw new _c(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((f)=>new DOMParser().parseFromString(f,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let d=/charset="?([^;"\s]*)"?/i.exec(c),m=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(m);return u.arrayBuffer().then((x)=>p.decode(x))}}}).then((u)=>{Qn.add(t,u);let f=Gn[t];delete Gn[t];for(let d=0,m=f.length;d<m;d++){let p=f[d];if(p.onLoad)p.onLoad(u)}}).catch((u)=>{let f=Gn[t];if(f===void 0)throw this.manager.itemError(t),u;delete Gn[t];for(let d=0,m=f.length;d<m;d++){let p=f[d];if(p.onError)p.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class xc extends si{constructor(t){super(t)}load(t,i,s,r){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=Qn.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){if(i)i(a);o.manager.itemEnd(t)},0),a;let c=bs("img");function h(){if(f(),Qn.add(t,this),i)i(this);o.manager.itemEnd(t)}function u(d){if(f(),r)r(d);o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return o.manager.itemStart(t),c.src=t,c}}class Yo extends si{constructor(t){super(t)}load(t,i,s,r){let o=new Zt,a=new xc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){if(o.image=c,o.needsUpdate=!0,i!==void 0)i(o)},s,r),o}}class Ps extends Tt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class $o extends Ps{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var go=new Xe,Sl=new L,vl=new L;class zr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;Sl.setFromMatrixPosition(t.matrixWorld),i.position.copy(Sl),vl.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(vl),i.updateMatrixWorld(),go.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class yc extends zr{constructor(){super(new Xt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=Ki*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height,o=t.distance||i.far;if(s!==i.fov||r!==i.aspect||o!==i.far)i.fov=s,i.aspect=r,i.far=o,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ko extends Ps{constructor(t,i,s=0,r=Math.PI/3,o=0,a=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=s,this.angle=r,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new yc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var bl=new Xe,ps=new L,_o=new L;class Sc extends zr{constructor(){super(new Xt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,r=this.matrix,o=t.distance||s.far;if(o!==s.far)s.far=o,s.updateProjectionMatrix();ps.setFromMatrixPosition(t.matrixWorld),s.position.copy(ps),_o.copy(s.position),_o.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(_o),s.updateMatrixWorld(),r.makeTranslation(-ps.x,-ps.y,-ps.z),bl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl)}}class Ls extends Ps{constructor(t,i,s=0,r=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=r,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vc extends zr{constructor(){super(new Ts(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Cs extends Ps{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ti{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,r=t.length;s<r;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class Jo extends si{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,r){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=Qn.get(t);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then((u)=>{if(i)i(u);o.manager.itemEnd(t)}).catch((u)=>{if(r)r(u)});return}return setTimeout(function(){if(i)i(a);o.manager.itemEnd(t)},0),a}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(u){if(Qn.add(t,u),i)i(u);return o.manager.itemEnd(t),u}).catch(function(u){if(r)r(u);Qn.remove(t),o.manager.itemError(t),o.manager.itemEnd(t)});Qn.add(t,h),o.manager.itemStart(t)}}var Qo="\\[\\]\\.:\\/",$m=new RegExp("["+Qo+"]","g"),jo="[^"+Qo+"]",Km="[^"+Qo.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",jo),Qm=/(WCOD+)?/.source.replace("WCOD",Km),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),t0=new RegExp("^"+Jm+Qm+jm+e0+"$"),n0=["material","materials","bones","map"];class bc{constructor(t,i,s){let r=s||vt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,r)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,r=this._bindings[s];if(r!==void 0)r.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=s.length;r!==o;++r)s[r].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class vt{constructor(t,i,s){this.path=i,this.parsedPath=s||vt.parseTrackName(i),this.node=vt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new vt(t,i,s);else return new vt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let i=t0.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=s.nodeName&&s.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=s.nodeName.substring(r+1);if(n0.indexOf(o)!==-1)s.nodeName=s.nodeName.substring(0,r),s.objectName=o}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===i||c.uuid===i)return c;let h=s(c.children);if(h)return h}return null},r=s(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let r=0,o=s.length;r!==o;++r)t[i++]=s[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let r=0,o=s.length;r!==o;++r)s[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let r=0,o=s.length;r!==o;++r)s[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let r=0,o=s.length;r!==o;++r)s[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:r,propertyIndex:o}=i;if(!t)t=vt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[r];if(a===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[o]!==void 0)o=t.morphTargetDictionary[o]}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else if(a.fromArray!==void 0&&a.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))h=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=bc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F0=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function ea(t,i){if(i===zl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===Ms||i===xr){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let r=s.count-2,o=[];if(i===Ms)for(let c=1;c<=r;c++)o.push(s.getX(0)),o.push(s.getX(c)),o.push(s.getX(c+1));else for(let c=0;c<r;c++)if(c%2===0)o.push(s.getX(c)),o.push(s.getX(c+1)),o.push(s.getX(c+2));else o.push(s.getX(c+2)),o.push(s.getX(c+1)),o.push(s.getX(c));if(o.length/3!==r)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=t.clone();return a.setIndex(o),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class oa extends si{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new Lc(i)}),this.register(function(i){return new Cc(i)}),this.register(function(i){return new Gc(i)}),this.register(function(i){return new Hc(i)}),this.register(function(i){return new Zc(i)}),this.register(function(i){return new Ic(i)}),this.register(function(i){return new Oc(i)}),this.register(function(i){return new Fc(i)}),this.register(function(i){return new Nc(i)}),this.register(function(i){return new Pc(i)}),this.register(function(i){return new Uc(i)}),this.register(function(i){return new zc(i)}),this.register(function(i){return new Bc(i)}),this.register(function(i){return new Dc(i)}),this.register(function(i){return new Ec(i)}),this.register(function(i){return new kc(i)}),this.register(function(i){return new Xc(i)})}load(t,i,s,r){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=Ti.extractUrlBase(t);a=Ti.resolveURL(u,this.path)}else a=Ti.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(r)r(u);else console.error(u);o.manager.itemError(t),o.manager.itemEnd(t)},h=new Cr(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{o.parse(u,a,function(f){i(f),o.manager.itemEnd(t)},c)}catch(f){c(f)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,r){let o,a={},c={},h=new TextDecoder;if(typeof t==="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Vc){try{a[at.KHR_BINARY_GLTF]=new Wc(t)}catch(d){if(r)r(d);return}o=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){if(r)r(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Jc(o,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let d=this.pluginCallbacks[f](u);if(!d.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[d.name]=d,a[d.name]=!0}if(o.extensionsUsed)for(let f=0;f<o.extensionsUsed.length;++f){let d=o.extensionsUsed[f],m=o.extensionsRequired||[];switch(d){case at.KHR_MATERIALS_UNLIT:a[d]=new Rc;break;case at.KHR_DRACO_MESH_COMPRESSION:a[d]=new qc(o,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[d]=new Yc;break;case at.KHR_MESH_QUANTIZATION:a[d]=new $c;break;default:if(m.indexOf(d)>=0&&c[d]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}u.setExtensions(a),u.setPlugins(c),u.parse(s,r)}parseAsync(t,i){let s=this;return new Promise(function(r,o){s.parse(t,i,r,o)})}}function s0(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ec{constructor(t){this.parser=t,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,r=i.length;s<r;s++){let o=i[s];if(o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,r=i.cache.get(s);if(r)return r;let o=i.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],u,f=new Le(16777215);if(h.color!==void 0)f.setRGB(h.color[0],h.color[1],h.color[2],zn);let d=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new Cs(f),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ls(f),u.distance=d;break;case"spot":u=new Ko(f),u.distance=d,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,kn(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=i.createUniqueName(h.name||"light_"+t),r=Promise.resolve(u),i.cache.add(s,r),r}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,o=s.json.nodes[t],c=(o.extensions&&o.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(i.cache,c,h)})}}class Rc{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(t,i,s){let r=[];t.color=new Le(1,1,1),t.opacity=1;let o=i.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],zn),t.opacity=a[3]}if(o.baseColorTexture!==void 0)r.push(s.assignTexture(t,"map",o.baseColorTexture,Cn))}return Promise.all(r)}}class Pc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name].emissiveStrength;if(o!==void 0)i.emissiveIntensity=o;return Promise.resolve()}}class Lc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0)i.clearcoat=a.clearcoatFactor;if(a.clearcoatTexture!==void 0)o.push(s.assignTexture(i,"clearcoatMap",a.clearcoatTexture));if(a.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=a.clearcoatRoughnessFactor;if(a.clearcoatRoughnessTexture!==void 0)o.push(s.assignTexture(i,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture));if(a.clearcoatNormalTexture!==void 0){if(o.push(s.assignTexture(i,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0){let c=a.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Se(c,c)}}return Promise.all(o)}}class Cc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name];return i.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class zc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(a.iridescenceFactor!==void 0)i.iridescence=a.iridescenceFactor;if(a.iridescenceTexture!==void 0)o.push(s.assignTexture(i,"iridescenceMap",a.iridescenceTexture));if(a.iridescenceIor!==void 0)i.iridescenceIOR=a.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(a.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum;if(a.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum;if(a.iridescenceThicknessTexture!==void 0)o.push(s.assignTexture(i,"iridescenceThicknessMap",a.iridescenceThicknessTexture));return Promise.all(o)}}class Ic{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[];i.sheenColor=new Le(0,0,0),i.sheenRoughness=0,i.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let c=a.sheenColorFactor;i.sheenColor.setRGB(c[0],c[1],c[2],zn)}if(a.sheenRoughnessFactor!==void 0)i.sheenRoughness=a.sheenRoughnessFactor;if(a.sheenColorTexture!==void 0)o.push(s.assignTexture(i,"sheenColorMap",a.sheenColorTexture,Cn));if(a.sheenRoughnessTexture!==void 0)o.push(s.assignTexture(i,"sheenRoughnessMap",a.sheenRoughnessTexture));return Promise.all(o)}}class Oc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(a.transmissionFactor!==void 0)i.transmission=a.transmissionFactor;if(a.transmissionTexture!==void 0)o.push(s.assignTexture(i,"transmissionMap",a.transmissionTexture));return Promise.all(o)}}class Fc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(i.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0)o.push(s.assignTexture(i,"thicknessMap",a.thicknessTexture));i.attenuationDistance=a.attenuationDistance||1/0;let c=a.attenuationColor||[1,1,1];return i.attenuationColor=new Le().setRGB(c[0],c[1],c[2],zn),Promise.all(o)}}class Nc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name];return i.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Uc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(i.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0)o.push(s.assignTexture(i,"specularIntensityMap",a.specularTexture));let c=a.specularColorFactor||[1,1,1];if(i.specularColor=new Le().setRGB(c[0],c[1],c[2],zn),a.specularColorTexture!==void 0)o.push(s.assignTexture(i,"specularColorMap",a.specularColorTexture,Cn));return Promise.all(o)}}class Dc{constructor(t){this.parser=t,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(i.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0)o.push(s.assignTexture(i,"bumpMap",a.bumpTexture));return Promise.all(o)}}class Bc{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return xn}extendMaterialParams(t,i){let s=this.parser,r=s.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],a=r.extensions[this.name];if(a.anisotropyStrength!==void 0)i.anisotropy=a.anisotropyStrength;if(a.anisotropyRotation!==void 0)i.anisotropyRotation=a.anisotropyRotation;if(a.anisotropyTexture!==void 0)o.push(s.assignTexture(i,"anisotropyMap",a.anisotropyTexture));return Promise.all(o)}}class Gc{constructor(t){this.parser=t,this.name=at.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],a=i.options.ktx2Loader;if(!a)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,o.source,a)}}class Hc{constructor(t){this.parser=t,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,r=s.json,o=r.textures[t];if(!o.extensions||!o.extensions[i])return null;let a=o.extensions[i],c=r.images[a.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,a.source,h);if(r.extensionsRequired&&r.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Zc{constructor(t){this.parser=t,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,r=s.json,o=r.textures[t];if(!o.extensions||!o.extensions[i])return null;let a=o.extensions[i],c=r.images[a.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,a.source,h);if(r.extensionsRequired&&r.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class kc{constructor(t){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let r=s.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return o.then(function(c){let h=r.byteOffset||0,u=r.byteLength||0,{count:f,byteStride:d}=r,m=new Uint8Array(c,h,u);if(a.decodeGltfBufferAsync)return a.decodeGltfBufferAsync(f,d,m,r.mode,r.filter).then(function(p){return p.buffer});else return a.ready.then(function(){let p=new ArrayBuffer(f*d);return a.decodeGltfBuffer(new Uint8Array(p),f,d,m,r.mode,r.filter),p})})}else return null}}class Xc{constructor(t){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let r=i.meshes[s.mesh];for(let u of r.primitives)if(u.mode!==yn.TRIANGLES&&u.mode!==yn.TRIANGLE_STRIP&&u.mode!==yn.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=s.extensions[this.name].attributes,c=[],h={};for(let u in a)c.push(this.parser.getDependency("accessor",a[u]).then((f)=>(h[u]=f,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let f=u.pop(),d=f.isGroup?f.children:[f],m=u[0].count,p=[];for(let x of d){let S=new Xe,y=new L,g=new gn,_=new L(1,1,1),M=new In(x.geometry,x.material,m);for(let v=0;v<m;v++){if(h.TRANSLATION)y.fromBufferAttribute(h.TRANSLATION,v);if(h.ROTATION)g.fromBufferAttribute(h.ROTATION,v);if(h.SCALE)_.fromBufferAttribute(h.SCALE,v);M.setMatrixAt(v,S.compose(y,g,_))}for(let v in h)if(v==="_COLOR_0"){let w=h[v];M.instanceColor=new Qi(w.array,w.itemSize,w.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE")x.geometry.setAttribute(v,h[v]);Tt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),p.push(M)}if(f.isGroup)return f.clear(),f.add(...p),f;return p[0]})}}var Vc="glTF",zs=12,Mc={JSON:1313821514,BIN:5130562};class Wc{constructor(t){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,zs),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Vc)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-zs,o=new DataView(t,zs),a=0;while(a<r){let c=o.getUint32(a,!0);a+=4;let h=o.getUint32(a,!0);if(a+=4,h===Mc.JSON){let u=new Uint8Array(t,zs+a,c);this.content=s.decode(u)}else if(h===Mc.BIN){let u=zs+a;this.body=t.slice(u,u+c)}a+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class qc{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,r=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},h={},u={};for(let f in a){let d=sa[f]||f.toLowerCase();c[d]=a[f]}for(let f in t.attributes){let d=sa[f]||f.toLowerCase();if(a[f]!==void 0){let m=s.accessors[t.attributes[f]],p=ts[m.componentType];u[d]=p.name,h[d]=m.normalized===!0}}return i.getDependency("bufferView",o).then(function(f){return new Promise(function(d,m){r.decodeDracoFile(f,function(p){for(let x in p.attributes){let S=p.attributes[x],y=h[x];if(y!==void 0)S.normalized=y}d(p)},c,u,zn,m)})})}}class Yc{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class $c{constructor(){this.name=at.KHR_MESH_QUANTIZATION}}class aa extends bi{constructor(t,i,s,r){super(t,i,s,r)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=t*r*3+r;for(let a=0;a!==r;a++)i[a]=s[o+a];return i}interpolate_(t,i,s,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,f=r-i,d=(s-i)/f,m=d*d,p=m*d,x=t*u,S=x-u,y=-2*p+3*m,g=p-m,_=1-y,M=g-m+d;for(let v=0;v!==c;v++){let w=a[S+v+c],O=a[S+v+h]*f,R=a[x+v+c],C=a[x+v]*f;o[v]=_*w+M*O+y*R+g*C}return o}}var r0=new gn;class Kc extends aa{interpolate_(t,i,s,r){let o=super.interpolate_(t,i,s,r);return r0.fromArray(o).normalize().toArray(o),o}}var yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ac={9728:vo,9729:_r,9984:Rl,9985:Ll,9986:Pl,9987:bo},Tc={33071:wl,33648:El,10497:ji},ta={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},o0={CUBICSPLINE:void 0,LINEAR:Mo,STEP:Cl},na={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a0(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Al});return t.DefaultMaterial}function wi(t,i,s){for(let r in s.extensions)if(t[r]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[r]=s.extensions[r]}function kn(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function l0(t,i,s){let r=!1,o=!1,a=!1;for(let f=0,d=i.length;f<d;f++){let m=i[f];if(m.POSITION!==void 0)r=!0;if(m.NORMAL!==void 0)o=!0;if(m.COLOR_0!==void 0)a=!0;if(r&&o&&a)break}if(!r&&!o&&!a)return Promise.resolve(t);let c=[],h=[],u=[];for(let f=0,d=i.length;f<d;f++){let m=i[f];if(r){let p=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(p)}if(o){let p=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(p)}if(a){let p=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(p)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(f){let d=f[0],m=f[1],p=f[2];if(r)t.morphAttributes.position=d;if(o)t.morphAttributes.normal=m;if(a)t.morphAttributes.color=p;return t.morphTargetsRelative=!0,t})}function c0(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,r=i.weights.length;s<r;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++)t.morphTargetDictionary[s[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h0(t){let i,s=t.extensions&&t.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+ia(s.attributes);else i=t.indices+":"+ia(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let r=0,o=t.targets.length;r<o;r++)i+=":"+ia(t.targets[r]);return i}function ia(t){let i="",s=Object.keys(t).sort();for(let r=0,o=s.length;r<o;r++)i+=s[r]+":"+t[s[r]]+";";return i}function ra(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u0(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var f0=new Xe;class Jc{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new s0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);r=s&&h?parseInt(h[1],10):-1,o=c.indexOf("Firefox")>-1,a=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&r<17||o&&a<98)this.textureLoader=new Yo(this.options.manager);else this.textureLoader=new Jo(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(a){let c={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:s,userData:{}};return wi(o,c,r),kn(c,r),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let r=0,o=i.length;r<o;r++){let a=i[r].joints;for(let c=0,h=a.length;c<h;c++)t[a[c]].isBone=!0}for(let r=0,o=t.length;r<o;r++){let a=t[r];if(a.mesh!==void 0){if(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0)s[a.mesh].isSkinnedMesh=!0}if(a.camera!==void 0)this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let r=s.clone(),o=(a,c)=>{let h=this.associations.get(a);if(h!=null)this.associations.set(c,h);for(let[u,f]of a.children.entries())o(f,c.children[u])};return o(s,r),r.name+="_instance_"+t.uses[i]++,r}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let r=t(i[s]);if(r)return r}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let r=0;r<i.length;r++){let o=t(i[r]);if(o)s.push(o)}return s}getDependency(t,i){let s=t+":"+i,r=this.cache.get(s);if(!r){switch(t){case"scene":r=this.loadScene(i);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(i)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(i)});break;case"accessor":r=this.loadAccessor(i);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(i)});break;case"buffer":r=this.loadBuffer(i);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(i)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(i)});break;case"skin":r=this.loadSkin(i);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(i)});break;case"camera":r=this.loadCamera(i);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,i)}),!r)throw Error("Unknown type: "+t);break}this.cache.add(s,r)}return r}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,r=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(r.map(function(o,a){return s.getDependency(t,a)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,a){s.load(Ti.resolveURL(i.uri,r.path),o,void 0,function(){a(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let r=i.byteLength||0,o=i.byteOffset||0;return s.slice(o,o+r)})}loadAccessor(t){let i=this,s=this.json,r=this.json.accessors[t];if(r.bufferView===void 0&&r.sparse===void 0){let a=ta[r.type],c=ts[r.componentType],h=r.normalized===!0,u=new c(r.count*a);return Promise.resolve(new Ft(u,a,h))}let o=[];if(r.bufferView!==void 0)o.push(this.getDependency("bufferView",r.bufferView));else o.push(null);if(r.sparse!==void 0)o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView));return Promise.all(o).then(function(a){let c=a[0],h=ta[r.type],u=ts[r.componentType],f=u.BYTES_PER_ELEMENT,d=f*h,m=r.byteOffset||0,p=r.bufferView!==void 0?s.bufferViews[r.bufferView].byteStride:void 0,x=r.normalized===!0,S,y;if(p&&p!==d){let g=Math.floor(m/p),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,M=i.cache.get(_);if(!M)S=new u(c,g*p,r.count*p/f),M=new ws(S,p/f),i.cache.add(_,M);y=new _i(M,h,m%p/f,x)}else{if(c===null)S=new u(r.count*h);else S=new u(c,m,r.count*h);y=new Ft(S,h,x)}if(r.sparse!==void 0){let g=ta.SCALAR,_=ts[r.sparse.indices.componentType],M=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,w=new _(a[1],M,r.sparse.count*g),O=new u(a[2],v,r.sparse.count*h);if(c!==null)y=new Ft(y.array.slice(),y.itemSize,y.normalized);y.normalized=!1;for(let R=0,C=w.length;R<C;R++){let k=w[R];if(y.setX(k,O[R*h]),h>=2)y.setY(k,O[R*h+1]);if(h>=3)y.setZ(k,O[R*h+2]);if(h>=4)y.setW(k,O[R*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=x}return y})}loadTexture(t){let i=this.json,s=this.options,o=i.textures[t].source,a=i.images[o],c=this.textureLoader;if(a.uri){let h=s.manager.getHandler(a.uri);if(h!==null)c=h}return this.loadTextureImage(t,o,c)}loadTextureImage(t,i,s){let r=this,o=this.json,a=o.textures[t],c=o.images[i],h=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(i,s).then(function(f){if(f.flipY=!1,f.name=a.name||c.name||"",f.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)f.name=c.uri;let m=(o.samplers||{})[a.sampler]||{};return f.magFilter=Ac[m.magFilter]||_r,f.minFilter=Ac[m.minFilter]||bo,f.wrapS=Tc[m.wrapS]||ji,f.wrapT=Tc[m.wrapT]||ji,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==vo&&f.minFilter!==_r,r.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,i){let s=this,r=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((d)=>d.clone());let a=r.images[t],c=self.URL||self.webkitURL,h=a.uri||"",u=!1;if(a.bufferView!==void 0)h=s.getDependency("bufferView",a.bufferView).then(function(d){u=!0;let m=new Blob([d],{type:a.mimeType});return h=c.createObjectURL(m),h});else if(a.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(h).then(function(d){return new Promise(function(m,p){let x=m;if(i.isImageBitmapLoader===!0)x=function(S){let y=new Zt(S);y.needsUpdate=!0,m(y)};i.load(Ti.resolveURL(d,o.path),x,void 0,p)})}).then(function(d){if(u===!0)c.revokeObjectURL(h);return kn(d,a),d.userData.mimeType=a.mimeType||u0(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),d});return this.sourceCache[t]=f,f}assignTexture(t,i,s,r){let o=this;return this.getDependency("texture",s.index).then(function(a){if(!a)return null;if(s.texCoord!==void 0&&s.texCoord>0)a=a.clone(),a.channel=s.texCoord;if(o.extensions[at.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=o.associations.get(a);a=o.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),o.associations.set(a,h)}}if(r!==void 0)a.colorSpace=r;return t[i]=a,a})}assignFinalMaterial(t){let{geometry:i,material:s}=t,r=i.attributes.tangent===void 0,o=i.attributes.color!==void 0,a=i.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Si,un.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new wr,un.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(r||o||a){let c="ClonedMaterial:"+s.uuid+":";if(r)c+="derivative-tangents:";if(o)c+="vertex-colors:";if(a)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),o)h.vertexColors=!0;if(a)h.flatShading=!0;if(r){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return ht}loadMaterial(t){let i=this,s=this.json,r=this.extensions,o=s.materials[t],a,c={},h=o.extensions||{},u=[];if(h[at.KHR_MATERIALS_UNLIT]){let d=r[at.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),u.push(d.extendParams(c,o,i))}else{let d=o.pbrMetallicRoughness||{};if(c.color=new Le(1,1,1),c.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],zn),c.opacity=m[3]}if(d.baseColorTexture!==void 0)u.push(i.assignTexture(c,"map",d.baseColorTexture,Cn));if(c.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,c.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0)u.push(i.assignTexture(c,"metalnessMap",d.metallicRoughnessTexture)),u.push(i.assignTexture(c,"roughnessMap",d.metallicRoughnessTexture));a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(o.doubleSided===!0)c.side=gr;let f=o.alphaMode||na.OPAQUE;if(f===na.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,f===na.MASK)c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:0.5;if(o.normalTexture!==void 0&&a!==wn){if(u.push(i.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new Se(1,1),o.normalTexture.scale!==void 0){let d=o.normalTexture.scale;c.normalScale.set(d,d)}}if(o.occlusionTexture!==void 0&&a!==wn){if(u.push(i.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0)c.aoMapIntensity=o.occlusionTexture.strength}if(o.emissiveFactor!==void 0&&a!==wn){let d=o.emissiveFactor;c.emissive=new Le().setRGB(d[0],d[1],d[2],zn)}if(o.emissiveTexture!==void 0&&a!==wn)u.push(i.assignTexture(c,"emissiveMap",o.emissiveTexture,Cn));return Promise.all(u).then(function(){let d=new a(c);if(o.name)d.name=o.name;if(kn(d,o),i.associations.set(d,{materials:t}),o.extensions)wi(r,d,o);return d})}createUniqueName(t){let i=vt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,r=this.primitiveCache;function o(c){return s[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,i).then(function(h){return wc(h,c,i)})}let a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],f=h0(u),d=r[f];if(d)a.push(d.promise);else{let m;if(u.extensions&&u.extensions[at.KHR_DRACO_MESH_COMPRESSION])m=o(u);else m=wc(new Bt,u,i);r[f]={primitive:u,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(t){let i=this,s=this.json,r=this.extensions,o=s.meshes[t],a=o.primitives,c=[];for(let h=0,u=a.length;h<u;h++){let f=a[h].material===void 0?a0(this.cache):this.getDependency("material",a[h].material);c.push(f)}return c.push(i.loadGeometries(a)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),f=h[h.length-1],d=[];for(let p=0,x=f.length;p<x;p++){let S=f[p],y=a[p],g,_=u[p];if(y.mode===yn.TRIANGLES||y.mode===yn.TRIANGLE_STRIP||y.mode===yn.TRIANGLE_FAN||y.mode===void 0){if(g=o.isSkinnedMesh===!0?new No(S,_):new Fe(S,_),g.isSkinnedMesh===!0)g.normalizeSkinWeights();if(y.mode===yn.TRIANGLE_STRIP)g.geometry=ea(g.geometry,xr);else if(y.mode===yn.TRIANGLE_FAN)g.geometry=ea(g.geometry,Ms)}else if(y.mode===yn.LINES)g=new Do(S,_);else if(y.mode===yn.LINE_STRIP)g=new Es(S,_);else if(y.mode===yn.LINE_LOOP)g=new Bo(S,_);else if(y.mode===yn.POINTS)g=new vi(S,_);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);if(Object.keys(g.geometry.morphAttributes).length>0)c0(g,o);if(g.name=i.createUniqueName(o.name||"mesh_"+t),kn(g,o),y.extensions)wi(r,g,y);i.assignFinalMaterial(g),d.push(g)}for(let p=0,x=d.length;p<x;p++)i.associations.set(d[p],{meshes:t,primitives:p});if(d.length===1){if(o.extensions)wi(r,d[0],o);return d[0]}let m=new Dt;if(o.extensions)wi(r,m,o);i.associations.set(m,{meshes:t});for(let p=0,x=d.length;p<x;p++)m.add(d[p]);return m})}loadCamera(t){let i,s=this.json.cameras[t],r=s[s.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new Xt(Il.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2000000);else if(s.type==="orthographic")i=new Ts(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar);if(s.name)i.name=this.createUniqueName(s.name);return kn(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let r=0,o=i.joints.length;r<o;r++)s.push(this._loadNodeShallow(i.joints[r]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(r){let o=r.pop(),a=r,c=[],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];if(d){c.push(d);let m=new Xe;if(o!==null)m.fromArray(o.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[u])}return new Tr(c,h)})}loadAnimation(t){let i=this.json,s=this,r=i.animations[t],o=r.name?r.name:"animation_"+t,a=[],c=[],h=[],u=[],f=[];for(let d=0,m=r.channels.length;d<m;d++){let p=r.channels[d],x=r.samplers[p.sampler],S=p.target,y=S.node,g=r.parameters!==void 0?r.parameters[x.input]:x.input,_=r.parameters!==void 0?r.parameters[x.output]:x.output;if(S.node===void 0)continue;a.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",_)),u.push(x),f.push(S)}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(f)]).then(function(d){let m=d[0],p=d[1],x=d[2],S=d[3],y=d[4],g=[];for(let _=0,M=m.length;_<M;_++){let v=m[_],w=p[_],O=x[_],R=S[_],C=y[_];if(v===void 0)continue;if(v.updateMatrix)v.updateMatrix();let k=s._createAnimationTracks(v,w,O,R,C);if(k)for(let T=0;T<k.length;T++)g.push(k[T])}return new qo(o,void 0,g)})}createNodeMesh(t){let i=this.json,s=this,r=i.nodes[t];if(r.mesh===void 0)return null;return s.getDependency("mesh",r.mesh).then(function(o){let a=s._getNodeRef(s.meshCache,r.mesh,o);if(r.weights!==void 0)a.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=r.weights.length;h<u;h++)c.morphTargetInfluences[h]=r.weights[h]});return a})}loadNode(t){let i=this.json,s=this,r=i.nodes[t],o=s._loadNodeShallow(t),a=[],c=r.children||[];for(let u=0,f=c.length;u<f;u++)a.push(s.getDependency("node",c[u]));let h=r.skin===void 0?Promise.resolve(null):s.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),h]).then(function(u){let f=u[0],d=u[1],m=u[2];if(m!==null)f.traverse(function(p){if(!p.isSkinnedMesh)return;p.bind(m,f0)});for(let p=0,x=d.length;p<x;p++)f.add(d[p]);return f})}_loadNodeShallow(t){let i=this.json,s=this.extensions,r=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=i.nodes[t],a=o.name?r.createUniqueName(o.name):"",c=[],h=r._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(o.camera!==void 0)c.push(r.getDependency("camera",o.camera).then(function(u){return r._getNodeRef(r.cameraCache,o.camera,u)}));return r._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let f;if(o.isBone===!0)f=new Ar;else if(u.length>1)f=new Dt;else if(u.length===1)f=u[0];else f=new Tt;if(f!==u[0])for(let d=0,m=u.length;d<m;d++)f.add(u[d]);if(o.name)f.userData.name=o.name,f.name=a;if(kn(f,o),o.extensions)wi(s,f,o);if(o.matrix!==void 0){let d=new Xe;d.fromArray(o.matrix),f.applyMatrix4(d)}else{if(o.translation!==void 0)f.position.fromArray(o.translation);if(o.rotation!==void 0)f.quaternion.fromArray(o.rotation);if(o.scale!==void 0)f.scale.fromArray(o.scale)}if(!r.associations.has(f))r.associations.set(f,{});return r.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],r=this,o=new Dt;if(s.name)o.name=r.createUniqueName(s.name);if(kn(o,s),s.extensions)wi(i,o,s);let a=s.nodes||[],c=[];for(let h=0,u=a.length;h<u;h++)c.push(r.getDependency("node",a[h]));return Promise.all(c).then(function(h){for(let f=0,d=h.length;f<d;f++)o.add(h[f]);let u=(f)=>{let d=new Map;for(let[m,p]of r.associations)if(m instanceof un||m instanceof Zt)d.set(m,p);return f.traverse((m)=>{let p=r.associations.get(m);if(p!=null)d.set(m,p)}),d};return r.associations=u(o),o})}_createAnimationTracks(t,i,s,r,o){let a=[],c=t.name?t.name:t.uuid,h=[];if(ri[o.path]===ri.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(ri[o.path]){case ri.weights:u=ei;break;case ri.rotation:u=ii;break;case ri.position:case ri.scale:u=ti;break;default:switch(s.itemSize){case 1:u=ei;break;case 2:case 3:default:u=ti;break}break}let f=r.interpolation!==void 0?o0[r.interpolation]:Mo,d=this._getArrayFromAccessor(s);for(let m=0,p=h.length;m<p;m++){let x=new u(h[m]+"."+ri[o.path],i.array,d,f);if(r.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);a.push(x)}return a}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=ra(i.constructor),r=new Float32Array(i.length);for(let o=0,a=i.length;o<a;o++)r[o]=i[o]*s;i=r}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof ii?Kc:aa)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function d0(t,i,s){let r=i.attributes,o=new sn;if(r.POSITION!==void 0){let h=s.json.accessors[r.POSITION],{min:u,max:f}=h;if(u!==void 0&&f!==void 0){if(o.set(new L(u[0],u[1],u[2]),new L(f[0],f[1],f[2])),h.normalized){let d=ra(ts[h.componentType]);o.min.multiplyScalar(d),o.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=i.targets;if(a!==void 0){let h=new L,u=new L;for(let f=0,d=a.length;f<d;f++){let m=a[f];if(m.POSITION!==void 0){let p=s.json.accessors[m.POSITION],{min:x,max:S}=p;if(x!==void 0&&S!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(S[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(S[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(S[2]))),p.normalized){let y=ra(ts[p.componentType]);u.multiplyScalar(y)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(h)}t.boundingBox=o;let c=new _n;o.getCenter(c.center),c.radius=o.min.distanceTo(o.max)/2,t.boundingSphere=c}function wc(t,i,s){let r=i.attributes,o=[];function a(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in r){let h=sa[c]||c.toLowerCase();if(h in t.attributes)continue;o.push(a(r[c],h))}if(i.indices!==void 0&&!t.index){let c=s.getDependency("accessor",i.indices).then(function(h){t.setIndex(h)});o.push(c)}if(ct.workingColorSpace!==zn&&"COLOR_0"in r)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`);return kn(t,i),d0(t,i,s),Promise.all(o).then(function(){return i.targets!==void 0?l0(t,i.targets,s):t})}var Qc="./race-car-py3k79x6.glb";var jc="./cone-nkg3wyn5.glb";var eh="./tyre-ew7dp6ps.glb";var th="./tree-pine-wa3pra95.glb";var nh="./tree-oak-xbv3vqn3.glb";var ih="./tree-default-1vzz41mn.glb";var sh="./bush-afs7wg3t.glb";var rh="./rock-cpebq1wq.glb";var oh="./grandstand-1s27wtcv.glb";var ah="./barrier-red-sagyc5bd.glb";var lh="./barrier-white-z7a6s81z.glb";var ch="./fence-d380zts6.glb";var hh="./pits-garage-t294efb0.glb";var uh="./pits-office-2fta83mb.glb";var fh="./light-post-124gww23.glb";var dh="./overhead-lights-z3xh1zwn.glb";var ph="./flag-checkers-7m5zfpt7.glb";var C0=(t)=>new URL(t,import.meta.url).href,mh={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"};function Ir(t,i,s,r=!1){let o=new Dt,a=new Dt;o.add(a);let c=(q,te=0.45)=>new ht({color:new Le(q),roughness:te,metalness:0.18,transparent:r,opacity:r?0.35:1,depthWrite:!r}),h=c("#17171d",0.72),u=c("#0b0b0d",0.95),f=c(t,0.32),d=c(i,0.4),m=c(s,0.5),p=(q,te,Y,se,V,ue,fe,Ne=a)=>{let He=new Fe(new Ct(q,te,Y),fe);return He.position.set(se,V,ue),He.castShadow=!r,Ne.add(He),He};p(4.7,0.1,1.62,-0.3,0.13,0,h),p(0.7,0.28,1.3,-2.55,0.28,0,h),p(2.6,0.44,0.56,-1.15,0.52,0,f),p(1.8,0.34,0.15,-1.55,0.86,0,d),p(0.55,0.3,0.42,-0.35,0.92,0,h),p(1.6,0.4,0.52,0.5,0.42,-0.56,f),p(1.6,0.4,0.52,0.5,0.42,0.56,f),p(0.5,0.22,0.06,0.95,0.55,-0.84,h),p(0.5,0.22,0.06,0.95,0.55,0.84,h),p(1.15,0.36,0.64,0.42,0.54,0,h);let x=new Fe(new Lr(0.22,18,14),d);x.position.set(0.38,0.82,0),x.castShadow=!r,a.add(x),p(0.3,0.1,0.34,0.52,0.84,0,h);let S=new Fe(new ni(0.52,0.055,10,24,Math.PI*1.25),h);S.position.set(0.42,0.86,0),S.rotation.set(Math.PI/2,0,Math.PI*0.87),S.castShadow=!r,a.add(S);let y=p(0.5,0.07,0.07,0.82,0.78,0,h);y.rotation.z=-0.35;let g=new Fe(new ni(0.17,0.028,8,20),h);g.position.set(0.78,0.72,0),g.rotation.y=Math.PI/2,a.add(g),p(0.06,0.06,0.3,0.78,0.72,0,d),p(0.08,0.09,0.2,0.86,0.78,-0.52,f),p(0.08,0.09,0.2,0.86,0.78,0.52,f);let _=p(1.95,0.2,0.3,1.78,0.36,0,f);_.rotation.z=-0.06,p(1.7,0.05,0.12,1.85,0.47,0,d),p(0.48,0.07,2.02,2.64,0.13,0,m),p(0.16,0.1,2.02,2.46,0.21,0,d),p(0.4,0.24,0.05,2.6,0.24,-1,m),p(0.4,0.24,0.05,2.6,0.24,1,m),p(0.52,0.08,1.06,-2.64,1,0,m);let M=p(0.34,0.06,1.06,-2.78,1.1,0,d);p(0.14,0.55,0.08,-2.52,0.68,0,h),p(0.55,0.42,0.05,-2.72,0.92,-0.54,m),p(0.55,0.42,0.05,-2.72,0.92,0.54,m);let v=new ht({color:"#550000",emissive:new Le("#ff0000"),emissiveIntensity:0});p(0.08,0.22,0.12,-2.92,0.55,0,v);let w=new Rn(0.36,0.36,0.44,22),O=new Rn(0.2,0.2,0.46,14),R=new ni(0.3,0.028,8,22),C=new Rn(0.15,0.15,0.47,14),k=[],T=[],E=[],z=[],X=[[1.72,-0.84,!0],[1.72,0.84,!0],[-1.95,-0.86,!1],[-1.95,0.86,!1]];for(let[q,te,Y]of X){let se=new Dt;se.position.set(q,0.36,te);let V=new Fe(w,u);V.rotation.x=Math.PI/2,V.castShadow=!r,se.add(V),T.push(V);let ue=new Fe(O,c("#3a3a44",0.35));ue.rotation.x=Math.PI/2,se.add(ue);let fe=new ht({color:"#ffd12e",roughness:0.6,transparent:r,opacity:r?0.35:1}),Ne=new Fe(R,fe);Ne.position.z=te>0?0.23:-0.23,se.add(Ne),z.push(fe);let He=new ht({color:"#1a0500",emissive:new Le("#ff4400"),emissiveIntensity:0}),Q=new Fe(C,He);if(Q.rotation.x=Math.PI/2,se.add(Q),E.push(He),a.add(se),Y)k.push(se)}let W={group:o,proc:a,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:r},frontWheels:k,allWheels:T,steering:g,drsFlap:M,brakeGlow:E,rainLight:v,compoundRings:z};if(ns)ca(W);else Or.add(W);return W}var ns=null,Or=new Set,gh=new Map;function la(t){let i=parseInt(t.replace("#",""),16);return[i>>16&255,i>>8&255,i&255]}function z0(t,i,s){let r=`${t}|${i}|${s}`,o=gh.get(r);if(o)return o;let a=null;if(ns?.traverse((y)=>{let g=y;if(g.isMesh&&y.name==="body")a=g.material.map?.image??null}),!a)return null;let c=a,h=document.createElement("canvas");h.width=c.width,h.height=c.height;let u=h.getContext("2d");if(!u)return null;u.drawImage(c,0,0);let f=u.getImageData(0,0,h.width,h.height),d=f.data,m=la(t),p=la(i),x=la(s);for(let y=0;y<d.length;y+=4){let g=d[y],_=d[y+1],M=d[y+2],v=Math.max(g,_,M),w=Math.min(g,_,M),O=(0.299*g+0.587*_+0.114*M)/255;if(g>150&&g>_+60&&_>M&&M<140){let R=0.55+O*0.9;d[y]=Math.min(255,m[0]*R),d[y+1]=Math.min(255,m[1]*R),d[y+2]=Math.min(255,m[2]*R)}else if(g>200&&_>200&&M>200){let R=0.7+O*0.45;d[y]=Math.min(255,p[0]*R),d[y+1]=Math.min(255,p[1]*R),d[y+2]=Math.min(255,p[2]*R)}else if(M>g&&M>_&&v-w>12&&v>70&&v<190){let R=0.45+O*1.15;d[y]=Math.min(255,x[0]*R+18),d[y+1]=Math.min(255,x[1]*R+18),d[y+2]=Math.min(255,x[2]*R+22)}}u.putImageData(f,0,0);let S=new Rs(h);return S.colorSpace=Cn,S.flipY=!1,gh.set(r,S),S}var I0=1.55,_h=1.45,xh=2.05;function ca(t){if(!ns||t.glbWheels.length>0)return;let{body:i,stripe:s,wing:r,ghost:o}=t.colors,a=ns.clone(!0),c=z0(i,s,r);a.traverse((g)=>{let _=g;if(!_.isMesh)return;_.castShadow=!o;let M=_.material.clone();if(g.name==="body"&&c)M.map=c;if(o)M.transparent=!0,M.opacity=0.35,M.depthWrite=!1;_.material=M});let h=[];a.traverse((g)=>{if(g.name.startsWith("wheel-"))h.push(g)});for(let g of h){let _=g.parent;if(!_)continue;let M=new Dt;M.position.copy(g.position),M.scale.set(1,1,_h/xh),_.remove(g),g.position.set(0,0,0),M.add(g),_.add(M),t.glbWheels.push({wrap:M,node:g,front:g.name.includes("front")})}a.scale.set(I0,_h,xh),a.rotation.y=Math.PI/2,t.group.add(a);let u=new Dt,f=(g,_=0.5)=>new ht({color:new Le(g),roughness:_,metalness:0.15,transparent:o,opacity:o?0.35:1,depthWrite:!o}),d=new ni(0.32,0.035,8,22),m=new Rn(0.16,0.16,0.06,14);t.compoundRings=[],t.brakeGlow=[];for(let[g,_]of[[1.31,-1.02],[1.31,1.02],[-1.8,-1.02],[-1.8,1.02]]){let M=new ht({color:"#ffd12e",roughness:0.6,transparent:o,opacity:o?0.35:1}),v=new Fe(d,M);v.position.set(g,0.44,_),u.add(v),t.compoundRings.push(M);let w=new ht({color:"#1a0500",emissive:new Le("#ff4400"),emissiveIntensity:0}),O=new Fe(m,w);O.rotation.x=Math.PI/2,O.position.set(g,0.44,_*0.97),u.add(O),t.brakeGlow.push(w)}let p=new ht({color:"#550000",emissive:new Le("#ff0000"),emissiveIntensity:0}),x=new Fe(new Ct(0.08,0.24,0.14),p);x.position.set(-2.66,0.6,0),u.add(x),t.rainLight=p;let S=new Fe(new Ct(0.36,0.05,1.05),f(s,0.45));S.position.set(-2.52,1.04,0),S.castShadow=!o,u.add(S),t.drsFlap=S;let y=new Fe(new ni(0.36,0.045,8,22,Math.PI*1.25),f("#17171d",0.7));y.position.set(0.32,0.94,0),y.rotation.set(Math.PI/2,0,Math.PI*0.87),u.add(y);for(let g of[-0.58,0.58]){let _=new Fe(new Ct(0.08,0.1,0.22),f(i,0.4));_.position.set(0.72,0.86,g),u.add(_)}t.group.add(u),t.proc.visible=!1}function Is(t,i=1){let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");t(r,256);let o=new Rs(s);return o.wrapS=o.wrapT=ji,o.repeat.set(i,i),o.anisotropy=4,o.colorSpace=Cn,o}function Os(t,i,s,r=0,o=0.08){let a=t.length,c=new Float32Array(a*2*3),h=new Float32Array(a*2*2),u=[],f=0;for(let m=0;m<a;m++){let p=t[m],x=t[(m+1)%a],S=t[(m-1+a)%a],y=x[0]-S[0],g=x[1]-S[1],_=Math.hypot(y,g)||1;y/=_,g/=_;let M=-g,v=y,w=p[0]+M*r,O=p[1]+v*r;c.set([w+M*i,s,O+v*i],m*6),c.set([w-M*i,s,O-v*i],m*6+3),h.set([f*o,1],m*4),h.set([f*o,0],m*4+2),f+=Math.hypot(x[0]-p[0],x[1]-p[1]);let R=(m+1)%a;u.push(m*2,R*2,m*2+1,m*2+1,R*2,R*2+1)}let d=new Bt;return d.setAttribute("position",new Ft(c,3)),d.setAttribute("uv",new Ft(h,2)),d.setIndex(u),d.computeVertexNormals(),d}function yh(t,i="#16161d",s="#f2f0ea"){let r=document.createElement("canvas");r.width=256,r.height=128;let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,256,128),o.strokeStyle=s,o.lineWidth=6,o.strokeRect(4,4,248,120),o.fillStyle=s,o.font="bold 64px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,128,68);let a=new Rs(r);a.colorSpace=Cn;let c=new Mr(new br({map:a,transparent:!0}));return c.scale.set(5.2,2.6,1),c}var O0={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.15,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function Mg(t){let{geom:i,carRef:s,aiRef:r,ghostRef:o,lapClockRef:a}=t,c=l(null),h=l(t);return h.current=t,n(()=>{let u=c.current;if(!u)return;let f=h.current.quality??"auto",d=f==="low"?1:f==="medium"?1.5:2,m=new Oo({antialias:f!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(d,window.devicePixelRatio||1)),m.shadowMap.enabled=f!=="low",m.shadowMap.type=Ml,m.toneMapping=Tl,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let p=new Fo,x=new Xt(62,1.6,0.5,4200),S=new $o(14674175,2764582,1.15);p.add(S);let y=new Cs(16773853,2.2);y.castShadow=f!=="low",y.shadow.mapSize.set(1024,1024),y.shadow.camera.left=-75,y.shadow.camera.right=75,y.shadow.camera.top=75,y.shadow.camera.bottom=-75,y.shadow.camera.far=420,p.add(y),p.add(y.target);let g=new Ls(13624575,0,260,1.4);p.add(g);let _=1234567,M=()=>(_=(_*1103515245+12345)%2147483648,_/2147483648),v=i.pts,w=v.length,O=(I)=>{let G=v[(I%w+w)%w],J=v[((I+4)%w+w)%w];return Math.atan2(J[1]-G[1],J[0]-G[0])},R=(I,G)=>{let J=(I%w+w)%w,xe=v[J],nt=O(J);return[xe[0]-Math.sin(nt)*G,xe[1]+Math.cos(nt)*G]},C=Is((I,G)=>{I.fillStyle="#36552e",I.fillRect(0,0,G,G);for(let J=0;J<4;J++)I.fillStyle=J%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",I.fillRect(J*G/4,0,G/4,G);for(let J=0;J<5200;J++)I.fillStyle=["#3d6034","#2f4c29","#456b3a","#33552d"][J%4],I.fillRect(M()*G,M()*G,2,3)},150),k=Is((I,G)=>{I.fillStyle="#33333b",I.fillRect(0,0,G,G);for(let J=0;J<5200;J++){let xe=42+Math.floor(M()*30);I.fillStyle=`rgb(${xe},${xe},${xe+5})`,I.fillRect(M()*G,M()*G,2,2)}I.fillStyle="rgba(0,0,0,0.18)",I.fillRect(0,G*0.28,G,G*0.1),I.fillRect(0,G*0.62,G,G*0.1)}),T=Is((I,G)=>{for(let J=0;J<4;J++)I.fillStyle=J%2?"#e8e4da":"#c8102e",I.fillRect(J*G/4,0,G/4,G)}),E=Is((I,G)=>{I.fillStyle="#8a7a5c",I.fillRect(0,0,G,G);for(let J=0;J<2200;J++)I.fillStyle=["#97855f","#7c6c4e","#a3916b"][J%3],I.fillRect(M()*G,M()*G,3,3)}),z=v.map((I)=>I[0]),X=v.map((I)=>I[1]),W=(Math.min(...z)+Math.max(...z))/2,q=(Math.min(...X)+Math.max(...X))/2,te=Math.max(Math.max(...z)-Math.min(...z),Math.max(...X)-Math.min(...X)),Y=new Fe(new yi(te*2.6,te*2.6),new ht({map:C,roughness:1}));Y.rotation.x=-Math.PI/2,Y.position.set(W,-0.08,q),Y.receiveShadow=!0,p.add(Y);let se=new Fe(Os(v,12.5,-0.02,0,0.11),new ht({map:E,roughness:1}));se.receiveShadow=!0,p.add(se);let V=new Fe(Os(v,8.7,0,0,0.22),new ht({map:T,roughness:0.9}));V.receiveShadow=!0,p.add(V);let ue=new Fe(Os(v,7.5,0.03,0,0.09),new ht({map:k,roughness:0.96}));ue.receiveShadow=!0,p.add(ue);for(let I of[-7.15,7.15]){let G=new Fe(Os(v,0.18,0.055,I,0.05),new ht({color:"#e8e4da",roughness:0.8}));p.add(G)}let fe=[];for(let I=-70;I<=70;I+=2)fe.push(R(I,-13.5));let Ne=[...fe,...[...fe].reverse()],He=new Fe(Os(Ne,3.4,0.02,0,0.06),new ht({map:k,roughness:0.95,color:"#b9b9c2"}));He.receiveShadow=!0,p.add(He);let Q=v[0],le=O(0),Ae=new Dt,ze=[],me=new ht({color:"#23232c",roughness:0.7}),Be=new ht({color:"#10141c",emissive:new Le("#ffd98a"),emissiveIntensity:0.25}),mt=new Fe(new Ct(150,13,16),me);mt.position.set(0,6.5,-26),mt.castShadow=!0,Ae.add(mt),ze.push(mt);for(let I=0;I<18;I++){let G=new Fe(new Ct(5.4,3.2,0.3),Be);G.position.set(-68+I*8,8.6,-17.8),Ae.add(G),ze.push(G);let J=new Fe(new Ct(5.8,4.6,0.3),new ht({color:["#c8102e","#3671c6","#f47600","#27a79c"][I%4],roughness:0.6}));J.position.set(-68+I*8,2.3,-17.8),Ae.add(J),ze.push(J)}let it=new Fe(new Ct(160,1,0.5),new ht({color:"#d8d5cc",roughness:0.85}));it.position.set(0,0.5,-9.6),Ae.add(it);let lt=yh("PIT","#16161d","#ffd12e");lt.position.set(-55,5,-12),Ae.add(lt),Ae.position.set(Q[0],0,Q[1]),Ae.rotation.y=-le,p.add(Ae);let wt=new Dt,D=[],Ut=new ht({color:"#3a3a44",roughness:0.6});for(let I of[-9.5,9.5]){let G=new Fe(new Ct(0.5,7.5,0.5),Ut);G.position.set(0,3.75,I),G.castShadow=!0,wt.add(G),D.push(G)}let _t=new Fe(new Ct(0.7,1.2,19.5),new ht({color:"#e10600",roughness:0.5}));_t.position.set(0,7.2,0),wt.add(_t),D.push(_t);for(let I=0;I<10;I++)for(let G=0;G<2;G++){let J=new Fe(new Ct(0.75,0.06,1.5),new ht({color:(I+G)%2?"#101014":"#f2f0ea",roughness:0.8}));J.position.set(-0.38+G*0.76,0.06,-6.75+I*1.5),wt.add(J)}wt.position.set(Q[0],0,Q[1]),wt.rotation.y=-le,p.add(wt);let yt=new ht({color:"#f2f0ea",roughness:0.8});for(let I=0;I<20;I++){let G=Math.floor(I/2),J=I%2===0?-3.2:3.2,xe=18+G*16,nt=Math.round((1-xe/i.total)*w)%w,[re,rt]=R(nt,J),ot=new Fe(new Ct(6.2,0.05,2.6),yt);ot.position.set(re,0.06,rt),ot.rotation.y=-O(nt),p.add(ot);let Je=new Fe(new Ct(5.6,0.055,2),new ht({color:"#2b2b31",roughness:0.95}));Je.position.set(re,0.065,rt),Je.rotation.y=-O(nt),p.add(Je)}let Te=Is((I,G)=>{I.fillStyle="#2a2a33",I.fillRect(0,0,G,G);for(let J=0;J<1800;J++)I.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][J%5],I.fillRect(M()*G,M()*G,3,4)},3),Et=(I,G,J=70)=>{let xe=new Dt;for(let ot=0;ot<5;ot++){let Je=new Fe(new Ct(J,1.6,3.2),new ht({map:Te,roughness:0.95}));Je.position.set(0,1+ot*1.55,ot*3.1),Je.castShadow=!0,xe.add(Je)}let nt=new Fe(new Ct(J+4,0.35,19),new ht({color:"#16161d",roughness:0.6}));nt.position.set(0,11.5,7),nt.rotation.x=0.1,xe.add(nt);for(let ot of[-J/2+2,0,J/2-2]){let Je=new Fe(new Ct(0.4,11.5,0.4),Ut);Je.position.set(ot,5.7,14.5),xe.add(Je)}let[re,rt]=R(I,G);xe.position.set(re,0,rt),xe.rotation.y=-O(I)+(G>0?Math.PI:0),Ie.add(xe)},Ie=new Dt;p.add(Ie),Et(0,30,90),Et(Math.floor(w*0.3),28),Et(Math.floor(w*0.55),-28),Et(Math.floor(w*0.8),28);let Ze=f==="low"?120:320,P=new In(new Rn(0.22,0.32,2.6,6),new ht({color:"#4a3626",roughness:1}),Ze),b=new In(new Pr(2.3,7.5,8),new ht({color:"#2e4a2c",roughness:1}),Ze),B=new Tt;for(let I=0;I<Ze;I++){let G=Math.floor(M()*w),J=(M()>0.5?1:-1)*(24+M()*110),[xe,nt]=R(G,J),re=0.8+M()*1.2;B.position.set(xe,1.3*re,nt),B.scale.set(re,re,re),B.rotation.y=M()*Math.PI,B.updateMatrix(),P.setMatrixAt(I,B.matrix),B.position.y=6*re,B.updateMatrix(),b.setMatrixAt(I,B.matrix)}b.castShadow=f==="high";let ne=new Dt;ne.add(P),ne.add(b),p.add(ne);let ie=new ht({color:"#2a2a33",emissive:new Le("#dfeaff"),emissiveIntensity:0}),K=28,Oe=new In(new Rn(0.16,0.22,17,6),Ut,K),de=new In(new Ct(2.6,1.1,0.35),ie,K);for(let I=0;I<K;I++){let G=Math.floor(I/K*w),[J,xe]=R(G,I%2?17:-17);B.position.set(J,8.5,xe),B.scale.set(1,1,1),B.rotation.set(0,-O(G),0),B.updateMatrix(),Oe.setMatrixAt(I,B.matrix),B.position.y=16.4,B.updateMatrix(),de.setMatrixAt(I,B.matrix)}p.add(Oe),p.add(de);let ve=(I,G,J,xe="#16161d",nt="#f2f0ea")=>{let re=Math.floor(I*w)%w,[rt,ot]=R(re,G),Je=new Fe(new Ct(0.18,3.4,0.18),Ut);Je.position.set(rt,1.7,ot),p.add(Je);let st=yh(J,xe,nt);st.position.set(rt,4.6,ot),p.add(st)};ve(0.3333333333333333,12,"S2"),ve(0.6666666666666666,12,"S3"),ve(0.995,12,"S1");let Ve=[];for(let I=0;I<w;I+=6){let G=O(I-10),xe=O(I+10)-G;while(xe>Math.PI)xe-=2*Math.PI;while(xe<-Math.PI)xe+=2*Math.PI;Ve.push({i:I,turn:Math.abs(xe),sign:Math.sign(xe)||1})}Ve.sort((I,G)=>G.turn-I.turn);let ae=[],be=[];for(let I of Ve){if(ae.length>=6)break;if(ae.some((G)=>Math.abs(G-I.i)<w*0.08))continue;if(ae.push(I.i),be.push({i:I.i,sign:I.sign}),ae.length>5)continue;for(let[G,J]of[[150,"150"],[100,"100"],[50,"50"]]){let xe=Math.round(G/i.total*w);ve(((I.i-xe)%w+w)%w/w,11,J,"#f2f0ea","#16161d")}}if(i.drsZone){let I=-9999;i.drsZone.forEach((G,J)=>{let xe=i.drsZone?.[(J-1+w)%w];if(G&&!xe&&J-I>w*0.1)I=J,ve(J/w,11.5,"DRS","#0d3d24","#2fbf71")})}let Qe=f==="low"?350:1100,Ue=new Float32Array(Qe*3);for(let I=0;I<Qe;I++)Ue[I*3]=(M()-0.5)*100,Ue[I*3+1]=M()*36,Ue[I*3+2]=(M()-0.5)*100;let Me=new Bt;Me.setAttribute("position",new Ft(Ue,3));let ke=new vi(Me,new Si({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));ke.visible=!1,p.add(ke);let qe=260,dt=new Float32Array(qe*3),F=new Float32Array(qe*3),oe=new Float32Array(qe);dt.fill(-999);let j=new Bt;j.setAttribute("position",new Ft(dt,3));let ee=new Si({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),ye=new vi(j,ee);p.add(ye);let ge=0,Ke=(I,G,J,xe,nt,re)=>{let rt=ge;ge=(ge+1)%qe,dt.set([I,G,J],rt*3),F.set([xe,nt,re],rt*3),oe[rt]=0.9},Rt=240,zt=new In(new yi(2.4,0.42),new wn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),Rt);zt.rotation.x=0;let pt=0,rn=0;for(let I=0;I<Rt;I++)B.position.set(0,-10,0),B.scale.set(1,1,1),B.rotation.set(-Math.PI/2,0,0),B.updateMatrix(),zt.setMatrixAt(I,B.matrix);p.add(zt);let bt=Ir(h.current.design.body,h.current.design.stripe,h.current.design.wing);p.add(bt.group);let Kt=null,Jt=new Dt,Ei=[];for(let I=0;I<8;I++){let G=new Fe(new Rr(0.26,0.85,3,8),new ht({color:I%2?"#23232c":"#c8102e",roughness:0.8}));G.position.set(-3+I*0.9,0.85,I%2?2.2:-2.2),G.castShadow=!0,Jt.add(G),Ei.push(G);let J=new Fe(new Rn(0.36,0.36,0.5,14),new ht({color:"#0b0b0d",roughness:0.95}));J.position.set(-3+I*0.9,0.25,I%2?3.1:-3.1),Jt.add(J)}Jt.visible=!1,p.add(Jt);let Ri=new Xt(48,3.2,0.5,900),on=Ir("#f2f0ea","#9b978c","#55555f",!0);on.group.visible=!1,p.add(on.group);let On=new Map,oi=!1,ai=[],Fs={leafsDark:{color:"#2c5a30"},leafsGreen:{color:"#3d7a38"},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},is=(I)=>{let G=I.clone(),J=Fs[G.name];if(J?.color)G.color.set(J.color);if(J&&J.map===null)G.map=null;if(J?.emissive)G.emissive.set(J.emissive),G.emissiveIntensity=0,ai.push(G);if(G.name==="net")G.alphaTest=0.3,G.side=gr,G.depthWrite=!0;return G.roughness=Math.max(G.roughness,0.75),G},an=(I,G,J=!1)=>{if(G.length===0)return;I.updateMatrixWorld(!0);let xe=new sn().setFromObject(I),nt=xe.getCenter(new L),re=xe.getSize(new L);I.traverse((rt)=>{let ot=rt;if(!ot.isMesh)return;let Je=ot.geometry.clone();Je.applyMatrix4(ot.matrixWorld),Je.translate(-nt.x,-xe.min.y,-nt.z);let st=new In(Je,is(ot.material),G.length),Lt=new Xe,It=new gn,Ce=new mn;if(G.forEach(($e,he)=>{if(Ce.set(0,$e.rotY,$e.flat?Math.PI/2:0),It.setFromEuler(Ce),Lt.compose(new L($e.x,$e.y,$e.z),It,new L($e.scale[0]/re.x,$e.scale[1]/re.y,$e.scale[2]/re.z)),st.setMatrixAt(he,Lt),$e.tint)st.setColorAt(he,new Le($e.tint))}),st.castShadow=J,st.receiveShadow=!0,st.instanceMatrix.needsUpdate=!0,st.instanceColor)st.instanceColor.needsUpdate=!0;p.add(st)})},Xn=(I,G,J,xe,nt,re,rt)=>{let ot=new sn().setFromObject(I),Je=ot.getCenter(new L),st=ot.getSize(new L),Lt=I.clone(!0);Lt.traverse((Ce)=>{let $e=Ce;if(!$e.isMesh)return;$e.castShadow=!0,$e.receiveShadow=!0,$e.material=is($e.material)});let It=new Dt;return Lt.position.set(-Je.x,-ot.min.y,-Je.z),It.add(Lt),It.scale.set(rt[0]/st.x,rt[1]/st.y,rt[2]/st.z),It.position.set(J,xe,nt),It.rotation.y=re,G.add(It),It},li=25,A=new Map;for(let I of v){let G=`${Math.floor(I[0]/li)},${Math.floor(I[1]/li)}`,J=A.get(G)??[];J.push(I),A.set(G,J)}let N=(I,G,J)=>{let xe=J,nt=Math.ceil(J/li),re=Math.floor(I/li),rt=Math.floor(G/li);for(let ot=re-nt;ot<=re+nt;ot++)for(let Je=rt-nt;Je<=rt+nt;Je++)for(let st of A.get(`${ot},${Je}`)??[]){let Lt=Math.hypot(st[0]-I,st[1]-G);if(Lt<xe)xe=Lt}return xe},H=[[0,30],[Math.floor(w*0.3),28],[Math.floor(w*0.55),-28],[Math.floor(w*0.8),28]].map(([I,G])=>R(I,G)),Z=(I,G)=>H.every(([J,xe])=>Math.hypot(J-I,xe-G)>42)&&Math.hypot(Q[0]-I,Q[1]-G)>60,U=f==="low",ce=new oa,_e=async(I)=>(await ce.loadAsync(C0(I))).scene;(async()=>{try{if(!ns){if(ns=await _e(Qc),oi)return;for(let he of[...Or])ca(he);Or.clear()}else for(let he of[bt,on,...On.values(),...Kt?[Kt]:[]])ca(he)}catch{}let I=[[th,(he)=>an(he,G.pine,f==="high")],[nh,(he)=>an(he,G.oak,f==="high")],[ih,(he)=>an(he,G.def,f==="high")],[sh,(he)=>an(he,nt)],[rh,(he)=>an(he,re)],[ch,(he)=>an(he,rt)],[ah,(he)=>an(he,st.red)],[lh,(he)=>an(he,st.white)],[jc,(he)=>an(he,Lt)],[eh,(he)=>an(he,It)],[fh,(he)=>{an(he,Ce),Oe.visible=!1}],[oh,(he)=>{let De=[92,72,72,72];H.forEach(([We,Pt],je)=>{let Gt=[0,Math.floor(w*0.3),Math.floor(w*0.55),Math.floor(w*0.8)][je],Ot=[30,28,-28,28][je];Xn(he,p,We,0,Pt,-O(Gt)+(Ot>0?Math.PI:0),[De[je],11.5,17])}),Ie.visible=!1}],[hh,(he)=>{for(let De=0;De<7;De++)Xn(he,Ae,-63+De*18,0,-25,0,[18,9.5,15]);for(let De of ze)De.visible=!1}],[uh,(he)=>Xn(he,Ae,80,0,-25,0,[16,10,15])],[dh,(he)=>{Xn(he,wt,0,0,0,Math.PI/2,[21.5,7.8,2.2]);for(let De of D)De.visible=!1}],[ph,(he)=>{Xn(he,wt,0,0,-11.5,0.3,[1.6,8.5,0.4]),Xn(he,wt,0,0,11.5,-0.3,[1.6,8.5,0.4])}]],G={pine:[],oak:[],def:[]},J=U?110:240,xe=0;for(let he=0;he<2600&&xe<J;he++){let De=Math.floor(M()*w),We=M()>0.5?1:-1,[Pt,je]=R(De,We*(27+M()*68)),Gt=2+Math.floor(M()*4);for(let Ot=0;Ot<Gt&&xe<J;Ot++){let $t=Pt+(M()-0.5)*26,ln=je+(M()-0.5)*26;if(N($t,ln,20)<17.5||!Z($t,ln))continue;let Pi=M(),en=Pi<0.5?"pine":Pi<0.8?"oak":"def",gt=en==="pine"?9+M()*6:en==="oak"?7+M()*4.5:8+M()*5,Sn=en==="pine"?gt*0.36:gt*0.52;G[en].push({x:$t,y:0,z:ln,rotY:M()*Math.PI*2,scale:[Sn,gt,Sn],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(M()*4)]}),xe++}}let nt=[];for(let he=0;he<700&&nt.length<(U?40:90);he++){let De=Math.floor(M()*w),[We,Pt]=R(De,(M()>0.5?1:-1)*(15.5+M()*26));if(N(We,Pt,18)<14.5||!Z(We,Pt))continue;let je=1.1+M()*1.1;nt.push({x:We,y:0,z:Pt,rotY:M()*Math.PI*2,scale:[je*1.7,je,je*1.7]})}let re=[];for(let he=0;he<400&&re.length<34;he++){let De=Math.floor(M()*w),[We,Pt]=R(De,(M()>0.5?1:-1)*(17+M()*44));if(N(We,Pt,18)<15||!Z(We,Pt))continue;let je=0.8+M()*1.1;re.push({x:We,y:0,z:Pt,rotY:M()*Math.PI*2,scale:[je*2.6,je,je*3.2]})}let rt=[],ot=U?14:9,Je=Math.max(2,Math.round(ot/i.total*w));for(let he=0;he<w;he+=Je)for(let De of[-15.5,15.5]){if(De<0&&(he<w*0.045||he>w*0.955))continue;let[We,Pt]=R(he,De);if(N(We,Pt,16)<13.8)continue;rt.push({x:We,y:0,z:Pt,rotY:-O(he),scale:[ot+0.4,2.6,0.25]})}let st={red:[],white:[]},Lt=[],It=[];for(let he of be){let De=-he.sign,We=Math.max(1,Math.round(4.2/i.total*w)),Pt=0;for(let je=-9;je<=9;je++){let Gt=he.i+je*We,[Ot,$t]=R(Gt,De*12.9);if(N(Ot,$t,14)>=11.8)st[Pt++%2?"white":"red"].push({x:Ot,y:0,z:$t,rotY:-O(Gt),scale:[4.3,0.55,0.45]})}for(let je=-1;je<=1;je++){let Gt=he.i+je*Math.max(1,Math.round(7/i.total*w)),[Ot,$t]=R(Gt,-De*9.4);if(N(Ot,$t,12)>=8.6)Lt.push({x:Ot,y:0,z:$t,rotY:M()*Math.PI,scale:[0.5,0.58,0.5]})}for(let je=0;je<5;je++){let Gt=he.i+(je-2)*Math.max(1,Math.round(3.2/i.total*w)),[Ot,$t]=R(Gt,De*14.1);if(N(Ot,$t,15)<12.6)continue;for(let ln=0;ln<3;ln++)It.push({x:Ot,y:0.21+ln*0.42,z:$t,rotY:M()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(je+ln)%3]})}}let Ce=[];for(let he=0;he<K;he++){let De=Math.floor(he/K*w),We=he%2?17:-17,[Pt,je]=R(De,We);Ce.push({x:Pt,y:0,z:je,rotY:-O(De)+(We>0?Math.PI:0),scale:[2.4,16.5,1.3]})}let $e=await Promise.allSettled(I.map(async([he,De])=>{let We=await _e(he);if(!oi)De(We)}));if(!oi&&$e.some((he)=>he.status==="fulfilled")){if(G.pine.length+G.oak.length+G.def.length>0)ne.visible=!1;Ee=""}})();let Re=(I,G)=>{let J=O0[I];p.background=new Le(G&&I==="day"?"#5d6b78":J.bg),p.fog=new vr(p.background,J.fog[0],J.fog[1]),S.intensity=J.hemi*(G?0.8:1),y.intensity=J.sun*(G?0.45:1),y.color.set(J.sunColor),m.toneMappingExposure=J.exposure,ie.emissiveIntensity=I==="night"?2.4:I==="sunset"?1.1:0;for(let xe of ai)xe.emissiveIntensity=I==="night"?1.6:I==="sunset"?0.8:0.05;Be.emissiveIntensity=I==="day"?0.15:0.9,g.intensity=I==="night"?900:I==="sunset"?350:0},Ee="",Ge=()=>{let I=u.clientWidth||640,G=u.clientHeight||400;m.setSize(I,G,!1),x.aspect=I/G,x.updateProjectionMatrix()};Ge();let Ye=new ResizeObserver(Ge);Ye.observe(u);let we=new L(W,60,q+80),ut=new L(W,1,q),St=0,At=performance.now(),qt=0,ft=0,Pe=0,fn=(I)=>{St=requestAnimationFrame(fn);let G=Math.min(0.05,Math.max(0,(I-At)/1000));At=I;let J=h.current,xe=J.timeOfDay??"day",nt=`${xe}-${J.rain}`;if(nt!==Ee)Ee=nt,Re(xe,J.rain);if((J.quality??"auto")==="auto"&&G>0){if(qt+=G,ft+=1,Pe+=G,Pe>2.5&&ft>20){let Ce=ft/qt;if(Ce<34&&d>1){if(d=Math.max(1,d-0.5),m.setPixelRatio(Math.min(d,window.devicePixelRatio||1)),Ge(),d<=1.25)m.shadowMap.enabled=!1,y.castShadow=!1}else if(Ce>57&&d<2)d=Math.min(2,d+0.5),m.setPixelRatio(Math.min(d,window.devicePixelRatio||1)),Ge();qt=0,ft=0,Pe=0}}let re=s.current;if(re){let Ce=Math.hypot(re.vx,re.vy);bt.group.position.set(re.x,0.05,re.y),bt.group.rotation.y=-re.heading,bt.group.rotation.z=-(re.steer??0)*Math.min(0.05,Ce*0.0006);for(let gt of bt.frontWheels)gt.rotation.y=-(re.steer??0)*0.42;for(let gt of bt.allWheels)gt.rotation.y+=Ce*G/0.36;bt.glbSpin+=Ce*G/0.44;for(let gt of bt.glbWheels){if(gt.front)gt.wrap.rotation.y=-(re.steer??0)*0.42;gt.node.rotation.x=bt.glbSpin}bt.steering.rotation.x=-(re.steer??0)*1.9,bt.drsFlap.rotation.z=re.drsOpen?0.55:0.08;let $e=J.brakingRef?.current??!1;for(let gt of bt.brakeGlow)gt.emissiveIntensity+=(($e&&Ce>12?2.6:0)-gt.emissiveIntensity)*Math.min(1,G*9);bt.rainLight.emissiveIntensity=J.rain?Math.sin(I/130)>0?3:0.2:0;let he=mh[re.compound??"medium"]??"#ffd12e";for(let gt of bt.compoundRings)gt.color.set(he);let De=Math.cos(re.heading),We=Math.sin(re.heading);if((J.throttleRef?.current??!1)&&Ce<14||re.offTrack){ee.color.set(re.offTrack?"#a3916b":"#d8d5cc");for(let gt=0;gt<2;gt++)Ke(re.x-De*2+(M()-0.5),0.4,re.y-We*2+(M()-0.5),-De*3+(M()-0.5)*2,1.6+M(),-We*3+(M()-0.5)*2)}else if(J.rain&&Ce>18){ee.color.set("#bcd2e8");for(let gt=0;gt<3;gt++)Ke(re.x-De*2.4+(M()-0.5)*1.4,0.5,re.y-We*2.4+(M()-0.5)*1.4,-De*Ce*0.22,2.4+M()*2,-We*Ce*0.22)}if(rn-=G,rn<=0&&Ce>16&&(Math.abs(re.steer??0)>0.62||$e)){rn=0.05;for(let gt of[-0.85,0.85]){let Sn=pt;pt=(pt+1)%Rt,B.position.set(re.x-De*1.95-We*gt,0.075,re.y-We*1.95+De*gt),B.scale.set(1,1,1),B.rotation.set(-Math.PI/2,0,re.heading),B.updateMatrix(),zt.setMatrixAt(Sn,B.matrix)}zt.instanceMatrix.needsUpdate=!0}let je=7.6+Ce*0.042,Gt=2.45+Ce*0.011,Ot=new L(re.x-De*je,Gt,re.y-We*je);if(we.distanceTo(Ot)>70)we.copy(Ot);we.lerp(Ot,1-Math.exp(-G*5.2)),x.position.copy(we);let $t=5+Ce*0.13;ut.lerp(new L(re.x+De*$t,0.95,re.y+We*$t),1-Math.exp(-G*6)),x.lookAt(ut);let ln=60+Math.min(11,Ce*0.12);if(Math.abs(x.fov-ln)>0.05)x.fov+=(ln-x.fov)*Math.min(1,G*3),x.updateProjectionMatrix();if(J.cameraMode==="cockpit"){if(x.position.set(re.x+De*0.1,1.14,re.y+We*0.1),x.lookAt(re.x+De*42,0.66,re.y+We*42),Math.abs(x.fov-66)>0.05)x.fov=66,x.updateProjectionMatrix()}let Pi=J.pitTimerRef?.current??0;if(Jt.visible=Pi>0,Jt.visible)Jt.position.set(re.x,0,re.y),Jt.rotation.y=-re.heading,Ei.forEach((gt,Sn)=>{gt.position.y=0.85+Math.abs(Math.sin(I/130+Sn*1.3))*0.16});let en=J.remoteRef?.current;if(en&&Date.now()-en.ts<4000){if(!Kt)Kt=Ir(en.color,"#f2f0ea","#16161d"),p.add(Kt.group);Kt.group.visible=!0,Kt.group.position.set(en.x,0.05,en.y),Kt.group.rotation.y=-en.h,Kt.glbSpin+=G*16;for(let gt of Kt.glbWheels)gt.node.rotation.x=Kt.glbSpin}else if(Kt)Kt.group.visible=!1;if(y.position.set(re.x+(xe==="sunset"?-140:90),xe==="sunset"?42:130,re.y+50),y.target.position.set(re.x,0,re.y),g.position.set(re.x,26,re.y),ke.visible=J.rain,J.rain){ke.position.set(re.x,0,re.y);let gt=Me.attributes.position;for(let Sn=0;Sn<Qe;Sn++){let Fr=gt.getY(Sn)-G*48;if(Fr<0)Fr=36;gt.setY(Sn,Fr)}gt.needsUpdate=!0}}let rt=!1;for(let Ce=0;Ce<qe;Ce++){if((oe[Ce]??0)<=0)continue;if(oe[Ce]=(oe[Ce]??0)-G,rt=!0,(oe[Ce]??0)<=0){dt.set([-999,-999,-999],Ce*3);continue}dt[Ce*3]=(dt[Ce*3]??0)+(F[Ce*3]??0)*G,dt[Ce*3+1]=(dt[Ce*3+1]??0)+(F[Ce*3+1]??0)*G,dt[Ce*3+2]=(dt[Ce*3+2]??0)+(F[Ce*3+2]??0)*G}if(rt)j.attributes.position.needsUpdate=!0;let ot=J.showAi?r.current:[],Je=new Set;for(let Ce of ot){Je.add(Ce.code);let $e=On.get(Ce.code);if(!$e)$e=Ir(Ce.color,"#f2f0ea","#16161d"),On.set(Ce.code,$e),p.add($e.group);let he=(Ce.arc%1+1)%1*w,De=Math.floor(he)%w,We=(De+1)%w,Pt=he-Math.floor(he),je=v[De],Gt=v[We],Ot=Math.atan2(Gt[1]-je[1],Gt[0]-je[0]),$t=-Math.sin(Ot),ln=Math.cos(Ot);$e.group.visible=!0,$e.group.position.set(je[0]+(Gt[0]-je[0])*Pt+$t*Ce.lane,0.05,je[1]+(Gt[1]-je[1])*Pt+ln*Ce.lane),$e.group.rotation.y=-Ot,$e.glbSpin+=G*16;for(let en of $e.glbWheels)en.node.rotation.x=$e.glbSpin;let Pi=mh[Ce.compound??"medium"]??"#ffd12e";for(let en of $e.compoundRings)en.color.set(Pi);$e.rainLight.emissiveIntensity=J.rain?Math.sin(I/130+De)>0?3:0.2:0}for(let[Ce,$e]of On)if(!Je.has(Ce))$e.group.visible=!1;let st=o.current,Lt=a.current;if(J.showGhost&&st&&Lt!==null&&st.samples.length>1){let Ce=Lt%st.best,$e=0,he=st.samples.length-1;while($e<he){let We=Math.floor(($e+he)/2);if((st.samples[We]?.t??0)<Ce)$e=We+1;else he=We}let De=st.samples[$e];if(De){on.group.visible=!0,on.group.position.set(De.x,0.05,De.y),on.group.rotation.y=-De.h,on.glbSpin+=G*16;for(let We of on.glbWheels)We.node.rotation.x=on.glbSpin}}else on.group.visible=!1;m.render(p,x);let It=s.current;if(It&&J.showMirror&&u.clientWidth>420){let Ce=Math.cos(It.heading),$e=Math.sin(It.heading);Ri.position.set(It.x+Ce*0.4,1.45,It.y+$e*0.4),Ri.lookAt(It.x-Ce*60,0.9,It.y-$e*60);let{clientWidth:he,clientHeight:De}=u,We=Math.min(170,Math.floor(he*0.2)),Pt=Math.floor(We/3.2),je=Math.floor((he-We)/2),Gt=De-Pt-8,Ot=bt.group.visible;bt.group.visible=!1,m.setScissorTest(!0),m.setScissor(je,Gt,We,Pt),m.setViewport(je,Gt,We,Pt),m.render(p,Ri),m.setScissorTest(!1),m.setViewport(0,0,he,De),bt.group.visible=Ot}};return St=requestAnimationFrame(fn),()=>{oi=!0,Or.clear(),cancelAnimationFrame(St),Ye.disconnect(),m.dispose(),p.traverse((I)=>{if(I instanceof Fe||I instanceof vi||I instanceof Mr){let G=I;G.geometry?.dispose();let J=G.material;if(Array.isArray(J))J.forEach((xe)=>xe.dispose());else J?.dispose()}}),u.removeChild(m.domElement)}},[i]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{Mg as Drive3D};
