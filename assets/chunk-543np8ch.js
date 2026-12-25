import{l,r,e}from"./main-p96mygmq.js";var Gc=2;var kc=0,lo=1,Bi=2;var Wc=4;var Es=1000,Vc=1001,Xc=1002,Sa=1003,qc=1004;var Yc=1005;var co=1006,Kc=1007;var Ea=1008;var Jc=2300,Ta=2301;var Zc=0,ho=1,sr=2;var Gn="srgb",qn="srgb-linear";class Hi{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let i=this._listeners;if(i[t]===void 0)i[t]=[];if(i[t].indexOf(n)===-1)i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(n);if(o!==-1)s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}var on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,Ys=Math.PI/180,Ms=180/Math.PI;function Pn(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(on[t&255]+on[t>>8&255]+on[t>>16&255]+on[t>>24&255]+"-"+on[n&255]+on[n>>8&255]+"-"+on[n>>16&15|64]+on[n>>24&255]+"-"+on[i&63|128]+on[i>>8&255]+"-"+on[i>>16&255]+on[i>>24&255]+on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]).toLowerCase()}function Jt(t,n,i){return Math.max(n,Math.min(i,t))}function Aa(t,n){return(t%n+n)%n}function Bu(t,n,i,s,o){return s+(t-n)*(o-s)/(i-n)}function Hu(t,n,i){if(t!==n)return(i-t)/(n-t);else return 0}function Ks(t,n,i){return(1-i)*t+i*n}function zu(t,n,i,s){return Ks(t,n,1-Math.exp(-i*s))}function Gu(t,n=1){return n-Math.abs(Aa(t,n*2)-n)}function ku(t,n,i){if(t<=n)return 0;if(t>=i)return 1;return t=(t-n)/(i-n),t*t*(3-2*t)}function Wu(t,n,i){if(t<=n)return 0;if(t>=i)return 1;return t=(t-n)/(i-n),t*t*t*(t*(t*6-15)+10)}function Vu(t,n){return t+Math.floor(Math.random()*(n-t+1))}function Xu(t,n){return t+Math.random()*(n-t)}function qu(t){return t*(0.5-Math.random())}function Yu(t){if(t!==void 0)Al=t;let n=Al+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Ku(t){return t*Ys}function Ju(t){return t*Ms}function Zu(t){return(t&t-1)===0&&t!==0}function $u(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ju(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Qu(t,n,i,s,o){let{cos:a,sin:c}=Math,h=a(i/2),u=c(i/2),d=a((n+s)/2),p=c((n+s)/2),m=a((n-s)/2),f=c((n-s)/2),_=a((s-n)/2),y=c((s-n)/2);switch(o){case"XYX":t.set(h*p,u*m,u*f,h*d);break;case"YZY":t.set(u*f,h*p,u*m,h*d);break;case"ZXZ":t.set(u*m,u*f,h*p,h*d);break;case"XZX":t.set(h*p,u*y,u*_,h*d);break;case"YXY":t.set(u*_,h*p,u*y,h*d);break;case"ZYZ":t.set(u*y,u*_,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Hn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Ft(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var $c={DEG2RAD:Ys,RAD2DEG:Ms,generateUUID:Pn,clamp:Jt,euclideanModulo:Aa,mapLinear:Bu,inverseLerp:Hu,lerp:Ks,damp:zu,pingpong:Gu,smoothstep:ku,smootherstep:Wu,randInt:Vu,randFloat:Xu,randFloatSpread:qu,seededRandom:Yu,degToRad:Ku,radToDeg:Ju,isPowerOfTwo:Zu,ceilPowerOfTwo:$u,floorPowerOfTwo:ju,setQuaternionFromProperEuler:Qu,normalize:Ft,denormalize:Hn};class le{constructor(t=0,n=0){le.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(t,n,i,s,o,a,c,h,u){if(ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,i,s,o,a,c,h,u)}set(t,n,i,s,o,a,c,h,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=c,d[3]=n,d[4]=o,d[5]=h,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[3],h=i[6],u=i[1],d=i[4],p=i[7],m=i[2],f=i[5],_=i[8],y=s[0],M=s[3],g=s[6],x=s[1],A=s[4],v=s[7],w=s[2],N=s[5],C=s[8];return o[0]=a*y+c*x+h*w,o[3]=a*M+c*A+h*N,o[6]=a*g+c*v+h*C,o[1]=u*y+d*x+p*w,o[4]=u*M+d*A+p*N,o[7]=u*g+d*v+p*C,o[2]=m*y+f*x+_*w,o[5]=m*M+f*A+_*N,o[8]=m*g+f*v+_*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return n*a*d-n*c*u-i*o*d+i*c*h+s*o*u-s*a*h}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=d*a-c*u,m=c*h-d*o,f=u*o-a*h,_=n*p+i*m+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=p*y,t[1]=(s*u-d*i)*y,t[2]=(c*i-s*a)*y,t[3]=m*y,t[4]=(d*n-s*h)*y,t[5]=(s*o-c*n)*y,t[6]=f*y,t[7]=(i*h-u*n)*y,t[8]=(a*n-i*o)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,o,a,c){let h=Math.cos(o),u=Math.sin(o);return this.set(i*h,i*u,-i*(h*a+u*c)+a+t,-s*u,s*h,-s*(-u*a+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Bo.makeScale(t,n)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,n){return this.premultiply(Bo.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Bo=new ft;function jc(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function Qs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ed(){let t=Qs("canvas");return t.style.display="block",t}var wl={};function Xs(t){if(t in wl)return;wl[t]=!0,console.warn(t)}function td(t,n,i){return new Promise(function(s,o){function a(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:s()}}setTimeout(a,i)})}function nd(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function id(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var yt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,i){if(this.enabled===!1||n===i||!n||!i)return t;if(this.spaces[n].transfer==="srgb")t.r=ni(t.r),t.g=ni(t.g),t.b=ni(t.b);if(this.spaces[n].primaries!==this.spaces[i].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[i].fromXYZ);if(this.spaces[i].transfer==="srgb")t.r=vs(t.r),t.g=vs(t.g),t.b=vs(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,i){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ni(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function vs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Rl=[0.64,0.33,0.3,0.6,0.15,0.06],Cl=[0.2126,0.7152,0.0722],Pl=[0.3127,0.329],Il=new ft().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ll=new ft().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);yt.define({["srgb-linear"]:{primaries:Rl,whitePoint:Pl,transfer:"linear",toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:Cl,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Rl,whitePoint:Pl,transfer:"srgb",toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:Cl,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var es;class Qc{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(es===void 0)es=Qs("canvas");es.width=t.width,es.height=t.height;let i=es.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=es}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Qs("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ni(o[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[i]=Math.floor(ni(n[i]/255)*255);else n[i]=ni(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var sd=0;class wa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)if(s[a].isDataTexture)o.push(Ho(s[a].image));else o.push(Ho(s[a]))}else o=Ho(s);i.url=o}if(!n)t.images[this.uuid]=i;return i}}function Ho(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Qc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var rd=0;class Yt extends Hi{constructor(t=Yt.DEFAULT_IMAGE,n=Yt.DEFAULT_MAPPING,i=1001,s=1001,o=1006,a=1008,c=1023,h=1009,u=Yt.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Pn(),this.name="",this.source=new wa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)i.userData=this.userData;if(!n)t.textures[this.uuid]=i;return i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=300;Yt.DEFAULT_ANISOTROPY=1;class Rt{constructor(t=0,n=0,i=0,s=1){Rt.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,i,s,o,a=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],f=h[5],_=h[9],y=h[2],M=h[6],g=h[10];if(Math.abs(d-m)<0.01&&Math.abs(p-y)<0.01&&Math.abs(_-M)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(p+y)<0.1&&Math.abs(_+M)<0.1&&Math.abs(u+f+g-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(u+1)/2,v=(f+1)/2,w=(g+1)/2,N=(d+m)/4,C=(p+y)/4,P=(_+M)/4;if(A>v&&A>w)if(A<0.01)i=0,s=0.707106781,o=0.707106781;else i=Math.sqrt(A),s=N/i,o=C/i;else if(v>w)if(v<0.01)i=0.707106781,s=0,o=0.707106781;else s=Math.sqrt(v),i=N/s,o=P/s;else if(w<0.01)i=0.707106781,s=0.707106781,o=0;else o=Math.sqrt(w),i=C/o,s=P/o;return this.set(i,s,o,n),this}let x=Math.sqrt((M-_)*(M-_)+(p-y)*(p-y)+(m-d)*(m-d));if(Math.abs(x)<0.001)x=1;return this.x=(M-_)/x,this.y=(p-y)/x,this.z=(m-d)/x,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eh extends Hi{constructor(t=1,n=1,i={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Rt(0,0,t,n),this.scissorTest=!1,this.viewport=new Rt(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Yt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new wa(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends eh{constructor(t=1,n=1,i={}){super(t,n,i);this.isWebGLRenderTarget=!0}}class Ra extends Yt{constructor(t=null,n=1,i=1,s=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class th extends Yt{constructor(t=null,n=1,i=1,s=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,o,a,c){let h=i[s+0],u=i[s+1],d=i[s+2],p=i[s+3],m=o[a+0],f=o[a+1],_=o[a+2],y=o[a+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=f,t[n+2]=_,t[n+3]=y;return}if(p!==y||h!==m||u!==f||d!==_){let M=1-c,g=h*m+u*f+d*_+p*y,x=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let w=Math.sqrt(A),N=Math.atan2(w,g*x);M=Math.sin(M*N)/w,c=Math.sin(c*N)/w}let v=c*x;if(h=h*M+m*v,u=u*M+f*v,d=d*M+_*v,p=p*M+y*v,M===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=w,u*=w,d*=w,p*=w}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,o,a){let c=i[s],h=i[s+1],u=i[s+2],d=i[s+3],p=o[a],m=o[a+1],f=o[a+2],_=o[a+3];return t[n]=c*_+d*p+h*f-u*m,t[n+1]=h*_+d*m+u*p-c*f,t[n+2]=u*_+d*f+c*m-h*p,t[n+3]=d*_-c*p-h*m-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:i,_y:s,_z:o,_order:a}=t,{cos:c,sin:h}=Math,u=c(i/2),d=c(s/2),p=c(o/2),m=h(i/2),f=h(s/2),_=h(o/2);switch(a){case"XYZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"YXZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"ZXY":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"ZYX":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"YZX":this._x=m*d*p+u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p-m*f*_;break;case"XZY":this._x=m*d*p-u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],o=n[8],a=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=i+c+p;if(m>0){let f=0.5/Math.sqrt(m+1);this._w=0.25/f,this._x=(d-h)*f,this._y=(o-u)*f,this._z=(a-s)*f}else if(i>c&&i>p){let f=2*Math.sqrt(1+i-c-p);this._w=(d-h)/f,this._x=0.25*f,this._y=(s+a)/f,this._z=(o+u)/f}else if(c>p){let f=2*Math.sqrt(1+c-i-p);this._w=(o-u)/f,this._x=(s+a)/f,this._y=0.25*f,this._z=(h+d)/f}else{let f=2*Math.sqrt(1+p-i-c);this._w=(a-s)/f,this._x=(o+u)/f,this._y=(h+d)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;if(i<Number.EPSILON)if(i=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=i;else this._x=0,this._y=-t.z,this._z=t.y,this._w=i;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:i,_y:s,_z:o,_w:a}=t,{_x:c,_y:h,_z:u,_w:d}=n;return this._x=i*d+a*c+s*u-o*h,this._y=s*d+a*h+o*c-i*u,this._z=o*d+a*u+i*h-s*c,this._w=a*d-i*c-s*h-o*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+s*t._y+o*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;let h=1-c*c;if(h<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*o+n*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),p=Math.sin((1-n)*d)/u,m=Math.sin(n*d)/u;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=o*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,n=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){if(i===void 0)i=this.z;return this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fl.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*s,this.y=o[1]*n+o[4]*i+o[7]*s,this.z=o[2]*n+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,{x:o,y:a,z:c,w:h}=t,u=2*(a*s-c*i),d=2*(c*n-o*s),p=2*(o*i-a*n);return this.x=n+h*u+a*p-c*d,this.y=i+h*d+c*u-o*p,this.z=s+h*p+o*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s,this.y=o[1]*n+o[5]*i+o[9]*s,this.z=o[2]*n+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:i,y:s,z:o}=t,{x:a,y:c,z:h}=n;return this.x=s*h-o*c,this.y=o*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var zo=new L,Fl=new fn;class gn{constructor(t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Dn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Dn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Dn.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++){if(t.isMesh===!0)t.getVertexPosition(a,Dn);else Dn.fromBufferAttribute(o,a);Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Er.copy(t.boundingBox)}else{if(i.boundingBox===null)i.computeBoundingBox();Er.copy(i.boundingBox)}Er.applyMatrix4(t.matrixWorld),this.union(Er)}}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;if(t.normal.x>0)n=t.normal.x*this.min.x,i=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,i=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z;return n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Tr.subVectors(this.max,Ns),ts.subVectors(t.a,Ns),ns.subVectors(t.b,Ns),is.subVectors(t.c,Ns),li.subVectors(ns,ts),ci.subVectors(is,ns),Ri.subVectors(ts,is);let n=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];if(!Go(n,ts,ns,is,Tr))return!1;if(n=[1,0,0,0,1,0,0,0,1],!Go(n,ts,ns,is,Tr))return!1;return Ar.crossVectors(li,ci),n=[Ar.x,Ar.y,Ar.z],Go(n,ts,ns,is,Tr)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Dn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Zn=[new L,new L,new L,new L,new L,new L,new L,new L],Dn=new L,Er=new gn,ts=new L,ns=new L,is=new L,li=new L,ci=new L,Ri=new L,Ns=new L,Tr=new L,Ar=new L,Ci=new L;function Go(t,n,i,s,o){for(let a=0,c=t.length-3;a<=c;a+=3){Ci.fromArray(t,a);let h=o.x*Math.abs(Ci.x)+o.y*Math.abs(Ci.y)+o.z*Math.abs(Ci.z),u=n.dot(Ci),d=i.dot(Ci),p=s.dot(Ci);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var od=new gn,Os=new L,ko=new L;class Ln{constructor(t=new L,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;if(n!==void 0)i.copy(n);else od.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);if(n.copy(t),i>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let n=Os.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*0.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(ko)),this.expandByPoint(Os.copy(t.center).sub(ko));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var $n=new L,Wo=new L,wr=new L,hi=new L,Vo=new L,Rr=new L,Xo=new L;class rr{constructor(t=new L,n=new L(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);if(i<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=$n.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return $n.copy(this.origin).addScaledVector(this.direction,n),$n.distanceToSquared(t)}distanceSqToSegment(t,n,i,s){Wo.copy(t).add(n).multiplyScalar(0.5),wr.copy(n).sub(t).normalize(),hi.copy(this.origin).sub(Wo);let o=t.distanceTo(n)*0.5,a=-this.direction.dot(wr),c=hi.dot(this.direction),h=-hi.dot(wr),u=hi.lengthSq(),d=Math.abs(1-a*a),p,m,f,_;if(d>0)if(p=a*h-c,m=a*c-h,_=o*d,p>=0)if(m>=-_)if(m<=_){let y=1/d;p*=y,m*=y,f=p*(p+a*m+2*c)+m*(a*p+m+2*h)+u}else m=o,p=Math.max(0,-(a*m+c)),f=-p*p+m*(m+2*h)+u;else m=-o,p=Math.max(0,-(a*m+c)),f=-p*p+m*(m+2*h)+u;else if(m<=-_)p=Math.max(0,-(-a*o+c)),m=p>0?-o:Math.min(Math.max(-o,-h),o),f=-p*p+m*(m+2*h)+u;else if(m<=_)p=0,m=Math.min(Math.max(-o,-h),o),f=m*(m+2*h)+u;else p=Math.max(0,-(a*o+c)),m=p>0?o:Math.min(Math.max(-o,-h),o),f=-p*p+m*(m+2*h)+u;else m=a>0?-o:o,p=Math.max(0,-(a*m+c)),f=-p*p+m*(m+2*h)+u;if(i)i.copy(this.origin).addScaledVector(this.direction,p);if(s)s.copy(Wo).addScaledVector(wr,m);return f}intersectSphere(t,n){$n.subVectors(t.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,h=i+a;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);if(i===null)return null;return this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let i,s,o,a,c,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u;else i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u;if(d>=0)o=(t.min.y-m.y)*d,a=(t.max.y-m.y)*d;else o=(t.max.y-m.y)*d,a=(t.min.y-m.y)*d;if(i>a||o>s)return null;if(o>i||isNaN(i))i=o;if(a<s||isNaN(s))s=a;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(i>h||c>s)return null;if(c>i||i!==i)i=c;if(h<s||s!==s)s=h;if(s<0)return null;return this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,n,i,s,o){Vo.subVectors(n,t),Rr.subVectors(i,t),Xo.crossVectors(Vo,Rr);let a=this.direction.dot(Xo),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;hi.subVectors(this.origin,t);let h=c*this.direction.dot(Rr.crossVectors(hi,Rr));if(h<0)return null;let u=c*this.direction.dot(Vo.cross(hi));if(u<0)return null;if(h+u>a)return null;let d=-c*hi.dot(Xo);if(d<0)return null;return this.at(d/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(t,n,i,s,o,a,c,h,u,d,p,m,f,_,y,M){if(it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,i,s,o,a,c,h,u,d,p,m,f,_,y,M)}set(t,n,i,s,o,a,c,h,u,d,p,m,f,_,y,M){let g=this.elements;return g[0]=t,g[4]=n,g[8]=i,g[12]=s,g[1]=o,g[5]=a,g[9]=c,g[13]=h,g[2]=u,g[6]=d,g[10]=p,g[14]=m,g[3]=f,g[7]=_,g[11]=y,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),o=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:i,y:s,z:o}=t,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s),d=Math.cos(o),p=Math.sin(o);if(t.order==="XYZ"){let m=a*d,f=a*p,_=c*d,y=c*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=f+_*u,n[5]=m-y*u,n[9]=-c*h,n[2]=y-m*u,n[6]=_+f*u,n[10]=a*h}else if(t.order==="YXZ"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m+y*c,n[4]=_*c-f,n[8]=a*u,n[1]=a*p,n[5]=a*d,n[9]=-c,n[2]=f*c-_,n[6]=y+m*c,n[10]=a*h}else if(t.order==="ZXY"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m-y*c,n[4]=-a*p,n[8]=_+f*c,n[1]=f+_*c,n[5]=a*d,n[9]=y-m*c,n[2]=-a*u,n[6]=c,n[10]=a*h}else if(t.order==="ZYX"){let m=a*d,f=a*p,_=c*d,y=c*p;n[0]=h*d,n[4]=_*u-f,n[8]=m*u+y,n[1]=h*p,n[5]=y*u+m,n[9]=f*u-_,n[2]=-u,n[6]=c*h,n[10]=a*h}else if(t.order==="YZX"){let m=a*h,f=a*u,_=c*h,y=c*u;n[0]=h*d,n[4]=y-m*p,n[8]=_*p+f,n[1]=p,n[5]=a*d,n[9]=-c*d,n[2]=-u*d,n[6]=f*p+_,n[10]=m-y*p}else if(t.order==="XZY"){let m=a*h,f=a*u,_=c*h,y=c*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+y,n[5]=a*d,n[9]=f*p-_,n[2]=_*p-f,n[6]=c*d,n[10]=y*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,n,i){let s=this.elements;if(Mn.subVectors(t,n),Mn.lengthSq()===0)Mn.z=1;if(Mn.normalize(),ui.crossVectors(i,Mn),ui.lengthSq()===0){if(Math.abs(i.z)===1)Mn.x+=0.0001;else Mn.z+=0.0001;Mn.normalize(),ui.crossVectors(i,Mn)}return ui.normalize(),Cr.crossVectors(Mn,ui),s[0]=ui.x,s[4]=Cr.x,s[8]=Mn.x,s[1]=ui.y,s[5]=Cr.y,s[9]=Mn.y,s[2]=ui.z,s[6]=Cr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[4],h=i[8],u=i[12],d=i[1],p=i[5],m=i[9],f=i[13],_=i[2],y=i[6],M=i[10],g=i[14],x=i[3],A=i[7],v=i[11],w=i[15],N=s[0],C=s[4],P=s[8],V=s[12],T=s[1],E=s[5],D=s[9],X=s[13],Z=s[2],J=s[6],te=s[10],Q=s[14],ce=s[3],K=s[7],be=s[11],Se=s[15];return o[0]=a*N+c*T+h*Z+u*ce,o[4]=a*C+c*E+h*J+u*K,o[8]=a*P+c*D+h*te+u*be,o[12]=a*V+c*X+h*Q+u*Se,o[1]=d*N+p*T+m*Z+f*ce,o[5]=d*C+p*E+m*J+f*K,o[9]=d*P+p*D+m*te+f*be,o[13]=d*V+p*X+m*Q+f*Se,o[2]=_*N+y*T+M*Z+g*ce,o[6]=_*C+y*E+M*J+g*K,o[10]=_*P+y*D+M*te+g*be,o[14]=_*V+y*X+M*Q+g*Se,o[3]=x*N+A*T+v*Z+w*ce,o[7]=x*C+A*E+v*J+w*K,o[11]=x*P+A*D+v*te+w*be,o[15]=x*V+A*X+v*Q+w*Se,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],f=t[14],_=t[3],y=t[7],M=t[11],g=t[15];return _*(+o*h*p-s*u*p-o*c*m+i*u*m+s*c*f-i*h*f)+y*(+n*h*f-n*u*m+o*a*m-s*a*f+s*u*d-o*h*d)+M*(+n*u*p-n*c*f-o*a*p+i*a*f+o*c*d-i*u*d)+g*(-s*c*d-n*h*p+n*c*m+s*a*p-i*a*m+i*h*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;if(t.isVector3)s[12]=t.x,s[13]=t.y,s[14]=t.z;else s[12]=t,s[13]=n,s[14]=i;return this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],f=t[11],_=t[12],y=t[13],M=t[14],g=t[15],x=p*M*u-y*m*u+y*h*f-c*M*f-p*h*g+c*m*g,A=_*m*u-d*M*u-_*h*f+a*M*f+d*h*g-a*m*g,v=d*y*u-_*p*u+_*c*f-a*y*f-d*c*g+a*p*g,w=_*p*h-d*y*h-_*c*m+a*y*m+d*c*M-a*p*M,N=n*x+i*A+s*v+o*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return t[0]=x*C,t[1]=(y*m*o-p*M*o-y*s*f+i*M*f+p*s*g-i*m*g)*C,t[2]=(c*M*o-y*h*o+y*s*u-i*M*u-c*s*g+i*h*g)*C,t[3]=(p*h*o-c*m*o-p*s*u+i*m*u+c*s*f-i*h*f)*C,t[4]=A*C,t[5]=(d*M*o-_*m*o+_*s*f-n*M*f-d*s*g+n*m*g)*C,t[6]=(_*h*o-a*M*o-_*s*u+n*M*u+a*s*g-n*h*g)*C,t[7]=(a*m*o-d*h*o+d*s*u-n*m*u-a*s*f+n*h*f)*C,t[8]=v*C,t[9]=(_*p*o-d*y*o-_*i*f+n*y*f+d*i*g-n*p*g)*C,t[10]=(a*y*o-_*c*o+_*i*u-n*y*u-a*i*g+n*c*g)*C,t[11]=(d*c*o-a*p*o-d*i*u+n*p*u+a*i*f-n*c*f)*C,t[12]=w*C,t[13]=(d*y*s-_*p*s+_*i*m-n*y*m-d*i*M+n*p*M)*C,t[14]=(_*c*s-a*y*s-_*i*h+n*y*h+a*i*M-n*c*M)*C,t[15]=(a*p*s-d*c*s+d*i*h-n*p*h-a*i*m+n*c*m)*C,this}scale(t){let n=this.elements,{x:i,y:s,z:o}=t;return n[0]*=i,n[4]*=s,n[8]*=o,n[1]*=i,n[5]*=s,n[9]*=o,n[2]*=i,n[6]*=s,n[10]*=o,n[3]*=i,n[7]*=s,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),o=1-i,{x:a,y:c,z:h}=t,u=o*a,d=o*c;return this.set(u*a+i,u*c-s*h,u*h+s*c,0,u*c+s*h,d*c+i,d*h-s*a,0,u*h-s*c,d*h+s*a,o*h*h+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,{_x:o,_y:a,_z:c,_w:h}=n,u=o+o,d=a+a,p=c+c,m=o*u,f=o*d,_=o*p,y=a*d,M=a*p,g=c*p,x=h*u,A=h*d,v=h*p,{x:w,y:N,z:C}=i;return s[0]=(1-(y+g))*w,s[1]=(f+v)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(f-v)*N,s[5]=(1-(m+g))*N,s[6]=(M+x)*N,s[7]=0,s[8]=(_+A)*C,s[9]=(M-x)*C,s[10]=(1-(m+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,o=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),c=ss.set(s[8],s[9],s[10]).length();if(this.determinant()<0)o=-o;t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let u=1/o,d=1/a,p=1/c;return Un.elements[0]*=u,Un.elements[1]*=u,Un.elements[2]*=u,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,n.setFromRotationMatrix(Un),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,s,o,a,c=2000){let h=this.elements,u=2*o/(n-t),d=2*o/(i-s),p=(n+t)/(n-t),m=(i+s)/(i-s),f,_;if(c===2000)f=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(c===2001)f=-a/(a-o),_=-a*o/(a-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,s,o,a,c=2000){let h=this.elements,u=1/(n-t),d=1/(i-s),p=1/(a-o),m=(n+t)*u,f=(i+s)*d,_,y;if(c===2000)_=(a+o)*p,y=-2*p;else if(c===2001)_=o*p,y=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=y,h[14]=-_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}var ss=new L,Un=new it,ad=new L(0,0,0),ld=new L(1,1,1),ui=new L,Cr=new L,Mn=new L,Nl=new it,Ol=new fn;class In{constructor(t=0,n=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],h=s[1],u=s[5],d=s[9],p=s[2],m=s[6],f=s[10];switch(n){case"XYZ":if(this._y=Math.asin(Jt(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,o);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Jt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,f),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,o),this._z=0;break;case"ZXY":if(this._x=Math.asin(Jt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,u);else this._y=0,this._z=Math.atan2(h,o);break;case"ZYX":if(this._y=Math.asin(-Jt(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,f),this._z=Math.atan2(h,o);else this._x=0,this._z=Math.atan2(-a,u);break;case"YZX":if(this._z=Math.asin(Jt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,o);else this._x=0,this._y=Math.atan2(c,f);break;case"XZY":if(this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,o);else this._x=Math.atan2(-d,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,i===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,i){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Ca{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var cd=0,Dl=new L,rs=new fn,jn=new it,Pr=new L,Ds=new L,hd=new L,ud=new fn,Ul=new L(1,0,0),Bl=new L(0,1,0),Hl=new L(0,0,1),zl={type:"added"},dd={type:"removed"},os={type:"childadded",child:null},qo={type:"childremoved",child:null};class Nt extends Hi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();let t=new L,n=new In,i=new fn,s=new L(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ft}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return rs.setFromAxisAngle(t,n),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,n){return rs.setFromAxisAngle(t,n),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,n){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,n,i){if(t.isVector3)Pr.copy(t);else Pr.set(t,n,i);let s=this.parent;if(this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)jn.lookAt(Ds,Pr,this.up);else jn.lookAt(Pr,Ds,this.up);if(this.quaternion.setFromRotationMatrix(jn),s)jn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(jn),this.quaternion.premultiply(rs.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),os.child=t,this.dispatchEvent(os),os.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(dd),qo.child=t,this.dispatchEvent(qo),qo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld);return t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}return}getObjectsByProperty(t,n,i=[]){if(this[t]===n)i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",i={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let s={};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.castShadow===!0)s.castShadow=!0;if(this.receiveShadow===!0)s.receiveShadow=!0;if(this.visible===!1)s.visible=!1;if(this.frustumCulled===!1)s.frustumCulled=!1;if(this.renderOrder!==0)s.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)s.userData=this.userData;if(s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1)s.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)s.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)s.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius};if(this.boundingBox!==null)s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}}function o(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)s.background=this.background.toJSON();else if(this.background.isTexture)s.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)s.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];o(t.shapes,p)}else o(t.shapes,h)}}if(this.isSkinnedMesh){if(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(o(t.materials,this.material[h]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(o(t.animations,h))}}if(n){let c=a(t.geometries),h=a(t.materials),u=a(t.textures),d=a(t.images),p=a(t.shapes),m=a(t.skeletons),f=a(t.animations),_=a(t.nodes);if(c.length>0)i.geometries=c;if(h.length>0)i.materials=h;if(u.length>0)i.textures=u;if(d.length>0)i.images=d;if(p.length>0)i.shapes=p;if(m.length>0)i.skeletons=m;if(f.length>0)i.animations=f;if(_.length>0)i.nodes=_}return i.object=s,i;function a(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new L,Qn=new L,Yo=new L,ei=new L,as=new L,ls=new L,Gl=new L,Ko=new L,Jo=new L,Zo=new L,$o=new Rt,jo=new Rt,Qo=new Rt;class Cn{constructor(t=new L,n=new L,i=new L){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Bn.subVectors(t,n),s.cross(Bn);let o=s.lengthSq();if(o>0)return s.multiplyScalar(1/Math.sqrt(o));return s.set(0,0,0)}static getBarycoord(t,n,i,s,o){Bn.subVectors(s,n),Qn.subVectors(i,n),Yo.subVectors(t,n);let a=Bn.dot(Bn),c=Bn.dot(Qn),h=Bn.dot(Yo),u=Qn.dot(Qn),d=Qn.dot(Yo),p=a*u-c*c;if(p===0)return o.set(0,0,0),null;let m=1/p,f=(u*h-c*d)*m,_=(a*d-c*h)*m;return o.set(1-f-_,_,f)}static containsPoint(t,n,i,s){if(this.getBarycoord(t,n,i,s,ei)===null)return!1;return ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,n,i,s,o,a,c,h){if(this.getBarycoord(t,n,i,s,ei)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(o,ei.x),h.addScaledVector(a,ei.y),h.addScaledVector(c,ei.z),h}static getInterpolatedAttribute(t,n,i,s,o,a){return $o.setScalar(0),jo.setScalar(0),Qo.setScalar(0),$o.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,i),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($o,o.x),a.addScaledVector(jo,o.y),a.addScaledVector(Qo,o.z),a}static isFrontFacing(t,n,i,s){return Bn.subVectors(i,n),Qn.subVectors(t,n),Bn.cross(Qn).dot(s)<0?!0:!1}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Bn.cross(Qn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Cn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,o){return Cn.getInterpolation(t,this.a,this.b,this.c,n,i,s,o)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,o=this.c,a,c;as.subVectors(s,i),ls.subVectors(o,i),Ko.subVectors(t,i);let h=as.dot(Ko),u=ls.dot(Ko);if(h<=0&&u<=0)return n.copy(i);Jo.subVectors(t,s);let d=as.dot(Jo),p=ls.dot(Jo);if(d>=0&&p<=d)return n.copy(s);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0)return a=h/(h-d),n.copy(i).addScaledVector(as,a);Zo.subVectors(t,o);let f=as.dot(Zo),_=ls.dot(Zo);if(_>=0&&f<=_)return n.copy(o);let y=f*u-h*_;if(y<=0&&u>=0&&_<=0)return c=u/(u-_),n.copy(i).addScaledVector(ls,c);let M=d*_-f*p;if(M<=0&&p-d>=0&&f-_>=0)return Gl.subVectors(o,s),c=(p-d)/(p-d+(f-_)),n.copy(s).addScaledVector(Gl,c);let g=1/(M+y+m);return a=y*g,c=m*g,n.copy(i).addScaledVector(as,a).addScaledVector(ls,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ea(t,n,i){if(i<0)i+=1;if(i>1)i-=1;if(i<0.16666666666666666)return t+(n-t)*6*i;if(i<0.5)return n;if(i<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-i);return t}class We{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;if(s&&s.isColor)this.copy(s);else if(typeof s==="number")this.setHex(s);else if(typeof s==="string")this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,yt.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=yt.workingColorSpace){return this.r=t,this.g=n,this.b=i,yt.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=yt.workingColorSpace){if(t=Aa(t,1),n=Jt(n,0,1),i=Jt(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=0.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=ea(a,o,t+0.3333333333333333),this.g=ea(a,o,t),this.b=ea(a,o,t-0.3333333333333333)}return yt.toWorkingColorSpace(this,s),this}setStyle(t,n="srgb"){function i(o){if(o===void 0)return;if(parseFloat(o)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);else if(a===6)return this.setHex(parseInt(o,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let i=nh[t.toLowerCase()];if(i!==void 0)this.setHex(i,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return yt.fromWorkingColorSpace(an.copy(this),t),Math.round(Jt(an.r*255,0,255))*65536+Math.round(Jt(an.g*255,0,255))*256+Math.round(Jt(an.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=yt.workingColorSpace){yt.fromWorkingColorSpace(an.copy(this),n);let{r:i,g:s,b:o}=an,a=Math.max(i,s,o),c=Math.min(i,s,o),h,u,d=(c+a)/2;if(c===a)h=0,u=0;else{let p=a-c;switch(u=d<=0.5?p/(a+c):p/(2-a-c),a){case i:h=(s-o)/p+(s<o?6:0);break;case s:h=(o-i)/p+2;break;case o:h=(i-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=yt.workingColorSpace){return yt.fromWorkingColorSpace(an.copy(this),n),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t="srgb"){yt.fromWorkingColorSpace(an.copy(this),t);let{r:n,g:i,b:s}=an;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+n,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(di),t.getHSL(Ir);let i=Ks(di.h,Ir.h,n),s=Ks(di.s,Ir.s,n),o=Ks(di.l,Ir.l,n);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*s,this.g=o[1]*n+o[4]*i+o[7]*s,this.b=o[2]*n+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new We;We.NAMES=nh;var fd=0;class Sn extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Pn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(s&&s.isColor)s.set(i);else if(s&&s.isVector3&&(i&&i.isVector3))s.copy(i);else this[n]=i}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.color&&this.color.isColor)i.color=this.color.getHex();if(this.roughness!==void 0)i.roughness=this.roughness;if(this.metalness!==void 0)i.metalness=this.metalness;if(this.sheen!==void 0)i.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)i.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)i.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)i.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)i.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)i.specular=this.specular.getHex();if(this.specularIntensity!==void 0)i.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)i.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)i.shininess=this.shininess;if(this.clearcoat!==void 0)i.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)i.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)i.dispersion=this.dispersion;if(this.iridescence!==void 0)i.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)i.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)i.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)i.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)i.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)i.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)i.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)i.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)i.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)i.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)i.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)i.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)i.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)i.combine=this.combine}if(this.envMapRotation!==void 0)i.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)i.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)i.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)i.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)i.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)i.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)i.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)i.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)i.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)i.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)i.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)i.size=this.size;if(this.shadowSide!==null)i.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)i.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)i.blending=this.blending;if(this.side!==0)i.side=this.side;if(this.vertexColors===!0)i.vertexColors=!0;if(this.opacity<1)i.opacity=this.opacity;if(this.transparent===!0)i.transparent=!0;if(this.blendSrc!==204)i.blendSrc=this.blendSrc;if(this.blendDst!==205)i.blendDst=this.blendDst;if(this.blendEquation!==100)i.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)i.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)i.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)i.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)i.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)i.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)i.depthFunc=this.depthFunc;if(this.depthTest===!1)i.depthTest=this.depthTest;if(this.depthWrite===!1)i.depthWrite=this.depthWrite;if(this.colorWrite===!1)i.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)i.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)i.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)i.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)i.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)i.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)i.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)i.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)i.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)i.rotation=this.rotation;if(this.polygonOffset===!0)i.polygonOffset=!0;if(this.polygonOffsetFactor!==0)i.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)i.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)i.linewidth=this.linewidth;if(this.dashSize!==void 0)i.dashSize=this.dashSize;if(this.gapSize!==void 0)i.gapSize=this.gapSize;if(this.scale!==void 0)i.scale=this.scale;if(this.dithering===!0)i.dithering=!0;if(this.alphaTest>0)i.alphaTest=this.alphaTest;if(this.alphaHash===!0)i.alphaHash=!0;if(this.alphaToCoverage===!0)i.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)i.premultipliedAlpha=!0;if(this.forceSinglePass===!0)i.forceSinglePass=!0;if(this.wireframe===!0)i.wireframe=!0;if(this.wireframeLinewidth>1)i.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")i.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")i.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)i.flatShading=!0;if(this.visible===!1)i.visible=!1;if(this.toneMapped===!1)i.toneMapped=!1;if(this.fog===!1)i.fog=!1;if(Object.keys(this.userData).length>0)i.userData=this.userData;function s(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}if(n){let o=s(t.textures),a=s(t.images);if(o.length>0)i.textures=o;if(a.length>0)i.images=a}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=Array(s);for(let o=0;o!==s;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ln extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var qt=new L,Lr=new le;class Ut{constructor(t,n,i=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Lr.fromBufferAttribute(this,n),Lr.applyMatrix3(t),this.setXY(n,Lr.x,Lr.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(t),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];if(this.normalized)i=Hn(i,this.array);return i}setComponent(t,n,i){if(this.normalized)i=Ft(i,this.array);return this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Hn(n,this.array);return n}setX(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Hn(n,this.array);return n}setY(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Hn(n,this.array);return n}setZ(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Hn(n,this.array);return n}setW(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array);return this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array);return this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,o){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array),o=Ft(o,this.array);return this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Pa extends Ut{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class Ia extends Ut{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class wt extends Ut{constructor(t,n,i){super(new Float32Array(t),n,i)}}var pd=0,Rn=new it,ta=new Nt,cs=new L,bn=new gn,Us=new gn,nn=new L;class Ot extends Hi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((jc(t))?Ia:Pa)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let i=this.attributes.normal;if(i!==void 0){let o=new ft().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;if(s!==void 0)s.transformDirection(t),s.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,n,i){return Rn.makeTranslation(t,n,i),this.applyMatrix4(Rn),this}scale(t,n,i){return Rn.makeScale(t,n,i),this.applyMatrix4(Rn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{for(let i=0,s=n.count;i<s;i++){let o=t[i];n.setXYZ(i,o.x,o.y,o.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new gn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let o=n[i];if(bn.setFromBufferAttribute(o),this.morphTargetsRelative)nn.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(nn);else this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ln;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];if(Us.setFromBufferAttribute(c),this.morphTargetsRelative)nn.addVectors(bn.min,Us.min),bn.expandByPoint(nn),nn.addVectors(bn.max,Us.max),bn.expandByPoint(nn);else bn.expandByPoint(Us.min),bn.expandByPoint(Us.max)}bn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)nn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(nn));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(nn.fromBufferAttribute(c,u),h)cs.fromBufferAttribute(t,u),nn.add(cs);s=Math.max(s,i.distanceToSquared(nn))}}if(this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:i,normal:s,uv:o}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],h=[];for(let P=0;P<i.count;P++)c[P]=new L,h[P]=new L;let u=new L,d=new L,p=new L,m=new le,f=new le,_=new le,y=new L,M=new L;function g(P,V,T){u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,V),p.fromBufferAttribute(i,T),m.fromBufferAttribute(o,P),f.fromBufferAttribute(o,V),_.fromBufferAttribute(o,T),d.sub(u),p.sub(u),f.sub(m),_.sub(m);let E=1/(f.x*_.y-_.x*f.y);if(!isFinite(E))return;y.copy(d).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(E),M.copy(p).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(E),c[P].add(y),c[V].add(y),c[T].add(y),h[P].add(M),h[V].add(M),h[T].add(M)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let P=0,V=x.length;P<V;++P){let T=x[P],{start:E,count:D}=T;for(let X=E,Z=E+D;X<Z;X+=3)g(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new L,v=new L,w=new L,N=new L;function C(P){w.fromBufferAttribute(s,P),N.copy(w);let V=c[P];A.copy(V),A.sub(w.multiplyScalar(w.dot(V))).normalize(),v.crossVectors(N,V);let E=v.dot(h[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,E)}for(let P=0,V=x.length;P<V;++P){let T=x[P],{start:E,count:D}=T;for(let X=E,Z=E+D;X<Z;X+=3)C(t.getX(X+0)),C(t.getX(X+1)),C(t.getX(X+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new L,o=new L,a=new L,c=new L,h=new L,u=new L,d=new L,p=new L;if(t)for(let m=0,f=t.count;m<f;m+=3){let _=t.getX(m+0),y=t.getX(m+1),M=t.getX(m+2);s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,y),a.fromBufferAttribute(n,M),d.subVectors(a,o),p.subVectors(s,o),d.cross(p),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,M),c.add(d),h.add(d),u.add(d),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(y,h.x,h.y,h.z),i.setXYZ(M,u.x,u.y,u.z)}else for(let m=0,f=n.count;m<f;m+=3)s.fromBufferAttribute(n,m+0),o.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),d.subVectors(a,o),p.subVectors(s,o),d.cross(p),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)nn.fromBufferAttribute(t,n),nn.normalize(),t.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:p}=c,m=new u.constructor(h.length*d),f=0,_=0;for(let y=0,M=h.length;y<M;y++){if(c.isInterleavedBufferAttribute)f=h[y]*c.data.stride+c.offset;else f=h[y]*d;for(let g=0;g<d;g++)m[_++]=u[f++]}return new Ut(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Ot,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,i);n.setAttribute(c,u)}let o=this.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,p=u.length;d<p;d++){let m=u[d],f=t(m,i);h.push(f)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},o=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let f=u[p];d.push(f.toJSON(t.data))}if(d.length>0)s[h]=d,o=!0}if(o)t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;if(i!==null)this.setIndex(i.clone(n));let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(n))}let o=t.morphAttributes;for(let u in o){let d=[],p=o[u];for(let m=0,f=p.length;m<f;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var kl=new it,Pi=new rr,Fr=new Ln,Wl=new L,Nr=new L,Or=new L,Dr=new L,na=new L,Ur=new L,Vl=new L,Br=new L;class fe extends Nt{constructor(t=new Ot,n=new ln){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Ur.set(0,0,0);for(let h=0,u=o.length;h<u;h++){let d=c[h],p=o[h];if(d===0)continue;if(na.fromBufferAttribute(p,t),a)Ur.addScaledVector(na,d);else Ur.addScaledVector(na.sub(n),d)}n.add(Ur)}return n}raycast(t,n){let i=this.geometry,s=this.material,o=this.matrixWorld;if(s===void 0)return;if(i.boundingSphere===null)i.computeBoundingSphere();if(Fr.copy(i.boundingSphere),Fr.applyMatrix4(o),Pi.copy(t.ray).recast(t.near),Fr.containsPoint(Pi.origin)===!1){if(Pi.intersectSphere(Fr,Wl)===null)return;if(Pi.origin.distanceToSquared(Wl)>(t.far-t.near)**2)return}if(kl.copy(o).invert(),Pi.copy(t.ray).applyMatrix4(kl),i.boundingBox!==null){if(Pi.intersectsBox(i.boundingBox)===!1)return}this._computeIntersections(t,n,Pi)}_computeIntersections(t,n,i){let s,o=this.geometry,a=this.material,c=o.index,h=o.attributes.position,u=o.attributes.uv,d=o.attributes.uv1,p=o.attributes.normal,{groups:m,drawRange:f}=o;if(c!==null)if(Array.isArray(a))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=a[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(c.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let N=c.getX(v),C=c.getX(v+1),P=c.getX(v+2);if(s=Hr(this,g,t,i,u,d,p,N,C,P),s)s.faceIndex=Math.floor(v/3),s.face.materialIndex=M.materialIndex,n.push(s)}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=c.getX(M),A=c.getX(M+1),v=c.getX(M+2);if(s=Hr(this,a,t,i,u,d,p,x,A,v),s)s.faceIndex=Math.floor(M/3),n.push(s)}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=a[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(h.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let N=v,C=v+1,P=v+2;if(s=Hr(this,g,t,i,u,d,p,N,C,P),s)s.faceIndex=Math.floor(v/3),s.face.materialIndex=M.materialIndex,n.push(s)}}else{let _=Math.max(0,f.start),y=Math.min(h.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=M,A=M+1,v=M+2;if(s=Hr(this,a,t,i,u,d,p,x,A,v),s)s.faceIndex=Math.floor(M/3),n.push(s)}}}}function md(t,n,i,s,o,a,c,h){let u;if(n.side===1)u=s.intersectTriangle(c,a,o,!0,h);else u=s.intersectTriangle(o,a,c,n.side===0,h);if(u===null)return null;Br.copy(h),Br.applyMatrix4(t.matrixWorld);let d=i.ray.origin.distanceTo(Br);if(d<i.near||d>i.far)return null;return{distance:d,point:Br.clone(),object:t}}function Hr(t,n,i,s,o,a,c,h,u,d){t.getVertexPosition(h,Nr),t.getVertexPosition(u,Or),t.getVertexPosition(d,Dr);let p=md(t,n,i,s,Nr,Or,Dr,Vl);if(p){let m=new L;if(Cn.getBarycoord(Vl,Nr,Or,Dr,m),o)p.uv=Cn.getInterpolatedAttribute(o,h,u,d,m,new le);if(a)p.uv1=Cn.getInterpolatedAttribute(a,h,u,d,m,new le);if(c){if(p.normal=Cn.getInterpolatedAttribute(c,h,u,d,m,new L),p.normal.dot(s.direction)>0)p.normal.multiplyScalar(-1)}let f={a:h,b:u,c:d,normal:new L,materialIndex:0};Cn.getNormal(Nr,Or,Dr,f.normal),p.face=f,p.barycoord=m}return p}class _t extends Ot{constructor(t=1,n=1,i=1,s=1,o=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,f=0;_("z","y","x",-1,-1,i,n,t,a,o,0),_("z","y","x",1,-1,i,n,-t,a,o,1),_("x","z","y",1,1,t,i,n,s,a,2),_("x","z","y",1,-1,t,i,-n,s,a,3),_("x","y","z",1,-1,t,n,i,s,o,4),_("x","y","z",-1,-1,t,n,-i,s,o,5),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function _(y,M,g,x,A,v,w,N,C,P,V){let T=v/C,E=w/P,D=v/2,X=w/2,Z=N/2,J=C+1,te=P+1,Q=0,ce=0,K=new L;for(let be=0;be<te;be++){let Se=be*E-X;for(let Je=0;Je<J;Je++){let ct=Je*T-D;K[y]=ct*x,K[M]=Se*A,K[g]=Z,u.push(K.x,K.y,K.z),K[y]=0,K[M]=0,K[g]=N>0?1:-1,d.push(K.x,K.y,K.z),p.push(Je/C),p.push(1-be/P),Q+=1}}for(let be=0;be<P;be++)for(let Se=0;Se<C;Se++){let Je=m+Se+J*be,ct=m+Se+J*(be+1),B=m+(Se+1)+J*(be+1),q=m+(Se+1)+J*be;h.push(Je,ct,q),h.push(ct,B,q),ce+=6}c.addGroup(f,ce,V),f+=ce,m+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(t){let n={};for(let i in t){n[i]={};for(let s in t[i]){let o=t[i][s];if(o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion))if(o.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[i][s]=null;else n[i][s]=o.clone();else if(Array.isArray(o))n[i][s]=o.slice();else n[i][s]=o}}return n}function dn(t){let n={};for(let i=0;i<t.length;i++){let s=bs(t[i]);for(let o in s)n[o]=s[o]}return n}function gd(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}function ih(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return yt.workingColorSpace}var _d={clone:bs,merge:dn},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;if(a&&a.isTexture)n.uniforms[s]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)n.uniforms[s]={type:"c",value:a.getHex()};else if(a&&a.isVector2)n.uniforms[s]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)n.uniforms[s]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)n.uniforms[s]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)n.uniforms[s]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)n.uniforms[s]={type:"m4",value:a.toArray()};else n.uniforms[s]={value:a}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)if(this.extensions[s]===!0)i[s]=!0;if(Object.keys(i).length>0)n.extensions=i;return n}}class La extends Nt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var fi=new L,Xl=new le,ql=new le;class Zt extends La{constructor(t=50,n=1,i=0.1,s=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ys*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Ys*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){fi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,n){return this.getViewBounds(t,Xl,ql),n.subVectors(ql,Xl)}setViewOffset(t,n,i,s,o,a){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ys*0.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,o=-0.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=a;o+=a.offsetX*s/h,n-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let c=this.filmOffset;if(c!==0)o+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(o,o+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var hs=-90,us=1;class sh extends Nt{constructor(t,n,i){super();this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(hs,us,t,n);s.layers=this.layers,this.add(s);let o=new Zt(hs,us,t,n);o.layers=this.layers,this.add(o);let a=new Zt(hs,us,t,n);a.layers=this.layers,this.add(a);let c=new Zt(hs,us,t,n);c.layers=this.layers,this.add(c);let h=new Zt(hs,us,t,n);h.layers=this.layers,this.add(h);let u=new Zt(hs,us,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,o,a,c,h]=n;for(let u of n)this.remove(u);if(t===2000)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[o,a,c,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,o),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,c),t.setRenderTarget(i,3,s),t.render(n,h),t.setRenderTarget(i,4,s),t.render(n,u),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(n,d),t.setRenderTarget(p,m,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Fa extends Yt{constructor(t,n,i,s,o,a,c,h,u,d){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,i,s,o,a,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rh extends gi{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),o=new zn({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=n;let a=new fe(s,o),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new sh(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n,i,s){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(o)}}var ia=new L,vd=new L,Md=new ft;class pi{constructor(t=new L(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=ia.subVectors(i,n).cross(vd.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(ia),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let o=-(t.start.dot(this.normal)+this.constant)/s;if(o<0||o>1)return null;return n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Md.getNormalMatrix(t),s=this.coplanarPoint(ia).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ii=new Ln,zr=new L;class uo{constructor(t=new pi,n=new pi,i=new pi,s=new pi,o=new pi,a=new pi){this.planes=[t,n,i,s,o,a]}set(t,n,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=2000){let i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],h=s[3],u=s[4],d=s[5],p=s[6],m=s[7],f=s[8],_=s[9],y=s[10],M=s[11],g=s[12],x=s[13],A=s[14],v=s[15];if(i[0].setComponents(h-o,m-u,M-f,v-g).normalize(),i[1].setComponents(h+o,m+u,M+f,v+g).normalize(),i[2].setComponents(h+a,m+d,M+_,v+x).normalize(),i[3].setComponents(h-a,m-d,M-_,v-x).normalize(),i[4].setComponents(h-c,m-p,M-y,v-A).normalize(),n===2000)i[5].setComponents(h+c,m+p,M+y,v+A).normalize();else if(n===2001)i[5].setComponents(c,p,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Ii.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=0.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oh(){let t=null,n=!1,i=null,s=null;function o(a,c){i(a,c),s=t.requestAnimationFrame(o)}return{start:function(){if(n===!0)return;if(i===null)return;s=t.requestAnimationFrame(o),n=!0},stop:function(){t.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(a){i=a},setContext:function(a){t=a}}}function bd(t){let n=new WeakMap;function i(h,u){let{array:d,usage:p}=h,m=d.byteLength,f=t.createBuffer();t.bindBuffer(u,f),t.bufferData(u,d,p),h.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)_=t.HALF_FLOAT;else _=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,u,d){let{array:p,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,p);else{m.sort((_,y)=>_.start-y.start);let f=0;for(let _=1;_<m.length;_++){let y=m[f],M=m[_];if(M.start<=y.start+y.count+1)y.count=Math.max(y.count,M.start+M.count-y.start);else++f,m[f]=M}m.length=f+1;for(let _=0,y=m.length;_<y;_++){let M=m[_];t.bufferSubData(d,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=n.get(h);if(d===void 0)n.set(h,i(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,h,u),d.version=h.version}}return{get:o,remove:a,update:c}}class Yn extends Ot{constructor(t=1,n=1,i=1,s=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let o=t/2,a=n/2,c=Math.floor(i),h=Math.floor(s),u=c+1,d=h+1,p=t/c,m=n/h,f=[],_=[],y=[],M=[];for(let g=0;g<d;g++){let x=g*m-a;for(let A=0;A<u;A++){let v=A*p-o;_.push(v,-x,0),y.push(0,0,1),M.push(A/c),M.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<c;x++){let A=x+u*g,v=x+u*(g+1),w=x+1+u*(g+1),N=x+1+u*g;f.push(A,v,N),f.push(v,w,N)}this.setIndex(f),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,Yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,bf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`;var Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Sd,alphahash_pars_fragment:Ed,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:wd,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Pd,batching_pars_vertex:Id,batching_vertex:Ld,begin_vertex:Fd,beginnormal_vertex:Nd,bsdfs:Od,iridescence_fragment:Dd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Gd,color_fragment:kd,color_pars_fragment:Wd,color_pars_vertex:Vd,color_vertex:Xd,common:qd,cube_uv_reflection_fragment:Yd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Zd,emissivemap_fragment:$d,emissivemap_pars_fragment:jd,colorspace_fragment:Qd,colorspace_pars_fragment:ef,envmap_fragment:tf,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:of,fog_vertex:af,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:_f,lights_toon_pars_fragment:xf,lights_phong_fragment:yf,lights_phong_pars_fragment:vf,lights_physical_fragment:Mf,lights_physical_pars_fragment:bf,lights_fragment_begin:Sf,lights_fragment_maps:Ef,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:Pf,map_pars_fragment:If,map_particle_fragment:Lf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Of,morphinstance_vertex:Df,morphcolor_vertex:Uf,morphnormal_vertex:Bf,morphtarget_pars_vertex:Hf,morphtarget_vertex:zf,normal_fragment_begin:Gf,normal_fragment_maps:kf,normal_pars_fragment:Wf,normal_pars_vertex:Vf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Zf,opaque_fragment:$f,packing:jf,premultiplied_alpha_fragment:Qf,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:op,shadowmap_vertex:ap,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:hp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:_p,transmission_pars_fragment:xp,uv_pars_fragment:yp,uv_pars_vertex:vp,uv_vertex:Mp,worldpos_vertex:bp,background_vert:Sp,background_frag:Ep,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:wp,cube_frag:Rp,depth_vert:Cp,depth_frag:Pp,distanceRGBA_vert:Ip,distanceRGBA_frag:Lp,equirect_vert:Fp,equirect_frag:Np,linedashed_vert:Op,linedashed_frag:Dp,meshbasic_vert:Up,meshbasic_frag:Bp,meshlambert_vert:Hp,meshlambert_frag:zp,meshmatcap_vert:Gp,meshmatcap_frag:kp,meshnormal_vert:Wp,meshnormal_frag:Vp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:Kp,meshtoon_vert:Jp,meshtoon_frag:Zp,points_vert:$p,points_frag:jp,shadow_vert:Qp,shadow_frag:em,sprite_vert:tm,sprite_frag:nm},we={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Xn={basic:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new We(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new We(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:dn([we.points,we.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:dn([we.common,we.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:dn([we.sprite,we.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:dn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:dn([we.lights,we.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Xn.physical={uniforms:dn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Gr={r:0,b:0,g:0},Li=new In,im=new it;function sm(t,n,i,s,o,a,c){let h=new We(0),u=a===!0?0:1,d,p,m=null,f=0,_=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture)v=(A.backgroundBlurriness>0?i:n).get(v);return v}function M(A){let v=!1,w=y(A);if(w===null)x(h,u);else if(w&&w.isColor)x(w,1),v=!0;let N=t.xr.getEnvironmentBlendMode();if(N==="additive")s.buffers.color.setClear(0,0,0,1,c);else if(N==="alpha-blend")s.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||v)s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(A,v){let w=y(v);if(w&&(w.isCubeTexture||w.mapping===306)){if(p===void 0)p=new fe(new _t(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:bs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p);if(Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)Li.y*=-1,Li.z*=-1;if(p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(Li)),p.material.toneMapped=yt.getTransfer(w.colorSpace)!=="srgb",m!==w||f!==w.version||_!==t.toneMapping)p.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new fe(new Yn(2,2),new zn({name:"BackgroundMaterial",uniforms:bs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=yt.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||f!==w.version||_!==t.toneMapping)d.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function x(A,v){A.getRGB(Gr,ih(t)),s.buffers.color.setClear(Gr.r,Gr.g,Gr.b,v,c)}return{getClearColor:function(){return h},setClearColor:function(A,v=1){h.set(A),u=v,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,x(h,u)},render:M,addToRenderList:g}}function rm(t,n){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),s={},o=f(null),a=o,c=!1;function h(E,D,X,Z,J){let te=!1,Q=m(Z,X,D);if(a!==Q)a=Q,d(a.object);if(te=_(E,Z,X,J),te)y(E,Z,X,J);if(J!==null)n.update(J,t.ELEMENT_ARRAY_BUFFER);if(te||c){if(c=!1,w(E,D,X,Z),J!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(J).buffer)}}function u(){return t.createVertexArray()}function d(E){return t.bindVertexArray(E)}function p(E){return t.deleteVertexArray(E)}function m(E,D,X){let Z=X.wireframe===!0,J=s[E.id];if(J===void 0)J={},s[E.id]=J;let te=J[D.id];if(te===void 0)te={},J[D.id]=te;let Q=te[Z];if(Q===void 0)Q=f(u()),te[Z]=Q;return Q}function f(E){let D=[],X=[],Z=[];for(let J=0;J<i;J++)D[J]=0,X[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:Z,object:E,attributes:{},index:null}}function _(E,D,X,Z){let J=a.attributes,te=D.attributes,Q=0,ce=X.getAttributes();for(let K in ce)if(ce[K].location>=0){let Se=J[K],Je=te[K];if(Je===void 0){if(K==="instanceMatrix"&&E.instanceMatrix)Je=E.instanceMatrix;if(K==="instanceColor"&&E.instanceColor)Je=E.instanceColor}if(Se===void 0)return!0;if(Se.attribute!==Je)return!0;if(Je&&Se.data!==Je.data)return!0;Q++}if(a.attributesNum!==Q)return!0;if(a.index!==Z)return!0;return!1}function y(E,D,X,Z){let J={},te=D.attributes,Q=0,ce=X.getAttributes();for(let K in ce)if(ce[K].location>=0){let Se=te[K];if(Se===void 0){if(K==="instanceMatrix"&&E.instanceMatrix)Se=E.instanceMatrix;if(K==="instanceColor"&&E.instanceColor)Se=E.instanceColor}let Je={};if(Je.attribute=Se,Se&&Se.data)Je.data=Se.data;J[K]=Je,Q++}a.attributes=J,a.attributesNum=Q,a.index=Z}function M(){let E=a.newAttributes;for(let D=0,X=E.length;D<X;D++)E[D]=0}function g(E){x(E,0)}function x(E,D){let X=a.newAttributes,Z=a.enabledAttributes,J=a.attributeDivisors;if(X[E]=1,Z[E]===0)t.enableVertexAttribArray(E),Z[E]=1;if(J[E]!==D)t.vertexAttribDivisor(E,D),J[E]=D}function A(){let E=a.newAttributes,D=a.enabledAttributes;for(let X=0,Z=D.length;X<Z;X++)if(D[X]!==E[X])t.disableVertexAttribArray(X),D[X]=0}function v(E,D,X,Z,J,te,Q){if(Q===!0)t.vertexAttribIPointer(E,D,X,J,te);else t.vertexAttribPointer(E,D,X,Z,J,te)}function w(E,D,X,Z){M();let J=Z.attributes,te=X.getAttributes(),Q=D.defaultAttributeValues;for(let ce in te){let K=te[ce];if(K.location>=0){let be=J[ce];if(be===void 0){if(ce==="instanceMatrix"&&E.instanceMatrix)be=E.instanceMatrix;if(ce==="instanceColor"&&E.instanceColor)be=E.instanceColor}if(be!==void 0){let Se=be.normalized,Je=be.itemSize,ct=n.get(be);if(ct===void 0)continue;let{buffer:B,type:q,bytesPerElement:ye}=ct,ue=q===t.INT||q===t.UNSIGNED_INT||be.gpuType===1013;if(be.isInterleavedBufferAttribute){let de=be.data,De=de.stride,Ye=be.offset;if(de.isInstancedInterleavedBuffer){for(let Ue=0;Ue<K.locationSize;Ue++)x(K.location+Ue,de.meshPerAttribute);if(E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=de.meshPerAttribute*de.count}else for(let Ue=0;Ue<K.locationSize;Ue++)g(K.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,B);for(let Ue=0;Ue<K.locationSize;Ue++)v(K.location+Ue,Je/K.locationSize,q,Se,De*ye,(Ye+Je/K.locationSize*Ue)*ye,ue)}else{if(be.isInstancedBufferAttribute){for(let de=0;de<K.locationSize;de++)x(K.location+de,be.meshPerAttribute);if(E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=be.meshPerAttribute*be.count}else for(let de=0;de<K.locationSize;de++)g(K.location+de);t.bindBuffer(t.ARRAY_BUFFER,B);for(let de=0;de<K.locationSize;de++)v(K.location+de,Je/K.locationSize,q,Se,Je*ye,Je/K.locationSize*de*ye,ue)}}else if(Q!==void 0){let Se=Q[ce];if(Se!==void 0)switch(Se.length){case 2:t.vertexAttrib2fv(K.location,Se);break;case 3:t.vertexAttrib3fv(K.location,Se);break;case 4:t.vertexAttrib4fv(K.location,Se);break;default:t.vertexAttrib1fv(K.location,Se)}}}}A()}function N(){V();for(let E in s){let D=s[E];for(let X in D){let Z=D[X];for(let J in Z)p(Z[J].object),delete Z[J];delete D[X]}delete s[E]}}function C(E){if(s[E.id]===void 0)return;let D=s[E.id];for(let X in D){let Z=D[X];for(let J in Z)p(Z[J].object),delete Z[J];delete D[X]}delete s[E.id]}function P(E){for(let D in s){let X=s[D];if(X[E.id]===void 0)continue;let Z=X[E.id];for(let J in Z)p(Z[J].object),delete Z[J];delete X[E.id]}}function V(){if(T(),c=!0,a===o)return;a=o,d(a.object)}function T(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:V,resetDefaultState:T,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function om(t,n,i){let s;function o(d){s=d}function a(d,p){t.drawArrays(s,d,p),i.update(p,s,1)}function c(d,p,m){if(m===0)return;t.drawArraysInstanced(s,d,p,m),i.update(p,s,m)}function h(d,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,d,0,p,0,m);let _=0;for(let y=0;y<m;y++)_+=p[y];i.update(_,s,1)}function u(d,p,m,f){if(m===0)return;let _=n.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<d.length;y++)c(d[y],p[y],f[y]);else{_.multiDrawArraysInstancedWEBGL(s,d,0,p,0,f,0,m);let y=0;for(let M=0;M<m;M++)y+=p[M]*f[M];i.update(y,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function am(t,n,i,s){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let P=n.get("EXT_texture_filter_anisotropic");o=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(P){if(P!==1023&&s.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(P){let V=P===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(P!==1009&&s.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!V)return!1;return!0}function u(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=i.precision!==void 0?i.precision:"highp",p=u(d);if(p!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p;let m=i.logarithmicDepthBuffer===!0,f=i.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),N=y>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:N,maxSamples:C}}function lm(t){let n=this,i=null,s=0,o=!1,a=!1,c=new pi,h=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let _=m.length!==0||f||s!==0||o;return o=f,s=m.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,f){i=p(m,f,0)},this.setState=function(m,f,_){let{clippingPlanes:y,clipIntersection:M,clipShadows:g}=m,x=t.get(m);if(!o||y===null||y.length===0||a&&!g)if(a)p(null);else d();else{let A=a?0:s,v=A*4,w=x.clippingState||null;u.value=w,w=p(y,f,v,_);for(let N=0;N!==v;++N)w[N]=i[N];x.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==i)u.value=i,u.needsUpdate=s>0;n.numPlanes=s,n.numIntersection=0}function p(m,f,_,y){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=u.value,y!==!0||g===null){let x=_+M*4,A=f.matrixWorldInverse;if(h.getNormalMatrix(A),g===null||g.length<x)g=new Float32Array(x);for(let v=0,w=_;v!==M;++v,w+=4)c.copy(m[v]).applyMatrix4(A,h),c.normal.toArray(g,w),g[w+3]=c.constant}u.value=g,u.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,g}}function cm(t){let n=new WeakMap;function i(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return i(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new rh(u.height);return d.fromEquirectangularTexture(t,c),n.set(c,d),c.addEventListener("dispose",o),i(d.texture,c.mapping)}else return null}}return c}function o(c){let h=c.target;h.removeEventListener("dispose",o);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function a(){n=new WeakMap}return{get:s,dispose:a}}class or extends La{constructor(t=-1,n=1,i=1,s=-1,o=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,o,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+n,h=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var xs=4,Yl=[0.125,0.215,0.35,0.446,0.526,0.582],Oi=20,sa=new or,Kl=new We,ra=null,oa=0,aa=0,la=!1,Ni=(1+Math.sqrt(5))/2,ds=1/Ni,Jl=[new L(-Ni,ds,0),new L(Ni,ds,0),new L(-ds,0,Ni),new L(ds,0,Ni),new L(0,Ni,-ds),new L(0,Ni,ds),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class er{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=0.1,s=100){ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),n>0)this._blur(o,0,0,n);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,oa,aa),this._renderer.xr.enabled=la,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},s=Zl(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Zl(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hm(o)),this._blurMaterial=um(o,t,n)}return s}_compileMaterial(t){let n=new fe(this._lodPlanes[0],t);this._renderer.compile(n,sa)}_sceneToCubeUV(t,n,i,s){let c=new Zt(90,1,n,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:p,toneMapping:m}=d;d.getClearColor(Kl),d.toneMapping=0,d.autoClear=!1;let f=new ln({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new fe(new _t,f),y=!1,M=t.background;if(M){if(M.isColor)f.color.copy(M),t.background=null,y=!0}else f.color.copy(Kl),y=!0;for(let g=0;g<6;g++){let x=g%3;if(x===0)c.up.set(0,h[g],0),c.lookAt(u[g],0,0);else if(x===1)c.up.set(0,0,h[g]),c.lookAt(0,u[g],0);else c.up.set(0,h[g],0),c.lookAt(0,0,u[g]);let A=this._cubeSize;if(kr(s,x*A,g>2?A:0,A,A),d.setRenderTarget(s),y)d.render(_,c);d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===301||t.mapping===302;if(s){if(this._cubemapMaterial===null)this._cubemapMaterial=jl();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=$l();let o=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let h=this._cubeSize;kr(n,0,0,3*h,2*h),i.setRenderTarget(n),i.render(a,sa)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Jl[(s-o-1)%Jl.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,s,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,n,i,s,o,a,c){let h=this._renderer,u=this._blurMaterial;if(a!=="latitudinal"&&a!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new fe(this._lodPlanes[s],u),m=u.uniforms,f=this._sizeLods[i]-1,_=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),y=o/_,M=isFinite(o)?1+Math.floor(d*y):Oi;if(M>Oi)console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Oi}`);let g=[],x=0;for(let C=0;C<Oi;++C){let P=C/y,V=Math.exp(-P*P/2);if(g.push(V),C===0)x+=V;else if(C<M)x+=2*V}for(let C=0;C<g.length;C++)g[C]=g[C]/x;if(m.envMap.value=t.texture,m.samples.value=M,m.weights.value=g,m.latitudinal.value=a==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:A}=this;m.dTheta.value=_,m.mipInt.value=A-i;let v=this._sizeLods[s],w=3*v*(s>A-xs?s-A+xs:0),N=4*(this._cubeSize-v);kr(n,w,N,3*v,2*v),h.setRenderTarget(n),h.render(p,sa)}}function hm(t){let n=[],i=[],s=[],o=t,a=t-xs+1+Yl.length;for(let c=0;c<a;c++){let h=Math.pow(2,o);i.push(h);let u=1/h;if(c>t-xs)u=Yl[c-t+xs-1];else if(c===0)u=0;s.push(u);let d=1/(h-2),p=-d,m=1+d,f=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,y=6,M=3,g=2,x=1,A=new Float32Array(M*y*_),v=new Float32Array(g*y*_),w=new Float32Array(x*y*_);for(let C=0;C<_;C++){let P=C%3*2/3-1,V=C>2?0:-1,T=[P,V,0,P+0.6666666666666666,V,0,P+0.6666666666666666,V+1,0,P,V,0,P+0.6666666666666666,V+1,0,P,V+1,0];A.set(T,M*y*C),v.set(f,g*y*C);let E=[C,C,C,C,C,C];w.set(E,x*y*C)}let N=new Ot;if(N.setAttribute("position",new Ut(A,M)),N.setAttribute("uv",new Ut(v,g)),N.setAttribute("faceIndex",new Ut(w,x)),n.push(N),o>xs)o--}return{lodPlanes:n,sizeLods:i,sigmas:s}}function Zl(t,n,i){let s=new gi(t,n,i);return s.texture.mapping=306,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function kr(t,n,i,s,o){t.viewport.set(n,i,s,o),t.scissor.set(n,i,s,o)}function um(t,n,i){let s=new Float32Array(Oi),o=new L(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Na(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $l(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Na(){return`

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
	`}function dm(t){let n=new WeakMap,i=null;function s(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let m=n.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(i===null)i=new er(t);return m=d?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let _=h.image;if(d&&_&&_.height>0||p&&_&&o(_)){if(i===null)i=new er(t);return m=d?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",a),m.texture}else return null}}}return h}function o(h){let u=0,d=6;for(let p=0;p<d;p++)if(h[p]!==void 0)u++;return u===d}function a(h){let u=h.target;u.removeEventListener("dispose",a);let d=n.get(u);if(d!==void 0)n.delete(u),d.dispose()}function c(){if(n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:c}}function fm(t){let n={};function i(s){if(n[s]!==void 0)return n[s];let o;switch(s){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(s)}return n[s]=o,o}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){let o=i(s);if(o===null)Xs("THREE.WebGLRenderer: "+s+" extension not supported.");return o}}}function pm(t,n,i,s){let o={},a=new WeakMap;function c(m){let f=m.target;if(f.index!==null)n.remove(f.index);for(let y in f.attributes)n.remove(f.attributes[y]);for(let y in f.morphAttributes){let M=f.morphAttributes[y];for(let g=0,x=M.length;g<x;g++)n.remove(M[g])}f.removeEventListener("dispose",c),delete o[f.id];let _=a.get(f);if(_)n.remove(_),a.delete(f);if(s.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;i.memory.geometries--}function h(m,f){if(o[f.id]===!0)return f;return f.addEventListener("dispose",c),o[f.id]=!0,i.memory.geometries++,f}function u(m){let f=m.attributes;for(let y in f)n.update(f[y],t.ARRAY_BUFFER);let _=m.morphAttributes;for(let y in _){let M=_[y];for(let g=0,x=M.length;g<x;g++)n.update(M[g],t.ARRAY_BUFFER)}}function d(m){let f=[],_=m.index,y=m.attributes.position,M=0;if(_!==null){let A=_.array;M=_.version;for(let v=0,w=A.length;v<w;v+=3){let N=A[v+0],C=A[v+1],P=A[v+2];f.push(N,C,C,P,P,N)}}else if(y!==void 0){let A=y.array;M=y.version;for(let v=0,w=A.length/3-1;v<w;v+=3){let N=v+0,C=v+1,P=v+2;f.push(N,C,C,P,P,N)}}else return;let g=new((jc(f))?Ia:Pa)(f,1);g.version=M;let x=a.get(m);if(x)n.remove(x);a.set(m,g)}function p(m){let f=a.get(m);if(f){let _=m.index;if(_!==null){if(f.version<_.version)d(m)}}else d(m);return a.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function mm(t,n,i){let s;function o(f){s=f}let a,c;function h(f){a=f.type,c=f.bytesPerElement}function u(f,_){t.drawElements(s,_,a,f*c),i.update(_,s,1)}function d(f,_,y){if(y===0)return;t.drawElementsInstanced(s,_,a,f*c,y),i.update(_,s,y)}function p(f,_,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,a,f,0,y);let g=0;for(let x=0;x<y;x++)g+=_[x];i.update(g,s,1)}function m(f,_,y,M){if(y===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f.length;x++)d(f[x]/c,_[x],M[x]);else{g.multiDrawElementsInstancedWEBGL(s,_,0,a,f,0,M,0,y);let x=0;for(let A=0;A<y;A++)x+=_[A]*M[A];i.update(x,s,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function gm(t){let n={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,c,h){switch(i.calls++,c){case t.TRIANGLES:i.triangles+=h*(a/3);break;case t.LINES:i.lines+=h*(a/2);break;case t.LINE_STRIP:i.lines+=h*(a-1);break;case t.LINE_LOOP:i.lines+=h*a;break;case t.POINTS:i.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:n,render:i,programs:null,autoReset:!0,reset:o,update:s}}function _m(t,n,i){let s=new WeakMap,o=new Rt;function a(c,h,u){let d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,f=s.get(h);if(f===void 0||f.count!==m){let T=function(){P.dispose(),s.delete(h),h.removeEventListener("dispose",T)};if(f!==void 0)f.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],v=0;if(_===!0)v=1;if(y===!0)v=2;if(M===!0)v=3;let w=h.attributes.position.count*v,N=1;if(w>n.maxTextureSize)N=Math.ceil(w/n.maxTextureSize),w=n.maxTextureSize;let C=new Float32Array(w*N*4*m),P=new Ra(C,w,N,m);P.type=1015,P.needsUpdate=!0;let V=v*4;for(let E=0;E<m;E++){let D=g[E],X=x[E],Z=A[E],J=w*N*4*E;for(let te=0;te<D.count;te++){let Q=te*V;if(_===!0)o.fromBufferAttribute(D,te),C[J+Q+0]=o.x,C[J+Q+1]=o.y,C[J+Q+2]=o.z,C[J+Q+3]=0;if(y===!0)o.fromBufferAttribute(X,te),C[J+Q+4]=o.x,C[J+Q+5]=o.y,C[J+Q+6]=o.z,C[J+Q+7]=0;if(M===!0)o.fromBufferAttribute(Z,te),C[J+Q+8]=o.x,C[J+Q+9]=o.y,C[J+Q+10]=o.z,C[J+Q+11]=Z.itemSize===4?o.w:1}}f={count:m,texture:P,size:new le(w,N)},s.set(h,f),h.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,i);else{let _=0;for(let M=0;M<d.length;M++)_+=d[M];let y=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",f.texture,i),u.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:a}}function xm(t,n,i,s){let o=new WeakMap;function a(u){let d=s.render.frame,p=u.geometry,m=n.get(u,p);if(o.get(m)!==d)n.update(m),o.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(o.get(u)!==d){if(i.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)i.update(u.instanceColor,t.ARRAY_BUFFER);o.set(u,d)}}if(u.isSkinnedMesh){let f=u.skeleton;if(o.get(f)!==d)f.update(),o.set(f,d)}return m}function c(){o=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),i.remove(d.instanceMatrix),d.instanceColor!==null)i.remove(d.instanceColor)}return{update:a,dispose:c}}class Oa extends Yt{constructor(t,n,i,s,o,a,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(i===void 0&&d===1026)i=1014;if(i===void 0&&d===1027)i=1020;super(null,s,o,a,c,h,d,i,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var ah=new Yt,Ql=new Oa(1,1),lh=new Ra,ch=new th,hh=new Fa,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function Ts(t,n,i){let s=t[0];if(s<=0||s>0)return t;let o=n*i,a=ec[o];if(a===void 0)a=new Float32Array(o),ec[o]=a;if(n!==0){s.toArray(a,0);for(let c=1,h=0;c!==n;++c)h+=i,t[c].toArray(a,h)}return a}function $t(t,n){if(t.length!==n.length)return!1;for(let i=0,s=t.length;i<s;i++)if(t[i]!==n[i])return!1;return!0}function jt(t,n){for(let i=0,s=n.length;i<s;i++)t[i]=n[i]}function fo(t,n){let i=tc[n];if(i===void 0)i=new Int32Array(n),tc[n]=i;for(let s=0;s!==n;++s)i[s]=t.allocateTextureUnit();return i}function ym(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1f(this.addr,n),i[0]=n}function vm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if($t(i,n))return;t.uniform2fv(this.addr,n),jt(i,n)}}function Mm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else if(n.r!==void 0){if(i[0]!==n.r||i[1]!==n.g||i[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),i[0]=n.r,i[1]=n.g,i[2]=n.b}else{if($t(i,n))return;t.uniform3fv(this.addr,n),jt(i,n)}}function bm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if($t(i,n))return;t.uniform4fv(this.addr,n),jt(i,n)}}function Sm(t,n){let i=this.cache,s=n.elements;if(s===void 0){if($t(i,n))return;t.uniformMatrix2fv(this.addr,!1,n),jt(i,n)}else{if($t(i,s))return;sc.set(s),t.uniformMatrix2fv(this.addr,!1,sc),jt(i,s)}}function Em(t,n){let i=this.cache,s=n.elements;if(s===void 0){if($t(i,n))return;t.uniformMatrix3fv(this.addr,!1,n),jt(i,n)}else{if($t(i,s))return;ic.set(s),t.uniformMatrix3fv(this.addr,!1,ic),jt(i,s)}}function Tm(t,n){let i=this.cache,s=n.elements;if(s===void 0){if($t(i,n))return;t.uniformMatrix4fv(this.addr,!1,n),jt(i,n)}else{if($t(i,s))return;nc.set(s),t.uniformMatrix4fv(this.addr,!1,nc),jt(i,s)}}function Am(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1i(this.addr,n),i[0]=n}function wm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if($t(i,n))return;t.uniform2iv(this.addr,n),jt(i,n)}}function Rm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else{if($t(i,n))return;t.uniform3iv(this.addr,n),jt(i,n)}}function Cm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if($t(i,n))return;t.uniform4iv(this.addr,n),jt(i,n)}}function Pm(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1ui(this.addr,n),i[0]=n}function Im(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if($t(i,n))return;t.uniform2uiv(this.addr,n),jt(i,n)}}function Lm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else{if($t(i,n))return;t.uniform3uiv(this.addr,n),jt(i,n)}}function Fm(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if($t(i,n))return;t.uniform4uiv(this.addr,n),jt(i,n)}}function Nm(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;let a;if(this.type===t.SAMPLER_2D_SHADOW)Ql.compareFunction=515,a=Ql;else a=ah;i.setTexture2D(n||a,o)}function Om(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTexture3D(n||ch,o)}function Dm(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTextureCube(n||hh,o)}function Um(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTexture2DArray(n||lh,o)}function Bm(t){switch(t){case 5126:return ym;case 35664:return vm;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return wm;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}function Hm(t,n){t.uniform1fv(this.addr,n)}function zm(t,n){let i=Ts(n,this.size,2);t.uniform2fv(this.addr,i)}function Gm(t,n){let i=Ts(n,this.size,3);t.uniform3fv(this.addr,i)}function km(t,n){let i=Ts(n,this.size,4);t.uniform4fv(this.addr,i)}function Wm(t,n){let i=Ts(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function Vm(t,n){let i=Ts(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function Xm(t,n){let i=Ts(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function qm(t,n){t.uniform1iv(this.addr,n)}function Ym(t,n){t.uniform2iv(this.addr,n)}function Km(t,n){t.uniform3iv(this.addr,n)}function Jm(t,n){t.uniform4iv(this.addr,n)}function Zm(t,n){t.uniform1uiv(this.addr,n)}function $m(t,n){t.uniform2uiv(this.addr,n)}function jm(t,n){t.uniform3uiv(this.addr,n)}function Qm(t,n){t.uniform4uiv(this.addr,n)}function e0(t,n,i){let s=this.cache,o=n.length,a=fo(i,o);if(!$t(s,a))t.uniform1iv(this.addr,a),jt(s,a);for(let c=0;c!==o;++c)i.setTexture2D(n[c]||ah,a[c])}function t0(t,n,i){let s=this.cache,o=n.length,a=fo(i,o);if(!$t(s,a))t.uniform1iv(this.addr,a),jt(s,a);for(let c=0;c!==o;++c)i.setTexture3D(n[c]||ch,a[c])}function n0(t,n,i){let s=this.cache,o=n.length,a=fo(i,o);if(!$t(s,a))t.uniform1iv(this.addr,a),jt(s,a);for(let c=0;c!==o;++c)i.setTextureCube(n[c]||hh,a[c])}function i0(t,n,i){let s=this.cache,o=n.length,a=fo(i,o);if(!$t(s,a))t.uniform1iv(this.addr,a),jt(s,a);for(let c=0;c!==o;++c)i.setTexture2DArray(n[c]||lh,a[c])}function s0(t){switch(t){case 5126:return Hm;case 35664:return zm;case 35665:return Gm;case 35666:return km;case 35674:return Wm;case 35675:return Vm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return Zm;case 36294:return $m;case 36295:return jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class uh{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Bm(n.type)}}class dh{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=s0(n.type)}}class fh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,n[c.id],i)}}}var ca=/(\w+)(\])?(\[|\.)?/g;function rc(t,n){t.seq.push(n),t.map[n.id]=n}function r0(t,n,i){let s=t.name,o=s.length;ca.lastIndex=0;while(!0){let a=ca.exec(s),c=ca.lastIndex,h=a[1],u=a[2]==="]",d=a[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===o){rc(i,d===void 0?new uh(h,t,n):new dh(h,t,n));break}else{let m=i.map[h];if(m===void 0)m=new fh(h),rc(i,m);i=m}}}class Js{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),a=t.getUniformLocation(n,o.name);r0(o,a,this)}}setValue(t,n,i,s){let o=this.map[n];if(o!==void 0)o.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];if(s!==void 0)this.setValue(t,i,s)}static upload(t,n,i,s){for(let o=0,a=n.length;o!==a;++o){let c=n[o],h=i[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];if(a.id in n)i.push(a)}return i}}function oc(t,n,i){let s=t.createShader(n);return t.shaderSource(s,i),t.compileShader(s),s}var o0=37297,a0=0;function l0(t,n){let i=t.split(`
`),s=[],o=Math.max(n-6,0),a=Math.min(n+6,i.length);for(let c=o;c<a;c++){let h=c+1;s.push(`${h===n?">":" "} ${h}: ${i[c]}`)}return s.join(`
`)}var ac=new ft;function c0(t){yt._getMatrix(ac,yt.workingColorSpace,t);let n=`mat3( ${ac.elements.map((i)=>i.toFixed(4))} )`;switch(yt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function lc(t,n,i){let s=t.getShaderParameter(n,t.COMPILE_STATUS),o=t.getShaderInfoLog(n).trim();if(s&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return i.toUpperCase()+`

`+o+`

`+l0(t.getShaderSource(n),c)}else return o}function h0(t,n){let i=c0(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function u0(t,n){let i;switch(n){case 1:i="Linear";break;case 2:i="Reinhard";break;case 3:i="Cineon";break;case 4:i="ACESFilmic";break;case 6:i="AgX";break;case 7:i="Neutral";break;case 5:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),i="Linear"}return"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Wr=new L;function d0(){yt.getLuminanceCoefficients(Wr);let t=Wr.x.toFixed(4),n=Wr.y.toFixed(4),i=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${i} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function f0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function p0(t){let n=[];for(let i in t){let s=t[i];if(s===!1)continue;n.push("#define "+i+" "+s)}return n.join(`
`)}function m0(t,n){let i={},s=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let a=t.getActiveAttrib(n,o),c=a.name,h=1;if(a.type===t.FLOAT_MAT2)h=2;if(a.type===t.FLOAT_MAT3)h=3;if(a.type===t.FLOAT_MAT4)h=4;i[c]={type:a.type,location:t.getAttribLocation(n,c),locationSize:h}}return i}function qs(t){return t!==""}function cc(t,n){let i=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function hc(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(t){return t.replace(g0,x0)}var _0=new Map;function x0(t,n){let i=mt[n];if(i===void 0){let s=_0.get(n);if(s!==void 0)i=mt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw Error("Can not resolve #include <"+n+">")}return ya(i)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(t){return t.replace(y0,v0)}function v0(t,n,i,s){let o="";for(let a=parseInt(n);a<parseInt(i);a++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function dc(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function M0(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function b0(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function S0(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function E0(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function T0(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let i=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function A0(t,n,i,s){let o=t.getContext(),{defines:a,vertexShader:c,fragmentShader:h}=i,u=M0(i),d=b0(i),p=S0(i),m=E0(i),f=T0(i),_=f0(i),y=p0(a),M=o.createProgram(),g,x,A=i.glslVersion?"#version "+i.glslVersion+`
`:"";if(i.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(qs).join(`
`),g.length>0)g+=`
`;if(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(qs).join(`
`),x.length>0)x+=`
`}else g=[dc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+u:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),x=[dc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+p:"",i.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+u:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==0?"#define TONE_MAPPING":"",i.toneMapping!==0?mt.tonemapping_pars_fragment:"",i.toneMapping!==0?u0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,h0("linearToOutputTexel",i.outputColorSpace),d0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qs).join(`
`);if(c=ya(c),c=cc(c,i),c=hc(c,i),h=ya(h),h=cc(h,i),h=hc(h,i),c=uc(c),h=uc(h),i.isRawShaderMaterial!==!0)A=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let v=A+g+c,w=A+x+h,N=oc(o,o.VERTEX_SHADER,v),C=oc(o,o.FRAGMENT_SHADER,w);if(o.attachShader(M,N),o.attachShader(M,C),i.index0AttributeName!==void 0)o.bindAttribLocation(M,0,i.index0AttributeName);else if(i.morphTargets===!0)o.bindAttribLocation(M,0,"position");o.linkProgram(M);function P(D){if(t.debug.checkShaderErrors){let X=o.getProgramInfoLog(M).trim(),Z=o.getShaderInfoLog(N).trim(),J=o.getShaderInfoLog(C).trim(),te=!0,Q=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(te=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(o,M,N,C);else{let ce=lc(o,N,"vertex"),K=lc(o,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ce+`
`+K)}else if(X!=="")console.warn("THREE.WebGLProgram: Program Info Log:",X);else if(Z===""||J==="")Q=!1;if(Q)D.diagnostics={runnable:te,programLog:X,vertexShader:{log:Z,prefix:g},fragmentShader:{log:J,prefix:x}}}o.deleteShader(N),o.deleteShader(C),V=new Js(o,M),T=m0(o,M)}let V;this.getUniforms=function(){if(V===void 0)P(this);return V};let T;this.getAttributes=function(){if(T===void 0)P(this);return T};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=o.getProgramParameter(M,o0);return E},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=a0++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=C,this}var w0=0;class ph{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:i}=t,s=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);if(a.has(s)===!1)a.add(s),s.usedTimes++;if(a.has(o)===!1)a.add(o),o.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let i of n)if(i.usedTimes--,i.usedTimes===0)this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);if(i===void 0)i=new Set,n.set(t,i);return i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);if(i===void 0)i=new mh(t),n.set(t,i);return i}}class mh{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}}function R0(t,n,i,s,o,a,c){let h=new Ca,u=new ph,d=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:f,precision:_}=o,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){if(d.add(T),T===0)return"uv";return`uv${T}`}function g(T,E,D,X,Z){let J=X.fog,te=Z.geometry,Q=T.isMeshStandardMaterial?X.environment:null,ce=(T.isMeshStandardMaterial?i:n).get(T.envMap||Q),K=!!ce&&ce.mapping===306?ce.image.height:null,be=y[T.type];if(T.precision!==null){if(_=o.getMaxPrecision(T.precision),_!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead.")}let Se=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Je=Se!==void 0?Se.length:0,ct=0;if(te.morphAttributes.position!==void 0)ct=1;if(te.morphAttributes.normal!==void 0)ct=2;if(te.morphAttributes.color!==void 0)ct=3;let B,q,ye,ue;if(be){let Tt=Xn[be];B=Tt.vertexShader,q=Tt.fragmentShader}else B=T.vertexShader,q=T.fragmentShader,u.update(T),ye=u.getVertexShaderID(T),ue=u.getFragmentShaderID(T);let de=t.getRenderTarget(),De=t.state.buffers.depth.getReversed(),Ye=Z.isInstancedMesh===!0,Ue=Z.isBatchedMesh===!0,j=!!T.map,_e=!!T.matcap,F=!!ce,Fe=!!T.aoMap,pe=!!T.lightMap,He=!!T.bumpMap,he=!!T.normalMap,Qe=!!T.displacementMap,ve=!!T.emissiveMap,Ne=!!T.metalnessMap,I=!!T.roughnessMap,b=T.anisotropy>0,k=T.clearcoat>0,re=T.dispersion>0,ae=T.iridescence>0,ee=T.sheen>0,Ze=T.transmission>0,Te=b&&!!T.anisotropyMap,Ie=k&&!!T.clearcoatMap,nt=k&&!!T.clearcoatNormalMap,xe=k&&!!T.clearcoatRoughnessMap,Ce=ae&&!!T.iridescenceMap,ot=ae&&!!T.iridescenceThicknessMap,Xe=ee&&!!T.sheenColorMap,ze=ee&&!!T.sheenRoughnessMap,st=!!T.specularMap,tt=!!T.specularColorMap,At=!!T.specularIntensityMap,H=Ze&&!!T.transmissionMap,me=Ze&&!!T.thicknessMap,se=!!T.gradientMap,oe=!!T.alphaMap,Le=T.alphaTest>0,Ae=!!T.alphaHash,at=!!T.extensions,Dt=0;if(T.toneMapped){if(de===null||de.isXRRenderTarget===!0)Dt=t.toneMapping}let Vt={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:B,fragmentShader:q,defines:T.defines,customVertexShaderID:ye,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:Ue,batchingColor:Ue&&Z._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,instancingMorph:Ye&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?t.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:"srgb-linear",alphaToCoverage:!!T.alphaToCoverage,map:j,matcap:_e,envMap:F,envMapMode:F&&ce.mapping,envMapCubeUVHeight:K,aoMap:Fe,lightMap:pe,bumpMap:He,normalMap:he,displacementMap:f&&Qe,emissiveMap:ve,normalMapObjectSpace:he&&T.normalMapType===1,normalMapTangentSpace:he&&T.normalMapType===0,metalnessMap:Ne,roughnessMap:I,anisotropy:b,anisotropyMap:Te,clearcoat:k,clearcoatMap:Ie,clearcoatNormalMap:nt,clearcoatRoughnessMap:xe,dispersion:re,iridescence:ae,iridescenceMap:Ce,iridescenceThicknessMap:ot,sheen:ee,sheenColorMap:Xe,sheenRoughnessMap:ze,specularMap:st,specularColorMap:tt,specularIntensityMap:At,transmission:Ze,transmissionMap:H,thicknessMap:me,gradientMap:se,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:oe,alphaTest:Le,alphaHash:Ae,combine:T.combine,mapUv:j&&M(T.map.channel),aoMapUv:Fe&&M(T.aoMap.channel),lightMapUv:pe&&M(T.lightMap.channel),bumpMapUv:He&&M(T.bumpMap.channel),normalMapUv:he&&M(T.normalMap.channel),displacementMapUv:Qe&&M(T.displacementMap.channel),emissiveMapUv:ve&&M(T.emissiveMap.channel),metalnessMapUv:Ne&&M(T.metalnessMap.channel),roughnessMapUv:I&&M(T.roughnessMap.channel),anisotropyMapUv:Te&&M(T.anisotropyMap.channel),clearcoatMapUv:Ie&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:nt&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:ze&&M(T.sheenRoughnessMap.channel),specularMapUv:st&&M(T.specularMap.channel),specularColorMapUv:tt&&M(T.specularColorMap.channel),specularIntensityMapUv:At&&M(T.specularIntensityMap.channel),transmissionMapUv:H&&M(T.transmissionMap.channel),thicknessMapUv:me&&M(T.thicknessMap.channel),alphaMapUv:oe&&M(T.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(he||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!te.attributes.uv&&(j||oe),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:De,skinning:Z.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:ct,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:Dt,decodeVideoTexture:j&&T.map.isVideoTexture===!0&&yt.getTransfer(T.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&yt.getTransfer(T.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:at&&T.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&T.extensions.multiDraw===!0||Ue)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Vt.vertexUv1s=d.has(1),Vt.vertexUv2s=d.has(2),Vt.vertexUv3s=d.has(3),d.clear(),Vt}function x(T){let E=[];if(T.shaderID)E.push(T.shaderID);else E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let D in T.defines)E.push(D),E.push(T.defines[D]);if(T.isRawShaderMaterial===!1)A(E,T),v(E,T),E.push(t.outputColorSpace);return E.push(T.customProgramCacheKey),E.join()}function A(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){if(h.disableAll(),E.supportsVertexTextures)h.enable(0);if(E.instancing)h.enable(1);if(E.instancingColor)h.enable(2);if(E.instancingMorph)h.enable(3);if(E.matcap)h.enable(4);if(E.envMap)h.enable(5);if(E.normalMapObjectSpace)h.enable(6);if(E.normalMapTangentSpace)h.enable(7);if(E.clearcoat)h.enable(8);if(E.iridescence)h.enable(9);if(E.alphaTest)h.enable(10);if(E.vertexColors)h.enable(11);if(E.vertexAlphas)h.enable(12);if(E.vertexUv1s)h.enable(13);if(E.vertexUv2s)h.enable(14);if(E.vertexUv3s)h.enable(15);if(E.vertexTangents)h.enable(16);if(E.anisotropy)h.enable(17);if(E.alphaHash)h.enable(18);if(E.batching)h.enable(19);if(E.dispersion)h.enable(20);if(E.batchingColor)h.enable(21);if(T.push(h.mask),h.disableAll(),E.fog)h.enable(0);if(E.useFog)h.enable(1);if(E.flatShading)h.enable(2);if(E.logarithmicDepthBuffer)h.enable(3);if(E.reverseDepthBuffer)h.enable(4);if(E.skinning)h.enable(5);if(E.morphTargets)h.enable(6);if(E.morphNormals)h.enable(7);if(E.morphColors)h.enable(8);if(E.premultipliedAlpha)h.enable(9);if(E.shadowMapEnabled)h.enable(10);if(E.doubleSided)h.enable(11);if(E.flipSided)h.enable(12);if(E.useDepthPacking)h.enable(13);if(E.dithering)h.enable(14);if(E.transmission)h.enable(15);if(E.sheen)h.enable(16);if(E.opaque)h.enable(17);if(E.pointsUvs)h.enable(18);if(E.decodeVideoTexture)h.enable(19);if(E.decodeVideoTextureEmissive)h.enable(20);if(E.alphaToCoverage)h.enable(21);T.push(h.mask)}function w(T){let E=y[T.type],D;if(E){let X=Xn[E];D=_d.clone(X.uniforms)}else D=T.uniforms;return D}function N(T,E){let D;for(let X=0,Z=p.length;X<Z;X++){let J=p[X];if(J.cacheKey===E){D=J,++D.usedTimes;break}}if(D===void 0)D=new A0(t,E,T,a),p.push(D);return D}function C(T){if(--T.usedTimes===0){let E=p.indexOf(T);p[E]=p[p.length-1],p.pop(),T.destroy()}}function P(T){u.remove(T)}function V(){u.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:w,acquireProgram:N,releaseProgram:C,releaseShaderCache:P,programs:p,dispose:V}}function C0(){let t=new WeakMap;function n(c){return t.has(c)}function i(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function s(c){t.delete(c)}function o(c,h,u){t.get(c)[h]=u}function a(){t=new WeakMap}return{has:n,get:i,remove:s,update:o,dispose:a}}function P0(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function fc(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function pc(){let t=[],n=0,i=[],s=[],o=[];function a(){n=0,i.length=0,s.length=0,o.length=0}function c(m,f,_,y,M,g){let x=t[n];if(x===void 0)x={id:m.id,object:m,geometry:f,material:_,groupOrder:y,renderOrder:m.renderOrder,z:M,group:g},t[n]=x;else x.id=m.id,x.object=m,x.geometry=f,x.material=_,x.groupOrder=y,x.renderOrder=m.renderOrder,x.z=M,x.group=g;return n++,x}function h(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)s.push(x);else if(_.transparent===!0)o.push(x);else i.push(x)}function u(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)s.unshift(x);else if(_.transparent===!0)o.unshift(x);else i.unshift(x)}function d(m,f){if(i.length>1)i.sort(m||P0);if(s.length>1)s.sort(f||fc);if(o.length>1)o.sort(f||fc)}function p(){for(let m=n,f=t.length;m<f;m++){let _=t[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:s,transparent:o,init:a,push:h,unshift:u,finish:p,sort:d}}function I0(){let t=new WeakMap;function n(s,o){let a=t.get(s),c;if(a===void 0)c=new pc,t.set(s,[c]);else if(o>=a.length)c=new pc,a.push(c);else c=a[o];return c}function i(){t=new WeakMap}return{get:n,dispose:i}}function L0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let i;switch(n.type){case"DirectionalLight":i={direction:new L,color:new We};break;case"SpotLight":i={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return t[n.id]=i,i}}}function F0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let i;switch(n.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=i,i}}}var N0=0;function O0(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function D0(t){let n=new L0,i=F0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new L);let o=new L,a=new it,c=new it;function h(d){let p=0,m=0,f=0;for(let T=0;T<9;T++)s.probe[T].set(0,0,0);let _=0,y=0,M=0,g=0,x=0,A=0,v=0,w=0,N=0,C=0,P=0;d.sort(O0);for(let T=0,E=d.length;T<E;T++){let D=d[T],{color:X,intensity:Z,distance:J}=D,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=X.r*Z,m+=X.g*Z,f+=X.b*Z;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(D.sh.coefficients[Q],Z);P++}else if(D.isDirectionalLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ce=D.shadow,K=i.get(D);K.shadowIntensity=ce.intensity,K.shadowBias=ce.bias,K.shadowNormalBias=ce.normalBias,K.shadowRadius=ce.radius,K.shadowMapSize=ce.mapSize,s.directionalShadow[_]=K,s.directionalShadowMap[_]=te,s.directionalShadowMatrix[_]=D.shadow.matrix,A++}s.directional[_]=Q,_++}else if(D.isSpotLight){let Q=n.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(X).multiplyScalar(Z),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,s.spot[M]=Q;let ce=D.shadow;if(D.map){if(s.spotLightMap[N]=D.map,N++,ce.updateMatrices(D),D.castShadow)C++}if(s.spotLightMatrix[M]=ce.matrix,D.castShadow){let K=i.get(D);K.shadowIntensity=ce.intensity,K.shadowBias=ce.bias,K.shadowNormalBias=ce.normalBias,K.shadowRadius=ce.radius,K.shadowMapSize=ce.mapSize,s.spotShadow[M]=K,s.spotShadowMap[M]=te,w++}M++}else if(D.isRectAreaLight){let Q=n.get(D);Q.color.copy(X).multiplyScalar(Z),Q.halfWidth.set(D.width*0.5,0,0),Q.halfHeight.set(0,D.height*0.5,0),s.rectArea[g]=Q,g++}else if(D.isPointLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let ce=D.shadow,K=i.get(D);K.shadowIntensity=ce.intensity,K.shadowBias=ce.bias,K.shadowNormalBias=ce.normalBias,K.shadowRadius=ce.radius,K.shadowMapSize=ce.mapSize,K.shadowCameraNear=ce.camera.near,K.shadowCameraFar=ce.camera.far,s.pointShadow[y]=K,s.pointShadowMap[y]=te,s.pointShadowMatrix[y]=D.shadow.matrix,v++}s.point[y]=Q,y++}else if(D.isHemisphereLight){let Q=n.get(D);Q.skyColor.copy(D.color).multiplyScalar(Z),Q.groundColor.copy(D.groundColor).multiplyScalar(Z),s.hemi[x]=Q,x++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)s.rectAreaLTC1=we.LTC_FLOAT_1,s.rectAreaLTC2=we.LTC_FLOAT_2;else s.rectAreaLTC1=we.LTC_HALF_1,s.rectAreaLTC2=we.LTC_HALF_2;s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=f;let V=s.hash;if(V.directionalLength!==_||V.pointLength!==y||V.spotLength!==M||V.rectAreaLength!==g||V.hemiLength!==x||V.numDirectionalShadows!==A||V.numPointShadows!==v||V.numSpotShadows!==w||V.numSpotMaps!==N||V.numLightProbes!==P)s.directional.length=_,s.spot.length=M,s.rectArea.length=g,s.point.length=y,s.hemi.length=x,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=v,s.pointShadowMap.length=v,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=v,s.spotLightMatrix.length=w+N-C,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=P,V.directionalLength=_,V.pointLength=y,V.spotLength=M,V.rectAreaLength=g,V.hemiLength=x,V.numDirectionalShadows=A,V.numPointShadows=v,V.numSpotShadows=w,V.numSpotMaps=N,V.numLightProbes=P,s.version=N0++}function u(d,p){let m=0,f=0,_=0,y=0,M=0,g=p.matrixWorldInverse;for(let x=0,A=d.length;x<A;x++){let v=d[x];if(v.isDirectionalLight){let w=s.directional[m];w.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),m++}else if(v.isSpotLight){let w=s.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),_++}else if(v.isRectAreaLight){let w=s.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),c.identity(),a.copy(v.matrixWorld),a.premultiply(g),c.extractRotation(a),w.halfWidth.set(v.width*0.5,0,0),w.halfHeight.set(0,v.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),y++}else if(v.isPointLight){let w=s.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=s.hemi[M];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),M++}}}return{setup:h,setupView:u,state:s}}function mc(t){let n=new D0(t),i=[],s=[];function o(p){d.camera=p,i.length=0,s.length=0}function a(p){i.push(p)}function c(p){s.push(p)}function h(){n.setup(i)}function u(p){n.setupView(i,p)}let d={lightsArray:i,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:c}}function U0(t){let n=new WeakMap;function i(o,a=0){let c=n.get(o),h;if(c===void 0)h=new mc(t),n.set(o,[h]);else if(a>=c.length)h=new mc(t),c.push(h);else h=c[a];return h}function s(){n=new WeakMap}return{get:i,dispose:s}}class gh extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _h extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function z0(t,n,i){let s=new uo,o=new le,a=new le,c=new Rt,h=new gh({depthPacking:3201}),u=new _h,d={},p=i.maxTextureSize,m={[0]:1,[1]:0,[2]:2},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:B0,fragmentShader:H0}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let y=new Ot;y.setAttribute("position",new Ut(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new fe(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(C,P,V){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(C.length===0)return;let T=t.getRenderTarget(),E=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),X=t.state;X.setBlending(0),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Z=x!==3&&this.type===3,J=x===3&&this.type!==3;for(let te=0,Q=C.length;te<Q;te++){let ce=C[te],K=ce.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);let be=K.getFrameExtents();if(o.multiply(be),a.copy(K.mapSize),o.x>p||o.y>p){if(o.x>p)a.x=Math.floor(p/be.x),o.x=a.x*be.x,K.mapSize.x=a.x;if(o.y>p)a.y=Math.floor(p/be.y),o.y=a.y*be.y,K.mapSize.y=a.y}if(K.map===null||Z===!0||J===!0){let Je=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(K.map!==null)K.map.dispose();K.map=new gi(o.x,o.y,Je),K.map.texture.name=ce.name+".shadowMap",K.camera.updateProjectionMatrix()}t.setRenderTarget(K.map),t.clear();let Se=K.getViewportCount();for(let Je=0;Je<Se;Je++){let ct=K.getViewport(Je);c.set(a.x*ct.x,a.y*ct.y,a.x*ct.z,a.y*ct.w),X.viewport(c),K.updateMatrices(ce,Je),s=K.getFrustum(),w(P,V,K.camera,ce,this.type)}if(K.isPointLightShadow!==!0&&this.type===3)A(K,V);K.needsUpdate=!1}x=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,D)};function A(C,P){let V=n.update(M);if(f.defines.VSM_SAMPLES!==C.blurSamples)f.defines.VSM_SAMPLES=C.blurSamples,_.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new gi(o.x,o.y);f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,V,f,M,null),_.uniforms.shadow_pass.value=C.mapPass.texture,_.uniforms.resolution.value=C.mapSize,_.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,V,_,M,null)}function v(C,P,V,T){let E=null,D=V.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)E=D;else if(E=V.isPointLight===!0?u:h,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let X=E.uuid,Z=P.uuid,J=d[X];if(J===void 0)J={},d[X]=J;let te=J[Z];if(te===void 0)te=E.clone(),J[Z]=te,P.addEventListener("dispose",N);E=te}if(E.visible=P.visible,E.wireframe=P.wireframe,T===3)E.side=P.shadowSide!==null?P.shadowSide:P.side;else E.side=P.shadowSide!==null?P.shadowSide:m[P.side];if(E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,V.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let X=t.properties.get(E);X.light=V}return E}function w(C,P,V,T,E){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&E===3)&&(!C.frustumCulled||s.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld);let Z=n.update(C),J=C.material;if(Array.isArray(J)){let te=Z.groups;for(let Q=0,ce=te.length;Q<ce;Q++){let K=te[Q],be=J[K.materialIndex];if(be&&be.visible){let Se=v(C,be,T,E);C.onBeforeShadow(t,C,P,V,Z,Se,K),t.renderBufferDirect(V,null,Z,Se,C,K),C.onAfterShadow(t,C,P,V,Z,Se,K)}}}else if(J.visible){let te=v(C,J,T,E);C.onBeforeShadow(t,C,P,V,Z,te,null),t.renderBufferDirect(V,null,Z,te,C,null),C.onAfterShadow(t,C,P,V,Z,te,null)}}}let X=C.children;for(let Z=0,J=X.length;Z<J;Z++)w(X[Z],P,V,T,E)}function N(C){C.target.removeEventListener("dispose",N);for(let V in d){let T=d[V],E=C.target.uuid;if(E in T)T[E].dispose(),delete T[E]}}}var G0={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function k0(t,n){function i(){let H=!1,me=new Rt,se=null,oe=new Rt(0,0,0,0);return{setMask:function(Le){if(se!==Le&&!H)t.colorMask(Le,Le,Le,Le),se=Le},setLocked:function(Le){H=Le},setClear:function(Le,Ae,at,Dt,Vt){if(Vt===!0)Le*=Dt,Ae*=Dt,at*=Dt;if(me.set(Le,Ae,at,Dt),oe.equals(me)===!1)t.clearColor(Le,Ae,at,Dt),oe.copy(me)},reset:function(){H=!1,se=null,oe.set(-1,0,0,0)}}}function s(){let H=!1,me=!1,se=null,oe=null,Le=null;return{setReversed:function(Ae){if(me!==Ae){let at=n.get("EXT_clip_control");if(me)at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT);else at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Le;Le=null,this.setClear(Dt)}me=Ae},getReversed:function(){return me},setTest:function(Ae){if(Ae)de(t.DEPTH_TEST);else De(t.DEPTH_TEST)},setMask:function(Ae){if(se!==Ae&&!H)t.depthMask(Ae),se=Ae},setFunc:function(Ae){if(me)Ae=G0[Ae];if(oe!==Ae){switch(Ae){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=Ae}},setLocked:function(Ae){H=Ae},setClear:function(Ae){if(Le!==Ae){if(me)Ae=1-Ae;t.clearDepth(Ae),Le=Ae}},reset:function(){H=!1,se=null,oe=null,Le=null,me=!1}}}function o(){let H=!1,me=null,se=null,oe=null,Le=null,Ae=null,at=null,Dt=null,Vt=null;return{setTest:function(Tt){if(!H)if(Tt)de(t.STENCIL_TEST);else De(t.STENCIL_TEST)},setMask:function(Tt){if(me!==Tt&&!H)t.stencilMask(Tt),me=Tt},setFunc:function(Tt,Bt,pn){if(se!==Tt||oe!==Bt||Le!==pn)t.stencilFunc(Tt,Bt,pn),se=Tt,oe=Bt,Le=pn},setOp:function(Tt,Bt,pn){if(Ae!==Tt||at!==Bt||Dt!==pn)t.stencilOp(Tt,Bt,pn),Ae=Tt,at=Bt,Dt=pn},setLocked:function(Tt){H=Tt},setClear:function(Tt){if(Vt!==Tt)t.clearStencil(Tt),Vt=Tt},reset:function(){H=!1,me=null,se=null,oe=null,Le=null,Ae=null,at=null,Dt=null,Vt=null}}}let a=new i,c=new s,h=new o,u=new WeakMap,d=new WeakMap,p={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,N=null,C=null,P=new We(0,0,0),V=0,T=!1,E=null,D=null,X=null,Z=null,J=null,te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ce=0,K=t.getParameter(t.VERSION);if(K.indexOf("WebGL")!==-1)ce=parseFloat(/^WebGL (\d)/.exec(K)[1]),Q=ce>=1;else if(K.indexOf("OpenGL ES")!==-1)ce=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Q=ce>=2;let be=null,Se={},Je=t.getParameter(t.SCISSOR_BOX),ct=t.getParameter(t.VIEWPORT),B=new Rt().fromArray(Je),q=new Rt().fromArray(ct);function ye(H,me,se,oe){let Le=new Uint8Array(4),Ae=t.createTexture();t.bindTexture(H,Ae),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let at=0;at<se;at++)if(H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY)t.texImage3D(me,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,Le);else t.texImage2D(me+at,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Le);return Ae}let ue={};ue[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),de(t.DEPTH_TEST),c.setFunc(3),He(!1),he(1),de(t.CULL_FACE),Fe(0);function de(H){if(p[H]!==!0)t.enable(H),p[H]=!0}function De(H){if(p[H]!==!1)t.disable(H),p[H]=!1}function Ye(H,me){if(m[H]!==me){if(t.bindFramebuffer(H,me),m[H]=me,H===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=me;if(H===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=me;return!0}return!1}function Ue(H,me){let se=_,oe=!1;if(H){if(se=f.get(me),se===void 0)se=[],f.set(me,se);let Le=H.textures;if(se.length!==Le.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Ae=0,at=Le.length;Ae<at;Ae++)se[Ae]=t.COLOR_ATTACHMENT0+Ae;se.length=Le.length,oe=!0}}else if(se[0]!==t.BACK)se[0]=t.BACK,oe=!0;if(oe)t.drawBuffers(se)}function j(H){if(y!==H)return t.useProgram(H),y=H,!0;return!1}let _e={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};_e[103]=t.MIN,_e[104]=t.MAX;let F={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Fe(H,me,se,oe,Le,Ae,at,Dt,Vt,Tt){if(H===0){if(M===!0)De(t.BLEND),M=!1;return}if(M===!1)de(t.BLEND),M=!0;if(H!==5){if(H!==g||Tt!==T){if(x!==100||w!==100)t.blendEquation(t.FUNC_ADD),x=100,w=100;if(Tt)switch(H){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,v=null,N=null,C=null,P.set(0,0,0),V=0,g=H,T=Tt}return}if(Le=Le||me,Ae=Ae||se,at=at||oe,me!==x||Le!==w)t.blendEquationSeparate(_e[me],_e[Le]),x=me,w=Le;if(se!==A||oe!==v||Ae!==N||at!==C)t.blendFuncSeparate(F[se],F[oe],F[Ae],F[at]),A=se,v=oe,N=Ae,C=at;if(Dt.equals(P)===!1||Vt!==V)t.blendColor(Dt.r,Dt.g,Dt.b,Vt),P.copy(Dt),V=Vt;g=H,T=!1}function pe(H,me){H.side===2?De(t.CULL_FACE):de(t.CULL_FACE);let se=H.side===1;if(me)se=!se;He(se),H.blending===1&&H.transparent===!1?Fe(0):Fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let oe=H.stencilWrite;if(h.setTest(oe),oe)h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass);ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?de(t.SAMPLE_ALPHA_TO_COVERAGE):De(t.SAMPLE_ALPHA_TO_COVERAGE)}function He(H){if(E!==H){if(H)t.frontFace(t.CW);else t.frontFace(t.CCW);E=H}}function he(H){if(H!==0){if(de(t.CULL_FACE),H!==D)if(H===1)t.cullFace(t.BACK);else if(H===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else De(t.CULL_FACE);D=H}function Qe(H){if(H!==X){if(Q)t.lineWidth(H);X=H}}function ve(H,me,se){if(H){if(de(t.POLYGON_OFFSET_FILL),Z!==me||J!==se)t.polygonOffset(me,se),Z=me,J=se}else De(t.POLYGON_OFFSET_FILL)}function Ne(H){if(H)de(t.SCISSOR_TEST);else De(t.SCISSOR_TEST)}function I(H){if(H===void 0)H=t.TEXTURE0+te-1;if(be!==H)t.activeTexture(H),be=H}function b(H,me,se){if(se===void 0)if(be===null)se=t.TEXTURE0+te-1;else se=be;let oe=Se[se];if(oe===void 0)oe={type:void 0,texture:void 0},Se[se]=oe;if(oe.type!==H||oe.texture!==me){if(be!==se)t.activeTexture(se),be=se;t.bindTexture(H,me||ue[H]),oe.type=H,oe.texture=me}}function k(){let H=Se[be];if(H!==void 0&&H.type!==void 0)t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0}function re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{t.texSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ze(){try{t.texSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{t.texStorage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{t.texStorage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{t.texImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{t.texImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(H){if(B.equals(H)===!1)t.scissor(H.x,H.y,H.z,H.w),B.copy(H)}function ze(H){if(q.equals(H)===!1)t.viewport(H.x,H.y,H.z,H.w),q.copy(H)}function st(H,me){let se=d.get(me);if(se===void 0)se=new WeakMap,d.set(me,se);let oe=se.get(H);if(oe===void 0)oe=t.getUniformBlockIndex(me,H.name),se.set(H,oe)}function tt(H,me){let oe=d.get(me).get(H);if(u.get(me)!==oe)t.uniformBlockBinding(me,oe,H.__bindingPointIndex),u.set(me,oe)}function At(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},be=null,Se={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,N=null,C=null,P=new We(0,0,0),V=0,T=!1,E=null,D=null,X=null,Z=null,J=null,B.set(0,0,t.canvas.width,t.canvas.height),q.set(0,0,t.canvas.width,t.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:de,disable:De,bindFramebuffer:Ye,drawBuffers:Ue,useProgram:j,setBlending:Fe,setMaterial:pe,setFlipSided:He,setCullFace:he,setLineWidth:Qe,setPolygonOffset:ve,setScissorTest:Ne,activeTexture:I,bindTexture:b,unbindTexture:k,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:Ce,texImage3D:ot,updateUBOMapping:st,uniformBlockBinding:tt,texStorage2D:nt,texStorage3D:xe,texSubImage2D:ee,texSubImage3D:Ze,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ie,scissor:Xe,viewport:ze,reset:At}}function gc(t,n,i,s){let o=W0(s);switch(i){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/o.components*o.byteLength;case 1029:return t*n/o.components*o.byteLength;case 1030:return t*n*2/o.components*o.byteLength;case 1031:return t*n*2/o.components*o.byteLength;case 1022:return t*n*3/o.components*o.byteLength;case 1023:return t*n*4/o.components*o.byteLength;case 1033:return t*n*4/o.components*o.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function W0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function V0(t,n,i,s,o,a,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new le,p=new WeakMap,m,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function y(I,b){return _?new OffscreenCanvas(I,b):Qs("canvas")}function M(I,b,k){let re=1,ae=Ne(I);if(ae.width>k||ae.height>k)re=k/Math.max(ae.width,ae.height);if(re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(re*ae.width),Ze=Math.floor(re*ae.height);if(m===void 0)m=y(ee,Ze);let Te=b?y(ee,Ze):m;return Te.width=ee,Te.height=Ze,Te.getContext("2d").drawImage(I,0,0,ee,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ze+")."),Te}else{if("data"in I)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return I}return I}function g(I){return I.generateMipmaps}function x(I){t.generateMipmap(I)}function A(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function v(I,b,k,re,ae=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=b;if(b===t.RED){if(k===t.FLOAT)ee=t.R32F;if(k===t.HALF_FLOAT)ee=t.R16F;if(k===t.UNSIGNED_BYTE)ee=t.R8}if(b===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.R8UI;if(k===t.UNSIGNED_SHORT)ee=t.R16UI;if(k===t.UNSIGNED_INT)ee=t.R32UI;if(k===t.BYTE)ee=t.R8I;if(k===t.SHORT)ee=t.R16I;if(k===t.INT)ee=t.R32I}if(b===t.RG){if(k===t.FLOAT)ee=t.RG32F;if(k===t.HALF_FLOAT)ee=t.RG16F;if(k===t.UNSIGNED_BYTE)ee=t.RG8}if(b===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RG8UI;if(k===t.UNSIGNED_SHORT)ee=t.RG16UI;if(k===t.UNSIGNED_INT)ee=t.RG32UI;if(k===t.BYTE)ee=t.RG8I;if(k===t.SHORT)ee=t.RG16I;if(k===t.INT)ee=t.RG32I}if(b===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGB8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGB16UI;if(k===t.UNSIGNED_INT)ee=t.RGB32UI;if(k===t.BYTE)ee=t.RGB8I;if(k===t.SHORT)ee=t.RGB16I;if(k===t.INT)ee=t.RGB32I}if(b===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGBA16UI;if(k===t.UNSIGNED_INT)ee=t.RGBA32UI;if(k===t.BYTE)ee=t.RGBA8I;if(k===t.SHORT)ee=t.RGBA16I;if(k===t.INT)ee=t.RGBA32I}if(b===t.RGB){if(k===t.UNSIGNED_INT_5_9_9_9_REV)ee=t.RGB9_E5}if(b===t.RGBA){let Ze=ae?"linear":yt.getTransfer(re);if(k===t.FLOAT)ee=t.RGBA32F;if(k===t.HALF_FLOAT)ee=t.RGBA16F;if(k===t.UNSIGNED_BYTE)ee=Ze==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT_4_4_4_4)ee=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)ee=t.RGB5_A1}if(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)n.get("EXT_color_buffer_float");return ee}function w(I,b){let k;if(I){if(b===null||b===1014||b===1020)k=t.DEPTH24_STENCIL8;else if(b===1015)k=t.DEPTH32F_STENCIL8;else if(b===1012)k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===1014||b===1020)k=t.DEPTH_COMPONENT24;else if(b===1015)k=t.DEPTH_COMPONENT32F;else if(b===1012)k=t.DEPTH_COMPONENT16;return k}function N(I,b){if(g(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006)return Math.log2(Math.max(b.width,b.height))+1;else if(I.mipmaps!==void 0&&I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return b.mipmaps.length;else return 1}function C(I){let b=I.target;if(b.removeEventListener("dispose",C),V(b),b.isVideoTexture)p.delete(b)}function P(I){let b=I.target;b.removeEventListener("dispose",P),E(b)}function V(I){let b=s.get(I);if(b.__webglInit===void 0)return;let k=I.source,re=f.get(k);if(re){let ae=re[b.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)T(I);if(Object.keys(re).length===0)f.delete(k)}s.remove(I)}function T(I){let b=s.get(I);t.deleteTexture(b.__webglTexture);let k=I.source,re=f.get(k);delete re[b.__cacheKey],c.memory.textures--}function E(I){let b=s.get(I);if(I.depthTexture)I.depthTexture.dispose(),s.remove(I.depthTexture);if(I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ae=0;ae<b.__webglFramebuffer[re].length;ae++)t.deleteFramebuffer(b.__webglFramebuffer[re][ae]);else t.deleteFramebuffer(b.__webglFramebuffer[re]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)t.deleteFramebuffer(b.__webglFramebuffer[re]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let re=0;re<b.__webglColorRenderbuffer.length;re++)if(b.__webglColorRenderbuffer[re])t.deleteRenderbuffer(b.__webglColorRenderbuffer[re])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=I.textures;for(let re=0,ae=k.length;re<ae;re++){let ee=s.get(k[re]);if(ee.__webglTexture)t.deleteTexture(ee.__webglTexture),c.memory.textures--;s.remove(k[re])}s.remove(I)}let D=0;function X(){D=0}function Z(){let I=D;if(I>=o.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures);return D+=1,I}function J(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function te(I,b){let k=s.get(I);if(I.isVideoTexture)Qe(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,I,b);return}}i.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+b)}function Q(I,b){let k=s.get(I);if(I.version>0&&k.__version!==I.version){q(k,I,b);return}i.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+b)}function ce(I,b){let k=s.get(I);if(I.version>0&&k.__version!==I.version){q(k,I,b);return}i.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+b)}function K(I,b){let k=s.get(I);if(I.version>0&&k.__version!==I.version){ye(k,I,b);return}i.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+b)}let be={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Se={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Je={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function ct(I,b){if(b.type===1015&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(I,t.TEXTURE_WRAP_S,be[b.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,be[b.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,be[b.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,Se[b.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Se[b.minFilter]),b.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Je[b.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003)return;if(b.minFilter!==1005&&b.minFilter!==1008)return;if(b.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");t.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function B(I,b){let k=!1;if(I.__webglInit===void 0)I.__webglInit=!0,b.addEventListener("dispose",C);let re=b.source,ae=f.get(re);if(ae===void 0)ae={},f.set(re,ae);let ee=J(b);if(ee!==I.__cacheKey){if(ae[ee]===void 0)ae[ee]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,k=!0;ae[ee].usedTimes++;let Ze=ae[I.__cacheKey];if(Ze!==void 0){if(ae[I.__cacheKey].usedTimes--,Ze.usedTimes===0)T(b)}I.__cacheKey=ee,I.__webglTexture=ae[ee].texture}return k}function q(I,b,k){let re=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)re=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)re=t.TEXTURE_3D;let ae=B(I,b),ee=b.source;i.bindTexture(re,I.__webglTexture,t.TEXTURE0+k);let Ze=s.get(ee);if(ee.version!==Ze.__version||ae===!0){i.activeTexture(t.TEXTURE0+k);let Te=yt.getPrimaries(yt.workingColorSpace),Ie=b.colorSpace===""?null:yt.getPrimaries(b.colorSpace),nt=b.colorSpace===""||Te===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xe=M(b.image,!1,o.maxTextureSize);xe=ve(b,xe);let Ce=a.convert(b.format,b.colorSpace),ot=a.convert(b.type),Xe=v(b.internalFormat,Ce,ot,b.colorSpace,b.isVideoTexture);ct(re,b);let ze,st=b.mipmaps,tt=b.isVideoTexture!==!0,At=Ze.__version===void 0||ae===!0,H=ee.dataReady,me=N(b,xe);if(b.isDepthTexture){if(Xe=w(b.format===1027,b.type),At)if(tt)i.texStorage2D(t.TEXTURE_2D,1,Xe,xe.width,xe.height);else i.texImage2D(t.TEXTURE_2D,0,Xe,xe.width,xe.height,0,Ce,ot,null)}else if(b.isDataTexture)if(st.length>0){if(tt&&At)i.texStorage2D(t.TEXTURE_2D,me,Xe,st[0].width,st[0].height);for(let se=0,oe=st.length;se<oe;se++)if(ze=st[se],tt){if(H)i.texSubImage2D(t.TEXTURE_2D,se,0,0,ze.width,ze.height,Ce,ot,ze.data)}else i.texImage2D(t.TEXTURE_2D,se,Xe,ze.width,ze.height,0,Ce,ot,ze.data);b.generateMipmaps=!1}else if(tt){if(At)i.texStorage2D(t.TEXTURE_2D,me,Xe,xe.width,xe.height);if(H)i.texSubImage2D(t.TEXTURE_2D,0,0,0,xe.width,xe.height,Ce,ot,xe.data)}else i.texImage2D(t.TEXTURE_2D,0,Xe,xe.width,xe.height,0,Ce,ot,xe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(tt&&At)i.texStorage3D(t.TEXTURE_2D_ARRAY,me,Xe,st[0].width,st[0].height,xe.depth);for(let se=0,oe=st.length;se<oe;se++)if(ze=st[se],b.format!==1023)if(Ce!==null)if(tt){if(H)if(b.layerUpdates.size>0){let Le=gc(ze.width,ze.height,b.format,b.type);for(let Ae of b.layerUpdates){let at=ze.data.subarray(Ae*Le/ze.data.BYTES_PER_ELEMENT,(Ae+1)*Le/ze.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Ae,ze.width,ze.height,1,Ce,at)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,xe.depth,Ce,ze.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,Xe,ze.width,ze.height,xe.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(tt){if(H)i.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,xe.depth,Ce,ot,ze.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,se,Xe,ze.width,ze.height,xe.depth,0,Ce,ot,ze.data)}else{if(tt&&At)i.texStorage2D(t.TEXTURE_2D,me,Xe,st[0].width,st[0].height);for(let se=0,oe=st.length;se<oe;se++)if(ze=st[se],b.format!==1023)if(Ce!==null)if(tt){if(H)i.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,ze.width,ze.height,Ce,ze.data)}else i.compressedTexImage2D(t.TEXTURE_2D,se,Xe,ze.width,ze.height,0,ze.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(tt){if(H)i.texSubImage2D(t.TEXTURE_2D,se,0,0,ze.width,ze.height,Ce,ot,ze.data)}else i.texImage2D(t.TEXTURE_2D,se,Xe,ze.width,ze.height,0,Ce,ot,ze.data)}else if(b.isDataArrayTexture)if(tt){if(At)i.texStorage3D(t.TEXTURE_2D_ARRAY,me,Xe,xe.width,xe.height,xe.depth);if(H)if(b.layerUpdates.size>0){let se=gc(xe.width,xe.height,b.format,b.type);for(let oe of b.layerUpdates){let Le=xe.data.subarray(oe*se/xe.data.BYTES_PER_ELEMENT,(oe+1)*se/xe.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,xe.width,xe.height,1,Ce,ot,Le)}b.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,ot,xe.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Xe,xe.width,xe.height,xe.depth,0,Ce,ot,xe.data);else if(b.isData3DTexture)if(tt){if(At)i.texStorage3D(t.TEXTURE_3D,me,Xe,xe.width,xe.height,xe.depth);if(H)i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,ot,xe.data)}else i.texImage3D(t.TEXTURE_3D,0,Xe,xe.width,xe.height,xe.depth,0,Ce,ot,xe.data);else if(b.isFramebufferTexture){if(At)if(tt)i.texStorage2D(t.TEXTURE_2D,me,Xe,xe.width,xe.height);else{let se=xe.width,oe=xe.height;for(let Le=0;Le<me;Le++)i.texImage2D(t.TEXTURE_2D,Le,Xe,se,oe,0,Ce,ot,null),se>>=1,oe>>=1}}else if(st.length>0){if(tt&&At){let se=Ne(st[0]);i.texStorage2D(t.TEXTURE_2D,me,Xe,se.width,se.height)}for(let se=0,oe=st.length;se<oe;se++)if(ze=st[se],tt){if(H)i.texSubImage2D(t.TEXTURE_2D,se,0,0,Ce,ot,ze)}else i.texImage2D(t.TEXTURE_2D,se,Xe,Ce,ot,ze);b.generateMipmaps=!1}else if(tt){if(At){let se=Ne(xe);i.texStorage2D(t.TEXTURE_2D,me,Xe,se.width,se.height)}if(H)i.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce,ot,xe)}else i.texImage2D(t.TEXTURE_2D,0,Xe,Ce,ot,xe);if(g(b))x(re);if(Ze.__version=ee.version,b.onUpdate)b.onUpdate(b)}I.__version=b.version}function ye(I,b,k){if(b.image.length!==6)return;let re=B(I,b),ae=b.source;i.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+k);let ee=s.get(ae);if(ae.version!==ee.__version||re===!0){i.activeTexture(t.TEXTURE0+k);let Ze=yt.getPrimaries(yt.workingColorSpace),Te=b.colorSpace===""?null:yt.getPrimaries(b.colorSpace),Ie=b.colorSpace===""||Ze===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let nt=b.isCompressedTexture||b.image[0].isCompressedTexture,xe=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let oe=0;oe<6;oe++){if(!nt&&!xe)Ce[oe]=M(b.image[oe],!0,o.maxCubemapSize);else Ce[oe]=xe?b.image[oe].image:b.image[oe];Ce[oe]=ve(b,Ce[oe])}let ot=Ce[0],Xe=a.convert(b.format,b.colorSpace),ze=a.convert(b.type),st=v(b.internalFormat,Xe,ze,b.colorSpace),tt=b.isVideoTexture!==!0,At=ee.__version===void 0||re===!0,H=ae.dataReady,me=N(b,ot);ct(t.TEXTURE_CUBE_MAP,b);let se;if(nt){if(tt&&At)i.texStorage2D(t.TEXTURE_CUBE_MAP,me,st,ot.width,ot.height);for(let oe=0;oe<6;oe++){se=Ce[oe].mipmaps;for(let Le=0;Le<se.length;Le++){let Ae=se[Le];if(b.format!==1023)if(Xe!==null)if(tt){if(H)i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ae.width,Ae.height,Xe,Ae.data)}else i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,st,Ae.width,Ae.height,0,Ae.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(tt){if(H)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ae.width,Ae.height,Xe,ze,Ae.data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,st,Ae.width,Ae.height,0,Xe,ze,Ae.data)}}}else{if(se=b.mipmaps,tt&&At){if(se.length>0)me++;let oe=Ne(Ce[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,me,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(xe){if(tt){if(H)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ce[oe].width,Ce[oe].height,Xe,ze,Ce[oe].data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Ce[oe].width,Ce[oe].height,0,Xe,ze,Ce[oe].data);for(let Le=0;Le<se.length;Le++){let at=se[Le].image[oe].image;if(tt){if(H)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,at.width,at.height,Xe,ze,at.data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,st,at.width,at.height,0,Xe,ze,at.data)}}else{if(tt){if(H)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Xe,ze,Ce[oe])}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Xe,ze,Ce[oe]);for(let Le=0;Le<se.length;Le++){let Ae=se[Le];if(tt){if(H)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Xe,ze,Ae.image[oe])}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,st,Xe,ze,Ae.image[oe])}}}if(g(b))x(t.TEXTURE_CUBE_MAP);if(ee.__version=ae.version,b.onUpdate)b.onUpdate(b)}I.__version=b.version}function ue(I,b,k,re,ae,ee){let Ze=a.convert(k.format,k.colorSpace),Te=a.convert(k.type),Ie=v(k.internalFormat,Ze,Te,k.colorSpace),nt=s.get(b),xe=s.get(k);if(xe.__renderTarget=b,!nt.__hasExternalTextures){let Ce=Math.max(1,b.width>>ee),ot=Math.max(1,b.height>>ee);if(ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY)i.texImage3D(ae,ee,Ie,Ce,ot,b.depth,0,Ze,Te,null);else i.texImage2D(ae,ee,Ie,Ce,ot,0,Ze,Te,null)}if(i.bindFramebuffer(t.FRAMEBUFFER,I),he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ae,xe.__webglTexture,0,He(b));else if(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,re,ae,xe.__webglTexture,ee);i.bindFramebuffer(t.FRAMEBUFFER,null)}function de(I,b,k){if(t.bindRenderbuffer(t.RENDERBUFFER,I),b.depthBuffer){let re=b.depthTexture,ae=re&&re.isDepthTexture?re.type:null,ee=w(b.stencilBuffer,ae),Ze=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=He(b);if(he(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,ee,b.width,b.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,ee,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ze,t.RENDERBUFFER,I)}else{let re=b.textures;for(let ae=0;ae<re.length;ae++){let ee=re[ae],Ze=a.convert(ee.format,ee.colorSpace),Te=a.convert(ee.type),Ie=v(ee.internalFormat,Ze,Te,ee.colorSpace),nt=He(b);if(k&&he(b)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,nt,Ie,b.width,b.height);else if(he(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt,Ie,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,Ie,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function De(I,b){if(b&&b.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(t.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=s.get(b.depthTexture);if(re.__renderTarget=b,!re.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0;te(b.depthTexture,0);let ae=re.__webglTexture,ee=He(b);if(b.depthTexture.format===1026)if(he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(b.depthTexture.format===1027)if(he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw Error("Unknown depthTexture format")}function Ye(I){let b=s.get(I),k=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(re){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ae)};re.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=re}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,I)}else if(k){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),de(b.__webglDepthbuffer[re],I,!1);else{let ae=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ee)}}else if(i.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),de(b.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,ae)}i.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(I,b,k){let re=s.get(I);if(b!==void 0)ue(re.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)Ye(I)}function j(I){let b=I.texture,k=s.get(I),re=s.get(b);I.addEventListener("dispose",P);let ae=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Ze=ae.length>1;if(!Ze){if(re.__webglTexture===void 0)re.__webglTexture=t.createTexture();re.__version=b.version,c.memory.textures++}if(ee){k.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Te]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)k.__webglFramebuffer[Te][Ie]=t.createFramebuffer()}else k.__webglFramebuffer[Te]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Te=0;Te<b.mipmaps.length;Te++)k.__webglFramebuffer[Te]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Ze)for(let Te=0,Ie=ae.length;Te<Ie;Te++){let nt=s.get(ae[Te]);if(nt.__webglTexture===void 0)nt.__webglTexture=t.createTexture(),c.memory.textures++}if(I.samples>0&&he(I)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Te=0;Te<ae.length;Te++){let Ie=ae[Te];k.__webglColorRenderbuffer[Te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Te]);let nt=a.convert(Ie.format,Ie.colorSpace),xe=a.convert(Ie.type),Ce=v(Ie.internalFormat,nt,xe,Ie.colorSpace,I.isXRRenderTarget===!0),ot=He(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,Ce,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,k.__webglColorRenderbuffer[Te])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),de(k.__webglDepthRenderbuffer,I,!0);i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){i.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),ct(t.TEXTURE_CUBE_MAP,b);for(let Te=0;Te<6;Te++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ue(k.__webglFramebuffer[Te][Ie],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ie);else ue(k.__webglFramebuffer[Te],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);if(g(b))x(t.TEXTURE_CUBE_MAP);i.unbindTexture()}else if(Ze){for(let Te=0,Ie=ae.length;Te<Ie;Te++){let nt=ae[Te],xe=s.get(nt);if(i.bindTexture(t.TEXTURE_2D,xe.__webglTexture),ct(t.TEXTURE_2D,nt),ue(k.__webglFramebuffer,I,nt,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,0),g(nt))x(t.TEXTURE_2D)}i.unbindTexture()}else{let Te=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)Te=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(i.bindTexture(Te,re.__webglTexture),ct(Te,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ue(k.__webglFramebuffer[Ie],I,b,t.COLOR_ATTACHMENT0,Te,Ie);else ue(k.__webglFramebuffer,I,b,t.COLOR_ATTACHMENT0,Te,0);if(g(b))x(Te);i.unbindTexture()}if(I.depthBuffer)Ye(I)}function _e(I){let b=I.textures;for(let k=0,re=b.length;k<re;k++){let ae=b[k];if(g(ae)){let ee=A(I),Ze=s.get(ae).__webglTexture;i.bindTexture(ee,Ze),x(ee),i.unbindTexture()}}}let F=[],Fe=[];function pe(I){if(I.samples>0){if(he(I)===!1){let{textures:b,width:k,height:re}=I,ae=t.COLOR_BUFFER_BIT,ee=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ze=s.get(I),Te=b.length>1;if(Te)for(let Ie=0;Ie<b.length;Ie++)i.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(I.resolveDepthBuffer){if(I.depthBuffer)ae|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)ae|=t.STENCIL_BUFFER_BIT}if(Te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ie]);let nt=s.get(b[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,nt,0)}if(t.blitFramebuffer(0,0,k,re,0,0,k,re,ae,t.NEAREST),u===!0){if(F.length=0,Fe.length=0,F.push(t.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1)F.push(ee),Fe.push(ee),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Fe);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,F)}}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Te)for(let Ie=0;Ie<b.length;Ie++){i.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ie]);let nt=s.get(b[Ie]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,nt,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&u){let b=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function He(I){return Math.min(o.maxSamples,I.samples)}function he(I){let b=s.get(I);return I.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(I){let b=c.render.frame;if(p.get(I)!==b)p.set(I,b),I.update()}function ve(I,b){let{colorSpace:k,format:re,type:ae}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return b;if(k!=="srgb-linear"&&k!=="")if(yt.getTransfer(k)==="srgb"){if(re!==1023||ae!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",k);return b}function Ne(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)d.width=I.displayWidth,d.height=I.displayHeight;else d.width=I.width,d.height=I.height;return d}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=K,this.rebindTextures=Ue,this.setupRenderTarget=j,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function X0(t,n){function i(s,o=""){let a,c=yt.getTransfer(o);if(s===1009)return t.UNSIGNED_BYTE;if(s===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(s===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(s===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(s===1010)return t.BYTE;if(s===1011)return t.SHORT;if(s===1012)return t.UNSIGNED_SHORT;if(s===1013)return t.INT;if(s===1014)return t.UNSIGNED_INT;if(s===1015)return t.FLOAT;if(s===1016)return t.HALF_FLOAT;if(s===1021)return t.ALPHA;if(s===1022)return t.RGB;if(s===1023)return t.RGBA;if(s===1024)return t.LUMINANCE;if(s===1025)return t.LUMINANCE_ALPHA;if(s===1026)return t.DEPTH_COMPONENT;if(s===1027)return t.DEPTH_STENCIL;if(s===1028)return t.RED;if(s===1029)return t.RED_INTEGER;if(s===1030)return t.RG;if(s===1031)return t.RG_INTEGER;if(s===1033)return t.RGBA_INTEGER;if(s===33776||s===33777||s===33778||s===33779)if(c==="srgb")if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===35840||s===35841||s===35842||s===35843)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===36196||s===37492||s===37496)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(s===36196||s===37492)return c==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===37496)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===37808||s===37809||s===37810||s===37811||s===37812||s===37813||s===37814||s===37815||s===37816||s===37817||s===37818||s===37819||s===37820||s===37821)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(s===37808)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===37809)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===37810)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===37811)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===37812)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===37813)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===37814)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===37815)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===37816)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===37817)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===37818)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===37819)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===37820)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===37821)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===36492||s===36494||s===36495)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(s===36492)return c==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===36283||s===36284||s===36285||s===36286)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(s===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(s===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(s===1020)return t.UNSIGNED_INT_24_8;return t[s]!==void 0?t[s]:null}return{convert:i}}class xh extends Zt{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Wt extends Nt{constructor(){super();this.isGroup=!0,this.type="Group"}}var q0={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,i){let s=null,o=null,a=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let y of t.hand.values()){let M=n.getJointPose(y,i),g=this._getHandJoint(u,y);if(M!==null)g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius;g.visible=M!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),f=0.02,_=0.005;if(u.inputState.pinching&&m>f+_)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=f-_)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(o=n.getPose(t.gripSpace,i),o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(s=n.getPose(t.targetRaySpace,i),s===null&&o!==null)s=o;if(s!==null){if(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity);else c.hasLinearVelocity=!1;if(s.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(q0)}}}if(c!==null)c.visible=s!==null;if(h!==null)h.visible=o!==null;if(u!==null)u.visible=a!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`;class yh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new Yt,o=t.properties.get(s);if(o.__webglTexture=n.texture,n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=s}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,i=new zn({vertexShader:Y0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new fe(new Yn(20,20),i)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vh extends Hi{constructor(t,n){super();let i=this,s=null,o=1,a=null,c="local-floor",h=1,u=null,d=null,p=null,m=null,f=null,_=null,y=new yh,M=n.getContextAttributes(),g=null,x=null,A=[],v=[],w=new le,N=null,C=new Zt;C.viewport=new Rt;let P=new Zt;P.viewport=new Rt;let V=[C,P],T=new xh,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=A[B];if(q===void 0)q=new io,A[B]=q;return q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=A[B];if(q===void 0)q=new io,A[B]=q;return q.getGripSpace()},this.getHand=function(B){let q=A[B];if(q===void 0)q=new io,A[B]=q;return q.getHandSpace()};function X(B){let q=v.indexOf(B.inputSource);if(q===-1)return;let ye=A[q];if(ye!==void 0)ye.update(B.inputSource,B.frame,u||a),ye.dispatchEvent({type:B.type,data:B.inputSource})}function Z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",J);for(let B=0;B<A.length;B++){let q=v[B];if(q===null)continue;v[B]=null,A[B].disconnect(q)}E=null,D=null,y.reset(),t.setRenderTarget(g),f=null,m=null,p=null,s=null,x=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(o=B,i.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(c=B,i.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(B){u=B},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0)await n.makeXRCompatible();if(N=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,n,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new gi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let q=null,ye=null,ue=null;if(M.depth)ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,q=M.stencil?1027:1026,ye=M.stencil?1020:1014;let de={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:o};p=new XRWebGLBinding(s,n),m=p.createProjectionLayer(de),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new gi(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Oa(m.textureWidth,m.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(c),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(B){for(let q=0;q<B.removed.length;q++){let ye=B.removed[q],ue=v.indexOf(ye);if(ue>=0)v[ue]=null,A[ue].disconnect(ye)}for(let q=0;q<B.added.length;q++){let ye=B.added[q],ue=v.indexOf(ye);if(ue===-1){for(let De=0;De<A.length;De++)if(De>=v.length){v.push(ye),ue=De;break}else if(v[De]===null){v[De]=ye,ue=De;break}if(ue===-1)break}let de=A[ue];if(de)de.connect(ye)}}let te=new L,Q=new L;function ce(B,q,ye){te.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);let ue=te.distanceTo(Q),de=q.projectionMatrix.elements,De=ye.projectionMatrix.elements,Ye=de[14]/(de[10]-1),Ue=de[14]/(de[10]+1),j=(de[9]+1)/de[5],_e=(de[9]-1)/de[5],F=(de[8]-1)/de[0],Fe=(De[8]+1)/De[0],pe=Ye*F,He=Ye*Fe,he=ue/(-F+Fe),Qe=he*-F;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Qe),B.translateZ(he),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),de[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let ve=Ye+he,Ne=Ue+he,I=pe-Qe,b=He+(ue-Qe),k=j*Ue/Ne*ve,re=_e*Ue/Ne*ve;B.projectionMatrix.makePerspective(I,b,k,re,ve,Ne),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function K(B,q){if(q===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let{near:q,far:ye}=B;if(y.texture!==null){if(y.depthNear>0)q=y.depthNear;if(y.depthFar>0)ye=y.depthFar}if(T.near=P.near=C.near=q,T.far=P.far=C.far=ye,E!==T.near||D!==T.far)s.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far;C.layers.mask=B.layers.mask|2,P.layers.mask=B.layers.mask|4,T.layers.mask=C.layers.mask|P.layers.mask;let ue=B.parent,de=T.cameras;K(T,ue);for(let De=0;De<de.length;De++)K(de[De],ue);if(de.length===2)ce(T,C,P);else T.projectionMatrix.copy(C.projectionMatrix);be(B,T,ue)};function be(B,q,ye){if(ye===null)B.matrix.copy(q.matrixWorld);else B.matrix.copy(ye.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=Ms*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(m===null&&f===null)return;return h},this.setFoveation=function(B){if(h=B,m!==null)m.fixedFoveation=B;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=B},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let Se=null;function Je(B,q){if(d=q.getViewerPose(u||a),_=q,d!==null){let ye=d.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let ue=!1;if(ye.length!==T.cameras.length)T.cameras.length=0,ue=!0;for(let De=0;De<ye.length;De++){let Ye=ye[De],Ue=null;if(f!==null)Ue=f.getViewport(Ye);else{let _e=p.getViewSubImage(m,Ye);if(Ue=_e.viewport,De===0)t.setRenderTargetTextures(x,_e.colorTexture,m.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(x)}let j=V[De];if(j===void 0)j=new Zt,j.layers.enable(De),j.viewport=new Rt,V[De]=j;if(j.matrix.fromArray(Ye.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ye.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),De===0)T.matrix.copy(j.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(ue===!0)T.cameras.push(j)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){let De=p.getDepthInformation(ye[0]);if(De&&De.isValid&&De.texture)y.init(t,De,s.renderState)}}for(let ye=0;ye<A.length;ye++){let ue=v[ye],de=A[ye];if(ue!==null&&de!==void 0)de.update(ue,q,u||a)}if(Se)Se(B,q);if(q.detectedPlanes)i.dispatchEvent({type:"planesdetected",data:q});_=null}let ct=new oh;ct.setAnimationLoop(Je),this.setAnimationLoop=function(B){Se=B},this.dispose=function(){}}}var Fi=new In,J0=new it;function Z0(t,n){function i(g,x){if(g.matrixAutoUpdate===!0)g.updateMatrix();x.value.copy(g.matrix)}function s(g,x){if(x.color.getRGB(g.fogColor.value,ih(t)),x.isFog)g.fogNear.value=x.near,g.fogFar.value=x.far;else if(x.isFogExp2)g.fogDensity.value=x.density}function o(g,x,A,v,w){if(x.isMeshBasicMaterial)a(g,x);else if(x.isMeshLambertMaterial)a(g,x);else if(x.isMeshToonMaterial)a(g,x),m(g,x);else if(x.isMeshPhongMaterial)a(g,x),p(g,x);else if(x.isMeshStandardMaterial){if(a(g,x),f(g,x),x.isMeshPhysicalMaterial)_(g,x,w)}else if(x.isMeshMatcapMaterial)a(g,x),y(g,x);else if(x.isMeshDepthMaterial)a(g,x);else if(x.isMeshDistanceMaterial)a(g,x),M(g,x);else if(x.isMeshNormalMaterial)a(g,x);else if(x.isLineBasicMaterial){if(c(g,x),x.isLineDashedMaterial)h(g,x)}else if(x.isPointsMaterial)u(g,x,A,v);else if(x.isSpriteMaterial)d(g,x);else if(x.isShadowMaterial)g.color.value.copy(x.color),g.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function a(g,x){if(g.opacity.value=x.opacity,x.color)g.diffuse.value.copy(x.color);if(x.emissive)g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)g.map.value=x.map,i(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,i(x.alphaMap,g.alphaMapTransform);if(x.bumpMap){if(g.bumpMap.value=x.bumpMap,i(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===1)g.bumpScale.value*=-1}if(x.normalMap){if(g.normalMap.value=x.normalMap,i(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===1)g.normalScale.value.negate()}if(x.displacementMap)g.displacementMap.value=x.displacementMap,i(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias;if(x.emissiveMap)g.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,g.emissiveMapTransform);if(x.specularMap)g.specularMap.value=x.specularMap,i(x.specularMap,g.specularMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest;let A=n.get(x),{envMap:v,envMapRotation:w}=A;if(v){if(g.envMap.value=v,Fi.copy(w),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)Fi.y*=-1,Fi.z*=-1;g.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(Fi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio}if(x.lightMap)g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,g.lightMapTransform);if(x.aoMap)g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,g.aoMapTransform)}function c(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map)g.map.value=x.map,i(x.map,g.mapTransform)}function h(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function u(g,x,A,v){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*A,g.scale.value=v*0.5,x.map)g.map.value=x.map,i(x.map,g.uvTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,i(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function d(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map)g.map.value=x.map,i(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,i(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function p(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,0.0001)}function m(g,x){if(x.gradientMap)g.gradientMap.value=x.gradientMap}function f(g,x){if(g.metalness.value=x.metalness,x.metalnessMap)g.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=x.roughness,x.roughnessMap)g.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,g.roughnessMapTransform);if(x.envMap)g.envMapIntensity.value=x.envMapIntensity}function _(g,x,A){if(g.ior.value=x.ior,x.sheen>0){if(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)g.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,g.sheenColorMapTransform);if(x.sheenRoughnessMap)g.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)g.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,g.clearcoatMapTransform);if(x.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(g.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)g.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)g.dispersion.value=x.dispersion;if(x.iridescence>0){if(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)g.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,g.iridescenceMapTransform);if(x.iridescenceThicknessMap)g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(x.transmission>0){if(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap)g.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=x.thickness,x.thicknessMap)g.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)g.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap)g.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,g.specularColorMapTransform);if(x.specularIntensityMap)g.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,x){if(x.matcap)g.matcap.value=x.matcap}function M(g,x){let A=n.get(x).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function $0(t,n,i,s){let o={},a={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,v){let w=v.program;s.uniformBlockBinding(A,w)}function d(A,v){let w=o[A.id];if(w===void 0)y(A),w=p(A),o[A.id]=w,A.addEventListener("dispose",g);let N=v.program;s.updateUBOMapping(A,N);let C=n.render.frame;if(a[A.id]!==C)f(A),a[A.id]=C}function p(A){let v=m();A.__bindingPointIndex=v;let w=t.createBuffer(),{__size:N,usage:C}=A;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,N,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function m(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let v=o[A.id],{uniforms:w,__cache:N}=A;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let C=0,P=w.length;C<P;C++){let V=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,E=V.length;T<E;T++){let D=V[T];if(_(D,C,T,N)===!0){let X=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],J=0;for(let te=0;te<Z.length;te++){let Q=Z[te],ce=M(Q);if(typeof Q==="number"||typeof Q==="boolean")D.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,X+J,D.__data);else if(Q.isMatrix3)D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0;else Q.toArray(D.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,X,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(A,v,w,N){let C=A.value,P=v+"_"+w;if(N[P]===void 0){if(typeof C==="number"||typeof C==="boolean")N[P]=C;else N[P]=C.clone();return!0}else{let V=N[P];if(typeof C==="number"||typeof C==="boolean"){if(V!==C)return N[P]=C,!0}else if(V.equals(C)===!1)return V.copy(C),!0}return!1}function y(A){let v=A.uniforms,w=0,N=16;for(let P=0,V=v.length;P<V;P++){let T=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,D=T.length;E<D;E++){let X=T[E],Z=Array.isArray(X.value)?X.value:[X.value];for(let J=0,te=Z.length;J<te;J++){let Q=Z[J],ce=M(Q),K=w%N,be=K%ce.boundary,Se=K+be;if(w+=be,Se!==0&&N-Se<ce.storage)w+=N-Se;X.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=ce.storage}}}let C=w%N;if(C>0)w+=N-C;return A.__size=w,A.__cache={},this}function M(A){let v={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")v.boundary=4,v.storage=4;else if(A.isVector2)v.boundary=8,v.storage=8;else if(A.isVector3||A.isColor)v.boundary=16,v.storage=12;else if(A.isVector4)v.boundary=16,v.storage=16;else if(A.isMatrix3)v.boundary=48,v.storage=48;else if(A.isMatrix4)v.boundary=64,v.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return v}function g(A){let v=A.target;v.removeEventListener("dispose",g);let w=c.indexOf(v.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(o[v.id]),delete o[v.id],delete a[v.id]}function x(){for(let A in o)t.deleteBuffer(o[A]);c=[],o={},a={}}return{bind:u,update:d,dispose:x}}class Da{constructor(t={}){let{canvas:n=ed(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),y=new Int32Array(4),M=null,g=null,x=[],A=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let v=this,w=!1,N=0,C=0,P=null,V=-1,T=null,E=new Rt,D=new Rt,X=null,Z=new We(0),J=0,{width:te,height:Q}=n,ce=1,K=null,be=null,Se=new Rt(0,0,te,Q),Je=new Rt(0,0,te,Q),ct=!1,B=new uo,q=!1,ye=!1,ue=new it,de=new it,De=new L,Ye=new Rt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function _e(){return P===null?ce:1}let F=i;function Fe(S,G){return n.getContext(S,G)}try{let S={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",oe,!1),n.addEventListener("webglcontextcreationerror",Le,!1),F===null){if(F=Fe("webgl2",S),F===null)if(Fe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let pe,He,he,Qe,ve,Ne,I,b,k,re,ae,ee,Ze,Te,Ie,nt,xe,Ce,ot,Xe,ze,st,tt,At;function H(){if(pe=new fm(F),pe.init(),st=new X0(F,pe),He=new am(F,pe,t,st),he=new k0(F,pe),He.reverseDepthBuffer&&m)he.buffers.depth.setReversed(!0);Qe=new gm(F),ve=new C0,Ne=new V0(F,pe,he,ve,He,st,Qe),I=new cm(v),b=new dm(v),k=new bd(F),tt=new rm(F,k),re=new pm(F,k,Qe,tt),ae=new xm(F,re,k,Qe),ot=new _m(F,He,Ne),nt=new lm(ve),ee=new R0(v,I,b,pe,He,tt,nt),Ze=new Z0(v,ve),Te=new I0,Ie=new U0(pe),Ce=new sm(v,I,b,he,ae,f,h),xe=new z0(v,ae,He),At=new $0(F,Qe,He,he),Xe=new om(F,pe,Qe),ze=new mm(F,pe,Qe),Qe.programs=ee.programs,v.capabilities=He,v.extensions=pe,v.properties=ve,v.renderLists=Te,v.shadowMap=xe,v.state=he,v.info=Qe}H();let me=new vh(v,F);this.xr=me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=pe.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=pe.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(S){if(S===void 0)return;ce=S,this.setSize(te,Q,!1)},this.getSize=function(S){return S.set(te,Q)},this.setSize=function(S,G,Y=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=S,Q=G,n.width=Math.floor(S*ce),n.height=Math.floor(G*ce),Y===!0)n.style.width=S+"px",n.style.height=G+"px";this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(te*ce,Q*ce).floor()},this.setDrawingBufferSize=function(S,G,Y){te=S,Q=G,ce=Y,n.width=Math.floor(S*Y),n.height=Math.floor(G*Y),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,G,Y,W){if(S.isVector4)Se.set(S.x,S.y,S.z,S.w);else Se.set(S,G,Y,W);he.viewport(E.copy(Se).multiplyScalar(ce).round())},this.getScissor=function(S){return S.copy(Je)},this.setScissor=function(S,G,Y,W){if(S.isVector4)Je.set(S.x,S.y,S.z,S.w);else Je.set(S,G,Y,W);he.scissor(D.copy(Je).multiplyScalar(ce).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){he.setScissorTest(ct=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){be=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(S=!0,G=!0,Y=!0){let W=0;if(S){let z=!1;if(P!==null){let ge=P.texture.format;z=ge===1033||ge===1031||ge===1029}if(z){let ge=P.texture.type,Re=ge===1009||ge===1014||ge===1012||ge===1020||ge===1017||ge===1018,qe=Ce.getClearColor(),Be=Ce.getClearAlpha(),{r:et,g:rt,b:Ge}=qe;if(Re)_[0]=et,_[1]=rt,_[2]=Ge,_[3]=Be,F.clearBufferuiv(F.COLOR,0,_);else y[0]=et,y[1]=rt,y[2]=Ge,y[3]=Be,F.clearBufferiv(F.COLOR,0,y)}else W|=F.COLOR_BUFFER_BIT}if(G)W|=F.DEPTH_BUFFER_BIT;if(Y)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",oe,!1),n.removeEventListener("webglcontextcreationerror",Le,!1),Te.dispose(),Ie.dispose(),ve.dispose(),I.dispose(),b.dispose(),ae.dispose(),tt.dispose(),At.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",pn),me.removeEventListener("sessionend",bi),Tn.stop()};function se(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=Qe.autoReset,G=xe.enabled,Y=xe.autoUpdate,W=xe.needsUpdate,z=xe.type;H(),Qe.autoReset=S,xe.enabled=G,xe.autoUpdate=Y,xe.needsUpdate=W,xe.type=z}function Le(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ae(S){let G=S.target;G.removeEventListener("dispose",Ae),at(G)}function at(S){Dt(S),ve.remove(S)}function Dt(S){let G=ve.get(S).programs;if(G!==void 0){if(G.forEach(function(Y){ee.releaseProgram(Y)}),S.isShaderMaterial)ee.releaseShaderCache(S)}}this.renderBufferDirect=function(S,G,Y,W,z,ge){if(G===null)G=Ue;let Re=z.isMesh&&z.matrixWorld.determinant()<0,qe=vr(S,G,Y,W,z);he.setMaterial(W,Re);let Be=Y.index,et=1;if(W.wireframe===!0){if(Be=re.getWireframeAttribute(Y),Be===void 0)return;et=2}let rt=Y.drawRange,Ge=Y.attributes.position,vt=rt.start*et,Ct=(rt.start+rt.count)*et;if(ge!==null)vt=Math.max(vt,ge.start*et),Ct=Math.min(Ct,(ge.start+ge.count)*et);if(Be!==null)vt=Math.max(vt,0),Ct=Math.min(Ct,Be.count);else if(Ge!==void 0&&Ge!==null)vt=Math.max(vt,0),Ct=Math.min(Ct,Ge.count);let Pt=Ct-vt;if(Pt<0||Pt===1/0)return;tt.setup(z,W,qe,Y,Be);let Qt,Mt=Xe;if(Be!==null)Qt=k.get(Be),Mt=ze,Mt.setIndex(Qt);if(z.isMesh)if(W.wireframe===!0)he.setLineWidth(W.wireframeLinewidth*_e()),Mt.setMode(F.LINES);else Mt.setMode(F.TRIANGLES);else if(z.isLine){let Ve=W.linewidth;if(Ve===void 0)Ve=1;if(he.setLineWidth(Ve*_e()),z.isLineSegments)Mt.setMode(F.LINES);else if(z.isLineLoop)Mt.setMode(F.LINE_LOOP);else Mt.setMode(F.LINE_STRIP)}else if(z.isPoints)Mt.setMode(F.POINTS);else if(z.isSprite)Mt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Mt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!pe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ve,_multiDrawCounts:Xt,_multiDrawCount:bt}=z,sn=Be?k.get(Be).bytesPerElement:1,Vn=ve.get(W).currentProgram.getUniforms();for(let rn=0;rn<bt;rn++)Vn.setValue(F,"_gl_DrawID",rn),Mt.render(Ve[rn]/sn,Xt[rn])}else Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)Mt.renderInstances(vt,Pt,z.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xt=Math.min(Y.instanceCount,Ve);Mt.renderInstances(vt,Pt,Xt)}else Mt.render(vt,Pt)};function Vt(S,G,Y){if(S.transparent===!0&&S.side===2&&S.forceSinglePass===!1)S.side=1,S.needsUpdate=!0,Ei(S,G,Y),S.side=0,S.needsUpdate=!0,Ei(S,G,Y),S.side=2;else Ei(S,G,Y)}this.compile=function(S,G,Y=null){if(Y===null)Y=S;if(g=Ie.get(Y),g.init(G),A.push(g),Y.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(g.pushLight(z),z.castShadow)g.pushShadow(z)}}),S!==Y)S.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(g.pushLight(z),z.castShadow)g.pushShadow(z)}});g.setupLights();let W=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ge=z.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let qe=ge[Re];Vt(qe,Y,z),W.add(qe)}else Vt(ge,Y,z),W.add(ge)}),A.pop(),g=null,W},this.compileAsync=function(S,G,Y=null){let W=this.compile(S,G,Y);return new Promise((z)=>{function ge(){if(W.forEach(function(Re){if(ve.get(Re).currentProgram.isReady())W.delete(Re)}),W.size===0){z(S);return}setTimeout(ge,10)}if(pe.get("KHR_parallel_shader_compile")!==null)ge();else setTimeout(ge,10)})};let Tt=null;function Bt(S){if(Tt)Tt(S)}function pn(){Tn.stop()}function bi(){Tn.start()}let Tn=new oh;if(Tn.setAnimationLoop(Bt),typeof self<"u")Tn.setContext(self);this.setAnimationLoop=function(S){Tt=S,me.setAnimationLoop(S),S===null?Tn.stop():Tn.start()},me.addEventListener("sessionstart",pn),me.addEventListener("sessionend",bi),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(G.parent===null&&G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(me.enabled===!0&&me.isPresenting===!0){if(me.cameraAutoUpdate===!0)me.updateCamera(G);G=me.getCamera()}if(S.isScene===!0)S.onBeforeRender(v,S,G,P);if(g=Ie.get(S,A.length),g.init(G),A.push(g),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B.setFromProjectionMatrix(de),ye=this.localClippingEnabled,q=nt.init(this.clippingPlanes,ye),M=Te.get(S,x.length),M.init(),x.push(M),me.enabled===!0&&me.isPresenting===!0){let ge=v.xr.getDepthSensingMesh();if(ge!==null)Si(ge,G,-1/0,v.sortObjects)}if(Si(S,G,0,v.sortObjects),M.finish(),v.sortObjects===!0)M.sort(K,be);if(j=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,j)Ce.addToRenderList(M,S);if(this.info.render.frame++,q===!0)nt.beginShadows();let Y=g.state.shadowsArray;if(xe.render(Y,S,G),q===!0)nt.endShadows();if(this.info.autoReset===!0)this.info.reset();let W=M.opaque,z=M.transmissive;if(g.setupLights(),G.isArrayCamera){let ge=G.cameras;if(z.length>0)for(let Re=0,qe=ge.length;Re<qe;Re++){let Be=ge[Re];Is(W,z,S,Be)}if(j)Ce.render(S);for(let Re=0,qe=ge.length;Re<qe;Re++){let Be=ge[Re];Ps(M,S,Be,Be.viewport)}}else{if(z.length>0)Is(W,z,S,G);if(j)Ce.render(S);Ps(M,S,G)}if(P!==null)Ne.updateMultisampleRenderTarget(P),Ne.updateRenderTargetMipmap(P);if(S.isScene===!0)S.onAfterRender(v,S,G);if(tt.resetDefaultState(),V=-1,T=null,A.pop(),A.length>0){if(g=A[A.length-1],q===!0)nt.setGlobalState(v.clippingPlanes,g.state.camera)}else g=null;if(x.pop(),x.length>0)M=x[x.length-1];else M=null};function Si(S,G,Y,W){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(G)}else if(S.isLight){if(g.pushLight(S),S.castShadow)g.pushShadow(S)}else if(S.isSprite){if(!S.frustumCulled||B.intersectsSprite(S)){if(W)Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(de);let Re=ae.update(S),qe=S.material;if(qe.visible)M.push(S,Re,qe,Y,Ye.z,null)}}else if(S.isMesh||S.isLine||S.isPoints){if(!S.frustumCulled||B.intersectsObject(S)){let Re=ae.update(S),qe=S.material;if(W){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();Ye.copy(S.boundingSphere.center)}else{if(Re.boundingSphere===null)Re.computeBoundingSphere();Ye.copy(Re.boundingSphere.center)}Ye.applyMatrix4(S.matrixWorld).applyMatrix4(de)}if(Array.isArray(qe)){let Be=Re.groups;for(let et=0,rt=Be.length;et<rt;et++){let Ge=Be[et],vt=qe[Ge.materialIndex];if(vt&&vt.visible)M.push(S,Re,vt,Y,Ye.z,Ge)}}else if(qe.visible)M.push(S,Re,qe,Y,Ye.z,null)}}}let ge=S.children;for(let Re=0,qe=ge.length;Re<qe;Re++)Si(ge[Re],G,Y,W)}function Ps(S,G,Y,W){let{opaque:z,transmissive:ge,transparent:Re}=S;if(g.setupLightsView(Y),q===!0)nt.setGlobalState(v.clippingPlanes,Y);if(W)he.viewport(E.copy(W));if(z.length>0)ri(z,G,Y);if(ge.length>0)ri(ge,G,Y);if(Re.length>0)ri(Re,G,Y);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Is(S,G,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[W.id]===void 0)g.state.transmissionRenderTarget[W.id]=new gi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace});let ge=g.state.transmissionRenderTarget[W.id],Re=W.viewport||E;ge.setSize(Re.z,Re.w);let qe=v.getRenderTarget();if(v.setRenderTarget(ge),v.getClearColor(Z),J=v.getClearAlpha(),J<1)v.setClearColor(16777215,0.5);if(v.clear(),j)Ce.render(Y);let Be=v.toneMapping;v.toneMapping=0;let et=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(g.setupLightsView(W),q===!0)nt.setGlobalState(v.clippingPlanes,W);if(ri(S,Y,W),Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge),pe.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Ge=0,vt=G.length;Ge<vt;Ge++){let Ct=G[Ge],{object:Pt,geometry:Qt,material:Mt,group:Ve}=Ct;if(Mt.side===2&&Pt.layers.test(W.layers)){let Xt=Mt.side;Mt.side=1,Mt.needsUpdate=!0,Zi(Pt,Y,W,Qt,Mt,Ve),Mt.side=Xt,Mt.needsUpdate=!0,rt=!0}}if(rt===!0)Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge)}if(v.setRenderTarget(qe),v.setClearColor(Z,J),et!==void 0)W.viewport=et;v.toneMapping=Be}function ri(S,G,Y){let W=G.isScene===!0?G.overrideMaterial:null;for(let z=0,ge=S.length;z<ge;z++){let Re=S[z],{object:qe,geometry:Be}=Re,et=W===null?Re.material:W,rt=Re.group;if(qe.layers.test(Y.layers))Zi(qe,G,Y,Be,et,rt)}}function Zi(S,G,Y,W,z,ge){if(S.onBeforeRender(v,G,Y,W,z,ge),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,G,Y,W,S,ge),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1)z.side=1,z.needsUpdate=!0,v.renderBufferDirect(Y,G,W,z,S,ge),z.side=0,z.needsUpdate=!0,v.renderBufferDirect(Y,G,W,z,S,ge),z.side=2;else v.renderBufferDirect(Y,G,W,z,S,ge);S.onAfterRender(v,G,Y,W,z,ge)}function Ei(S,G,Y){if(G.isScene!==!0)G=Ue;let W=ve.get(S),z=g.state.lights,ge=g.state.shadowsArray,Re=z.state.version,qe=ee.getParameters(S,z.state,ge,G,Y),Be=ee.getProgramCacheKey(qe),et=W.programs;if(W.environment=S.isMeshStandardMaterial?G.environment:null,W.fog=G.fog,W.envMap=(S.isMeshStandardMaterial?b:I).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,et===void 0)S.addEventListener("dispose",Ae),et=new Map,W.programs=et;let rt=et.get(Be);if(rt!==void 0){if(W.currentProgram===rt&&W.lightsStateVersion===Re)return Ls(S,qe),rt}else qe.uniforms=ee.getUniforms(S),S.onBeforeCompile(qe,v),rt=ee.acquireProgram(qe,Be),et.set(Be,rt),W.uniforms=qe.uniforms;let Ge=W.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)Ge.clippingPlanes=nt.uniform;if(Ls(S,qe),W.needsLights=Mr(S),W.lightsStateVersion=Re,W.needsLights)Ge.ambientLightColor.value=z.state.ambient,Ge.lightProbe.value=z.state.probe,Ge.directionalLights.value=z.state.directional,Ge.directionalLightShadows.value=z.state.directionalShadow,Ge.spotLights.value=z.state.spot,Ge.spotLightShadows.value=z.state.spotShadow,Ge.rectAreaLights.value=z.state.rectArea,Ge.ltc_1.value=z.state.rectAreaLTC1,Ge.ltc_2.value=z.state.rectAreaLTC2,Ge.pointLights.value=z.state.point,Ge.pointLightShadows.value=z.state.pointShadow,Ge.hemisphereLights.value=z.state.hemi,Ge.directionalShadowMap.value=z.state.directionalShadowMap,Ge.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ge.spotShadowMap.value=z.state.spotShadowMap,Ge.spotLightMatrix.value=z.state.spotLightMatrix,Ge.spotLightMap.value=z.state.spotLightMap,Ge.pointShadowMap.value=z.state.pointShadowMap,Ge.pointShadowMatrix.value=z.state.pointShadowMatrix;return W.currentProgram=rt,W.uniformsList=null,rt}function yr(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=Js.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Ls(S,G){let Y=ve.get(S);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function vr(S,G,Y,W,z){if(G.isScene!==!0)G=Ue;Ne.resetTextureUnits();let ge=G.fog,Re=W.isMeshStandardMaterial?G.environment:null,qe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",Be=(W.isMeshStandardMaterial?b:I).get(W.envMap||Re),et=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,rt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!Y.morphAttributes.position,vt=!!Y.morphAttributes.normal,Ct=!!Y.morphAttributes.color,Pt=0;if(W.toneMapped){if(P===null||P.isXRRenderTarget===!0)Pt=v.toneMapping}let Qt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=Qt!==void 0?Qt.length:0,Ve=ve.get(W),Xt=g.state.lights;if(q===!0){if(ye===!0||S!==T){let en=S===T&&W.id===V;nt.setState(W,S,en)}}let bt=!1;if(W.version===Ve.__version){if(Ve.needsLights&&Ve.lightsStateVersion!==Xt.state.version)bt=!0;else if(Ve.outputColorSpace!==qe)bt=!0;else if(z.isBatchedMesh&&Ve.batching===!1)bt=!0;else if(!z.isBatchedMesh&&Ve.batching===!0)bt=!0;else if(z.isBatchedMesh&&Ve.batchingColor===!0&&z.colorTexture===null)bt=!0;else if(z.isBatchedMesh&&Ve.batchingColor===!1&&z.colorTexture!==null)bt=!0;else if(z.isInstancedMesh&&Ve.instancing===!1)bt=!0;else if(!z.isInstancedMesh&&Ve.instancing===!0)bt=!0;else if(z.isSkinnedMesh&&Ve.skinning===!1)bt=!0;else if(!z.isSkinnedMesh&&Ve.skinning===!0)bt=!0;else if(z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null)bt=!0;else if(z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null)bt=!0;else if(z.isInstancedMesh&&Ve.instancingMorph===!0&&z.morphTexture===null)bt=!0;else if(z.isInstancedMesh&&Ve.instancingMorph===!1&&z.morphTexture!==null)bt=!0;else if(Ve.envMap!==Be)bt=!0;else if(W.fog===!0&&Ve.fog!==ge)bt=!0;else if(Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==nt.numPlanes||Ve.numIntersection!==nt.numIntersection))bt=!0;else if(Ve.vertexAlphas!==et)bt=!0;else if(Ve.vertexTangents!==rt)bt=!0;else if(Ve.morphTargets!==Ge)bt=!0;else if(Ve.morphNormals!==vt)bt=!0;else if(Ve.morphColors!==Ct)bt=!0;else if(Ve.toneMapping!==Pt)bt=!0;else if(Ve.morphTargetsCount!==Mt)bt=!0}else bt=!0,Ve.__version=W.version;let sn=Ve.currentProgram;if(bt===!0)sn=Ei(W,G,z);let Vn=!1,rn=!1,Ti=!1,Lt=sn.getUniforms(),xn=Ve.uniforms;if(he.useProgram(sn.program))Vn=!0,rn=!0,Ti=!0;if(W.id!==V)V=W.id,rn=!0;if(Vn||T!==S){if(he.buffers.depth.getReversed())ue.copy(S.projectionMatrix),nd(ue),id(ue),Lt.setValue(F,"projectionMatrix",ue);else Lt.setValue(F,"projectionMatrix",S.projectionMatrix);Lt.setValue(F,"viewMatrix",S.matrixWorldInverse);let An=Lt.map.cameraPosition;if(An!==void 0)An.setValue(F,De.setFromMatrixPosition(S.matrixWorld));if(He.logarithmicDepthBuffer)Lt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)Lt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0);if(T!==S)T=S,rn=!0,Ti=!0}if(z.isSkinnedMesh){Lt.setOptional(F,z,"bindMatrix"),Lt.setOptional(F,z,"bindMatrixInverse");let en=z.skeleton;if(en){if(en.boneTexture===null)en.computeBoneTexture();Lt.setValue(F,"boneTexture",en.boneTexture,Ne)}}if(z.isBatchedMesh){if(Lt.setOptional(F,z,"batchingTexture"),Lt.setValue(F,"batchingTexture",z._matricesTexture,Ne),Lt.setOptional(F,z,"batchingIdTexture"),Lt.setValue(F,"batchingIdTexture",z._indirectTexture,Ne),Lt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null)Lt.setValue(F,"batchingColorTexture",z._colorsTexture,Ne)}let Jn=Y.morphAttributes;if(Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)ot.update(z,Y,sn);if(rn||Ve.receiveShadow!==z.receiveShadow)Ve.receiveShadow=z.receiveShadow,Lt.setValue(F,"receiveShadow",z.receiveShadow);if(W.isMeshGouraudMaterial&&W.envMap!==null)xn.envMap.value=Be,xn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1;if(W.isMeshStandardMaterial&&W.envMap===null&&G.environment!==null)xn.envMapIntensity.value=G.environmentIntensity;if(rn){if(Lt.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights)$i(xn,Ti);if(ge&&W.fog===!0)Ze.refreshFogUniforms(xn,ge);Ze.refreshMaterialUniforms(xn,W,ce,Q,g.state.transmissionRenderTarget[S.id]),Js.upload(F,yr(Ve),xn,Ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Js.upload(F,yr(Ve),xn,Ne),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)Lt.setValue(F,"center",z.center);if(Lt.setValue(F,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(F,"normalMatrix",z.normalMatrix),Lt.setValue(F,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let en=W.uniformsGroups;for(let An=0,wn=en.length;An<wn;An++){let kt=en[An];At.update(kt,sn),At.bind(kt,sn)}}return sn}function $i(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Mr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}if(this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,G,Y){ve.get(S.texture).__webglTexture=G,ve.get(S.depthTexture).__webglTexture=Y;let W=ve.get(S);if(W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=Y===void 0,!W.__autoAllocateDepthBuffer){if(pe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(S,G){let Y=ve.get(S);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,Y=0){P=S,N=G,C=Y;let W=!0,z=null,ge=!1,Re=!1;if(S){let Be=ve.get(S);if(Be.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Be.__webglFramebuffer===void 0)Ne.setupRenderTarget(S);else if(Be.__hasExternalTextures)Ne.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(Be.__boundDepthTexture!==Ge){if(Ge!==null&&ve.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(S)}}let et=S.texture;if(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)Re=!0;let rt=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(rt[G]))z=rt[G][Y];else z=rt[G];ge=!0}else if(S.samples>0&&Ne.useMultisampledRTT(S)===!1)z=ve.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(rt))z=rt[Y];else z=rt;E.copy(S.viewport),D.copy(S.scissor),X=S.scissorTest}else E.copy(Se).multiplyScalar(ce).floor(),D.copy(Je).multiplyScalar(ce).floor(),X=ct;if(he.bindFramebuffer(F.FRAMEBUFFER,z)&&W)he.drawBuffers(S,z);if(he.viewport(E),he.scissor(D),he.setScissorTest(X),ge){let Be=ve.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Be.__webglTexture,Y)}else if(Re){let Be=ve.get(S.texture),et=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,Y||0,et)}V=-1},this.readRenderTargetPixels=function(S,G,Y,W,z,ge,Re){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0)qe=qe[Re];if(qe){he.bindFramebuffer(F.FRAMEBUFFER,qe);try{let Be=S.texture,{format:et,type:rt}=Be;if(!He.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(G>=0&&G<=S.width-W&&(Y>=0&&Y<=S.height-z))F.readPixels(G,Y,W,z,st.convert(et),st.convert(rt),ge)}finally{let Be=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,G,Y,W,z,ge,Re){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0)qe=qe[Re];if(qe){let Be=S.texture,{format:et,type:rt}=Be;if(!He.textureFormatReadable(et))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(rt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=S.width-W&&(Y>=0&&Y<=S.height-z)){he.bindFramebuffer(F.FRAMEBUFFER,qe);let Ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(G,Y,W,z,st.convert(et),st.convert(rt),0);let vt=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,vt);let Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await td(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.deleteBuffer(Ge),F.deleteSync(Ct),ge}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,G=null,Y=0){if(S.isTexture!==!0)Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1];let W=Math.pow(2,-Y),z=Math.floor(S.image.width*W),ge=Math.floor(S.image.height*W),Re=G!==null?G.x:0,qe=G!==null?G.y:0;Ne.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Re,qe,z,ge),he.unbindTexture()},this.copyTextureToTexture=function(S,G,Y=null,W=null,z=0){if(S.isTexture!==!0)Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],G=arguments[2],z=arguments[3]||0,Y=null;let ge,Re,qe,Be,et,rt,Ge,vt,Ct,Pt=S.isCompressedTexture?S.mipmaps[z]:S.image;if(Y!==null)ge=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,qe=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,et=Y.min.y,rt=Y.isBox3?Y.min.z:0;else ge=Pt.width,Re=Pt.height,qe=Pt.depth||1,Be=0,et=0,rt=0;if(W!==null)Ge=W.x,vt=W.y,Ct=W.z;else Ge=0,vt=0,Ct=0;let Qt=st.convert(G.format),Mt=st.convert(G.type),Ve;if(G.isData3DTexture)Ne.setTexture3D(G,0),Ve=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Ne.setTexture2DArray(G,0),Ve=F.TEXTURE_2D_ARRAY;else Ne.setTexture2D(G,0),Ve=F.TEXTURE_2D;F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Xt=F.getParameter(F.UNPACK_ROW_LENGTH),bt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sn=F.getParameter(F.UNPACK_SKIP_PIXELS),Vn=F.getParameter(F.UNPACK_SKIP_ROWS),rn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);let Ti=S.isDataArrayTexture||S.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let xn=ve.get(S),Jn=ve.get(G),en=ve.get(xn.__renderTarget),An=ve.get(Jn.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,en.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let wn=0;wn<qe;wn++){if(Ti)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,z,rt+wn);if(S.isDepthTexture){if(Lt)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,z,Ct+wn);F.blitFramebuffer(Be,et,ge,Re,Ge,vt,ge,Re,F.DEPTH_BUFFER_BIT,F.NEAREST)}else if(Lt)F.copyTexSubImage3D(Ve,z,Ge,vt,Ct+wn,Be,et,ge,Re);else F.copyTexSubImage2D(Ve,z,Ge,vt,Ct+wn,Be,et,ge,Re)}he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Lt)if(S.isDataTexture||S.isData3DTexture)F.texSubImage3D(Ve,z,Ge,vt,Ct,ge,Re,qe,Qt,Mt,Pt.data);else if(G.isCompressedArrayTexture)F.compressedTexSubImage3D(Ve,z,Ge,vt,Ct,ge,Re,qe,Qt,Pt.data);else F.texSubImage3D(Ve,z,Ge,vt,Ct,ge,Re,qe,Qt,Mt,Pt);else if(S.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,z,Ge,vt,ge,Re,Qt,Mt,Pt.data);else if(S.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,z,Ge,vt,Pt.width,Pt.height,Qt,Pt.data);else F.texSubImage2D(F.TEXTURE_2D,z,Ge,vt,ge,Re,Qt,Mt,Pt);if(F.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Vn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rn),z===0&&G.generateMipmaps)F.generateMipmap(Ve);he.unbindTexture()},this.copyTextureToTexture3D=function(S,G,Y=null,W=null,z=0){if(S.isTexture!==!0)Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,W=arguments[1]||null,S=arguments[2],G=arguments[3],z=arguments[4]||0;return Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,G,Y,W,z)},this.initRenderTarget=function(S){if(ve.get(S).__webglFramebuffer===void 0)Ne.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)Ne.setTextureCube(S,0);else if(S.isData3DTexture)Ne.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)Ne.setTexture2DArray(S,0);else Ne.setTexture2D(S,0);he.unbindTexture()},this.resetState=function(){N=0,C=0,P=null,he.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=yt._getDrawingBufferColorSpace(t),n.unpackColorSpace=yt._getUnpackColorSpace()}}class po{constructor(t,n=1,i=1000){this.isFog=!0,this.name="",this.color=new We(t),this.near=n,this.far=i}clone(){return new po(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ar extends Nt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class lr{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Pn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Pn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var un=new L;class Di{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)un.fromBufferAttribute(this,n),un.applyMatrix4(t),this.setXYZ(n,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)un.fromBufferAttribute(this,n),un.applyNormalMatrix(t),this.setXYZ(n,un.x,un.y,un.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)un.fromBufferAttribute(this,n),un.transformDirection(t),this.setXYZ(n,un.x,un.y,un.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];if(this.normalized)i=Hn(i,this.array);return i}setComponent(t,n,i){if(this.normalized)i=Ft(i,this.array);return this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=Hn(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=Hn(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=Hn(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=Hn(n,this.array);return n}setXY(t,n,i){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array),o=Ft(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return new Ut(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Di(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class cr extends Sn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var fs,Bs=new L,ps=new L,ms=new L,gs=new le,Hs=new le,Mh=new it,Vr=new L,zs=new L,Xr=new L,_c=new le,ha=new le,xc=new le;class hr extends Nt{constructor(t=new cr){super();if(this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ot;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),i=new lr(n,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Di(i,3,0,!1)),fs.setAttribute("uv",new Di(i,2,3,!1))}this.geometry=fs,this.material=t,this.center=new le(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ps.setFromMatrixScale(this.matrixWorld),Mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ps.multiplyScalar(-ms.z);let i=this.material.rotation,s,o;if(i!==0)o=Math.cos(i),s=Math.sin(i);let a=this.center;qr(Vr.set(-0.5,-0.5,0),ms,a,ps,s,o),qr(zs.set(0.5,-0.5,0),ms,a,ps,s,o),qr(Xr.set(0.5,0.5,0),ms,a,ps,s,o),_c.set(0,0),ha.set(1,0),xc.set(1,1);let c=t.ray.intersectTriangle(Vr,zs,Xr,!1,Bs);if(c===null){if(qr(zs.set(-0.5,0.5,0),ms,a,ps,s,o),ha.set(0,1),c=t.ray.intersectTriangle(Vr,Xr,zs,!1,Bs),c===null)return}let h=t.ray.origin.distanceTo(Bs);if(h<t.near||h>t.far)return;n.push({distance:h,point:Bs.clone(),uv:Cn.getInterpolation(Bs,Vr,zs,Xr,_c,ha,xc,new le),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function qr(t,n,i,s,o,a){if(gs.subVectors(t,i).addScalar(0.5).multiply(s),o!==void 0)Hs.x=a*gs.x-o*gs.y,Hs.y=o*gs.x+a*gs.y;else Hs.copy(gs);t.copy(n),t.x+=Hs.x,t.y+=Hs.y,t.applyMatrix4(Mh)}var yc=new L,vc=new Rt,Mc=new Rt,j0=new L,bc=new it,Yr=new L,ua=new Ln,Sc=new it,da=new rr;class Ua extends fe{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new gn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Yr),this.boundingBox.expandByPoint(Yr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Ln;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Yr),this.boundingSphere.expandByPoint(Yr)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let i=this.material,s=this.matrixWorld;if(i===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ua.copy(this.boundingSphere),ua.applyMatrix4(s),t.ray.intersectsSphere(ua)===!1)return;if(Sc.copy(s).invert(),da.copy(t.ray).applyMatrix4(Sc),this.boundingBox!==null){if(da.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,da)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Rt,n=this.geometry.attributes.skinWeight;for(let i=0,s=n.count;i<s;i++){t.fromBufferAttribute(n,i);let o=1/t.manhattanLength();if(o!==1/0)t.multiplyScalar(o);else t.set(1,0,0,0);n.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let i=this.skeleton,s=this.geometry;vc.fromBufferAttribute(s.attributes.skinIndex,t),Mc.fromBufferAttribute(s.attributes.skinWeight,t),yc.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let o=0;o<4;o++){let a=Mc.getComponent(o);if(a!==0){let c=vc.getComponent(o);bc.multiplyMatrices(i.bones[c].matrixWorld,i.boneInverses[c]),n.addScaledVector(j0.copy(yc).applyMatrix4(bc),a)}}return n.applyMatrix4(this.bindMatrixInverse)}}class mo extends Nt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Ba extends Yt{constructor(t=null,n=1,i=1,s,o,a,c,h,u=1003,d=1003,p,m){super(null,a,c,h,u,d,s,o,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ec=new it,Q0=new it;class go{constructor(t=[],n=[]){this.uuid=Pn(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let i=new it;if(this.bones[t])i.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(i)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i)i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i){if(i.parent&&i.parent.isBone)i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld);else i.matrix.copy(i.matrixWorld);i.matrix.decompose(i.position,i.quaternion,i.scale)}}}update(){let t=this.bones,n=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let c=t[o]?t[o].matrixWorld:Q0;Ec.multiplyMatrices(c,n[o]),Ec.toArray(i,o*16)}if(s!==null)s.needsUpdate=!0}clone(){return new go(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let i=new Ba(n,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(t){for(let n=0,i=this.bones.length;n<i;n++){let s=this.bones[n];if(s.name===t)return s}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],a=n[o];if(a===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",o),a=new mo;this.bones.push(a),this.boneInverses.push(new it().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let s=0,o=n.length;s<o;s++){let a=n[s];t.bones.push(a.uuid);let c=i[s];t.boneInverses.push(c.toArray())}return t}}class Ss extends Ut{constructor(t,n,i,s=1){super(t,n,i);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var _s=new it,Tc=new it,Kr=[],Ac=new gn,eg=new it,Gs=new fe,ks=new Ln;class Kn extends fe{constructor(t,n,i){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new gn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_s),Ac.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Ac)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ln;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_s),ks.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ks)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ks.copy(this.boundingSphere),ks.applyMatrix4(i),t.ray.intersectsSphere(ks)===!1)return;for(let o=0;o<s;o++){this.getMatrixAt(o,_s),Tc.multiplyMatrices(i,_s),Gs.matrixWorld=Tc,Gs.raycast(t,Kr);for(let a=0,c=Kr.length;a<c;a++){let h=Kr[a];h.instanceId=o,h.object=this,n.push(h)}Kr.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;if(this.morphTexture===null)this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,1028,1015);let o=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;o[h]=c,o.set(i,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class _o extends Sn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var so=new L,ro=new L,wc=new it,Ws=new rr,Jr=new Ln,fa=new L,Rc=new L;class ur extends Nt{constructor(t=new Ot,n=new _o){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,o=n.count;s<o;s++)so.fromBufferAttribute(n,s-1),ro.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=so.distanceTo(ro);t.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null)i.computeBoundingSphere();if(Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=o,t.ray.intersectsSphere(Jr)===!1)return;wc.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(wc);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=i.index,m=i.attributes.position;if(d!==null){let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=f,M=_-1;y<M;y+=u){let g=d.getX(y),x=d.getX(y+1),A=Zr(this,t,Ws,h,g,x);if(A)n.push(A)}if(this.isLineLoop){let y=d.getX(_-1),M=d.getX(f),g=Zr(this,t,Ws,h,y,M);if(g)n.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let y=f,M=_-1;y<M;y+=u){let g=Zr(this,t,Ws,h,y,y+1);if(g)n.push(g)}if(this.isLineLoop){let y=Zr(this,t,Ws,h,_-1,f);if(y)n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function Zr(t,n,i,s,o,a){let c=t.geometry.attributes.position;if(so.fromBufferAttribute(c,o),ro.fromBufferAttribute(c,a),i.distanceSqToSegment(so,ro,fa,Rc)>s)return;fa.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(fa);if(u<n.near||u>n.far)return;return{distance:u,point:Rc.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}var Cc=new L,Pc=new L;class Ha extends ur{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,o=n.count;s<o;s+=2)Cc.fromBufferAttribute(n,s),Pc.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cc.distanceTo(Pc);t.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class za extends ur{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class zi extends Sn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ic=new it,va=new rr,$r=new Ln,jr=new L;class Gi extends Nt{constructor(t=new Ot,n=new zi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null)i.computeBoundingSphere();if($r.copy(i.boundingSphere),$r.applyMatrix4(s),$r.radius+=o,t.ray.intersectsSphere($r)===!1)return;Ic.copy(s).invert(),va.copy(t.ray).applyMatrix4(Ic);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=m,y=f;_<y;_++){let M=u.getX(_);jr.fromBufferAttribute(p,M),Lc(jr,M,h,s,t,n,this)}}else{let m=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let _=m,y=f;_<y;_++)jr.fromBufferAttribute(p,_),Lc(jr,_,h,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function Lc(t,n,i,s,o,a,c){let h=va.distanceSqToPoint(t);if(h<i){let u=new L;va.closestPointToPoint(t,u),u.applyMatrix4(s);let d=o.ray.origin.distanceTo(u);if(d<o.near||d>o.far)return;a.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class As extends Yt{constructor(t,n,i,s,o,a,c,h,u){super(t,n,i,s,o,a,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),n.push(o),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,o=i.length,a;if(n)a=n;else a=t*i[o-1];let c=0,h=o-1,u;while(c<=h)if(s=Math.floor(c+(h-c)/2),u=i[s]-a,u<0)c=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(o-1);let d=i[s],m=i[s+1]-d,f=(a-d)/m;return(s+f)/(o-1)}getTangent(t,n){let s=t-0.0001,o=t+0.0001;if(s<0)s=0;if(o>1)o=1;let a=this.getPoint(s),c=this.getPoint(o),h=n||(a.isVector2?new le:new L);return h.copy(c).sub(a).normalize(),h}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new L,s=[],o=[],a=[],c=new L,h=new it;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new L)}o[0]=new L,a[0]=new L;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);if(d<=u)u=d,i.set(1,0,0);if(p<=u)u=p,i.set(0,1,0);if(m<=u)i.set(0,0,1);c.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],c),a[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),c.crossVectors(s[f-1],s[f]),c.length()>Number.EPSILON){c.normalize();let _=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(h.makeRotationAxis(c,_))}a[f].crossVectors(s[f],o[f])}if(n===!0){let f=Math.acos(Jt(o[0].dot(o[t]),-1,1));if(f/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0)f=-f;for(let _=1;_<=t;_++)o[_].applyMatrix4(h.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xo extends kn{constructor(t=0,n=0,i=1,s=1,o=0,a=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new le){let i=n,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;while(o<0)o+=s;while(o>s)o-=s;if(o<Number.EPSILON)if(a)o=0;else o=s;if(this.aClockwise===!0&&!a)if(o===s)o=-s;else o=o-s;let c=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,f=u-this.aY;h=m*d-f*p+this.aX,u=m*p+f*d+this.aY}return i.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bh extends xo{constructor(t,n,i,s,o,a){super(t,n,i,i,s,o,a);this.isArcCurve=!0,this.type="ArcCurve"}}function Ga(){let t=0,n=0,i=0,s=0;function o(a,c,h,u){t=a,n=h,i=-3*a+3*c-2*h-u,s=2*a-2*c+h+u}return{initCatmullRom:function(a,c,h,u,d){o(c,h,d*(h-a),d*(u-c))},initNonuniformCatmullRom:function(a,c,h,u,d,p,m){let f=(c-a)/d-(h-a)/(d+p)+(h-c)/p,_=(h-c)/p-(u-c)/(p+m)+(u-h)/m;f*=p,_*=p,o(c,h,f,_)},calc:function(a){let c=a*a,h=c*a;return t+n*a+i*c+s*h}}}var Qr=new L,pa=new Ga,ma=new Ga,ga=new Ga;class yo extends kn{constructor(t=[],n=!1,i="centripetal",s=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new L){let i=n,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),h=a-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o;else if(h===0&&c===o-1)c=o-2,h=1;let u,d;if(this.closed||c>0)u=s[(c-1)%o];else Qr.subVectors(s[0],s[1]).add(s[0]),u=Qr;let p=s[c%o],m=s[(c+1)%o];if(this.closed||c+2<o)d=s[(c+2)%o];else Qr.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Qr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,_=Math.pow(u.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(m),f),M=Math.pow(m.distanceToSquared(d),f);if(y<0.0001)y=1;if(_<0.0001)_=y;if(M<0.0001)M=y;pa.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,_,y,M),ma.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,_,y,M),ga.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,_,y,M)}else if(this.curveType==="catmullrom")pa.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),ma.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),ga.initCatmullRom(u.z,p.z,m.z,d.z,this.tension);return i.set(pa.calc(h),ma.calc(h),ga.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fc(t,n,i,s,o){let a=(s-n)*0.5,c=(o-i)*0.5,h=t*t,u=t*h;return(2*i-2*s+a+c)*u+(-3*i+3*s-2*a-c)*h+a*t+i}function tg(t,n){let i=1-t;return i*i*n}function ng(t,n){return 2*(1-t)*t*n}function ig(t,n){return t*t*n}function Zs(t,n,i,s){return tg(t,n)+ng(t,i)+ig(t,s)}function sg(t,n){let i=1-t;return i*i*i*n}function rg(t,n){let i=1-t;return 3*i*i*t*n}function og(t,n){return 3*(1-t)*t*t*n}function ag(t,n){return t*t*t*n}function $s(t,n,i,s,o){return sg(t,n)+rg(t,i)+og(t,s)+ag(t,o)}class ka extends kn{constructor(t=new le,n=new le,i=new le,s=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new le){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set($s(t,s.x,o.x,a.x,c.x),$s(t,s.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sh extends kn{constructor(t=new L,n=new L,i=new L,s=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new L){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set($s(t,s.x,o.x,a.x,c.x),$s(t,s.y,o.y,a.y,c.y),$s(t,s.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wa extends kn{constructor(t=new le,n=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new le){let i=n;if(t===1)i.copy(this.v2);else i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1);return i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends kn{constructor(t=new L,n=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new L){let i=n;if(t===1)i.copy(this.v2);else i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1);return i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Va extends kn{constructor(t=new le,n=new le,i=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new le){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Zs(t,s.x,o.x,a.x),Zs(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xa extends kn{constructor(t=new L,n=new L,i=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new L){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Zs(t,s.x,o.x,a.x),Zs(t,s.y,o.y,a.y),Zs(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qa extends kn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new le){let i=n,s=this.points,o=(s.length-1)*t,a=Math.floor(o),c=o-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Fc(c,h.x,u.x,d.x,p.x),Fc(c,h.y,u.y,d.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new le().fromArray(s))}return this}}var oo=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:yo,CubicBezierCurve:ka,CubicBezierCurve3:Sh,EllipseCurve:xo,LineCurve:Wa,LineCurve3:Eh,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Xa,SplineCurve:qa});class Th extends kn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;while(o<s.length){if(s[o]>=i){let a=s[o]-i,c=this.curves[o],h=c.getLength(),u=h===0?0:1-a/h;return c.getPointAt(u,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],i;for(let s=0,o=this.curves;s<o.length;s++){let a=o[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(i&&i.equals(d))continue;n.push(d),i=d}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new oo[s.type]().fromJSON(s))}return this}}class ao extends Th{constructor(t){super();if(this.type="Path",this.currentPoint=new le,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Wa(this.currentPoint.clone(),new le(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let o=new Va(this.currentPoint.clone(),new le(t,n),new le(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,o,a){let c=new ka(this.currentPoint.clone(),new le(t,n),new le(i,s),new le(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new qa(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,i,s,o,a),this}absarc(t,n,i,s,o,a){return this.absellipse(t,n,i,i,s,o,a),this}ellipse(t,n,i,s,o,a,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,i,s,o,a,c,h),this}absellipse(t,n,i,s,o,a,c,h){let u=new xo(t,n,i,s,o,a,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dr extends Ot{constructor(t=[new le(0,-0.5),new le(0.5,0),new le(0,0.5)],n=12,i=0,s=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Jt(s,0,Math.PI*2);let o=[],a=[],c=[],h=[],u=[],d=1/n,p=new L,m=new le,f=new L,_=new L,y=new L,M=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,y.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(y.x,y.y,y.z);break;default:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),h.push(f.x,f.y,f.z),y.copy(_)}for(let x=0;x<=n;x++){let A=i+x*d*s,v=Math.sin(A),w=Math.cos(A);for(let N=0;N<=t.length-1;N++){p.x=t[N].x*v,p.y=t[N].y,p.z=t[N].x*w,a.push(p.x,p.y,p.z),m.x=x/n,m.y=N/(t.length-1),c.push(m.x,m.y);let C=h[3*N+0]*v,P=h[3*N+1],V=h[3*N+0]*w;u.push(C,P,V)}}for(let x=0;x<n;x++)for(let A=0;A<t.length-1;A++){let v=A+x*t.length,w=v,N=v+t.length,C=v+t.length+1,P=v+1;o.push(w,N,P),o.push(C,P,N)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(c,2)),this.setAttribute("normal",new wt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.points,t.segments,t.phiStart,t.phiLength)}}class vo extends dr{constructor(t=1,n=1,i=4,s=8){let o=new ao;o.absarc(0,-n/2,t,Math.PI*1.5,0),o.absarc(0,n/2,t,0,Math.PI*0.5);super(o.getPoints(i),s);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:i,radialSegments:s}}static fromJSON(t){return new vo(t.radius,t.length,t.capSegments,t.radialSegments)}}class En extends Ot{constructor(t=1,n=1,i=1,s=32,o=1,a=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),o=Math.floor(o);let d=[],p=[],m=[],f=[],_=0,y=[],M=i/2,g=0;if(x(),a===!1){if(t>0)A(!0);if(n>0)A(!1)}this.setIndex(d),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(f,2));function x(){let v=new L,w=new L,N=0,C=(n-t)/i;for(let P=0;P<=o;P++){let V=[],T=P/o,E=T*(n-t)+t;for(let D=0;D<=s;D++){let X=D/s,Z=X*h+c,J=Math.sin(Z),te=Math.cos(Z);w.x=E*J,w.y=-T*i+M,w.z=E*te,p.push(w.x,w.y,w.z),v.set(J,C,te).normalize(),m.push(v.x,v.y,v.z),f.push(X,1-T),V.push(_++)}y.push(V)}for(let P=0;P<s;P++)for(let V=0;V<o;V++){let T=y[V][P],E=y[V+1][P],D=y[V+1][P+1],X=y[V][P+1];if(t>0||V!==0)d.push(T,E,X),N+=3;if(n>0||V!==o-1)d.push(E,D,X),N+=3}u.addGroup(g,N,0),g+=N}function A(v){let w=_,N=new le,C=new L,P=0,V=v===!0?t:n,T=v===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,M*T,0),m.push(0,T,0),f.push(0.5,0.5),_++;let E=_;for(let D=0;D<=s;D++){let Z=D/s*h+c,J=Math.cos(Z),te=Math.sin(Z);C.x=V*te,C.y=M*T,C.z=V*J,p.push(C.x,C.y,C.z),m.push(0,T,0),N.x=J*0.5+0.5,N.y=te*0.5*T+0.5,f.push(N.x,N.y),_++}for(let D=0;D<s;D++){let X=w+D,Z=E+D;if(v===!0)d.push(Z,Z+1,X);else d.push(Z+1,Z,X);P+=3}u.addGroup(g,P,v===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends En{constructor(t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,s,o,a,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Mo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ki extends ao{constructor(t){super(t);this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new ao().fromJSON(s))}return this}}var lg={triangulate:function(t,n,i=2){let s=n&&n.length,o=s?n[0]*i:t.length,a=Ah(t,0,o,i,!0),c=[];if(!a||a.next===a.prev)return c;let h,u,d,p,m,f,_;if(s)a=fg(t,n,a,i);if(t.length>80*i){h=d=t[0],u=p=t[1];for(let y=i;y<o;y+=i){if(m=t[y],f=t[y+1],m<h)h=m;if(f<u)u=f;if(m>d)d=m;if(f>p)p=f}_=Math.max(d-h,p-u),_=_!==0?32767/_:0}return tr(a,c,i,h,u,_,0),c}};function Ah(t,n,i,s,o){let a,c;if(o===Eg(t,n,i,s)>0)for(a=n;a<i;a+=s)c=Nc(a,t[a],t[a+1],c);else for(a=i-s;a>=n;a-=s)c=Nc(a,t[a],t[a+1],c);if(c&&bo(c,c.next))ir(c),c=c.next;return c}function Ui(t,n){if(!t)return t;if(!n)n=t;let i=t,s;do if(s=!1,!i.steiner&&(bo(i,i.next)||Gt(i.prev,i,i.next)===0)){if(ir(i),i=n=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==n);return n}function tr(t,n,i,s,o,a,c){if(!t)return;if(!c&&a)xg(t,s,o,a);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,a?hg(t,s,o,a):cg(t)){n.push(u.i/i|0),n.push(t.i/i|0),n.push(d.i/i|0),ir(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)tr(Ui(t),n,i,s,o,a,1);else if(c===1)t=ug(Ui(t),n,i),tr(t,n,i,s,o,a,2);else if(c===2)dg(t,n,i,s,o,a);break}}}function cg(t){let n=t.prev,i=t,s=t.next;if(Gt(n,i,s)>=0)return!1;let o=n.x,a=i.x,c=s.x,h=n.y,u=i.y,d=s.y,p=o<a?o<c?o:c:a<c?a:c,m=h<u?h<d?h:d:u<d?u:d,f=o>a?o>c?o:c:a>c?a:c,_=h>u?h>d?h:d:u>d?u:d,y=s.next;while(y!==n){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=_&&ys(o,h,a,u,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function hg(t,n,i,s){let o=t.prev,a=t,c=t.next;if(Gt(o,a,c)>=0)return!1;let h=o.x,u=a.x,d=c.x,p=o.y,m=a.y,f=c.y,_=h<u?h<d?h:d:u<d?u:d,y=p<m?p<f?p:f:m<f?m:f,M=h>u?h>d?h:d:u>d?u:d,g=p>m?p>f?p:f:m>f?m:f,x=Ma(_,y,n,i,s),A=Ma(M,g,n,i,s),{prevZ:v,nextZ:w}=t;while(v&&v.z>=x&&w&&w.z<=A){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==o&&v!==c&&ys(h,p,u,m,d,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==o&&w!==c&&ys(h,p,u,m,d,f,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(v&&v.z>=x){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==o&&v!==c&&ys(h,p,u,m,d,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(w&&w.z<=A){if(w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==o&&w!==c&&ys(h,p,u,m,d,f,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ug(t,n,i){let s=t;do{let o=s.prev,a=s.next.next;if(!bo(o,a)&&wh(o,s,s.next,a)&&nr(o,a)&&nr(a,o))n.push(o.i/i|0),n.push(s.i/i|0),n.push(a.i/i|0),ir(s),ir(s.next),s=t=a;s=s.next}while(s!==t);return Ui(s)}function dg(t,n,i,s,o,a){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&Mg(c,h)){let u=Rh(c,h);c=Ui(c,c.next),u=Ui(u,u.next),tr(c,n,i,s,o,a,0),tr(u,n,i,s,o,a,0);return}h=h.next}c=c.next}while(c!==t)}function fg(t,n,i,s){let o=[],a,c,h,u,d;for(a=0,c=n.length;a<c;a++){if(h=n[a]*s,u=a<c-1?n[a+1]*s:t.length,d=Ah(t,h,u,s,!1),d===d.next)d.steiner=!0;o.push(vg(d))}o.sort(pg);for(a=0;a<o.length;a++)i=mg(o[a],i);return i}function pg(t,n){return t.x-n.x}function mg(t,n){let i=gg(t,n);if(!i)return n;let s=Rh(i,t);return Ui(s,s.next),Ui(i,i.next)}function gg(t,n){let i=n,s=-1/0,o,{x:a,y:c}=t;do{if(c<=i.y&&c>=i.next.y&&i.next.y!==i.y){let f=i.x+(c-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(f<=a&&f>s){if(s=f,o=i.x<i.next.x?i:i.next,f===a)return o}}i=i.next}while(i!==n);if(!o)return null;let h=o,u=o.x,d=o.y,p=1/0,m;i=o;do{if(a>=i.x&&i.x>=u&&a!==i.x&&ys(c<d?a:s,c,u,d,c<d?s:a,c,i.x,i.y)){if(m=Math.abs(c-i.y)/(a-i.x),nr(i,t)&&(m<p||m===p&&(i.x>o.x||i.x===o.x&&_g(o,i))))o=i,p=m}i=i.next}while(i!==h);return o}function _g(t,n){return Gt(t.prev,t,n.prev)<0&&Gt(n.next,t,t.next)<0}function xg(t,n,i,s){let o=t;do{if(o.z===0)o.z=Ma(o.x,o.y,n,i,s);o.prevZ=o.prev,o.nextZ=o.next,o=o.next}while(o!==t);o.prevZ.nextZ=null,o.prevZ=null,yg(o)}function yg(t){let n,i,s,o,a,c,h,u,d=1;do{i=t,t=null,a=null,c=0;while(i){c++,s=i,h=0;for(n=0;n<d;n++)if(h++,s=s.nextZ,!s)break;u=d;while(h>0||u>0&&s){if(h!==0&&(u===0||!s||i.z<=s.z))o=i,i=i.nextZ,h--;else o=s,s=s.nextZ,u--;if(a)a.nextZ=o;else t=o;o.prevZ=a,a=o}i=s}a.nextZ=null,d*=2}while(c>1);return t}function Ma(t,n,i,s,o){return t=(t-i)*o|0,n=(n-s)*o|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function vg(t){let n=t,i=t;do{if(n.x<i.x||n.x===i.x&&n.y<i.y)i=n;n=n.next}while(n!==t);return i}function ys(t,n,i,s,o,a,c,h){return(o-c)*(n-h)>=(t-c)*(a-h)&&(t-c)*(s-h)>=(i-c)*(n-h)&&(i-c)*(a-h)>=(o-c)*(s-h)}function Mg(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!bg(t,n)&&(nr(t,n)&&nr(n,t)&&Sg(t,n)&&(Gt(t.prev,t,n.prev)||Gt(t,n.prev,n))||bo(t,n)&&Gt(t.prev,t,t.next)>0&&Gt(n.prev,n,n.next)>0)}function Gt(t,n,i){return(n.y-t.y)*(i.x-n.x)-(n.x-t.x)*(i.y-n.y)}function bo(t,n){return t.x===n.x&&t.y===n.y}function wh(t,n,i,s){let o=to(Gt(t,n,i)),a=to(Gt(t,n,s)),c=to(Gt(i,s,t)),h=to(Gt(i,s,n));if(o!==a&&c!==h)return!0;if(o===0&&eo(t,i,n))return!0;if(a===0&&eo(t,s,n))return!0;if(c===0&&eo(i,t,s))return!0;if(h===0&&eo(i,n,s))return!0;return!1}function eo(t,n,i){return n.x<=Math.max(t.x,i.x)&&n.x>=Math.min(t.x,i.x)&&n.y<=Math.max(t.y,i.y)&&n.y>=Math.min(t.y,i.y)}function to(t){return t>0?1:t<0?-1:0}function bg(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&wh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}function nr(t,n){return Gt(t.prev,t,t.next)<0?Gt(t,n,t.next)>=0&&Gt(t,t.prev,n)>=0:Gt(t,n,t.prev)<0||Gt(t,t.next,n)<0}function Sg(t,n){let i=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do{if(i.y>a!==i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x)s=!s;i=i.next}while(i!==t);return s}function Rh(t,n){let i=new ba(t.i,t.x,t.y),s=new ba(n.i,n.x,n.y),o=t.next,a=n.prev;return t.next=n,n.prev=t,i.next=o,o.prev=i,s.next=i,i.prev=s,a.next=s,s.prev=a,s}function Nc(t,n,i,s){let o=new ba(t,n,i);if(!s)o.prev=o,o.next=o;else o.next=s.next,o.prev=s,s.next.prev=o,s.next=o;return o}function ir(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ba(t,n,i){this.i=t,this.x=n,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Eg(t,n,i,s){let o=0;for(let a=n,c=i-s;a<i;a+=s)o+=(t[c]-t[a])*(t[a+1]+t[c+1]),c=a;return o}class js{static area(t){let n=t.length,i=0;for(let s=n-1,o=0;o<n;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*0.5}static isClockWise(t){return js.area(t)<0}static triangulateShape(t,n){let i=[],s=[],o=[];Oc(t),Dc(i,t);let a=t.length;n.forEach(Oc);for(let h=0;h<n.length;h++)s.push(a),a+=n[h].length,Dc(i,n[h]);let c=lg.triangulate(i,s);for(let h=0;h<c.length;h+=3)o.push(c.slice(h,h+3));return o}}function Oc(t){let n=t.length;if(n>2&&t[n-1].equals(t[0]))t.pop()}function Dc(t,n){for(let i=0;i<n.length;i++)t.push(n[i].x),t.push(n[i].y)}class Wi extends Ot{constructor(t=new ki([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),n={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];a(u)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(o,2)),this.computeVertexNormals();function a(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:0.2,_=n.bevelSize!==void 0?n.bevelSize:f-0.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,M=n.bevelSegments!==void 0?n.bevelSegments:3,g=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:Tg,A,v=!1,w,N,C,P;if(g)A=g.getSpacedPoints(d),v=!0,m=!1,w=g.computeFrenetFrames(d,!1),N=new L,C=new L,P=new L;if(!m)M=0,f=0,_=0,y=0;let V=c.extractPoints(u),{shape:T,holes:E}=V;if(!js.isClockWise(T)){T=T.reverse();for(let j=0,_e=E.length;j<_e;j++){let F=E[j];if(js.isClockWise(F))E[j]=F.reverse()}}let X=js.triangulateShape(T,E),Z=T;for(let j=0,_e=E.length;j<_e;j++){let F=E[j];T=T.concat(F)}function J(j,_e,F){if(!_e)console.error("THREE.ExtrudeGeometry: vec does not exist");return j.clone().addScaledVector(_e,F)}let te=T.length,Q=X.length;function ce(j,_e,F){let Fe,pe,He,he=j.x-_e.x,Qe=j.y-_e.y,ve=F.x-j.x,Ne=F.y-j.y,I=he*he+Qe*Qe,b=he*Ne-Qe*ve;if(Math.abs(b)>Number.EPSILON){let k=Math.sqrt(I),re=Math.sqrt(ve*ve+Ne*Ne),ae=_e.x-Qe/k,ee=_e.y+he/k,Ze=F.x-Ne/re,Te=F.y+ve/re,Ie=((Ze-ae)*Ne-(Te-ee)*ve)/(he*Ne-Qe*ve);Fe=ae+he*Ie-j.x,pe=ee+Qe*Ie-j.y;let nt=Fe*Fe+pe*pe;if(nt<=2)return new le(Fe,pe);else He=Math.sqrt(nt/2)}else{let k=!1;if(he>Number.EPSILON){if(ve>Number.EPSILON)k=!0}else if(he<-Number.EPSILON){if(ve<-Number.EPSILON)k=!0}else if(Math.sign(Qe)===Math.sign(Ne))k=!0;if(k)Fe=-Qe,pe=he,He=Math.sqrt(I);else Fe=he,pe=Qe,He=Math.sqrt(I/2)}return new le(Fe/He,pe/He)}let K=[];for(let j=0,_e=Z.length,F=_e-1,Fe=j+1;j<_e;j++,F++,Fe++){if(F===_e)F=0;if(Fe===_e)Fe=0;K[j]=ce(Z[j],Z[F],Z[Fe])}let be=[],Se,Je=K.concat();for(let j=0,_e=E.length;j<_e;j++){let F=E[j];Se=[];for(let Fe=0,pe=F.length,He=pe-1,he=Fe+1;Fe<pe;Fe++,He++,he++){if(He===pe)He=0;if(he===pe)he=0;Se[Fe]=ce(F[Fe],F[He],F[he])}be.push(Se),Je=Je.concat(Se)}for(let j=0;j<M;j++){let _e=j/M,F=f*Math.cos(_e*Math.PI/2),Fe=_*Math.sin(_e*Math.PI/2)+y;for(let pe=0,He=Z.length;pe<He;pe++){let he=J(Z[pe],K[pe],Fe);ue(he.x,he.y,-F)}for(let pe=0,He=E.length;pe<He;pe++){let he=E[pe];Se=be[pe];for(let Qe=0,ve=he.length;Qe<ve;Qe++){let Ne=J(he[Qe],Se[Qe],Fe);ue(Ne.x,Ne.y,-F)}}}let ct=_+y;for(let j=0;j<te;j++){let _e=m?J(T[j],Je[j],ct):T[j];if(!v)ue(_e.x,_e.y,0);else C.copy(w.normals[0]).multiplyScalar(_e.x),N.copy(w.binormals[0]).multiplyScalar(_e.y),P.copy(A[0]).add(C).add(N),ue(P.x,P.y,P.z)}for(let j=1;j<=d;j++)for(let _e=0;_e<te;_e++){let F=m?J(T[_e],Je[_e],ct):T[_e];if(!v)ue(F.x,F.y,p/d*j);else C.copy(w.normals[j]).multiplyScalar(F.x),N.copy(w.binormals[j]).multiplyScalar(F.y),P.copy(A[j]).add(C).add(N),ue(P.x,P.y,P.z)}for(let j=M-1;j>=0;j--){let _e=j/M,F=f*Math.cos(_e*Math.PI/2),Fe=_*Math.sin(_e*Math.PI/2)+y;for(let pe=0,He=Z.length;pe<He;pe++){let he=J(Z[pe],K[pe],Fe);ue(he.x,he.y,p+F)}for(let pe=0,He=E.length;pe<He;pe++){let he=E[pe];Se=be[pe];for(let Qe=0,ve=he.length;Qe<ve;Qe++){let Ne=J(he[Qe],Se[Qe],Fe);if(!v)ue(Ne.x,Ne.y,p+F);else ue(Ne.x,Ne.y+A[d-1].y,A[d-1].x+F)}}}B(),q();function B(){let j=s.length/3;if(m){let _e=0,F=te*_e;for(let Fe=0;Fe<Q;Fe++){let pe=X[Fe];de(pe[2]+F,pe[1]+F,pe[0]+F)}_e=d+M*2,F=te*_e;for(let Fe=0;Fe<Q;Fe++){let pe=X[Fe];de(pe[0]+F,pe[1]+F,pe[2]+F)}}else{for(let _e=0;_e<Q;_e++){let F=X[_e];de(F[2],F[1],F[0])}for(let _e=0;_e<Q;_e++){let F=X[_e];de(F[0]+te*d,F[1]+te*d,F[2]+te*d)}}i.addGroup(j,s.length/3-j,0)}function q(){let j=s.length/3,_e=0;ye(Z,_e),_e+=Z.length;for(let F=0,Fe=E.length;F<Fe;F++){let pe=E[F];ye(pe,_e),_e+=pe.length}i.addGroup(j,s.length/3-j,1)}function ye(j,_e){let F=j.length;while(--F>=0){let Fe=F,pe=F-1;if(pe<0)pe=j.length-1;for(let He=0,he=d+M*2;He<he;He++){let Qe=te*He,ve=te*(He+1),Ne=_e+Fe+Qe,I=_e+pe+Qe,b=_e+pe+ve,k=_e+Fe+ve;De(Ne,I,b,k)}}}function ue(j,_e,F){h.push(j),h.push(_e),h.push(F)}function de(j,_e,F){Ye(j),Ye(_e),Ye(F);let Fe=s.length/3,pe=x.generateTopUV(i,s,Fe-3,Fe-2,Fe-1);Ue(pe[0]),Ue(pe[1]),Ue(pe[2])}function De(j,_e,F,Fe){Ye(j),Ye(_e),Ye(Fe),Ye(_e),Ye(F),Ye(Fe);let pe=s.length/3,He=x.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);Ue(He[0]),Ue(He[1]),Ue(He[3]),Ue(He[1]),Ue(He[2]),Ue(He[3])}function Ye(j){s.push(h[j*3+0]),s.push(h[j*3+1]),s.push(h[j*3+2])}function Ue(j){o.push(j.x),o.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Ag(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let s=t.options.extrudePath;if(s!==void 0)t.options.extrudePath=new oo[s.type]().fromJSON(s);return new Wi(i,t.options)}}var Tg={generateTopUV:function(t,n,i,s,o){let a=n[i*3],c=n[i*3+1],h=n[s*3],u=n[s*3+1],d=n[o*3],p=n[o*3+1];return[new le(a,c),new le(h,u),new le(d,p)]},generateSideWallUV:function(t,n,i,s,o,a){let c=n[i*3],h=n[i*3+1],u=n[i*3+2],d=n[s*3],p=n[s*3+1],m=n[s*3+2],f=n[o*3],_=n[o*3+1],y=n[o*3+2],M=n[a*3],g=n[a*3+1],x=n[a*3+2];if(Math.abs(h-p)<Math.abs(c-d))return[new le(c,1-u),new le(d,1-m),new le(f,1-y),new le(M,1-x)];else return[new le(h,1-u),new le(p,1-m),new le(_,1-y),new le(g,1-x)]}};function Ag(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);if(i.options=Object.assign({},n),n.extrudePath!==void 0)i.options.extrudePath=n.extrudePath.toJSON();return i}class fr extends Ot{constructor(t=1,n=32,i=16,s=0,o=Math.PI*2,a=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let h=Math.min(a+c,Math.PI),u=0,d=[],p=new L,m=new L,f=[],_=[],y=[],M=[];for(let g=0;g<=i;g++){let x=[],A=g/i,v=0;if(g===0&&a===0)v=0.5/n;else if(g===i&&h===Math.PI)v=-0.5/n;for(let w=0;w<=n;w++){let N=w/n;p.x=-t*Math.cos(s+N*o)*Math.sin(a+A*c),p.y=t*Math.cos(a+A*c),p.z=t*Math.sin(s+N*o)*Math.sin(a+A*c),_.push(p.x,p.y,p.z),m.copy(p).normalize(),y.push(m.x,m.y,m.z),M.push(N+v,1-A),x.push(u++)}d.push(x)}for(let g=0;g<i;g++)for(let x=0;x<n;x++){let A=d[g][x+1],v=d[g][x],w=d[g+1][x],N=d[g+1][x+1];if(g!==0||a>0)f.push(A,v,N);if(g!==i-1||h<Math.PI)f.push(v,w,N)}this.setIndex(f),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pr extends Ot{constructor(t=1,n=0.4,i=12,s=48,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],h=[],u=[],d=new L,p=new L,m=new L;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let y=_/s*o,M=f/i*Math.PI*2;p.x=(t+n*Math.cos(M))*Math.cos(y),p.y=(t+n*Math.cos(M))*Math.sin(y),p.z=n*Math.sin(M),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let y=(s+1)*f+_-1,M=(s+1)*(f-1)+_-1,g=(s+1)*(f-1)+_,x=(s+1)*f+_;a.push(y,M,x),a.push(M,g,x)}this.setIndex(a),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class So extends Ot{constructor(t=new Xa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,i=1,s=8,o=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new L,h=new L,u=new le,d=new L,p=[],m=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(f,2));function y(){for(let A=0;A<n;A++)M(A);M(o===!1?n:0),x(),g()}function M(A){d=t.getPointAt(A/n,d);let v=a.normals[A],w=a.binormals[A];for(let N=0;N<=s;N++){let C=N/s*Math.PI*2,P=Math.sin(C),V=-Math.cos(C);h.x=V*v.x+P*w.x,h.y=V*v.y+P*w.y,h.z=V*v.z+P*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+i*h.x,c.y=d.y+i*h.y,c.z=d.z+i*h.z,p.push(c.x,c.y,c.z)}}function g(){for(let A=1;A<=n;A++)for(let v=1;v<=s;v++){let w=(s+1)*(A-1)+(v-1),N=(s+1)*A+(v-1),C=(s+1)*A+v,P=(s+1)*(A-1)+v;_.push(w,N,P),_.push(N,C,P)}}function x(){for(let A=0;A<=n;A++)for(let v=0;v<=s;v++)u.x=A/n,u.y=v/s,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new So(new oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class je extends Sn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _n extends je{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function no(t,n,i){if(!t||!i&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function wg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Rg(t){function n(o,a){return t[o]-t[a]}let i=t.length,s=Array(i);for(let o=0;o!==i;++o)s[o]=o;return s.sort(n),s}function Uc(t,n,i){let s=t.length,o=new t.constructor(s);for(let a=0,c=0;c!==s;++a){let h=i[a]*n;for(let u=0;u!==n;++u)o[c++]=t[h+u]}return o}function Ch(t,n,i,s){let o=1,a=t[0];while(a!==void 0&&a[s]===void 0)a=t[o++];if(a===void 0)return;let c=a[s];if(c===void 0)return;if(Array.isArray(c))do{if(c=a[s],c!==void 0)n.push(a.time),i.push.apply(i,c);a=t[o++]}while(a!==void 0);else if(c.toArray!==void 0)do{if(c=a[s],c!==void 0)n.push(a.time),c.toArray(i,i.length);a=t[o++]}while(a!==void 0);else do{if(c=a[s],c!==void 0)n.push(a.time),i.push(c);a=t[o++]}while(a!==void 0)}class Vi{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=n[++i],t<s)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];if(t<c)i=2,o=c;for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}while(i<a){let c=i+a>>>1;if(t<n[c])a=c;else i=c+1}if(s=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)n[a]=i[o+a];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ph extends Vi{constructor(t,n,i,s){super(t,n,i,s);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:o=t,c=2*n-i;break;case 2402:o=s.length-2,c=n+s[o]-s[o+1];break;default:o=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,h=2*i-n;break;case 2402:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=n}let u=(i-n)*0.5,d=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-i),this._offsetPrev=o*d,this._offsetNext=a*d}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(i-n)/(s-n),y=_*_,M=y*_,g=-m*M+2*m*y-m*_,x=(1+m)*M+(-1.5-2*m)*y+(-0.5+m)*_+1,A=(-1-f)*M+(1.5+f)*y+0.5*_,v=f*M-f*y;for(let w=0;w!==c;++w)o[w]=g*a[d+w]+x*a[u+w]+A*a[h+w]+v*a[p+w];return o}}class Ih extends Vi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(i-n)/(s-n),p=1-d;for(let m=0;m!==c;++m)o[m]=a[u+m]*p+a[h+m]*d;return o}}class Lh extends Vi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Wn{constructor(t,n,i,s){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(n,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();if(s!==t.DefaultInterpolation)i.interpolation=s}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,o=0,a=s-1;while(o!==s&&i[o]<t)++o;while(a!==-1&&i[a]>n)--a;if(++a,o!==0||a!==s){if(o>=a)a=Math.max(a,1),o=a-1;let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let i=this.times,s=this.values,o=i.length;if(o===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let c=0;c!==o;c++){let h=i[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0){if(wg(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===2302,o=t.length-1,a=1;for(let c=1;c<o;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!s){let p=c*i,m=p-i,f=p+i;for(let _=0;_!==i;++_){let y=n[p+_];if(y!==n[m+_]||y!==n[f+_]){h=!0;break}}}else h=!0;if(h){if(c!==a){t[a]=t[c];let p=c*i,m=a*i;for(let f=0;f!==i;++f)n[m+f]=n[p+f]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,h=a*i,u=0;u!==i;++u)n[h+u]=n[c+u];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=n.slice(0,a*i);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),s=new this.constructor(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}}Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=2301;class Xi extends Wn{constructor(t,n,i){super(t,n,i)}}Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=2300;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ya extends Wn{}Ya.prototype.ValueTypeName="color";class _i extends Wn{}_i.prototype.ValueTypeName="number";class Fh extends Vi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-n)/(s-n),u=t*c;for(let d=u+c;u!==d;u+=4)fn.slerpFlat(o,0,a,u-c,a,u,h);return o}}class yi extends Wn{InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}}yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;class qi extends Wn{constructor(t,n,i){super(t,n,i)}}qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=2300;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;class xi extends Wn{}xi.prototype.ValueTypeName="vector";class Ka{constructor(t="",n=-1,i=[],s=2500){if(this.name=t,this.tracks=i,this.duration=n,this.blendMode=s,this.uuid=Pn(),this.duration<0)this.resetDuration()}static parse(t){let n=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,c=i.length;a!==c;++a)n.push(Pg(i[a]).scale(s));let o=new this(t.name,t.duration,n,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){let n=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,a=i.length;o!==a;++o)n.push(Wn.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(t,n,i,s){let o=n.length,a=[];for(let c=0;c<o;c++){let h=[],u=[];h.push((c+o-1)%o,c,(c+1)%o),u.push(0,1,0);let d=Rg(h);if(h=Uc(h,1,d),u=Uc(u,1,d),!s&&h[0]===0)h.push(o),u.push(u[0]);a.push(new _i(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/i))}return new this(t,-1,a)}static findByName(t,n){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===n)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,n,i){let s={},o=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(o);if(d&&d.length>1){let p=d[1],m=s[p];if(!m)s[p]=m=[];m.push(u)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],n,i));return a}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(p,m,f,_,y){if(f.length!==0){let M=[],g=[];if(Ch(f,M,g,_),M.length!==0)y.push(new p(m,M,g))}},s=[],o=t.name||"default",a=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let f={},_;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let y=0;y<m[_].morphTargets.length;y++)f[m[_].morphTargets[y]]=-1;for(let y in f){let M=[],g=[];for(let x=0;x!==m[_].morphTargets.length;++x){let A=m[_];M.push(A.time),g.push(A.morphTarget===y?1:0)}s.push(new _i(".morphTargetInfluence["+y+"]",M,g))}h=f.length*a}else{let f=".bones["+n[p].name+"]";i(xi,f+".position",m,"pos",s),i(yi,f+".quaternion",m,"rot",s),i(xi,f+".scale",m,"scl",s)}}if(s.length===0)return null;return new this(o,h,s,c)}resetDuration(){let t=this.tracks,n=0;for(let i=0,s=t.length;i!==s;++i){let o=this.tracks[i];n=Math.max(n,o.times[o.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Cg(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return Ya;case"quaternion":return yi;case"bool":case"boolean":return Xi;case"string":return qi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function Pg(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=Cg(t.type);if(t.times===void 0){let i=[],s=[];Ch(t.keys,i,s,"value"),t.times=i,t.values=s}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var mi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Nh{constructor(t,n,i){let s=this,o=!1,a=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(d){if(c++,o===!1){if(s.onStart!==void 0)s.onStart(d,a,c)}o=!0},this.itemEnd=function(d){if(a++,s.onProgress!==void 0)s.onProgress(d,a,c);if(a===c){if(o=!1,s.onLoad!==void 0)s.onLoad()}},this.itemError=function(d){if(s.onError!==void 0)s.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let f=u[p],_=u[p+1];if(f.global)f.lastIndex=0;if(f.test(d))return _}return null}}}var Ig=new Nh;class vi{constructor(t){this.manager=t!==void 0?t:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,o){i.load(t,s,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ti={};class Oh extends Error{constructor(t,n){super(t);this.response=n}}class Eo extends vi{constructor(t){super(t)}load(t,n,i,s){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=mi.get(t);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(o);this.manager.itemEnd(t)},0),o;if(ti[t]!==void 0){ti[t].push({onLoad:n,onProgress:i,onError:s});return}ti[t]=[],ti[t].push({onLoad:n,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(a).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=ti[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=m?parseInt(m):0,_=f!==0,y=0,M=new ReadableStream({start(g){x();function x(){p.read().then(({done:A,value:v})=>{if(A)g.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:f});for(let N=0,C=d.length;N<C;N++){let P=d[N];if(P.onProgress)P.onProgress(w)}g.enqueue(v),x()}},(A)=>{g.error(A)})}}});return new Response(M)}else throw new Oh(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(m);return u.arrayBuffer().then((_)=>f.decode(_))}}}).then((u)=>{mi.add(t,u);let d=ti[t];delete ti[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onLoad)f.onLoad(u)}}).catch((u)=>{let d=ti[t];if(d===void 0)throw this.manager.itemError(t),u;delete ti[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onError)f.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Dh extends vi{constructor(t){super(t)}load(t,n,i,s){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=mi.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){if(n)n(a);o.manager.itemEnd(t)},0),a;let c=Qs("img");function h(){if(d(),mi.add(t,this),n)n(this);o.manager.itemEnd(t)}function u(p){if(d(),s)s(p);o.manager.itemError(t),o.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return o.manager.itemStart(t),c.src=t,c}}class Ja extends vi{constructor(t){super(t)}load(t,n,i,s){let o=new Yt,a=new Dh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){if(o.image=c,o.needsUpdate=!0,n!==void 0)n(o)},i,s),o}}class mr extends Nt{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new We(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Za extends mr{constructor(t,n,i){super(t,i);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var _a=new it,Bc=new L,Hc=new L;class To{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bc),Hc.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Hc),n.updateMatrixWorld(),_a.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),i.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),i.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Uh extends To{constructor(){super(new Zt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,i=Ms*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||n.far;if(i!==n.fov||s!==n.aspect||o!==n.far)n.fov=i,n.aspect=s,n.far=o,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class $a extends mr{constructor(t,n,i=0,s=Math.PI/3,o=0,a=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Uh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var zc=new it,Vs=new L,xa=new L;class Bh extends To{constructor(){super(new Zt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,o=t.distance||i.far;if(o!==i.far)i.far=o,i.updateProjectionMatrix();Vs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vs),xa.copy(i.position),xa.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(xa),i.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),zc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc)}}class Yi extends mr{constructor(t,n,i=0,s=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hh extends To{constructor(){super(new or(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class gr extends mr{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ki{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let i=0,s=t.length;i<s;i++)n+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(n))}catch(i){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class ja extends vi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,i,s){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=mi.get(t);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then((u)=>{if(n)n(u);o.manager.itemEnd(t)}).catch((u)=>{if(s)s(u)});return}return setTimeout(function(){if(n)n(a);o.manager.itemEnd(t)},0),a}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(u){if(mi.add(t,u),n)n(u);return o.manager.itemEnd(t),u}).catch(function(u){if(s)s(u);mi.remove(t),o.manager.itemError(t),o.manager.itemEnd(t)});mi.add(t,h),o.manager.itemStart(t)}}var Qa="\\[\\]\\.:\\/",Lg=new RegExp("["+Qa+"]","g"),el="[^"+Qa+"]",Fg="[^"+Qa.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",el),Og=/(WCOD+)?/.source.replace("WCOD",Fg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),Bg=new RegExp("^"+Ng+Og+Dg+Ug+"$"),Hg=["material","materials","bones","map"];class zh{constructor(t,n,i){let s=i||It.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];if(s!==void 0)s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}}class It{constructor(t,n,i){this.path=n,this.parsedPath=i||It.parseTrackName(n),this.node=It.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){if(!(t&&t.isAnimationObjectGroup))return new It(t,n,i);else return new It.Composite(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let n=Bg.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);if(Hg.indexOf(o)!==-1)i.nodeName=i.nodeName.substring(0,s),i.objectName=o}if(i.propertyName===null||i.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:i,propertyName:s,propertyIndex:o}=n;if(!t)t=It.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[o]!==void 0)o=t.morphTargetDictionary[o]}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else if(a.fromArray!==void 0&&a.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))h=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=zh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function tl(t,n){if(n===Zc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===sr||n===ho){let i=t.getIndex();if(i===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),i=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let s=i.count-2,o=[];if(n===sr)for(let c=1;c<=s;c++)o.push(i.getX(0)),o.push(i.getX(c)),o.push(i.getX(c+1));else for(let c=0;c<s;c++)if(c%2===0)o.push(i.getX(c)),o.push(i.getX(c+1)),o.push(i.getX(c+2));else o.push(i.getX(c+2)),o.push(i.getX(c+1)),o.push(i.getX(c));if(o.length/3!==s)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=t.clone();return a.setIndex(o),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class al extends vi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Kh(n)}),this.register(function(n){return new Jh(n)}),this.register(function(n){return new su(n)}),this.register(function(n){return new ru(n)}),this.register(function(n){return new ou(n)}),this.register(function(n){return new $h(n)}),this.register(function(n){return new jh(n)}),this.register(function(n){return new Qh(n)}),this.register(function(n){return new eu(n)}),this.register(function(n){return new Yh(n)}),this.register(function(n){return new tu(n)}),this.register(function(n){return new Zh(n)}),this.register(function(n){return new iu(n)}),this.register(function(n){return new nu(n)}),this.register(function(n){return new Xh(n)}),this.register(function(n){return new au(n)}),this.register(function(n){return new lu(n)})}load(t,n,i,s){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=Ki.extractUrlBase(t);a=Ki.resolveURL(u,this.path)}else a=Ki.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(s)s(u);else console.error(u);o.manager.itemError(t),o.manager.itemEnd(t)},h=new Eo(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{o.parse(u,a,function(d){n(d),o.manager.itemEnd(t)},c)}catch(d){c(d)}},i,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,i,s){let o,a={},c={},h=new TextDecoder;if(typeof t==="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===cu){try{a[xt.KHR_BINARY_GLTF]=new hu(t)}catch(p){if(s)s(p);return}o=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){if(s)s(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new mu(o,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let p=this.pluginCallbacks[d](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,a[p.name]=!0}if(o.extensionsUsed)for(let d=0;d<o.extensionsUsed.length;++d){let p=o.extensionsUsed[d],m=o.extensionsRequired||[];switch(p){case xt.KHR_MATERIALS_UNLIT:a[p]=new qh;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[p]=new uu(o,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[p]=new du;break;case xt.KHR_MESH_QUANTIZATION:a[p]=new fu;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(a),u.setPlugins(c),u.parse(i,s)}parseAsync(t,n){let i=this;return new Promise(function(s,o){i.parse(t,n,s,o)})}}function Gg(){let t={};return{get:function(n){return t[n]},add:function(n,i){t[n]=i},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xh{constructor(t){this.parser=t,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let i=0,s=n.length;i<s;i++){let o=n[i];if(o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let n=this.parser,i="light:"+t,s=n.cache.get(i);if(s)return s;let o=n.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],u,d=new We(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],qn);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new gr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Yi(d),u.distance=p;break;case"spot":u=new $a(d),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ii(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),s=Promise.resolve(u),n.cache.add(i,s),s}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,i=this.parser,o=i.json.nodes[t],c=(o.extensions&&o.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return i._getNodeRef(n.cache,c,h)})}}class qh{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(t,n,i){let s=[];t.color=new We(1,1,1),t.opacity=1;let o=n.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],qn),t.opacity=a[3]}if(o.baseColorTexture!==void 0)s.push(i.assignTexture(t,"map",o.baseColorTexture,Gn))}return Promise.all(s)}}class Yh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;if(o!==void 0)n.emissiveIntensity=o;return Promise.resolve()}}class Kh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0)n.clearcoat=a.clearcoatFactor;if(a.clearcoatTexture!==void 0)o.push(i.assignTexture(n,"clearcoatMap",a.clearcoatTexture));if(a.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=a.clearcoatRoughnessFactor;if(a.clearcoatRoughnessTexture!==void 0)o.push(i.assignTexture(n,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture));if(a.clearcoatNormalTexture!==void 0){if(o.push(i.assignTexture(n,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0){let c=a.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new le(c,c)}}return Promise.all(o)}}class Jh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return n.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Zh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.iridescenceFactor!==void 0)n.iridescence=a.iridescenceFactor;if(a.iridescenceTexture!==void 0)o.push(i.assignTexture(n,"iridescenceMap",a.iridescenceTexture));if(a.iridescenceIor!==void 0)n.iridescenceIOR=a.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(a.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum;if(a.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum;if(a.iridescenceThicknessTexture!==void 0)o.push(i.assignTexture(n,"iridescenceThicknessMap",a.iridescenceThicknessTexture));return Promise.all(o)}}class $h{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];n.sheenColor=new We(0,0,0),n.sheenRoughness=0,n.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let c=a.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],qn)}if(a.sheenRoughnessFactor!==void 0)n.sheenRoughness=a.sheenRoughnessFactor;if(a.sheenColorTexture!==void 0)o.push(i.assignTexture(n,"sheenColorMap",a.sheenColorTexture,Gn));if(a.sheenRoughnessTexture!==void 0)o.push(i.assignTexture(n,"sheenRoughnessMap",a.sheenRoughnessTexture));return Promise.all(o)}}class jh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.transmissionFactor!==void 0)n.transmission=a.transmissionFactor;if(a.transmissionTexture!==void 0)o.push(i.assignTexture(n,"transmissionMap",a.transmissionTexture));return Promise.all(o)}}class Qh{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0)o.push(i.assignTexture(n,"thicknessMap",a.thicknessTexture));n.attenuationDistance=a.attenuationDistance||1/0;let c=a.attenuationColor||[1,1,1];return n.attenuationColor=new We().setRGB(c[0],c[1],c[2],qn),Promise.all(o)}}class eu{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return n.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class tu{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0)o.push(i.assignTexture(n,"specularIntensityMap",a.specularTexture));let c=a.specularColorFactor||[1,1,1];if(n.specularColor=new We().setRGB(c[0],c[1],c[2],qn),a.specularColorTexture!==void 0)o.push(i.assignTexture(n,"specularColorMap",a.specularColorTexture,Gn));return Promise.all(o)}}class nu{constructor(t){this.parser=t,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0)o.push(i.assignTexture(n,"bumpMap",a.bumpTexture));return Promise.all(o)}}class iu{constructor(t){this.parser=t,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return _n}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.anisotropyStrength!==void 0)n.anisotropy=a.anisotropyStrength;if(a.anisotropyRotation!==void 0)n.anisotropyRotation=a.anisotropyRotation;if(a.anisotropyTexture!==void 0)o.push(i.assignTexture(n,"anisotropyMap",a.anisotropyTexture));return Promise.all(o)}}class su{constructor(t){this.parser=t,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],a=n.options.ktx2Loader;if(!a)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,o.source,a)}}class ru{constructor(t){this.parser=t,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],c=s.images[a.source],h=i.textureLoader;if(c.uri){let u=i.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return i.loadTextureImage(t,a.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class ou{constructor(t){this.parser=t,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],c=s.images[a.source],h=i.textureLoader;if(c.uri){let u=i.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return i.loadTextureImage(t,a.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class au{constructor(t){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return o.then(function(c){let h=s.byteOffset||0,u=s.byteLength||0,{count:d,byteStride:p}=s,m=new Uint8Array(c,h,u);if(a.decodeGltfBufferAsync)return a.decodeGltfBufferAsync(d,p,m,s.mode,s.filter).then(function(f){return f.buffer});else return a.ready.then(function(){let f=new ArrayBuffer(d*p);return a.decodeGltfBuffer(new Uint8Array(f),d,p,m,s.mode,s.filter),f})})}else return null}}class lu{constructor(t){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=n.meshes[i.mesh];for(let u of s.primitives)if(u.mode!==Fn.TRIANGLES&&u.mode!==Fn.TRIANGLE_STRIP&&u.mode!==Fn.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=i.extensions[this.name].attributes,c=[],h={};for(let u in a)c.push(this.parser.getDependency("accessor",a[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),p=d.isGroup?d.children:[d],m=u[0].count,f=[];for(let _ of p){let y=new it,M=new L,g=new fn,x=new L(1,1,1),A=new Kn(_.geometry,_.material,m);for(let v=0;v<m;v++){if(h.TRANSLATION)M.fromBufferAttribute(h.TRANSLATION,v);if(h.ROTATION)g.fromBufferAttribute(h.ROTATION,v);if(h.SCALE)x.fromBufferAttribute(h.SCALE,v);A.setMatrixAt(v,y.compose(M,g,x))}for(let v in h)if(v==="_COLOR_0"){let w=h[v];A.instanceColor=new Ss(w.array,w.itemSize,w.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE")_.geometry.setAttribute(v,h[v]);Nt.prototype.copy.call(A,_),this.parser.assignFinalMaterial(A),f.push(A)}if(d.isGroup)return d.clear(),d.add(...f),d;return f[0]})}}var cu="glTF",_r=12,Gh={JSON:1313821514,BIN:5130562};class hu{constructor(t){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,_r),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==cu)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_r,o=new DataView(t,_r),a=0;while(a<s){let c=o.getUint32(a,!0);a+=4;let h=o.getUint32(a,!0);if(a+=4,h===Gh.JSON){let u=new Uint8Array(t,_r+a,c);this.content=i.decode(u)}else if(h===Gh.BIN){let u=_r+a;this.body=t.slice(u,u+c)}a+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class uu{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let i=this.json,s=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},h={},u={};for(let d in a){let p=rl[d]||d.toLowerCase();c[p]=a[d]}for(let d in t.attributes){let p=rl[d]||d.toLowerCase();if(a[d]!==void 0){let m=i.accessors[t.attributes[d]],f=ws[m.componentType];u[p]=f.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",o).then(function(d){return new Promise(function(p,m){s.decodeDracoFile(d,function(f){for(let _ in f.attributes){let y=f.attributes[_],M=h[_];if(M!==void 0)y.normalized=M}p(f)},c,u,qn,m)})})}}class du{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class fu{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}}class ll extends Vi{constructor(t,n,i,s){super(t,n,i,s)}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s*3+s;for(let a=0;a!==s;a++)n[a]=i[o+a];return n}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=s-n,p=(i-n)/d,m=p*p,f=m*p,_=t*u,y=_-u,M=-2*f+3*m,g=f-m,x=1-M,A=g-m+p;for(let v=0;v!==c;v++){let w=a[y+v+c],N=a[y+v+h]*d,C=a[_+v+c],P=a[_+v]*d;o[v]=x*w+A*N+M*C+g*P}return o}}var kg=new fn;class pu extends ll{interpolate_(t,n,i,s){let o=super.interpolate_(t,n,i,s);return kg.fromArray(o).normalize().toArray(o),o}}var Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kh={9728:Sa,9729:co,9984:qc,9985:Kc,9986:Yc,9987:Ea},Wh={33071:Vc,33648:Xc,10497:Es},nl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wg={CUBICSPLINE:void 0,LINEAR:Ta,STEP:Jc},il={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vg(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kc});return t.DefaultMaterial}function Ji(t,n,i){for(let s in i.extensions)if(t[s]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[s]=i.extensions[s]}function ii(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function Xg(t,n,i){let s=!1,o=!1,a=!1;for(let d=0,p=n.length;d<p;d++){let m=n[d];if(m.POSITION!==void 0)s=!0;if(m.NORMAL!==void 0)o=!0;if(m.COLOR_0!==void 0)a=!0;if(s&&o&&a)break}if(!s&&!o&&!a)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,p=n.length;d<p;d++){let m=n[d];if(s){let f=m.POSITION!==void 0?i.getDependency("accessor",m.POSITION):t.attributes.position;c.push(f)}if(o){let f=m.NORMAL!==void 0?i.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(f)}if(a){let f=m.COLOR_0!==void 0?i.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(f)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let p=d[0],m=d[1],f=d[2];if(s)t.morphAttributes.position=p;if(o)t.morphAttributes.normal=m;if(a)t.morphAttributes.color=f;return t.morphTargetsRelative=!0,t})}function qg(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let i=0,s=n.weights.length;i<s;i++)t.morphTargetInfluences[i]=n.weights[i];if(n.extras&&Array.isArray(n.extras.targetNames)){let i=n.extras.targetNames;if(t.morphTargetInfluences.length===i.length){t.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++)t.morphTargetDictionary[i[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yg(t){let n,i=t.extensions&&t.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(i)n="draco:"+i.bufferView+":"+i.indices+":"+sl(i.attributes);else n=t.indices+":"+sl(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let s=0,o=t.targets.length;s<o;s++)n+=":"+sl(t.targets[s]);return n}function sl(t){let n="",i=Object.keys(t).sort();for(let s=0,o=i.length;s<o;s++)n+=i[s]+":"+t[i[s]]+";";return n}function ol(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kg(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Jg=new it;class mu{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Gg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,a=-1;if(typeof navigator<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,o=c.indexOf("Firefox")>-1,a=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||i&&s<17||o&&a<98)this.textureLoader=new Ja(this.options.manager);else this.textureLoader=new ja(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ji(o,c,s),ii(c,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s].joints;for(let c=0,h=a.length;c<h;c++)t[a[c]].isBone=!0}for(let s=0,o=t.length;s<o;s++){let a=t[s];if(a.mesh!==void 0){if(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0)i[a.mesh].isSkinnedMesh=!0}if(a.camera!==void 0)this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;let s=i.clone(),o=(a,c)=>{let h=this.associations.get(a);if(h!=null)this.associations.set(c,h);for(let[u,d]of a.children.entries())o(d,c.children[u])};return o(i,s),s.name+="_instance_"+t.uses[n]++,s}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){let s=t(n[i]);if(s)return s}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let i=[];for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)i.push(o)}return i}getDependency(t,n){let i=t+":"+n,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(n);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(n)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(n)});break;case"accessor":s=this.loadAccessor(n);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(n)});break;case"buffer":s=this.loadBuffer(n);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(n)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(n)});break;case"skin":s=this.loadSkin(n);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(n)});break;case"camera":s=this.loadCamera(n);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,n)}),!s)throw Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let n=this.cache.get(t);if(!n){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(s.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,a){i.load(Ki.resolveURL(n.uri,s.path),o,void 0,function(){a(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){let s=n.byteLength||0,o=n.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(t){let n=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=nl[s.type],c=ws[s.componentType],h=s.normalized===!0,u=new c(s.count*a);return Promise.resolve(new Ut(u,a,h))}let o=[];if(s.bufferView!==void 0)o.push(this.getDependency("bufferView",s.bufferView));else o.push(null);if(s.sparse!==void 0)o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView));return Promise.all(o).then(function(a){let c=a[0],h=nl[s.type],u=ws[s.componentType],d=u.BYTES_PER_ELEMENT,p=d*h,m=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,y,M;if(f&&f!==p){let g=Math.floor(m/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,A=n.cache.get(x);if(!A)y=new u(c,g*f,s.count*f/d),A=new lr(y,f/d),n.cache.add(x,A);M=new Di(A,h,m%f/d,_)}else{if(c===null)y=new u(s.count*h);else y=new u(c,m,s.count*h);M=new Ut(y,h,_)}if(s.sparse!==void 0){let g=nl.SCALAR,x=ws[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new x(a[1],A,s.sparse.count*g),N=new u(a[2],v,s.sparse.count*h);if(c!==null)M=new Ut(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let C=0,P=w.length;C<P;C++){let V=w[C];if(M.setX(V,N[C*h]),h>=2)M.setY(V,N[C*h+1]);if(h>=3)M.setZ(V,N[C*h+2]);if(h>=4)M.setW(V,N[C*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=_}return M})}loadTexture(t){let n=this.json,i=this.options,o=n.textures[t].source,a=n.images[o],c=this.textureLoader;if(a.uri){let h=i.manager.getHandler(a.uri);if(h!==null)c=h}return this.loadTextureImage(t,o,c)}loadTextureImage(t,n,i){let s=this,o=this.json,a=o.textures[t],c=o.images[n],h=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,i).then(function(d){if(d.flipY=!1,d.name=a.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(o.samplers||{})[a.sampler]||{};return d.magFilter=kh[m.magFilter]||co,d.minFilter=kh[m.minFilter]||Ea,d.wrapS=Wh[m.wrapS]||Es,d.wrapT=Wh[m.wrapT]||Es,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Sa&&d.minFilter!==co,s.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let i=this,s=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let a=s.images[t],c=self.URL||self.webkitURL,h=a.uri||"",u=!1;if(a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:a.mimeType});return h=c.createObjectURL(m),h});else if(a.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(p){return new Promise(function(m,f){let _=m;if(n.isImageBitmapLoader===!0)_=function(y){let M=new Yt(y);M.needsUpdate=!0,m(M)};n.load(Ki.resolveURL(p,o.path),_,void 0,f)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return ii(p,a),p.userData.mimeType=a.mimeType||Kg(a.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=d,d}assignTexture(t,n,i,s){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0)a=a.clone(),a.channel=i.texCoord;if(o.extensions[xt.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=o.associations.get(a);a=o.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),o.associations.set(a,h)}}if(s!==void 0)a.colorSpace=s;return t[n]=a,a})}assignFinalMaterial(t){let{geometry:n,material:i}=t,s=n.attributes.tangent===void 0,o=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+i.uuid,h=this.cache.get(c);if(!h)h=new zi,Sn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(c,h);i=h}else if(t.isLine){let c="LineBasicMaterial:"+i.uuid,h=this.cache.get(c);if(!h)h=new _o,Sn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(c,h);i=h}if(s||o||a){let c="ClonedMaterial:"+i.uuid+":";if(s)c+="derivative-tangents:";if(o)c+="vertex-colors:";if(a)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=i.clone(),o)h.vertexColors=!0;if(a)h.flatShading=!0;if(s){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(i))}i=h}t.material=i}getMaterialType(){return je}loadMaterial(t){let n=this,i=this.json,s=this.extensions,o=i.materials[t],a,c={},h=o.extensions||{},u=[];if(h[xt.KHR_MATERIALS_UNLIT]){let p=s[xt.KHR_MATERIALS_UNLIT];a=p.getMaterialType(),u.push(p.extendParams(c,o,n))}else{let p=o.pbrMetallicRoughness||{};if(c.color=new We(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],qn),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,Gn));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(o.doubleSided===!0)c.side=Bi;let d=o.alphaMode||il.OPAQUE;if(d===il.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===il.MASK)c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:0.5;if(o.normalTexture!==void 0&&a!==ln){if(u.push(n.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new le(1,1),o.normalTexture.scale!==void 0){let p=o.normalTexture.scale;c.normalScale.set(p,p)}}if(o.occlusionTexture!==void 0&&a!==ln){if(u.push(n.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0)c.aoMapIntensity=o.occlusionTexture.strength}if(o.emissiveFactor!==void 0&&a!==ln){let p=o.emissiveFactor;c.emissive=new We().setRGB(p[0],p[1],p[2],qn)}if(o.emissiveTexture!==void 0&&a!==ln)u.push(n.assignTexture(c,"emissiveMap",o.emissiveTexture,Gn));return Promise.all(u).then(function(){let p=new a(c);if(o.name)p.name=o.name;if(ii(p,o),n.associations.set(p,{materials:t}),o.extensions)Ji(s,p,o);return p})}createUniqueName(t){let n=It.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,i=this.extensions,s=this.primitiveCache;function o(c){return i[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return Vh(h,c,n)})}let a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Yg(u),p=s[d];if(p)a.push(p.promise);else{let m;if(u.extensions&&u.extensions[xt.KHR_DRACO_MESH_COMPRESSION])m=o(u);else m=Vh(new Ot,u,n);s[d]={primitive:u,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(t){let n=this,i=this.json,s=this.extensions,o=i.meshes[t],a=o.primitives,c=[];for(let h=0,u=a.length;h<u;h++){let d=a[h].material===void 0?Vg(this.cache):this.getDependency("material",a[h].material);c.push(d)}return c.push(n.loadGeometries(a)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],p=[];for(let f=0,_=d.length;f<_;f++){let y=d[f],M=a[f],g,x=u[f];if(M.mode===Fn.TRIANGLES||M.mode===Fn.TRIANGLE_STRIP||M.mode===Fn.TRIANGLE_FAN||M.mode===void 0){if(g=o.isSkinnedMesh===!0?new Ua(y,x):new fe(y,x),g.isSkinnedMesh===!0)g.normalizeSkinWeights();if(M.mode===Fn.TRIANGLE_STRIP)g.geometry=tl(g.geometry,ho);else if(M.mode===Fn.TRIANGLE_FAN)g.geometry=tl(g.geometry,sr)}else if(M.mode===Fn.LINES)g=new Ha(y,x);else if(M.mode===Fn.LINE_STRIP)g=new ur(y,x);else if(M.mode===Fn.LINE_LOOP)g=new za(y,x);else if(M.mode===Fn.POINTS)g=new Gi(y,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(g.geometry.morphAttributes).length>0)qg(g,o);if(g.name=n.createUniqueName(o.name||"mesh_"+t),ii(g,o),M.extensions)Ji(s,g,M);n.assignFinalMaterial(g),p.push(g)}for(let f=0,_=p.length;f<_;f++)n.associations.set(p[f],{meshes:t,primitives:f});if(p.length===1){if(o.extensions)Ji(s,p[0],o);return p[0]}let m=new Wt;if(o.extensions)Ji(s,m,o);n.associations.set(m,{meshes:t});for(let f=0,_=p.length;f<_;f++)m.add(p[f]);return m})}loadCamera(t){let n,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(i.type==="perspective")n=new Zt($c.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2000000);else if(i.type==="orthographic")n=new or(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar);if(i.name)n.name=this.createUniqueName(i.name);return ii(n,i),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],i=[];for(let s=0,o=n.joints.length;s<o;s++)i.push(this._loadNodeShallow(n.joints[s]));if(n.inverseBindMatrices!==void 0)i.push(this.getDependency("accessor",n.inverseBindMatrices));else i.push(null);return Promise.all(i).then(function(s){let o=s.pop(),a=s,c=[],h=[];for(let u=0,d=a.length;u<d;u++){let p=a[u];if(p){c.push(p);let m=new it;if(o!==null)m.fromArray(o.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new go(c,h)})}loadAnimation(t){let n=this.json,i=this,s=n.animations[t],o=s.name?s.name:"animation_"+t,a=[],c=[],h=[],u=[],d=[];for(let p=0,m=s.channels.length;p<m;p++){let f=s.channels[p],_=s.samplers[f.sampler],y=f.target,M=y.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;if(y.node===void 0)continue;a.push(this.getDependency("node",M)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",x)),u.push(_),d.push(y)}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(p){let m=p[0],f=p[1],_=p[2],y=p[3],M=p[4],g=[];for(let x=0,A=m.length;x<A;x++){let v=m[x],w=f[x],N=_[x],C=y[x],P=M[x];if(v===void 0)continue;if(v.updateMatrix)v.updateMatrix();let V=i._createAnimationTracks(v,w,N,C,P);if(V)for(let T=0;T<V.length;T++)g.push(V[T])}return new Ka(o,void 0,g)})}createNodeMesh(t){let n=this.json,i=this,s=n.nodes[t];if(s.mesh===void 0)return null;return i.getDependency("mesh",s.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,s.mesh,o);if(s.weights!==void 0)a.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=s.weights.length;h<u;h++)c.morphTargetInfluences[h]=s.weights[h]});return a})}loadNode(t){let n=this.json,i=this,s=n.nodes[t],o=i._loadNodeShallow(t),a=[],c=s.children||[];for(let u=0,d=c.length;u<d;u++)a.push(i.getDependency("node",c[u]));let h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(a),h]).then(function(u){let d=u[0],p=u[1],m=u[2];if(m!==null)d.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(m,Jg)});for(let f=0,_=p.length;f<_;f++)d.add(p[f]);return d})}_loadNodeShallow(t){let n=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=n.nodes[t],a=o.name?s.createUniqueName(o.name):"",c=[],h=s._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(o.camera!==void 0)c.push(s.getDependency("camera",o.camera).then(function(u){return s._getNodeRef(s.cameraCache,o.camera,u)}));return s._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(o.isBone===!0)d=new mo;else if(u.length>1)d=new Wt;else if(u.length===1)d=u[0];else d=new Nt;if(d!==u[0])for(let p=0,m=u.length;p<m;p++)d.add(u[p]);if(o.name)d.userData.name=o.name,d.name=a;if(ii(d,o),o.extensions)Ji(i,d,o);if(o.matrix!==void 0){let p=new it;p.fromArray(o.matrix),d.applyMatrix4(p)}else{if(o.translation!==void 0)d.position.fromArray(o.translation);if(o.rotation!==void 0)d.quaternion.fromArray(o.rotation);if(o.scale!==void 0)d.scale.fromArray(o.scale)}if(!s.associations.has(d))s.associations.set(d,{});return s.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let n=this.extensions,i=this.json.scenes[t],s=this,o=new Wt;if(i.name)o.name=s.createUniqueName(i.name);if(ii(o,i),i.extensions)Ji(n,o,i);let a=i.nodes||[],c=[];for(let h=0,u=a.length;h<u;h++)c.push(s.getDependency("node",a[h]));return Promise.all(c).then(function(h){for(let d=0,p=h.length;d<p;d++)o.add(h[d]);let u=(d)=>{let p=new Map;for(let[m,f]of s.associations)if(m instanceof Sn||m instanceof Yt)p.set(m,f);return d.traverse((m)=>{let f=s.associations.get(m);if(f!=null)p.set(m,f)}),p};return s.associations=u(o),o})}_createAnimationTracks(t,n,i,s,o){let a=[],c=t.name?t.name:t.uuid,h=[];if(Mi[o.path]===Mi.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(Mi[o.path]){case Mi.weights:u=_i;break;case Mi.rotation:u=yi;break;case Mi.position:case Mi.scale:u=xi;break;default:switch(i.itemSize){case 1:u=_i;break;case 2:case 3:default:u=xi;break}break}let d=s.interpolation!==void 0?Wg[s.interpolation]:Ta,p=this._getArrayFromAccessor(i);for(let m=0,f=h.length;m<f;m++){let _=new u(h[m]+"."+Mi[o.path],n.array,p,d);if(s.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(_);a.push(_)}return a}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let i=ol(n.constructor),s=new Float32Array(n.length);for(let o=0,a=n.length;o<a;o++)s[o]=n[o]*i;n=s}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){return new(this instanceof yi?pu:ll)(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Zg(t,n,i){let s=n.attributes,o=new gn;if(s.POSITION!==void 0){let h=i.json.accessors[s.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(o.set(new L(u[0],u[1],u[2]),new L(d[0],d[1],d[2])),h.normalized){let p=ol(ws[h.componentType]);o.min.multiplyScalar(p),o.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=n.targets;if(a!==void 0){let h=new L,u=new L;for(let d=0,p=a.length;d<p;d++){let m=a[d];if(m.POSITION!==void 0){let f=i.json.accessors[m.POSITION],{min:_,max:y}=f;if(_!==void 0&&y!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(y[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(y[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(y[2]))),f.normalized){let M=ol(ws[f.componentType]);u.multiplyScalar(M)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(h)}t.boundingBox=o;let c=new Ln;o.getCenter(c.center),c.radius=o.min.distanceTo(o.max)/2,t.boundingSphere=c}function Vh(t,n,i){let s=n.attributes,o=[];function a(c,h){return i.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in s){let h=rl[c]||c.toLowerCase();if(h in t.attributes)continue;o.push(a(s[c],h))}if(n.indices!==void 0&&!t.index){let c=i.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});o.push(c)}if(yt.workingColorSpace!==qn&&"COLOR_0"in s)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`);return ii(t,n),Zg(t,n,i),Promise.all(o).then(function(){return n.targets!==void 0?Xg(t,n.targets,i):t})}class cl extends ar{constructor(){super();let t=new _t;t.deleteAttribute("uv");let n=new je({side:lo}),i=new je,s=new Yi(16777215,900,28,2);s.position.set(0.418,16.199,0.3),this.add(s);let o=new fe(t,n);o.position.set(-0.757,13.219,0.717),o.scale.set(31.713,28.305,28.591),this.add(o);let a=new fe(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-0.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let c=new fe(t,i);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new fe(t,i);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new fe(t,i);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new fe(t,i);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new fe(t,i);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new fe(t,Rs(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let f=new fe(t,Rs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(0.1,2.425,2.751),this.add(f);let _=new fe(t,Rs(17));_.position.set(14.904,12.198,-1.832),_.scale.set(0.15,4.265,6.331),this.add(_);let y=new fe(t,Rs(43));y.position.set(-0.462,8.89,14.52),y.scale.set(4.38,5.441,0.088),this.add(y);let M=new fe(t,Rs(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,0.1),this.add(M);let g=new fe(t,Rs(100));g.position.set(0,20,0),g.scale.set(1,0.1,1),this.add(g)}dispose(){let t=new Set;this.traverse((n)=>{if(n.isMesh)t.add(n.geometry),t.add(n.material)});for(let n of t)n.dispose()}}function Rs(t){let n=new ln;return n.color.setScalar(t),n}var gu="./cone-nkg3wyn5.glb";var _u="./tyre-ew7dp6ps.glb";var xu="./tree-pine-wa3pra95.glb";var yu="./tree-oak-xbv3vqn3.glb";var vu="./tree-default-1vzz41mn.glb";var Mu="./bush-afs7wg3t.glb";var bu="./rock-cpebq1wq.glb";var Su="./barrier-red-sagyc5bd.glb";var Eu="./barrier-white-z7a6s81z.glb";var Tu="./fence-d380zts6.glb";var Au="./light-post-124gww23.glb";var l_=(t)=>new URL(t,import.meta.url).href,wu={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"},c_=new Set;function xr(t,n,i,s){let a=[],c=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,f=Math.max(0.01,(p.y1-p.y0)/2);for(let _=0;_<14;_++){let y=_/14*Math.PI*2,M=Math.cos(y),g=Math.sin(y),x=Math.sign(M)*Math.pow(Math.abs(M),0.72)*p.w,A=m+Math.sign(g)*Math.pow(Math.abs(g),0.8)*f;a.push(p.x,A,x)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let f=(m+1)%14,_=p*14+m,y=p*14+f,M=(p+1)*14+m,g=(p+1)*14+f;c.push(_,M,y,y,M,g)}let h=(p,m)=>{let f=a.length/3;a.push(p.x,(p.y0+p.y1)/2,0);let _=t.indexOf(p)*14;for(let y=0;y<14;y++){let M=(y+1)%14;if(m)c.push(f,_+M,_+y);else c.push(f,_+y,_+M)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Ot;u.setAttribute("position",new wt(a,3)),u.setIndex(c),u.computeVertexNormals();let d=new fe(u,n);return d.castShadow=!s,i.add(d),d}function Ao(t,n,i,s=!1){let o=new Wt,a=new Wt;o.add(a);let c=(B,q=0.34)=>new _n({color:new We(B),roughness:q,metalness:0.18,clearcoat:s?0:1,clearcoatRoughness:0.12,envMapIntensity:s?0.35:1.15,transparent:s,opacity:s?0.3:1,depthWrite:!s}),h=(B,q=0.6)=>new je({color:new We(B),roughness:q,metalness:0.12,envMapIntensity:s?0.35:1,transparent:s,opacity:s?0.3:1,depthWrite:!s}),u=c(t),d=c(n,0.4),p=c(i,0.42),m=h("#141419",0.55),f=c("#1b1b22",0.38),_=h("#2c2c34",0.45),y=(B,q,ye,ue,de,De,Ye,Ue=a)=>{let j=new fe(new _t(B,q,ye),Ye);return j.position.set(ue,de,De),j.castShadow=!s,Ue.add(j),j},M=(B,q,ye,ue)=>{let de=new L(...B),De=new L(...q),Ye=De.clone().sub(de),Ue=Ye.length(),j=new fe(new En(ye,ye,Ue,8),ue);return j.position.copy(de).add(De).multiplyScalar(0.5),j.quaternion.setFromUnitVectors(new L(0,1,0),Ye.normalize()),j.castShadow=!s,a.add(j),j};{let B=new ki;B.moveTo(2.15,-0.52),B.lineTo(2.15,0.52),B.lineTo(0.9,0.78),B.lineTo(-1.9,0.82),B.lineTo(-2.78,0.62),B.lineTo(-2.78,-0.62),B.lineTo(-1.9,-0.82),B.lineTo(0.9,-0.78),B.closePath();let q=new fe(new Wi(B,{depth:0.045,bevelEnabled:!1}),m);q.rotation.x=Math.PI/2,q.position.y=0.115,q.castShadow=!s,a.add(q)}for(let B=-2;B<=2;B++){let q=y(0.62,0.3,0.025,-2.62,0.26,B*0.24,m);q.rotation.z=0.32}let g=y(0.66,0.04,1.24,-2.6,0.42,0,m);g.rotation.z=0.32,xr([{x:2.72,w:0.085,y0:0.2,y1:0.34},{x:2.3,w:0.11,y0:0.24,y1:0.44},{x:1.8,w:0.14,y0:0.3,y1:0.56},{x:1.25,w:0.19,y0:0.36,y1:0.68},{x:0.78,w:0.27,y0:0.38,y1:0.76}],u,a,s);let x=y(1.95,0.025,0.13,1.78,0.545,0,d);x.rotation.z=0.145,xr([{x:0.95,w:0.3,y0:0.3,y1:0.78},{x:0.45,w:0.36,y0:0.26,y1:0.82},{x:-0.15,w:0.38,y0:0.26,y1:0.84},{x:-0.75,w:0.34,y0:0.3,y1:0.86}],u,a,s);let A=y(1.05,0.1,0.52,0.18,0.8,0,m);A.rotation.z=0.03,y(0.34,0.24,0.44,-0.38,0.82,0,f);let v=new fe(new fr(0.185,22,16),d);v.position.set(0.02,0.94,0),v.scale.set(1.12,0.95,0.92),v.castShadow=!s,a.add(v);let w=y(0.16,0.09,0.27,0.17,0.97,0,h("#0a0d14",0.18));w.rotation.z=-0.18,y(0.3,0.035,0.1,0,1.12,0,u);{let B=[new L(-0.52,0.86,-0.3),new L(-0.28,1.02,-0.42),new L(0.22,1.06,-0.44),new L(0.62,1,-0.3),new L(0.78,0.92,0),new L(0.62,1,0.3),new L(0.22,1.06,0.44),new L(-0.28,1.02,0.42),new L(-0.52,0.86,0.3)],q=new fe(new So(new yo(B),42,0.038,10),f);q.castShadow=!s,a.add(q),M([0.78,0.92,0],[0.98,0.66,0],0.034,f)}let N=new fe(new pr(0.145,0.024,8,22),m);N.position.set(0.52,0.82,0),N.rotation.y=Math.PI/2,N.scale.set(1,0.82,1),a.add(N),y(0.05,0.05,0.24,0.52,0.82,0,d),M([0.52,0.82,0],[0.72,0.72,0],0.028,_);for(let B of[-1,1]){let q=xr([{x:0.72,w:0.2,y0:0.3,y1:0.66},{x:0.25,w:0.27,y0:0.24,y1:0.72},{x:-0.45,w:0.26,y0:0.24,y1:0.74},{x:-1.25,w:0.19,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],u,a,s);q.position.z=B*0.5;let ye=y(0.1,0.3,0.34,0.74,0.5,B*0.5,m);ye.rotation.z=-0.08;for(let Ye=0;Ye<3;Ye++){let Ue=y(0.34,0.018,0.3,-0.55-Ye*0.22,0.735,B*0.52,m);Ue.rotation.z=0.16}let ue=y(1.7,0.07,0.02,-0.35,0.56,B*0.775,d);ue.rotation.z=-0.03;let de=y(1.5,0.025,0.16,-0.7,0.17,B*0.86,m);de.rotation.x=B*0.18;let De=y(0.55,0.3,0.025,0.95,0.42,B*0.72,m);De.rotation.y=B*0.35,M([0.68,0.8,B*0.36],[0.74,0.88,B*0.58],0.016,m),y(0.05,0.07,0.13,0.74,0.9,B*0.6,u)}xr([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:-2.5,w:0.1,y0:0.44,y1:0.7}],u,a,s);{let B=new ki;B.moveTo(-0.72,0.92),B.lineTo(-1.5,1.02),B.lineTo(-2.42,0.98),B.lineTo(-2.42,0.68),B.lineTo(-1.4,0.8),B.lineTo(-0.72,0.8),B.closePath();let q=new fe(new Wi(B,{depth:0.035,bevelEnabled:!1}),d);q.position.z=-0.0175,q.castShadow=!s,a.add(q)}let C=xr([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],f,a,s),P=y(0.06,0.2,0.26,-0.3,1,0,m);P.rotation.z=0.1;for(let B of[-1,1])y(0.16,0.07,0.07,-0.48,1.08,B*0.24,d);let V=new fe(new En(0.055,0.065,0.22,12),_);V.rotation.z=Math.PI/2,V.position.set(-2.56,0.62,0),a.add(V);let T=y(0.52,0.035,2,2.62,0.1,0,f);T.rotation.z=-0.05;let E=y(0.4,0.03,1.92,2.5,0.17,0,p);E.rotation.z=0.22;let D=y(0.3,0.028,1.7,2.42,0.25,0,d);D.rotation.z=0.38;for(let B of[-1,1]){let q=new ki;q.moveTo(2.28,0.06),q.lineTo(2.9,0.06),q.lineTo(2.9,0.3),q.lineTo(2.55,0.38),q.lineTo(2.28,0.3),q.closePath();let ye=new fe(new Wi(q,{depth:0.03,bevelEnabled:!1}),p);ye.position.z=B*0.985-0.015,ye.castShadow=!s,a.add(ye),y(0.26,0.025,0.34,2.52,0.34,B*0.82,f).rotation.set(B*0.12,B*-0.2,0.3),M([2.62,0.14,B*0.1],[2.72,0.26,B*0.05],0.022,m)}let X=y(0.3,0.035,1,-2.62,0.58,0,f);X.rotation.z=0.3;let Z=y(0.42,0.04,1.08,-2.66,0.94,0,p);Z.rotation.z=0.34;let J=y(0.36,0.035,1.08,-2.82,1.06,0,p);J.rotation.z=0.42,M([-2.45,0.66,0],[-2.66,0.94,0],0.045,m),y(0.2,0.12,0.14,-2.72,1,0,m);for(let B of[-1,1]){let q=new ki;q.moveTo(-2.38,0.52),q.lineTo(-2.98,0.6),q.lineTo(-2.98,1.14),q.lineTo(-2.6,1.12),q.lineTo(-2.38,0.86),q.closePath();let ye=new fe(new Wi(q,{depth:0.03,bevelEnabled:!1}),u);ye.position.z=B*0.545-0.015,ye.castShadow=!s,a.add(ye);let ue=y(0.4,0.02,0.02,-2.78,0.78,B*0.565,m);ue.rotation.z=0.25}let te=new je({color:"#550000",emissive:new We("#ff0000"),emissiveIntensity:0,transparent:s,opacity:s?0.3:1,depthWrite:!s});y(0.06,0.24,0.13,-2.9,0.52,0,te);let Q=h("#1d1d22",0.62),ce=new je({color:new We("#8f96a3"),roughness:0.32,metalness:0.8,envMapIntensity:s?0.35:1,transparent:s,opacity:s?0.3:1,depthWrite:!s}),K=[],be=[],Se=[],Je=[],ct=[[1.75,-1,!0],[1.75,1,!0],[-1.85,-1,!1],[-1.85,1,!1]];for(let[B,q,ye]of ct){let ue=ye?0.36:0.37,de=ye?0.46:0.55,De=new Wt;De.position.set(B,ue,q*(1-de/2));let Ye=new Wt;De.add(Ye);let Ue=[],j=de/2;Ue.push(new le(ue*0.52,-j)),Ue.push(new le(ue*0.86,-j)),Ue.push(new le(ue*0.985,-j*0.82)),Ue.push(new le(ue,-j*0.45)),Ue.push(new le(ue,j*0.45)),Ue.push(new le(ue*0.985,j*0.82)),Ue.push(new le(ue*0.86,j)),Ue.push(new le(ue*0.52,j));let _e=new fe(new dr(Ue,40),Q);_e.rotation.x=Math.PI/2,_e.castShadow=!s,Ye.add(_e);let F=new fe(new En(ue*0.54,ue*0.54,de*0.92,28),ce);F.rotation.x=Math.PI/2,Ye.add(F);for(let b=0;b<5;b++){let k=new fe(new _t(0.07,ue*1.02,0.035),f);k.position.z=q*(j+0.004),k.rotation.z=b/5*Math.PI*2,Ye.add(k)}let Fe=new fe(new En(0.062,0.062,0.06,6),d);Fe.rotation.x=Math.PI/2,Fe.position.z=q*(j+0.02),Ye.add(Fe);let pe=new je({color:"#ffd12e",roughness:0.55,transparent:s,opacity:s?0.3:1,depthWrite:!s}),He=new fe(new pr(ue*0.8,0.018,8,40),pe);He.position.z=q*(j+0.002),Ye.add(He),Je.push(pe);let he=new je({color:"#1a0500",emissive:new We("#ff4400"),emissiveIntensity:0,transparent:s,opacity:s?0.3:1,depthWrite:!s}),Qe=new fe(new En(0.13,0.13,0.05,16),he);if(Qe.rotation.x=Math.PI/2,Qe.position.z=q*(j-0.05),De.add(Qe),Se.push(he),ye)y(0.34,0.34,0.14,B+0.05,ue+0.02,q*0.62,m);if(a.add(De),be.push(Ye),ye)K.push(De);let ve=ue,Ne=q*0.72,I=q*0.3;M([B+0.34,ve+0.14,I],[B+0.04,ve+0.16,Ne],0.026,m),M([B-0.34,ve+0.14,I],[B-0.04,ve+0.16,Ne],0.026,m),M([B+0.36,ve-0.16,I],[B+0.04,ve-0.14,Ne],0.026,m),M([B-0.36,ve-0.16,I],[B-0.04,ve-0.14,Ne],0.026,m),M([B+(ye?0.18:-0.2),ve+0.42,q*0.24],[B,ve+0.17,Ne],0.022,_),M([B-0.3,ve+0.02,I],[B-0.06,ve,Ne],0.02,_)}if(!s){let B=document.createElement("canvas");B.width=128,B.height=64;let q=B.getContext("2d"),ye=q.createRadialGradient(64,32,4,64,32,62);ye.addColorStop(0,"rgba(0,0,0,0.5)"),ye.addColorStop(0.72,"rgba(0,0,0,0.28)"),ye.addColorStop(1,"rgba(0,0,0,0)"),q.fillStyle=ye,q.save(),q.translate(64,32),q.scale(1,0.5),q.translate(-64,-32),q.fillRect(0,-32,128,128),q.restore();let ue=new fe(new Yn(6.1,2.45),new ln({map:new As(B),transparent:!0,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(-0.05,0.012,0),ue.renderOrder=1,a.add(ue)}return{group:o,proc:a,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:i,ghost:s},frontWheels:K,extraFront:K,extraSpin:be,allWheels:[],steering:N,drsFlap:J,brakeGlow:Se,rainLight:te,compoundRings:Je}}function si(t,n=1){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d");t(s,256);let o=new As(i);return o.wrapS=o.wrapT=Es,o.repeat.set(n,n),o.anisotropy=8,o.colorSpace=Gn,o}function Cs(t,n,i,s=0,o=0.08,a){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],p=0;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,N=_[0]+v*s,C=_[1]+w*s,P=i+(a?a[f]??0:0);h.set([N+v*n,P,C+w*n],f*6),h.set([N-v*n,P,C-w*n],f*6+3),u.set([p*o,1],f*4),u.set([p*o,0],f*4+2),p+=Math.hypot(y[0]-_[0],y[1]-_[1]);let V=(f+1)%c;d.push(f*2,V*2,f*2+1,f*2+1,V*2,V*2+1)}let m=new Ot;return m.setAttribute("position",new Ut(h,3)),m.setAttribute("uv",new Ut(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function Ru(t,n="#16161d",i="#f2f0ea"){let s=document.createElement("canvas");s.width=256,s.height=128;let o=s.getContext("2d");o.fillStyle=n,o.fillRect(0,0,256,128),o.strokeStyle=i,o.lineWidth=6,o.strokeRect(4,4,248,120),o.fillStyle=i,o.font="bold 64px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,128,68);let a=new As(s);a.colorSpace=Gn;let c=new hr(new cr({map:a,transparent:!0}));return c.scale.set(3.4,1.7,1),c}function h_(t,n,i){let s=t.length,o=new Float32Array(s*4*3),a=[];for(let h=0;h<s;h++){let u=t[h],d=t[(h+1)%s],p=t[(h-1+s)%s],m=d[0]-p[0],f=d[1]-p[1],_=Math.hypot(m,f)||1;m/=_,f/=_;let y=-f,M=m,g=n[h]??0,x=i+Math.min(26,g*1.1);o.set([u[0]+y*i,g-0.04,u[1]+M*i],h*12),o.set([u[0]+y*x,-0.12,u[1]+M*x],h*12+3),o.set([u[0]-y*i,g-0.04,u[1]-M*i],h*12+6),o.set([u[0]-y*x,-0.12,u[1]-M*x],h*12+9);let A=(h+1)%s;a.push(h*4,A*4,h*4+1,h*4+1,A*4,A*4+1),a.push(h*4+2,h*4+3,A*4+2,h*4+3,A*4+3,A*4+2)}let c=new Ot;return c.setAttribute("position",new Ut(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function u_(t,n,i,s,o){let a=t.length,c=[],h=[],u=[],d=0,p=(f)=>{let _=(f%a+a)%a,y=t[_],M=t[(_+1)%a],g=t[(_-1+a)%a],x=M[0]-g[0],A=M[1]-g[1],v=Math.hypot(x,A)||1;return x/=v,A/=v,[y[0]-A*i,n[_]??0,y[1]+x*i]};for(let f=0;f<a;f++){let[_,y,M]=p(f);c.push(_,y-0.05,M,_,y+s,M),h.push(d*0.14,0,d*0.14,1);let g=t[f],x=t[(f+1)%a];d+=Math.hypot(x[0]-g[0],x[1]-g[1]);let A=(f+1)%a,v=f<a*0.055||f>a*0.945;if(o&&v)continue;u.push(f*2,A*2,f*2+1,f*2+1,A*2,A*2+1)}let m=new Ot;return m.setAttribute("position",new wt(c,3)),m.setAttribute("uv",new wt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var d_=["#2fbf71","#ffd12e","#e10600"];function Cu(t,n,i,s,o,a){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],p=new We;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,N=n[f]??0,C=_[0]+v*N,P=_[1]+w*N,V=(s[f]??0)+0.1,T=i[f]??0,E=a&&T===0?0:o;h.set([C+v*E,V,P+w*E],f*6),h.set([C-v*E,V,P-w*E],f*6+3),p.set(d_[T]??"#2fbf71"),u.set([p.r,p.g,p.b],f*6),u.set([p.r,p.g,p.b],f*6+3);let D=(f+1)%c;d.push(f*2,D*2,f*2+1,f*2+1,D*2,D*2+1)}let m=new Ot;return m.setAttribute("position",new Ut(h,3)),m.setAttribute("color",new Ut(u,3)),m.setIndex(d),m}var Pu=new fn,Iu=new fn,Lu=new fn,f_=new L(0,1,0),p_=new L(0,0,1),m_=new L(1,0,0);function wo(t,n,i,s){Pu.setFromAxisAngle(f_,-n),Iu.setFromAxisAngle(p_,i),Lu.setFromAxisAngle(m_,s),t.quaternion.copy(Pu).multiply(Iu).multiply(Lu)}var g_={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.4,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function $_(t){let{geom:n,carRef:i,aiRef:s,ghostRef:o,lapClockRef:a}=t,c=r(null),h=r(t);return h.current=t,l(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",p=d==="low"?1:d==="medium"?1.35:d==="high"?2:1.75,m=new Da({antialias:d!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=d!=="low",m.shadowMap.type=Gc,m.toneMapping=Wc,m.outputColorSpace=Gn,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let f=new ar,_=new er(m);f.environment=_.fromScene(new cl,0.04).texture,f.environmentIntensity=0.5;let y=new Zt(54,1.6,0.18,4200),M=new Za(14674175,2764582,1.15);f.add(M);let g=new gr(16773853,2.2);g.castShadow=d!=="low",g.shadow.mapSize.set(d==="medium"?1024:2048,d==="medium"?1024:2048),g.shadow.radius=3,g.shadow.bias=-0.0004,g.shadow.normalBias=0.03,g.shadow.camera.left=-90,g.shadow.camera.right=90,g.shadow.camera.top=90,g.shadow.camera.bottom=-90,g.shadow.camera.far=420,f.add(g),f.add(g.target);let x=new Yi(13624575,0,260,1.4);f.add(x);let A=1234567,v=()=>(A=(A*1103515245+12345)%2147483648,A/2147483648),w=n.pts,N=w.length,C=(R)=>{let O=w[(R%N+N)%N],U=w[((R+4)%N+N)%N];return Math.atan2(U[1]-O[1],U[0]-O[0])},P=(R,O)=>{let U=(R%N+N)%N,ne=w[U],Pe=C(U);return[ne[0]-Math.sin(Pe)*O,ne[1]+Math.cos(Pe)*O]},V=Math.max(1,...n.elevation??[0]),T=Math.max(0.16,Math.min(0.62,16/V)),E=w.map((R,O)=>(n.elevation?.[O]??0)*T),D=(R)=>E[(R%N+N)%N]??0,X=(R)=>{let O=(R%1+1)%1*N,U=Math.floor(O)%N,ne=(U+1)%N,Pe=O-Math.floor(O);return(E[U]??0)*(1-Pe)+(E[ne]??0)*Pe},Z=(R)=>{let O=Math.floor((R%1+1)%1*N)%N;return n.grade?.[O]??0},J=(R,O)=>{let U=D(R);if(U<=0.05||O<=12.5)return U;let ne=12.5+Math.min(26,U*1.1);if(O>=ne)return 0;return U*(1-(O-12.5)/(ne-12.5))},te=(R,O)=>{let U=0,ne=1/0;for(let Pe=0;Pe<N;Pe+=3){let ie=w[Pe],Ke=(ie[0]-R)**2+(ie[1]-O)**2;if(Ke<ne)ne=Ke,U=Pe}return E[U]??0},Q=25,ce=new Map;for(let R of w){let O=`${Math.floor(R[0]/Q)},${Math.floor(R[1]/Q)}`,U=ce.get(O)??[];U.push(R),ce.set(O,U)}let K=(R,O,U)=>{let ne=U,Pe=Math.ceil(U/Q),ie=Math.floor(R/Q),Ke=Math.floor(O/Q);for(let ht=ie-Pe;ht<=ie+Pe;ht++)for(let St=Ke-Pe;St<=Ke+Pe;St++)for(let pt of ce.get(`${ht},${St}`)??[]){let Ht=Math.hypot(pt[0]-R,pt[1]-O);if(Ht<ne)ne=Ht}return ne},be=(R,O,U,ne,Pe,ie)=>{let Ke=C(R),[ht,St]=P(R,O),pt=Math.cos(Ke),Ht=Math.sin(Ke),Et=-Math.sin(Ke),Me=Math.cos(Ke),Oe=O>=0?1:-1;for(let Ee=-U;Ee<=U+0.01;Ee+=4)for(let ut of[ne,(ne+Pe)/2,Pe]){let lt=ht+pt*Ee+Et*Oe*ut,dt=St+Ht*Ee+Me*Oe*ut;if(K(lt,dt,ie)<ie)return!1}return!0},Se=si((R,O)=>{R.fillStyle="#3a5c31",R.fillRect(0,0,O,O);for(let U=0;U<4;U++)R.fillStyle=U%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",R.fillRect(U*O/4,0,O/4,O);for(let U=0;U<9000;U++)R.fillStyle=["#446a39","#33552d","#4d753f","#3a6034","#557f45"][U%5],R.fillRect(v()*O,v()*O,2,3);for(let U=0;U<26;U++)R.fillStyle="rgba(122,110,72,0.10)",R.beginPath(),R.ellipse(v()*O,v()*O,12+v()*30,6+v()*14,v()*3,0,7),R.fill()},150),Je=si((R,O)=>{R.fillStyle="#35353e",R.fillRect(0,0,O,O);for(let ne=0;ne<14000;ne++){let Pe=40+Math.floor(v()*42);R.fillStyle=`rgb(${Pe},${Pe},${Pe+6})`,R.fillRect(v()*O,v()*O,2,2)}for(let[ne,Pe,ie]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let Ke=R.createLinearGradient(0,O*ne,0,O*(ne+Pe));Ke.addColorStop(0,"rgba(8,8,10,0)"),Ke.addColorStop(0.5,`rgba(8,8,10,${ie})`),Ke.addColorStop(1,"rgba(8,8,10,0)"),R.fillStyle=Ke,R.fillRect(0,O*ne,O,O*Pe)}R.fillStyle="rgba(12,12,15,0.5)",R.fillRect(O*0.02,0,3,O),R.fillRect(O*0.55,0,2,O);for(let ne=0;ne<7;ne++)R.fillStyle=`rgba(${20+v()*22},${20+v()*22},${26+v()*22},0.35)`,R.fillRect(v()*O,v()*O,26+v()*60,14+v()*30);let U=R.createLinearGradient(0,0,0,O);U.addColorStop(0,"rgba(150,138,110,0.20)"),U.addColorStop(0.09,"rgba(150,138,110,0)"),U.addColorStop(0.91,"rgba(150,138,110,0)"),U.addColorStop(1,"rgba(150,138,110,0.20)"),R.fillStyle=U,R.fillRect(0,0,O,O)}),ct=si((R,O)=>{R.fillStyle="#2e4a3a",R.fillRect(0,0,O,O);for(let U=0;U<7000;U++){let ne=34+Math.floor(v()*30);R.fillStyle=`rgb(${ne*0.7},${ne+18},${ne*0.8})`,R.fillRect(v()*O,v()*O,2,2)}R.fillStyle="rgba(232,228,218,0.16)";for(let U=0;U<4;U++)R.fillRect(U*O/4,0,3,O)}),B=si((R,O)=>{for(let U=0;U<4;U++){R.fillStyle=U%2?"#e9e5db":"#c8102e",R.fillRect(U*O/4,0,O/4,O);let ne=R.createLinearGradient(0,0,0,O);ne.addColorStop(0,"rgba(0,0,0,0.34)"),ne.addColorStop(0.22,"rgba(255,255,255,0.13)"),ne.addColorStop(0.8,"rgba(0,0,0,0.06)"),ne.addColorStop(1,"rgba(0,0,0,0.4)"),R.fillStyle=ne,R.fillRect(U*O/4,0,O/4,O)}for(let U=0;U<260;U++)R.fillStyle="rgba(15,15,18,0.28)",R.fillRect(v()*O,v()*O,4+v()*12,2)}),q=si((R,O)=>{R.fillStyle="#8a7a5c",R.fillRect(0,0,O,O);for(let U=0;U<5200;U++)R.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45"][U%4],R.fillRect(v()*O,v()*O,3,3)}),ye=w.map((R)=>R[0]),ue=w.map((R)=>R[1]),de=(Math.min(...ye)+Math.max(...ye))/2,De=(Math.min(...ue)+Math.max(...ue))/2,Ye=Math.max(Math.max(...ye)-Math.min(...ye),Math.max(...ue)-Math.min(...ue)),Ue=new fe(new Yn(Ye*2.6,Ye*2.6),new je({map:Se,roughness:1}));Ue.rotation.x=-Math.PI/2,Ue.position.set(de,-0.08,De),Ue.receiveShadow=!0,f.add(Ue);let j={top:{value:new We("#5f93c4")},horizon:{value:new We("#cfe0ee")}},_e=new fe(new fr(2600,24,14),new zn({side:lo,depthWrite:!1,fog:!1,uniforms:j,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));_e.position.set(de,0,De),f.add(_e);let F=si((R,O)=>{R.clearRect(0,0,O,O);for(let U=0;U<26;U++){let ne=O*(0.2+v()*0.6),Pe=O*(0.38+v()*0.24),ie=18+v()*42,Ke=R.createRadialGradient(ne,Pe,2,ne,Pe,ie);Ke.addColorStop(0,"rgba(255,255,255,0.55)"),Ke.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=Ke,R.beginPath(),R.arc(ne,Pe,ie,0,7),R.fill()}}),Fe=new cr({map:F,transparent:!0,opacity:0.75,depthWrite:!1,fog:!1});for(let R=0;R<34;R++){let O=new hr(Fe),U=v()*Math.PI*2,ne=Ye*(0.7+v()*0.9);O.position.set(de+Math.cos(U)*ne,210+v()*190,De+Math.sin(U)*ne),O.scale.set(340+v()*420,90+v()*110,1),f.add(O)}let pe=new fe(h_(w,E,12.5),new je({color:"#3d6034",roughness:1,side:Bi}));pe.receiveShadow=!0,f.add(pe);let He=new fe(Cs(w,13.6,-0.03,0,0.11,E),new je({map:q,roughness:1}));He.receiveShadow=!0,f.add(He);let he=new fe(Cs(w,11.1,-0.005,0,0.07,E),new je({map:ct,roughness:0.94}));he.receiveShadow=!0,f.add(he);let Qe=new fe(Cs(w,8.55,0.012,0,0.22,E),new je({map:B,roughness:0.85}));Qe.receiveShadow=!0,f.add(Qe);let ve=new je({map:Je,roughness:0.96,metalness:0.02}),Ne=new fe(Cs(w,7.5,0.03,0,0.09,E),ve);Ne.receiveShadow=!0,f.add(Ne);for(let R of[-7.15,7.15]){let O=new fe(Cs(w,0.18,0.055,R,0.05,E),new je({color:"#e8e4da",roughness:0.8}));f.add(O)}let I=si((R,O)=>{R.fillStyle="#b9bcc2",R.fillRect(0,0,O,O);for(let U=0;U<3;U++){let ne=26+U*78,Pe=R.createLinearGradient(0,ne,0,ne+62);Pe.addColorStop(0,"#d7dade"),Pe.addColorStop(0.45,"#9fa3ab"),Pe.addColorStop(1,"#6f737c"),R.fillStyle=Pe,R.fillRect(0,ne,O,62),R.fillStyle="rgba(30,30,36,0.55)",R.fillRect(0,ne+60,O,4)}R.fillStyle="#c8102e",R.fillRect(0,0,O,20),R.fillStyle="rgba(20,20,24,0.35)";for(let U=0;U<8;U++)R.fillRect(U*32+12,34,7,200);for(let U=0;U<500;U++)R.fillStyle="rgba(60,58,52,0.18)",R.fillRect(v()*O,v()*O,3,3)}),b=new je({map:I,roughness:0.62,metalness:0.08,side:Bi});for(let R of[-14.3,14.3]){let O=new fe(u_(w,E,R,1.02,R<0),b);O.castShadow=!0,O.receiveShadow=!0,f.add(O)}let k=new ln({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),re=new fe(Cu(w,n.lineOffset??[],n.lineZone??[],E,0.2,!1),k);re.renderOrder=2,f.add(re);let ae=new ln({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),ee=new fe(Cu(w,n.lineOffset??[],n.lineZone??[],E,0.3,!0),ae);ee.renderOrder=3,f.add(ee);let Ze=new je({color:"#3a3a44",roughness:0.6}),Te=new je({color:"#e8e4da",roughness:0.8}),Ie=[];for(let R=-70;R<=70;R+=2)Ie.push(P(R,-13.5));let nt=[...Ie,...[...Ie].reverse()],xe=new fe(Cs(nt,3.4,D(0)+0.02,0,0.06),new je({map:Je,roughness:0.95,color:"#b9b9c2"}));xe.receiveShadow=!0,f.add(xe);let Ce=w[0],ot=C(0),Xe=new Wt,ze=new je({color:"#2b2e36",roughness:0.65}),st=si((R,O)=>{R.fillStyle="#18222e",R.fillRect(0,0,O,O);for(let U=0;U<4;U++)for(let ne=0;ne<10;ne++){let Pe=v()>0.72;R.fillStyle=Pe?"#8a6f3c":["#22303f","#2a3c4e","#1d2a38"][Math.floor(v()*3)],R.fillRect(6+ne*25,8+U*62,19,50),R.fillStyle="rgba(255,255,255,0.13)",R.fillRect(6+ne*25,8+U*62,19,9)}},6),tt=88;while(tt>44&&!be(0,-9.9,tt,0,0,9))tt-=8;let At=84;while(At>40&&!be(0,-31,At,-8,8,19))At-=8;let H=new fe(new _t(At*2,10.5,14),ze);H.position.set(0,5.25,-31),H.castShadow=!0,Xe.add(H),st.repeat.set(9,1);let me=new je({map:st,roughness:0.28,metalness:0.35,emissive:new We("#ffd98a"),emissiveIntensity:0.15,emissiveMap:st}),se=new fe(new _t(At*2,4.6,0.25),me);se.position.set(0,7.9,-23.85),Xe.add(se);let oe=new fe(new _t(At*2+4,0.35,16),new je({color:"#454a55",roughness:0.6,metalness:0.25}));oe.position.set(0,10.75,-31),oe.castShadow=!0,Xe.add(oe);let Le=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Ae=At*2/10;for(let R=0;R<10;R++){let O=-At+(R+0.5)*Ae,U=new fe(new _t(Ae-3,4.9,0.3),new je({color:"#101216",roughness:0.85}));U.position.set(O,2.45,-23.85),Xe.add(U);let ne=new fe(new _t(Ae-3,1.15,0.34),new je({color:Le[R],roughness:0.5}));ne.position.set(O,5.45,-23.85),Xe.add(ne);let Pe=new fe(new _t(0.14,4.9,0.34),new je({color:"#3c4048",roughness:0.7}));Pe.position.set(O,2.45,-23.83),Xe.add(Pe);let ie=new fe(new _t(Ae-3,0.04,0.28),Te);ie.position.set(O,0.07,-16.4),Xe.add(ie)}let at=Ru("PIT LANE","#16161d","#f2f0ea");at.scale.set(13,3.25,1),at.position.set(0,12.6,-28),Xe.add(at);let Dt=new fe(new _t(tt*2,1.05,0.45),new je({color:"#cfccc2",roughness:0.85}));Dt.position.set(0,0.52,-9.9),Dt.castShadow=!0,Xe.add(Dt);let Vt=new fe(new _t(tt*2,0.16,0.55),new je({color:"#c8102e",roughness:0.6}));Vt.position.set(0,1.12,-9.9),Xe.add(Vt);for(let R=0;R<=Math.floor(tt/4);R++){let O=new fe(new _t(0.22,2.5,0.22),Ze);O.position.set(-tt+R*8,2.2,-9.9),Xe.add(O)}let Tt=new fe(new _t(tt*2,1.7,0.05),new je({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Bi}));Tt.position.set(0,2.5,-9.9),Xe.add(Tt),Xe.position.set(Ce[0],D(0),Ce[1]),Xe.rotation.y=-ot,f.add(Xe);let Bt=new Wt,pn=new je({color:"#3a3a44",roughness:0.6}),bi=new je({color:"#22242c",roughness:0.45,metalness:0.55});for(let R of[-15.4,15.4]){for(let U of[-0.55,0.55]){let ne=new fe(new _t(0.32,8.6,0.32),bi);ne.position.set(U,4.3,R),ne.castShadow=!0,Bt.add(ne)}for(let U=0;U<5;U++){let ne=new fe(new _t(1.35,0.14,0.14),bi);ne.position.set(0,1+U*1.7,R),ne.rotation.z=U%2?0.7:-0.7,Bt.add(ne)}let O=new fe(new _t(1.8,0.7,1.4),new je({color:"#8f8c82",roughness:0.9}));O.position.set(0,0.35,R),Bt.add(O)}for(let[R,O]of[[8.35,0],[7.35,0]]){let U=new fe(new _t(0.3,0.3,31.6),bi);U.position.set(0,R,O),U.castShadow=!0,Bt.add(U)}for(let R=0;R<=12;R++){let O=new fe(new _t(0.13,1.25,0.13),bi);O.position.set(0,7.85,-14.4+R*2.4),O.rotation.x=R%2?0.62:-0.62,Bt.add(O)}let Tn=document.createElement("canvas");Tn.width=1024,Tn.height=96;{let R=Tn.getContext("2d");R.fillStyle="#101014",R.fillRect(0,0,1024,96),R.fillStyle="#e10600",R.fillRect(0,72,1024,24),R.fillStyle="#f2f0ea",R.font="bold 52px sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText("F1 ANALYSIS",512,38)}let Si=new As(Tn);Si.colorSpace=Gn,Si.anisotropy=8;let Ps=new fe(new _t(0.18,1.5,16),new je({color:"#101014",roughness:0.55}));Ps.position.set(0.32,7.85,0),Bt.add(Ps);let Is=new je({map:Si,roughness:0.55}),ri=new fe(new Yn(16,1.5),Is);ri.rotation.y=-Math.PI/2,ri.position.set(0.225,7.85,0),Bt.add(ri);let Zi=new fe(new Yn(16,1.5),Is);Zi.rotation.y=Math.PI/2,Zi.position.set(0.41500000000000004,7.85,0),Bt.add(Zi);let Ei=new fe(new _t(0.34,0.85,3.4),new je({color:"#0c0c10",roughness:0.6}));Ei.position.set(-0.45,6.55,0),Bt.add(Ei);for(let R=0;R<5;R++){let O=new fe(new En(0.21,0.21,0.1,18),new je({color:"#2a0505",emissive:new We("#ff1a1a"),emissiveIntensity:0.12}));O.rotation.z=Math.PI/2,O.position.set(-0.66,6.55,-1.28+R*0.64),Bt.add(O)}for(let R=0;R<10;R++)for(let O=0;O<2;O++){let U=new fe(new _t(0.75,0.06,1.5),new je({color:(R+O)%2?"#101014":"#f2f0ea",roughness:0.8}));U.position.set(-0.38+O*0.76,0.06,-6.75+R*1.5),Bt.add(U)}Bt.position.set(Ce[0],D(0),Ce[1]),Bt.rotation.y=-ot,f.add(Bt);let yr=new je({color:"#f2f0ea",roughness:0.8});for(let R=0;R<20;R++){let O=Math.floor(R/2),U=R%2===0?-3.2:3.2,ne=18+O*16,Pe=Math.round((1-ne/n.total)*N)%N,[ie,Ke]=P(Pe,U),ht=new Wt;for(let[St,pt,Ht,Et]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let Me=new fe(new _t(St,0.045,pt),yr);Me.position.set(Ht,0,Et),ht.add(Me)}ht.position.set(ie,D(Pe)+0.065,Ke),ht.rotation.y=-C(Pe),f.add(ht)}let Ls=si((R,O)=>{R.fillStyle="#2a2a33",R.fillRect(0,0,O,O);for(let U=0;U<1800;U++)R.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][U%5],R.fillRect(v()*O,v()*O,3,4)},3);Ls.repeat.set(7,1);let vr=[],$i=(R,O,U)=>{for(let ne of[U,U*0.8,U*0.62])for(let Pe of[30,35,40,46])for(let ie of[0,0.01,-0.01,0.025,-0.025]){let Ke=Math.floor(R+ie*N),ht=O*Pe;if(!be(Ke,ht,ne/2,-6.5,7,19))continue;let St=new Wt,pt=new je({color:"#565a63",roughness:0.9}),Ht=new je({map:Ls,roughness:0.95});for(let lt=0;lt<5;lt++){let dt=new fe(new _t(ne,1.5,2.7),[pt,pt,Ht,pt,pt,pt]);dt.position.set(0,0.95+lt*1.35,-4.5+lt*2.5),dt.castShadow=!0,St.add(dt)}let Et=new fe(new _t(ne,1.4,0.3),new je({color:"#c8102e",roughness:0.6}));Et.position.set(0,0.7,-6.1),St.add(Et);for(let lt of[-ne/2,ne/2]){let dt=new fe(new _t(0.35,7.6,13),pt);dt.position.set(lt,3.8,0.4),St.add(dt)}let Me=new fe(new _t(ne+3,0.28,13.5),new je({color:"#cfd3d8",roughness:0.5,metalness:0.35}));Me.position.set(0,9.4,0.4),Me.castShadow=!0,St.add(Me);let Oe=new fe(new _t(ne+3,0.55,0.25),new je({color:"#16161d",roughness:0.6}));Oe.position.set(0,9.15,-6.3),St.add(Oe);for(let lt of[-ne/2+2,0,ne/2-2]){let dt=new fe(new _t(0.38,9.4,0.38),pn);dt.position.set(lt,4.7,6.2),St.add(dt)}let[Ee,ut]=P(Ke,ht);St.position.set(Ee,J(Ke,30),ut),St.rotation.y=-C(Ke)+(ht>0?0:Math.PI),Mr.add(St),vr.push([Ee,ut,ne/2+9]);return}},Mr=new Wt;f.add(Mr),$i(0,1,56),$i(Math.floor(N*0.3),1,42),$i(Math.floor(N*0.55),-1,42),$i(Math.floor(N*0.8),1,42);let S=d==="low"?120:320,G=new Kn(new En(0.22,0.32,2.6,6),new je({color:"#4a3626",roughness:1}),S),Y=new Kn(new Mo(2.3,7.5,8),new je({color:"#3c6b38",roughness:1}),S),W=new Nt,z=0;for(let R=0;R<S;R++){let O=0,U=0,ne=0,Pe=!1;for(let Ke=0;Ke<14&&!Pe;Ke++){ne=Math.floor(v()*N);let ht=(v()>0.5?1:-1)*(30+v()*100);[O,U]=P(ne,ht),Pe=K(O,U,21)>=20.5}if(!Pe)continue;let ie=0.7+v()*1;W.position.set(O,J(ne,40)+1.3*ie,U),W.scale.set(ie,ie,ie),W.rotation.y=v()*Math.PI,W.updateMatrix(),G.setMatrixAt(z,W.matrix),W.position.y=J(ne,40)+6*ie,W.updateMatrix(),Y.setMatrixAt(z,W.matrix),Y.setColorAt(z,new We(["#3c6b38","#2f5c33","#4a7a3c","#5d8438"][z%4])),z++}G.count=z,Y.count=z,Y.castShadow=d==="high";let ge=new Wt;ge.add(G),ge.add(Y),f.add(ge);let Re=new je({color:"#2a2a33",emissive:new We("#dfeaff"),emissiveIntensity:0}),qe=28,Be=[];for(let R=0;R<qe;R++){let O=Math.floor(R/qe*N),U=R%2?1:-1;for(let ne of[U,-U]){let Pe=!1;for(let ie of[19.5,23,27]){let[Ke,ht]=P(O,ne*ie);if(K(Ke,ht,18)<17.5)continue;Be.push({idx:O,x:Ke,y:ht,side:ne}),Pe=!0;break}if(Pe)break}}let et=new Kn(new En(0.16,0.22,15,6),pn,Math.max(1,Be.length)),rt=new Kn(new _t(2.6,1.1,0.35),Re,Math.max(1,Be.length));Be.forEach((R,O)=>{W.position.set(R.x,J(R.idx,20)+7.5,R.y),W.scale.set(1,1,1),W.rotation.set(0,-C(R.idx),0),W.updateMatrix(),et.setMatrixAt(O,W.matrix),W.position.y=J(R.idx,20)+14.6,W.updateMatrix(),rt.setMatrixAt(O,W.matrix)}),et.count=Be.length,rt.count=Be.length,f.add(et),f.add(rt);let Ge=(R,O,U,ne="#16161d",Pe="#f2f0ea")=>{let ie=Math.floor(R*N)%N,Ke=0,ht=0,St=!1;for(let Me of[O,-O])if([Ke,ht]=P(ie,Me),K(Ke,ht,16)>=15){St=!0;break}if(!St)return;let pt=D(ie),Ht=new fe(new _t(0.18,3.4,0.18),pn);Ht.position.set(Ke,pt+1.7,ht),f.add(Ht);let Et=Ru(U,ne,Pe);Et.position.set(Ke,pt+4.6,ht),f.add(Et)};Ge(0.3333333333333333,15.8,"S2"),Ge(0.6666666666666666,15.8,"S3"),Ge(0.995,15.8,"S1");let vt=[...n.corners??[]].sort((R,O)=>R.apexKmh-O.apexKmh).slice(0,6).map((R)=>({i:R.index,sign:R.sign}));for(let R of vt)for(let[O,U]of[[150,"150"],[100,"100"],[50,"50"]]){let ne=Math.round(O/n.total*N);Ge(((R.i-ne)%N+N)%N/N,-R.sign*15.8,U,"#f2f0ea","#16161d")}if(n.drsZone){let R=-9999;n.drsZone.forEach((O,U)=>{let ne=n.drsZone?.[(U-1+N)%N];if(O&&!ne&&U-R>N*0.1)R=U,Ge(U/N,15.8,"DRS","#0d3d24","#2fbf71")})}let Ct=d==="low"?350:1100,Pt=new Float32Array(Ct*3);for(let R=0;R<Ct;R++)Pt[R*3]=(v()-0.5)*100,Pt[R*3+1]=v()*36,Pt[R*3+2]=(v()-0.5)*100;let Qt=new Ot;Qt.setAttribute("position",new Ut(Pt,3));let Mt=new Gi(Qt,new zi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));Mt.visible=!1,f.add(Mt);let Ve=260,Xt=new Float32Array(Ve*3),bt=new Float32Array(Ve*3),sn=new Float32Array(Ve);Xt.fill(-999);let Vn=new Ot;Vn.setAttribute("position",new Ut(Xt,3));let rn=new zi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Ti=new Gi(Vn,rn);f.add(Ti);let Lt=0,xn=(R,O,U,ne,Pe,ie)=>{let Ke=Lt;Lt=(Lt+1)%Ve,Xt.set([R,O,U],Ke*3),bt.set([ne,Pe,ie],Ke*3),sn[Ke]=0.9},Jn=240,en=new Kn(new Yn(2.4,0.42),new ln({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),Jn);en.rotation.x=0;let An=0,wn=0;for(let R=0;R<Jn;R++)W.position.set(0,-10,0),W.scale.set(1,1,1),W.rotation.set(-Math.PI/2,0,0),W.updateMatrix(),en.setMatrixAt(R,W.matrix);f.add(en);let kt=Ao(h.current.design.body,h.current.design.stripe,h.current.design.wing);f.add(kt.group);let yn=null,oi=new Wt,hl=[];for(let R=0;R<8;R++){let O=new fe(new vo(0.26,0.85,3,8),new je({color:R%2?"#23232c":"#c8102e",roughness:0.8}));O.position.set(-3+R*0.9,0.85,R%2?2.2:-2.2),O.castShadow=!0,oi.add(O),hl.push(O);let U=new fe(new En(0.36,0.36,0.5,14),new je({color:"#0b0b0d",roughness:0.95}));U.position.set(-3+R*0.9,0.25,R%2?3.1:-3.1),oi.add(U)}oi.visible=!1,f.add(oi);let Ro=new Zt(50,3.8,0.3,900),Nn=Ao("#2e7fd9","#bfe0ff","#1d4e79",!0);Nn.group.visible=!1,f.add(Nn.group);let Co=new Map,Po=!1,ul=[],Fu={leafsDark:{color:"#2f6636",map:null},leafsGreen:{color:"#478a3e",map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},dl=(R)=>{let O=R.clone(),U=Fu[O.name];if(U?.color)O.color.set(U.color);if(U&&U.map===null)O.map=null;if(U?.emissive)O.emissive.set(U.emissive),O.emissiveIntensity=0,ul.push(O);if(O.name==="net")O.alphaTest=0.3,O.side=Bi,O.depthWrite=!0;return O.roughness=Math.max(O.roughness,0.85),O.metalness=0,O},On=(R,O,U=!1)=>{if(O.length===0)return;R.updateMatrixWorld(!0);let ne=new gn().setFromObject(R),Pe=ne.getCenter(new L),ie=ne.getSize(new L);R.traverse((Ke)=>{let ht=Ke;if(!ht.isMesh)return;let St=ht.geometry.clone();St.applyMatrix4(ht.matrixWorld),St.translate(-Pe.x,-ne.min.y,-Pe.z);let pt=new Kn(St,dl(ht.material),O.length),Ht=new it,Et=new fn,Me=new In;if(O.forEach((Oe,Ee)=>{if(Me.set(0,Oe.rotY,Oe.flat?Math.PI/2:0),Et.setFromEuler(Me),Ht.compose(new L(Oe.x,Oe.y,Oe.z),Et,new L(Oe.scale[0]/ie.x,Oe.scale[1]/ie.y,Oe.scale[2]/ie.z)),pt.setMatrixAt(Ee,Ht),Oe.tint)pt.setColorAt(Ee,new We(Oe.tint))}),pt.castShadow=U,pt.receiveShadow=!0,pt.instanceMatrix.needsUpdate=!0,pt.instanceColor)pt.instanceColor.needsUpdate=!0;f.add(pt)})},__=(R,O,U,ne,Pe,ie,Ke)=>{let ht=new gn().setFromObject(R),St=ht.getCenter(new L),pt=ht.getSize(new L),Ht=R.clone(!0);Ht.traverse((Me)=>{let Oe=Me;if(!Oe.isMesh)return;Oe.castShadow=!0,Oe.receiveShadow=!0,Oe.material=dl(Oe.material)});let Et=new Wt;return Ht.position.set(-St.x,-ht.min.y,-St.z),Et.add(Ht),Et.scale.set(Ke[0]/pt.x,Ke[1]/pt.y,Ke[2]/pt.z),Et.position.set(U,ne,Pe),Et.rotation.y=ie,O.add(Et),Et},Io=(R,O)=>{if(!vr.every(([Ke,ht,St])=>Math.hypot(Ke-R,ht-O)>St))return!1;let U=R-Ce[0],ne=O-Ce[1],Pe=U*Math.cos(ot)+ne*Math.sin(ot),ie=-U*Math.sin(ot)+ne*Math.cos(ot);if(Math.abs(Pe)<92&&ie<-17&&ie>-42)return!1;return Math.hypot(U,ne)>55},Lo=d==="low",Nu=new al,Ou=async(R)=>(await Nu.loadAsync(l_(R))).scene;(async()=>{let R=[[xu,(Ee)=>On(Ee,O.pine,d==="high")],[yu,(Ee)=>On(Ee,O.oak,d==="high")],[vu,(Ee)=>On(Ee,O.def,d==="high")],[Mu,(Ee)=>On(Ee,Pe)],[bu,(Ee)=>On(Ee,ie)],[Tu,(Ee)=>On(Ee,Ke)],[Su,(Ee)=>On(Ee,pt.red)],[Eu,(Ee)=>On(Ee,pt.white)],[gu,(Ee)=>On(Ee,Ht)],[_u,(Ee)=>On(Ee,Et)],[Au,(Ee)=>{On(Ee,Me),et.visible=!1}]],O={pine:[],oak:[],def:[]},U=Lo?110:240,ne=0;for(let Ee=0;Ee<2600&&ne<U;Ee++){let ut=Math.floor(v()*N),lt=v()>0.5?1:-1,[dt,$e]=P(ut,lt*(32+v()*72)),gt=2+Math.floor(v()*4);for(let Kt=0;Kt<gt&&ne<U;Kt++){let zt=dt+(v()-0.5)*20,tn=$e+(v()-0.5)*20;if(K(zt,tn,21)<20||!Io(zt,tn))continue;let wi=v(),mn=wi<0.5?"pine":wi<0.8?"oak":"def",ji=mn==="pine"?8+v()*5:mn==="oak"?6.5+v()*4:7+v()*4.5,cn=mn==="pine"?ji*0.36:ji*0.52;O[mn].push({x:zt,y:J(ut,34),z:tn,rotY:v()*Math.PI*2,scale:[cn,ji,cn],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(v()*4)]}),ne++}}let Pe=[];for(let Ee=0;Ee<700&&Pe.length<(Lo?40:90);Ee++){let ut=Math.floor(v()*N),[lt,dt]=P(ut,(v()>0.5?1:-1)*(18+v()*26));if(K(lt,dt,18)<16.5||!Io(lt,dt))continue;let $e=1.1+v()*1.1;Pe.push({x:lt,y:J(ut,22),z:dt,rotY:v()*Math.PI*2,scale:[$e*1.7,$e,$e*1.7]})}let ie=[];for(let Ee=0;Ee<400&&ie.length<34;Ee++){let ut=Math.floor(v()*N),[lt,dt]=P(ut,(v()>0.5?1:-1)*(20+v()*44));if(K(lt,dt,18)<17||!Io(lt,dt))continue;let $e=0.8+v()*1.1;ie.push({x:lt,y:J(ut,26),z:dt,rotY:v()*Math.PI*2,scale:[$e*2.6,$e,$e*3.2]})}let Ke=[],ht=Lo?14:9,St=Math.max(2,Math.round(ht/n.total*N));for(let Ee=0;Ee<N;Ee+=St)for(let ut of[-15.5,15.5]){if(ut<0&&(Ee<N*0.045||Ee>N*0.955))continue;let[lt,dt]=P(Ee,ut),$e=C(Ee),gt=(ht+0.4)/2;if(K(lt,dt,16)<14.6)continue;if(K(lt+Math.cos($e)*gt,dt+Math.sin($e)*gt,16)<14.2)continue;if(K(lt-Math.cos($e)*gt,dt-Math.sin($e)*gt,16)<14.2)continue;Ke.push({x:lt,y:J(Ee,15.5),z:dt,rotY:-C(Ee),scale:[ht+0.4,2.6,0.25]})}let pt={red:[],white:[]},Ht=[],Et=[];for(let Ee of vt){let ut=-Ee.sign,lt=Math.max(1,Math.round(4.2/n.total*N)),dt=0;for(let $e=-9;$e<=9;$e++){let gt=Ee.i+$e*lt,[Kt,zt]=P(gt,ut*12.9);if(K(Kt,zt,14)>=11.8)pt[dt++%2?"white":"red"].push({x:Kt,y:J(gt,12.9),z:zt,rotY:-C(gt),scale:[4.3,0.55,0.45]})}for(let $e=-1;$e<=1;$e++){let gt=Ee.i+$e*Math.max(1,Math.round(7/n.total*N)),[Kt,zt]=P(gt,-ut*9.4);if(K(Kt,zt,12)>=8.6)Ht.push({x:Kt,y:J(gt,9.4),z:zt,rotY:v()*Math.PI,scale:[0.5,0.58,0.5]})}for(let $e=0;$e<5;$e++){let gt=Ee.i+($e-2)*Math.max(1,Math.round(3.2/n.total*N)),[Kt,zt]=P(gt,ut*14.1);if(K(Kt,zt,15)<12.6)continue;for(let tn=0;tn<3;tn++)Et.push({x:Kt,y:J(gt,14.1)+0.21+tn*0.42,z:zt,rotY:v()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][($e+tn)%3]})}}let Me=Be.map((Ee)=>({x:Ee.x,y:J(Ee.idx,20),z:Ee.y,rotY:-C(Ee.idx)+(Ee.side>0?Math.PI:0),scale:[2.4,15,1.3]})),Oe=await Promise.allSettled(R.map(async([Ee,ut])=>{let lt=await Ou(Ee);if(!Po)ut(lt)}));if(!Po&&Oe.some((Ee)=>Ee.status==="fulfilled")){if(O.pine.length+O.oak.length+O.def.length>0)ge.visible=!1;Fo=""}})();let Du=(R,O)=>{let U=g_[R];f.background=new We(O&&R==="day"?"#5d6b78":U.bg);let ne={day:["#4f86bd","#d7e5f0"],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[Pe,ie]=ne[R];j.top.value.set(O&&R==="day"?"#54626e":Pe),j.horizon.value.set(O&&R==="day"?"#93a1ab":ie),Fe.opacity=R==="night"?0.12:O?0.88:0.55,Fe.color.set(R==="sunset"?"#f0b28a":O?"#8b98a3":"#ffffff"),ve.roughness=O?0.34:0.96,ve.metalness=O?0.32:0.02,ve.color.set(O?"#8d939e":"#ffffff"),f.fog=new po(f.background,U.fog[0],U.fog[1]),M.intensity=U.hemi*(O?0.8:1),g.intensity=U.sun*(O?0.45:1),g.color.set(U.sunColor),m.toneMappingExposure=U.exposure,f.environmentIntensity=R==="day"?O?0.35:0.55:R==="sunset"?0.4:0.22,Re.emissiveIntensity=R==="night"?2.4:R==="sunset"?1.1:0;for(let Ke of ul)Ke.emissiveIntensity=R==="night"?1.6:R==="sunset"?0.8:0.05;me.emissiveIntensity=R==="day"?0.15:0.9,x.intensity=R==="night"?900:R==="sunset"?350:0},Fo="",br=()=>{let R=u.clientWidth||640,O=u.clientHeight||400;m.setSize(R,O,!1),y.aspect=R/O,y.updateProjectionMatrix()};if(br(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(f,y),m.domElement.toDataURL("image/png")}catch{return null}};let fl=new ResizeObserver(br);fl.observe(u);let Ai=new L(de,60,De+80),Fs=new L(de,1,De),No=0,pl=performance.now(),ml="",Oo=0,Sr=0,Do=0,gl=(R)=>{No=requestAnimationFrame(gl);let O=Math.min(0.05,Math.max(0,(R-pl)/1000));pl=R;let U=h.current,ne=U.timeOfDay??"day",Pe=`${ne}-${U.rain}`;if(Pe!==Fo)Fo=Pe,Du(ne,U.rain);if((U.quality??"auto")==="auto"&&O>0){if(Oo+=O,Sr+=1,Do+=O,Do>2&&Sr>20){let Me=Sr/Oo;if(Me<38&&p>1){if(p=Math.max(1,p-0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),br(),p<=1.25)m.shadowMap.enabled=!1,g.castShadow=!1}else if(Me>57&&p<2)p=Math.min(2,p+0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),br();Oo=0,Sr=0,Do=0}}{let Me=U.racingLineLevel??"full",Oe=U.racingLine!==!1;if(re.visible=Oe&&Me!=="braking",ee.visible=Oe&&Me==="braking",k.vertexColors=Me!=="minimal",k.color.set(Me==="minimal"?"#f2f0ea":"#ffffff"),k.opacity=Me==="minimal"?0.38:0.78,Me!==ml)ml=Me,k.needsUpdate=!0}let ie=i.current;if(ie){let Me=Math.hypot(ie.vx,ie.vy),Oe=ie.arc!==void 0?X(ie.arc):te(ie.x,ie.y),Ee=Math.atan(Math.max(-0.12,Math.min(0.12,ie.grade??Z(ie.arc??0))));kt.group.position.set(ie.x,Oe+0.05,ie.y),wo(kt.group,ie.heading,Ee,-(ie.steer??0)*Math.min(0.05,Me*0.0006));for(let ke of kt.frontWheels)ke.rotation.y=-(ie.steer??0)*0.42;for(let ke of kt.extraFront)ke.rotation.y=-(ie.steer??0)*0.42;for(let ke of kt.allWheels)ke.rotation.y+=Me*O/0.36;kt.glbSpin+=Me*O/0.35;for(let ke of kt.extraSpin)ke.rotation.z=-kt.glbSpin;for(let ke of kt.glbWheels){if(ke.front)ke.wrap.rotation.y=-(ie.steer??0)*0.42;ke.node.rotation.x=kt.glbSpin}kt.steering.rotation.x=-(ie.steer??0)*1.9,kt.drsFlap.rotation.z=ie.drsOpen?0.55:0.08;let ut=U.brakingRef?.current??!1;for(let ke of kt.brakeGlow)ke.emissiveIntensity+=((ut&&Me>12?2.6:0)-ke.emissiveIntensity)*Math.min(1,O*9);kt.rainLight.emissiveIntensity=U.rain?Math.sin(R/130)>0?3:0.2:0;let lt=wu[ie.compound??"medium"]??"#ffd12e",dt=ie.tyreTemp??95;for(let ke of kt.compoundRings)if(ke.color.set(lt),dt>114)ke.emissive.set("#ff4400"),ke.emissiveIntensity=Math.min(1.6,(dt-114)*0.08);else if(dt<82)ke.emissive.set("#2255aa"),ke.emissiveIntensity=Math.min(0.9,(82-dt)*0.04);else ke.emissiveIntensity=0;let $e=Math.cos(ie.heading),gt=Math.sin(ie.heading);if((U.throttleRef?.current??!1)&&Me<14||ie.offTrack){rn.color.set(ie.offTrack?"#a3916b":"#d8d5cc");for(let ke=0;ke<2;ke++)xn(ie.x-$e*2+(v()-0.5),Oe+0.4,ie.y-gt*2+(v()-0.5),-$e*3+(v()-0.5)*2,1.6+v(),-gt*3+(v()-0.5)*2)}else if(U.rain&&Me>18){rn.color.set("#bcd2e8");for(let ke=0;ke<3;ke++)xn(ie.x-$e*2.4+(v()-0.5)*1.4,Oe+0.5,ie.y-gt*2.4+(v()-0.5)*1.4,-$e*Me*0.22,2.4+v()*2,-gt*Me*0.22)}if(wn-=O,wn<=0&&Me>16&&(Math.abs(ie.steer??0)>0.62||ut)){wn=0.05;for(let ke of[-0.85,0.85]){let hn=An;An=(An+1)%Jn,W.position.set(ie.x-$e*1.95-gt*ke,Oe+0.075,ie.y-gt*1.95+$e*ke),W.scale.set(1,1,1),W.rotation.set(-Math.PI/2,0,ie.heading),W.updateMatrix(),en.setMatrixAt(hn,W.matrix)}en.instanceMatrix.needsUpdate=!0}let zt=ie.steer??0,tn=U.cameraMode==="tv",wi=(tn?15.5:7.4+Me*0.016)*(U.cameraDistance??1),mn=(tn?6.8:2.3+Me*0.005)*(U.cameraHeight??1),ji=tn?0:-zt*Math.min(1.3,Me*0.018),cn=new L(ie.x+ie.vx*0.06-$e*wi-gt*ji,Oe+mn,ie.y+ie.vy*0.06-gt*wi+$e*ji);for(let ke of[1,0.78,0.58,0.4]){let hn=ie.x+(cn.x-ie.x)*ke,vn=ie.y+(cn.z-ie.y)*ke;if(K(hn,vn,20)<=13||ke===0.4){cn.x=hn,cn.z=vn,cn.y=Oe+mn*(0.55+0.45*ke);break}}cn.y=Math.max(cn.y,te(cn.x,cn.z)+mn*0.8);let _l=tn?11:8.5+Me*0.11,xl=tn?0:zt*Math.min(4,Me*0.05),yl=ie.x+$e*_l-gt*xl,vl=ie.y+gt*_l+$e*xl,Ml=new L(yl,te(yl,vl)+0.85,vl);if(Ai.distanceTo(cn)>18||Ai.distanceTo(new L(ie.x,Oe,ie.y))<4.2)Ai.copy(cn),Fs.copy(Ml);Ai.lerp(cn,1-Math.exp(-O*(5.2+Me*0.05))),y.position.copy(Ai),y.up.set(0,1,0);let Uo=(ie.offTrack?0.04:0.01)*Math.min(1,Me/55);if(Uo>0.004&&!U.photoMode&&!tn)y.position.y+=Math.sin(R/31)*Uo,y.position.x+=Math.sin(R/47)*Uo*0.6;Fs.lerp(Ml,1-Math.exp(-O*7.5)),y.lookAt(Fs);let bl=u.clientWidth/Math.max(1,u.clientHeight),Sl=tn?44:bl>1.9?52:bl>1.35?56:64,El=U.fovEffect===!1?Sl:Sl+Math.min(8,Me*0.09);if(Math.abs(y.fov-El)>0.05)y.fov+=(El-y.fov)*(1-Math.exp(-O*2.2)),y.updateProjectionMatrix();if((U.cameraMode==="cockpit"||U.cameraMode==="nose"||U.cameraMode==="pod")&&!U.photoMode){let ke=U.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,fov:60}:U.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,fov:56}:{fwd:0.2,up:1.42,lat:0.14,lookUp:0.78,fov:62},hn=(ie.offTrack?0.03:0.008)*Math.min(1,Me/50);y.position.set(ie.x+$e*ke.fwd-gt*zt*ke.lat,Oe+ke.up+Math.sin(R/29)*hn,ie.y+gt*ke.fwd+$e*zt*ke.lat),y.up.set(0,1,0);let vn=ie.x+$e*45-gt*zt*5,Qi=ie.y+gt*45+$e*zt*5;y.lookAt(vn,te(vn,Qi)+ke.lookUp,Qi),Ai.copy(y.position),Fs.set(vn,te(vn,Qi)+ke.lookUp,Qi);let Tl=U.fovEffect===!1?ke.fov:ke.fov+Math.min(5,Me*0.06);if(Math.abs(y.fov-Tl)>0.05)y.fov+=(Tl-y.fov)*(1-Math.exp(-O*2.2)),y.updateProjectionMatrix()}if(U.photoMode&&U.photoRef){let ke=U.photoRef.current.orbit,hn=Math.cos(ke.el)*Math.cos(ke.az)*ke.dist,vn=Math.cos(ke.el)*Math.sin(ke.az)*ke.dist,Qi=Math.sin(ke.el)*ke.dist;if(y.position.set(ie.x+hn,Oe+0.8+Qi,ie.y+vn),y.lookAt(ie.x,Oe+0.8,ie.y),Ai.copy(y.position),Fs.set(ie.x,Oe+0.8,ie.y),Math.abs(y.fov-55)>0.05)y.fov=55,y.updateProjectionMatrix()}let Uu=U.pitTimerRef?.current??0;if(oi.visible=Uu>0,oi.visible)oi.position.set(ie.x,Oe,ie.y),oi.rotation.y=-ie.heading,hl.forEach((ke,hn)=>{ke.position.y=0.85+Math.abs(Math.sin(R/130+hn*1.3))*0.16});let ai=U.remoteRef?.current;if(ai&&Date.now()-ai.ts<4000){if(!yn)yn=Ao(ai.color,"#f2f0ea","#16161d"),f.add(yn.group);yn.group.visible=!0,yn.group.position.set(ai.x,te(ai.x,ai.y)+0.05,ai.y),wo(yn.group,ai.h,0,0),yn.glbSpin+=O*16;for(let ke of yn.extraSpin)ke.rotation.z=-yn.glbSpin;for(let ke of yn.glbWheels)ke.node.rotation.x=yn.glbSpin}else if(yn)yn.group.visible=!1;if(g.position.set(ie.x+(ne==="sunset"?-140:90),Oe+(ne==="sunset"?42:130),ie.y+50),g.target.position.set(ie.x,Oe,ie.y),x.position.set(ie.x,Oe+26,ie.y),Mt.visible=U.rain,U.rain){Mt.position.set(ie.x,Oe,ie.y);let ke=Qt.attributes.position;for(let hn=0;hn<Ct;hn++){let vn=ke.getY(hn)-O*48;if(vn<0)vn=36;ke.setY(hn,vn)}ke.needsUpdate=!0}}let Ke=!1;for(let Me=0;Me<Ve;Me++){if((sn[Me]??0)<=0)continue;if(sn[Me]=(sn[Me]??0)-O,Ke=!0,(sn[Me]??0)<=0){Xt.set([-999,-999,-999],Me*3);continue}Xt[Me*3]=(Xt[Me*3]??0)+(bt[Me*3]??0)*O,Xt[Me*3+1]=(Xt[Me*3+1]??0)+(bt[Me*3+1]??0)*O,Xt[Me*3+2]=(Xt[Me*3+2]??0)+(bt[Me*3+2]??0)*O}if(Ke)Vn.attributes.position.needsUpdate=!0;let ht=U.showAi?s.current:[],St=new Set;for(let Me of ht){St.add(Me.code);let Oe=Co.get(Me.code);if(!Oe)Oe=Ao(Me.color,"#f2f0ea","#16161d"),Co.set(Me.code,Oe),f.add(Oe.group);let Ee=(Me.arc%1+1)%1*N,ut=Math.floor(Ee)%N,lt=(ut+1)%N,dt=Ee-Math.floor(Ee),$e=w[ut],gt=w[lt],Kt=Math.atan2(gt[1]-$e[1],gt[0]-$e[0]),zt=-Math.sin(Kt),tn=Math.cos(Kt);Oe.group.visible=!0,Oe.group.position.set($e[0]+(gt[0]-$e[0])*dt+zt*Me.lane,X(Me.arc)+0.05,$e[1]+(gt[1]-$e[1])*dt+tn*Me.lane),wo(Oe.group,Kt,Math.atan(Math.max(-0.12,Math.min(0.12,Z(Me.arc)))),0),Oe.glbSpin+=O*16;for(let mn of Oe.extraSpin)mn.rotation.z=-Oe.glbSpin;for(let mn of Oe.glbWheels)mn.node.rotation.x=Oe.glbSpin;let wi=wu[Me.compound??"medium"]??"#ffd12e";for(let mn of Oe.compoundRings)mn.color.set(wi);Oe.rainLight.emissiveIntensity=U.rain?Math.sin(R/130+ut)>0?3:0.2:0}for(let[Me,Oe]of Co)if(!St.has(Me))Oe.group.visible=!1;let pt=o.current,Ht=a.current;if(U.showGhost&&pt&&Ht!==null&&pt.samples.length>1){let Me=Ht%pt.best,Oe=0,Ee=pt.samples.length-1;while(Oe<Ee){let lt=Math.floor((Oe+Ee)/2);if((pt.samples[lt]?.t??0)<Me)Oe=lt+1;else Ee=lt}let ut=pt.samples[Oe];if(ut){Nn.group.visible=!0,Nn.group.position.set(ut.x,te(ut.x,ut.y)+0.05,ut.y),wo(Nn.group,ut.h,0,0),Nn.glbSpin+=O*16;for(let lt of Nn.extraSpin)lt.rotation.z=-Nn.glbSpin;for(let lt of Nn.glbWheels)lt.node.rotation.x=Nn.glbSpin}}else Nn.group.visible=!1;m.render(f,y);let Et=i.current;if(Et&&U.showMirror&&!U.photoMode&&u.clientWidth>420){let Me=Math.cos(Et.heading),Oe=Math.sin(Et.heading),Ee=Et.arc!==void 0?X(Et.arc):te(Et.x,Et.y);Ro.position.set(Et.x+Me*0.4,Ee+1.45,Et.y+Oe*0.4),Ro.lookAt(Et.x-Me*60,Ee+0.9,Et.y-Oe*60);let{clientWidth:ut,clientHeight:lt}=u,dt=Math.min(148,Math.floor(ut*0.165)),$e=Math.floor(dt/3.8),gt=Math.floor((ut-dt)/2),Kt=lt-$e-8,zt=kt.group.visible;kt.group.visible=!1,m.setScissorTest(!0),m.setScissor(gt,Kt,dt,$e),m.setViewport(gt,Kt,dt,$e),m.render(f,Ro),m.setScissorTest(!1),m.setViewport(0,0,ut,lt),kt.group.visible=zt}};return No=requestAnimationFrame(gl),()=>{if(Po=!0,h.current.photoRef)h.current.photoRef.current.capture=null;c_.clear(),cancelAnimationFrame(No),fl.disconnect(),m.dispose(),f.traverse((R)=>{if(R instanceof fe||R instanceof Gi||R instanceof hr){let O=R;O.geometry?.dispose();let U=O.material;if(Array.isArray(U))U.forEach((ne)=>ne.dispose());else U?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{$_ as Drive3D};
