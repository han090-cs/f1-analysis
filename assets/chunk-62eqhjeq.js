import{i,r,e}from"./main-nyh7yg6t.js";var Tc=2;var Ac=0,so=1,Ii=2;var wc=4;var xs=1000,Rc=1001,Cc=1002,ga=1003,Pc=1004;var Ic=1005;var ro=1006,Lc=1007;var _a=1008;var Fc=2300,xa=2301;var Nc=0,oo=1,er=2;var zn="srgb",Gn="srgb-linear";class Li{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(n);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=1234567,Ws=Math.PI/180,ms=180/Math.PI;function An(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(sn[t&255]+sn[t>>8&255]+sn[t>>16&255]+sn[t>>24&255]+"-"+sn[n&255]+sn[n>>8&255]+"-"+sn[n>>16&15|64]+sn[n>>24&255]+"-"+sn[s&63|128]+sn[s>>8&255]+"-"+sn[s>>16&255]+sn[s>>24&255]+sn[o&255]+sn[o>>8&255]+sn[o>>16&255]+sn[o>>24&255]).toLowerCase()}function Kt(t,n,s){return Math.max(n,Math.min(s,t))}function ya(t,n){return(t%n+n)%n}function bu(t,n,s,o,a){return o+(t-n)*(a-o)/(s-n)}function Eu(t,n,s){if(t!==n)return(s-t)/(n-t);else return 0}function Vs(t,n,s){return(1-s)*t+s*n}function Tu(t,n,s,o){return Vs(t,n,1-Math.exp(-s*o))}function Au(t,n=1){return n-Math.abs(ya(t,n*2)-n)}function wu(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*(3-2*t)}function Ru(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*t*(t*(t*6-15)+10)}function Cu(t,n){return t+Math.floor(Math.random()*(n-t+1))}function Pu(t,n){return t+Math.random()*(n-t)}function Iu(t){return t*(0.5-Math.random())}function Lu(t){if(t!==void 0)hl=t;let n=hl+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Fu(t){return t*Ws}function Nu(t){return t*ms}function Ou(t){return(t&t-1)===0&&t!==0}function Du(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Uu(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Bu(t,n,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((n+o)/2),p=c((n+o)/2),m=l((n-o)/2),f=c((n-o)/2),_=l((o-n)/2),y=c((o-n)/2);switch(a){case"XYX":t.set(h*p,u*m,u*f,h*d);break;case"YZY":t.set(u*f,h*p,u*m,h*d);break;case"ZXZ":t.set(u*m,u*f,h*p,h*d);break;case"XZX":t.set(h*p,u*y,u*_,h*d);break;case"YXY":t.set(u*_,h*p,u*y,h*d);break;case"ZYZ":t.set(u*y,u*_,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function On(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Pt(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Oc={DEG2RAD:Ws,RAD2DEG:ms,generateUUID:An,clamp:Kt,euclideanModulo:ya,mapLinear:bu,inverseLerp:Eu,lerp:Vs,damp:Tu,pingpong:Au,smoothstep:wu,smootherstep:Ru,randInt:Cu,randFloat:Pu,randFloatSpread:Iu,seededRandom:Lu,degToRad:Fu,radToDeg:Nu,isPowerOfTwo:Ou,ceilPowerOfTwo:Du,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:Bu,normalize:Pt,denormalize:On};class le{constructor(t=0,n=0){le.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Kt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),o=Math.sin(n),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(t,n,s,o,a,l,c,h,u){if(lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u)}set(t,n,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=n,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],p=s[7],m=s[2],f=s[5],_=s[8],y=o[0],M=o[3],g=o[6],x=o[1],A=o[4],v=o[7],w=o[2],O=o[5],C=o[8];return a[0]=l*y+c*x+h*w,a[3]=l*M+c*A+h*O,a[6]=l*g+c*v+h*C,a[1]=u*y+d*x+p*w,a[4]=u*M+d*A+p*O,a[7]=u*g+d*v+p*C,a[2]=m*y+f*x+_*w,a[5]=m*M+f*A+_*O,a[8]=m*g+f*v+_*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return n*l*d-n*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=d*l-c*u,m=c*h-d*a,f=u*a-l*h,_=n*p+s*m+o*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=p*y,t[1]=(o*u-d*s)*y,t[2]=(c*s-o*l)*y,t[3]=m*y,t[4]=(d*n-o*h)*y,t[5]=(o*a-c*n)*y,t[6]=f*y,t[7]=(s*h-u*n)*y,t[8]=(l*n-s*a)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Io.makeScale(t,n)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,n){return this.premultiply(Io.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Io=new lt;function Dc(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function Js(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Hu(){let t=Js("canvas");return t.style.display="block",t}var ul={};function Gs(t){if(t in ul)return;ul[t]=!0,console.warn(t)}function zu(t,n,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Gu(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function ku(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var gt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=Qn(t.r),t.g=Qn(t.g),t.b=Qn(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=ps(t.r),t.g=ps(t.g),t.b=ps(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Qn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ps(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var dl=[0.64,0.33,0.3,0.6,0.15,0.06],fl=[0.2126,0.7152,0.0722],pl=[0.3127,0.329],ml=new lt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),gl=new lt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);gt.define({["srgb-linear"]:{primaries:dl,whitePoint:pl,transfer:"linear",toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:dl,whitePoint:pl,transfer:"srgb",toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Ki;class Uc{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ki===void 0)Ki=Js("canvas");Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=Ki}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Js("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Qn(a[l]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(Qn(n[s]/255)*255);else n[s]=Qn(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Wu=0;class va{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Lo(o[l].image));else a.push(Lo(o[l]))}else a=Lo(o);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function Lo(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Uc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Vu=0;class Xt extends Li{constructor(t=Xt.DEFAULT_IMAGE,n=Xt.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=Xt.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=An(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=300;Xt.DEFAULT_ANISOTROPY=1;class Et{constructor(t=0,n=0,s=0,o=1){Et.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*n+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*n+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*n+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*n+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],f=h[5],_=h[9],y=h[2],M=h[6],g=h[10];if(Math.abs(d-m)<0.01&&Math.abs(p-y)<0.01&&Math.abs(_-M)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(p+y)<0.1&&Math.abs(_+M)<0.1&&Math.abs(u+f+g-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(u+1)/2,v=(f+1)/2,w=(g+1)/2,O=(d+m)/4,C=(p+y)/4,P=(_+M)/4;if(A>v&&A>w)if(A<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(A),o=O/s,a=C/s;else if(v>w)if(v<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(v),s=O/o,a=P/o;else if(w<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(w),s=C/a,o=P/a;return this.set(s,o,a,n),this}let x=Math.sqrt((M-_)*(M-_)+(p-y)*(p-y)+(m-d)*(m-d));if(Math.abs(x)<0.001)x=1;return this.x=(M-_)/x,this.y=(p-y)/x,this.z=(m-d)/x,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bc extends Li{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Et(0,0,t,n),this.scissorTest=!1,this.viewport=new Et(0,0,t,n);let o={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new Xt(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new va(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Bc{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class Ma extends Xt{constructor(t=null,n=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hc extends Xt{constructor(t=null,n=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class un{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],p=s[o+3],m=a[l+0],f=a[l+1],_=a[l+2],y=a[l+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=f,t[n+2]=_,t[n+3]=y;return}if(p!==y||h!==m||u!==f||d!==_){let M=1-c,g=h*m+u*f+d*_+p*y,x=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let w=Math.sqrt(A),O=Math.atan2(w,g*x);M=Math.sin(M*O)/w,c=Math.sin(c*O)/w}let v=c*x;if(h=h*M+m*v,u=u*M+f*v,d=d*M+_*v,p=p*M+y*v,M===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=w,u*=w,d*=w,p*=w}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],p=a[l],m=a[l+1],f=a[l+2],_=a[l+3];return t[n]=c*_+d*p+h*f-u*m,t[n+1]=h*_+d*m+u*p-c*f,t[n+2]=u*_+d*f+c*m-h*p,t[n+3]=d*_-c*p-h*m-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),p=c(a/2),m=h(s/2),f=h(o/2),_=h(a/2);switch(l){case"XYZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"YXZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"ZXY":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"ZYX":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"YZX":this._x=m*d*p+u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p-m*f*_;break;case"XZY":this._x=m*d*p-u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=s+c+p;if(m>0){let f=0.5/Math.sqrt(m+1);this._w=0.25/f,this._x=(d-h)*f,this._y=(a-u)*f,this._z=(l-o)*f}else if(s>c&&s>p){let f=2*Math.sqrt(1+s-c-p);this._w=(d-h)/f,this._x=0.25*f,this._y=(o+l)/f,this._z=(a+u)/f}else if(c>p){let f=2*Math.sqrt(1+c-s-p);this._w=(a-u)/f,this._x=(o+l)/f,this._y=0.25*f,this._z=(h+d)/f}else{let f=2*Math.sqrt(1+p-s-c);this._w=(l-o)/f,this._x=(a+u)/f,this._y=(h+d)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=n;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let f=1-n;return this._w=f*l+n*this._w,this._x=f*s+n*this._x,this._y=f*o+n*this._y,this._z=f*a+n*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),p=Math.sin((1-n)*d)/u,m=Math.sin(n*d)/u;return this._w=l*p+this._w*m,this._x=s*p+this._x*m,this._y=o*p+this._y*m,this._z=a*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,n=0,s=0){L.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(_l.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(_l.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*o,this.y=a[1]*n+a[4]*s+a[7]*o,this.z=a[2]*n+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*n+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*n+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*n+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let n=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*n-a*o),p=2*(a*s-l*n);return this.x=n+h*u+l*p-c*d,this.y=s+h*d+c*u-a*p,this.z=o+h*p+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*o,this.y=a[1]*n+a[5]*s+a[9]*o,this.z=a[2]*n+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=n;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Kt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Fo=new L,_l=new un;class fn{constructor(t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Ln.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Ln.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=Ln.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,Ln);else Ln.fromBufferAttribute(a,l);Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();vr.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();vr.copy(s.boundingBox)}vr.applyMatrix4(t.matrixWorld),this.union(vr)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Mr.subVectors(this.max,Ps),Ji.subVectors(t.a,Ps),$i.subVectors(t.b,Ps),Zi.subVectors(t.c,Ps),ii.subVectors($i,Ji),si.subVectors(Zi,$i),Mi.subVectors(Ji,Zi);let n=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];if(!No(n,Ji,$i,Zi,Mr))return!1;if(n=[1,0,0,0,1,0,0,0,1],!No(n,Ji,$i,Zi,Mr))return!1;return Sr.crossVectors(ii,si),n=[Sr.x,Sr.y,Sr.z],No(n,Ji,$i,Zi,Mr)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Ln).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Yn=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,vr=new fn,Ji=new L,$i=new L,Zi=new L,ii=new L,si=new L,Mi=new L,Ps=new L,Mr=new L,Sr=new L,Si=new L;function No(t,n,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){Si.fromArray(t,l);let h=a.x*Math.abs(Si.x)+a.y*Math.abs(Si.y)+a.z*Math.abs(Si.z),u=n.dot(Si),d=s.dot(Si),p=o.dot(Si);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var Xu=new fn,Is=new L,Oo=new L;class Rn{constructor(t=new L,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else Xu.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let n=Is.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),o=(s-this.radius)*0.5;this.center.addScaledVector(Is,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Oo)),this.expandByPoint(Is.copy(t.center).sub(Oo));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Kn=new L,Do=new L,br=new L,ri=new L,Uo=new L,Er=new L,Bo=new L;class tr{constructor(t=new L,n=new L(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Kn.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return Kn.copy(this.origin).addScaledVector(this.direction,n),Kn.distanceToSquared(t)}distanceSqToSegment(t,n,s,o){Do.copy(t).add(n).multiplyScalar(0.5),br.copy(n).sub(t).normalize(),ri.copy(this.origin).sub(Do);let a=t.distanceTo(n)*0.5,l=-this.direction.dot(br),c=ri.dot(this.direction),h=-ri.dot(br),u=ri.lengthSq(),d=Math.abs(1-l*l),p,m,f,_;if(d>0)if(p=l*h-c,m=l*c-h,_=a*d,p>=0)if(m>=-_)if(m<=_){let y=1/d;p*=y,m*=y,f=p*(p+l*m+2*c)+m*(l*p+m+2*h)+u}else m=a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else m=-a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else if(m<=-_)p=Math.max(0,-(-l*a+c)),m=p>0?-a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else if(m<=_)p=0,m=Math.min(Math.max(-a,-h),a),f=m*(m+2*h)+u;else p=Math.max(0,-(l*a+c)),m=p>0?a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else m=l>0?-a:a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(Do).addScaledVector(br,m);return f}intersectSphere(t,n){Kn.subVectors(t.center,this.origin);let s=Kn.dot(this.direction),o=Kn.dot(Kn)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,n,s,o,a){Uo.subVectors(n,t),Er.subVectors(s,t),Bo.crossVectors(Uo,Er);let l=this.direction.dot(Bo),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;ri.subVectors(this.origin,t);let h=c*this.direction.dot(Er.crossVectors(ri,Er));if(h<0)return null;let u=c*this.direction.dot(Uo.cross(ri));if(u<0)return null;if(h+u>l)return null;let d=-c*ri.dot(Bo);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M){if(it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M)}set(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M){let g=this.elements;return g[0]=t,g[4]=n,g[8]=s,g[12]=o,g[1]=a,g[5]=l,g[9]=c,g[13]=h,g[2]=u,g[6]=d,g[10]=p,g[14]=m,g[3]=f,g[7]=_,g[11]=y,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,o=1/ji.setFromMatrixColumn(t,0).length(),a=1/ji.setFromMatrixColumn(t,1).length(),l=1/ji.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*l,n[9]=s[9]*l,n[10]=s[10]*l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let m=l*d,f=l*p,_=c*d,y=c*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=f+_*u,n[5]=m-y*u,n[9]=-c*h,n[2]=y-m*u,n[6]=_+f*u,n[10]=l*h}else if(t.order==="YXZ"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m+y*c,n[4]=_*c-f,n[8]=l*u,n[1]=l*p,n[5]=l*d,n[9]=-c,n[2]=f*c-_,n[6]=y+m*c,n[10]=l*h}else if(t.order==="ZXY"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m-y*c,n[4]=-l*p,n[8]=_+f*c,n[1]=f+_*c,n[5]=l*d,n[9]=y-m*c,n[2]=-l*u,n[6]=c,n[10]=l*h}else if(t.order==="ZYX"){let m=l*d,f=l*p,_=c*d,y=c*p;n[0]=h*d,n[4]=_*u-f,n[8]=m*u+y,n[1]=h*p,n[5]=y*u+m,n[9]=f*u-_,n[2]=-u,n[6]=c*h,n[10]=l*h}else if(t.order==="YZX"){let m=l*h,f=l*u,_=c*h,y=c*u;n[0]=h*d,n[4]=y-m*p,n[8]=_*p+f,n[1]=p,n[5]=l*d,n[9]=-c*d,n[2]=-u*d,n[6]=f*p+_,n[10]=m-y*p}else if(t.order==="XZY"){let m=l*h,f=l*u,_=c*h,y=c*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+y,n[5]=l*d,n[9]=f*p-_,n[2]=_*p-f,n[6]=c*d,n[10]=y*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Yu)}lookAt(t,n,s){let o=this.elements;if(xn.subVectors(t,n),xn.lengthSq()===0)xn.z=1;if(xn.normalize(),oi.crossVectors(s,xn),oi.lengthSq()===0){if(Math.abs(s.z)===1)xn.x+=0.0001;else xn.z+=0.0001;xn.normalize(),oi.crossVectors(s,xn)}return oi.normalize(),Tr.crossVectors(xn,oi),o[0]=oi.x,o[4]=Tr.x,o[8]=xn.x,o[1]=oi.y,o[5]=Tr.y,o[9]=xn.y,o[2]=oi.z,o[6]=Tr.z,o[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],p=s[5],m=s[9],f=s[13],_=s[2],y=s[6],M=s[10],g=s[14],x=s[3],A=s[7],v=s[11],w=s[15],O=o[0],C=o[4],P=o[8],W=o[12],T=o[1],E=o[5],D=o[9],X=o[13],J=o[2],K=o[6],ne=o[10],Q=o[14],ce=o[3],Z=o[7],be=o[11],Se=o[15];return a[0]=l*O+c*T+h*J+u*ce,a[4]=l*C+c*E+h*K+u*Z,a[8]=l*P+c*D+h*ne+u*be,a[12]=l*W+c*X+h*Q+u*Se,a[1]=d*O+p*T+m*J+f*ce,a[5]=d*C+p*E+m*K+f*Z,a[9]=d*P+p*D+m*ne+f*be,a[13]=d*W+p*X+m*Q+f*Se,a[2]=_*O+y*T+M*J+g*ce,a[6]=_*C+y*E+M*K+g*Z,a[10]=_*P+y*D+M*ne+g*be,a[14]=_*W+y*X+M*Q+g*Se,a[3]=x*O+A*T+v*J+w*ce,a[7]=x*C+A*E+v*K+w*Z,a[11]=x*P+A*D+v*ne+w*be,a[15]=x*W+A*X+v*Q+w*Se,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],f=t[14],_=t[3],y=t[7],M=t[11],g=t[15];return _*(+a*h*p-o*u*p-a*c*m+s*u*m+o*c*f-s*h*f)+y*(+n*h*f-n*u*m+a*l*m-o*l*f+o*u*d-a*h*d)+M*(+n*u*p-n*c*f-a*l*p+s*l*f+a*c*d-s*u*d)+g*(-o*c*d-n*h*p+n*c*m+o*l*p-s*l*m+s*h*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=n,o[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],f=t[11],_=t[12],y=t[13],M=t[14],g=t[15],x=p*M*u-y*m*u+y*h*f-c*M*f-p*h*g+c*m*g,A=_*m*u-d*M*u-_*h*f+l*M*f+d*h*g-l*m*g,v=d*y*u-_*p*u+_*c*f-l*y*f-d*c*g+l*p*g,w=_*p*h-d*y*h-_*c*m+l*y*m+d*c*M-l*p*M,O=n*x+s*A+o*v+a*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/O;return t[0]=x*C,t[1]=(y*m*a-p*M*a-y*o*f+s*M*f+p*o*g-s*m*g)*C,t[2]=(c*M*a-y*h*a+y*o*u-s*M*u-c*o*g+s*h*g)*C,t[3]=(p*h*a-c*m*a-p*o*u+s*m*u+c*o*f-s*h*f)*C,t[4]=A*C,t[5]=(d*M*a-_*m*a+_*o*f-n*M*f-d*o*g+n*m*g)*C,t[6]=(_*h*a-l*M*a-_*o*u+n*M*u+l*o*g-n*h*g)*C,t[7]=(l*m*a-d*h*a+d*o*u-n*m*u-l*o*f+n*h*f)*C,t[8]=v*C,t[9]=(_*p*a-d*y*a-_*s*f+n*y*f+d*s*g-n*p*g)*C,t[10]=(l*y*a-_*c*a+_*s*u-n*y*u-l*s*g+n*c*g)*C,t[11]=(d*c*a-l*p*a-d*s*u+n*p*u+l*s*f-n*c*f)*C,t[12]=w*C,t[13]=(d*y*o-_*p*o+_*s*m-n*y*m-d*s*M+n*p*M)*C,t[14]=(_*c*o-l*y*o-_*s*h+n*y*h+l*s*M-n*c*M)*C,t[15]=(l*p*o-d*c*o+d*s*h-n*p*h-l*s*m+n*c*m)*C,this}scale(t){let n=this.elements,{x:s,y:o,z:a}=t;return n[0]*=s,n[4]*=o,n[8]*=a,n[1]*=s,n[5]*=o,n[9]*=a,n[2]*=s,n[6]*=o,n[10]*=a,n[3]*=s,n[7]*=o,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),o=Math.sin(n),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=n,u=a+a,d=l+l,p=c+c,m=a*u,f=a*d,_=a*p,y=l*d,M=l*p,g=c*p,x=h*u,A=h*d,v=h*p,{x:w,y:O,z:C}=s;return o[0]=(1-(y+g))*w,o[1]=(f+v)*w,o[2]=(_-A)*w,o[3]=0,o[4]=(f-v)*O,o[5]=(1-(m+g))*O,o[6]=(M+x)*O,o[7]=0,o[8]=(_+A)*C,o[9]=(M-x)*C,o[10]=(1-(m+y))*C,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){let o=this.elements,a=ji.set(o[0],o[1],o[2]).length(),l=ji.set(o[4],o[5],o[6]).length(),c=ji.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],Fn.copy(this);let u=1/a,d=1/l,p=1/c;return Fn.elements[0]*=u,Fn.elements[1]*=u,Fn.elements[2]*=u,Fn.elements[4]*=d,Fn.elements[5]*=d,Fn.elements[6]*=d,Fn.elements[8]*=p,Fn.elements[9]*=p,Fn.elements[10]*=p,n.setFromRotationMatrix(Fn),s.x=a,s.y=l,s.z=c,this}makePerspective(t,n,s,o,a,l,c=2000){let h=this.elements,u=2*a/(n-t),d=2*a/(s-o),p=(n+t)/(n-t),m=(s+o)/(s-o),f,_;if(c===2000)f=-(l+a)/(l-a),_=-2*l*a/(l-a);else if(c===2001)f=-l/(l-a),_=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,s,o,a,l,c=2000){let h=this.elements,u=1/(n-t),d=1/(s-o),p=1/(l-a),m=(n+t)*u,f=(s+o)*d,_,y;if(c===2000)_=(l+a)*p,y=-2*p;else if(c===2001)_=a*p,y=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=y,h[14]=-_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var ji=new L,Fn=new it,qu=new L(0,0,0),Yu=new L(1,1,1),oi=new L,Tr=new L,xn=new L,xl=new it,yl=new un;class wn{constructor(t=0,n=0,s=0,o=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],p=o[2],m=o[6],f=o[10];switch(n){case"XYZ":if(this._y=Math.asin(Kt(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,f),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Kt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,f),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(Kt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,f),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,f),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(Kt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(c,f);break;case"XZY":if(this._z=Math.asin(-Kt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Sa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Ku=0,vl=new L,Qi=new un,Jn=new it,Ar=new L,Ls=new L,Ju=new L,$u=new un,Ml=new L(1,0,0),Sl=new L(0,1,0),bl=new L(0,0,1),El={type:"added"},Zu={type:"removed"},es={type:"childadded",child:null},Ho={type:"childremoved",child:null};class Lt extends Li{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();let t=new L,n=new wn,s=new un,o=new L(1,1,1);function a(){s.setFromEuler(n,!1)}function l(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new it},normalMatrix:{value:new lt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Qi.setFromAxisAngle(t,n),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,n){return Qi.setFromAxisAngle(t,n),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,n){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)Ar.copy(t);else Ar.set(t,n,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Jn.lookAt(Ls,Ar,this.up);else Jn.lookAt(Ar,Ls,this.up);if(this.quaternion.setFromRotationMatrix(Jn),o)Jn.extractRotation(o.matrixWorld),Qi.setFromRotationMatrix(Jn),this.quaternion.premultiply(Qi.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),es.child=t,this.dispatchEvent(es),es.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(Zu),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,n);if(l!==void 0)return l}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,$u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];a(t.shapes,p)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(n){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),p=l(t.shapes),m=l(t.skeletons),f=l(t.animations),_=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(p.length>0)s.shapes=p;if(m.length>0)s.skeletons=m;if(f.length>0)s.animations=f;if(_.length>0)s.nodes=_}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new L,$n=new L,zo=new L,Zn=new L,ts=new L,ns=new L,Tl=new L,Go=new L,ko=new L,Wo=new L,Vo=new Et,Xo=new Et,qo=new Et;class Tn{constructor(t=new L,n=new L,s=new L){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),Nn.subVectors(t,n),o.cross(Nn);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,n,s,o,a){Nn.subVectors(o,n),$n.subVectors(s,n),zo.subVectors(t,n);let l=Nn.dot(Nn),c=Nn.dot($n),h=Nn.dot(zo),u=$n.dot($n),d=$n.dot(zo),p=l*u-c*c;if(p===0)return a.set(0,0,0),null;let m=1/p,f=(u*h-c*d)*m,_=(l*d-c*h)*m;return a.set(1-f-_,_,f)}static containsPoint(t,n,s,o){if(this.getBarycoord(t,n,s,o,Zn)===null)return!1;return Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,n,s,o,a,l,c,h){if(this.getBarycoord(t,n,s,o,Zn)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Zn.x),h.addScaledVector(l,Zn.y),h.addScaledVector(c,Zn.z),h}static getInterpolatedAttribute(t,n,s,o,a,l){return Vo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Vo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),qo.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Vo,a.x),l.addScaledVector(Xo,a.y),l.addScaledVector(qo,a.z),l}static isFrontFacing(t,n,s,o){return Nn.subVectors(s,n),$n.subVectors(t,n),Nn.cross($n).dot(o)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Nn.cross($n).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Tn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,a){return Tn.getInterpolation(t,this.a,this.b,this.c,n,s,o,a)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,o=this.b,a=this.c,l,c;ts.subVectors(o,s),ns.subVectors(a,s),Go.subVectors(t,s);let h=ts.dot(Go),u=ns.dot(Go);if(h<=0&&u<=0)return n.copy(s);ko.subVectors(t,o);let d=ts.dot(ko),p=ns.dot(ko);if(d>=0&&p<=d)return n.copy(o);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),n.copy(s).addScaledVector(ts,l);Wo.subVectors(t,a);let f=ts.dot(Wo),_=ns.dot(Wo);if(_>=0&&f<=_)return n.copy(a);let y=f*u-h*_;if(y<=0&&u>=0&&_<=0)return c=u/(u-_),n.copy(s).addScaledVector(ns,c);let M=d*_-f*p;if(M<=0&&p-d>=0&&f-_>=0)return Tl.subVectors(a,o),c=(p-d)/(p-d+(f-_)),n.copy(o).addScaledVector(Tl,c);let g=1/(M+y+m);return l=y*g,c=m*g,n.copy(s).addScaledVector(ts,l).addScaledVector(ns,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Yo(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class We{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,gt.toWorkingColorSpace(this,n),this}setRGB(t,n,s,o=gt.workingColorSpace){return this.r=t,this.g=n,this.b=s,gt.toWorkingColorSpace(this,o),this}setHSL(t,n,s,o=gt.workingColorSpace){if(t=ya(t,1),n=Kt(n,0,1),s=Kt(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,l=2*s-a;this.r=Yo(l,a,t+0.3333333333333333),this.g=Yo(l,a,t),this.b=Yo(l,a,t-0.3333333333333333)}return gt.toWorkingColorSpace(this,o),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(l===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=zc[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return gt.fromWorkingColorSpace(rn.copy(this),t),Math.round(Kt(rn.r*255,0,255))*65536+Math.round(Kt(rn.g*255,0,255))*256+Math.round(Kt(rn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=gt.workingColorSpace){gt.fromWorkingColorSpace(rn.copy(this),n);let{r:s,g:o,b:a}=rn,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let p=l-c;switch(u=d<=0.5?p/(l+c):p/(2-l-c),l){case s:h=(o-a)/p+(o<a?6:0);break;case o:h=(a-s)/p+2;break;case a:h=(s-o)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=gt.workingColorSpace){return gt.fromWorkingColorSpace(rn.copy(this),n),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t="srgb"){gt.fromWorkingColorSpace(rn.copy(this),t);let{r:n,g:s,b:o}=rn;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+n,ai.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(ai),t.getHSL(wr);let s=Vs(ai.h,wr.h,n),o=Vs(ai.s,wr.s,n),a=Vs(ai.l,wr.l,n);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*o,this.g=a[1]*n+a[4]*s+a[7]*o,this.b=a[2]*n+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var rn=new We;We.NAMES=zc;var ju=0;class vn extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=An(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(n){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let o=n.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends vn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Vt=new L,Rr=new le;class Ut{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Rr.fromBufferAttribute(this,n),Rr.applyMatrix3(t),this.setXY(n,Rr.x,Rr.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=On(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=Pt(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=On(n,this.array);return n}setX(t,n){if(this.normalized)n=Pt(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=On(n,this.array);return n}setY(t,n){if(this.normalized)n=Pt(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=On(n,this.array);return n}setZ(t,n){if(this.normalized)n=Pt(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=On(n,this.array);return n}setW(t,n){if(this.normalized)n=Pt(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){if(t*=this.itemSize,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t*=this.itemSize,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array),a=Pt(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class ba extends Ut{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class Ea extends Ut{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class bt extends Ut{constructor(t,n,s){super(new Float32Array(t),n,s)}}var Qu=0,En=new it,Ko=new Lt,is=new L,yn=new fn,Fs=new fn,tn=new L;class Dt extends Li{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Dc(t))?Ea:ba)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new lt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,n,s){return En.makeTranslation(t,n,s),this.applyMatrix4(En),this}scale(t,n,s){return En.makeScale(t,n,s),this.applyMatrix4(En),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new bt(s,3))}else{for(let s=0,o=n.count;s<o;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new fn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];if(yn.setFromBufferAttribute(a),this.morphTargetsRelative)tn.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(tn);else this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Rn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let s=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),n)for(let a=0,l=n.length;a<l;a++){let c=n[a];if(Fs.setFromBufferAttribute(c),this.morphTargetsRelative)tn.addVectors(yn.min,Fs.min),yn.expandByPoint(tn),tn.addVectors(yn.max,Fs.max),yn.expandByPoint(tn);else yn.expandByPoint(Fs.min),yn.expandByPoint(Fs.max)}yn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)tn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(tn));if(n)for(let a=0,l=n.length;a<l;a++){let c=n[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(tn.fromBufferAttribute(c,u),h)is.fromBufferAttribute(t,u),tn.add(is);o=Math.max(o,s.distanceToSquared(tn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Ut(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let P=0;P<s.count;P++)c[P]=new L,h[P]=new L;let u=new L,d=new L,p=new L,m=new le,f=new le,_=new le,y=new L,M=new L;function g(P,W,T){u.fromBufferAttribute(s,P),d.fromBufferAttribute(s,W),p.fromBufferAttribute(s,T),m.fromBufferAttribute(a,P),f.fromBufferAttribute(a,W),_.fromBufferAttribute(a,T),d.sub(u),p.sub(u),f.sub(m),_.sub(m);let E=1/(f.x*_.y-_.x*f.y);if(!isFinite(E))return;y.copy(d).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(E),M.copy(p).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(E),c[P].add(y),c[W].add(y),c[T].add(y),h[P].add(M),h[W].add(M),h[T].add(M)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let P=0,W=x.length;P<W;++P){let T=x[P],{start:E,count:D}=T;for(let X=E,J=E+D;X<J;X+=3)g(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new L,v=new L,w=new L,O=new L;function C(P){w.fromBufferAttribute(o,P),O.copy(w);let W=c[P];A.copy(W),A.sub(w.multiplyScalar(w.dot(W))).normalize(),v.crossVectors(O,W);let E=v.dot(h[P])<0?-1:1;l.setXYZW(P,A.x,A.y,A.z,E)}for(let P=0,W=x.length;P<W;++P){let T=x[P],{start:E,count:D}=T;for(let X=E,J=E+D;X<J;X+=3)C(t.getX(X+0)),C(t.getX(X+1)),C(t.getX(X+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ut(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let m=0,f=s.count;m<f;m++)s.setXYZ(m,0,0,0);let o=new L,a=new L,l=new L,c=new L,h=new L,u=new L,d=new L,p=new L;if(t)for(let m=0,f=t.count;m<f;m+=3){let _=t.getX(m+0),y=t.getX(m+1),M=t.getX(m+2);o.fromBufferAttribute(n,_),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),c.fromBufferAttribute(s,_),h.fromBufferAttribute(s,y),u.fromBufferAttribute(s,M),c.add(d),h.add(d),u.add(d),s.setXYZ(_,c.x,c.y,c.z),s.setXYZ(y,h.x,h.y,h.z),s.setXYZ(M,u.x,u.y,u.z)}else for(let m=0,f=n.count;m<f;m+=3)o.fromBufferAttribute(n,m+0),a.fromBufferAttribute(n,m+1),l.fromBufferAttribute(n,m+2),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:p}=c,m=new u.constructor(h.length*d),f=0,_=0;for(let y=0,M=h.length;y<M;y++){if(c.isInterleavedBufferAttribute)f=h[y]*c.data.stride+c.offset;else f=h[y]*d;for(let g=0;g<d;g++)m[_++]=u[f++]}return new Ut(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Dt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);n.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++){let m=u[d],f=t(m,s);h.push(f)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let f=u[p];d.push(f.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(n))}let a=t.morphAttributes;for(let u in a){let d=[],p=a[u];for(let m=0,f=p.length;m<f;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let p=l[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Al=new it,bi=new tr,Cr=new Rn,wl=new L,Pr=new L,Ir=new L,Lr=new L,Jo=new L,Fr=new L,Rl=new L,Nr=new L;class _e extends Lt{constructor(t=new Dt,n=new on){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,n){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){Fr.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],p=a[h];if(d===0)continue;if(Jo.fromBufferAttribute(p,t),l)Fr.addScaledVector(Jo,d);else Fr.addScaledVector(Jo.sub(n),d)}n.add(Fr)}return n}raycast(t,n){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Cr.copy(s.boundingSphere),Cr.applyMatrix4(a),bi.copy(t.ray).recast(t.near),Cr.containsPoint(bi.origin)===!1){if(bi.intersectSphere(Cr,wl)===null)return;if(bi.origin.distanceToSquared(wl)>(t.far-t.near)**2)return}if(Al.copy(a).invert(),bi.copy(t.ray).applyMatrix4(Al),s.boundingBox!==null){if(bi.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,bi)}_computeIntersections(t,n,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,{groups:m,drawRange:f}=a;if(c!==null)if(Array.isArray(l))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=l[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(c.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let O=c.getX(v),C=c.getX(v+1),P=c.getX(v+2);if(o=Or(this,g,t,s,u,d,p,O,C,P),o)o.faceIndex=Math.floor(v/3),o.face.materialIndex=M.materialIndex,n.push(o)}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=c.getX(M),A=c.getX(M+1),v=c.getX(M+2);if(o=Or(this,l,t,s,u,d,p,x,A,v),o)o.faceIndex=Math.floor(M/3),n.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=l[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(h.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let O=v,C=v+1,P=v+2;if(o=Or(this,g,t,s,u,d,p,O,C,P),o)o.faceIndex=Math.floor(v/3),o.face.materialIndex=M.materialIndex,n.push(o)}}else{let _=Math.max(0,f.start),y=Math.min(h.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=M,A=M+1,v=M+2;if(o=Or(this,l,t,s,u,d,p,x,A,v),o)o.faceIndex=Math.floor(M/3),n.push(o)}}}}function ed(t,n,s,o,a,l,c,h){let u;if(n.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,n.side===0,h);if(u===null)return null;Nr.copy(h),Nr.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(Nr);if(d<s.near||d>s.far)return null;return{distance:d,point:Nr.clone(),object:t}}function Or(t,n,s,o,a,l,c,h,u,d){t.getVertexPosition(h,Pr),t.getVertexPosition(u,Ir),t.getVertexPosition(d,Lr);let p=ed(t,n,s,o,Pr,Ir,Lr,Rl);if(p){let m=new L;if(Tn.getBarycoord(Rl,Pr,Ir,Lr,m),a)p.uv=Tn.getInterpolatedAttribute(a,h,u,d,m,new le);if(l)p.uv1=Tn.getInterpolatedAttribute(l,h,u,d,m,new le);if(c){if(p.normal=Tn.getInterpolatedAttribute(c,h,u,d,m,new L),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let f={a:h,b:u,c:d,normal:new L,materialIndex:0};Tn.getNormal(Pr,Ir,Lr,f.normal),p.face=f,p.barycoord=m}return p}class _t extends Dt{constructor(t=1,n=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],p=[],m=0,f=0;_("z","y","x",-1,-1,s,n,t,l,a,0),_("z","y","x",1,-1,s,n,-t,l,a,1),_("x","z","y",1,1,t,s,n,o,l,2),_("x","z","y",1,-1,t,s,-n,o,l,3),_("x","y","z",1,-1,t,n,s,o,a,4),_("x","y","z",-1,-1,t,n,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2));function _(y,M,g,x,A,v,w,O,C,P,W){let T=v/C,E=w/P,D=v/2,X=w/2,J=O/2,K=C+1,ne=P+1,Q=0,ce=0,Z=new L;for(let be=0;be<ne;be++){let Se=be*E-X;for(let qe=0;qe<K;qe++){let tt=qe*T-D;Z[y]=tt*x,Z[M]=Se*A,Z[g]=J,u.push(Z.x,Z.y,Z.z),Z[y]=0,Z[M]=0,Z[g]=O>0?1:-1,d.push(Z.x,Z.y,Z.z),p.push(qe/C),p.push(1-be/P),Q+=1}}for(let be=0;be<P;be++)for(let Se=0;Se<C;Se++){let qe=m+Se+K*be,tt=m+Se+K*(be+1),U=m+(Se+1)+K*(be+1),V=m+(Se+1)+K*be;h.push(qe,tt,V),h.push(tt,U,V),ce+=6}c.addGroup(f,ce,W),f+=ce,m+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(t){let n={};for(let s in t){n[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][o]=null;else n[s][o]=a.clone();else if(Array.isArray(a))n[s][o]=a.slice();else n[s][o]=a}}return n}function hn(t){let n={};for(let s=0;s<t.length;s++){let o=gs(t[s]);for(let a in o)n[a]=o[a]}return n}function td(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function Gc(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return gt.workingColorSpace}var nd={clone:gs,merge:hn},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends vn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)n.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)n.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)n.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)n.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)n.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)n.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)n.uniforms[o]={type:"m4",value:l.toArray()};else n.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class Ta extends Lt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var li=new L,Cl=new le,Pl=new le;class Jt extends Ta{constructor(t=50,n=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ws*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Ws*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){li.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,n){return this.getViewBounds(t,Cl,Pl),n.subVectors(Pl,Cl)}setViewOffset(t,n,s,o,a,l){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ws*0.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,n-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var ss=-90,rs=1;class kc extends Lt{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Jt(ss,rs,t,n);o.layers=this.layers,this.add(o);let a=new Jt(ss,rs,t,n);a.layers=this.layers,this.add(a);let l=new Jt(ss,rs,t,n);l.layers=this.layers,this.add(l);let c=new Jt(ss,rs,t,n);c.layers=this.layers,this.add(c);let h=new Jt(ss,rs,t,n);h.layers=this.layers,this.add(h);let u=new Jt(ss,rs,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,o,a,l,c,h]=n;for(let u of n)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(n,a),t.setRenderTarget(s,1,o),t.render(n,l),t.setRenderTarget(s,2,o),t.render(n,c),t.setRenderTarget(s,3,o),t.render(n,h),t.setRenderTarget(s,4,o),t.render(n,u),s.texture.generateMipmaps=y,t.setRenderTarget(s,5,o),t.render(n,d),t.setRenderTarget(p,m,f),t.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Aa extends Xt{constructor(t,n,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wc extends ui{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Aa(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _t(5,5,5),a=new Dn({name:"CubemapFromEquirect",uniforms:gs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let l=new _e(o,a),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new kc(1,10,this).update(t,l),n.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,n,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(n,s,o);t.setRenderTarget(a)}}var $o=new L,rd=new L,od=new lt;class ci{constructor(t=new L(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let o=$o.subVectors(s,n).cross(rd.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta($o),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||od.getNormalMatrix(t),o=this.coplanarPoint($o).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ei=new Rn,Dr=new L;class ao{constructor(t=new ci,n=new ci,s=new ci,o=new ci,a=new ci,l=new ci){this.planes=[t,n,s,o,a,l]}set(t,n,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],p=o[6],m=o[7],f=o[8],_=o[9],y=o[10],M=o[11],g=o[12],x=o[13],A=o[14],v=o[15];if(s[0].setComponents(h-a,m-u,M-f,v-g).normalize(),s[1].setComponents(h+a,m+u,M+f,v+g).normalize(),s[2].setComponents(h+l,m+d,M+_,v+x).normalize(),s[3].setComponents(h-l,m-d,M-_,v-x).normalize(),s[4].setComponents(h-c,m-p,M-y,v-A).normalize(),n===2000)s[5].setComponents(h+c,m+p,M+y,v+A).normalize();else if(n===2001)s[5].setComponents(c,p,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Ei.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=0.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let n=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let o=n[s];if(Dr.x=o.normal.x>0?t.max.x:t.min.x,Dr.y=o.normal.y>0?t.max.y:t.min.y,Dr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vc(){let t=null,n=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function ad(t){let n=new WeakMap;function s(h,u){let{array:d,usage:p}=h,m=d.byteLength,f=t.createBuffer();t.bindBuffer(u,f),t.bufferData(u,d,p),h.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)_=t.HALF_FLOAT;else _=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:p,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,p);else{m.sort((_,y)=>_.start-y.start);let f=0;for(let _=1;_<m.length;_++){let y=m[f],M=m[_];if(M.start<=y.start+y.count+1)y.count=Math.max(y.count,M.start+M.count-y.start);else++f,m[f]=M}m.length=f+1;for(let _=0,y=m.length;_<y;_++){let M=m[_];t.bufferSubData(d,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=n.get(h);if(d===void 0)n.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class pi extends Dt{constructor(t=1,n=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};let a=t/2,l=n/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,p=t/c,m=n/h,f=[],_=[],y=[],M=[];for(let g=0;g<d;g++){let x=g*m-l;for(let A=0;A<u;A++){let v=A*p-a;_.push(v,-x,0),y.push(0,0,1),M.push(A/c),M.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<c;x++){let A=x+u*g,v=x+u*(g+1),w=x+1+u*(g+1),O=x+1+u*g;f.push(A,v,O),f.push(v,w,O)}this.setIndex(f),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.widthSegments,t.heightSegments)}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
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
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,af=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`;var cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,mp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Op=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:ld,alphahash_pars_fragment:cd,alphamap_fragment:hd,alphamap_pars_fragment:ud,alphatest_fragment:dd,alphatest_pars_fragment:fd,aomap_fragment:pd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:_d,begin_vertex:xd,beginnormal_vertex:yd,bsdfs:vd,iridescence_fragment:Md,bumpmap_pars_fragment:Sd,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:wd,color_pars_fragment:Rd,color_pars_vertex:Cd,color_vertex:Pd,common:Id,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Od,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ud,colorspace_fragment:Bd,colorspace_pars_fragment:Hd,envmap_fragment:zd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:kd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:Vd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:$d,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:jd,lights_pars_begin:Qd,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:of,lights_physical_pars_fragment:af,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,logdepthbuf_fragment:uf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:_f,map_particle_pars_fragment:xf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:vf,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:bf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:wf,normal_pars_fragment:Rf,normal_pars_vertex:Cf,normal_vertex:Pf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Of,opaque_fragment:Df,packing:Uf,premultiplied_alpha_fragment:Bf,project_vertex:Hf,dithering_fragment:zf,dithering_pars_fragment:Gf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:Kf,skinning_pars_vertex:Jf,skinning_vertex:$f,skinnormal_vertex:Zf,specularmap_fragment:jf,specularmap_pars_fragment:Qf,tonemapping_fragment:ep,tonemapping_pars_fragment:tp,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:op,worldpos_vertex:ap,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:up,cube_vert:dp,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:_p,equirect_vert:xp,equirect_frag:yp,linedashed_vert:vp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:bp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:wp,meshnormal_vert:Rp,meshnormal_frag:Cp,meshphong_vert:Pp,meshphong_frag:Ip,meshphysical_vert:Lp,meshphysical_frag:Fp,meshtoon_vert:Np,meshtoon_frag:Op,points_vert:Dp,points_frag:Up,shadow_vert:Bp,shadow_frag:Hp,sprite_vert:zp,sprite_frag:Gp},we={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Hn={basic:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:hn([we.points,we.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:hn([we.common,we.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:hn([we.sprite,we.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:hn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:hn([we.lights,we.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Hn.physical={uniforms:hn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Ur={r:0,b:0,g:0},Ti=new wn,kp=new it;function Wp(t,n,s,o,a,l,c){let h=new We(0),u=l===!0?0:1,d,p,m=null,f=0,_=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture)v=(A.backgroundBlurriness>0?s:n).get(v);return v}function M(A){let v=!1,w=y(A);if(w===null)x(h,u);else if(w&&w.isColor)x(w,1),v=!0;let O=t.xr.getEnvironmentBlendMode();if(O==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(O==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||v)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(A,v){let w=y(v);if(w&&(w.isCubeTexture||w.mapping===306)){if(p===void 0)p=new _e(new _t(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:gs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Ti.copy(v.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)Ti.y*=-1,Ti.z*=-1;if(p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(Ti)),p.material.toneMapped=gt.getTransfer(w.colorSpace)!=="srgb",m!==w||f!==w.version||_!==t.toneMapping)p.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new _e(new pi(2,2),new Dn({name:"BackgroundMaterial",uniforms:gs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=gt.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||f!==w.version||_!==t.toneMapping)d.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function x(A,v){A.getRGB(Ur,Gc(t)),o.buffers.color.setClear(Ur.r,Ur.g,Ur.b,v,c)}return{getClearColor:function(){return h},setClearColor:function(A,v=1){h.set(A),u=v,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,x(h,u)},render:M,addToRenderList:g}}function Vp(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=f(null),l=a,c=!1;function h(E,D,X,J,K){let ne=!1,Q=m(J,X,D);if(l!==Q)l=Q,d(l.object);if(ne=_(E,J,X,K),ne)y(E,J,X,K);if(K!==null)n.update(K,t.ELEMENT_ARRAY_BUFFER);if(ne||c){if(c=!1,w(E,D,X,J),K!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(K).buffer)}}function u(){return t.createVertexArray()}function d(E){return t.bindVertexArray(E)}function p(E){return t.deleteVertexArray(E)}function m(E,D,X){let J=X.wireframe===!0,K=o[E.id];if(K===void 0)K={},o[E.id]=K;let ne=K[D.id];if(ne===void 0)ne={},K[D.id]=ne;let Q=ne[J];if(Q===void 0)Q=f(u()),ne[J]=Q;return Q}function f(E){let D=[],X=[],J=[];for(let K=0;K<s;K++)D[K]=0,X[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:J,object:E,attributes:{},index:null}}function _(E,D,X,J){let K=l.attributes,ne=D.attributes,Q=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let Se=K[Z],qe=ne[Z];if(qe===void 0){if(Z==="instanceMatrix"&&E.instanceMatrix)qe=E.instanceMatrix;if(Z==="instanceColor"&&E.instanceColor)qe=E.instanceColor}if(Se===void 0)return!0;if(Se.attribute!==qe)return!0;if(qe&&Se.data!==qe.data)return!0;Q++}if(l.attributesNum!==Q)return!0;if(l.index!==J)return!0;return!1}function y(E,D,X,J){let K={},ne=D.attributes,Q=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let Se=ne[Z];if(Se===void 0){if(Z==="instanceMatrix"&&E.instanceMatrix)Se=E.instanceMatrix;if(Z==="instanceColor"&&E.instanceColor)Se=E.instanceColor}let qe={};if(qe.attribute=Se,Se&&Se.data)qe.data=Se.data;K[Z]=qe,Q++}l.attributes=K,l.attributesNum=Q,l.index=J}function M(){let E=l.newAttributes;for(let D=0,X=E.length;D<X;D++)E[D]=0}function g(E){x(E,0)}function x(E,D){let X=l.newAttributes,J=l.enabledAttributes,K=l.attributeDivisors;if(X[E]=1,J[E]===0)t.enableVertexAttribArray(E),J[E]=1;if(K[E]!==D)t.vertexAttribDivisor(E,D),K[E]=D}function A(){let E=l.newAttributes,D=l.enabledAttributes;for(let X=0,J=D.length;X<J;X++)if(D[X]!==E[X])t.disableVertexAttribArray(X),D[X]=0}function v(E,D,X,J,K,ne,Q){if(Q===!0)t.vertexAttribIPointer(E,D,X,K,ne);else t.vertexAttribPointer(E,D,X,J,K,ne)}function w(E,D,X,J){M();let K=J.attributes,ne=X.getAttributes(),Q=D.defaultAttributeValues;for(let ce in ne){let Z=ne[ce];if(Z.location>=0){let be=K[ce];if(be===void 0){if(ce==="instanceMatrix"&&E.instanceMatrix)be=E.instanceMatrix;if(ce==="instanceColor"&&E.instanceColor)be=E.instanceColor}if(be!==void 0){let Se=be.normalized,qe=be.itemSize,tt=n.get(be);if(tt===void 0)continue;let{buffer:U,type:V,bytesPerElement:ye}=tt,ue=V===t.INT||V===t.UNSIGNED_INT||be.gpuType===1013;if(be.isInterleavedBufferAttribute){let fe=be.data,Be=fe.stride,Ye=be.offset;if(fe.isInstancedInterleavedBuffer){for(let De=0;De<Z.locationSize;De++)x(Z.location+De,fe.meshPerAttribute);if(E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0)J._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let De=0;De<Z.locationSize;De++)g(Z.location+De);t.bindBuffer(t.ARRAY_BUFFER,U);for(let De=0;De<Z.locationSize;De++)v(Z.location+De,qe/Z.locationSize,V,Se,Be*ye,(Ye+qe/Z.locationSize*De)*ye,ue)}else{if(be.isInstancedBufferAttribute){for(let fe=0;fe<Z.locationSize;fe++)x(Z.location+fe,be.meshPerAttribute);if(E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0)J._maxInstanceCount=be.meshPerAttribute*be.count}else for(let fe=0;fe<Z.locationSize;fe++)g(Z.location+fe);t.bindBuffer(t.ARRAY_BUFFER,U);for(let fe=0;fe<Z.locationSize;fe++)v(Z.location+fe,qe/Z.locationSize,V,Se,qe*ye,qe/Z.locationSize*fe*ye,ue)}}else if(Q!==void 0){let Se=Q[ce];if(Se!==void 0)switch(Se.length){case 2:t.vertexAttrib2fv(Z.location,Se);break;case 3:t.vertexAttrib3fv(Z.location,Se);break;case 4:t.vertexAttrib4fv(Z.location,Se);break;default:t.vertexAttrib1fv(Z.location,Se)}}}}A()}function O(){W();for(let E in o){let D=o[E];for(let X in D){let J=D[X];for(let K in J)p(J[K].object),delete J[K];delete D[X]}delete o[E]}}function C(E){if(o[E.id]===void 0)return;let D=o[E.id];for(let X in D){let J=D[X];for(let K in J)p(J[K].object),delete J[K];delete D[X]}delete o[E.id]}function P(E){for(let D in o){let X=o[D];if(X[E.id]===void 0)continue;let J=X[E.id];for(let K in J)p(J[K].object),delete J[K];delete X[E.id]}}function W(){if(T(),c=!0,l===a)return;l=a,d(l.object)}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:W,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function Xp(t,n,s){let o;function a(d){o=d}function l(d,p){t.drawArrays(o,d,p),s.update(p,o,1)}function c(d,p,m){if(m===0)return;t.drawArraysInstanced(o,d,p,m),s.update(p,o,m)}function h(d,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,p,0,m);let _=0;for(let y=0;y<m;y++)_+=p[y];s.update(_,o,1)}function u(d,p,m,f){if(m===0)return;let _=n.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<d.length;y++)c(d[y],p[y],f[y]);else{_.multiDrawArraysInstancedWEBGL(o,d,0,p,0,f,0,m);let y=0;for(let M=0;M<m;M++)y+=p[M]*f[M];s.update(y,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qp(t,n,s,o){let a;function l(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let P=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(P){if(P!==1023&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(P){let W=P===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(P!==1009&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!W)return!1;return!0}function u(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",p=u(d);if(p!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p;let m=s.logarithmicDepthBuffer===!0,f=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),O=y>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:O,maxSamples:C}}function Yp(t){let n=this,s=null,o=0,a=!1,l=!1,c=new ci,h=new lt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let _=m.length!==0||f||o!==0||a;return a=f,o=m.length,_},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,f){s=p(m,f,0)},this.setState=function(m,f,_){let{clippingPlanes:y,clipIntersection:M,clipShadows:g}=m,x=t.get(m);if(!a||y===null||y.length===0||l&&!g)if(l)p(null);else d();else{let A=l?0:o,v=A*4,w=x.clippingState||null;u.value=w,w=p(y,f,v,_);for(let O=0;O!==v;++O)w[O]=s[O];x.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;n.numPlanes=o,n.numIntersection=0}function p(m,f,_,y){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=u.value,y!==!0||g===null){let x=_+M*4,A=f.matrixWorldInverse;if(h.getNormalMatrix(A),g===null||g.length<x)g=new Float32Array(x);for(let v=0,w=_;v!==M;++v,w+=4)c.copy(m[v]).applyMatrix4(A,h),c.normal.toArray(g,w),g[w+3]=c.constant}u.value=g,u.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,g}}function Kp(t){let n=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Wc(u.height);return d.fromEquirectangularTexture(t,c),n.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function l(){n=new WeakMap}return{get:o,dispose:l}}class nr extends Ta{constructor(t=-1,n=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+n,h=o-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var ds=4,Il=[0.125,0.215,0.35,0.446,0.526,0.582],Ri=20,Zo=new nr,Ll=new We,jo=null,Qo=0,ea=0,ta=!1,wi=(1+Math.sqrt(5))/2,os=1/wi,Fl=[new L(-wi,os,0),new L(wi,os,0),new L(-os,0,wi),new L(os,0,wi),new L(0,wi,-os),new L(0,wi,os),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class $s{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,o=100){jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Qo,ea),this._renderer.xr.enabled=ta,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=Nl(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Nl(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(a)),this._blurMaterial=$p(a,t,n)}return o}_compileMaterial(t){let n=new _e(this._lodPlanes[0],t);this._renderer.compile(n,Zo)}_sceneToCubeUV(t,n,s,o){let c=new Jt(90,1,n,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:p,toneMapping:m}=d;d.getClearColor(Ll),d.toneMapping=0,d.autoClear=!1;let f=new on({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new _e(new _t,f),y=!1,M=t.background;if(M){if(M.isColor)f.color.copy(M),t.background=null,y=!0}else f.color.copy(Ll),y=!0;for(let g=0;g<6;g++){let x=g%3;if(x===0)c.up.set(0,h[g],0),c.lookAt(u[g],0,0);else if(x===1)c.up.set(0,0,h[g]),c.lookAt(0,u[g],0);else c.up.set(0,h[g],0),c.lookAt(0,0,u[g]);let A=this._cubeSize;if(Br(o,x*A,g>2?A:0,A,A),d.setRenderTarget(o),y)d.render(_,c);d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=M}_textureToCubeUV(t,n){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=Dl();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Ol();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new _e(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;Br(n,0,0,3*h,2*h),s.setRenderTarget(n),s.render(l,Zo)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Fl[(o-a-1)%Fl.length];this._blur(t,a-1,a,l,c)}n.autoClear=s}_blur(t,n,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,n,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,n,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new _e(this._lodPlanes[o],u),m=u.uniforms,f=this._sizeLods[s]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),y=a/_,M=isFinite(a)?1+Math.floor(d*y):Ri;if(M>Ri)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ri}`);let g=[],x=0;for(let C=0;C<Ri;++C){let P=C/y,W=Math.exp(-P*P/2);if(g.push(W),C===0)x+=W;else if(C<M)x+=2*W}for(let C=0;C<g.length;C++)g[C]=g[C]/x;if(m.envMap.value=t.texture,m.samples.value=M,m.weights.value=g,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:A}=this;m.dTheta.value=_,m.mipInt.value=A-s;let v=this._sizeLods[o],w=3*v*(o>A-ds?o-A+ds:0),O=4*(this._cubeSize-v);Br(n,w,O,3*v,2*v),h.setRenderTarget(n),h.render(p,Zo)}}function Jp(t){let n=[],s=[],o=[],a=t,l=t-ds+1+Il.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-ds)u=Il[c-t+ds-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),p=-d,m=1+d,f=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,y=6,M=3,g=2,x=1,A=new Float32Array(M*y*_),v=new Float32Array(g*y*_),w=new Float32Array(x*y*_);for(let C=0;C<_;C++){let P=C%3*2/3-1,W=C>2?0:-1,T=[P,W,0,P+0.6666666666666666,W,0,P+0.6666666666666666,W+1,0,P,W,0,P+0.6666666666666666,W+1,0,P,W+1,0];A.set(T,M*y*C),v.set(f,g*y*C);let E=[C,C,C,C,C,C];w.set(E,x*y*C)}let O=new Dt;if(O.setAttribute("position",new Ut(A,M)),O.setAttribute("uv",new Ut(v,g)),O.setAttribute("faceIndex",new Ut(w,x)),n.push(O),a>ds)a--}return{lodPlanes:n,sizeLods:s,sigmas:o}}function Nl(t,n,s){let o=new ui(t,n,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Br(t,n,s,o,a){t.viewport.set(n,s,o,a),t.scissor.set(n,s,o,a)}function $p(t,n,s){let o=new Float32Array(Ri),a=new L(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:wa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ol(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dl(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wa(){return`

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
	`}function Zp(t){let n=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let m=n.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(s===null)s=new $s(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let _=h.image;if(d&&_&&_.height>0||p&&_&&a(_)){if(s===null)s=new $s(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let p=0;p<d;p++)if(h[p]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=n.get(u);if(d!==void 0)n.delete(u),d.dispose()}function c(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function jp(t){let n={};function s(o){if(n[o]!==void 0)return n[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return n[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Gs("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function Qp(t,n,s,o){let a={},l=new WeakMap;function c(m){let f=m.target;if(f.index!==null)n.remove(f.index);for(let y in f.attributes)n.remove(f.attributes[y]);for(let y in f.morphAttributes){let M=f.morphAttributes[y];for(let g=0,x=M.length;g<x;g++)n.remove(M[g])}f.removeEventListener("dispose",c),delete a[f.id];let _=l.get(f);if(_)n.remove(_),l.delete(f);if(o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;s.memory.geometries--}function h(m,f){if(a[f.id]===!0)return f;return f.addEventListener("dispose",c),a[f.id]=!0,s.memory.geometries++,f}function u(m){let f=m.attributes;for(let y in f)n.update(f[y],t.ARRAY_BUFFER);let _=m.morphAttributes;for(let y in _){let M=_[y];for(let g=0,x=M.length;g<x;g++)n.update(M[g],t.ARRAY_BUFFER)}}function d(m){let f=[],_=m.index,y=m.attributes.position,M=0;if(_!==null){let A=_.array;M=_.version;for(let v=0,w=A.length;v<w;v+=3){let O=A[v+0],C=A[v+1],P=A[v+2];f.push(O,C,C,P,P,O)}}else if(y!==void 0){let A=y.array;M=y.version;for(let v=0,w=A.length/3-1;v<w;v+=3){let O=v+0,C=v+1,P=v+2;f.push(O,C,C,P,P,O)}}else return;let g=new((Dc(f))?Ea:ba)(f,1);g.version=M;let x=l.get(m);if(x)n.remove(x);l.set(m,g)}function p(m){let f=l.get(m);if(f){let _=m.index;if(_!==null){if(f.version<_.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function em(t,n,s){let o;function a(f){o=f}let l,c;function h(f){l=f.type,c=f.bytesPerElement}function u(f,_){t.drawElements(o,_,l,f*c),s.update(_,o,1)}function d(f,_,y){if(y===0)return;t.drawElementsInstanced(o,_,l,f*c,y),s.update(_,o,y)}function p(f,_,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,_,0,l,f,0,y);let g=0;for(let x=0;x<y;x++)g+=_[x];s.update(g,o,1)}function m(f,_,y,M){if(y===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f.length;x++)d(f[x]/c,_[x],M[x]);else{g.multiDrawElementsInstancedWEBGL(o,_,0,l,f,0,M,0,y);let x=0;for(let A=0;A<y;A++)x+=_[A]*M[A];s.update(x,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function tm(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:o}}function nm(t,n,s){let o=new WeakMap,a=new Et;function l(c,h,u){let d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,f=o.get(h);if(f===void 0||f.count!==m){let T=function(){P.dispose(),o.delete(h),h.removeEventListener("dispose",T)};if(f!==void 0)f.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],v=0;if(_===!0)v=1;if(y===!0)v=2;if(M===!0)v=3;let w=h.attributes.position.count*v,O=1;if(w>n.maxTextureSize)O=Math.ceil(w/n.maxTextureSize),w=n.maxTextureSize;let C=new Float32Array(w*O*4*m),P=new Ma(C,w,O,m);P.type=1015,P.needsUpdate=!0;let W=v*4;for(let E=0;E<m;E++){let D=g[E],X=x[E],J=A[E],K=w*O*4*E;for(let ne=0;ne<D.count;ne++){let Q=ne*W;if(_===!0)a.fromBufferAttribute(D,ne),C[K+Q+0]=a.x,C[K+Q+1]=a.y,C[K+Q+2]=a.z,C[K+Q+3]=0;if(y===!0)a.fromBufferAttribute(X,ne),C[K+Q+4]=a.x,C[K+Q+5]=a.y,C[K+Q+6]=a.z,C[K+Q+7]=0;if(M===!0)a.fromBufferAttribute(J,ne),C[K+Q+8]=a.x,C[K+Q+9]=a.y,C[K+Q+10]=a.z,C[K+Q+11]=J.itemSize===4?a.w:1}}f={count:m,texture:P,size:new le(w,O)},o.set(h,f),h.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let _=0;for(let M=0;M<d.length;M++)_+=d[M];let y=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",f.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:l}}function im(t,n,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,p=u.geometry,m=n.get(u,p);if(a.get(m)!==d)n.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let f=u.skeleton;if(a.get(f)!==d)f.update(),a.set(f,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class Ra extends Xt{constructor(t,n,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var Xc=new Xt,Ul=new Ra(1,1),qc=new Ma,Yc=new Hc,Kc=new Aa,Bl=[],Hl=[],zl=new Float32Array(16),Gl=new Float32Array(9),kl=new Float32Array(4);function ys(t,n,s){let o=t[0];if(o<=0||o>0)return t;let a=n*s,l=Bl[a];if(l===void 0)l=new Float32Array(a),Bl[a]=l;if(n!==0){o.toArray(l,0);for(let c=1,h=0;c!==n;++c)h+=s,t[c].toArray(l,h)}return l}function $t(t,n){if(t.length!==n.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==n[s])return!1;return!0}function Zt(t,n){for(let s=0,o=n.length;s<o;s++)t[s]=n[s]}function lo(t,n){let s=Hl[n];if(s===void 0)s=new Int32Array(n),Hl[n]=s;for(let o=0;o!==n;++o)s[o]=t.allocateTextureUnit();return s}function sm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function rm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if($t(s,n))return;t.uniform2fv(this.addr,n),Zt(s,n)}}function om(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if($t(s,n))return;t.uniform3fv(this.addr,n),Zt(s,n)}}function am(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if($t(s,n))return;t.uniform4fv(this.addr,n),Zt(s,n)}}function lm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if($t(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),Zt(s,n)}else{if($t(s,o))return;kl.set(o),t.uniformMatrix2fv(this.addr,!1,kl),Zt(s,o)}}function cm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if($t(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),Zt(s,n)}else{if($t(s,o))return;Gl.set(o),t.uniformMatrix3fv(this.addr,!1,Gl),Zt(s,o)}}function hm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if($t(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),Zt(s,n)}else{if($t(s,o))return;zl.set(o),t.uniformMatrix4fv(this.addr,!1,zl),Zt(s,o)}}function um(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function dm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if($t(s,n))return;t.uniform2iv(this.addr,n),Zt(s,n)}}function fm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if($t(s,n))return;t.uniform3iv(this.addr,n),Zt(s,n)}}function pm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if($t(s,n))return;t.uniform4iv(this.addr,n),Zt(s,n)}}function mm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function gm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if($t(s,n))return;t.uniform2uiv(this.addr,n),Zt(s,n)}}function _m(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if($t(s,n))return;t.uniform3uiv(this.addr,n),Zt(s,n)}}function xm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if($t(s,n))return;t.uniform4uiv(this.addr,n),Zt(s,n)}}function ym(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Ul.compareFunction=515,l=Ul;else l=Xc;s.setTexture2D(n||l,a)}function vm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(n||Yc,a)}function Mm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(n||Kc,a)}function Sm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(n||qc,a)}function bm(t){switch(t){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Em(t,n){t.uniform1fv(this.addr,n)}function Tm(t,n){let s=ys(n,this.size,2);t.uniform2fv(this.addr,s)}function Am(t,n){let s=ys(n,this.size,3);t.uniform3fv(this.addr,s)}function wm(t,n){let s=ys(n,this.size,4);t.uniform4fv(this.addr,s)}function Rm(t,n){let s=ys(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function Cm(t,n){let s=ys(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Pm(t,n){let s=ys(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Im(t,n){t.uniform1iv(this.addr,n)}function Lm(t,n){t.uniform2iv(this.addr,n)}function Fm(t,n){t.uniform3iv(this.addr,n)}function Nm(t,n){t.uniform4iv(this.addr,n)}function Om(t,n){t.uniform1uiv(this.addr,n)}function Dm(t,n){t.uniform2uiv(this.addr,n)}function Um(t,n){t.uniform3uiv(this.addr,n)}function Bm(t,n){t.uniform4uiv(this.addr,n)}function Hm(t,n,s){let o=this.cache,a=n.length,l=lo(s,a);if(!$t(o,l))t.uniform1iv(this.addr,l),Zt(o,l);for(let c=0;c!==a;++c)s.setTexture2D(n[c]||Xc,l[c])}function zm(t,n,s){let o=this.cache,a=n.length,l=lo(s,a);if(!$t(o,l))t.uniform1iv(this.addr,l),Zt(o,l);for(let c=0;c!==a;++c)s.setTexture3D(n[c]||Yc,l[c])}function Gm(t,n,s){let o=this.cache,a=n.length,l=lo(s,a);if(!$t(o,l))t.uniform1iv(this.addr,l),Zt(o,l);for(let c=0;c!==a;++c)s.setTextureCube(n[c]||Kc,l[c])}function km(t,n,s){let o=this.cache,a=n.length,l=lo(s,a);if(!$t(o,l))t.uniform1iv(this.addr,l),Zt(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(n[c]||qc,l[c])}function Wm(t){switch(t){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return wm;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Fm;case 35669:case 35673:return Nm;case 5125:return Om;case 36294:return Dm;case 36295:return Um;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return km}}class Jc{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=bm(n.type)}}class $c{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Wm(n.type)}}class Zc{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,n[c.id],s)}}}var na=/(\w+)(\])?(\[|\.)?/g;function Wl(t,n){t.seq.push(n),t.map[n.id]=n}function Vm(t,n,s){let o=t.name,a=o.length;na.lastIndex=0;while(!0){let l=na.exec(o),c=na.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){Wl(s,d===void 0?new Jc(h,t,n):new $c(h,t,n));break}else{let m=s.map[h];if(m===void 0)m=new Zc(h),Wl(s,m);s=m}}}class Xs{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);Vm(a,l,this)}}setValue(t,n,s,o){let a=this.map[n];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,n,s){let o=n[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,n,s,o){for(let a=0,l=n.length;a!==l;++a){let c=n[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,n){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in n)s.push(l)}return s}}function Vl(t,n,s){let o=t.createShader(n);return t.shaderSource(o,s),t.compileShader(o),o}var Xm=37297,qm=0;function Ym(t,n){let s=t.split(`
`),o=[],a=Math.max(n-6,0),l=Math.min(n+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===n?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var Xl=new lt;function Km(t){gt._getMatrix(Xl,gt.workingColorSpace,t);let n=`mat3( ${Xl.elements.map((s)=>s.toFixed(4))} )`;switch(gt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function ql(t,n,s){let o=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+Ym(t.getShaderSource(n),c)}else return a}function Jm(t,n){let s=Km(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function $m(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Hr=new L;function Zm(){gt.getLuminanceCoefficients(Hr);let t=Hr.x.toFixed(4),n=Hr.y.toFixed(4),s=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function jm(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Qm(t){let n=[];for(let s in t){let o=t[s];if(o===!1)continue;n.push("#define "+s+" "+o)}return n.join(`
`)}function e0(t,n){let s={},o=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(n,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(n,c),locationSize:h}}return s}function ks(t){return t!==""}function Yl(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Kl(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function da(t){return t.replace(t0,i0)}var n0=new Map;function i0(t,n){let s=ut[n];if(s===void 0){let o=n0.get(n);if(o!==void 0)s=ut[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw Error("Can not resolve #include <"+n+">")}return da(s)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(t){return t.replace(s0,r0)}function r0(t,n,s,o){let a="";for(let l=parseInt(n);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function $l(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function o0(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function a0(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function l0(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function c0(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function h0(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function u0(t,n,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=o0(s),d=a0(s),p=l0(s),m=c0(s),f=h0(s),_=jm(s),y=Qm(l),M=a.createProgram(),g,x,A=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(ks).join(`
`),g.length>0)g+=`
`;if(x=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(ks).join(`
`),x.length>0)x+=`
`}else g=[$l(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),x=[$l(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+p:"",s.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?ut.tonemapping_pars_fragment:"",s.toneMapping!==0?$m("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Jm("linearToOutputTexel",s.outputColorSpace),Zm(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(ks).join(`
`);if(c=da(c),c=Yl(c,s),c=Kl(c,s),h=da(h),h=Yl(h,s),h=Kl(h,s),c=Jl(c),h=Jl(h),s.isRawShaderMaterial!==!0)A=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let v=A+g+c,w=A+x+h,O=Vl(a,a.VERTEX_SHADER,v),C=Vl(a,a.FRAGMENT_SHADER,w);if(a.attachShader(M,O),a.attachShader(M,C),s.index0AttributeName!==void 0)a.bindAttribLocation(M,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(M,0,"position");a.linkProgram(M);function P(D){if(t.debug.checkShaderErrors){let X=a.getProgramInfoLog(M).trim(),J=a.getShaderInfoLog(O).trim(),K=a.getShaderInfoLog(C).trim(),ne=!0,Q=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(ne=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,M,O,C);else{let ce=ql(a,O,"vertex"),Z=ql(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ce+`
`+Z)}else if(X!=="")console.warn("THREE.WebGLProgram: Program Info Log:",X);else if(J===""||K==="")Q=!1;if(Q)D.diagnostics={runnable:ne,programLog:X,vertexShader:{log:J,prefix:g},fragmentShader:{log:K,prefix:x}}}a.deleteShader(O),a.deleteShader(C),W=new Xs(a,M),T=e0(a,M)}let W;this.getUniforms=function(){if(W===void 0)P(this);return W};let T;this.getAttributes=function(){if(T===void 0)P(this);return T};let E=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=a.getProgramParameter(M,Xm);return E},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=qm++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=C,this}var d0=0;class jc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,o=this._getShaderStage(n),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new Qc(t),n.set(t,s);return s}}class Qc{constructor(t){this.id=d0++,this.code=t,this.usedTimes=0}}function f0(t,n,s,o,a,l,c){let h=new Sa,u=new jc,d=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:f,precision:_}=a,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){if(d.add(T),T===0)return"uv";return`uv${T}`}function g(T,E,D,X,J){let K=X.fog,ne=J.geometry,Q=T.isMeshStandardMaterial?X.environment:null,ce=(T.isMeshStandardMaterial?s:n).get(T.envMap||Q),Z=!!ce&&ce.mapping===306?ce.image.height:null,be=y[T.type];if(T.precision!==null){if(_=a.getMaxPrecision(T.precision),_!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead.")}let Se=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,qe=Se!==void 0?Se.length:0,tt=0;if(ne.morphAttributes.position!==void 0)tt=1;if(ne.morphAttributes.normal!==void 0)tt=2;if(ne.morphAttributes.color!==void 0)tt=3;let U,V,ye,ue;if(be){let Mt=Hn[be];U=Mt.vertexShader,V=Mt.fragmentShader}else U=T.vertexShader,V=T.fragmentShader,u.update(T),ye=u.getVertexShaderID(T),ue=u.getFragmentShaderID(T);let fe=t.getRenderTarget(),Be=t.state.buffers.depth.getReversed(),Ye=J.isInstancedMesh===!0,De=J.isBatchedMesh===!0,j=!!T.map,ge=!!T.matcap,F=!!ce,Le=!!T.aoMap,de=!!T.lightMap,Ue=!!T.bumpMap,he=!!T.normalMap,Je=!!T.displacementMap,ve=!!T.emissiveMap,Ce=!!T.metalnessMap,I=!!T.roughnessMap,S=T.anisotropy>0,k=T.clearcoat>0,re=T.dispersion>0,oe=T.iridescence>0,ee=T.sheen>0,Ke=T.transmission>0,Me=S&&!!T.anisotropyMap,Pe=k&&!!T.clearcoatMap,Xe=k&&!!T.clearcoatNormalMap,xe=k&&!!T.clearcoatRoughnessMap,Fe=oe&&!!T.iridescenceMap,at=oe&&!!T.iridescenceThicknessMap,et=ee&&!!T.sheenColorMap,Oe=ee&&!!T.sheenRoughnessMap,st=!!T.specularMap,ct=!!T.specularColorMap,Ft=!!T.specularIntensityMap,z=Ke&&!!T.transmissionMap,pe=Ke&&!!T.thicknessMap,ie=!!T.gradientMap,te=!!T.alphaMap,Re=T.alphaTest>0,Ae=!!T.alphaHash,ot=!!T.extensions,Bt=0;if(T.toneMapped){if(fe===null||fe.isXRRenderTarget===!0)Bt=t.toneMapping}let Wt={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:U,fragmentShader:V,defines:T.defines,customVertexShaderID:ye,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:De,batchingColor:De&&J._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&J.instanceColor!==null,instancingMorph:Ye&&J.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!T.alphaToCoverage,map:j,matcap:ge,envMap:F,envMapMode:F&&ce.mapping,envMapCubeUVHeight:Z,aoMap:Le,lightMap:de,bumpMap:Ue,normalMap:he,displacementMap:f&&Je,emissiveMap:ve,normalMapObjectSpace:he&&T.normalMapType===1,normalMapTangentSpace:he&&T.normalMapType===0,metalnessMap:Ce,roughnessMap:I,anisotropy:S,anisotropyMap:Me,clearcoat:k,clearcoatMap:Pe,clearcoatNormalMap:Xe,clearcoatRoughnessMap:xe,dispersion:re,iridescence:oe,iridescenceMap:Fe,iridescenceThicknessMap:at,sheen:ee,sheenColorMap:et,sheenRoughnessMap:Oe,specularMap:st,specularColorMap:ct,specularIntensityMap:Ft,transmission:Ke,transmissionMap:z,thicknessMap:pe,gradientMap:ie,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:te,alphaTest:Re,alphaHash:Ae,combine:T.combine,mapUv:j&&M(T.map.channel),aoMapUv:Le&&M(T.aoMap.channel),lightMapUv:de&&M(T.lightMap.channel),bumpMapUv:Ue&&M(T.bumpMap.channel),normalMapUv:he&&M(T.normalMap.channel),displacementMapUv:Je&&M(T.displacementMap.channel),emissiveMapUv:ve&&M(T.emissiveMap.channel),metalnessMapUv:Ce&&M(T.metalnessMap.channel),roughnessMapUv:I&&M(T.roughnessMap.channel),anisotropyMapUv:Me&&M(T.anisotropyMap.channel),clearcoatMapUv:Pe&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:at&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:et&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&M(T.sheenRoughnessMap.channel),specularMapUv:st&&M(T.specularMap.channel),specularColorMapUv:ct&&M(T.specularColorMap.channel),specularIntensityMapUv:Ft&&M(T.specularIntensityMap.channel),transmissionMapUv:z&&M(T.transmissionMap.channel),thicknessMapUv:pe&&M(T.thicknessMap.channel),alphaMapUv:te&&M(T.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(he||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ne.attributes.uv&&(j||te),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Be,skinning:J.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:qe,morphTextureStride:tt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:Bt,decodeVideoTexture:j&&T.map.isVideoTexture===!0&&gt.getTransfer(T.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&gt.getTransfer(T.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ot&&T.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&T.extensions.multiDraw===!0||De)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Wt.vertexUv1s=d.has(1),Wt.vertexUv2s=d.has(2),Wt.vertexUv3s=d.has(3),d.clear(),Wt}function x(T){let E=[];if(T.shaderID)E.push(T.shaderID);else E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let D in T.defines)E.push(D),E.push(T.defines[D]);if(T.isRawShaderMaterial===!1)A(E,T),v(E,T),E.push(t.outputColorSpace);return E.push(T.customProgramCacheKey),E.join()}function A(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){if(h.disableAll(),E.supportsVertexTextures)h.enable(0);if(E.instancing)h.enable(1);if(E.instancingColor)h.enable(2);if(E.instancingMorph)h.enable(3);if(E.matcap)h.enable(4);if(E.envMap)h.enable(5);if(E.normalMapObjectSpace)h.enable(6);if(E.normalMapTangentSpace)h.enable(7);if(E.clearcoat)h.enable(8);if(E.iridescence)h.enable(9);if(E.alphaTest)h.enable(10);if(E.vertexColors)h.enable(11);if(E.vertexAlphas)h.enable(12);if(E.vertexUv1s)h.enable(13);if(E.vertexUv2s)h.enable(14);if(E.vertexUv3s)h.enable(15);if(E.vertexTangents)h.enable(16);if(E.anisotropy)h.enable(17);if(E.alphaHash)h.enable(18);if(E.batching)h.enable(19);if(E.dispersion)h.enable(20);if(E.batchingColor)h.enable(21);if(T.push(h.mask),h.disableAll(),E.fog)h.enable(0);if(E.useFog)h.enable(1);if(E.flatShading)h.enable(2);if(E.logarithmicDepthBuffer)h.enable(3);if(E.reverseDepthBuffer)h.enable(4);if(E.skinning)h.enable(5);if(E.morphTargets)h.enable(6);if(E.morphNormals)h.enable(7);if(E.morphColors)h.enable(8);if(E.premultipliedAlpha)h.enable(9);if(E.shadowMapEnabled)h.enable(10);if(E.doubleSided)h.enable(11);if(E.flipSided)h.enable(12);if(E.useDepthPacking)h.enable(13);if(E.dithering)h.enable(14);if(E.transmission)h.enable(15);if(E.sheen)h.enable(16);if(E.opaque)h.enable(17);if(E.pointsUvs)h.enable(18);if(E.decodeVideoTexture)h.enable(19);if(E.decodeVideoTextureEmissive)h.enable(20);if(E.alphaToCoverage)h.enable(21);T.push(h.mask)}function w(T){let E=y[T.type],D;if(E){let X=Hn[E];D=nd.clone(X.uniforms)}else D=T.uniforms;return D}function O(T,E){let D;for(let X=0,J=p.length;X<J;X++){let K=p[X];if(K.cacheKey===E){D=K,++D.usedTimes;break}}if(D===void 0)D=new u0(t,E,T,l),p.push(D);return D}function C(T){if(--T.usedTimes===0){let E=p.indexOf(T);p[E]=p[p.length-1],p.pop(),T.destroy()}}function P(T){u.remove(T)}function W(){u.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:w,acquireProgram:O,releaseProgram:C,releaseShaderCache:P,programs:p,dispose:W}}function p0(){let t=new WeakMap;function n(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:n,get:s,remove:o,update:a,dispose:l}}function m0(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function Zl(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function jl(){let t=[],n=0,s=[],o=[],a=[];function l(){n=0,s.length=0,o.length=0,a.length=0}function c(m,f,_,y,M,g){let x=t[n];if(x===void 0)x={id:m.id,object:m,geometry:f,material:_,groupOrder:y,renderOrder:m.renderOrder,z:M,group:g},t[n]=x;else x.id=m.id,x.object=m,x.geometry=f,x.material=_,x.groupOrder=y,x.renderOrder=m.renderOrder,x.z=M,x.group=g;return n++,x}function h(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)o.push(x);else if(_.transparent===!0)a.push(x);else s.push(x)}function u(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)o.unshift(x);else if(_.transparent===!0)a.unshift(x);else s.unshift(x)}function d(m,f){if(s.length>1)s.sort(m||m0);if(o.length>1)o.sort(f||Zl);if(a.length>1)a.sort(f||Zl)}function p(){for(let m=n,f=t.length;m<f;m++){let _=t[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:p,sort:d}}function g0(){let t=new WeakMap;function n(o,a){let l=t.get(o),c;if(l===void 0)c=new jl,t.set(o,[c]);else if(a>=l.length)c=new jl,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:n,dispose:s}}function _0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new L,color:new We};break;case"SpotLight":s={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":s={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":s={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return t[n.id]=s,s}}}function x0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var y0=0;function v0(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function M0(t){let n=new _0,s=x0(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new L);let a=new L,l=new it,c=new it;function h(d){let p=0,m=0,f=0;for(let T=0;T<9;T++)o.probe[T].set(0,0,0);let _=0,y=0,M=0,g=0,x=0,A=0,v=0,w=0,O=0,C=0,P=0;d.sort(v0);for(let T=0,E=d.length;T<E;T++){let D=d[T],{color:X,intensity:J,distance:K}=D,ne=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=X.r*J,m+=X.g*J,f+=X.b*J;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)o.probe[Q].addScaledVector(D.sh.coefficients[Q],J);P++}else if(D.isDirectionalLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ce=D.shadow,Z=s.get(D);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,o.directionalShadow[_]=Z,o.directionalShadowMap[_]=ne,o.directionalShadowMatrix[_]=D.shadow.matrix,A++}o.directional[_]=Q,_++}else if(D.isSpotLight){let Q=n.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(X).multiplyScalar(J),Q.distance=K,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,o.spot[M]=Q;let ce=D.shadow;if(D.map){if(o.spotLightMap[O]=D.map,O++,ce.updateMatrices(D),D.castShadow)C++}if(o.spotLightMatrix[M]=ce.matrix,D.castShadow){let Z=s.get(D);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,o.spotShadow[M]=Z,o.spotShadowMap[M]=ne,w++}M++}else if(D.isRectAreaLight){let Q=n.get(D);Q.color.copy(X).multiplyScalar(J),Q.halfWidth.set(D.width*0.5,0,0),Q.halfHeight.set(0,D.height*0.5,0),o.rectArea[g]=Q,g++}else if(D.isPointLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let ce=D.shadow,Z=s.get(D);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,Z.shadowCameraNear=ce.camera.near,Z.shadowCameraFar=ce.camera.far,o.pointShadow[y]=Z,o.pointShadowMap[y]=ne,o.pointShadowMatrix[y]=D.shadow.matrix,v++}o.point[y]=Q,y++}else if(D.isHemisphereLight){let Q=n.get(D);Q.skyColor.copy(D.color).multiplyScalar(J),Q.groundColor.copy(D.groundColor).multiplyScalar(J),o.hemi[x]=Q,x++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=we.LTC_FLOAT_1,o.rectAreaLTC2=we.LTC_FLOAT_2;else o.rectAreaLTC1=we.LTC_HALF_1,o.rectAreaLTC2=we.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=m,o.ambient[2]=f;let W=o.hash;if(W.directionalLength!==_||W.pointLength!==y||W.spotLength!==M||W.rectAreaLength!==g||W.hemiLength!==x||W.numDirectionalShadows!==A||W.numPointShadows!==v||W.numSpotShadows!==w||W.numSpotMaps!==O||W.numLightProbes!==P)o.directional.length=_,o.spot.length=M,o.rectArea.length=g,o.point.length=y,o.hemi.length=x,o.directionalShadow.length=A,o.directionalShadowMap.length=A,o.pointShadow.length=v,o.pointShadowMap.length=v,o.spotShadow.length=w,o.spotShadowMap.length=w,o.directionalShadowMatrix.length=A,o.pointShadowMatrix.length=v,o.spotLightMatrix.length=w+O-C,o.spotLightMap.length=O,o.numSpotLightShadowsWithMaps=C,o.numLightProbes=P,W.directionalLength=_,W.pointLength=y,W.spotLength=M,W.rectAreaLength=g,W.hemiLength=x,W.numDirectionalShadows=A,W.numPointShadows=v,W.numSpotShadows=w,W.numSpotMaps=O,W.numLightProbes=P,o.version=y0++}function u(d,p){let m=0,f=0,_=0,y=0,M=0,g=p.matrixWorldInverse;for(let x=0,A=d.length;x<A;x++){let v=d[x];if(v.isDirectionalLight){let w=o.directional[m];w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),m++}else if(v.isSpotLight){let w=o.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),_++}else if(v.isRectAreaLight){let w=o.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),c.identity(),l.copy(v.matrixWorld),l.premultiply(g),c.extractRotation(l),w.halfWidth.set(v.width*0.5,0,0),w.halfHeight.set(0,v.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),y++}else if(v.isPointLight){let w=o.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=o.hemi[M];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),M++}}}return{setup:h,setupView:u,state:o}}function Ql(t){let n=new M0(t),s=[],o=[];function a(p){d.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function c(p){o.push(p)}function h(){n.setup(s)}function u(p){n.setupView(s,p)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function S0(t){let n=new WeakMap;function s(a,l=0){let c=n.get(a),h;if(c===void 0)h=new Ql(t),n.set(a,[h]);else if(l>=c.length)h=new Ql(t),c.push(h);else h=c[l];return h}function o(){n=new WeakMap}return{get:s,dispose:o}}class eh extends vn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class th extends vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`;function T0(t,n,s){let o=new ao,a=new le,l=new le,c=new Et,h=new eh({depthPacking:3201}),u=new th,d={},p=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:b0,fragmentShader:E0}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let y=new Dt;y.setAttribute("position",new Ut(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new _e(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(C,P,W){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(C.length===0)return;let T=t.getRenderTarget(),E=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),X=t.state;X.setBlending(0),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let J=x!==3&&this.type===3,K=x===3&&this.type!==3;for(let ne=0,Q=C.length;ne<Q;ne++){let ce=C[ne],Z=ce.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;a.copy(Z.mapSize);let be=Z.getFrameExtents();if(a.multiply(be),l.copy(Z.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/be.x),a.x=l.x*be.x,Z.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/be.y),a.y=l.y*be.y,Z.mapSize.y=l.y}if(Z.map===null||J===!0||K===!0){let qe=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(Z.map!==null)Z.map.dispose();Z.map=new ui(a.x,a.y,qe),Z.map.texture.name=ce.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let Se=Z.getViewportCount();for(let qe=0;qe<Se;qe++){let tt=Z.getViewport(qe);c.set(l.x*tt.x,l.y*tt.y,l.x*tt.z,l.y*tt.w),X.viewport(c),Z.updateMatrices(ce,qe),o=Z.getFrustum(),w(P,W,Z.camera,ce,this.type)}if(Z.isPointLightShadow!==!0&&this.type===3)A(Z,W);Z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,D)};function A(C,P){let W=n.update(M);if(f.defines.VSM_SAMPLES!==C.blurSamples)f.defines.VSM_SAMPLES=C.blurSamples,_.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new ui(a.x,a.y);f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,W,f,M,null),_.uniforms.shadow_pass.value=C.mapPass.texture,_.uniforms.resolution.value=C.mapSize,_.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,W,_,M,null)}function v(C,P,W,T){let E=null,D=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)E=D;else if(E=W.isPointLight===!0?u:h,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let X=E.uuid,J=P.uuid,K=d[X];if(K===void 0)K={},d[X]=K;let ne=K[J];if(ne===void 0)ne=E.clone(),K[J]=ne,P.addEventListener("dispose",O);E=ne}if(E.visible=P.visible,E.wireframe=P.wireframe,T===3)E.side=P.shadowSide!==null?P.shadowSide:P.side;else E.side=P.shadowSide!==null?P.shadowSide:m[P.side];if(E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,W.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let X=t.properties.get(E);X.light=W}return E}function w(C,P,W,T,E){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&E===3)&&(!C.frustumCulled||o.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let J=n.update(C),K=C.material;if(Array.isArray(K)){let ne=J.groups;for(let Q=0,ce=ne.length;Q<ce;Q++){let Z=ne[Q],be=K[Z.materialIndex];if(be&&be.visible){let Se=v(C,be,T,E);C.onBeforeShadow(t,C,P,W,J,Se,Z),t.renderBufferDirect(W,null,J,Se,C,Z),C.onAfterShadow(t,C,P,W,J,Se,Z)}}}else if(K.visible){let ne=v(C,K,T,E);C.onBeforeShadow(t,C,P,W,J,ne,null),t.renderBufferDirect(W,null,J,ne,C,null),C.onAfterShadow(t,C,P,W,J,ne,null)}}}let X=C.children;for(let J=0,K=X.length;J<K;J++)w(X[J],P,W,T,E)}function O(C){C.target.removeEventListener("dispose",O);for(let W in d){let T=d[W],E=C.target.uuid;if(E in T)T[E].dispose(),delete T[E]}}}var A0={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function w0(t,n){function s(){let z=!1,pe=new Et,ie=null,te=new Et(0,0,0,0);return{setMask:function(Re){if(ie!==Re&&!z)t.colorMask(Re,Re,Re,Re),ie=Re},setLocked:function(Re){z=Re},setClear:function(Re,Ae,ot,Bt,Wt){if(Wt===!0)Re*=Bt,Ae*=Bt,ot*=Bt;if(pe.set(Re,Ae,ot,Bt),te.equals(pe)===!1)t.clearColor(Re,Ae,ot,Bt),te.copy(pe)},reset:function(){z=!1,ie=null,te.set(-1,0,0,0)}}}function o(){let z=!1,pe=!1,ie=null,te=null,Re=null;return{setReversed:function(Ae){if(pe!==Ae){let ot=n.get("EXT_clip_control");if(pe)ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT);else ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);let Bt=Re;Re=null,this.setClear(Bt)}pe=Ae},getReversed:function(){return pe},setTest:function(Ae){if(Ae)fe(t.DEPTH_TEST);else Be(t.DEPTH_TEST)},setMask:function(Ae){if(ie!==Ae&&!z)t.depthMask(Ae),ie=Ae},setFunc:function(Ae){if(pe)Ae=A0[Ae];if(te!==Ae){switch(Ae){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}te=Ae}},setLocked:function(Ae){z=Ae},setClear:function(Ae){if(Re!==Ae){if(pe)Ae=1-Ae;t.clearDepth(Ae),Re=Ae}},reset:function(){z=!1,ie=null,te=null,Re=null,pe=!1}}}function a(){let z=!1,pe=null,ie=null,te=null,Re=null,Ae=null,ot=null,Bt=null,Wt=null;return{setTest:function(Mt){if(!z)if(Mt)fe(t.STENCIL_TEST);else Be(t.STENCIL_TEST)},setMask:function(Mt){if(pe!==Mt&&!z)t.stencilMask(Mt),pe=Mt},setFunc:function(Mt,Sn,an){if(ie!==Mt||te!==Sn||Re!==an)t.stencilFunc(Mt,Sn,an),ie=Mt,te=Sn,Re=an},setOp:function(Mt,Sn,an){if(Ae!==Mt||ot!==Sn||Bt!==an)t.stencilOp(Mt,Sn,an),Ae=Mt,ot=Sn,Bt=an},setLocked:function(Mt){z=Mt},setClear:function(Mt){if(Wt!==Mt)t.clearStencil(Mt),Wt=Mt},reset:function(){z=!1,pe=null,ie=null,te=null,Re=null,Ae=null,ot=null,Bt=null,Wt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,p={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,O=null,C=null,P=new We(0,0,0),W=0,T=!1,E=null,D=null,X=null,J=null,K=null,ne=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ce=0,Z=t.getParameter(t.VERSION);if(Z.indexOf("WebGL")!==-1)ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Q=ce>=1;else if(Z.indexOf("OpenGL ES")!==-1)ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Q=ce>=2;let be=null,Se={},qe=t.getParameter(t.SCISSOR_BOX),tt=t.getParameter(t.VIEWPORT),U=new Et().fromArray(qe),V=new Et().fromArray(tt);function ye(z,pe,ie,te){let Re=new Uint8Array(4),Ae=t.createTexture();t.bindTexture(z,Ae),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ot=0;ot<ie;ot++)if(z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY)t.texImage3D(pe,0,t.RGBA,1,1,te,0,t.RGBA,t.UNSIGNED_BYTE,Re);else t.texImage2D(pe+ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Re);return Ae}let ue={};ue[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),fe(t.DEPTH_TEST),c.setFunc(3),Ue(!1),he(1),fe(t.CULL_FACE),Le(0);function fe(z){if(p[z]!==!0)t.enable(z),p[z]=!0}function Be(z){if(p[z]!==!1)t.disable(z),p[z]=!1}function Ye(z,pe){if(m[z]!==pe){if(t.bindFramebuffer(z,pe),m[z]=pe,z===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=pe;if(z===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function De(z,pe){let ie=_,te=!1;if(z){if(ie=f.get(pe),ie===void 0)ie=[],f.set(pe,ie);let Re=z.textures;if(ie.length!==Re.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let Ae=0,ot=Re.length;Ae<ot;Ae++)ie[Ae]=t.COLOR_ATTACHMENT0+Ae;ie.length=Re.length,te=!0}}else if(ie[0]!==t.BACK)ie[0]=t.BACK,te=!0;if(te)t.drawBuffers(ie)}function j(z){if(y!==z)return t.useProgram(z),y=z,!0;return!1}let ge={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};ge[103]=t.MIN,ge[104]=t.MAX;let F={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Le(z,pe,ie,te,Re,Ae,ot,Bt,Wt,Mt){if(z===0){if(M===!0)Be(t.BLEND),M=!1;return}if(M===!1)fe(t.BLEND),M=!0;if(z!==5){if(z!==g||Mt!==T){if(x!==100||w!==100)t.blendEquation(t.FUNC_ADD),x=100,w=100;if(Mt)switch(z){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,v=null,O=null,C=null,P.set(0,0,0),W=0,g=z,T=Mt}return}if(Re=Re||pe,Ae=Ae||ie,ot=ot||te,pe!==x||Re!==w)t.blendEquationSeparate(ge[pe],ge[Re]),x=pe,w=Re;if(ie!==A||te!==v||Ae!==O||ot!==C)t.blendFuncSeparate(F[ie],F[te],F[Ae],F[ot]),A=ie,v=te,O=Ae,C=ot;if(Bt.equals(P)===!1||Wt!==W)t.blendColor(Bt.r,Bt.g,Bt.b,Wt),P.copy(Bt),W=Wt;g=z,T=!1}function de(z,pe){z.side===2?Be(t.CULL_FACE):fe(t.CULL_FACE);let ie=z.side===1;if(pe)ie=!ie;Ue(ie),z.blending===1&&z.transparent===!1?Le(0):Le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),l.setMask(z.colorWrite);let te=z.stencilWrite;if(h.setTest(te),te)h.setMask(z.stencilWriteMask),h.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),h.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass);ve(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){if(E!==z){if(z)t.frontFace(t.CW);else t.frontFace(t.CCW);E=z}}function he(z){if(z!==0){if(fe(t.CULL_FACE),z!==D)if(z===1)t.cullFace(t.BACK);else if(z===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Be(t.CULL_FACE);D=z}function Je(z){if(z!==X){if(Q)t.lineWidth(z);X=z}}function ve(z,pe,ie){if(z){if(fe(t.POLYGON_OFFSET_FILL),J!==pe||K!==ie)t.polygonOffset(pe,ie),J=pe,K=ie}else Be(t.POLYGON_OFFSET_FILL)}function Ce(z){if(z)fe(t.SCISSOR_TEST);else Be(t.SCISSOR_TEST)}function I(z){if(z===void 0)z=t.TEXTURE0+ne-1;if(be!==z)t.activeTexture(z),be=z}function S(z,pe,ie){if(ie===void 0)if(be===null)ie=t.TEXTURE0+ne-1;else ie=be;let te=Se[ie];if(te===void 0)te={type:void 0,texture:void 0},Se[ie]=te;if(te.type!==z||te.texture!==pe){if(be!==ie)t.activeTexture(ie),be=ie;t.bindTexture(z,pe||ue[z]),te.type=z,te.texture=pe}}function k(){let z=Se[be];if(z!==void 0&&z.type!==void 0)t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0}function re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{t.texSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ke(){try{t.texSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(){try{t.texStorage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{t.texStorage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{t.texImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{t.texImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(z){if(U.equals(z)===!1)t.scissor(z.x,z.y,z.z,z.w),U.copy(z)}function Oe(z){if(V.equals(z)===!1)t.viewport(z.x,z.y,z.z,z.w),V.copy(z)}function st(z,pe){let ie=d.get(pe);if(ie===void 0)ie=new WeakMap,d.set(pe,ie);let te=ie.get(z);if(te===void 0)te=t.getUniformBlockIndex(pe,z.name),ie.set(z,te)}function ct(z,pe){let te=d.get(pe).get(z);if(u.get(pe)!==te)t.uniformBlockBinding(pe,te,z.__bindingPointIndex),u.set(pe,te)}function Ft(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},be=null,Se={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,O=null,C=null,P=new We(0,0,0),W=0,T=!1,E=null,D=null,X=null,J=null,K=null,U.set(0,0,t.canvas.width,t.canvas.height),V.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:fe,disable:Be,bindFramebuffer:Ye,drawBuffers:De,useProgram:j,setBlending:Le,setMaterial:de,setFlipSided:Ue,setCullFace:he,setLineWidth:Je,setPolygonOffset:ve,setScissorTest:Ce,activeTexture:I,bindTexture:S,unbindTexture:k,compressedTexImage2D:re,compressedTexImage3D:oe,texImage2D:Fe,texImage3D:at,updateUBOMapping:st,uniformBlockBinding:ct,texStorage2D:Xe,texStorage3D:xe,texSubImage2D:ee,texSubImage3D:Ke,compressedTexSubImage2D:Me,compressedTexSubImage3D:Pe,scissor:et,viewport:Oe,reset:Ft}}function ec(t,n,s,o){let a=R0(o);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function R0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function C0(t,n,s,o,a,l,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new le,p=new WeakMap,m,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function y(I,S){return _?new OffscreenCanvas(I,S):Js("canvas")}function M(I,S,k){let re=1,oe=Ce(I);if(oe.width>k||oe.height>k)re=k/Math.max(oe.width,oe.height);if(re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(re*oe.width),Ke=Math.floor(re*oe.height);if(m===void 0)m=y(ee,Ke);let Me=S?y(ee,Ke):m;return Me.width=ee,Me.height=Ke,Me.getContext("2d").drawImage(I,0,0,ee,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Ke+")."),Me}else{if("data"in I)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+").");return I}return I}function g(I){return I.generateMipmaps}function x(I){t.generateMipmap(I)}function A(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function v(I,S,k,re,oe=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=S;if(S===t.RED){if(k===t.FLOAT)ee=t.R32F;if(k===t.HALF_FLOAT)ee=t.R16F;if(k===t.UNSIGNED_BYTE)ee=t.R8}if(S===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.R8UI;if(k===t.UNSIGNED_SHORT)ee=t.R16UI;if(k===t.UNSIGNED_INT)ee=t.R32UI;if(k===t.BYTE)ee=t.R8I;if(k===t.SHORT)ee=t.R16I;if(k===t.INT)ee=t.R32I}if(S===t.RG){if(k===t.FLOAT)ee=t.RG32F;if(k===t.HALF_FLOAT)ee=t.RG16F;if(k===t.UNSIGNED_BYTE)ee=t.RG8}if(S===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RG8UI;if(k===t.UNSIGNED_SHORT)ee=t.RG16UI;if(k===t.UNSIGNED_INT)ee=t.RG32UI;if(k===t.BYTE)ee=t.RG8I;if(k===t.SHORT)ee=t.RG16I;if(k===t.INT)ee=t.RG32I}if(S===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGB8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGB16UI;if(k===t.UNSIGNED_INT)ee=t.RGB32UI;if(k===t.BYTE)ee=t.RGB8I;if(k===t.SHORT)ee=t.RGB16I;if(k===t.INT)ee=t.RGB32I}if(S===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGBA16UI;if(k===t.UNSIGNED_INT)ee=t.RGBA32UI;if(k===t.BYTE)ee=t.RGBA8I;if(k===t.SHORT)ee=t.RGBA16I;if(k===t.INT)ee=t.RGBA32I}if(S===t.RGB){if(k===t.UNSIGNED_INT_5_9_9_9_REV)ee=t.RGB9_E5}if(S===t.RGBA){let Ke=oe?"linear":gt.getTransfer(re);if(k===t.FLOAT)ee=t.RGBA32F;if(k===t.HALF_FLOAT)ee=t.RGBA16F;if(k===t.UNSIGNED_BYTE)ee=Ke==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT_4_4_4_4)ee=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)ee=t.RGB5_A1}if(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)n.get("EXT_color_buffer_float");return ee}function w(I,S){let k;if(I){if(S===null||S===1014||S===1020)k=t.DEPTH24_STENCIL8;else if(S===1015)k=t.DEPTH32F_STENCIL8;else if(S===1012)k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===1014||S===1020)k=t.DEPTH_COMPONENT24;else if(S===1015)k=t.DEPTH_COMPONENT32F;else if(S===1012)k=t.DEPTH_COMPONENT16;return k}function O(I,S){if(g(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006)return Math.log2(Math.max(S.width,S.height))+1;else if(I.mipmaps!==void 0&&I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return S.mipmaps.length;else return 1}function C(I){let S=I.target;if(S.removeEventListener("dispose",C),W(S),S.isVideoTexture)p.delete(S)}function P(I){let S=I.target;S.removeEventListener("dispose",P),E(S)}function W(I){let S=o.get(I);if(S.__webglInit===void 0)return;let k=I.source,re=f.get(k);if(re){let oe=re[S.__cacheKey];if(oe.usedTimes--,oe.usedTimes===0)T(I);if(Object.keys(re).length===0)f.delete(k)}o.remove(I)}function T(I){let S=o.get(I);t.deleteTexture(S.__webglTexture);let k=I.source,re=f.get(k);delete re[S.__cacheKey],c.memory.textures--}function E(I){let S=o.get(I);if(I.depthTexture)I.depthTexture.dispose(),o.remove(I.depthTexture);if(I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let oe=0;oe<S.__webglFramebuffer[re].length;oe++)t.deleteFramebuffer(S.__webglFramebuffer[re][oe]);else t.deleteFramebuffer(S.__webglFramebuffer[re]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)t.deleteFramebuffer(S.__webglFramebuffer[re]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let re=0;re<S.__webglColorRenderbuffer.length;re++)if(S.__webglColorRenderbuffer[re])t.deleteRenderbuffer(S.__webglColorRenderbuffer[re])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=I.textures;for(let re=0,oe=k.length;re<oe;re++){let ee=o.get(k[re]);if(ee.__webglTexture)t.deleteTexture(ee.__webglTexture),c.memory.textures--;o.remove(k[re])}o.remove(I)}let D=0;function X(){D=0}function J(){let I=D;if(I>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures);return D+=1,I}function K(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function ne(I,S){let k=o.get(I);if(I.isVideoTexture)Je(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,I,S);return}}s.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+S)}function Q(I,S){let k=o.get(I);if(I.version>0&&k.__version!==I.version){V(k,I,S);return}s.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+S)}function ce(I,S){let k=o.get(I);if(I.version>0&&k.__version!==I.version){V(k,I,S);return}s.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+S)}function Z(I,S){let k=o.get(I);if(I.version>0&&k.__version!==I.version){ye(k,I,S);return}s.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+S)}let be={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Se={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},qe={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function tt(I,S){if(S.type===1015&&n.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(I,t.TEXTURE_WRAP_S,be[S.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,be[S.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,be[S.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,Se[S.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,qe[S.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||o.get(S).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");t.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),o.get(S).__currentAnisotropy=S.anisotropy}}}function U(I,S){let k=!1;if(I.__webglInit===void 0)I.__webglInit=!0,S.addEventListener("dispose",C);let re=S.source,oe=f.get(re);if(oe===void 0)oe={},f.set(re,oe);let ee=K(S);if(ee!==I.__cacheKey){if(oe[ee]===void 0)oe[ee]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,k=!0;oe[ee].usedTimes++;let Ke=oe[I.__cacheKey];if(Ke!==void 0){if(oe[I.__cacheKey].usedTimes--,Ke.usedTimes===0)T(S)}I.__cacheKey=ee,I.__webglTexture=oe[ee].texture}return k}function V(I,S,k){let re=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)re=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)re=t.TEXTURE_3D;let oe=U(I,S),ee=S.source;s.bindTexture(re,I.__webglTexture,t.TEXTURE0+k);let Ke=o.get(ee);if(ee.version!==Ke.__version||oe===!0){s.activeTexture(t.TEXTURE0+k);let Me=gt.getPrimaries(gt.workingColorSpace),Pe=S.colorSpace===""?null:gt.getPrimaries(S.colorSpace),Xe=S.colorSpace===""||Me===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let xe=M(S.image,!1,a.maxTextureSize);xe=ve(S,xe);let Fe=l.convert(S.format,S.colorSpace),at=l.convert(S.type),et=v(S.internalFormat,Fe,at,S.colorSpace,S.isVideoTexture);tt(re,S);let Oe,st=S.mipmaps,ct=S.isVideoTexture!==!0,Ft=Ke.__version===void 0||oe===!0,z=ee.dataReady,pe=O(S,xe);if(S.isDepthTexture){if(et=w(S.format===1027,S.type),Ft)if(ct)s.texStorage2D(t.TEXTURE_2D,1,et,xe.width,xe.height);else s.texImage2D(t.TEXTURE_2D,0,et,xe.width,xe.height,0,Fe,at,null)}else if(S.isDataTexture)if(st.length>0){if(ct&&Ft)s.texStorage2D(t.TEXTURE_2D,pe,et,st[0].width,st[0].height);for(let ie=0,te=st.length;ie<te;ie++)if(Oe=st[ie],ct){if(z)s.texSubImage2D(t.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Fe,at,Oe.data)}else s.texImage2D(t.TEXTURE_2D,ie,et,Oe.width,Oe.height,0,Fe,at,Oe.data);S.generateMipmaps=!1}else if(ct){if(Ft)s.texStorage2D(t.TEXTURE_2D,pe,et,xe.width,xe.height);if(z)s.texSubImage2D(t.TEXTURE_2D,0,0,0,xe.width,xe.height,Fe,at,xe.data)}else s.texImage2D(t.TEXTURE_2D,0,et,xe.width,xe.height,0,Fe,at,xe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(ct&&Ft)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,et,st[0].width,st[0].height,xe.depth);for(let ie=0,te=st.length;ie<te;ie++)if(Oe=st[ie],S.format!==1023)if(Fe!==null)if(ct){if(z)if(S.layerUpdates.size>0){let Re=ec(Oe.width,Oe.height,S.format,S.type);for(let Ae of S.layerUpdates){let ot=Oe.data.subarray(Ae*Re/Oe.data.BYTES_PER_ELEMENT,(Ae+1)*Re/Oe.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Ae,Oe.width,Oe.height,1,Fe,ot)}S.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Oe.width,Oe.height,xe.depth,Fe,Oe.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,et,Oe.width,Oe.height,xe.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ct){if(z)s.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,Oe.width,Oe.height,xe.depth,Fe,at,Oe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,ie,et,Oe.width,Oe.height,xe.depth,0,Fe,at,Oe.data)}else{if(ct&&Ft)s.texStorage2D(t.TEXTURE_2D,pe,et,st[0].width,st[0].height);for(let ie=0,te=st.length;ie<te;ie++)if(Oe=st[ie],S.format!==1023)if(Fe!==null)if(ct){if(z)s.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Fe,Oe.data)}else s.compressedTexImage2D(t.TEXTURE_2D,ie,et,Oe.width,Oe.height,0,Oe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ct){if(z)s.texSubImage2D(t.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Fe,at,Oe.data)}else s.texImage2D(t.TEXTURE_2D,ie,et,Oe.width,Oe.height,0,Fe,at,Oe.data)}else if(S.isDataArrayTexture)if(ct){if(Ft)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,et,xe.width,xe.height,xe.depth);if(z)if(S.layerUpdates.size>0){let ie=ec(xe.width,xe.height,S.format,S.type);for(let te of S.layerUpdates){let Re=xe.data.subarray(te*ie/xe.data.BYTES_PER_ELEMENT,(te+1)*ie/xe.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,xe.width,xe.height,1,Fe,at,Re)}S.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Fe,at,xe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,et,xe.width,xe.height,xe.depth,0,Fe,at,xe.data);else if(S.isData3DTexture)if(ct){if(Ft)s.texStorage3D(t.TEXTURE_3D,pe,et,xe.width,xe.height,xe.depth);if(z)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Fe,at,xe.data)}else s.texImage3D(t.TEXTURE_3D,0,et,xe.width,xe.height,xe.depth,0,Fe,at,xe.data);else if(S.isFramebufferTexture){if(Ft)if(ct)s.texStorage2D(t.TEXTURE_2D,pe,et,xe.width,xe.height);else{let ie=xe.width,te=xe.height;for(let Re=0;Re<pe;Re++)s.texImage2D(t.TEXTURE_2D,Re,et,ie,te,0,Fe,at,null),ie>>=1,te>>=1}}else if(st.length>0){if(ct&&Ft){let ie=Ce(st[0]);s.texStorage2D(t.TEXTURE_2D,pe,et,ie.width,ie.height)}for(let ie=0,te=st.length;ie<te;ie++)if(Oe=st[ie],ct){if(z)s.texSubImage2D(t.TEXTURE_2D,ie,0,0,Fe,at,Oe)}else s.texImage2D(t.TEXTURE_2D,ie,et,Fe,at,Oe);S.generateMipmaps=!1}else if(ct){if(Ft){let ie=Ce(xe);s.texStorage2D(t.TEXTURE_2D,pe,et,ie.width,ie.height)}if(z)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Fe,at,xe)}else s.texImage2D(t.TEXTURE_2D,0,et,Fe,at,xe);if(g(S))x(re);if(Ke.__version=ee.version,S.onUpdate)S.onUpdate(S)}I.__version=S.version}function ye(I,S,k){if(S.image.length!==6)return;let re=U(I,S),oe=S.source;s.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+k);let ee=o.get(oe);if(oe.version!==ee.__version||re===!0){s.activeTexture(t.TEXTURE0+k);let Ke=gt.getPrimaries(gt.workingColorSpace),Me=S.colorSpace===""?null:gt.getPrimaries(S.colorSpace),Pe=S.colorSpace===""||Ke===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,xe=S.image[0]&&S.image[0].isDataTexture,Fe=[];for(let te=0;te<6;te++){if(!Xe&&!xe)Fe[te]=M(S.image[te],!0,a.maxCubemapSize);else Fe[te]=xe?S.image[te].image:S.image[te];Fe[te]=ve(S,Fe[te])}let at=Fe[0],et=l.convert(S.format,S.colorSpace),Oe=l.convert(S.type),st=v(S.internalFormat,et,Oe,S.colorSpace),ct=S.isVideoTexture!==!0,Ft=ee.__version===void 0||re===!0,z=oe.dataReady,pe=O(S,at);tt(t.TEXTURE_CUBE_MAP,S);let ie;if(Xe){if(ct&&Ft)s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,st,at.width,at.height);for(let te=0;te<6;te++){ie=Fe[te].mipmaps;for(let Re=0;Re<ie.length;Re++){let Ae=ie[Re];if(S.format!==1023)if(et!==null)if(ct){if(z)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Ae.width,Ae.height,et,Ae.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,st,Ae.width,Ae.height,0,Ae.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ct){if(z)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Ae.width,Ae.height,et,Oe,Ae.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,st,Ae.width,Ae.height,0,et,Oe,Ae.data)}}}else{if(ie=S.mipmaps,ct&&Ft){if(ie.length>0)pe++;let te=Ce(Fe[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,st,te.width,te.height)}for(let te=0;te<6;te++)if(xe){if(ct){if(z)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Fe[te].width,Fe[te].height,et,Oe,Fe[te].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,st,Fe[te].width,Fe[te].height,0,et,Oe,Fe[te].data);for(let Re=0;Re<ie.length;Re++){let ot=ie[Re].image[te].image;if(ct){if(z)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,ot.width,ot.height,et,Oe,ot.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,st,ot.width,ot.height,0,et,Oe,ot.data)}}else{if(ct){if(z)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,et,Oe,Fe[te])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,st,et,Oe,Fe[te]);for(let Re=0;Re<ie.length;Re++){let Ae=ie[Re];if(ct){if(z)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,et,Oe,Ae.image[te])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,st,et,Oe,Ae.image[te])}}}if(g(S))x(t.TEXTURE_CUBE_MAP);if(ee.__version=oe.version,S.onUpdate)S.onUpdate(S)}I.__version=S.version}function ue(I,S,k,re,oe,ee){let Ke=l.convert(k.format,k.colorSpace),Me=l.convert(k.type),Pe=v(k.internalFormat,Ke,Me,k.colorSpace),Xe=o.get(S),xe=o.get(k);if(xe.__renderTarget=S,!Xe.__hasExternalTextures){let Fe=Math.max(1,S.width>>ee),at=Math.max(1,S.height>>ee);if(oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY)s.texImage3D(oe,ee,Pe,Fe,at,S.depth,0,Ke,Me,null);else s.texImage2D(oe,ee,Pe,Fe,at,0,Ke,Me,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,I),he(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,oe,xe.__webglTexture,0,Ue(S));else if(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,re,oe,xe.__webglTexture,ee);s.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(I,S,k){if(t.bindRenderbuffer(t.RENDERBUFFER,I),S.depthBuffer){let re=S.depthTexture,oe=re&&re.isDepthTexture?re.type:null,ee=w(S.stencilBuffer,oe),Ke=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=Ue(S);if(he(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Me,ee,S.width,S.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,Me,ee,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,ee,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ke,t.RENDERBUFFER,I)}else{let re=S.textures;for(let oe=0;oe<re.length;oe++){let ee=re[oe],Ke=l.convert(ee.format,ee.colorSpace),Me=l.convert(ee.type),Pe=v(ee.internalFormat,Ke,Me,ee.colorSpace),Xe=Ue(S);if(k&&he(S)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Xe,Pe,S.width,S.height);else if(he(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Xe,Pe,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,Pe,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(I,S){if(S&&S.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=o.get(S.depthTexture);if(re.__renderTarget=S,!re.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0;ne(S.depthTexture,0);let oe=re.__webglTexture,ee=Ue(S);if(S.depthTexture.format===1026)if(he(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0);else if(S.depthTexture.format===1027)if(he(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0);else throw Error("Unknown depthTexture format")}function Ye(I){let S=o.get(I),k=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(re){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",oe)};re.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=re}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw Error("target.depthTexture not supported in Cube render targets");Be(S.__webglFramebuffer,I)}else if(k){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=t.createRenderbuffer(),fe(S.__webglDepthbuffer[re],I,!1);else{let oe=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,ee)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),fe(S.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,oe)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function De(I,S,k){let re=o.get(I);if(S!==void 0)ue(re.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)Ye(I)}function j(I){let S=I.texture,k=o.get(I),re=o.get(S);I.addEventListener("dispose",P);let oe=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Ke=oe.length>1;if(!Ke){if(re.__webglTexture===void 0)re.__webglTexture=t.createTexture();re.__version=S.version,c.memory.textures++}if(ee){k.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[Me]=[];for(let Pe=0;Pe<S.mipmaps.length;Pe++)k.__webglFramebuffer[Me][Pe]=t.createFramebuffer()}else k.__webglFramebuffer[Me]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let Me=0;Me<S.mipmaps.length;Me++)k.__webglFramebuffer[Me]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Ke)for(let Me=0,Pe=oe.length;Me<Pe;Me++){let Xe=o.get(oe[Me]);if(Xe.__webglTexture===void 0)Xe.__webglTexture=t.createTexture(),c.memory.textures++}if(I.samples>0&&he(I)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let Pe=oe[Me];k.__webglColorRenderbuffer[Me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Me]);let Xe=l.convert(Pe.format,Pe.colorSpace),xe=l.convert(Pe.type),Fe=v(Pe.internalFormat,Xe,xe,Pe.colorSpace,I.isXRRenderTarget===!0),at=Ue(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,at,Fe,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,k.__webglColorRenderbuffer[Me])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),fe(k.__webglDepthRenderbuffer,I,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){s.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),tt(t.TEXTURE_CUBE_MAP,S);for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)ue(k.__webglFramebuffer[Me][Pe],I,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe);else ue(k.__webglFramebuffer[Me],I,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);if(g(S))x(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Ke){for(let Me=0,Pe=oe.length;Me<Pe;Me++){let Xe=oe[Me],xe=o.get(Xe);if(s.bindTexture(t.TEXTURE_2D,xe.__webglTexture),tt(t.TEXTURE_2D,Xe),ue(k.__webglFramebuffer,I,Xe,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,0),g(Xe))x(t.TEXTURE_2D)}s.unbindTexture()}else{let Me=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)Me=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(Me,re.__webglTexture),tt(Me,S),S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)ue(k.__webglFramebuffer[Pe],I,S,t.COLOR_ATTACHMENT0,Me,Pe);else ue(k.__webglFramebuffer,I,S,t.COLOR_ATTACHMENT0,Me,0);if(g(S))x(Me);s.unbindTexture()}if(I.depthBuffer)Ye(I)}function ge(I){let S=I.textures;for(let k=0,re=S.length;k<re;k++){let oe=S[k];if(g(oe)){let ee=A(I),Ke=o.get(oe).__webglTexture;s.bindTexture(ee,Ke),x(ee),s.unbindTexture()}}}let F=[],Le=[];function de(I){if(I.samples>0){if(he(I)===!1){let{textures:S,width:k,height:re}=I,oe=t.COLOR_BUFFER_BIT,ee=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ke=o.get(I),Me=S.length>1;if(Me)for(let Pe=0;Pe<S.length;Pe++)s.bindFramebuffer(t.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(I.resolveDepthBuffer){if(I.depthBuffer)oe|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)oe|=t.STENCIL_BUFFER_BIT}if(Me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ke.__webglColorRenderbuffer[Pe]);let Xe=o.get(S[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Xe,0)}if(t.blitFramebuffer(0,0,k,re,0,0,k,re,oe,t.NEAREST),u===!0){if(F.length=0,Le.length=0,F.push(t.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1)F.push(ee),Le.push(ee),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Le);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,F)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Me)for(let Pe=0;Pe<S.length;Pe++){s.bindFramebuffer(t.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,Ke.__webglColorRenderbuffer[Pe]);let Xe=o.get(S[Pe]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,Xe,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&u){let S=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ue(I){return Math.min(a.maxSamples,I.samples)}function he(I){let S=o.get(I);return I.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(I){let S=c.render.frame;if(p.get(I)!==S)p.set(I,S),I.update()}function ve(I,S){let{colorSpace:k,format:re,type:oe}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return S;if(k!=="srgb-linear"&&k!=="")if(gt.getTransfer(k)==="srgb"){if(re!==1023||oe!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",k);return S}function Ce(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)d.width=I.displayWidth,d.height=I.displayHeight;else d.width=I.width,d.height=I.height;return d}this.allocateTextureUnit=J,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=Z,this.rebindTextures=De,this.setupRenderTarget=j,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function P0(t,n){function s(o,a=""){let l,c=gt.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class nh extends Jt{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class kt extends Lt{constructor(){super();this.isGroup=!0,this.type="Group"}}var I0={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let y of t.hand.values()){let M=n.getJointPose(y,s),g=this._getHandJoint(u,y);if(M!==null)g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius;g.visible=M!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),f=0.02,_=0.005;if(u.inputState.pinching&&m>f+_)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=f-_)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=n.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(I0)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new kt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`;class ih{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let o=new Xt,a=t.properties.get(o);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new Dn({vertexShader:L0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _e(new pi(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sh extends Li{constructor(t,n){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,p=null,m=null,f=null,_=null,y=new ih,M=n.getContextAttributes(),g=null,x=null,A=[],v=[],w=new le,O=null,C=new Jt;C.viewport=new Et;let P=new Jt;P.viewport=new Et;let W=[C,P],T=new nh,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=A[U];if(V===void 0)V=new Qr,A[U]=V;return V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=A[U];if(V===void 0)V=new Qr,A[U]=V;return V.getGripSpace()},this.getHand=function(U){let V=A[U];if(V===void 0)V=new Qr,A[U]=V;return V.getHandSpace()};function X(U){let V=v.indexOf(U.inputSource);if(V===-1)return;let ye=A[V];if(ye!==void 0)ye.update(U.inputSource,U.frame,u||l),ye.dispatchEvent({type:U.type,data:U.inputSource})}function J(){o.removeEventListener("select",X),o.removeEventListener("selectstart",X),o.removeEventListener("selectend",X),o.removeEventListener("squeeze",X),o.removeEventListener("squeezestart",X),o.removeEventListener("squeezeend",X),o.removeEventListener("end",J),o.removeEventListener("inputsourceschange",K);for(let U=0;U<A.length;U++){let V=v[U];if(V===null)continue;v[U]=null,A[U].disconnect(V)}E=null,D=null,y.reset(),t.setRenderTarget(g),f=null,m=null,p=null,o=null,x=null,tt.stop(),s.isPresenting=!1,t.setPixelRatio(O),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){if(a=U,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){if(c=U,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(U){if(o=U,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",X),o.addEventListener("selectstart",X),o.addEventListener("selectend",X),o.addEventListener("squeeze",X),o.addEventListener("squeezestart",X),o.addEventListener("squeezeend",X),o.addEventListener("end",J),o.addEventListener("inputsourceschange",K),M.xrCompatible!==!0)await n.makeXRCompatible();if(O=t.getPixelRatio(),t.getSize(w),o.renderState.layers===void 0){let V={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(o,n,V),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ui(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let V=null,ye=null,ue=null;if(M.depth)ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,V=M.stencil?1027:1026,ye=M.stencil?1020:1014;let fe={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:a};p=new XRWebGLBinding(o,n),m=p.createProjectionLayer(fe),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new ui(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Ra(m.textureWidth,m.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),tt.setContext(o),tt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(U){for(let V=0;V<U.removed.length;V++){let ye=U.removed[V],ue=v.indexOf(ye);if(ue>=0)v[ue]=null,A[ue].disconnect(ye)}for(let V=0;V<U.added.length;V++){let ye=U.added[V],ue=v.indexOf(ye);if(ue===-1){for(let Be=0;Be<A.length;Be++)if(Be>=v.length){v.push(ye),ue=Be;break}else if(v[Be]===null){v[Be]=ye,ue=Be;break}if(ue===-1)break}let fe=A[ue];if(fe)fe.connect(ye)}}let ne=new L,Q=new L;function ce(U,V,ye){ne.setFromMatrixPosition(V.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);let ue=ne.distanceTo(Q),fe=V.projectionMatrix.elements,Be=ye.projectionMatrix.elements,Ye=fe[14]/(fe[10]-1),De=fe[14]/(fe[10]+1),j=(fe[9]+1)/fe[5],ge=(fe[9]-1)/fe[5],F=(fe[8]-1)/fe[0],Le=(Be[8]+1)/Be[0],de=Ye*F,Ue=Ye*Le,he=ue/(-F+Le),Je=he*-F;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Je),U.translateZ(he),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),fe[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let ve=Ye+he,Ce=De+he,I=de-Je,S=Ue+(ue-Je),k=j*De/Ce*ve,re=ge*De/Ce*ve;U.projectionMatrix.makePerspective(I,S,k,re,ve,Ce),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Z(U,V){if(V===null)U.matrixWorld.copy(U.matrix);else U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix);U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(o===null)return;let{near:V,far:ye}=U;if(y.texture!==null){if(y.depthNear>0)V=y.depthNear;if(y.depthFar>0)ye=y.depthFar}if(T.near=P.near=C.near=V,T.far=P.far=C.far=ye,E!==T.near||D!==T.far)o.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far;C.layers.mask=U.layers.mask|2,P.layers.mask=U.layers.mask|4,T.layers.mask=C.layers.mask|P.layers.mask;let ue=U.parent,fe=T.cameras;Z(T,ue);for(let Be=0;Be<fe.length;Be++)Z(fe[Be],ue);if(fe.length===2)ce(T,C,P);else T.projectionMatrix.copy(C.projectionMatrix);be(U,T,ue)};function be(U,V,ye){if(ye===null)U.matrix.copy(V.matrixWorld);else U.matrix.copy(ye.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld);if(U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera)U.fov=ms*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(m===null&&f===null)return;return h},this.setFoveation=function(U){if(h=U,m!==null)m.fixedFoveation=U;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=U},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let Se=null;function qe(U,V){if(d=V.getViewerPose(u||l),_=V,d!==null){let ye=d.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let ue=!1;if(ye.length!==T.cameras.length)T.cameras.length=0,ue=!0;for(let Be=0;Be<ye.length;Be++){let Ye=ye[Be],De=null;if(f!==null)De=f.getViewport(Ye);else{let ge=p.getViewSubImage(m,Ye);if(De=ge.viewport,Be===0)t.setRenderTargetTextures(x,ge.colorTexture,m.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(x)}let j=W[Be];if(j===void 0)j=new Jt,j.layers.enable(Be),j.viewport=new Et,W[Be]=j;if(j.matrix.fromArray(Ye.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ye.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(De.x,De.y,De.width,De.height),Be===0)T.matrix.copy(j.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(ue===!0)T.cameras.push(j)}let fe=o.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let Be=p.getDepthInformation(ye[0]);if(Be&&Be.isValid&&Be.texture)y.init(t,Be,o.renderState)}}for(let ye=0;ye<A.length;ye++){let ue=v[ye],fe=A[ye];if(ue!==null&&fe!==void 0)fe.update(ue,V,u||l)}if(Se)Se(U,V);if(V.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:V});_=null}let tt=new Vc;tt.setAnimationLoop(qe),this.setAnimationLoop=function(U){Se=U},this.dispose=function(){}}}var Ai=new wn,N0=new it;function O0(t,n){function s(g,x){if(g.matrixAutoUpdate===!0)g.updateMatrix();x.value.copy(g.matrix)}function o(g,x){if(x.color.getRGB(g.fogColor.value,Gc(t)),x.isFog)g.fogNear.value=x.near,g.fogFar.value=x.far;else if(x.isFogExp2)g.fogDensity.value=x.density}function a(g,x,A,v,w){if(x.isMeshBasicMaterial)l(g,x);else if(x.isMeshLambertMaterial)l(g,x);else if(x.isMeshToonMaterial)l(g,x),m(g,x);else if(x.isMeshPhongMaterial)l(g,x),p(g,x);else if(x.isMeshStandardMaterial){if(l(g,x),f(g,x),x.isMeshPhysicalMaterial)_(g,x,w)}else if(x.isMeshMatcapMaterial)l(g,x),y(g,x);else if(x.isMeshDepthMaterial)l(g,x);else if(x.isMeshDistanceMaterial)l(g,x),M(g,x);else if(x.isMeshNormalMaterial)l(g,x);else if(x.isLineBasicMaterial){if(c(g,x),x.isLineDashedMaterial)h(g,x)}else if(x.isPointsMaterial)u(g,x,A,v);else if(x.isSpriteMaterial)d(g,x);else if(x.isShadowMaterial)g.color.value.copy(x.color),g.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(g,x){if(g.opacity.value=x.opacity,x.color)g.diffuse.value.copy(x.color);if(x.emissive)g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)g.map.value=x.map,s(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.bumpMap){if(g.bumpMap.value=x.bumpMap,s(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===1)g.bumpScale.value*=-1}if(x.normalMap){if(g.normalMap.value=x.normalMap,s(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===1)g.normalScale.value.negate()}if(x.displacementMap)g.displacementMap.value=x.displacementMap,s(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias;if(x.emissiveMap)g.emissiveMap.value=x.emissiveMap,s(x.emissiveMap,g.emissiveMapTransform);if(x.specularMap)g.specularMap.value=x.specularMap,s(x.specularMap,g.specularMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest;let A=n.get(x),{envMap:v,envMapRotation:w}=A;if(v){if(g.envMap.value=v,Ai.copy(w),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)Ai.y*=-1,Ai.z*=-1;g.envMapRotation.value.setFromMatrix4(N0.makeRotationFromEuler(Ai)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio}if(x.lightMap)g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,s(x.lightMap,g.lightMapTransform);if(x.aoMap)g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,s(x.aoMap,g.aoMapTransform)}function c(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map)g.map.value=x.map,s(x.map,g.mapTransform)}function h(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function u(g,x,A,v){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*A,g.scale.value=v*0.5,x.map)g.map.value=x.map,s(x.map,g.uvTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function d(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map)g.map.value=x.map,s(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function p(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,0.0001)}function m(g,x){if(x.gradientMap)g.gradientMap.value=x.gradientMap}function f(g,x){if(g.metalness.value=x.metalness,x.metalnessMap)g.metalnessMap.value=x.metalnessMap,s(x.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=x.roughness,x.roughnessMap)g.roughnessMap.value=x.roughnessMap,s(x.roughnessMap,g.roughnessMapTransform);if(x.envMap)g.envMapIntensity.value=x.envMapIntensity}function _(g,x,A){if(g.ior.value=x.ior,x.sheen>0){if(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)g.sheenColorMap.value=x.sheenColorMap,s(x.sheenColorMap,g.sheenColorMapTransform);if(x.sheenRoughnessMap)g.sheenRoughnessMap.value=x.sheenRoughnessMap,s(x.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)g.clearcoatMap.value=x.clearcoatMap,s(x.clearcoatMap,g.clearcoatMapTransform);if(x.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,s(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(g.clearcoatNormalMap.value=x.clearcoatNormalMap,s(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)g.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)g.dispersion.value=x.dispersion;if(x.iridescence>0){if(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)g.iridescenceMap.value=x.iridescenceMap,s(x.iridescenceMap,g.iridescenceMapTransform);if(x.iridescenceThicknessMap)g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,s(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(x.transmission>0){if(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap)g.transmissionMap.value=x.transmissionMap,s(x.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=x.thickness,x.thicknessMap)g.thicknessMap.value=x.thicknessMap,s(x.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)g.anisotropyMap.value=x.anisotropyMap,s(x.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap)g.specularColorMap.value=x.specularColorMap,s(x.specularColorMap,g.specularColorMapTransform);if(x.specularIntensityMap)g.specularIntensityMap.value=x.specularIntensityMap,s(x.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,x){if(x.matcap)g.matcap.value=x.matcap}function M(g,x){let A=n.get(x).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function D0(t,n,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,v){let w=v.program;o.uniformBlockBinding(A,w)}function d(A,v){let w=a[A.id];if(w===void 0)y(A),w=p(A),a[A.id]=w,A.addEventListener("dispose",g);let O=v.program;o.updateUBOMapping(A,O);let C=n.render.frame;if(l[A.id]!==C)f(A),l[A.id]=C}function p(A){let v=m();A.__bindingPointIndex=v;let w=t.createBuffer(),{__size:O,usage:C}=A;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,O,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function m(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let v=a[A.id],{uniforms:w,__cache:O}=A;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let C=0,P=w.length;C<P;C++){let W=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,E=W.length;T<E;T++){let D=W[T];if(_(D,C,T,O)===!0){let X=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],K=0;for(let ne=0;ne<J.length;ne++){let Q=J[ne],ce=M(Q);if(typeof Q==="number"||typeof Q==="boolean")D.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,X+K,D.__data);else if(Q.isMatrix3)D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0;else Q.toArray(D.__data,K),K+=ce.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,X,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(A,v,w,O){let C=A.value,P=v+"_"+w;if(O[P]===void 0){if(typeof C==="number"||typeof C==="boolean")O[P]=C;else O[P]=C.clone();return!0}else{let W=O[P];if(typeof C==="number"||typeof C==="boolean"){if(W!==C)return O[P]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function y(A){let v=A.uniforms,w=0,O=16;for(let P=0,W=v.length;P<W;P++){let T=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,D=T.length;E<D;E++){let X=T[E],J=Array.isArray(X.value)?X.value:[X.value];for(let K=0,ne=J.length;K<ne;K++){let Q=J[K],ce=M(Q),Z=w%O,be=Z%ce.boundary,Se=Z+be;if(w+=be,Se!==0&&O-Se<ce.storage)w+=O-Se;X.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=ce.storage}}}let C=w%O;if(C>0)w+=O-C;return A.__size=w,A.__cache={},this}function M(A){let v={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")v.boundary=4,v.storage=4;else if(A.isVector2)v.boundary=8,v.storage=8;else if(A.isVector3||A.isColor)v.boundary=16,v.storage=12;else if(A.isVector4)v.boundary=16,v.storage=16;else if(A.isMatrix3)v.boundary=48,v.storage=48;else if(A.isMatrix4)v.boundary=64,v.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return v}function g(A){let v=A.target;v.removeEventListener("dispose",g);let w=c.indexOf(v.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(a[v.id]),delete a[v.id],delete l[v.id]}function x(){for(let A in a)t.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:u,update:d,dispose:x}}class Ca{constructor(t={}){let{canvas:n=Hu(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=l;let _=new Uint32Array(4),y=new Int32Array(4),M=null,g=null,x=[],A=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let v=this,w=!1,O=0,C=0,P=null,W=-1,T=null,E=new Et,D=new Et,X=null,J=new We(0),K=0,{width:ne,height:Q}=n,ce=1,Z=null,be=null,Se=new Et(0,0,ne,Q),qe=new Et(0,0,ne,Q),tt=!1,U=new ao,V=!1,ye=!1,ue=new it,fe=new it,Be=new L,Ye=new Et,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ge(){return P===null?ce:1}let F=s;function Le(b,G){return n.getContext(b,G)}try{let b={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",te,!1),n.addEventListener("webglcontextcreationerror",Re,!1),F===null){if(F=Le("webgl2",b),F===null)if(Le("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let de,Ue,he,Je,ve,Ce,I,S,k,re,oe,ee,Ke,Me,Pe,Xe,xe,Fe,at,et,Oe,st,ct,Ft;function z(){if(de=new jp(F),de.init(),st=new P0(F,de),Ue=new qp(F,de,t,st),he=new w0(F,de),Ue.reverseDepthBuffer&&m)he.buffers.depth.setReversed(!0);Je=new tm(F),ve=new p0,Ce=new C0(F,de,he,ve,Ue,st,Je),I=new Kp(v),S=new Zp(v),k=new ad(F),ct=new Vp(F,k),re=new Qp(F,k,Je,ct),oe=new im(F,re,k,Je),at=new nm(F,Ue,Ce),Xe=new Yp(ve),ee=new f0(v,I,S,de,Ue,ct,Xe),Ke=new O0(v,ve),Me=new g0,Pe=new S0(de),Fe=new Wp(v,I,S,he,oe,f,h),xe=new T0(v,oe,Ue),Ft=new D0(F,Je,Ue,he),et=new Xp(F,de,Je),Oe=new em(F,de,Je),Je.programs=ee.programs,v.capabilities=Ue,v.extensions=de,v.properties=ve,v.renderLists=Me,v.shadowMap=xe,v.state=he,v.info=Je}z();let pe=new sh(v,F);this.xr=pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=de.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=de.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){if(b===void 0)return;ce=b,this.setSize(ne,Q,!1)},this.getSize=function(b){return b.set(ne,Q)},this.setSize=function(b,G,q=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ne=b,Q=G,n.width=Math.floor(b*ce),n.height=Math.floor(G*ce),q===!0)n.style.width=b+"px",n.style.height=G+"px";this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ne*ce,Q*ce).floor()},this.setDrawingBufferSize=function(b,G,q){ne=b,Q=G,ce=q,n.width=Math.floor(b*q),n.height=Math.floor(G*q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,G,q,Y){if(b.isVector4)Se.set(b.x,b.y,b.z,b.w);else Se.set(b,G,q,Y);he.viewport(E.copy(Se).multiplyScalar(ce).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,G,q,Y){if(b.isVector4)qe.set(b.x,b.y,b.z,b.w);else qe.set(b,G,q,Y);he.scissor(D.copy(qe).multiplyScalar(ce).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){he.setScissorTest(tt=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){be=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(b=!0,G=!0,q=!0){let Y=0;if(b){let H=!1;if(P!==null){let me=P.texture.format;H=me===1033||me===1031||me===1029}if(H){let me=P.texture.type,Ee=me===1009||me===1014||me===1012||me===1020||me===1017||me===1018,Ge=Fe.getClearColor(),ke=Fe.getClearAlpha(),{r:nt,g:rt,b:Ve}=Ge;if(Ee)_[0]=nt,_[1]=rt,_[2]=Ve,_[3]=ke,F.clearBufferuiv(F.COLOR,0,_);else y[0]=nt,y[1]=rt,y[2]=Ve,y[3]=ke,F.clearBufferiv(F.COLOR,0,y)}else Y|=F.COLOR_BUFFER_BIT}if(G)Y|=F.DEPTH_BUFFER_BIT;if(q)Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",te,!1),n.removeEventListener("webglcontextcreationerror",Re,!1),Me.dispose(),Pe.dispose(),ve.dispose(),I.dispose(),S.dispose(),oe.dispose(),ct.dispose(),Ft.dispose(),ee.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",an),pe.removeEventListener("sessionend",bs),Pn.stop()};function ie(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=Je.autoReset,G=xe.enabled,q=xe.autoUpdate,Y=xe.needsUpdate,H=xe.type;z(),Je.autoReset=b,xe.enabled=G,xe.autoUpdate=q,xe.needsUpdate=Y,xe.type=H}function Re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ae(b){let G=b.target;G.removeEventListener("dispose",Ae),ot(G)}function ot(b){Bt(b),ve.remove(b)}function Bt(b){let G=ve.get(b).programs;if(G!==void 0){if(G.forEach(function(q){ee.releaseProgram(q)}),b.isShaderMaterial)ee.releaseShaderCache(b)}}this.renderBufferDirect=function(b,G,q,Y,H,me){if(G===null)G=De;let Ee=H.isMesh&&H.matrixWorld.determinant()<0,Ge=xi(b,G,q,Y,H);he.setMaterial(Y,Ee);let ke=q.index,nt=1;if(Y.wireframe===!0){if(ke=re.getWireframeAttribute(q),ke===void 0)return;nt=2}let rt=q.drawRange,Ve=q.attributes.position,mt=rt.start*nt,St=(rt.start+rt.count)*nt;if(me!==null)mt=Math.max(mt,me.start*nt),St=Math.min(St,(me.start+me.count)*nt);if(ke!==null)mt=Math.max(mt,0),St=Math.min(St,ke.count);else if(Ve!==void 0&&Ve!==null)mt=Math.max(mt,0),St=Math.min(St,Ve.count);let Rt=St-mt;if(Rt<0||Rt===1/0)return;ct.setup(H,Y,Ge,q,ke);let jt,je=et;if(ke!==null)jt=k.get(ke),je=Oe,je.setIndex(jt);if(H.isMesh)if(Y.wireframe===!0)he.setLineWidth(Y.wireframeLinewidth*ge()),je.setMode(F.LINES);else je.setMode(F.TRIANGLES);else if(H.isLine){let Ie=Y.linewidth;if(Ie===void 0)Ie=1;if(he.setLineWidth(Ie*ge()),H.isLineSegments)je.setMode(F.LINES);else if(H.isLineLoop)je.setMode(F.LINE_LOOP);else je.setMode(F.LINE_STRIP)}else if(H.isPoints)je.setMode(F.POINTS);else if(H.isSprite)je.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)je.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(!de.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ie,_multiDrawCounts:Qt,_multiDrawCount:vt}=H,ln=ke?k.get(ke).bytesPerElement:1,en=ve.get(Y).currentProgram.getUniforms();for(let nn=0;nn<vt;nn++)en.setValue(F,"_gl_DrawID",nn),je.render(Ie[nn]/ln,Qt[nn])}else je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)je.renderInstances(mt,Rt,H.count);else if(q.isInstancedBufferGeometry){let Ie=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Qt=Math.min(q.instanceCount,Ie);je.renderInstances(mt,Rt,Qt)}else je.render(mt,Rt)};function Wt(b,G,q){if(b.transparent===!0&&b.side===2&&b.forceSinglePass===!1)b.side=1,b.needsUpdate=!0,In(b,G,q),b.side=0,b.needsUpdate=!0,In(b,G,q),b.side=2;else In(b,G,q)}this.compile=function(b,G,q=null){if(q===null)q=b;if(g=Pe.get(q),g.init(G),A.push(g),q.traverseVisible(function(H){if(H.isLight&&H.layers.test(G.layers)){if(g.pushLight(H),H.castShadow)g.pushShadow(H)}}),b!==q)b.traverseVisible(function(H){if(H.isLight&&H.layers.test(G.layers)){if(g.pushLight(H),H.castShadow)g.pushShadow(H)}});g.setupLights();let Y=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){let Ge=me[Ee];Wt(Ge,q,H),Y.add(Ge)}else Wt(me,q,H),Y.add(me)}),A.pop(),g=null,Y},this.compileAsync=function(b,G,q=null){let Y=this.compile(b,G,q);return new Promise((H)=>{function me(){if(Y.forEach(function(Ee){if(ve.get(Ee).currentProgram.isReady())Y.delete(Ee)}),Y.size===0){H(b);return}setTimeout(me,10)}if(de.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let Mt=null;function Sn(b){if(Mt)Mt(b)}function an(){Pn.stop()}function bs(){Pn.start()}let Pn=new Vc;if(Pn.setAnimationLoop(Sn),typeof self<"u")Pn.setContext(self);this.setAnimationLoop=function(b){Mt=b,pe.setAnimationLoop(b),b===null?Pn.stop():Pn.start()},pe.addEventListener("sessionstart",an),pe.addEventListener("sessionend",bs),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(G.parent===null&&G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(pe.enabled===!0&&pe.isPresenting===!0){if(pe.cameraAutoUpdate===!0)pe.updateCamera(G);G=pe.getCamera()}if(b.isScene===!0)b.onBeforeRender(v,b,G,P);if(g=Pe.get(b,A.length),g.init(G),A.push(g),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U.setFromProjectionMatrix(fe),ye=this.localClippingEnabled,V=Xe.init(this.clippingPlanes,ye),M=Me.get(b,x.length),M.init(),x.push(M),pe.enabled===!0&&pe.isPresenting===!0){let me=v.xr.getDepthSensingMesh();if(me!==null)Wi(me,G,-1/0,v.sortObjects)}if(Wi(b,G,0,v.sortObjects),M.finish(),v.sortObjects===!0)M.sort(Z,be);if(j=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,j)Fe.addToRenderList(M,b);if(this.info.render.frame++,V===!0)Xe.beginShadows();let q=g.state.shadowsArray;if(xe.render(q,b,G),V===!0)Xe.endShadows();if(this.info.autoReset===!0)this.info.reset();let Y=M.opaque,H=M.transmissive;if(g.setupLights(),G.isArrayCamera){let me=G.cameras;if(H.length>0)for(let Ee=0,Ge=me.length;Ee<Ge;Ee++){let ke=me[Ee];wt(Y,H,b,ke)}if(j)Fe.render(b);for(let Ee=0,Ge=me.length;Ee<Ge;Ee++){let ke=me[Ee];Vi(M,b,ke,ke.viewport)}}else{if(H.length>0)wt(Y,H,b,G);if(j)Fe.render(b);Vi(M,b,G)}if(P!==null)Ce.updateMultisampleRenderTarget(P),Ce.updateRenderTargetMipmap(P);if(b.isScene===!0)b.onAfterRender(v,b,G);if(ct.resetDefaultState(),W=-1,T=null,A.pop(),A.length>0){if(g=A[A.length-1],V===!0)Xe.setGlobalState(v.clippingPlanes,g.state.camera)}else g=null;if(x.pop(),x.length>0)M=x[x.length-1];else M=null};function Wi(b,G,q,Y){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(G)}else if(b.isLight){if(g.pushLight(b),b.castShadow)g.pushShadow(b)}else if(b.isSprite){if(!b.frustumCulled||U.intersectsSprite(b)){if(Y)Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(fe);let Ee=oe.update(b),Ge=b.material;if(Ge.visible)M.push(b,Ee,Ge,q,Ye.z,null)}}else if(b.isMesh||b.isLine||b.isPoints){if(!b.frustumCulled||U.intersectsObject(b)){let Ee=oe.update(b),Ge=b.material;if(Y){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Ye.copy(b.boundingSphere.center)}else{if(Ee.boundingSphere===null)Ee.computeBoundingSphere();Ye.copy(Ee.boundingSphere.center)}Ye.applyMatrix4(b.matrixWorld).applyMatrix4(fe)}if(Array.isArray(Ge)){let ke=Ee.groups;for(let nt=0,rt=ke.length;nt<rt;nt++){let Ve=ke[nt],mt=Ge[Ve.materialIndex];if(mt&&mt.visible)M.push(b,Ee,mt,q,Ye.z,Ve)}}else if(Ge.visible)M.push(b,Ee,Ge,q,Ye.z,null)}}}let me=b.children;for(let Ee=0,Ge=me.length;Ee<Ge;Ee++)Wi(me[Ee],G,q,Y)}function Vi(b,G,q,Y){let{opaque:H,transmissive:me,transparent:Ee}=b;if(g.setupLightsView(q),V===!0)Xe.setGlobalState(v.clippingPlanes,q);if(Y)he.viewport(E.copy(Y));if(H.length>0)Vn(H,G,q);if(me.length>0)Vn(me,G,q);if(Ee.length>0)Vn(Ee,G,q);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function wt(b,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[Y.id]===void 0)g.state.transmissionRenderTarget[Y.id]=new ui(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace});let me=g.state.transmissionRenderTarget[Y.id],Ee=Y.viewport||E;me.setSize(Ee.z,Ee.w);let Ge=v.getRenderTarget();if(v.setRenderTarget(me),v.getClearColor(J),K=v.getClearAlpha(),K<1)v.setClearColor(16777215,0.5);if(v.clear(),j)Fe.render(q);let ke=v.toneMapping;v.toneMapping=0;let nt=Y.viewport;if(Y.viewport!==void 0)Y.viewport=void 0;if(g.setupLightsView(Y),V===!0)Xe.setGlobalState(v.clippingPlanes,Y);if(Vn(b,q,Y),Ce.updateMultisampleRenderTarget(me),Ce.updateRenderTargetMipmap(me),de.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Ve=0,mt=G.length;Ve<mt;Ve++){let St=G[Ve],{object:Rt,geometry:jt,material:je,group:Ie}=St;if(je.side===2&&Rt.layers.test(Y.layers)){let Qt=je.side;je.side=1,je.needsUpdate=!0,Es(Rt,q,Y,jt,je,Ie),je.side=Qt,je.needsUpdate=!0,rt=!0}}if(rt===!0)Ce.updateMultisampleRenderTarget(me),Ce.updateRenderTargetMipmap(me)}if(v.setRenderTarget(Ge),v.setClearColor(J,K),nt!==void 0)Y.viewport=nt;v.toneMapping=ke}function Vn(b,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let H=0,me=b.length;H<me;H++){let Ee=b[H],{object:Ge,geometry:ke}=Ee,nt=Y===null?Ee.material:Y,rt=Ee.group;if(Ge.layers.test(q.layers))Es(Ge,G,q,ke,nt,rt)}}function Es(b,G,q,Y,H,me){if(b.onBeforeRender(v,G,q,Y,H,me),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(v,G,q,Y,b,me),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1)H.side=1,H.needsUpdate=!0,v.renderBufferDirect(q,G,Y,H,b,me),H.side=0,H.needsUpdate=!0,v.renderBufferDirect(q,G,Y,H,b,me),H.side=2;else v.renderBufferDirect(q,G,Y,H,b,me);b.onAfterRender(v,G,q,Y,H,me)}function In(b,G,q){if(G.isScene!==!0)G=De;let Y=ve.get(b),H=g.state.lights,me=g.state.shadowsArray,Ee=H.state.version,Ge=ee.getParameters(b,H.state,me,G,q),ke=ee.getProgramCacheKey(Ge),nt=Y.programs;if(Y.environment=b.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(b.isMeshStandardMaterial?S:I).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,nt===void 0)b.addEventListener("dispose",Ae),nt=new Map,Y.programs=nt;let rt=nt.get(ke);if(rt!==void 0){if(Y.currentProgram===rt&&Y.lightsStateVersion===Ee)return Ts(b,Ge),rt}else Ge.uniforms=ee.getUniforms(b),b.onBeforeCompile(Ge,v),rt=ee.acquireProgram(Ge,ke),nt.set(ke,rt),Y.uniforms=Ge.uniforms;let Ve=Y.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Ve.clippingPlanes=Xe.uniform;if(Ts(b,Ge),Y.needsLights=As(b),Y.lightsStateVersion=Ee,Y.needsLights)Ve.ambientLightColor.value=H.state.ambient,Ve.lightProbe.value=H.state.probe,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.directionalShadowMap.value=H.state.directionalShadowMap,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotShadowMap.value=H.state.spotShadowMap,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMap.value=H.state.pointShadowMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix;return Y.currentProgram=rt,Y.uniformsList=null,rt}function Xi(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=Xs.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Ts(b,G){let q=ve.get(b);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function xi(b,G,q,Y,H){if(G.isScene!==!0)G=De;Ce.resetTextureUnits();let me=G.fog,Ee=Y.isMeshStandardMaterial?G.environment:null,Ge=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",ke=(Y.isMeshStandardMaterial?S:I).get(Y.envMap||Ee),nt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,rt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,St=!!q.morphAttributes.color,Rt=0;if(Y.toneMapped){if(P===null||P.isXRRenderTarget===!0)Rt=v.toneMapping}let jt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,je=jt!==void 0?jt.length:0,Ie=ve.get(Y),Qt=g.state.lights;if(V===!0){if(ye===!0||b!==T){let Ht=b===T&&Y.id===W;Xe.setState(Y,b,Ht)}}let vt=!1;if(Y.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==Qt.state.version)vt=!0;else if(Ie.outputColorSpace!==Ge)vt=!0;else if(H.isBatchedMesh&&Ie.batching===!1)vt=!0;else if(!H.isBatchedMesh&&Ie.batching===!0)vt=!0;else if(H.isBatchedMesh&&Ie.batchingColor===!0&&H.colorTexture===null)vt=!0;else if(H.isBatchedMesh&&Ie.batchingColor===!1&&H.colorTexture!==null)vt=!0;else if(H.isInstancedMesh&&Ie.instancing===!1)vt=!0;else if(!H.isInstancedMesh&&Ie.instancing===!0)vt=!0;else if(H.isSkinnedMesh&&Ie.skinning===!1)vt=!0;else if(!H.isSkinnedMesh&&Ie.skinning===!0)vt=!0;else if(H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null)vt=!0;else if(H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null)vt=!0;else if(H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null)vt=!0;else if(H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null)vt=!0;else if(Ie.envMap!==ke)vt=!0;else if(Y.fog===!0&&Ie.fog!==me)vt=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Xe.numPlanes||Ie.numIntersection!==Xe.numIntersection))vt=!0;else if(Ie.vertexAlphas!==nt)vt=!0;else if(Ie.vertexTangents!==rt)vt=!0;else if(Ie.morphTargets!==Ve)vt=!0;else if(Ie.morphNormals!==mt)vt=!0;else if(Ie.morphColors!==St)vt=!0;else if(Ie.toneMapping!==Rt)vt=!0;else if(Ie.morphTargetsCount!==je)vt=!0}else vt=!0,Ie.__version=Y.version;let ln=Ie.currentProgram;if(vt===!0)ln=In(Y,G,H);let en=!1,nn=!1,Xn=!1,It=ln.getUniforms(),bn=Ie.uniforms;if(he.useProgram(ln.program))en=!0,nn=!0,Xn=!0;if(Y.id!==W)W=Y.id,nn=!0;if(en||T!==b){if(he.buffers.depth.getReversed())ue.copy(b.projectionMatrix),Gu(ue),ku(ue),It.setValue(F,"projectionMatrix",ue);else It.setValue(F,"projectionMatrix",b.projectionMatrix);It.setValue(F,"viewMatrix",b.matrixWorldInverse);let qn=It.map.cameraPosition;if(qn!==void 0)qn.setValue(F,Be.setFromMatrixPosition(b.matrixWorld));if(Ue.logarithmicDepthBuffer)It.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)It.setValue(F,"isOrthographic",b.isOrthographicCamera===!0);if(T!==b)T=b,nn=!0,Xn=!0}if(H.isSkinnedMesh){It.setOptional(F,H,"bindMatrix"),It.setOptional(F,H,"bindMatrixInverse");let Ht=H.skeleton;if(Ht){if(Ht.boneTexture===null)Ht.computeBoneTexture();It.setValue(F,"boneTexture",Ht.boneTexture,Ce)}}if(H.isBatchedMesh){if(It.setOptional(F,H,"batchingTexture"),It.setValue(F,"batchingTexture",H._matricesTexture,Ce),It.setOptional(F,H,"batchingIdTexture"),It.setValue(F,"batchingIdTexture",H._indirectTexture,Ce),It.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null)It.setValue(F,"batchingColorTexture",H._colorsTexture,Ce)}let ti=q.morphAttributes;if(ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)at.update(H,q,ln);if(nn||Ie.receiveShadow!==H.receiveShadow)Ie.receiveShadow=H.receiveShadow,It.setValue(F,"receiveShadow",H.receiveShadow);if(Y.isMeshGouraudMaterial&&Y.envMap!==null)bn.envMap.value=ke,bn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1;if(Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null)bn.envMapIntensity.value=G.environmentIntensity;if(nn){if(It.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights)gr(bn,Xn);if(me&&Y.fog===!0)Ke.refreshFogUniforms(bn,me);Ke.refreshMaterialUniforms(bn,Y,ce,Q,g.state.transmissionRenderTarget[b.id]),Xs.upload(F,Xi(Ie),bn,Ce)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0)Xs.upload(F,Xi(Ie),bn,Ce),Y.uniformsNeedUpdate=!1;if(Y.isSpriteMaterial)It.setValue(F,"center",H.center);if(It.setValue(F,"modelViewMatrix",H.modelViewMatrix),It.setValue(F,"normalMatrix",H.normalMatrix),It.setValue(F,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Ht=Y.uniformsGroups;for(let qn=0,dn=Ht.length;qn<dn;qn++){let qi=Ht[qn];Ft.update(qi,ln),Ft.bind(qi,ln)}}return ln}function gr(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function As(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}if(this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,G,q){ve.get(b.texture).__webglTexture=G,ve.get(b.depthTexture).__webglTexture=q;let Y=ve.get(b);if(Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,!Y.__autoAllocateDepthBuffer){if(de.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(b,G){let q=ve.get(b);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,q=0){P=b,O=G,C=q;let Y=!0,H=null,me=!1,Ee=!1;if(b){let ke=ve.get(b);if(ke.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(b);else if(ke.__hasExternalTextures)Ce.rebindTextures(b,ve.get(b.texture).__webglTexture,ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ve=b.depthTexture;if(ke.__boundDepthTexture!==Ve){if(Ve!==null&&ve.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(b)}}let nt=b.texture;if(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)Ee=!0;let rt=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(rt[G]))H=rt[G][q];else H=rt[G];me=!0}else if(b.samples>0&&Ce.useMultisampledRTT(b)===!1)H=ve.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(rt))H=rt[q];else H=rt;E.copy(b.viewport),D.copy(b.scissor),X=b.scissorTest}else E.copy(Se).multiplyScalar(ce).floor(),D.copy(qe).multiplyScalar(ce).floor(),X=tt;if(he.bindFramebuffer(F.FRAMEBUFFER,H)&&Y)he.drawBuffers(b,H);if(he.viewport(E),he.scissor(D),he.setScissorTest(X),me){let ke=ve.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,ke.__webglTexture,q)}else if(Ee){let ke=ve.get(b.texture),nt=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.__webglTexture,q||0,nt)}W=-1},this.readRenderTargetPixels=function(b,G,q,Y,H,me,Ee){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0)Ge=Ge[Ee];if(Ge){he.bindFramebuffer(F.FRAMEBUFFER,Ge);try{let ke=b.texture,{format:nt,type:rt}=ke;if(!Ue.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(G>=0&&G<=b.width-Y&&(q>=0&&q<=b.height-H))F.readPixels(G,q,Y,H,st.convert(nt),st.convert(rt),me)}finally{let ke=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,G,q,Y,H,me,Ee){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0)Ge=Ge[Ee];if(Ge){let ke=b.texture,{format:nt,type:rt}=ke;if(!Ue.textureFormatReadable(nt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(rt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-Y&&(q>=0&&q<=b.height-H)){he.bindFramebuffer(F.FRAMEBUFFER,Ge);let Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(G,q,Y,H,st.convert(nt),st.convert(rt),0);let mt=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,mt);let St=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zu(F,St,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.deleteBuffer(Ve),F.deleteSync(St),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,q=0){if(b.isTexture!==!0)Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1];let Y=Math.pow(2,-q),H=Math.floor(b.image.width*Y),me=Math.floor(b.image.height*Y),Ee=G!==null?G.x:0,Ge=G!==null?G.y:0;Ce.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ee,Ge,H,me),he.unbindTexture()},this.copyTextureToTexture=function(b,G,q=null,Y=null,H=0){if(b.isTexture!==!0)Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],G=arguments[2],H=arguments[3]||0,q=null;let me,Ee,Ge,ke,nt,rt,Ve,mt,St,Rt=b.isCompressedTexture?b.mipmaps[H]:b.image;if(q!==null)me=q.max.x-q.min.x,Ee=q.max.y-q.min.y,Ge=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,nt=q.min.y,rt=q.isBox3?q.min.z:0;else me=Rt.width,Ee=Rt.height,Ge=Rt.depth||1,ke=0,nt=0,rt=0;if(Y!==null)Ve=Y.x,mt=Y.y,St=Y.z;else Ve=0,mt=0,St=0;let jt=st.convert(G.format),je=st.convert(G.type),Ie;if(G.isData3DTexture)Ce.setTexture3D(G,0),Ie=F.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Ce.setTexture2DArray(G,0),Ie=F.TEXTURE_2D_ARRAY;else Ce.setTexture2D(G,0),Ie=F.TEXTURE_2D;F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Qt=F.getParameter(F.UNPACK_ROW_LENGTH),vt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ln=F.getParameter(F.UNPACK_SKIP_PIXELS),en=F.getParameter(F.UNPACK_SKIP_ROWS),nn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,nt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);let Xn=b.isDataArrayTexture||b.isData3DTexture,It=G.isDataArrayTexture||G.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let bn=ve.get(b),ti=ve.get(G),Ht=ve.get(bn.__renderTarget),qn=ve.get(ti.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Ht.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let dn=0;dn<Ge;dn++){if(Xn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(b).__webglTexture,H,rt+dn);if(b.isDepthTexture){if(It)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,H,St+dn);F.blitFramebuffer(ke,nt,me,Ee,Ve,mt,me,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST)}else if(It)F.copyTexSubImage3D(Ie,H,Ve,mt,St+dn,ke,nt,me,Ee);else F.copyTexSubImage2D(Ie,H,Ve,mt,St+dn,ke,nt,me,Ee)}he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(It)if(b.isDataTexture||b.isData3DTexture)F.texSubImage3D(Ie,H,Ve,mt,St,me,Ee,Ge,jt,je,Rt.data);else if(G.isCompressedArrayTexture)F.compressedTexSubImage3D(Ie,H,Ve,mt,St,me,Ee,Ge,jt,Rt.data);else F.texSubImage3D(Ie,H,Ve,mt,St,me,Ee,Ge,jt,je,Rt);else if(b.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,H,Ve,mt,me,Ee,jt,je,Rt.data);else if(b.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,H,Ve,mt,Rt.width,Rt.height,jt,Rt.data);else F.texSubImage2D(F.TEXTURE_2D,H,Ve,mt,me,Ee,jt,je,Rt);if(F.pixelStorei(F.UNPACK_ROW_LENGTH,Qt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,en),F.pixelStorei(F.UNPACK_SKIP_IMAGES,nn),H===0&&G.generateMipmaps)F.generateMipmap(Ie);he.unbindTexture()},this.copyTextureToTexture3D=function(b,G,q=null,Y=null,H=0){if(b.isTexture!==!0)Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],G=arguments[3],H=arguments[4]||0;return Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,q,Y,H)},this.initRenderTarget=function(b){if(ve.get(b).__webglFramebuffer===void 0)Ce.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Ce.setTextureCube(b,0);else if(b.isData3DTexture)Ce.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Ce.setTexture2DArray(b,0);else Ce.setTexture2D(b,0);he.unbindTexture()},this.resetState=function(){O=0,C=0,P=null,he.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=gt._getDrawingBufferColorSpace(t),n.unpackColorSpace=gt._getUnpackColorSpace()}}class co{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new We(t),this.near=n,this.far=s}clone(){return new co(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ir extends Lt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class sr{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,s){t*=this.stride,s*=n.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=n.array[s+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=An();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=An();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var cn=new L;class Ci{constructor(t,n,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,s=this.data.count;n<s;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix4(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)cn.fromBufferAttribute(this,n),cn.applyNormalMatrix(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)cn.fromBufferAttribute(this,n),cn.transformDirection(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}getComponent(t,n){let s=this.array[t*this.data.stride+this.offset+n];if(this.normalized)s=On(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=Pt(s,this.array);return this.data.array[t*this.data.stride+this.offset+n]=s,this}setX(t,n){if(this.normalized)n=Pt(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=Pt(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=Pt(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=Pt(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=On(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=On(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=On(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=On(n,this.array);return n}setXY(t,n,s){if(t=t*this.data.stride+this.offset,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this}setXYZ(t,n,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array),a=Pt(a,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return new Ut(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Ci(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class rr extends vn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var as,Ns=new L,ls=new L,cs=new L,hs=new le,Os=new le,rh=new it,zr=new L,Ds=new L,Gr=new L,tc=new le,ia=new le,nc=new le;class or extends Lt{constructor(t=new rr){super();if(this.isSprite=!0,this.type="Sprite",as===void 0){as=new Dt;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new sr(n,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Ci(s,3,0,!1)),as.setAttribute("uv",new Ci(s,2,3,!1))}this.geometry=as,this.material=t,this.center=new le(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ls.setFromMatrixScale(this.matrixWorld),rh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ls.multiplyScalar(-cs.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;kr(zr.set(-0.5,-0.5,0),cs,l,ls,o,a),kr(Ds.set(0.5,-0.5,0),cs,l,ls,o,a),kr(Gr.set(0.5,0.5,0),cs,l,ls,o,a),tc.set(0,0),ia.set(1,0),nc.set(1,1);let c=t.ray.intersectTriangle(zr,Ds,Gr,!1,Ns);if(c===null){if(kr(Ds.set(-0.5,0.5,0),cs,l,ls,o,a),ia.set(0,1),c=t.ray.intersectTriangle(zr,Gr,Ds,!1,Ns),c===null)return}let h=t.ray.origin.distanceTo(Ns);if(h<t.near||h>t.far)return;n.push({distance:h,point:Ns.clone(),uv:Tn.getInterpolation(Ns,zr,Ds,Gr,tc,ia,nc,new le),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function kr(t,n,s,o,a,l){if(hs.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)Os.x=l*hs.x-a*hs.y,Os.y=a*hs.x+l*hs.y;else Os.copy(hs);t.copy(n),t.x+=Os.x,t.y+=Os.y,t.applyMatrix4(rh)}var ic=new L,sc=new Et,rc=new Et,U0=new L,oc=new it,Wr=new L,sa=new Rn,ac=new it,ra=new tr;class Pa extends _e{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new fn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Wr),this.boundingBox.expandByPoint(Wr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Rn;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Wr),this.boundingSphere.expandByPoint(Wr)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(sa.copy(this.boundingSphere),sa.applyMatrix4(o),t.ray.intersectsSphere(sa)===!1)return;if(ac.copy(o).invert(),ra.copy(t.ray).applyMatrix4(ac),this.boundingBox!==null){if(ra.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,ra)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Et,n=this.geometry.attributes.skinWeight;for(let s=0,o=n.count;s<o;s++){t.fromBufferAttribute(n,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);n.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let s=this.skeleton,o=this.geometry;sc.fromBufferAttribute(o.attributes.skinIndex,t),rc.fromBufferAttribute(o.attributes.skinWeight,t),ic.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let a=0;a<4;a++){let l=rc.getComponent(a);if(l!==0){let c=sc.getComponent(a);oc.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),n.addScaledVector(U0.copy(ic).applyMatrix4(oc),l)}}return n.applyMatrix4(this.bindMatrixInverse)}}class ho extends Lt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Ia extends Xt{constructor(t=null,n=1,s=1,o,a,l,c,h,u=1003,d=1003,p,m){super(null,l,c,h,u,d,o,a,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var lc=new it,B0=new it;class uo{constructor(t=[],n=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let s=new it;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,n=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:B0;lc.multiplyMatrices(c,n[a]),lc.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new uo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let s=new Ia(n,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=s,this}getBoneByName(t){for(let n=0,s=this.bones.length;n<s;n++){let o=this.bones[n];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=n[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new ho;this.bones.push(l),this.boneInverses.push(new it().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,s=this.boneInverses;for(let o=0,a=n.length;o<a;o++){let l=n[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class _s extends Ut{constructor(t,n,s,o=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var us=new it,cc=new it,Vr=[],hc=new fn,H0=new it,Us=new _e,Bs=new Rn;class kn extends _e{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,H0)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new fn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,us),hc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(hc)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Rn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,us),Bs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Bs)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,n){let s=this.matrixWorld,o=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Bs.copy(this.boundingSphere),Bs.applyMatrix4(s),t.ray.intersectsSphere(Bs)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,us),cc.multiplyMatrices(s,us),Us.matrixWorld=cc,Us.raycast(t,Vr);for(let l=0,c=Vr.length;l<c;l++){let h=Vr[l];h.instanceId=a,h.object=this,n.push(h)}Vr.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Ia(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class fo extends vn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var eo=new L,to=new L,uc=new it,Hs=new tr,Xr=new Rn,oa=new L,dc=new L;class ar extends Lt{constructor(t=new Dt,n=new fo){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[0];for(let o=1,a=n.count;o<a;o++)eo.fromBufferAttribute(n,o-1),to.fromBufferAttribute(n,o),s[o]=s[o-1],s[o]+=eo.distanceTo(to);t.setAttribute("lineDistance",new bt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Xr.copy(s.boundingSphere),Xr.applyMatrix4(o),Xr.radius+=a,t.ray.intersectsSphere(Xr)===!1)return;uc.copy(o).invert(),Hs.copy(t.ray).applyMatrix4(uc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let f=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let y=f,M=_-1;y<M;y+=u){let g=d.getX(y),x=d.getX(y+1),A=qr(this,t,Hs,h,g,x);if(A)n.push(A)}if(this.isLineLoop){let y=d.getX(_-1),M=d.getX(f),g=qr(this,t,Hs,h,y,M);if(g)n.push(g)}}else{let f=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let y=f,M=_-1;y<M;y+=u){let g=qr(this,t,Hs,h,y,y+1);if(g)n.push(g)}if(this.isLineLoop){let y=qr(this,t,Hs,h,_-1,f);if(y)n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function qr(t,n,s,o,a,l){let c=t.geometry.attributes.position;if(eo.fromBufferAttribute(c,a),to.fromBufferAttribute(c,l),s.distanceSqToSegment(eo,to,oa,dc)>o)return;oa.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(oa);if(u<n.near||u>n.far)return;return{distance:u,point:dc.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var fc=new L,pc=new L;class La extends ar{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[];for(let o=0,a=n.count;o<a;o+=2)fc.fromBufferAttribute(n,o),pc.fromBufferAttribute(n,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+fc.distanceTo(pc);t.setAttribute("lineDistance",new bt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fa extends ar{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class Fi extends vn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var mc=new it,fa=new tr,Yr=new Rn,Kr=new L;class Ni extends Lt{constructor(t=new Dt,n=new Fi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Yr.copy(s.boundingSphere),Yr.applyMatrix4(o),Yr.radius+=a,t.ray.intersectsSphere(Yr)===!1)return;mc.copy(o).invert(),fa.copy(t.ray).applyMatrix4(mc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,p=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),f=Math.min(u.count,l.start+l.count);for(let _=m,y=f;_<y;_++){let M=u.getX(_);Kr.fromBufferAttribute(p,M),gc(Kr,M,h,o,t,n,this)}}else{let m=Math.max(0,l.start),f=Math.min(p.count,l.start+l.count);for(let _=m,y=f;_<y;_++)Kr.fromBufferAttribute(p,_),gc(Kr,_,h,o,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function gc(t,n,s,o,a,l,c){let h=fa.distanceSqToPoint(t);if(h<s){let u=new L;fa.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class lr extends Xt{constructor(t,n,s,o,a,l,c,h,u){super(t,n,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let s=this.getUtoTmapping(t);return this.getPoint(s,n)}getPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));return n}getSpacedPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPointAt(s/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],s,o=this.getPoint(0),a=0;n.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),n.push(a),o=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let s=this.getLengths(),o=0,a=s.length,l;if(n)l=n;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,f=(l-d)/m;return(o+f)/(a-1)}getTangent(t,n){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=n||(l.isVector2?new le:new L);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,n){let s=this.getUtoTmapping(t);return this.getTangent(s,n)}computeFrenetFrames(t,n){let s=new L,o=[],a=[],l=[],c=new L,h=new it;for(let f=0;f<=t;f++){let _=f/t;o[f]=this.getTangentAt(_,new L)}a[0]=new L,l[0]=new L;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),p=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(p<=u)u=p,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),l[f]=l[f-1].clone(),c.crossVectors(o[f-1],o[f]),c.length()>Number.EPSILON){c.normalize();let _=Math.acos(Kt(o[f-1].dot(o[f]),-1,1));a[f].applyMatrix4(h.makeRotationAxis(c,_))}l[f].crossVectors(o[f],a[f])}if(n===!0){let f=Math.acos(Kt(a[0].dot(a[t]),-1,1));if(f/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)f=-f;for(let _=1;_<=t;_++)a[_].applyMatrix4(h.makeRotationAxis(o[_],f*_)),l[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class po extends Un{constructor(t=0,n=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new le){let s=n,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,f=u-this.aY;h=m*d-f*p+this.aX,u=m*p+f*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class oh extends po{constructor(t,n,s,o,a,l){super(t,n,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Na(){let t=0,n=0,s=0,o=0;function a(l,c,h,u){t=l,n=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,p,m){let f=(c-l)/d-(h-l)/(d+p)+(h-c)/p,_=(h-c)/p-(u-c)/(p+m)+(u-h)/m;f*=p,_*=p,a(c,h,f,_)},calc:function(l){let c=l*l,h=c*l;return t+n*l+s*c+o*h}}}var Jr=new L,aa=new Na,la=new Na,ca=new Na;class mo extends Un{constructor(t=[],n=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=s,this.tension=o}getPoint(t,n=new L){let s=n,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else Jr.subVectors(o[0],o[1]).add(o[0]),u=Jr;let p=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else Jr.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=Jr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,_=Math.pow(u.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(m),f),M=Math.pow(m.distanceToSquared(d),f);if(y<0.0001)y=1;if(_<0.0001)_=y;if(M<0.0001)M=y;aa.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,_,y,M),la.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,_,y,M),ca.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,_,y,M)}else if(this.curveType==="catmullrom")aa.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),la.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),ca.initCatmullRom(u.z,p.z,m.z,d.z,this.tension);return s.set(aa.calc(h),la.calc(h),ca.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new L().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _c(t,n,s,o,a){let l=(o-n)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function z0(t,n){let s=1-t;return s*s*n}function G0(t,n){return 2*(1-t)*t*n}function k0(t,n){return t*t*n}function qs(t,n,s,o){return z0(t,n)+G0(t,s)+k0(t,o)}function W0(t,n){let s=1-t;return s*s*s*n}function V0(t,n){let s=1-t;return 3*s*s*t*n}function X0(t,n){return 3*(1-t)*t*t*n}function q0(t,n){return t*t*t*n}function Ys(t,n,s,o,a){return W0(t,n)+V0(t,s)+X0(t,o)+q0(t,a)}class Oa extends Un{constructor(t=new le,n=new le,s=new le,o=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Ys(t,o.x,a.x,l.x,c.x),Ys(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ah extends Un{constructor(t=new L,n=new L,s=new L,o=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new L){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Ys(t,o.x,a.x,l.x,c.x),Ys(t,o.y,a.y,l.y,c.y),Ys(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Da extends Un{constructor(t=new le,n=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new le){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Un{constructor(t=new L,n=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new L){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ua extends Un{constructor(t=new le,n=new le,s=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(qs(t,o.x,a.x,l.x),qs(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ba extends Un{constructor(t=new L,n=new L,s=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new L){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(qs(t,o.x,a.x,l.x),qs(t,o.y,a.y,l.y),qs(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ha extends Un{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new le){let s=n,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(_c(c,h.x,u.x,d.x,p.x),_c(c,h.y,u.y,d.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new le().fromArray(o))}return this}}var no=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:mo,CubicBezierCurve:Oa,CubicBezierCurve3:ah,EllipseCurve:po,LineCurve:Da,LineCurve3:lh,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Ba,SplineCurve:Ha});class ch extends Un{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[s](n,t))}return this}getPoint(t,n){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let s=0,o=this.curves.length;s<o;s++)n+=this.curves[s].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;n.push(d),s=d}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,s=this.curves.length;n<s;n++){let o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(new no[o.type]().fromJSON(o))}return this}}class io extends ch{constructor(t){super();if(this.type="Path",this.currentPoint=new le,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,s=t.length;n<s;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let s=new Da(this.currentPoint.clone(),new le(t,n));return this.curves.push(s),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,s,o){let a=new Ua(this.currentPoint.clone(),new le(t,n),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,n,s,o,a,l){let c=new Oa(this.currentPoint.clone(),new le(t,n),new le(s,o),new le(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),s=new Ha(n);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,s,o,a,l),this}absarc(t,n,s,o,a,l){return this.absellipse(t,n,s,s,o,a,l),this}ellipse(t,n,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,s,o,a,l,c,h),this}absellipse(t,n,s,o,a,l,c,h){let u=new po(t,n,s,o,a,l,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cr extends Dt{constructor(t=[new le(0,-0.5),new le(0.5,0),new le(0,0.5)],n=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:s,phiLength:o},n=Math.floor(n),o=Kt(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/n,p=new L,m=new le,f=new L,_=new L,y=new L,M=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,y.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(y.x,y.y,y.z);break;default:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),h.push(f.x,f.y,f.z),y.copy(_)}for(let x=0;x<=n;x++){let A=s+x*d*o,v=Math.sin(A),w=Math.cos(A);for(let O=0;O<=t.length-1;O++){p.x=t[O].x*v,p.y=t[O].y,p.z=t[O].x*w,l.push(p.x,p.y,p.z),m.x=x/n,m.y=O/(t.length-1),c.push(m.x,m.y);let C=h[3*O+0]*v,P=h[3*O+1],W=h[3*O+0]*w;u.push(C,P,W)}}for(let x=0;x<n;x++)for(let A=0;A<t.length-1;A++){let v=A+x*t.length,w=v,O=v+t.length,C=v+t.length+1,P=v+1;a.push(w,O,P),a.push(C,P,O)}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("uv",new bt(c,2)),this.setAttribute("normal",new bt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.points,t.segments,t.phiStart,t.phiLength)}}class go extends cr{constructor(t=1,n=1,s=4,o=8){let a=new io;a.absarc(0,-n/2,t,Math.PI*1.5,0),a.absarc(0,n/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:s,radialSegments:o}}static fromJSON(t){return new go(t.radius,t.length,t.capSegments,t.radialSegments)}}class Mn extends Dt{constructor(t=1,n=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],p=[],m=[],f=[],_=0,y=[],M=s/2,g=0;if(x(),l===!1){if(t>0)A(!0);if(n>0)A(!1)}this.setIndex(d),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(f,2));function x(){let v=new L,w=new L,O=0,C=(n-t)/s;for(let P=0;P<=a;P++){let W=[],T=P/a,E=T*(n-t)+t;for(let D=0;D<=o;D++){let X=D/o,J=X*h+c,K=Math.sin(J),ne=Math.cos(J);w.x=E*K,w.y=-T*s+M,w.z=E*ne,p.push(w.x,w.y,w.z),v.set(K,C,ne).normalize(),m.push(v.x,v.y,v.z),f.push(X,1-T),W.push(_++)}y.push(W)}for(let P=0;P<o;P++)for(let W=0;W<a;W++){let T=y[W][P],E=y[W+1][P],D=y[W+1][P+1],X=y[W][P+1];if(t>0||W!==0)d.push(T,E,X),O+=3;if(n>0||W!==a-1)d.push(E,D,X),O+=3}u.addGroup(g,O,0),g+=O}function A(v){let w=_,O=new le,C=new L,P=0,W=v===!0?t:n,T=v===!0?1:-1;for(let D=1;D<=o;D++)p.push(0,M*T,0),m.push(0,T,0),f.push(0.5,0.5),_++;let E=_;for(let D=0;D<=o;D++){let J=D/o*h+c,K=Math.cos(J),ne=Math.sin(J);C.x=W*ne,C.y=M*T,C.z=W*K,p.push(C.x,C.y,C.z),m.push(0,T,0),O.x=K*0.5+0.5,O.y=ne*0.5*T+0.5,f.push(O.x,O.y),_++}for(let D=0;D<o;D++){let X=w+D,J=E+D;if(v===!0)d.push(J,J+1,X);else d.push(J+1,J,X);P+=3}u.addGroup(g,P,v===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _o extends Mn{constructor(t=1,n=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,n,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new _o(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oi extends io{constructor(t){super(t);this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let s=0,o=this.holes.length;s<o;s++)n[s]=this.holes[s].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,s=this.holes.length;n<s;n++){let o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(new io().fromJSON(o))}return this}}var Y0={triangulate:function(t,n,s=2){let o=n&&n.length,a=o?n[0]*s:t.length,l=hh(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,p,m,f,_;if(o)l=j0(t,n,l,s);if(t.length>80*s){h=d=t[0],u=p=t[1];for(let y=s;y<a;y+=s){if(m=t[y],f=t[y+1],m<h)h=m;if(f<u)u=f;if(m>d)d=m;if(f>p)p=f}_=Math.max(d-h,p-u),_=_!==0?32767/_:0}return Zs(l,c,s,h,u,_,0),c}};function hh(t,n,s,o,a){let l,c;if(a===cg(t,n,s,o)>0)for(l=n;l<s;l+=o)c=xc(l,t[l],t[l+1],c);else for(l=s-o;l>=n;l-=o)c=xc(l,t[l],t[l+1],c);if(c&&xo(c,c.next))Qs(c),c=c.next;return c}function Pi(t,n){if(!t)return t;if(!n)n=t;let s=t,o;do if(o=!1,!s.steiner&&(xo(s,s.next)||zt(s.prev,s,s.next)===0)){if(Qs(s),s=n=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==n);return n}function Zs(t,n,s,o,a,l,c){if(!t)return;if(!c&&l)ig(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?J0(t,o,a,l):K0(t)){n.push(u.i/s|0),n.push(t.i/s|0),n.push(d.i/s|0),Qs(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)Zs(Pi(t),n,s,o,a,l,1);else if(c===1)t=$0(Pi(t),n,s),Zs(t,n,s,o,a,l,2);else if(c===2)Z0(t,n,s,o,a,l);break}}}function K0(t){let n=t.prev,s=t,o=t.next;if(zt(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=a>l?a>c?a:c:l>c?l:c,_=h>u?h>d?h:d:u>d?u:d,y=o.next;while(y!==n){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=_&&fs(a,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function J0(t,n,s,o){let a=t.prev,l=t,c=t.next;if(zt(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,p=a.y,m=l.y,f=c.y,_=h<u?h<d?h:d:u<d?u:d,y=p<m?p<f?p:f:m<f?m:f,M=h>u?h>d?h:d:u>d?u:d,g=p>m?p>f?p:f:m>f?m:f,x=pa(_,y,n,s,o),A=pa(M,g,n,s,o),{prevZ:v,nextZ:w}=t;while(v&&v.z>=x&&w&&w.z<=A){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==a&&v!==c&&fs(h,p,u,m,d,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==a&&w!==c&&fs(h,p,u,m,d,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(v&&v.z>=x){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==a&&v!==c&&fs(h,p,u,m,d,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(w&&w.z<=A){if(w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==a&&w!==c&&fs(h,p,u,m,d,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function $0(t,n,s){let o=t;do{let a=o.prev,l=o.next.next;if(!xo(a,l)&&uh(a,o,o.next,l)&&js(a,l)&&js(l,a))n.push(a.i/s|0),n.push(o.i/s|0),n.push(l.i/s|0),Qs(o),Qs(o.next),o=t=l;o=o.next}while(o!==t);return Pi(o)}function Z0(t,n,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&og(c,h)){let u=dh(c,h);c=Pi(c,c.next),u=Pi(u,u.next),Zs(c,n,s,o,a,l,0),Zs(u,n,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function j0(t,n,s,o){let a=[],l,c,h,u,d;for(l=0,c=n.length;l<c;l++){if(h=n[l]*o,u=l<c-1?n[l+1]*o:t.length,d=hh(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(rg(d))}a.sort(Q0);for(l=0;l<a.length;l++)s=eg(a[l],s);return s}function Q0(t,n){return t.x-n.x}function eg(t,n){let s=tg(t,n);if(!s)return n;let o=dh(s,t);return Pi(o,o.next),Pi(s,s.next)}function tg(t,n){let s=n,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let f=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(f<=l&&f>o){if(o=f,a=s.x<s.next.x?s:s.next,f===l)return a}}s=s.next}while(s!==n);if(!a)return null;let h=a,u=a.x,d=a.y,p=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&fs(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),js(s,t)&&(m<p||m===p&&(s.x>a.x||s.x===a.x&&ng(a,s))))a=s,p=m}s=s.next}while(s!==h);return a}function ng(t,n){return zt(t.prev,t,n.prev)<0&&zt(n.next,t,t.next)<0}function ig(t,n,s,o){let a=t;do{if(a.z===0)a.z=pa(a.x,a.y,n,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,sg(a)}function sg(t){let n,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(n=0;n<d;n++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function pa(t,n,s,o,a){return t=(t-s)*a|0,n=(n-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function rg(t){let n=t,s=t;do{if(n.x<s.x||n.x===s.x&&n.y<s.y)s=n;n=n.next}while(n!==t);return s}function fs(t,n,s,o,a,l,c,h){return(a-c)*(n-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(n-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function og(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!ag(t,n)&&(js(t,n)&&js(n,t)&&lg(t,n)&&(zt(t.prev,t,n.prev)||zt(t,n.prev,n))||xo(t,n)&&zt(t.prev,t,t.next)>0&&zt(n.prev,n,n.next)>0)}function zt(t,n,s){return(n.y-t.y)*(s.x-n.x)-(n.x-t.x)*(s.y-n.y)}function xo(t,n){return t.x===n.x&&t.y===n.y}function uh(t,n,s,o){let a=Zr(zt(t,n,s)),l=Zr(zt(t,n,o)),c=Zr(zt(s,o,t)),h=Zr(zt(s,o,n));if(a!==l&&c!==h)return!0;if(a===0&&$r(t,s,n))return!0;if(l===0&&$r(t,o,n))return!0;if(c===0&&$r(s,t,o))return!0;if(h===0&&$r(s,n,o))return!0;return!1}function $r(t,n,s){return n.x<=Math.max(t.x,s.x)&&n.x>=Math.min(t.x,s.x)&&n.y<=Math.max(t.y,s.y)&&n.y>=Math.min(t.y,s.y)}function Zr(t){return t>0?1:t<0?-1:0}function ag(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&uh(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}function js(t,n){return zt(t.prev,t,t.next)<0?zt(t,n,t.next)>=0&&zt(t,t.prev,n)>=0:zt(t,n,t.prev)<0||zt(t,t.next,n)<0}function lg(t,n){let s=t,o=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function dh(t,n){let s=new ma(t.i,t.x,t.y),o=new ma(n.i,n.x,n.y),a=t.next,l=n.prev;return t.next=n,n.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function xc(t,n,s,o){let a=new ma(t,n,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function Qs(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ma(t,n,s){this.i=t,this.x=n,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cg(t,n,s,o){let a=0;for(let l=n,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class Ks{static area(t){let n=t.length,s=0;for(let o=n-1,a=0;a<n;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,n){let s=[],o=[],a=[];yc(t),vc(s,t);let l=t.length;n.forEach(yc);for(let h=0;h<n.length;h++)o.push(l),l+=n[h].length,vc(s,n[h]);let c=Y0.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function yc(t){let n=t.length;if(n>2&&t[n-1].equals(t[0]))t.pop()}function vc(t,n){for(let s=0;s<n.length;s++)t.push(n[s].x),t.push(n[s].y)}class Di extends Dt{constructor(t=new Oi([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),n={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.computeVertexNormals();function l(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:0.2,_=n.bevelSize!==void 0?n.bevelSize:f-0.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,M=n.bevelSegments!==void 0?n.bevelSegments:3,g=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:hg,A,v=!1,w,O,C,P;if(g)A=g.getSpacedPoints(d),v=!0,m=!1,w=g.computeFrenetFrames(d,!1),O=new L,C=new L,P=new L;if(!m)M=0,f=0,_=0,y=0;let W=c.extractPoints(u),{shape:T,holes:E}=W;if(!Ks.isClockWise(T)){T=T.reverse();for(let j=0,ge=E.length;j<ge;j++){let F=E[j];if(Ks.isClockWise(F))E[j]=F.reverse()}}let X=Ks.triangulateShape(T,E),J=T;for(let j=0,ge=E.length;j<ge;j++){let F=E[j];T=T.concat(F)}function K(j,ge,F){if(!ge)console.error("THREE.ExtrudeGeometry: vec does not exist");return j.clone().addScaledVector(ge,F)}let ne=T.length,Q=X.length;function ce(j,ge,F){let Le,de,Ue,he=j.x-ge.x,Je=j.y-ge.y,ve=F.x-j.x,Ce=F.y-j.y,I=he*he+Je*Je,S=he*Ce-Je*ve;if(Math.abs(S)>Number.EPSILON){let k=Math.sqrt(I),re=Math.sqrt(ve*ve+Ce*Ce),oe=ge.x-Je/k,ee=ge.y+he/k,Ke=F.x-Ce/re,Me=F.y+ve/re,Pe=((Ke-oe)*Ce-(Me-ee)*ve)/(he*Ce-Je*ve);Le=oe+he*Pe-j.x,de=ee+Je*Pe-j.y;let Xe=Le*Le+de*de;if(Xe<=2)return new le(Le,de);else Ue=Math.sqrt(Xe/2)}else{let k=!1;if(he>Number.EPSILON){if(ve>Number.EPSILON)k=!0}else if(he<-Number.EPSILON){if(ve<-Number.EPSILON)k=!0}else if(Math.sign(Je)===Math.sign(Ce))k=!0;if(k)Le=-Je,de=he,Ue=Math.sqrt(I);else Le=he,de=Je,Ue=Math.sqrt(I/2)}return new le(Le/Ue,de/Ue)}let Z=[];for(let j=0,ge=J.length,F=ge-1,Le=j+1;j<ge;j++,F++,Le++){if(F===ge)F=0;if(Le===ge)Le=0;Z[j]=ce(J[j],J[F],J[Le])}let be=[],Se,qe=Z.concat();for(let j=0,ge=E.length;j<ge;j++){let F=E[j];Se=[];for(let Le=0,de=F.length,Ue=de-1,he=Le+1;Le<de;Le++,Ue++,he++){if(Ue===de)Ue=0;if(he===de)he=0;Se[Le]=ce(F[Le],F[Ue],F[he])}be.push(Se),qe=qe.concat(Se)}for(let j=0;j<M;j++){let ge=j/M,F=f*Math.cos(ge*Math.PI/2),Le=_*Math.sin(ge*Math.PI/2)+y;for(let de=0,Ue=J.length;de<Ue;de++){let he=K(J[de],Z[de],Le);ue(he.x,he.y,-F)}for(let de=0,Ue=E.length;de<Ue;de++){let he=E[de];Se=be[de];for(let Je=0,ve=he.length;Je<ve;Je++){let Ce=K(he[Je],Se[Je],Le);ue(Ce.x,Ce.y,-F)}}}let tt=_+y;for(let j=0;j<ne;j++){let ge=m?K(T[j],qe[j],tt):T[j];if(!v)ue(ge.x,ge.y,0);else C.copy(w.normals[0]).multiplyScalar(ge.x),O.copy(w.binormals[0]).multiplyScalar(ge.y),P.copy(A[0]).add(C).add(O),ue(P.x,P.y,P.z)}for(let j=1;j<=d;j++)for(let ge=0;ge<ne;ge++){let F=m?K(T[ge],qe[ge],tt):T[ge];if(!v)ue(F.x,F.y,p/d*j);else C.copy(w.normals[j]).multiplyScalar(F.x),O.copy(w.binormals[j]).multiplyScalar(F.y),P.copy(A[j]).add(C).add(O),ue(P.x,P.y,P.z)}for(let j=M-1;j>=0;j--){let ge=j/M,F=f*Math.cos(ge*Math.PI/2),Le=_*Math.sin(ge*Math.PI/2)+y;for(let de=0,Ue=J.length;de<Ue;de++){let he=K(J[de],Z[de],Le);ue(he.x,he.y,p+F)}for(let de=0,Ue=E.length;de<Ue;de++){let he=E[de];Se=be[de];for(let Je=0,ve=he.length;Je<ve;Je++){let Ce=K(he[Je],Se[Je],Le);if(!v)ue(Ce.x,Ce.y,p+F);else ue(Ce.x,Ce.y+A[d-1].y,A[d-1].x+F)}}}U(),V();function U(){let j=o.length/3;if(m){let ge=0,F=ne*ge;for(let Le=0;Le<Q;Le++){let de=X[Le];fe(de[2]+F,de[1]+F,de[0]+F)}ge=d+M*2,F=ne*ge;for(let Le=0;Le<Q;Le++){let de=X[Le];fe(de[0]+F,de[1]+F,de[2]+F)}}else{for(let ge=0;ge<Q;ge++){let F=X[ge];fe(F[2],F[1],F[0])}for(let ge=0;ge<Q;ge++){let F=X[ge];fe(F[0]+ne*d,F[1]+ne*d,F[2]+ne*d)}}s.addGroup(j,o.length/3-j,0)}function V(){let j=o.length/3,ge=0;ye(J,ge),ge+=J.length;for(let F=0,Le=E.length;F<Le;F++){let de=E[F];ye(de,ge),ge+=de.length}s.addGroup(j,o.length/3-j,1)}function ye(j,ge){let F=j.length;while(--F>=0){let Le=F,de=F-1;if(de<0)de=j.length-1;for(let Ue=0,he=d+M*2;Ue<he;Ue++){let Je=ne*Ue,ve=ne*(Ue+1),Ce=ge+Le+Je,I=ge+de+Je,S=ge+de+ve,k=ge+Le+ve;Be(Ce,I,S,k)}}}function ue(j,ge,F){h.push(j),h.push(ge),h.push(F)}function fe(j,ge,F){Ye(j),Ye(ge),Ye(F);let Le=o.length/3,de=x.generateTopUV(s,o,Le-3,Le-2,Le-1);De(de[0]),De(de[1]),De(de[2])}function Be(j,ge,F,Le){Ye(j),Ye(ge),Ye(Le),Ye(ge),Ye(F),Ye(Le);let de=o.length/3,Ue=x.generateSideWallUV(s,o,de-6,de-3,de-2,de-1);De(Ue[0]),De(Ue[1]),De(Ue[3]),De(Ue[1]),De(Ue[2]),De(Ue[3])}function Ye(j){o.push(h[j*3+0]),o.push(h[j*3+1]),o.push(h[j*3+2])}function De(j){a.push(j.x),a.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,s=this.parameters.options;return ug(n,s,t)}static fromJSON(t,n){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=n[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new no[o.type]().fromJSON(o);return new Di(s,t.options)}}var hg={generateTopUV:function(t,n,s,o,a){let l=n[s*3],c=n[s*3+1],h=n[o*3],u=n[o*3+1],d=n[a*3],p=n[a*3+1];return[new le(l,c),new le(h,u),new le(d,p)]},generateSideWallUV:function(t,n,s,o,a,l){let c=n[s*3],h=n[s*3+1],u=n[s*3+2],d=n[o*3],p=n[o*3+1],m=n[o*3+2],f=n[a*3],_=n[a*3+1],y=n[a*3+2],M=n[l*3],g=n[l*3+1],x=n[l*3+2];if(Math.abs(h-p)<Math.abs(c-d))return[new le(c,1-u),new le(d,1-m),new le(f,1-y),new le(M,1-x)];else return[new le(h,1-u),new le(p,1-m),new le(_,1-y),new le(g,1-x)]}};function ug(t,n,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},n),n.extrudePath!==void 0)s.options.extrudePath=n.extrudePath.toJSON();return s}class hr extends Dt{constructor(t=1,n=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],p=new L,m=new L,f=[],_=[],y=[],M=[];for(let g=0;g<=s;g++){let x=[],A=g/s,v=0;if(g===0&&l===0)v=0.5/n;else if(g===s&&h===Math.PI)v=-0.5/n;for(let w=0;w<=n;w++){let O=w/n;p.x=-t*Math.cos(o+O*a)*Math.sin(l+A*c),p.y=t*Math.cos(l+A*c),p.z=t*Math.sin(o+O*a)*Math.sin(l+A*c),_.push(p.x,p.y,p.z),m.copy(p).normalize(),y.push(m.x,m.y,m.z),M.push(O+v,1-A),x.push(u++)}d.push(x)}for(let g=0;g<s;g++)for(let x=0;x<n;x++){let A=d[g][x+1],v=d[g][x],w=d[g+1][x],O=d[g+1][x+1];if(g!==0||l>0)f.push(A,v,O);if(g!==s-1||h<Math.PI)f.push(v,w,O)}this.setIndex(f),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ur extends Dt{constructor(t=1,n=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new L,p=new L,m=new L;for(let f=0;f<=s;f++)for(let _=0;_<=o;_++){let y=_/o*a,M=f/s*Math.PI*2;p.x=(t+n*Math.cos(M))*Math.cos(y),p.y=(t+n*Math.cos(M))*Math.sin(y),p.z=n*Math.sin(M),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/o),u.push(f/s)}for(let f=1;f<=s;f++)for(let _=1;_<=o;_++){let y=(o+1)*f+_-1,M=(o+1)*(f-1)+_-1,g=(o+1)*(f-1)+_,x=(o+1)*f+_;l.push(y,M,x),l.push(M,g,x)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yo extends Dt{constructor(t=new Ba(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(n,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new L,h=new L,u=new le,d=new L,p=[],m=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(f,2));function y(){for(let A=0;A<n;A++)M(A);M(a===!1?n:0),x(),g()}function M(A){d=t.getPointAt(A/n,d);let v=l.normals[A],w=l.binormals[A];for(let O=0;O<=o;O++){let C=O/o*Math.PI*2,P=Math.sin(C),W=-Math.cos(C);h.x=W*v.x+P*w.x,h.y=W*v.y+P*w.y,h.z=W*v.z+P*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,p.push(c.x,c.y,c.z)}}function g(){for(let A=1;A<=n;A++)for(let v=1;v<=o;v++){let w=(o+1)*(A-1)+(v-1),O=(o+1)*A+(v-1),C=(o+1)*A+v,P=(o+1)*(A-1)+v;_.push(w,O,P),_.push(O,C,P)}}function x(){for(let A=0;A<=n;A++)for(let v=0;v<=o;v++)u.x=A/n,u.y=v/o,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new yo(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ze extends vn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pn extends Ze{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function jr(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function dg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fg(t){function n(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(n),o}function Mc(t,n,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*n;for(let u=0;u!==n;++u)a[c++]=t[h+u]}return a}function fh(t,n,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)n.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)n.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)n.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class Ui{constructor(t,n,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,o=n[s],a=n[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=n[++s],t<o)break e}l=n.length;break t}if(!(t>=a)){let c=n[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=n[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<n[c])l=c;else s=c+1}if(o=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)n[l]=s[a+l];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class ph extends Ui{constructor(t,n,s,o){super(t,n,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*n-s;break;case 2402:a=o.length-2,c=n+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-n;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=n}let u=(s-n)*0.5,d=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(s-n)/(o-n),y=_*_,M=y*_,g=-m*M+2*m*y-m*_,x=(1+m)*M+(-1.5-2*m)*y+(-0.5+m)*_+1,A=(-1-f)*M+(1.5+f)*y+0.5*_,v=f*M-f*y;for(let w=0;w!==c;++w)a[w]=g*l[d+w]+x*l[u+w]+A*l[h+w]+v*l[p+w];return a}}class mh extends Ui{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-n)/(o-n),p=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*p+l[h+m]*d;return a}}class gh extends Ui{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class Bn{constructor(t,n,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(n,this.TimeBufferType),this.values=jr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]*=t}return this}trim(t,n){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>n)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(dg(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let p=c*s,m=p-s,f=p+s;for(let _=0;_!==s;++_){let y=n[p+_];if(y!==n[m+_]||y!==n[f+_]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let p=c*s,m=l*s;for(let f=0;f!==s;++f)n[m+f]=n[p+f]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)n[h+u]=n[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=n.slice(0,l*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),o=new this.constructor(this.name,t,n);return o.createInterpolant=this.createInterpolant,o}}Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=2301;class Bi extends Bn{constructor(t,n,s){super(t,n,s)}}Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=2300;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class za extends Bn{}za.prototype.ValueTypeName="color";class di extends Bn{}di.prototype.ValueTypeName="number";class _h extends Ui{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-n)/(o-n),u=t*c;for(let d=u+c;u!==d;u+=4)un.slerpFlat(a,0,l,u-c,l,u,h);return a}}class mi extends Bn{InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}}mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Hi extends Bn{constructor(t,n,s){super(t,n,s)}}Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=2300;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;class fi extends Bn{}fi.prototype.ValueTypeName="vector";class Ga{constructor(t="",n=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=n,this.blendMode=o,this.uuid=An(),this.duration<0)this.resetDuration()}static parse(t){let n=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)n.push(mg(s[l]).scale(o));let a=new this(t.name,t.duration,n,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let n=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)n.push(Bn.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,n,s,o){let a=n.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=fg(h);if(h=Mc(h,1,d),u=Mc(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new di(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,n){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===n)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,n,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let p=d[1],m=o[p];if(!m)o[p]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],n,s));return l}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,m,f,_,y){if(f.length!==0){let M=[],g=[];if(fh(f,M,g,_),M.length!==0)y.push(new p(m,M,g))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let f={},_;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let y=0;y<m[_].morphTargets.length;y++)f[m[_].morphTargets[y]]=-1;for(let y in f){let M=[],g=[];for(let x=0;x!==m[_].morphTargets.length;++x){let A=m[_];M.push(A.time),g.push(A.morphTarget===y?1:0)}o.push(new di(".morphTargetInfluence["+y+"]",M,g))}h=f.length*l}else{let f=".bones["+n[p].name+"]";s(fi,f+".position",m,"pos",o),s(mi,f+".quaternion",m,"rot",o),s(fi,f+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,n=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];n=Math.max(n,a.times[a.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function pg(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return za;case"quaternion":return mi;case"bool":case"boolean":return Bi;case"string":return Hi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function mg(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=pg(t.type);if(t.times===void 0){let s=[],o=[];fh(t.keys,s,o,"value"),t.times=s,t.values=o}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var hi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class xh{constructor(t,n,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let f=u[p],_=u[p+1];if(f.global)f.lastIndex=0;if(f.test(d))return _}return null}}}var gg=new xh;class gi{constructor(t){this.manager=t!==void 0?t:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(o,a){s.load(t,o,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={};class yh extends Error{constructor(t,n){super(t);this.response=n}}class vo extends gi{constructor(t){super(t)}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=hi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(a);this.manager.itemEnd(t)},0),a;if(jn[t]!==void 0){jn[t].push({onLoad:n,onProgress:s,onError:o});return}jn[t]=[],jn[t].push({onLoad:n,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=jn[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=m?parseInt(m):0,_=f!==0,y=0,M=new ReadableStream({start(g){x();function x(){p.read().then(({done:A,value:v})=>{if(A)g.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:f});for(let O=0,C=d.length;O<C;O++){let P=d[O];if(P.onProgress)P.onProgress(w)}g.enqueue(v),x()}},(A)=>{g.error(A)})}}});return new Response(M)}else throw new yh(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(m);return u.arrayBuffer().then((_)=>f.decode(_))}}}).then((u)=>{hi.add(t,u);let d=jn[t];delete jn[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onLoad)f.onLoad(u)}}).catch((u)=>{let d=jn[t];if(d===void 0)throw this.manager.itemError(t),u;delete jn[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onError)f.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class vh extends gi{constructor(t){super(t)}load(t,n,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=hi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l;let c=Js("img");function h(){if(d(),hi.add(t,this),n)n(this);a.manager.itemEnd(t)}function u(p){if(d(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class ka extends gi{constructor(t){super(t)}load(t,n,s,o){let a=new Xt,l=new vh(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,n!==void 0)n(a)},s,o),a}}class dr extends Lt{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new We(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Wa extends dr{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var ha=new it,Sc=new L,bc=new L;class Mo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;Sc.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sc),bc.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(bc),n.updateMatrixWorld(),ha.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Mh extends Mo{constructor(){super(new Jt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,s=ms*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||n.far;if(s!==n.fov||o!==n.aspect||a!==n.far)n.fov=s,n.aspect=o,n.far=a,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Va extends dr{constructor(t,n,s=0,o=Math.PI/3,a=0,l=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Ec=new it,zs=new L,ua=new L;class Sh extends Mo{constructor(){super(new Jt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,n=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();zs.setFromMatrixPosition(t.matrixWorld),s.position.copy(zs),ua.copy(s.position),ua.add(this._cubeDirections[n]),s.up.copy(this._cubeUps[n]),s.lookAt(ua),s.updateMatrixWorld(),o.makeTranslation(-zs.x,-zs.y,-zs.z),Ec.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class zi extends dr{constructor(t,n,s=0,o=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bh extends Mo{constructor(){super(new nr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class fr extends dr{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gi{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let s=0,o=t.length;s<o;s++)n+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(n))}catch(s){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class Xa extends gi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=hi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(n)n(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(hi.add(t,u),n)n(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);hi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});hi.add(t,h),a.manager.itemStart(t)}}var qa="\\[\\]\\.:\\/",_g=new RegExp("["+qa+"]","g"),Ya="[^"+qa+"]",xg="[^"+qa.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Ya),vg=/(WCOD+)?/.source.replace("WCOD",xg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya),bg=new RegExp("^"+yg+vg+Mg+Sg+"$"),Eg=["material","materials","bones","map"];class Eh{constructor(t,n,s){let o=s||At.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,o)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class At{constructor(t,n,s){this.path=n,this.parsedPath=s||At.parseTrackName(n),this.node=At.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new At(t,n,s);else return new At.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(t){let n=bg.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(Eg.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===n||c.uuid===n)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[n++]=s[o]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=n;if(!t)t=At.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=Eh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Ka(t,n){if(n===Nc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===er||n===oo){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(n===er)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class el extends gi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Lh(n)}),this.register(function(n){return new Fh(n)}),this.register(function(n){return new kh(n)}),this.register(function(n){return new Wh(n)}),this.register(function(n){return new Vh(n)}),this.register(function(n){return new Oh(n)}),this.register(function(n){return new Dh(n)}),this.register(function(n){return new Uh(n)}),this.register(function(n){return new Bh(n)}),this.register(function(n){return new Ih(n)}),this.register(function(n){return new Hh(n)}),this.register(function(n){return new Nh(n)}),this.register(function(n){return new Gh(n)}),this.register(function(n){return new zh(n)}),this.register(function(n){return new Ch(n)}),this.register(function(n){return new Xh(n)}),this.register(function(n){return new qh(n)})}load(t,n,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Gi.extractUrlBase(t);l=Gi.resolveURL(u,this.path)}else l=Gi.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new vo(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){n(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Yh){try{l[pt.KHR_BINARY_GLTF]=new Kh(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[pt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Qh(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let p=this.pluginCallbacks[d](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let p=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(p){case pt.KHR_MATERIALS_UNLIT:l[p]=new Ph;break;case pt.KHR_DRACO_MESH_COMPRESSION:l[p]=new Jh(a,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:l[p]=new $h;break;case pt.KHR_MESH_QUANTIZATION:l[p]=new Zh;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,n){let s=this;return new Promise(function(o,a){s.parse(t,n,o,a)})}}function Ag(){let t={};return{get:function(n){return t[n]},add:function(n,s){t[n]=s},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ch{constructor(t){this.parser=t,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let n=this.parser,s="light:"+t,o=n.cache.get(s);if(o)return o;let a=n.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new We(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],Gn);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new fr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new zi(d),u.distance=p;break;case"spot":u=new Va(d),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ei(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),n.cache.add(s,o),o}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(n.cache,c,h)})}}class Ph{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(t,n,s){let o=[];t.color=new We(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],Gn),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,zn))}return Promise.all(o)}}class Ih{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)n.emissiveIntensity=a;return Promise.resolve()}}class Lh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)n.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(n,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(n,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(n,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new le(c,c)}}return Promise.all(a)}}class Fh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class Nh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)n.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(n,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)n.iridescenceIOR=l.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(n,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Oh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];n.sheenColor=new We(0,0,0),n.sheenRoughness=0,n.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],Gn)}if(l.sheenRoughnessFactor!==void 0)n.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(n,"sheenColorMap",l.sheenColorTexture,zn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(n,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Dh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)n.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(n,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class Uh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(n,"thicknessMap",l.thicknessTexture));n.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return n.attenuationColor=new We().setRGB(c[0],c[1],c[2],Gn),Promise.all(a)}}class Bh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Hh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(n,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(n.specularColor=new We().setRGB(c[0],c[1],c[2],Gn),l.specularColorTexture!==void 0)a.push(s.assignTexture(n,"specularColorMap",l.specularColorTexture,zn));return Promise.all(a)}}class zh{constructor(t){this.parser=t,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(n,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Gh{constructor(t){this.parser=t,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return pn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)n.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)n.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(n,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class kh{constructor(t){this.parser=t,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=n.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,a.source,l)}}class Wh{constructor(t){this.parser=t,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class Vh{constructor(t){this.parser=t,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class Xh{constructor(t){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,s=n.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:p}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,p,m,o.mode,o.filter).then(function(f){return f.buffer});else return l.ready.then(function(){let f=new ArrayBuffer(d*p);return l.decodeGltfBuffer(new Uint8Array(f),d,p,m,o.mode,o.filter),f})})}else return null}}class qh{constructor(t){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,s=n.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=n.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==Cn.TRIANGLES&&u.mode!==Cn.TRIANGLE_STRIP&&u.mode!==Cn.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),p=d.isGroup?d.children:[d],m=u[0].count,f=[];for(let _ of p){let y=new it,M=new L,g=new un,x=new L(1,1,1),A=new kn(_.geometry,_.material,m);for(let v=0;v<m;v++){if(h.TRANSLATION)M.fromBufferAttribute(h.TRANSLATION,v);if(h.ROTATION)g.fromBufferAttribute(h.ROTATION,v);if(h.SCALE)x.fromBufferAttribute(h.SCALE,v);A.setMatrixAt(v,y.compose(M,g,x))}for(let v in h)if(v==="_COLOR_0"){let w=h[v];A.instanceColor=new _s(w.array,w.itemSize,w.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE")_.geometry.setAttribute(v,h[v]);Lt.prototype.copy.call(A,_),this.parser.assignFinalMaterial(A),f.push(A)}if(d.isGroup)return d.clear(),d.add(...f),d;return f[0]})}}var Yh="glTF",pr=12,Th={JSON:1313821514,BIN:5130562};class Kh{constructor(t){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,pr),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==Yh)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-pr,a=new DataView(t,pr),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===Th.JSON){let u=new Uint8Array(t,pr+l,c);this.content=s.decode(u)}else if(h===Th.BIN){let u=pr+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Jh{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let p=ja[d]||d.toLowerCase();c[p]=l[d]}for(let d in t.attributes){let p=ja[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],f=vs[m.componentType];u[p]=f.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",a).then(function(d){return new Promise(function(p,m){o.decodeDracoFile(d,function(f){for(let _ in f.attributes){let y=f.attributes[_],M=h[_];if(M!==void 0)y.normalized=M}p(f)},c,u,Gn,m)})})}}class $h{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class Zh{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class tl extends Ui{constructor(t,n,s,o){super(t,n,s,o)}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)n[l]=s[a+l];return n}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-n,p=(s-n)/d,m=p*p,f=m*p,_=t*u,y=_-u,M=-2*f+3*m,g=f-m,x=1-M,A=g-m+p;for(let v=0;v!==c;v++){let w=l[y+v+c],O=l[y+v+h]*d,C=l[_+v+c],P=l[_+v]*d;a[v]=x*w+A*O+M*C+g*P}return a}}var wg=new un;class jh extends tl{interpolate_(t,n,s,o){let a=super.interpolate_(t,n,s,o);return wg.fromArray(a).normalize().toArray(a),a}}var Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ah={9728:ga,9729:ro,9984:Pc,9985:Lc,9986:Ic,9987:_a},wh={33071:Rc,33648:Cc,10497:xs},Ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ja={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rg={CUBICSPLINE:void 0,LINEAR:xa,STEP:Fc},$a={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cg(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new Ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ac});return t.DefaultMaterial}function ki(t,n,s){for(let o in s.extensions)if(t[o]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=s.extensions[o]}function ei(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function Pg(t,n,s){let o=!1,a=!1,l=!1;for(let d=0,p=n.length;d<p;d++){let m=n[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,p=n.length;d<p;d++){let m=n[d];if(o){let f=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(f)}if(a){let f=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(f)}if(l){let f=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(f)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let p=d[0],m=d[1],f=d[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=f;return t.morphTargetsRelative=!0,t})}function Ig(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let s=0,o=n.weights.length;s<o;s++)t.morphTargetInfluences[s]=n.weights[s];if(n.extras&&Array.isArray(n.extras.targetNames)){let s=n.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lg(t){let n,s=t.extensions&&t.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(s)n="draco:"+s.bufferView+":"+s.indices+":"+Za(s.attributes);else n=t.indices+":"+Za(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)n+=":"+Za(t.targets[o]);return n}function Za(t){let n="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)n+=s[o]+":"+t[s[o]]+";";return n}function Qa(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fg(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Ng=new it;class Qh{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Ag,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new ka(this.options.manager);else this.textureLoader=new Xa(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return ki(a,c,o),ei(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=n.length;o<a;o++){let l=n[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,s){if(t.refs[n]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[n]++,o}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)return o}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let s=[];for(let o=0;o<n.length;o++){let a=t(n[o]);if(a)s.push(a)}return s}getDependency(t,n){let s=t+":"+n,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(n);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":o=this.loadAccessor(n);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":o=this.loadBuffer(n);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":o=this.loadSkin(n);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":o=this.loadCamera(n);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,n)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let n=this.cache.get(t);if(!n){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],s=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Gi.resolveURL(n.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(s){let o=n.byteLength||0,a=n.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let n=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=Ja[o.type],c=vs[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Ut(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=Ja[o.type],u=vs[o.componentType],d=u.BYTES_PER_ELEMENT,p=d*h,m=o.byteOffset||0,f=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0,y,M;if(f&&f!==p){let g=Math.floor(m/f),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+g+":"+o.count,A=n.cache.get(x);if(!A)y=new u(c,g*f,o.count*f/d),A=new sr(y,f/d),n.cache.add(x,A);M=new Ci(A,h,m%f/d,_)}else{if(c===null)y=new u(o.count*h);else y=new u(c,m,o.count*h);M=new Ut(y,h,_)}if(o.sparse!==void 0){let g=Ja.SCALAR,x=vs[o.sparse.indices.componentType],A=o.sparse.indices.byteOffset||0,v=o.sparse.values.byteOffset||0,w=new x(l[1],A,o.sparse.count*g),O=new u(l[2],v,o.sparse.count*h);if(c!==null)M=new Ut(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let C=0,P=w.length;C<P;C++){let W=w[C];if(M.setX(W,O[C*h]),h>=2)M.setY(W,O[C*h+1]);if(h>=3)M.setZ(W,O[C*h+2]);if(h>=4)M.setW(W,O[C*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=_}return M})}loadTexture(t){let n=this.json,s=this.options,a=n.textures[t].source,l=n.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,n,s){let o=this,a=this.json,l=a.textures[t],c=a.images[n],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=Ah[m.magFilter]||ro,d.minFilter=Ah[m.minFilter]||_a,d.wrapS=wh[m.wrapS]||xs,d.wrapT=wh[m.wrapT]||xs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==ga&&d.minFilter!==ro,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(p){return new Promise(function(m,f){let _=m;if(n.isImageBitmapLoader===!0)_=function(y){let M=new Xt(y);M.needsUpdate=!0,m(M)};n.load(Gi.resolveURL(p,a.path),_,void 0,f)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return ei(p,l),p.userData.mimeType=l.mimeType||Fg(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=d,d}assignTexture(t,n,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[pt.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[n]=l,l})}assignFinalMaterial(t){let{geometry:n,material:s}=t,o=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,l=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Fi,vn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new fo,vn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return Ze}loadMaterial(t){let n=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[pt.KHR_MATERIALS_UNLIT]){let p=o[pt.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),u.push(p.extendParams(c,a,n))}else{let p=a.pbrMetallicRoughness||{};if(c.color=new We(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],Gn),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,zn));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Ii;let d=a.alphaMode||$a.OPAQUE;if(d===$a.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===$a.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==on){if(u.push(n.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new le(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;c.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==on){if(u.push(n.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==on){let p=a.emissiveFactor;c.emissive=new We().setRGB(p[0],p[1],p[2],Gn)}if(a.emissiveTexture!==void 0&&l!==on)u.push(n.assignTexture(c,"emissiveMap",a.emissiveTexture,zn));return Promise.all(u).then(function(){let p=new l(c);if(a.name)p.name=a.name;if(ei(p,a),n.associations.set(p,{materials:t}),a.extensions)ki(o,p,a);return p})}createUniqueName(t){let n=At.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return Rh(h,c,n)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Lg(u),p=o[d];if(p)l.push(p.promise);else{let m;if(u.extensions&&u.extensions[pt.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=Rh(new Dt,u,n);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let n=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?Cg(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(n.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],p=[];for(let f=0,_=d.length;f<_;f++){let y=d[f],M=l[f],g,x=u[f];if(M.mode===Cn.TRIANGLES||M.mode===Cn.TRIANGLE_STRIP||M.mode===Cn.TRIANGLE_FAN||M.mode===void 0){if(g=a.isSkinnedMesh===!0?new Pa(y,x):new _e(y,x),g.isSkinnedMesh===!0)g.normalizeSkinWeights();if(M.mode===Cn.TRIANGLE_STRIP)g.geometry=Ka(g.geometry,oo);else if(M.mode===Cn.TRIANGLE_FAN)g.geometry=Ka(g.geometry,er)}else if(M.mode===Cn.LINES)g=new La(y,x);else if(M.mode===Cn.LINE_STRIP)g=new ar(y,x);else if(M.mode===Cn.LINE_LOOP)g=new Fa(y,x);else if(M.mode===Cn.POINTS)g=new Ni(y,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(g.geometry.morphAttributes).length>0)Ig(g,a);if(g.name=n.createUniqueName(a.name||"mesh_"+t),ei(g,a),M.extensions)ki(o,g,M);n.assignFinalMaterial(g),p.push(g)}for(let f=0,_=p.length;f<_;f++)n.associations.set(p[f],{meshes:t,primitives:f});if(p.length===1){if(a.extensions)ki(o,p[0],a);return p[0]}let m=new kt;if(a.extensions)ki(o,m,a);n.associations.set(m,{meshes:t});for(let f=0,_=p.length;f<_;f++)m.add(p[f]);return m})}loadCamera(t){let n,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")n=new Jt(Oc.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")n=new nr(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)n.name=this.createUniqueName(s.name);return ei(n,s),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],s=[];for(let o=0,a=n.joints.length;o<a;o++)s.push(this._loadNodeShallow(n.joints[o]));if(n.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",n.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];if(p){c.push(p);let m=new it;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new uo(c,h)})}loadAnimation(t){let n=this.json,s=this,o=n.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let p=0,m=o.channels.length;p<m;p++){let f=o.channels[p],_=o.samplers[f.sampler],y=f.target,M=y.node,g=o.parameters!==void 0?o.parameters[_.input]:_.input,x=o.parameters!==void 0?o.parameters[_.output]:_.output;if(y.node===void 0)continue;l.push(this.getDependency("node",M)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",x)),u.push(_),d.push(y)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(p){let m=p[0],f=p[1],_=p[2],y=p[3],M=p[4],g=[];for(let x=0,A=m.length;x<A;x++){let v=m[x],w=f[x],O=_[x],C=y[x],P=M[x];if(v===void 0)continue;if(v.updateMatrix)v.updateMatrix();let W=s._createAnimationTracks(v,w,O,C,P);if(W)for(let T=0;T<W.length;T++)g.push(W[T])}return new Ga(a,void 0,g)})}createNodeMesh(t){let n=this.json,s=this,o=n.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let n=this.json,s=this,o=n.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],p=u[1],m=u[2];if(m!==null)d.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(m,Ng)});for(let f=0,_=p.length;f<_;f++)d.add(p[f]);return d})}_loadNodeShallow(t){let n=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=n.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new ho;else if(u.length>1)d=new kt;else if(u.length===1)d=u[0];else d=new Lt;if(d!==u[0])for(let p=0,m=u.length;p<m;p++)d.add(u[p]);if(a.name)d.userData.name=a.name,d.name=l;if(ei(d,a),a.extensions)ki(s,d,a);if(a.matrix!==void 0){let p=new it;p.fromArray(a.matrix),d.applyMatrix4(p)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let n=this.extensions,s=this.json.scenes[t],o=this,a=new kt;if(s.name)a.name=o.createUniqueName(s.name);if(ei(a,s),s.extensions)ki(n,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,p=h.length;d<p;d++)a.add(h[d]);let u=(d)=>{let p=new Map;for(let[m,f]of o.associations)if(m instanceof vn||m instanceof Xt)p.set(m,f);return d.traverse((m)=>{let f=o.associations.get(m);if(f!=null)p.set(m,f)}),p};return o.associations=u(a),a})}_createAnimationTracks(t,n,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(_i[a.path]===_i.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(_i[a.path]){case _i.weights:u=di;break;case _i.rotation:u=mi;break;case _i.position:case _i.scale:u=fi;break;default:switch(s.itemSize){case 1:u=di;break;case 2:case 3:default:u=fi;break}break}let d=o.interpolation!==void 0?Rg[o.interpolation]:xa,p=this._getArrayFromAccessor(s);for(let m=0,f=h.length;m<f;m++){let _=new u(h[m]+"."+_i[a.path],n.array,p,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(_);l.push(_)}return l}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let s=Qa(n.constructor),o=new Float32Array(n.length);for(let a=0,l=n.length;a<l;a++)o[a]=n[a]*s;n=o}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof mi?jh:tl)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Og(t,n,s){let o=n.attributes,a=new fn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new L(u[0],u[1],u[2]),new L(d[0],d[1],d[2])),h.normalized){let p=Qa(vs[h.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=n.targets;if(l!==void 0){let h=new L,u=new L;for(let d=0,p=l.length;d<p;d++){let m=l[d];if(m.POSITION!==void 0){let f=s.json.accessors[m.POSITION],{min:_,max:y}=f;if(_!==void 0&&y!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(y[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(y[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(y[2]))),f.normalized){let M=Qa(vs[f.componentType]);u.multiplyScalar(M)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new Rn;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function Rh(t,n,s){let o=n.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=ja[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(n.indices!==void 0&&!t.index){let c=s.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});a.push(c)}if(gt.workingColorSpace!==Gn&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`);return ei(t,n),Og(t,n,s),Promise.all(a).then(function(){return n.targets!==void 0?Pg(t,n.targets,s):t})}class nl extends ir{constructor(){super();let t=new _t;t.deleteAttribute("uv");let n=new Ze({side:so}),s=new Ze,o=new zi(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new _e(t,n);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new _e(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new _e(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new _e(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new _e(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new _e(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new _e(t,s);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new _e(t,Ms(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let f=new _e(t,Ms(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(0.1,2.425,2.751),this.add(f);let _=new _e(t,Ms(17));_.position.set(14.904,12.198,-1.832),_.scale.set(0.15,4.265,6.331),this.add(_);let y=new _e(t,Ms(43));y.position.set(-0.462,8.89,14.52),y.scale.set(4.38,5.441,0.088),this.add(y);let M=new _e(t,Ms(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,0.1),this.add(M);let g=new _e(t,Ms(100));g.position.set(0,20,0),g.scale.set(1,0.1,1),this.add(g)}dispose(){let t=new Set;this.traverse((n)=>{if(n.isMesh)t.add(n.geometry),t.add(n.material)});for(let n of t)n.dispose()}}function Ms(t){let n=new on;return n.color.setScalar(t),n}var eu="./cone-nkg3wyn5.glb";var tu="./tyre-ew7dp6ps.glb";var nu="./tree-pine-wa3pra95.glb";var iu="./tree-oak-xbv3vqn3.glb";var su="./tree-default-1vzz41mn.glb";var ru="./bush-afs7wg3t.glb";var ou="./rock-cpebq1wq.glb";var au="./barrier-red-sagyc5bd.glb";var lu="./barrier-white-z7a6s81z.glb";var cu="./fence-d380zts6.glb";var hu="./light-post-124gww23.glb";var Yg=(t)=>new URL(t,import.meta.url).href,uu={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"},Kg=new Set;function mr(t,n,s,o){let l=[],c=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,f=Math.max(0.01,(p.y1-p.y0)/2);for(let _=0;_<14;_++){let y=_/14*Math.PI*2,M=Math.cos(y),g=Math.sin(y),x=Math.sign(M)*Math.pow(Math.abs(M),0.72)*p.w,A=m+Math.sign(g)*Math.pow(Math.abs(g),0.8)*f;l.push(p.x,A,x)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let f=(m+1)%14,_=p*14+m,y=p*14+f,M=(p+1)*14+m,g=(p+1)*14+f;c.push(_,M,y,y,M,g)}let h=(p,m)=>{let f=l.length/3;l.push(p.x,(p.y0+p.y1)/2,0);let _=t.indexOf(p)*14;for(let y=0;y<14;y++){let M=(y+1)%14;if(m)c.push(f,_+M,_+y);else c.push(f,_+y,_+M)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Dt;u.setAttribute("position",new bt(l,3)),u.setIndex(c),u.computeVertexNormals();let d=new _e(u,n);return d.castShadow=!o,s.add(d),d}function So(t,n,s,o=!1){let a=new kt,l=new kt;a.add(l);let c=(U,V=0.34)=>new pn({color:new We(U),roughness:V,metalness:0.18,clearcoat:o?0:1,clearcoatRoughness:0.12,envMapIntensity:1.15,transparent:o,opacity:o?0.35:1,depthWrite:!o}),h=(U,V=0.6)=>new Ze({color:new We(U),roughness:V,metalness:0.12,transparent:o,opacity:o?0.35:1,depthWrite:!o}),u=c(t),d=c(n,0.4),p=c(s,0.42),m=h("#141419",0.55),f=c("#1b1b22",0.38),_=h("#2c2c34",0.45),y=(U,V,ye,ue,fe,Be,Ye,De=l)=>{let j=new _e(new _t(U,V,ye),Ye);return j.position.set(ue,fe,Be),j.castShadow=!o,De.add(j),j},M=(U,V,ye,ue)=>{let fe=new L(...U),Be=new L(...V),Ye=Be.clone().sub(fe),De=Ye.length(),j=new _e(new Mn(ye,ye,De,8),ue);return j.position.copy(fe).add(Be).multiplyScalar(0.5),j.quaternion.setFromUnitVectors(new L(0,1,0),Ye.normalize()),j.castShadow=!o,l.add(j),j};{let U=new Oi;U.moveTo(2.15,-0.52),U.lineTo(2.15,0.52),U.lineTo(0.9,0.78),U.lineTo(-1.9,0.82),U.lineTo(-2.78,0.62),U.lineTo(-2.78,-0.62),U.lineTo(-1.9,-0.82),U.lineTo(0.9,-0.78),U.closePath();let V=new _e(new Di(U,{depth:0.045,bevelEnabled:!1}),m);V.rotation.x=Math.PI/2,V.position.y=0.115,V.castShadow=!o,l.add(V)}for(let U=-2;U<=2;U++){let V=y(0.62,0.3,0.025,-2.62,0.26,U*0.24,m);V.rotation.z=0.32}let g=y(0.66,0.04,1.24,-2.6,0.42,0,m);g.rotation.z=0.32,mr([{x:2.72,w:0.085,y0:0.2,y1:0.34},{x:2.3,w:0.11,y0:0.24,y1:0.44},{x:1.8,w:0.14,y0:0.3,y1:0.56},{x:1.25,w:0.19,y0:0.36,y1:0.68},{x:0.78,w:0.27,y0:0.38,y1:0.76}],u,l,o);let x=y(1.95,0.025,0.13,1.78,0.545,0,d);x.rotation.z=0.145,mr([{x:0.95,w:0.3,y0:0.3,y1:0.78},{x:0.45,w:0.36,y0:0.26,y1:0.82},{x:-0.15,w:0.38,y0:0.26,y1:0.84},{x:-0.75,w:0.34,y0:0.3,y1:0.86}],u,l,o);let A=y(1.05,0.1,0.52,0.18,0.8,0,m);A.rotation.z=0.03,y(0.34,0.24,0.44,-0.38,0.82,0,f);let v=new _e(new hr(0.185,22,16),d);v.position.set(0.02,0.94,0),v.scale.set(1.12,0.95,0.92),v.castShadow=!o,l.add(v);let w=y(0.16,0.09,0.27,0.17,0.97,0,h("#0a0d14",0.18));w.rotation.z=-0.18,y(0.3,0.035,0.1,0,1.12,0,u);{let U=[new L(-0.52,0.86,-0.3),new L(-0.28,1.02,-0.42),new L(0.22,1.06,-0.44),new L(0.62,1,-0.3),new L(0.78,0.92,0),new L(0.62,1,0.3),new L(0.22,1.06,0.44),new L(-0.28,1.02,0.42),new L(-0.52,0.86,0.3)],V=new _e(new yo(new mo(U),42,0.038,10),f);V.castShadow=!o,l.add(V),M([0.78,0.92,0],[0.98,0.66,0],0.034,f)}let O=new _e(new ur(0.145,0.024,8,22),m);O.position.set(0.52,0.82,0),O.rotation.y=Math.PI/2,O.scale.set(1,0.82,1),l.add(O),y(0.05,0.05,0.24,0.52,0.82,0,d),M([0.52,0.82,0],[0.72,0.72,0],0.028,_);for(let U of[-1,1]){let V=mr([{x:0.72,w:0.2,y0:0.3,y1:0.66},{x:0.25,w:0.27,y0:0.24,y1:0.72},{x:-0.45,w:0.26,y0:0.24,y1:0.74},{x:-1.25,w:0.19,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],u,l,o);V.position.z=U*0.5;let ye=y(0.1,0.3,0.34,0.74,0.5,U*0.5,m);ye.rotation.z=-0.08;for(let Ye=0;Ye<3;Ye++){let De=y(0.34,0.018,0.3,-0.55-Ye*0.22,0.735,U*0.52,m);De.rotation.z=0.16}let ue=y(1.7,0.07,0.02,-0.35,0.56,U*0.775,d);ue.rotation.z=-0.03;let fe=y(1.5,0.025,0.16,-0.7,0.17,U*0.86,m);fe.rotation.x=U*0.18;let Be=y(0.55,0.3,0.025,0.95,0.42,U*0.72,m);Be.rotation.y=U*0.35,M([0.68,0.8,U*0.36],[0.74,0.88,U*0.58],0.016,m),y(0.05,0.07,0.13,0.74,0.9,U*0.6,u)}mr([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:-2.5,w:0.1,y0:0.44,y1:0.7}],u,l,o);{let U=new Oi;U.moveTo(-0.72,0.92),U.lineTo(-1.5,1.02),U.lineTo(-2.42,0.98),U.lineTo(-2.42,0.68),U.lineTo(-1.4,0.8),U.lineTo(-0.72,0.8),U.closePath();let V=new _e(new Di(U,{depth:0.035,bevelEnabled:!1}),d);V.position.z=-0.0175,V.castShadow=!o,l.add(V)}let C=mr([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],f,l,o),P=y(0.06,0.2,0.26,-0.3,1,0,m);P.rotation.z=0.1;for(let U of[-1,1])y(0.16,0.07,0.07,-0.48,1.08,U*0.24,d);let W=new _e(new Mn(0.055,0.065,0.22,12),_);W.rotation.z=Math.PI/2,W.position.set(-2.56,0.62,0),l.add(W);let T=y(0.52,0.035,2,2.62,0.1,0,f);T.rotation.z=-0.05;let E=y(0.4,0.03,1.92,2.5,0.17,0,p);E.rotation.z=0.22;let D=y(0.3,0.028,1.7,2.42,0.25,0,d);D.rotation.z=0.38;for(let U of[-1,1]){let V=new Oi;V.moveTo(2.28,0.06),V.lineTo(2.9,0.06),V.lineTo(2.9,0.3),V.lineTo(2.55,0.38),V.lineTo(2.28,0.3),V.closePath();let ye=new _e(new Di(V,{depth:0.03,bevelEnabled:!1}),p);ye.position.z=U*0.985-0.015,ye.castShadow=!o,l.add(ye),y(0.26,0.025,0.34,2.52,0.34,U*0.82,f).rotation.set(U*0.12,U*-0.2,0.3),M([2.62,0.14,U*0.1],[2.72,0.26,U*0.05],0.022,m)}let X=y(0.3,0.035,1,-2.62,0.58,0,f);X.rotation.z=0.3;let J=y(0.42,0.04,1.08,-2.66,0.94,0,u);J.rotation.z=0.34;let K=y(0.36,0.035,1.08,-2.82,1.06,0,d);K.rotation.z=0.42,M([-2.45,0.66,0],[-2.66,0.94,0],0.045,m),y(0.2,0.12,0.14,-2.72,1,0,m);for(let U of[-1,1]){let V=new Oi;V.moveTo(-2.38,0.52),V.lineTo(-2.98,0.6),V.lineTo(-2.98,1.14),V.lineTo(-2.6,1.12),V.lineTo(-2.38,0.86),V.closePath();let ye=new _e(new Di(V,{depth:0.03,bevelEnabled:!1}),u);ye.position.z=U*0.545-0.015,ye.castShadow=!o,l.add(ye);let ue=y(0.4,0.02,0.02,-2.78,0.78,U*0.565,m);ue.rotation.z=0.25}let ne=new Ze({color:"#550000",emissive:new We("#ff0000"),emissiveIntensity:0});y(0.06,0.24,0.13,-2.9,0.52,0,ne);let Q=h("#1d1d22",0.62),ce=new Ze({color:new We("#8f96a3"),roughness:0.32,metalness:0.8,transparent:o,opacity:o?0.35:1,depthWrite:!o}),Z=[],be=[],Se=[],qe=[],tt=[[1.75,-1,!0],[1.75,1,!0],[-1.85,-1,!1],[-1.85,1,!1]];for(let[U,V,ye]of tt){let ue=ye?0.36:0.37,fe=ye?0.46:0.55,Be=new kt;Be.position.set(U,ue,V*(1-fe/2));let Ye=new kt;Be.add(Ye);let De=[],j=fe/2;De.push(new le(ue*0.52,-j)),De.push(new le(ue*0.86,-j)),De.push(new le(ue*0.985,-j*0.82)),De.push(new le(ue,-j*0.45)),De.push(new le(ue,j*0.45)),De.push(new le(ue*0.985,j*0.82)),De.push(new le(ue*0.86,j)),De.push(new le(ue*0.52,j));let ge=new _e(new cr(De,40),Q);ge.rotation.x=Math.PI/2,ge.castShadow=!o,Ye.add(ge);let F=new _e(new Mn(ue*0.54,ue*0.54,fe*0.92,28),ce);F.rotation.x=Math.PI/2,Ye.add(F);for(let S=0;S<5;S++){let k=new _e(new _t(0.07,ue*1.02,0.035),f);k.position.z=V*(j+0.004),k.rotation.z=S/5*Math.PI*2,Ye.add(k)}let Le=new _e(new Mn(0.062,0.062,0.06,6),d);Le.rotation.x=Math.PI/2,Le.position.z=V*(j+0.02),Ye.add(Le);let de=new Ze({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.35:1}),Ue=new _e(new ur(ue*0.8,0.018,8,40),de);Ue.position.z=V*(j+0.002),Ye.add(Ue),qe.push(de);let he=new Ze({color:"#1a0500",emissive:new We("#ff4400"),emissiveIntensity:0}),Je=new _e(new Mn(0.13,0.13,0.05,16),he);if(Je.rotation.x=Math.PI/2,Je.position.z=V*(j-0.05),Be.add(Je),Se.push(he),ye)y(0.34,0.34,0.14,U+0.05,ue+0.02,V*0.62,m);if(l.add(Be),be.push(Ye),ye)Z.push(Be);let ve=ue,Ce=V*0.72,I=V*0.3;M([U+0.34,ve+0.14,I],[U+0.04,ve+0.16,Ce],0.026,m),M([U-0.34,ve+0.14,I],[U-0.04,ve+0.16,Ce],0.026,m),M([U+0.36,ve-0.16,I],[U+0.04,ve-0.14,Ce],0.026,m),M([U-0.36,ve-0.16,I],[U-0.04,ve-0.14,Ce],0.026,m),M([U+(ye?0.18:-0.2),ve+0.42,V*0.24],[U,ve+0.17,Ce],0.022,_),M([U-0.3,ve+0.02,I],[U-0.06,ve,Ce],0.02,_)}if(!o){let U=document.createElement("canvas");U.width=128,U.height=64;let V=U.getContext("2d"),ye=V.createRadialGradient(64,32,4,64,32,62);ye.addColorStop(0,"rgba(0,0,0,0.5)"),ye.addColorStop(0.72,"rgba(0,0,0,0.28)"),ye.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=ye,V.save(),V.translate(64,32),V.scale(1,0.5),V.translate(-64,-32),V.fillRect(0,-32,128,128),V.restore();let ue=new _e(new pi(6.1,2.45),new on({map:new lr(U),transparent:!0,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(-0.05,0.012,0),ue.renderOrder=1,l.add(ue)}return{group:a,proc:l,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:s,ghost:o},frontWheels:Z,extraFront:Z,extraSpin:be,allWheels:[],steering:O,drsFlap:K,brakeGlow:Se,rainLight:ne,compoundRings:qe}}function Wn(t,n=1){let s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d");t(o,256);let a=new lr(s);return a.wrapS=a.wrapT=xs,a.repeat.set(n,n),a.anisotropy=8,a.colorSpace=zn,a}function Ss(t,n,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],p=0;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,O=_[0]+v*o,C=_[1]+w*o,P=s+(l?l[f]??0:0);h.set([O+v*n,P,C+w*n],f*6),h.set([O-v*n,P,C-w*n],f*6+3),u.set([p*a,1],f*4),u.set([p*a,0],f*4+2),p+=Math.hypot(y[0]-_[0],y[1]-_[1]);let W=(f+1)%c;d.push(f*2,W*2,f*2+1,f*2+1,W*2,W*2+1)}let m=new Dt;return m.setAttribute("position",new Ut(h,3)),m.setAttribute("uv",new Ut(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function du(t,n="#16161d",s="#f2f0ea"){let o=document.createElement("canvas");o.width=256,o.height=128;let a=o.getContext("2d");a.fillStyle=n,a.fillRect(0,0,256,128),a.strokeStyle=s,a.lineWidth=6,a.strokeRect(4,4,248,120),a.fillStyle=s,a.font="bold 64px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,68);let l=new lr(o);l.colorSpace=zn;let c=new or(new rr({map:l,transparent:!0}));return c.scale.set(3.4,1.7,1),c}function Jg(t,n,s){let o=t.length,a=new Float32Array(o*4*3),l=[];for(let h=0;h<o;h++){let u=t[h],d=t[(h+1)%o],p=t[(h-1+o)%o],m=d[0]-p[0],f=d[1]-p[1],_=Math.hypot(m,f)||1;m/=_,f/=_;let y=-f,M=m,g=n[h]??0,x=s+Math.min(26,g*1.1);a.set([u[0]+y*s,g-0.04,u[1]+M*s],h*12),a.set([u[0]+y*x,-0.12,u[1]+M*x],h*12+3),a.set([u[0]-y*s,g-0.04,u[1]-M*s],h*12+6),a.set([u[0]-y*x,-0.12,u[1]-M*x],h*12+9);let A=(h+1)%o;l.push(h*4,A*4,h*4+1,h*4+1,A*4,A*4+1),l.push(h*4+2,h*4+3,A*4+2,h*4+3,A*4+3,A*4+2)}let c=new Dt;return c.setAttribute("position",new Ut(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function $g(t,n,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,p=(f)=>{let _=(f%l+l)%l,y=t[_],M=t[(_+1)%l],g=t[(_-1+l)%l],x=M[0]-g[0],A=M[1]-g[1],v=Math.hypot(x,A)||1;return x/=v,A/=v,[y[0]-A*s,n[_]??0,y[1]+x*s]};for(let f=0;f<l;f++){let[_,y,M]=p(f);c.push(_,y-0.05,M,_,y+o,M),h.push(d*0.14,0,d*0.14,1);let g=t[f],x=t[(f+1)%l];d+=Math.hypot(x[0]-g[0],x[1]-g[1]);let A=(f+1)%l,v=f<l*0.055||f>l*0.945;if(a&&v)continue;u.push(f*2,A*2,f*2+1,f*2+1,A*2,A*2+1)}let m=new Dt;return m.setAttribute("position",new bt(c,3)),m.setAttribute("uv",new bt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var Zg=["#2fbf71","#ffd12e","#e10600"];function fu(t,n,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],p=new We;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,O=n[f]??0,C=_[0]+v*O,P=_[1]+w*O,W=(o[f]??0)+0.1,T=s[f]??0,E=l&&T===0?0:a;h.set([C+v*E,W,P+w*E],f*6),h.set([C-v*E,W,P-w*E],f*6+3),p.set(Zg[T]??"#2fbf71"),u.set([p.r,p.g,p.b],f*6),u.set([p.r,p.g,p.b],f*6+3);let D=(f+1)%c;d.push(f*2,D*2,f*2+1,f*2+1,D*2,D*2+1)}let m=new Dt;return m.setAttribute("position",new Ut(h,3)),m.setAttribute("color",new Ut(u,3)),m.setIndex(d),m}var pu=new un,mu=new un,gu=new un,jg=new L(0,1,0),Qg=new L(0,0,1),e_=new L(1,0,0);function bo(t,n,s,o){pu.setFromAxisAngle(jg,-n),mu.setFromAxisAngle(Qg,s),gu.setFromAxisAngle(e_,o),t.quaternion.copy(pu).multiply(mu).multiply(gu)}var t_={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.4,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function O_(t){let{geom:n,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,i(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",p=d==="low"?1:d==="medium"?1.35:d==="high"?2:1.75,m=new Ca({antialias:d!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=d!=="low",m.shadowMap.type=Tc,m.toneMapping=wc,m.outputColorSpace=zn,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let f=new ir,_=new $s(m);f.environment=_.fromScene(new nl,0.04).texture,f.environmentIntensity=0.5;let y=new Jt(62,1.6,0.5,4200),M=new Wa(14674175,2764582,1.15);f.add(M);let g=new fr(16773853,2.2);g.castShadow=d!=="low",g.shadow.mapSize.set(d==="medium"?1024:2048,d==="medium"?1024:2048),g.shadow.radius=3,g.shadow.bias=-0.0004,g.shadow.normalBias=0.03,g.shadow.camera.left=-90,g.shadow.camera.right=90,g.shadow.camera.top=90,g.shadow.camera.bottom=-90,g.shadow.camera.far=420,f.add(g),f.add(g.target);let x=new zi(13624575,0,260,1.4);f.add(x);let A=1234567,v=()=>(A=(A*1103515245+12345)%2147483648,A/2147483648),w=n.pts,O=w.length,C=(R)=>{let N=w[(R%O+O)%O],B=w[((R+4)%O+O)%O];return Math.atan2(B[1]-N[1],B[0]-N[0])},P=(R,N)=>{let B=(R%O+O)%O,ae=w[B],He=C(B);return[ae[0]-Math.sin(He)*N,ae[1]+Math.cos(He)*N]},W=Math.max(1,...n.elevation??[0]),T=Math.max(0.16,Math.min(0.62,16/W)),E=w.map((R,N)=>(n.elevation?.[N]??0)*T),D=(R)=>E[(R%O+O)%O]??0,X=(R)=>{let N=(R%1+1)%1*O,B=Math.floor(N)%O,ae=(B+1)%O,He=N-Math.floor(N);return(E[B]??0)*(1-He)+(E[ae]??0)*He},J=(R)=>{let N=Math.floor((R%1+1)%1*O)%O;return n.grade?.[N]??0},K=(R,N)=>{let B=D(R);if(B<=0.05||N<=12.5)return B;let ae=12.5+Math.min(26,B*1.1);if(N>=ae)return 0;return B*(1-(N-12.5)/(ae-12.5))},ne=(R,N)=>{let B=0,ae=1/0;for(let He=0;He<O;He+=3){let se=w[He],dt=(se[0]-R)**2+(se[1]-N)**2;if(dt<ae)ae=dt,B=He}return E[B]??0},Q=Wn((R,N)=>{R.fillStyle="#3a5c31",R.fillRect(0,0,N,N);for(let B=0;B<4;B++)R.fillStyle=B%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",R.fillRect(B*N/4,0,N/4,N);for(let B=0;B<9000;B++)R.fillStyle=["#446a39","#33552d","#4d753f","#3a6034","#557f45"][B%5],R.fillRect(v()*N,v()*N,2,3);for(let B=0;B<26;B++)R.fillStyle="rgba(122,110,72,0.10)",R.beginPath(),R.ellipse(v()*N,v()*N,12+v()*30,6+v()*14,v()*3,0,7),R.fill()},150),ce=Wn((R,N)=>{R.fillStyle="#35353e",R.fillRect(0,0,N,N);for(let ae=0;ae<14000;ae++){let He=40+Math.floor(v()*42);R.fillStyle=`rgb(${He},${He},${He+6})`,R.fillRect(v()*N,v()*N,2,2)}for(let[ae,He,se]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let dt=R.createLinearGradient(0,N*ae,0,N*(ae+He));dt.addColorStop(0,"rgba(8,8,10,0)"),dt.addColorStop(0.5,`rgba(8,8,10,${se})`),dt.addColorStop(1,"rgba(8,8,10,0)"),R.fillStyle=dt,R.fillRect(0,N*ae,N,N*He)}R.fillStyle="rgba(12,12,15,0.5)",R.fillRect(N*0.02,0,3,N),R.fillRect(N*0.55,0,2,N);for(let ae=0;ae<7;ae++)R.fillStyle=`rgba(${20+v()*22},${20+v()*22},${26+v()*22},0.35)`,R.fillRect(v()*N,v()*N,26+v()*60,14+v()*30);let B=R.createLinearGradient(0,0,0,N);B.addColorStop(0,"rgba(150,138,110,0.20)"),B.addColorStop(0.09,"rgba(150,138,110,0)"),B.addColorStop(0.91,"rgba(150,138,110,0)"),B.addColorStop(1,"rgba(150,138,110,0.20)"),R.fillStyle=B,R.fillRect(0,0,N,N)}),Z=Wn((R,N)=>{R.fillStyle="#2e4a3a",R.fillRect(0,0,N,N);for(let B=0;B<7000;B++){let ae=34+Math.floor(v()*30);R.fillStyle=`rgb(${ae*0.7},${ae+18},${ae*0.8})`,R.fillRect(v()*N,v()*N,2,2)}R.fillStyle="rgba(232,228,218,0.16)";for(let B=0;B<4;B++)R.fillRect(B*N/4,0,3,N)}),be=Wn((R,N)=>{for(let B=0;B<4;B++){R.fillStyle=B%2?"#e9e5db":"#c8102e",R.fillRect(B*N/4,0,N/4,N);let ae=R.createLinearGradient(0,0,0,N);ae.addColorStop(0,"rgba(0,0,0,0.34)"),ae.addColorStop(0.22,"rgba(255,255,255,0.13)"),ae.addColorStop(0.8,"rgba(0,0,0,0.06)"),ae.addColorStop(1,"rgba(0,0,0,0.4)"),R.fillStyle=ae,R.fillRect(B*N/4,0,N/4,N)}for(let B=0;B<260;B++)R.fillStyle="rgba(15,15,18,0.28)",R.fillRect(v()*N,v()*N,4+v()*12,2)}),Se=Wn((R,N)=>{R.fillStyle="#8a7a5c",R.fillRect(0,0,N,N);for(let B=0;B<5200;B++)R.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45"][B%4],R.fillRect(v()*N,v()*N,3,3)}),qe=w.map((R)=>R[0]),tt=w.map((R)=>R[1]),U=(Math.min(...qe)+Math.max(...qe))/2,V=(Math.min(...tt)+Math.max(...tt))/2,ye=Math.max(Math.max(...qe)-Math.min(...qe),Math.max(...tt)-Math.min(...tt)),ue=new _e(new pi(ye*2.6,ye*2.6),new Ze({map:Q,roughness:1}));ue.rotation.x=-Math.PI/2,ue.position.set(U,-0.08,V),ue.receiveShadow=!0,f.add(ue);let fe={top:{value:new We("#5f93c4")},horizon:{value:new We("#cfe0ee")}},Be=new _e(new hr(2600,24,14),new Dn({side:so,depthWrite:!1,fog:!1,uniforms:fe,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));Be.position.set(U,0,V),f.add(Be);let Ye=Wn((R,N)=>{R.clearRect(0,0,N,N);for(let B=0;B<26;B++){let ae=N*(0.2+v()*0.6),He=N*(0.38+v()*0.24),se=18+v()*42,dt=R.createRadialGradient(ae,He,2,ae,He,se);dt.addColorStop(0,"rgba(255,255,255,0.55)"),dt.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=dt,R.beginPath(),R.arc(ae,He,se,0,7),R.fill()}}),De=new rr({map:Ye,transparent:!0,opacity:0.75,depthWrite:!1,fog:!1});for(let R=0;R<34;R++){let N=new or(De),B=v()*Math.PI*2,ae=ye*(0.7+v()*0.9);N.position.set(U+Math.cos(B)*ae,210+v()*190,V+Math.sin(B)*ae),N.scale.set(340+v()*420,90+v()*110,1),f.add(N)}let j=new _e(Jg(w,E,12.5),new Ze({color:"#3d6034",roughness:1,side:Ii}));j.receiveShadow=!0,f.add(j);let ge=new _e(Ss(w,13.6,-0.03,0,0.11,E),new Ze({map:Se,roughness:1}));ge.receiveShadow=!0,f.add(ge);let F=new _e(Ss(w,11.1,-0.005,0,0.07,E),new Ze({map:Z,roughness:0.94}));F.receiveShadow=!0,f.add(F);let Le=new _e(Ss(w,8.55,0.012,0,0.22,E),new Ze({map:be,roughness:0.85}));Le.receiveShadow=!0,f.add(Le);let de=new Ze({map:ce,roughness:0.96,metalness:0.02}),Ue=new _e(Ss(w,7.5,0.03,0,0.09,E),de);Ue.receiveShadow=!0,f.add(Ue);for(let R of[-7.15,7.15]){let N=new _e(Ss(w,0.18,0.055,R,0.05,E),new Ze({color:"#e8e4da",roughness:0.8}));f.add(N)}let he=Wn((R,N)=>{R.fillStyle="#b9bcc2",R.fillRect(0,0,N,N);for(let B=0;B<3;B++){let ae=26+B*78,He=R.createLinearGradient(0,ae,0,ae+62);He.addColorStop(0,"#d7dade"),He.addColorStop(0.45,"#9fa3ab"),He.addColorStop(1,"#6f737c"),R.fillStyle=He,R.fillRect(0,ae,N,62),R.fillStyle="rgba(30,30,36,0.55)",R.fillRect(0,ae+60,N,4)}R.fillStyle="#c8102e",R.fillRect(0,0,N,20),R.fillStyle="rgba(20,20,24,0.35)";for(let B=0;B<8;B++)R.fillRect(B*32+12,34,7,200);for(let B=0;B<500;B++)R.fillStyle="rgba(60,58,52,0.18)",R.fillRect(v()*N,v()*N,3,3)}),Je=new Ze({map:he,roughness:0.62,metalness:0.08,side:Ii});for(let R of[-14.3,14.3]){let N=new _e($g(w,E,R,1.02,R<0),Je);N.castShadow=!0,N.receiveShadow=!0,f.add(N)}let ve=new on({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ce=new _e(fu(w,n.lineOffset??[],n.lineZone??[],E,0.2,!1),ve);Ce.renderOrder=2,f.add(Ce);let I=new on({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),S=new _e(fu(w,n.lineOffset??[],n.lineZone??[],E,0.3,!0),I);S.renderOrder=3,f.add(S);let k=new Ze({color:"#3a3a44",roughness:0.6}),re=new Ze({color:"#e8e4da",roughness:0.8}),oe=[];for(let R=-70;R<=70;R+=2)oe.push(P(R,-13.5));let ee=[...oe,...[...oe].reverse()],Ke=new _e(Ss(ee,3.4,D(0)+0.02,0,0.06),new Ze({map:ce,roughness:0.95,color:"#b9b9c2"}));Ke.receiveShadow=!0,f.add(Ke);let Me=w[0],Pe=C(0),Xe=new kt,xe=new Ze({color:"#2b2e36",roughness:0.65}),Fe=Wn((R,N)=>{R.fillStyle="#18222e",R.fillRect(0,0,N,N);for(let B=0;B<4;B++)for(let ae=0;ae<10;ae++){let He=v()>0.72;R.fillStyle=He?"#8a6f3c":["#22303f","#2a3c4e","#1d2a38"][Math.floor(v()*3)],R.fillRect(6+ae*25,8+B*62,19,50),R.fillStyle="rgba(255,255,255,0.13)",R.fillRect(6+ae*25,8+B*62,19,9)}},6),at=new _e(new _t(168,10.5,15),xe);at.position.set(0,5.25,-30),at.castShadow=!0,Xe.add(at),Fe.repeat.set(9,1);let et=new Ze({map:Fe,roughness:0.28,metalness:0.35,emissive:new We("#ffd98a"),emissiveIntensity:0.15,emissiveMap:Fe}),Oe=new _e(new _t(168,4.6,0.25),et);Oe.position.set(0,7.9,-22.35),Xe.add(Oe);let st=new _e(new _t(172,0.35,17),new Ze({color:"#2c2f38",roughness:0.6,metalness:0.25}));st.position.set(0,10.75,-30),st.castShadow=!0,Xe.add(st);let ct=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"];for(let R=0;R<10;R++){let N=-75.6+R*16.8,B=new _e(new _t(13.5,4.9,0.3),new Ze({color:"#101216",roughness:0.85}));B.position.set(N,2.45,-22.35),Xe.add(B);let ae=new _e(new _t(13.5,1.15,0.34),new Ze({color:ct[R],roughness:0.5}));ae.position.set(N,5.45,-22.35),Xe.add(ae);let He=new _e(new _t(0.14,4.9,0.34),new Ze({color:"#3c4048",roughness:0.7}));He.position.set(N,2.45,-22.33),Xe.add(He);let se=new _e(new _t(13.5,0.04,0.28),re);se.position.set(N,0.07,-16.4),Xe.add(se)}let Ft=du("PIT LANE","#16161d","#f2f0ea");Ft.scale.set(13,3.25,1),Ft.position.set(0,12.6,-27),Xe.add(Ft);let z=new _e(new _t(176,1.05,0.45),new Ze({color:"#cfccc2",roughness:0.85}));z.position.set(0,0.52,-9.9),z.castShadow=!0,Xe.add(z);let pe=new _e(new _t(176,0.16,0.55),new Ze({color:"#c8102e",roughness:0.6}));pe.position.set(0,1.12,-9.9),Xe.add(pe);for(let R=0;R<22;R++){let N=new _e(new _t(0.22,2.5,0.22),k);N.position.set(-84+R*8,2.2,-9.9),Xe.add(N)}let ie=new _e(new _t(176,1.7,0.05),new Ze({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Ii}));ie.position.set(0,2.5,-9.9),Xe.add(ie),Xe.position.set(Me[0],D(0),Me[1]),Xe.rotation.y=-Pe,f.add(Xe);let te=new kt,Re=new Ze({color:"#3a3a44",roughness:0.6}),Ae=new Ze({color:"#22242c",roughness:0.45,metalness:0.55});for(let R of[-10.6,10.6]){for(let B of[-0.55,0.55]){let ae=new _e(new _t(0.32,8.6,0.32),Ae);ae.position.set(B,4.3,R),ae.castShadow=!0,te.add(ae)}for(let B=0;B<5;B++){let ae=new _e(new _t(1.35,0.14,0.14),Ae);ae.position.set(0,1+B*1.7,R),ae.rotation.z=B%2?0.7:-0.7,te.add(ae)}let N=new _e(new _t(1.8,0.7,1.4),new Ze({color:"#8f8c82",roughness:0.9}));N.position.set(0,0.35,R),te.add(N)}for(let[R,N]of[[8.35,0],[7.35,0]]){let B=new _e(new _t(0.3,0.3,21.6),Ae);B.position.set(0,R,N),B.castShadow=!0,te.add(B)}for(let R=0;R<=12;R++){let N=new _e(new _t(0.13,1.25,0.13),Ae);N.position.set(0,7.85,-10.2+R*1.7),N.rotation.x=R%2?0.62:-0.62,te.add(N)}let ot=Wn((R,N)=>{R.fillStyle="#101014",R.fillRect(0,0,N,N),R.fillStyle="#e10600",R.fillRect(0,N*0.72,N,N*0.28),R.fillStyle="#f2f0ea",R.font="bold 92px sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText("F1 ANALYSIS",N/2,N*0.38)});ot.repeat.set(1,1);let Bt=new _e(new _t(0.18,1.5,13),new Ze({map:ot,roughness:0.55}));Bt.position.set(0.32,7.85,0),te.add(Bt);let Wt=new _e(new _t(0.34,0.85,3.4),new Ze({color:"#0c0c10",roughness:0.6}));Wt.position.set(-0.45,6.55,0),te.add(Wt);for(let R=0;R<5;R++){let N=new _e(new Mn(0.21,0.21,0.1,18),new Ze({color:"#2a0505",emissive:new We("#ff1a1a"),emissiveIntensity:0.12}));N.rotation.z=Math.PI/2,N.position.set(-0.66,6.55,-1.28+R*0.64),te.add(N)}for(let R=0;R<10;R++)for(let N=0;N<2;N++){let B=new _e(new _t(0.75,0.06,1.5),new Ze({color:(R+N)%2?"#101014":"#f2f0ea",roughness:0.8}));B.position.set(-0.38+N*0.76,0.06,-6.75+R*1.5),te.add(B)}te.position.set(Me[0],D(0),Me[1]),te.rotation.y=-Pe,f.add(te);let Mt=new Ze({color:"#f2f0ea",roughness:0.8});for(let R=0;R<20;R++){let N=Math.floor(R/2),B=R%2===0?-3.2:3.2,ae=18+N*16,He=Math.round((1-ae/n.total)*O)%O,[se,dt]=P(He,B),Nt=new kt;for(let[Ot,ht,Gt,Tt]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let Te=new _e(new _t(Ot,0.045,ht),Mt);Te.position.set(Gt,0,Tt),Nt.add(Te)}Nt.position.set(se,D(He)+0.065,dt),Nt.rotation.y=-C(He),f.add(Nt)}let Sn=Wn((R,N)=>{R.fillStyle="#2a2a33",R.fillRect(0,0,N,N);for(let B=0;B<1800;B++)R.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][B%5],R.fillRect(v()*N,v()*N,3,4)},3);Sn.repeat.set(7,1);let an=(R,N,B=70)=>{let ae=new kt;for(let Ot=0;Ot<5;Ot++){let ht=new Ze({color:"#4a4d55",roughness:0.9}),Gt=new Ze({map:Sn,roughness:0.95}),Tt=new _e(new _t(B,1.6,3.2),[ht,ht,Gt,ht,ht,ht]);Tt.position.set(0,1+Ot*1.55,Ot*3.1),Tt.castShadow=!0,ae.add(Tt)}let He=new _e(new _t(B,1.5,0.3),new Ze({color:"#16161d",roughness:0.6}));He.position.set(0,0.75,-2.1),ae.add(He);let se=new _e(new _t(B+4,0.35,19),new Ze({color:"#1d1f27",roughness:0.55,metalness:0.3}));se.position.set(0,11.5,7),se.rotation.x=0.1,ae.add(se);for(let Ot of[-B/2+2,0,B/2-2]){let ht=new _e(new _t(0.4,11.5,0.4),Re);ht.position.set(Ot,5.7,14.5),ae.add(ht)}let[dt,Nt]=P(R,N);ae.position.set(dt,K(R,29),Nt),ae.rotation.y=-C(R)+(N>0?Math.PI:0),bs.add(ae)},bs=new kt;f.add(bs),an(0,38,96),an(Math.floor(O*0.3),33),an(Math.floor(O*0.55),-33),an(Math.floor(O*0.8),33);let Pn=d==="low"?120:320,Wi=new kn(new Mn(0.22,0.32,2.6,6),new Ze({color:"#4a3626",roughness:1}),Pn),Vi=new kn(new _o(2.3,7.5,8),new Ze({color:"#3c6b38",roughness:1}),Pn),wt=new Lt;for(let R=0;R<Pn;R++){let N=Math.floor(v()*O),B=(v()>0.5?1:-1)*(24+v()*110),[ae,He]=P(N,B),se=0.8+v()*1.2;wt.position.set(ae,K(N,40)+1.3*se,He),wt.scale.set(se,se,se),wt.rotation.y=v()*Math.PI,wt.updateMatrix(),Wi.setMatrixAt(R,wt.matrix),wt.position.y=K(N,40)+6*se,wt.updateMatrix(),Vi.setMatrixAt(R,wt.matrix)}Vi.castShadow=d==="high";let Vn=new kt;Vn.add(Wi),Vn.add(Vi),f.add(Vn);let Es=new Ze({color:"#2a2a33",emissive:new We("#dfeaff"),emissiveIntensity:0}),In=28,Xi=new kn(new Mn(0.16,0.22,17,6),Re,In),Ts=new kn(new _t(2.6,1.1,0.35),Es,In);for(let R=0;R<In;R++){let N=Math.floor(R/In*O),[B,ae]=P(N,R%2?17:-17);wt.position.set(B,K(N,17)+8.5,ae),wt.scale.set(1,1,1),wt.rotation.set(0,-C(N),0),wt.updateMatrix(),Xi.setMatrixAt(R,wt.matrix),wt.position.y=K(N,17)+16.4,wt.updateMatrix(),Ts.setMatrixAt(R,wt.matrix)}f.add(Xi),f.add(Ts);let xi=(R,N,B,ae="#16161d",He="#f2f0ea")=>{let se=Math.floor(R*O)%O,[dt,Nt]=P(se,N),Ot=D(se),ht=new _e(new _t(0.18,3.4,0.18),Re);ht.position.set(dt,Ot+1.7,Nt),f.add(ht);let Gt=du(B,ae,He);Gt.position.set(dt,Ot+4.6,Nt),f.add(Gt)};xi(0.3333333333333333,12,"S2"),xi(0.6666666666666666,12,"S3"),xi(0.995,12,"S1");let gr=[...n.corners??[]].sort((R,N)=>R.apexKmh-N.apexKmh).slice(0,6).map((R)=>({i:R.index,sign:R.sign}));for(let R of gr)for(let[N,B]of[[150,"150"],[100,"100"],[50,"50"]]){let ae=Math.round(N/n.total*O);xi(((R.i-ae)%O+O)%O/O,-R.sign*11,B,"#f2f0ea","#16161d")}if(n.drsZone){let R=-9999;n.drsZone.forEach((N,B)=>{let ae=n.drsZone?.[(B-1+O)%O];if(N&&!ae&&B-R>O*0.1)R=B,xi(B/O,11.5,"DRS","#0d3d24","#2fbf71")})}let As=d==="low"?350:1100,b=new Float32Array(As*3);for(let R=0;R<As;R++)b[R*3]=(v()-0.5)*100,b[R*3+1]=v()*36,b[R*3+2]=(v()-0.5)*100;let G=new Dt;G.setAttribute("position",new Ut(b,3));let q=new Ni(G,new Fi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));q.visible=!1,f.add(q);let Y=260,H=new Float32Array(Y*3),me=new Float32Array(Y*3),Ee=new Float32Array(Y);H.fill(-999);let Ge=new Dt;Ge.setAttribute("position",new Ut(H,3));let ke=new Fi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),nt=new Ni(Ge,ke);f.add(nt);let rt=0,Ve=(R,N,B,ae,He,se)=>{let dt=rt;rt=(rt+1)%Y,H.set([R,N,B],dt*3),me.set([ae,He,se],dt*3),Ee[dt]=0.9},mt=240,St=new kn(new pi(2.4,0.42),new on({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),mt);St.rotation.x=0;let Rt=0,jt=0;for(let R=0;R<mt;R++)wt.position.set(0,-10,0),wt.scale.set(1,1,1),wt.rotation.set(-Math.PI/2,0,0),wt.updateMatrix(),St.setMatrixAt(R,wt.matrix);f.add(St);let je=So(h.current.design.body,h.current.design.stripe,h.current.design.wing);f.add(je.group);let Ie=null,Qt=new kt,vt=[];for(let R=0;R<8;R++){let N=new _e(new go(0.26,0.85,3,8),new Ze({color:R%2?"#23232c":"#c8102e",roughness:0.8}));N.position.set(-3+R*0.9,0.85,R%2?2.2:-2.2),N.castShadow=!0,Qt.add(N),vt.push(N);let B=new _e(new Mn(0.36,0.36,0.5,14),new Ze({color:"#0b0b0d",roughness:0.95}));B.position.set(-3+R*0.9,0.25,R%2?3.1:-3.1),Qt.add(B)}Qt.visible=!1,f.add(Qt);let ln=new Jt(54,3.4,0.5,900),en=So("#f2f0ea","#9b978c","#55555f",!0);en.group.visible=!1,f.add(en.group);let nn=new Map,Xn=!1,It=[],bn={leafsDark:{color:"#2f6636",map:null},leafsGreen:{color:"#478a3e",map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},ti=(R)=>{let N=R.clone(),B=bn[N.name];if(B?.color)N.color.set(B.color);if(B&&B.map===null)N.map=null;if(B?.emissive)N.emissive.set(B.emissive),N.emissiveIntensity=0,It.push(N);if(N.name==="net")N.alphaTest=0.3,N.side=Ii,N.depthWrite=!0;return N.roughness=Math.max(N.roughness,0.85),N.metalness=0,N},Ht=(R,N,B=!1)=>{if(N.length===0)return;R.updateMatrixWorld(!0);let ae=new fn().setFromObject(R),He=ae.getCenter(new L),se=ae.getSize(new L);R.traverse((dt)=>{let Nt=dt;if(!Nt.isMesh)return;let Ot=Nt.geometry.clone();Ot.applyMatrix4(Nt.matrixWorld),Ot.translate(-He.x,-ae.min.y,-He.z);let ht=new kn(Ot,ti(Nt.material),N.length),Gt=new it,Tt=new un,Te=new wn;if(N.forEach((ze,Ne)=>{if(Te.set(0,ze.rotY,ze.flat?Math.PI/2:0),Tt.setFromEuler(Te),Gt.compose(new L(ze.x,ze.y,ze.z),Tt,new L(ze.scale[0]/se.x,ze.scale[1]/se.y,ze.scale[2]/se.z)),ht.setMatrixAt(Ne,Gt),ze.tint)ht.setColorAt(Ne,new We(ze.tint))}),ht.castShadow=B,ht.receiveShadow=!0,ht.instanceMatrix.needsUpdate=!0,ht.instanceColor)ht.instanceColor.needsUpdate=!0;f.add(ht)})},qn=(R,N,B,ae,He,se,dt)=>{let Nt=new fn().setFromObject(R),Ot=Nt.getCenter(new L),ht=Nt.getSize(new L),Gt=R.clone(!0);Gt.traverse((Te)=>{let ze=Te;if(!ze.isMesh)return;ze.castShadow=!0,ze.receiveShadow=!0,ze.material=ti(ze.material)});let Tt=new kt;return Gt.position.set(-Ot.x,-Nt.min.y,-Ot.z),Tt.add(Gt),Tt.scale.set(dt[0]/ht.x,dt[1]/ht.y,dt[2]/ht.z),Tt.position.set(B,ae,He),Tt.rotation.y=se,N.add(Tt),Tt},dn=25,qi=new Map;for(let R of w){let N=`${Math.floor(R[0]/dn)},${Math.floor(R[1]/dn)}`,B=qi.get(N)??[];B.push(R),qi.set(N,B)}let yi=(R,N,B)=>{let ae=B,He=Math.ceil(B/dn),se=Math.floor(R/dn),dt=Math.floor(N/dn);for(let Nt=se-He;Nt<=se+He;Nt++)for(let Ot=dt-He;Ot<=dt+He;Ot++)for(let ht of qi.get(`${Nt},${Ot}`)??[]){let Gt=Math.hypot(ht[0]-R,ht[1]-N);if(Gt<ae)ae=Gt}return ae},_u=[[0,34],[Math.floor(O*0.3),28],[Math.floor(O*0.55),-28],[Math.floor(O*0.8),28]].map(([R,N])=>P(R,N)),Eo=(R,N)=>_u.every(([B,ae])=>Math.hypot(B-R,ae-N)>42)&&Math.hypot(Me[0]-R,Me[1]-N)>60,To=d==="low",xu=new el,yu=async(R)=>(await xu.loadAsync(Yg(R))).scene;(async()=>{let R=[[nu,(Ne)=>Ht(Ne,N.pine,d==="high")],[iu,(Ne)=>Ht(Ne,N.oak,d==="high")],[su,(Ne)=>Ht(Ne,N.def,d==="high")],[ru,(Ne)=>Ht(Ne,He)],[ou,(Ne)=>Ht(Ne,se)],[cu,(Ne)=>Ht(Ne,dt)],[au,(Ne)=>Ht(Ne,ht.red)],[lu,(Ne)=>Ht(Ne,ht.white)],[eu,(Ne)=>Ht(Ne,Gt)],[tu,(Ne)=>Ht(Ne,Tt)],[hu,(Ne)=>{Ht(Ne,Te),Xi.visible=!1}]],N={pine:[],oak:[],def:[]},B=To?110:240,ae=0;for(let Ne=0;Ne<2600&&ae<B;Ne++){let ft=Math.floor(v()*O),xt=v()>0.5?1:-1,[Ct,Qe]=P(ft,xt*(27+v()*68)),yt=2+Math.floor(v()*4);for(let qt=0;qt<yt&&ae<B;qt++){let Yt=Ct+(v()-0.5)*26,mn=Qe+(v()-0.5)*26;if(yi(Yt,mn,20)<17.5||!Eo(Yt,mn))continue;let Yi=v(),gn=Yi<0.5?"pine":Yi<0.8?"oak":"def",vi=gn==="pine"?9+v()*6:gn==="oak"?7+v()*4.5:8+v()*5,Rs=gn==="pine"?vi*0.36:vi*0.52;N[gn].push({x:Yt,y:K(ft,34),z:mn,rotY:v()*Math.PI*2,scale:[Rs,vi,Rs],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(v()*4)]}),ae++}}let He=[];for(let Ne=0;Ne<700&&He.length<(To?40:90);Ne++){let ft=Math.floor(v()*O),[xt,Ct]=P(ft,(v()>0.5?1:-1)*(15.5+v()*26));if(yi(xt,Ct,18)<14.5||!Eo(xt,Ct))continue;let Qe=1.1+v()*1.1;He.push({x:xt,y:K(ft,22),z:Ct,rotY:v()*Math.PI*2,scale:[Qe*1.7,Qe,Qe*1.7]})}let se=[];for(let Ne=0;Ne<400&&se.length<34;Ne++){let ft=Math.floor(v()*O),[xt,Ct]=P(ft,(v()>0.5?1:-1)*(17+v()*44));if(yi(xt,Ct,18)<15||!Eo(xt,Ct))continue;let Qe=0.8+v()*1.1;se.push({x:xt,y:K(ft,26),z:Ct,rotY:v()*Math.PI*2,scale:[Qe*2.6,Qe,Qe*3.2]})}let dt=[],Nt=To?14:9,Ot=Math.max(2,Math.round(Nt/n.total*O));for(let Ne=0;Ne<O;Ne+=Ot)for(let ft of[-15.5,15.5]){if(ft<0&&(Ne<O*0.045||Ne>O*0.955))continue;let[xt,Ct]=P(Ne,ft);if(yi(xt,Ct,16)<13.8)continue;dt.push({x:xt,y:K(Ne,15.5),z:Ct,rotY:-C(Ne),scale:[Nt+0.4,2.6,0.25]})}let ht={red:[],white:[]},Gt=[],Tt=[];for(let Ne of gr){let ft=-Ne.sign,xt=Math.max(1,Math.round(4.2/n.total*O)),Ct=0;for(let Qe=-9;Qe<=9;Qe++){let yt=Ne.i+Qe*xt,[qt,Yt]=P(yt,ft*12.9);if(yi(qt,Yt,14)>=11.8)ht[Ct++%2?"white":"red"].push({x:qt,y:K(yt,12.9),z:Yt,rotY:-C(yt),scale:[4.3,0.55,0.45]})}for(let Qe=-1;Qe<=1;Qe++){let yt=Ne.i+Qe*Math.max(1,Math.round(7/n.total*O)),[qt,Yt]=P(yt,-ft*9.4);if(yi(qt,Yt,12)>=8.6)Gt.push({x:qt,y:K(yt,9.4),z:Yt,rotY:v()*Math.PI,scale:[0.5,0.58,0.5]})}for(let Qe=0;Qe<5;Qe++){let yt=Ne.i+(Qe-2)*Math.max(1,Math.round(3.2/n.total*O)),[qt,Yt]=P(yt,ft*14.1);if(yi(qt,Yt,15)<12.6)continue;for(let mn=0;mn<3;mn++)Tt.push({x:qt,y:K(yt,14.1)+0.21+mn*0.42,z:Yt,rotY:v()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(Qe+mn)%3]})}}let Te=[];for(let Ne=0;Ne<In;Ne++){let ft=Math.floor(Ne/In*O),xt=Ne%2?17:-17,[Ct,Qe]=P(ft,xt);Te.push({x:Ct,y:K(ft,17),z:Qe,rotY:-C(ft)+(xt>0?Math.PI:0),scale:[2.4,16.5,1.3]})}let ze=await Promise.allSettled(R.map(async([Ne,ft])=>{let xt=await yu(Ne);if(!Xn)ft(xt)}));if(!Xn&&ze.some((Ne)=>Ne.status==="fulfilled")){if(N.pine.length+N.oak.length+N.def.length>0)Vn.visible=!1;Ao=""}})();let vu=(R,N)=>{let B=t_[R];f.background=new We(N&&R==="day"?"#5d6b78":B.bg);let ae={day:["#4f86bd","#d7e5f0"],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[He,se]=ae[R];fe.top.value.set(N&&R==="day"?"#54626e":He),fe.horizon.value.set(N&&R==="day"?"#93a1ab":se),De.opacity=R==="night"?0.12:N?0.88:0.55,De.color.set(R==="sunset"?"#f0b28a":N?"#8b98a3":"#ffffff"),de.roughness=N?0.34:0.96,de.metalness=N?0.32:0.02,de.color.set(N?"#8d939e":"#ffffff"),f.fog=new co(f.background,B.fog[0],B.fog[1]),M.intensity=B.hemi*(N?0.8:1),g.intensity=B.sun*(N?0.45:1),g.color.set(B.sunColor),m.toneMappingExposure=B.exposure,f.environmentIntensity=R==="day"?N?0.35:0.55:R==="sunset"?0.4:0.22,Es.emissiveIntensity=R==="night"?2.4:R==="sunset"?1.1:0;for(let dt of It)dt.emissiveIntensity=R==="night"?1.6:R==="sunset"?0.8:0.05;et.emissiveIntensity=R==="day"?0.15:0.9,x.intensity=R==="night"?900:R==="sunset"?350:0},Ao="",_r=()=>{let R=u.clientWidth||640,N=u.clientHeight||400;m.setSize(R,N,!1),y.aspect=R/N,y.updateProjectionMatrix()};if(_r(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(f,y),m.domElement.toDataURL("image/png")}catch{return null}};let il=new ResizeObserver(_r);il.observe(u);let ws=new L(U,60,V+80),xr=new L(U,1,V),wo=0,sl=performance.now(),rl="",Ro=0,yr=0,Co=0,ol=(R)=>{wo=requestAnimationFrame(ol);let N=Math.min(0.05,Math.max(0,(R-sl)/1000));sl=R;let B=h.current,ae=B.timeOfDay??"day",He=`${ae}-${B.rain}`;if(He!==Ao)Ao=He,vu(ae,B.rain);if((B.quality??"auto")==="auto"&&N>0){if(Ro+=N,yr+=1,Co+=N,Co>2&&yr>20){let Te=yr/Ro;if(Te<38&&p>1){if(p=Math.max(1,p-0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),_r(),p<=1.25)m.shadowMap.enabled=!1,g.castShadow=!1}else if(Te>57&&p<2)p=Math.min(2,p+0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),_r();Ro=0,yr=0,Co=0}}{let Te=B.racingLineLevel??"full",ze=B.racingLine!==!1;if(Ce.visible=ze&&Te!=="braking",S.visible=ze&&Te==="braking",ve.vertexColors=Te!=="minimal",ve.color.set(Te==="minimal"?"#f2f0ea":"#ffffff"),ve.opacity=Te==="minimal"?0.38:0.78,Te!==rl)rl=Te,ve.needsUpdate=!0}let se=s.current;if(se){let Te=Math.hypot(se.vx,se.vy),ze=se.arc!==void 0?X(se.arc):ne(se.x,se.y),Ne=Math.atan(Math.max(-0.12,Math.min(0.12,se.grade??J(se.arc??0))));je.group.position.set(se.x,ze+0.05,se.y),bo(je.group,se.heading,Ne,-(se.steer??0)*Math.min(0.05,Te*0.0006));for(let $e of je.frontWheels)$e.rotation.y=-(se.steer??0)*0.42;for(let $e of je.extraFront)$e.rotation.y=-(se.steer??0)*0.42;for(let $e of je.allWheels)$e.rotation.y+=Te*N/0.36;je.glbSpin+=Te*N/0.35;for(let $e of je.extraSpin)$e.rotation.z=-je.glbSpin;for(let $e of je.glbWheels){if($e.front)$e.wrap.rotation.y=-(se.steer??0)*0.42;$e.node.rotation.x=je.glbSpin}je.steering.rotation.x=-(se.steer??0)*1.9,je.drsFlap.rotation.z=se.drsOpen?0.55:0.08;let ft=B.brakingRef?.current??!1;for(let $e of je.brakeGlow)$e.emissiveIntensity+=((ft&&Te>12?2.6:0)-$e.emissiveIntensity)*Math.min(1,N*9);je.rainLight.emissiveIntensity=B.rain?Math.sin(R/130)>0?3:0.2:0;let xt=uu[se.compound??"medium"]??"#ffd12e",Ct=se.tyreTemp??95;for(let $e of je.compoundRings)if($e.color.set(xt),Ct>114)$e.emissive.set("#ff4400"),$e.emissiveIntensity=Math.min(1.6,(Ct-114)*0.08);else if(Ct<82)$e.emissive.set("#2255aa"),$e.emissiveIntensity=Math.min(0.9,(82-Ct)*0.04);else $e.emissiveIntensity=0;let Qe=Math.cos(se.heading),yt=Math.sin(se.heading);if((B.throttleRef?.current??!1)&&Te<14||se.offTrack){ke.color.set(se.offTrack?"#a3916b":"#d8d5cc");for(let $e=0;$e<2;$e++)Ve(se.x-Qe*2+(v()-0.5),ze+0.4,se.y-yt*2+(v()-0.5),-Qe*3+(v()-0.5)*2,1.6+v(),-yt*3+(v()-0.5)*2)}else if(B.rain&&Te>18){ke.color.set("#bcd2e8");for(let $e=0;$e<3;$e++)Ve(se.x-Qe*2.4+(v()-0.5)*1.4,ze+0.5,se.y-yt*2.4+(v()-0.5)*1.4,-Qe*Te*0.22,2.4+v()*2,-yt*Te*0.22)}if(jt-=N,jt<=0&&Te>16&&(Math.abs(se.steer??0)>0.62||ft)){jt=0.05;for(let $e of[-0.85,0.85]){let _n=Rt;Rt=(Rt+1)%mt,wt.position.set(se.x-Qe*1.95-yt*$e,ze+0.075,se.y-yt*1.95+Qe*$e),wt.scale.set(1,1,1),wt.rotation.set(-Math.PI/2,0,se.heading),wt.updateMatrix(),St.setMatrixAt(_n,wt.matrix)}St.instanceMatrix.needsUpdate=!0}let Yt=se.steer??0,mn=(8.6+Te*0.02)*(B.cameraDistance??1),Yi=(2.55+Te*0.006)*(B.cameraHeight??1),gn=-Yt*Math.min(1.6,Te*0.02),vi=new L(se.x+se.vx*0.07-Qe*mn-yt*gn,ze+Yi,se.y+se.vy*0.07-yt*mn+Qe*gn),Rs=7+Te*0.13,al=Yt*Math.min(4.5,Te*0.055),ll=new L(se.x+Qe*Rs-yt*al,ze+0.72,se.y+yt*Rs+Qe*al);if(ws.distanceTo(vi)>25)ws.copy(vi),xr.copy(ll);ws.lerp(vi,1-Math.exp(-N*(4.6+Te*0.05))),y.position.copy(ws);let Po=(se.offTrack?0.05:0.012)*Math.min(1,Te/55);if(Po>0.004&&!B.photoMode)y.position.y+=Math.sin(R/31)*Po,y.position.x+=Math.sin(R/47)*Po*0.6;xr.lerp(ll,1-Math.exp(-N*7)),y.lookAt(xr);let cl=B.fovEffect===!1?62:59+Math.min(11,Te*0.12);if(Math.abs(y.fov-cl)>0.05)y.fov+=(cl-y.fov)*(1-Math.exp(-N*2.2)),y.updateProjectionMatrix();if(B.cameraMode==="cockpit"&&!B.photoMode){let $e=(se.offTrack?0.035:0.01)*Math.min(1,Te/50);y.position.set(se.x+Qe*0.55-yt*(se.steer??0)*0.14,ze+1.32+Math.sin(R/29)*$e,se.y+yt*0.55+Qe*(se.steer??0)*0.14),y.lookAt(se.x+Qe*42-yt*(se.steer??0)*5,ze+0.78,se.y+yt*42+Qe*(se.steer??0)*5);let _n=B.fovEffect===!1?66:66+Math.min(6,Te*0.07);if(Math.abs(y.fov-_n)>0.05)y.fov+=(_n-y.fov)*(1-Math.exp(-N*2.2)),y.updateProjectionMatrix()}if(B.photoMode&&B.photoRef){let $e=B.photoRef.current.orbit,_n=Math.cos($e.el)*Math.cos($e.az)*$e.dist,Cs=Math.cos($e.el)*Math.sin($e.az)*$e.dist,Su=Math.sin($e.el)*$e.dist;if(y.position.set(se.x+_n,ze+0.8+Su,se.y+Cs),y.lookAt(se.x,ze+0.8,se.y),ws.copy(y.position),xr.set(se.x,ze+0.8,se.y),Math.abs(y.fov-55)>0.05)y.fov=55,y.updateProjectionMatrix()}let Mu=B.pitTimerRef?.current??0;if(Qt.visible=Mu>0,Qt.visible)Qt.position.set(se.x,ze,se.y),Qt.rotation.y=-se.heading,vt.forEach(($e,_n)=>{$e.position.y=0.85+Math.abs(Math.sin(R/130+_n*1.3))*0.16});let ni=B.remoteRef?.current;if(ni&&Date.now()-ni.ts<4000){if(!Ie)Ie=So(ni.color,"#f2f0ea","#16161d"),f.add(Ie.group);Ie.group.visible=!0,Ie.group.position.set(ni.x,ne(ni.x,ni.y)+0.05,ni.y),bo(Ie.group,ni.h,0,0),Ie.glbSpin+=N*16;for(let $e of Ie.extraSpin)$e.rotation.z=-Ie.glbSpin;for(let $e of Ie.glbWheels)$e.node.rotation.x=Ie.glbSpin}else if(Ie)Ie.group.visible=!1;if(g.position.set(se.x+(ae==="sunset"?-140:90),ze+(ae==="sunset"?42:130),se.y+50),g.target.position.set(se.x,ze,se.y),x.position.set(se.x,ze+26,se.y),q.visible=B.rain,B.rain){q.position.set(se.x,ze,se.y);let $e=G.attributes.position;for(let _n=0;_n<As;_n++){let Cs=$e.getY(_n)-N*48;if(Cs<0)Cs=36;$e.setY(_n,Cs)}$e.needsUpdate=!0}}let dt=!1;for(let Te=0;Te<Y;Te++){if((Ee[Te]??0)<=0)continue;if(Ee[Te]=(Ee[Te]??0)-N,dt=!0,(Ee[Te]??0)<=0){H.set([-999,-999,-999],Te*3);continue}H[Te*3]=(H[Te*3]??0)+(me[Te*3]??0)*N,H[Te*3+1]=(H[Te*3+1]??0)+(me[Te*3+1]??0)*N,H[Te*3+2]=(H[Te*3+2]??0)+(me[Te*3+2]??0)*N}if(dt)Ge.attributes.position.needsUpdate=!0;let Nt=B.showAi?o.current:[],Ot=new Set;for(let Te of Nt){Ot.add(Te.code);let ze=nn.get(Te.code);if(!ze)ze=So(Te.color,"#f2f0ea","#16161d"),nn.set(Te.code,ze),f.add(ze.group);let Ne=(Te.arc%1+1)%1*O,ft=Math.floor(Ne)%O,xt=(ft+1)%O,Ct=Ne-Math.floor(Ne),Qe=w[ft],yt=w[xt],qt=Math.atan2(yt[1]-Qe[1],yt[0]-Qe[0]),Yt=-Math.sin(qt),mn=Math.cos(qt);ze.group.visible=!0,ze.group.position.set(Qe[0]+(yt[0]-Qe[0])*Ct+Yt*Te.lane,X(Te.arc)+0.05,Qe[1]+(yt[1]-Qe[1])*Ct+mn*Te.lane),bo(ze.group,qt,Math.atan(Math.max(-0.12,Math.min(0.12,J(Te.arc)))),0),ze.glbSpin+=N*16;for(let gn of ze.extraSpin)gn.rotation.z=-ze.glbSpin;for(let gn of ze.glbWheels)gn.node.rotation.x=ze.glbSpin;let Yi=uu[Te.compound??"medium"]??"#ffd12e";for(let gn of ze.compoundRings)gn.color.set(Yi);ze.rainLight.emissiveIntensity=B.rain?Math.sin(R/130+ft)>0?3:0.2:0}for(let[Te,ze]of nn)if(!Ot.has(Te))ze.group.visible=!1;let ht=a.current,Gt=l.current;if(B.showGhost&&ht&&Gt!==null&&ht.samples.length>1){let Te=Gt%ht.best,ze=0,Ne=ht.samples.length-1;while(ze<Ne){let xt=Math.floor((ze+Ne)/2);if((ht.samples[xt]?.t??0)<Te)ze=xt+1;else Ne=xt}let ft=ht.samples[ze];if(ft){en.group.visible=!0,en.group.position.set(ft.x,ne(ft.x,ft.y)+0.05,ft.y),bo(en.group,ft.h,0,0),en.glbSpin+=N*16;for(let xt of en.extraSpin)xt.rotation.z=-en.glbSpin;for(let xt of en.glbWheels)xt.node.rotation.x=en.glbSpin}}else en.group.visible=!1;m.render(f,y);let Tt=s.current;if(Tt&&B.showMirror&&!B.photoMode&&u.clientWidth>420){let Te=Math.cos(Tt.heading),ze=Math.sin(Tt.heading),Ne=Tt.arc!==void 0?X(Tt.arc):ne(Tt.x,Tt.y);ln.position.set(Tt.x+Te*0.4,Ne+1.45,Tt.y+ze*0.4),ln.lookAt(Tt.x-Te*60,Ne+0.9,Tt.y-ze*60);let{clientWidth:ft,clientHeight:xt}=u,Ct=Math.min(190,Math.floor(ft*0.22)),Qe=Math.floor(Ct/3.4),yt=Math.floor((ft-Ct)/2),qt=xt-Qe-8,Yt=je.group.visible;je.group.visible=!1,m.setScissorTest(!0),m.setScissor(yt,qt,Ct,Qe),m.setViewport(yt,qt,Ct,Qe),m.render(f,ln),m.setScissorTest(!1),m.setViewport(0,0,ft,xt),je.group.visible=Yt}};return wo=requestAnimationFrame(ol),()=>{if(Xn=!0,h.current.photoRef)h.current.photoRef.current.capture=null;Kg.clear(),cancelAnimationFrame(wo),il.disconnect(),m.dispose(),f.traverse((R)=>{if(R instanceof _e||R instanceof Ni||R instanceof or){let N=R;N.geometry?.dispose();let B=N.material;if(Array.isArray(B))B.forEach((ae)=>ae.dispose());else B?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{O_ as Drive3D};
