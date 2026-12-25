import{i,r,e}from"./main-pyps5sf8.js";var Uc=2;var Bc=0,oo=1,Di=2;var Hc=4;var Ss=1000,zc=1001,Gc=1002,va=1003,kc=1004;var Wc=1005;var ao=1006,Vc=1007;var Ma=1008;var Xc=2300,ba=2301;var qc=0,lo=1,ir=2;var Xn="srgb",qn="srgb-linear";class Ui{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(n);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=1234567,qs=Math.PI/180,vs=180/Math.PI;function Rn(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(on[t&255]+on[t>>8&255]+on[t>>16&255]+on[t>>24&255]+"-"+on[n&255]+on[n>>8&255]+"-"+on[n>>16&15|64]+on[n>>24&255]+"-"+on[s&63|128]+on[s>>8&255]+"-"+on[s>>16&255]+on[s>>24&255]+on[o&255]+on[o>>8&255]+on[o>>16&255]+on[o>>24&255]).toLowerCase()}function $t(t,n,s){return Math.max(n,Math.min(s,t))}function Sa(t,n){return(t%n+n)%n}function Nu(t,n,s,o,a){return o+(t-n)*(a-o)/(s-n)}function Ou(t,n,s){if(t!==n)return(s-t)/(n-t);else return 0}function Ys(t,n,s){return(1-s)*t+s*n}function Du(t,n,s,o){return Ys(t,n,1-Math.exp(-s*o))}function Uu(t,n=1){return n-Math.abs(Sa(t,n*2)-n)}function Bu(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*(3-2*t)}function Hu(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*t*(t*(t*6-15)+10)}function zu(t,n){return t+Math.floor(Math.random()*(n-t+1))}function Gu(t,n){return t+Math.random()*(n-t)}function ku(t){return t*(0.5-Math.random())}function Wu(t){if(t!==void 0)bl=t;let n=bl+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Vu(t){return t*qs}function Xu(t){return t*vs}function qu(t){return(t&t-1)===0&&t!==0}function Yu(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Ku(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ju(t,n,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((n+o)/2),p=c((n+o)/2),m=l((n-o)/2),f=c((n-o)/2),_=l((o-n)/2),y=c((o-n)/2);switch(a){case"XYX":t.set(h*p,u*m,u*f,h*d);break;case"YZY":t.set(u*f,h*p,u*m,h*d);break;case"ZXZ":t.set(u*m,u*f,h*p,h*d);break;case"XZX":t.set(h*p,u*y,u*_,h*d);break;case"YXY":t.set(u*_,h*p,u*y,h*d);break;case"ZYZ":t.set(u*y,u*_,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Hn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Ft(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Yc={DEG2RAD:qs,RAD2DEG:vs,generateUUID:Rn,clamp:$t,euclideanModulo:Sa,mapLinear:Nu,inverseLerp:Ou,lerp:Ys,damp:Du,pingpong:Uu,smoothstep:Bu,smootherstep:Hu,randInt:zu,randFloat:Gu,randFloatSpread:ku,seededRandom:Wu,degToRad:Vu,radToDeg:Xu,isPowerOfTwo:qu,ceilPowerOfTwo:Yu,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:Ju,normalize:Ft,denormalize:Hn};class le{constructor(t=0,n=0){le.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos($t(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),o=Math.sin(n),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(t,n,s,o,a,l,c,h,u){if(ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u)}set(t,n,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=n,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],p=s[7],m=s[2],f=s[5],_=s[8],y=o[0],M=o[3],g=o[6],x=o[1],A=o[4],v=o[7],w=o[2],O=o[5],C=o[8];return a[0]=l*y+c*x+h*w,a[3]=l*M+c*A+h*O,a[6]=l*g+c*v+h*C,a[1]=u*y+d*x+p*w,a[4]=u*M+d*A+p*O,a[7]=u*g+d*v+p*C,a[2]=m*y+f*x+_*w,a[5]=m*M+f*A+_*O,a[8]=m*g+f*v+_*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return n*l*d-n*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=d*l-c*u,m=c*h-d*a,f=u*a-l*h,_=n*p+s*m+o*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=p*y,t[1]=(o*u-d*s)*y,t[2]=(c*s-o*l)*y,t[3]=m*y,t[4]=(d*n-o*h)*y,t[5]=(o*a-c*n)*y,t[6]=f*y,t[7]=(s*h-u*n)*y,t[8]=(l*n-s*a)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Oo.makeScale(t,n)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,n){return this.premultiply(Oo.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Oo=new ft;function Kc(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function js(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zu(){let t=js("canvas");return t.style.display="block",t}var Sl={};function Vs(t){if(t in Sl)return;Sl[t]=!0,console.warn(t)}function $u(t,n,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function ju(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function Qu(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var bt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=ii(t.r),t.g=ii(t.g),t.b=ii(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=ys(t.r),t.g=ys(t.g),t.b=ys(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ii(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ys(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var El=[0.64,0.33,0.3,0.6,0.15,0.06],Tl=[0.2126,0.7152,0.0722],Al=[0.3127,0.329],wl=new ft().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Rl=new ft().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);bt.define({["srgb-linear"]:{primaries:El,whitePoint:Al,transfer:"linear",toXYZ:wl,fromXYZ:Rl,luminanceCoefficients:Tl,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:El,whitePoint:Al,transfer:"srgb",toXYZ:wl,fromXYZ:Rl,luminanceCoefficients:Tl,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Qi;class Jc{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Qi===void 0)Qi=js("canvas");Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=Qi}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=js("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=ii(a[l]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(ii(n[s]/255)*255);else n[s]=ii(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var ed=0;class Ea{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Do(o[l].image));else a.push(Do(o[l]))}else a=Do(o);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function Do(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Jc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var td=0;class Kt extends Ui{constructor(t=Kt.DEFAULT_IMAGE,n=Kt.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=Kt.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Rn(),this.name="",this.source=new Ea(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=300;Kt.DEFAULT_ANISOTROPY=1;class Pt{constructor(t=0,n=0,s=0,o=1){Pt.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*n+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*n+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*n+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*n+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],f=h[5],_=h[9],y=h[2],M=h[6],g=h[10];if(Math.abs(d-m)<0.01&&Math.abs(p-y)<0.01&&Math.abs(_-M)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(p+y)<0.1&&Math.abs(_+M)<0.1&&Math.abs(u+f+g-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(u+1)/2,v=(f+1)/2,w=(g+1)/2,O=(d+m)/4,C=(p+y)/4,P=(_+M)/4;if(A>v&&A>w)if(A<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(A),o=O/s,a=C/s;else if(v>w)if(v<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(v),s=O/o,a=P/o;else if(w<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(w),s=C/a,o=P/a;return this.set(s,o,a,n),this}let x=Math.sqrt((M-_)*(M-_)+(p-y)*(p-y)+(m-d)*(m-d));if(Math.abs(x)<0.001)x=1;return this.x=(M-_)/x,this.y=(p-y)/x,this.z=(m-d)/x,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zc extends Ui{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Pt(0,0,t,n),this.scissorTest=!1,this.viewport=new Pt(0,0,t,n);let o={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new Kt(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new Ea(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Zc{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class Ta extends Kt{constructor(t=null,n=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $c extends Kt{constructor(t=null,n=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],p=s[o+3],m=a[l+0],f=a[l+1],_=a[l+2],y=a[l+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=f,t[n+2]=_,t[n+3]=y;return}if(p!==y||h!==m||u!==f||d!==_){let M=1-c,g=h*m+u*f+d*_+p*y,x=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let w=Math.sqrt(A),O=Math.atan2(w,g*x);M=Math.sin(M*O)/w,c=Math.sin(c*O)/w}let v=c*x;if(h=h*M+m*v,u=u*M+f*v,d=d*M+_*v,p=p*M+y*v,M===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=w,u*=w,d*=w,p*=w}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],p=a[l],m=a[l+1],f=a[l+2],_=a[l+3];return t[n]=c*_+d*p+h*f-u*m,t[n+1]=h*_+d*m+u*p-c*f,t[n+2]=u*_+d*f+c*m-h*p,t[n+3]=d*_-c*p-h*m-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),p=c(a/2),m=h(s/2),f=h(o/2),_=h(a/2);switch(l){case"XYZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"YXZ":this._x=m*d*p+u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"ZXY":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p-m*f*_;break;case"ZYX":this._x=m*d*p-u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p+m*f*_;break;case"YZX":this._x=m*d*p+u*f*_,this._y=u*f*p+m*d*_,this._z=u*d*_-m*f*p,this._w=u*d*p-m*f*_;break;case"XZY":this._x=m*d*p-u*f*_,this._y=u*f*p-m*d*_,this._z=u*d*_+m*f*p,this._w=u*d*p+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=s+c+p;if(m>0){let f=0.5/Math.sqrt(m+1);this._w=0.25/f,this._x=(d-h)*f,this._y=(a-u)*f,this._z=(l-o)*f}else if(s>c&&s>p){let f=2*Math.sqrt(1+s-c-p);this._w=(d-h)/f,this._x=0.25*f,this._y=(o+l)/f,this._z=(a+u)/f}else if(c>p){let f=2*Math.sqrt(1+c-s-p);this._w=(a-u)/f,this._x=(o+l)/f,this._y=0.25*f,this._z=(h+d)/f}else{let f=2*Math.sqrt(1+p-s-c);this._w=(l-o)/f,this._x=(a+u)/f,this._y=(h+d)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=n;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let f=1-n;return this._w=f*l+n*this._w,this._x=f*s+n*this._x,this._y=f*o+n*this._y,this._z=f*a+n*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),p=Math.sin((1-n)*d)/u,m=Math.sin(n*d)/u;return this._w=l*p+this._w*m,this._x=s*p+this._x*m,this._y=o*p+this._y*m,this._z=a*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,n=0,s=0){L.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Cl.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*o,this.y=a[1]*n+a[4]*s+a[7]*o,this.z=a[2]*n+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*n+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*n+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*n+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let n=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*n-a*o),p=2*(a*s-l*n);return this.x=n+h*u+l*p-c*d,this.y=s+h*d+c*u-a*p,this.z=o+h*p+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*o,this.y=a[1]*n+a[5]*s+a[9]*o,this.z=a[2]*n+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=n;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos($t(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Uo=new L,Cl=new pn;class xn{constructor(t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Dn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Dn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=Dn.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,Dn);else Dn.fromBufferAttribute(a,l);Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();br.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();br.copy(s.boundingBox)}br.applyMatrix4(t.matrixWorld),this.union(br)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Sr.subVectors(this.max,Fs),es.subVectors(t.a,Fs),ts.subVectors(t.b,Fs),ns.subVectors(t.c,Fs),oi.subVectors(ts,es),ai.subVectors(ns,ts),Ai.subVectors(es,ns);let n=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ai.y,Ai.x,0];if(!Bo(n,es,ts,ns,Sr))return!1;if(n=[1,0,0,0,1,0,0,0,1],!Bo(n,es,ts,ns,Sr))return!1;return Er.crossVectors(oi,ai),n=[Er.x,Er.y,Er.z],Bo(n,es,ts,ns,Sr)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Dn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return $n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var $n=[new L,new L,new L,new L,new L,new L,new L,new L],Dn=new L,br=new xn,es=new L,ts=new L,ns=new L,oi=new L,ai=new L,Ai=new L,Fs=new L,Sr=new L,Er=new L,wi=new L;function Bo(t,n,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){wi.fromArray(t,l);let h=a.x*Math.abs(wi.x)+a.y*Math.abs(wi.y)+a.z*Math.abs(wi.z),u=n.dot(wi),d=s.dot(wi),p=o.dot(wi);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var nd=new xn,Ns=new L,Ho=new L;class Pn{constructor(t=new L,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else nd.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let n=Ns.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),o=(s-this.radius)*0.5;this.center.addScaledVector(Ns,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Ho)),this.expandByPoint(Ns.copy(t.center).sub(Ho));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var jn=new L,zo=new L,Tr=new L,li=new L,Go=new L,Ar=new L,ko=new L;class sr{constructor(t=new L,n=new L(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=jn.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return jn.copy(this.origin).addScaledVector(this.direction,n),jn.distanceToSquared(t)}distanceSqToSegment(t,n,s,o){zo.copy(t).add(n).multiplyScalar(0.5),Tr.copy(n).sub(t).normalize(),li.copy(this.origin).sub(zo);let a=t.distanceTo(n)*0.5,l=-this.direction.dot(Tr),c=li.dot(this.direction),h=-li.dot(Tr),u=li.lengthSq(),d=Math.abs(1-l*l),p,m,f,_;if(d>0)if(p=l*h-c,m=l*c-h,_=a*d,p>=0)if(m>=-_)if(m<=_){let y=1/d;p*=y,m*=y,f=p*(p+l*m+2*c)+m*(l*p+m+2*h)+u}else m=a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else m=-a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else if(m<=-_)p=Math.max(0,-(-l*a+c)),m=p>0?-a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else if(m<=_)p=0,m=Math.min(Math.max(-a,-h),a),f=m*(m+2*h)+u;else p=Math.max(0,-(l*a+c)),m=p>0?a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else m=l>0?-a:a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(zo).addScaledVector(Tr,m);return f}intersectSphere(t,n){jn.subVectors(t.center,this.origin);let s=jn.dot(this.direction),o=jn.dot(jn)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,n,s,o,a){Go.subVectors(n,t),Ar.subVectors(s,t),ko.crossVectors(Go,Ar);let l=this.direction.dot(ko),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;li.subVectors(this.origin,t);let h=c*this.direction.dot(Ar.crossVectors(li,Ar));if(h<0)return null;let u=c*this.direction.dot(Go.cross(li));if(u<0)return null;if(h+u>l)return null;let d=-c*li.dot(ko);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M){if(st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M)}set(t,n,s,o,a,l,c,h,u,d,p,m,f,_,y,M){let g=this.elements;return g[0]=t,g[4]=n,g[8]=s,g[12]=o,g[1]=a,g[5]=l,g[9]=c,g[13]=h,g[2]=u,g[6]=d,g[10]=p,g[14]=m,g[3]=f,g[7]=_,g[11]=y,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,o=1/is.setFromMatrixColumn(t,0).length(),a=1/is.setFromMatrixColumn(t,1).length(),l=1/is.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*l,n[9]=s[9]*l,n[10]=s[10]*l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let m=l*d,f=l*p,_=c*d,y=c*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=f+_*u,n[5]=m-y*u,n[9]=-c*h,n[2]=y-m*u,n[6]=_+f*u,n[10]=l*h}else if(t.order==="YXZ"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m+y*c,n[4]=_*c-f,n[8]=l*u,n[1]=l*p,n[5]=l*d,n[9]=-c,n[2]=f*c-_,n[6]=y+m*c,n[10]=l*h}else if(t.order==="ZXY"){let m=h*d,f=h*p,_=u*d,y=u*p;n[0]=m-y*c,n[4]=-l*p,n[8]=_+f*c,n[1]=f+_*c,n[5]=l*d,n[9]=y-m*c,n[2]=-l*u,n[6]=c,n[10]=l*h}else if(t.order==="ZYX"){let m=l*d,f=l*p,_=c*d,y=c*p;n[0]=h*d,n[4]=_*u-f,n[8]=m*u+y,n[1]=h*p,n[5]=y*u+m,n[9]=f*u-_,n[2]=-u,n[6]=c*h,n[10]=l*h}else if(t.order==="YZX"){let m=l*h,f=l*u,_=c*h,y=c*u;n[0]=h*d,n[4]=y-m*p,n[8]=_*p+f,n[1]=p,n[5]=l*d,n[9]=-c*d,n[2]=-u*d,n[6]=f*p+_,n[10]=m-y*p}else if(t.order==="XZY"){let m=l*h,f=l*u,_=c*h,y=c*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+y,n[5]=l*d,n[9]=f*p-_,n[2]=_*p-f,n[6]=c*d,n[10]=y*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,n,s){let o=this.elements;if(bn.subVectors(t,n),bn.lengthSq()===0)bn.z=1;if(bn.normalize(),ci.crossVectors(s,bn),ci.lengthSq()===0){if(Math.abs(s.z)===1)bn.x+=0.0001;else bn.z+=0.0001;bn.normalize(),ci.crossVectors(s,bn)}return ci.normalize(),wr.crossVectors(bn,ci),o[0]=ci.x,o[4]=wr.x,o[8]=bn.x,o[1]=ci.y,o[5]=wr.y,o[9]=bn.y,o[2]=ci.z,o[6]=wr.z,o[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],p=s[5],m=s[9],f=s[13],_=s[2],y=s[6],M=s[10],g=s[14],x=s[3],A=s[7],v=s[11],w=s[15],O=o[0],C=o[4],P=o[8],W=o[12],T=o[1],E=o[5],D=o[9],V=o[13],Z=o[2],J=o[6],te=o[10],Q=o[14],ce=o[3],q=o[7],be=o[11],Se=o[15];return a[0]=l*O+c*T+h*Z+u*ce,a[4]=l*C+c*E+h*J+u*q,a[8]=l*P+c*D+h*te+u*be,a[12]=l*W+c*V+h*Q+u*Se,a[1]=d*O+p*T+m*Z+f*ce,a[5]=d*C+p*E+m*J+f*q,a[9]=d*P+p*D+m*te+f*be,a[13]=d*W+p*V+m*Q+f*Se,a[2]=_*O+y*T+M*Z+g*ce,a[6]=_*C+y*E+M*J+g*q,a[10]=_*P+y*D+M*te+g*be,a[14]=_*W+y*V+M*Q+g*Se,a[3]=x*O+A*T+v*Z+w*ce,a[7]=x*C+A*E+v*J+w*q,a[11]=x*P+A*D+v*te+w*be,a[15]=x*W+A*V+v*Q+w*Se,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],f=t[14],_=t[3],y=t[7],M=t[11],g=t[15];return _*(+a*h*p-o*u*p-a*c*m+s*u*m+o*c*f-s*h*f)+y*(+n*h*f-n*u*m+a*l*m-o*l*f+o*u*d-a*h*d)+M*(+n*u*p-n*c*f-a*l*p+s*l*f+a*c*d-s*u*d)+g*(-o*c*d-n*h*p+n*c*m+o*l*p-s*l*m+s*h*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=n,o[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],f=t[11],_=t[12],y=t[13],M=t[14],g=t[15],x=p*M*u-y*m*u+y*h*f-c*M*f-p*h*g+c*m*g,A=_*m*u-d*M*u-_*h*f+l*M*f+d*h*g-l*m*g,v=d*y*u-_*p*u+_*c*f-l*y*f-d*c*g+l*p*g,w=_*p*h-d*y*h-_*c*m+l*y*m+d*c*M-l*p*M,O=n*x+s*A+o*v+a*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/O;return t[0]=x*C,t[1]=(y*m*a-p*M*a-y*o*f+s*M*f+p*o*g-s*m*g)*C,t[2]=(c*M*a-y*h*a+y*o*u-s*M*u-c*o*g+s*h*g)*C,t[3]=(p*h*a-c*m*a-p*o*u+s*m*u+c*o*f-s*h*f)*C,t[4]=A*C,t[5]=(d*M*a-_*m*a+_*o*f-n*M*f-d*o*g+n*m*g)*C,t[6]=(_*h*a-l*M*a-_*o*u+n*M*u+l*o*g-n*h*g)*C,t[7]=(l*m*a-d*h*a+d*o*u-n*m*u-l*o*f+n*h*f)*C,t[8]=v*C,t[9]=(_*p*a-d*y*a-_*s*f+n*y*f+d*s*g-n*p*g)*C,t[10]=(l*y*a-_*c*a+_*s*u-n*y*u-l*s*g+n*c*g)*C,t[11]=(d*c*a-l*p*a-d*s*u+n*p*u+l*s*f-n*c*f)*C,t[12]=w*C,t[13]=(d*y*o-_*p*o+_*s*m-n*y*m-d*s*M+n*p*M)*C,t[14]=(_*c*o-l*y*o-_*s*h+n*y*h+l*s*M-n*c*M)*C,t[15]=(l*p*o-d*c*o+d*s*h-n*p*h-l*s*m+n*c*m)*C,this}scale(t){let n=this.elements,{x:s,y:o,z:a}=t;return n[0]*=s,n[4]*=o,n[8]*=a,n[1]*=s,n[5]*=o,n[9]*=a,n[2]*=s,n[6]*=o,n[10]*=a,n[3]*=s,n[7]*=o,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),o=Math.sin(n),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=n,u=a+a,d=l+l,p=c+c,m=a*u,f=a*d,_=a*p,y=l*d,M=l*p,g=c*p,x=h*u,A=h*d,v=h*p,{x:w,y:O,z:C}=s;return o[0]=(1-(y+g))*w,o[1]=(f+v)*w,o[2]=(_-A)*w,o[3]=0,o[4]=(f-v)*O,o[5]=(1-(m+g))*O,o[6]=(M+x)*O,o[7]=0,o[8]=(_+A)*C,o[9]=(M-x)*C,o[10]=(1-(m+y))*C,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){let o=this.elements,a=is.set(o[0],o[1],o[2]).length(),l=is.set(o[4],o[5],o[6]).length(),c=is.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],Un.copy(this);let u=1/a,d=1/l,p=1/c;return Un.elements[0]*=u,Un.elements[1]*=u,Un.elements[2]*=u,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,n.setFromRotationMatrix(Un),s.x=a,s.y=l,s.z=c,this}makePerspective(t,n,s,o,a,l,c=2000){let h=this.elements,u=2*a/(n-t),d=2*a/(s-o),p=(n+t)/(n-t),m=(s+o)/(s-o),f,_;if(c===2000)f=-(l+a)/(l-a),_=-2*l*a/(l-a);else if(c===2001)f=-l/(l-a),_=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,s,o,a,l,c=2000){let h=this.elements,u=1/(n-t),d=1/(s-o),p=1/(l-a),m=(n+t)*u,f=(s+o)*d,_,y;if(c===2000)_=(l+a)*p,y=-2*p;else if(c===2001)_=a*p,y=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=y,h[14]=-_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var is=new L,Un=new st,id=new L(0,0,0),sd=new L(1,1,1),ci=new L,wr=new L,bn=new L,Pl=new st,Il=new pn;class Cn{constructor(t=0,n=0,s=0,o=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],p=o[2],m=o[6],f=o[10];switch(n){case"XYZ":if(this._y=Math.asin($t(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,f),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$t(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,f),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin($t(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,f),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-$t(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,f),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin($t(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(c,f);break;case"XZY":if(this._z=Math.asin(-$t(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return Pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pl,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Aa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var rd=0,Ll=new L,ss=new pn,Qn=new st,Rr=new L,Os=new L,od=new L,ad=new pn,Fl=new L(1,0,0),Nl=new L(0,1,0),Ol=new L(0,0,1),Dl={type:"added"},ld={type:"removed"},rs={type:"childadded",child:null},Wo={type:"childremoved",child:null};class Ot extends Ui{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();let t=new L,n=new Cn,s=new pn,o=new L(1,1,1);function a(){s.setFromEuler(n,!1)}function l(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new st},normalMatrix:{value:new ft}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ss.setFromAxisAngle(t,n),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,n){return ss.setFromAxisAngle(t,n),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,n){return Ll.copy(t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)Rr.copy(t);else Rr.set(t,n,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Qn.lookAt(Os,Rr,this.up);else Qn.lookAt(Rr,Os,this.up);if(this.quaternion.setFromRotationMatrix(Qn),o)Qn.extractRotation(o.matrixWorld),ss.setFromRotationMatrix(Qn),this.quaternion.premultiply(ss.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),rs.child=t,this.dispatchEvent(rs),rs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(ld),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,n);if(l!==void 0)return l}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];a(t.shapes,p)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(n){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),p=l(t.shapes),m=l(t.skeletons),f=l(t.animations),_=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(p.length>0)s.shapes=p;if(m.length>0)s.skeletons=m;if(f.length>0)s.animations=f;if(_.length>0)s.nodes=_}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new L,ei=new L,Vo=new L,ti=new L,os=new L,as=new L,Ul=new L,Xo=new L,qo=new L,Yo=new L,Ko=new Pt,Jo=new Pt,Zo=new Pt;class wn{constructor(t=new L,n=new L,s=new L){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),Bn.subVectors(t,n),o.cross(Bn);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,n,s,o,a){Bn.subVectors(o,n),ei.subVectors(s,n),Vo.subVectors(t,n);let l=Bn.dot(Bn),c=Bn.dot(ei),h=Bn.dot(Vo),u=ei.dot(ei),d=ei.dot(Vo),p=l*u-c*c;if(p===0)return a.set(0,0,0),null;let m=1/p,f=(u*h-c*d)*m,_=(l*d-c*h)*m;return a.set(1-f-_,_,f)}static containsPoint(t,n,s,o){if(this.getBarycoord(t,n,s,o,ti)===null)return!1;return ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,n,s,o,a,l,c,h){if(this.getBarycoord(t,n,s,o,ti)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,ti.x),h.addScaledVector(l,ti.y),h.addScaledVector(c,ti.z),h}static getInterpolatedAttribute(t,n,s,o,a,l){return Ko.setScalar(0),Jo.setScalar(0),Zo.setScalar(0),Ko.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),Zo.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Ko,a.x),l.addScaledVector(Jo,a.y),l.addScaledVector(Zo,a.z),l}static isFrontFacing(t,n,s,o){return Bn.subVectors(s,n),ei.subVectors(t,n),Bn.cross(ei).dot(o)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Bn.cross(ei).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return wn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,a){return wn.getInterpolation(t,this.a,this.b,this.c,n,s,o,a)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,o=this.b,a=this.c,l,c;os.subVectors(o,s),as.subVectors(a,s),Xo.subVectors(t,s);let h=os.dot(Xo),u=as.dot(Xo);if(h<=0&&u<=0)return n.copy(s);qo.subVectors(t,o);let d=os.dot(qo),p=as.dot(qo);if(d>=0&&p<=d)return n.copy(o);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),n.copy(s).addScaledVector(os,l);Yo.subVectors(t,a);let f=os.dot(Yo),_=as.dot(Yo);if(_>=0&&f<=_)return n.copy(a);let y=f*u-h*_;if(y<=0&&u>=0&&_<=0)return c=u/(u-_),n.copy(s).addScaledVector(as,c);let M=d*_-f*p;if(M<=0&&p-d>=0&&f-_>=0)return Ul.subVectors(a,o),c=(p-d)/(p-d+(f-_)),n.copy(o).addScaledVector(Ul,c);let g=1/(M+y+m);return l=y*g,c=m*g,n.copy(s).addScaledVector(os,l).addScaledVector(as,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function $o(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class ke{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,bt.toWorkingColorSpace(this,n),this}setRGB(t,n,s,o=bt.workingColorSpace){return this.r=t,this.g=n,this.b=s,bt.toWorkingColorSpace(this,o),this}setHSL(t,n,s,o=bt.workingColorSpace){if(t=Sa(t,1),n=$t(n,0,1),s=$t(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,l=2*s-a;this.r=$o(l,a,t+0.3333333333333333),this.g=$o(l,a,t),this.b=$o(l,a,t-0.3333333333333333)}return bt.toWorkingColorSpace(this,o),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(l===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=jc[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return bt.fromWorkingColorSpace(an.copy(this),t),Math.round($t(an.r*255,0,255))*65536+Math.round($t(an.g*255,0,255))*256+Math.round($t(an.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=bt.workingColorSpace){bt.fromWorkingColorSpace(an.copy(this),n);let{r:s,g:o,b:a}=an,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let p=l-c;switch(u=d<=0.5?p/(l+c):p/(2-l-c),l){case s:h=(o-a)/p+(o<a?6:0);break;case o:h=(a-s)/p+2;break;case a:h=(s-o)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=bt.workingColorSpace){return bt.fromWorkingColorSpace(an.copy(this),n),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t="srgb"){bt.fromWorkingColorSpace(an.copy(this),t);let{r:n,g:s,b:o}=an;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+n,hi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(hi),t.getHSL(Cr);let s=Ys(hi.h,Cr.h,n),o=Ys(hi.s,Cr.s,n),a=Ys(hi.l,Cr.l,n);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*o,this.g=a[1]*n+a[4]*s+a[7]*o,this.b=a[2]*n+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new ke;ke.NAMES=jc;var cd=0;class En extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Rn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(n){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let o=n.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ln extends En{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Yt=new L,Pr=new le;class Ht{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Pr.fromBufferAttribute(this,n),Pr.applyMatrix3(t),this.setXY(n,Pr.x,Pr.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=Hn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=Ft(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Hn(n,this.array);return n}setX(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Hn(n,this.array);return n}setY(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Hn(n,this.array);return n}setZ(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Hn(n,this.array);return n}setW(t,n){if(this.normalized)n=Ft(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array),o=Ft(o,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t*=this.itemSize,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array),o=Ft(o,this.array),a=Ft(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class wa extends Ht{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class Ra extends Ht{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class Ct extends Ht{constructor(t,n,s){super(new Float32Array(t),n,s)}}var hd=0,An=new st,jo=new Ot,ls=new L,Sn=new xn,Ds=new xn,nn=new L;class Dt extends Ui{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Kc(t))?Ra:wa)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new ft().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,n,s){return An.makeTranslation(t,n,s),this.applyMatrix4(An),this}scale(t,n,s){return An.makeScale(t,n,s),this.applyMatrix4(An),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ct(s,3))}else{for(let s=0,o=n.count;s<o;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new xn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];if(Sn.setFromBufferAttribute(a),this.morphTargetsRelative)nn.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(nn);else this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Pn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let s=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),n)for(let a=0,l=n.length;a<l;a++){let c=n[a];if(Ds.setFromBufferAttribute(c),this.morphTargetsRelative)nn.addVectors(Sn.min,Ds.min),Sn.expandByPoint(nn),nn.addVectors(Sn.max,Ds.max),Sn.expandByPoint(nn);else Sn.expandByPoint(Ds.min),Sn.expandByPoint(Ds.max)}Sn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)nn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(nn));if(n)for(let a=0,l=n.length;a<l;a++){let c=n[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(nn.fromBufferAttribute(c,u),h)ls.fromBufferAttribute(t,u),nn.add(ls);o=Math.max(o,s.distanceToSquared(nn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Ht(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let P=0;P<s.count;P++)c[P]=new L,h[P]=new L;let u=new L,d=new L,p=new L,m=new le,f=new le,_=new le,y=new L,M=new L;function g(P,W,T){u.fromBufferAttribute(s,P),d.fromBufferAttribute(s,W),p.fromBufferAttribute(s,T),m.fromBufferAttribute(a,P),f.fromBufferAttribute(a,W),_.fromBufferAttribute(a,T),d.sub(u),p.sub(u),f.sub(m),_.sub(m);let E=1/(f.x*_.y-_.x*f.y);if(!isFinite(E))return;y.copy(d).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(E),M.copy(p).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(E),c[P].add(y),c[W].add(y),c[T].add(y),h[P].add(M),h[W].add(M),h[T].add(M)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let P=0,W=x.length;P<W;++P){let T=x[P],{start:E,count:D}=T;for(let V=E,Z=E+D;V<Z;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let A=new L,v=new L,w=new L,O=new L;function C(P){w.fromBufferAttribute(o,P),O.copy(w);let W=c[P];A.copy(W),A.sub(w.multiplyScalar(w.dot(W))).normalize(),v.crossVectors(O,W);let E=v.dot(h[P])<0?-1:1;l.setXYZW(P,A.x,A.y,A.z,E)}for(let P=0,W=x.length;P<W;++P){let T=x[P],{start:E,count:D}=T;for(let V=E,Z=E+D;V<Z;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ht(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let m=0,f=s.count;m<f;m++)s.setXYZ(m,0,0,0);let o=new L,a=new L,l=new L,c=new L,h=new L,u=new L,d=new L,p=new L;if(t)for(let m=0,f=t.count;m<f;m+=3){let _=t.getX(m+0),y=t.getX(m+1),M=t.getX(m+2);o.fromBufferAttribute(n,_),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),c.fromBufferAttribute(s,_),h.fromBufferAttribute(s,y),u.fromBufferAttribute(s,M),c.add(d),h.add(d),u.add(d),s.setXYZ(_,c.x,c.y,c.z),s.setXYZ(y,h.x,h.y,h.z),s.setXYZ(M,u.x,u.y,u.z)}else for(let m=0,f=n.count;m<f;m+=3)o.fromBufferAttribute(n,m+0),a.fromBufferAttribute(n,m+1),l.fromBufferAttribute(n,m+2),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)nn.fromBufferAttribute(t,n),nn.normalize(),t.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:p}=c,m=new u.constructor(h.length*d),f=0,_=0;for(let y=0,M=h.length;y<M;y++){if(c.isInterleavedBufferAttribute)f=h[y]*c.data.stride+c.offset;else f=h[y]*d;for(let g=0;g<d;g++)m[_++]=u[f++]}return new Ht(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Dt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);n.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++){let m=u[d],f=t(m,s);h.push(f)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let f=u[p];d.push(f.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(n))}let a=t.morphAttributes;for(let u in a){let d=[],p=a[u];for(let m=0,f=p.length;m<f;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let p=l[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Bl=new st,Ri=new sr,Ir=new Pn,Hl=new L,Lr=new L,Fr=new L,Nr=new L,Qo=new L,Or=new L,zl=new L,Dr=new L;class me extends Ot{constructor(t=new Dt,n=new ln){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,n){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){Or.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],p=a[h];if(d===0)continue;if(Qo.fromBufferAttribute(p,t),l)Or.addScaledVector(Qo,d);else Or.addScaledVector(Qo.sub(n),d)}n.add(Or)}return n}raycast(t,n){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ir.copy(s.boundingSphere),Ir.applyMatrix4(a),Ri.copy(t.ray).recast(t.near),Ir.containsPoint(Ri.origin)===!1){if(Ri.intersectSphere(Ir,Hl)===null)return;if(Ri.origin.distanceToSquared(Hl)>(t.far-t.near)**2)return}if(Bl.copy(a).invert(),Ri.copy(t.ray).applyMatrix4(Bl),s.boundingBox!==null){if(Ri.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,Ri)}_computeIntersections(t,n,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,{groups:m,drawRange:f}=a;if(c!==null)if(Array.isArray(l))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=l[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(c.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let O=c.getX(v),C=c.getX(v+1),P=c.getX(v+2);if(o=Ur(this,g,t,s,u,d,p,O,C,P),o)o.faceIndex=Math.floor(v/3),o.face.materialIndex=M.materialIndex,n.push(o)}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=c.getX(M),A=c.getX(M+1),v=c.getX(M+2);if(o=Ur(this,l,t,s,u,d,p,x,A,v),o)o.faceIndex=Math.floor(M/3),n.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let _=0,y=m.length;_<y;_++){let M=m[_],g=l[M.materialIndex],x=Math.max(M.start,f.start),A=Math.min(h.count,Math.min(M.start+M.count,f.start+f.count));for(let v=x,w=A;v<w;v+=3){let O=v,C=v+1,P=v+2;if(o=Ur(this,g,t,s,u,d,p,O,C,P),o)o.faceIndex=Math.floor(v/3),o.face.materialIndex=M.materialIndex,n.push(o)}}else{let _=Math.max(0,f.start),y=Math.min(h.count,f.start+f.count);for(let M=_,g=y;M<g;M+=3){let x=M,A=M+1,v=M+2;if(o=Ur(this,l,t,s,u,d,p,x,A,v),o)o.faceIndex=Math.floor(M/3),n.push(o)}}}}function ud(t,n,s,o,a,l,c,h){let u;if(n.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,n.side===0,h);if(u===null)return null;Dr.copy(h),Dr.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(Dr);if(d<s.near||d>s.far)return null;return{distance:d,point:Dr.clone(),object:t}}function Ur(t,n,s,o,a,l,c,h,u,d){t.getVertexPosition(h,Lr),t.getVertexPosition(u,Fr),t.getVertexPosition(d,Nr);let p=ud(t,n,s,o,Lr,Fr,Nr,zl);if(p){let m=new L;if(wn.getBarycoord(zl,Lr,Fr,Nr,m),a)p.uv=wn.getInterpolatedAttribute(a,h,u,d,m,new le);if(l)p.uv1=wn.getInterpolatedAttribute(l,h,u,d,m,new le);if(c){if(p.normal=wn.getInterpolatedAttribute(c,h,u,d,m,new L),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let f={a:h,b:u,c:d,normal:new L,materialIndex:0};wn.getNormal(Lr,Fr,Nr,f.normal),p.face=f,p.barycoord=m}return p}class _t extends Dt{constructor(t=1,n=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],p=[],m=0,f=0;_("z","y","x",-1,-1,s,n,t,l,a,0),_("z","y","x",1,-1,s,n,-t,l,a,1),_("x","z","y",1,1,t,s,n,o,l,2),_("x","z","y",1,-1,t,s,-n,o,l,3),_("x","y","z",1,-1,t,n,s,o,a,4),_("x","y","z",-1,-1,t,n,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function _(y,M,g,x,A,v,w,O,C,P,W){let T=v/C,E=w/P,D=v/2,V=w/2,Z=O/2,J=C+1,te=P+1,Q=0,ce=0,q=new L;for(let be=0;be<te;be++){let Se=be*E-V;for(let Je=0;Je<J;Je++){let ct=Je*T-D;q[y]=ct*x,q[M]=Se*A,q[g]=Z,u.push(q.x,q.y,q.z),q[y]=0,q[M]=0,q[g]=O>0?1:-1,d.push(q.x,q.y,q.z),p.push(Je/C),p.push(1-be/P),Q+=1}}for(let be=0;be<P;be++)for(let Se=0;Se<C;Se++){let Je=m+Se+J*be,ct=m+Se+J*(be+1),B=m+(Se+1)+J*(be+1),X=m+(Se+1)+J*be;h.push(Je,ct,X),h.push(ct,B,X),ce+=6}c.addGroup(f,ce,W),f+=ce,m+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(t){let n={};for(let s in t){n[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][o]=null;else n[s][o]=a.clone();else if(Array.isArray(a))n[s][o]=a.slice();else n[s][o]=a}}return n}function fn(t){let n={};for(let s=0;s<t.length;s++){let o=Ms(t[s]);for(let a in o)n[a]=o[a]}return n}function dd(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function Qc(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return bt.workingColorSpace}var fd={clone:Ms,merge:fn},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends En{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)n.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)n.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)n.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)n.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)n.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)n.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)n.uniforms[o]={type:"m4",value:l.toArray()};else n.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class Ca extends Ot{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ui=new L,Gl=new le,kl=new le;class jt extends Ca{constructor(t=50,n=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(qs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){ui.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,n){return this.getViewBounds(t,Gl,kl),n.subVectors(kl,Gl)}setViewOffset(t,n,s,o,a,l){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(qs*0.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,n-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var cs=-90,hs=1;class eh extends Ot{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new jt(cs,hs,t,n);o.layers=this.layers,this.add(o);let a=new jt(cs,hs,t,n);a.layers=this.layers,this.add(a);let l=new jt(cs,hs,t,n);l.layers=this.layers,this.add(l);let c=new jt(cs,hs,t,n);c.layers=this.layers,this.add(c);let h=new jt(cs,hs,t,n);h.layers=this.layers,this.add(h);let u=new jt(cs,hs,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,o,a,l,c,h]=n;for(let u of n)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(n,a),t.setRenderTarget(s,1,o),t.render(n,l),t.setRenderTarget(s,2,o),t.render(n,c),t.setRenderTarget(s,3,o),t.render(n,h),t.setRenderTarget(s,4,o),t.render(n,u),s.texture.generateMipmaps=y,t.setRenderTarget(s,5,o),t.render(n,d),t.setRenderTarget(p,m,f),t.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Pa extends Kt{constructor(t,n,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class th extends pi{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Pa(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _t(5,5,5),a=new zn({name:"CubemapFromEquirect",uniforms:Ms(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let l=new me(o,a),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new eh(1,10,this).update(t,l),n.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,n,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(n,s,o);t.setRenderTarget(a)}}var ea=new L,gd=new L,_d=new ft;class di{constructor(t=new L(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let o=ea.subVectors(s,n).cross(gd.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta(ea),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||_d.getNormalMatrix(t),o=this.coplanarPoint(ea).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ci=new Pn,Br=new L;class co{constructor(t=new di,n=new di,s=new di,o=new di,a=new di,l=new di){this.planes=[t,n,s,o,a,l]}set(t,n,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],p=o[6],m=o[7],f=o[8],_=o[9],y=o[10],M=o[11],g=o[12],x=o[13],A=o[14],v=o[15];if(s[0].setComponents(h-a,m-u,M-f,v-g).normalize(),s[1].setComponents(h+a,m+u,M+f,v+g).normalize(),s[2].setComponents(h+l,m+d,M+_,v+x).normalize(),s[3].setComponents(h-l,m-d,M-_,v-x).normalize(),s[4].setComponents(h-c,m-p,M-y,v-A).normalize(),n===2000)s[5].setComponents(h+c,m+p,M+y,v+A).normalize();else if(n===2001)s[5].setComponents(c,p,y,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Ci.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=0.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let n=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let o=n[s];if(Br.x=o.normal.x>0?t.max.x:t.min.x,Br.y=o.normal.y>0?t.max.y:t.min.y,Br.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nh(){let t=null,n=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function xd(t){let n=new WeakMap;function s(h,u){let{array:d,usage:p}=h,m=d.byteLength,f=t.createBuffer();t.bindBuffer(u,f),t.bufferData(u,d,p),h.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)_=t.HALF_FLOAT;else _=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:p,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,p);else{m.sort((_,y)=>_.start-y.start);let f=0;for(let _=1;_<m.length;_++){let y=m[f],M=m[_];if(M.start<=y.start+y.count+1)y.count=Math.max(y.count,M.start+M.count-y.start);else++f,m[f]=M}m.length=f+1;for(let _=0,y=m.length;_<y;_++){let M=m[_];t.bufferSubData(d,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=n.get(h);if(d===void 0)n.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class _i extends Dt{constructor(t=1,n=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};let a=t/2,l=n/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,p=t/c,m=n/h,f=[],_=[],y=[],M=[];for(let g=0;g<d;g++){let x=g*m-l;for(let A=0;A<u;A++){let v=A*p-a;_.push(v,-x,0),y.push(0,0,1),M.push(A/c),M.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<c;x++){let A=x+u*g,v=x+u*(g+1),w=x+1+u*(g+1),O=x+1+u*g;f.push(A,v,O),f.push(v,w,O)}this.setIndex(f),this.setAttribute("position",new Ct(_,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,xf=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`;var vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Np=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,Gp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:yd,alphahash_pars_fragment:vd,alphamap_fragment:Md,alphamap_pars_fragment:bd,alphatest_fragment:Sd,alphatest_pars_fragment:Ed,aomap_fragment:Td,aomap_pars_fragment:Ad,batching_pars_vertex:wd,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Ud,color_fragment:Bd,color_pars_fragment:Hd,color_pars_vertex:zd,color_vertex:Gd,common:kd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Kd,colorspace_fragment:Jd,colorspace_pars_fragment:Zd,envmap_fragment:$d,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:ef,envmap_physical_pars_fragment:df,envmap_vertex:tf,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:rf,fog_pars_fragment:of,gradientmap_pars_fragment:af,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:uf,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:_f,lights_physical_pars_fragment:xf,lights_fragment_begin:yf,lights_fragment_maps:vf,lights_fragment_end:Mf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:wf,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:If,morphinstance_vertex:Lf,morphcolor_vertex:Ff,morphnormal_vertex:Nf,morphtarget_pars_vertex:Of,morphtarget_vertex:Df,normal_fragment_begin:Uf,normal_fragment_maps:Bf,normal_pars_fragment:Hf,normal_pars_vertex:zf,normal_vertex:Gf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:Yf,packing:Kf,premultiplied_alpha_fragment:Jf,project_vertex:Zf,dithering_fragment:$f,dithering_pars_fragment:jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:op,skinning_vertex:ap,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:xp,background_vert:yp,background_frag:vp,backgroundCube_vert:Mp,backgroundCube_frag:bp,cube_vert:Sp,cube_frag:Ep,depth_vert:Tp,depth_frag:Ap,distanceRGBA_vert:wp,distanceRGBA_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Ip,linedashed_frag:Lp,meshbasic_vert:Fp,meshbasic_frag:Np,meshlambert_vert:Op,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Bp,meshnormal_vert:Hp,meshnormal_frag:zp,meshphong_vert:Gp,meshphong_frag:kp,meshphysical_vert:Wp,meshphysical_frag:Vp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Yp,points_frag:Kp,shadow_vert:Jp,shadow_frag:Zp,sprite_vert:$p,sprite_frag:jp},we={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Vn={basic:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:fn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:fn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:fn([we.points,we.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:fn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:fn([we.common,we.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:fn([we.sprite,we.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:fn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:fn([we.lights,we.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Vn.physical={uniforms:fn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Hr={r:0,b:0,g:0},Pi=new Cn,Qp=new st;function em(t,n,s,o,a,l,c){let h=new ke(0),u=l===!0?0:1,d,p,m=null,f=0,_=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture)v=(A.backgroundBlurriness>0?s:n).get(v);return v}function M(A){let v=!1,w=y(A);if(w===null)x(h,u);else if(w&&w.isColor)x(w,1),v=!0;let O=t.xr.getEnvironmentBlendMode();if(O==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(O==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||v)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(A,v){let w=y(v);if(w&&(w.isCubeTexture||w.mapping===306)){if(p===void 0)p=new me(new _t(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ms(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)Pi.y*=-1,Pi.z*=-1;if(p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(Pi)),p.material.toneMapped=bt.getTransfer(w.colorSpace)!=="srgb",m!==w||f!==w.version||_!==t.toneMapping)p.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new me(new _i(2,2),new zn({name:"BackgroundMaterial",uniforms:Ms(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=bt.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||f!==w.version||_!==t.toneMapping)d.material.needsUpdate=!0,m=w,f=w.version,_=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function x(A,v){A.getRGB(Hr,Qc(t)),o.buffers.color.setClear(Hr.r,Hr.g,Hr.b,v,c)}return{getClearColor:function(){return h},setClearColor:function(A,v=1){h.set(A),u=v,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,x(h,u)},render:M,addToRenderList:g}}function tm(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=f(null),l=a,c=!1;function h(E,D,V,Z,J){let te=!1,Q=m(Z,V,D);if(l!==Q)l=Q,d(l.object);if(te=_(E,Z,V,J),te)y(E,Z,V,J);if(J!==null)n.update(J,t.ELEMENT_ARRAY_BUFFER);if(te||c){if(c=!1,w(E,D,V,Z),J!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(J).buffer)}}function u(){return t.createVertexArray()}function d(E){return t.bindVertexArray(E)}function p(E){return t.deleteVertexArray(E)}function m(E,D,V){let Z=V.wireframe===!0,J=o[E.id];if(J===void 0)J={},o[E.id]=J;let te=J[D.id];if(te===void 0)te={},J[D.id]=te;let Q=te[Z];if(Q===void 0)Q=f(u()),te[Z]=Q;return Q}function f(E){let D=[],V=[],Z=[];for(let J=0;J<s;J++)D[J]=0,V[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:Z,object:E,attributes:{},index:null}}function _(E,D,V,Z){let J=l.attributes,te=D.attributes,Q=0,ce=V.getAttributes();for(let q in ce)if(ce[q].location>=0){let Se=J[q],Je=te[q];if(Je===void 0){if(q==="instanceMatrix"&&E.instanceMatrix)Je=E.instanceMatrix;if(q==="instanceColor"&&E.instanceColor)Je=E.instanceColor}if(Se===void 0)return!0;if(Se.attribute!==Je)return!0;if(Je&&Se.data!==Je.data)return!0;Q++}if(l.attributesNum!==Q)return!0;if(l.index!==Z)return!0;return!1}function y(E,D,V,Z){let J={},te=D.attributes,Q=0,ce=V.getAttributes();for(let q in ce)if(ce[q].location>=0){let Se=te[q];if(Se===void 0){if(q==="instanceMatrix"&&E.instanceMatrix)Se=E.instanceMatrix;if(q==="instanceColor"&&E.instanceColor)Se=E.instanceColor}let Je={};if(Je.attribute=Se,Se&&Se.data)Je.data=Se.data;J[q]=Je,Q++}l.attributes=J,l.attributesNum=Q,l.index=Z}function M(){let E=l.newAttributes;for(let D=0,V=E.length;D<V;D++)E[D]=0}function g(E){x(E,0)}function x(E,D){let V=l.newAttributes,Z=l.enabledAttributes,J=l.attributeDivisors;if(V[E]=1,Z[E]===0)t.enableVertexAttribArray(E),Z[E]=1;if(J[E]!==D)t.vertexAttribDivisor(E,D),J[E]=D}function A(){let E=l.newAttributes,D=l.enabledAttributes;for(let V=0,Z=D.length;V<Z;V++)if(D[V]!==E[V])t.disableVertexAttribArray(V),D[V]=0}function v(E,D,V,Z,J,te,Q){if(Q===!0)t.vertexAttribIPointer(E,D,V,J,te);else t.vertexAttribPointer(E,D,V,Z,J,te)}function w(E,D,V,Z){M();let J=Z.attributes,te=V.getAttributes(),Q=D.defaultAttributeValues;for(let ce in te){let q=te[ce];if(q.location>=0){let be=J[ce];if(be===void 0){if(ce==="instanceMatrix"&&E.instanceMatrix)be=E.instanceMatrix;if(ce==="instanceColor"&&E.instanceColor)be=E.instanceColor}if(be!==void 0){let Se=be.normalized,Je=be.itemSize,ct=n.get(be);if(ct===void 0)continue;let{buffer:B,type:X,bytesPerElement:ye}=ct,ue=X===t.INT||X===t.UNSIGNED_INT||be.gpuType===1013;if(be.isInterleavedBufferAttribute){let de=be.data,De=de.stride,Ye=be.offset;if(de.isInstancedInterleavedBuffer){for(let Ue=0;Ue<q.locationSize;Ue++)x(q.location+Ue,de.meshPerAttribute);if(E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=de.meshPerAttribute*de.count}else for(let Ue=0;Ue<q.locationSize;Ue++)g(q.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,B);for(let Ue=0;Ue<q.locationSize;Ue++)v(q.location+Ue,Je/q.locationSize,X,Se,De*ye,(Ye+Je/q.locationSize*Ue)*ye,ue)}else{if(be.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)x(q.location+de,be.meshPerAttribute);if(E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0)Z._maxInstanceCount=be.meshPerAttribute*be.count}else for(let de=0;de<q.locationSize;de++)g(q.location+de);t.bindBuffer(t.ARRAY_BUFFER,B);for(let de=0;de<q.locationSize;de++)v(q.location+de,Je/q.locationSize,X,Se,Je*ye,Je/q.locationSize*de*ye,ue)}}else if(Q!==void 0){let Se=Q[ce];if(Se!==void 0)switch(Se.length){case 2:t.vertexAttrib2fv(q.location,Se);break;case 3:t.vertexAttrib3fv(q.location,Se);break;case 4:t.vertexAttrib4fv(q.location,Se);break;default:t.vertexAttrib1fv(q.location,Se)}}}}A()}function O(){W();for(let E in o){let D=o[E];for(let V in D){let Z=D[V];for(let J in Z)p(Z[J].object),delete Z[J];delete D[V]}delete o[E]}}function C(E){if(o[E.id]===void 0)return;let D=o[E.id];for(let V in D){let Z=D[V];for(let J in Z)p(Z[J].object),delete Z[J];delete D[V]}delete o[E.id]}function P(E){for(let D in o){let V=o[D];if(V[E.id]===void 0)continue;let Z=V[E.id];for(let J in Z)p(Z[J].object),delete Z[J];delete V[E.id]}}function W(){if(T(),c=!0,l===a)return;l=a,d(l.object)}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:W,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function nm(t,n,s){let o;function a(d){o=d}function l(d,p){t.drawArrays(o,d,p),s.update(p,o,1)}function c(d,p,m){if(m===0)return;t.drawArraysInstanced(o,d,p,m),s.update(p,o,m)}function h(d,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,p,0,m);let _=0;for(let y=0;y<m;y++)_+=p[y];s.update(_,o,1)}function u(d,p,m,f){if(m===0)return;let _=n.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<d.length;y++)c(d[y],p[y],f[y]);else{_.multiDrawArraysInstancedWEBGL(o,d,0,p,0,f,0,m);let y=0;for(let M=0;M<m;M++)y+=p[M]*f[M];s.update(y,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function im(t,n,s,o){let a;function l(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let P=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(P){if(P!==1023&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(P){let W=P===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(P!==1009&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!W)return!1;return!0}function u(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",p=u(d);if(p!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p;let m=s.logarithmicDepthBuffer===!0,f=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),O=y>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:O,maxSamples:C}}function sm(t){let n=this,s=null,o=0,a=!1,l=!1,c=new di,h=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let _=m.length!==0||f||o!==0||a;return a=f,o=m.length,_},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,f){s=p(m,f,0)},this.setState=function(m,f,_){let{clippingPlanes:y,clipIntersection:M,clipShadows:g}=m,x=t.get(m);if(!a||y===null||y.length===0||l&&!g)if(l)p(null);else d();else{let A=l?0:o,v=A*4,w=x.clippingState||null;u.value=w,w=p(y,f,v,_);for(let O=0;O!==v;++O)w[O]=s[O];x.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;n.numPlanes=o,n.numIntersection=0}function p(m,f,_,y){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=u.value,y!==!0||g===null){let x=_+M*4,A=f.matrixWorldInverse;if(h.getNormalMatrix(A),g===null||g.length<x)g=new Float32Array(x);for(let v=0,w=_;v!==M;++v,w+=4)c.copy(m[v]).applyMatrix4(A,h),c.normal.toArray(g,w),g[w+3]=c.constant}u.value=g,u.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,g}}function rm(t){let n=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new th(u.height);return d.fromEquirectangularTexture(t,c),n.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function l(){n=new WeakMap}return{get:o,dispose:l}}class rr extends Ca{constructor(t=-1,n=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+n,h=o-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var _s=4,Wl=[0.125,0.215,0.35,0.446,0.526,0.582],Fi=20,ta=new rr,Vl=new ke,na=null,ia=0,sa=0,ra=!1,Li=(1+Math.sqrt(5))/2,us=1/Li,Xl=[new L(-Li,us,0),new L(Li,us,0),new L(-us,0,Li),new L(us,0,Li),new L(0,Li,-us),new L(0,Li,us),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Qs{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,o=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=ql(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ql(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(a)),this._blurMaterial=am(a,t,n)}return o}_compileMaterial(t){let n=new me(this._lodPlanes[0],t);this._renderer.compile(n,ta)}_sceneToCubeUV(t,n,s,o){let c=new jt(90,1,n,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:p,toneMapping:m}=d;d.getClearColor(Vl),d.toneMapping=0,d.autoClear=!1;let f=new ln({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new me(new _t,f),y=!1,M=t.background;if(M){if(M.isColor)f.color.copy(M),t.background=null,y=!0}else f.color.copy(Vl),y=!0;for(let g=0;g<6;g++){let x=g%3;if(x===0)c.up.set(0,h[g],0),c.lookAt(u[g],0,0);else if(x===1)c.up.set(0,0,h[g]),c.lookAt(0,u[g],0);else c.up.set(0,h[g],0),c.lookAt(0,0,u[g]);let A=this._cubeSize;if(zr(o,x*A,g>2?A:0,A,A),d.setRenderTarget(o),y)d.render(_,c);d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=M}_textureToCubeUV(t,n){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=Kl();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Yl();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new me(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;zr(n,0,0,3*h,2*h),s.setRenderTarget(n),s.render(l,ta)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Xl[(o-a-1)%Xl.length];this._blur(t,a-1,a,l,c)}n.autoClear=s}_blur(t,n,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,n,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,n,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new me(this._lodPlanes[o],u),m=u.uniforms,f=this._sizeLods[s]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),y=a/_,M=isFinite(a)?1+Math.floor(d*y):Fi;if(M>Fi)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Fi}`);let g=[],x=0;for(let C=0;C<Fi;++C){let P=C/y,W=Math.exp(-P*P/2);if(g.push(W),C===0)x+=W;else if(C<M)x+=2*W}for(let C=0;C<g.length;C++)g[C]=g[C]/x;if(m.envMap.value=t.texture,m.samples.value=M,m.weights.value=g,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:A}=this;m.dTheta.value=_,m.mipInt.value=A-s;let v=this._sizeLods[o],w=3*v*(o>A-_s?o-A+_s:0),O=4*(this._cubeSize-v);zr(n,w,O,3*v,2*v),h.setRenderTarget(n),h.render(p,ta)}}function om(t){let n=[],s=[],o=[],a=t,l=t-_s+1+Wl.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-_s)u=Wl[c-t+_s-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),p=-d,m=1+d,f=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,y=6,M=3,g=2,x=1,A=new Float32Array(M*y*_),v=new Float32Array(g*y*_),w=new Float32Array(x*y*_);for(let C=0;C<_;C++){let P=C%3*2/3-1,W=C>2?0:-1,T=[P,W,0,P+0.6666666666666666,W,0,P+0.6666666666666666,W+1,0,P,W,0,P+0.6666666666666666,W+1,0,P,W+1,0];A.set(T,M*y*C),v.set(f,g*y*C);let E=[C,C,C,C,C,C];w.set(E,x*y*C)}let O=new Dt;if(O.setAttribute("position",new Ht(A,M)),O.setAttribute("uv",new Ht(v,g)),O.setAttribute("faceIndex",new Ht(w,x)),n.push(O),a>_s)a--}return{lodPlanes:n,sizeLods:s,sigmas:o}}function ql(t,n,s){let o=new pi(t,n,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function zr(t,n,s,o,a){t.viewport.set(n,s,o,a),t.scissor.set(n,s,o,a)}function am(t,n,s){let o=new Float32Array(Fi),a=new L(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yl(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function lm(t){let n=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let m=n.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(s===null)s=new Qs(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let _=h.image;if(d&&_&&_.height>0||p&&_&&a(_)){if(s===null)s=new Qs(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let p=0;p<d;p++)if(h[p]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=n.get(u);if(d!==void 0)n.delete(u),d.dispose()}function c(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function cm(t){let n={};function s(o){if(n[o]!==void 0)return n[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return n[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Vs("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function hm(t,n,s,o){let a={},l=new WeakMap;function c(m){let f=m.target;if(f.index!==null)n.remove(f.index);for(let y in f.attributes)n.remove(f.attributes[y]);for(let y in f.morphAttributes){let M=f.morphAttributes[y];for(let g=0,x=M.length;g<x;g++)n.remove(M[g])}f.removeEventListener("dispose",c),delete a[f.id];let _=l.get(f);if(_)n.remove(_),l.delete(f);if(o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;s.memory.geometries--}function h(m,f){if(a[f.id]===!0)return f;return f.addEventListener("dispose",c),a[f.id]=!0,s.memory.geometries++,f}function u(m){let f=m.attributes;for(let y in f)n.update(f[y],t.ARRAY_BUFFER);let _=m.morphAttributes;for(let y in _){let M=_[y];for(let g=0,x=M.length;g<x;g++)n.update(M[g],t.ARRAY_BUFFER)}}function d(m){let f=[],_=m.index,y=m.attributes.position,M=0;if(_!==null){let A=_.array;M=_.version;for(let v=0,w=A.length;v<w;v+=3){let O=A[v+0],C=A[v+1],P=A[v+2];f.push(O,C,C,P,P,O)}}else if(y!==void 0){let A=y.array;M=y.version;for(let v=0,w=A.length/3-1;v<w;v+=3){let O=v+0,C=v+1,P=v+2;f.push(O,C,C,P,P,O)}}else return;let g=new((Kc(f))?Ra:wa)(f,1);g.version=M;let x=l.get(m);if(x)n.remove(x);l.set(m,g)}function p(m){let f=l.get(m);if(f){let _=m.index;if(_!==null){if(f.version<_.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function um(t,n,s){let o;function a(f){o=f}let l,c;function h(f){l=f.type,c=f.bytesPerElement}function u(f,_){t.drawElements(o,_,l,f*c),s.update(_,o,1)}function d(f,_,y){if(y===0)return;t.drawElementsInstanced(o,_,l,f*c,y),s.update(_,o,y)}function p(f,_,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,_,0,l,f,0,y);let g=0;for(let x=0;x<y;x++)g+=_[x];s.update(g,o,1)}function m(f,_,y,M){if(y===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f.length;x++)d(f[x]/c,_[x],M[x]);else{g.multiDrawElementsInstancedWEBGL(o,_,0,l,f,0,M,0,y);let x=0;for(let A=0;A<y;A++)x+=_[A]*M[A];s.update(x,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function dm(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:o}}function fm(t,n,s){let o=new WeakMap,a=new Pt;function l(c,h,u){let d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,f=o.get(h);if(f===void 0||f.count!==m){let T=function(){P.dispose(),o.delete(h),h.removeEventListener("dispose",T)};if(f!==void 0)f.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],v=0;if(_===!0)v=1;if(y===!0)v=2;if(M===!0)v=3;let w=h.attributes.position.count*v,O=1;if(w>n.maxTextureSize)O=Math.ceil(w/n.maxTextureSize),w=n.maxTextureSize;let C=new Float32Array(w*O*4*m),P=new Ta(C,w,O,m);P.type=1015,P.needsUpdate=!0;let W=v*4;for(let E=0;E<m;E++){let D=g[E],V=x[E],Z=A[E],J=w*O*4*E;for(let te=0;te<D.count;te++){let Q=te*W;if(_===!0)a.fromBufferAttribute(D,te),C[J+Q+0]=a.x,C[J+Q+1]=a.y,C[J+Q+2]=a.z,C[J+Q+3]=0;if(y===!0)a.fromBufferAttribute(V,te),C[J+Q+4]=a.x,C[J+Q+5]=a.y,C[J+Q+6]=a.z,C[J+Q+7]=0;if(M===!0)a.fromBufferAttribute(Z,te),C[J+Q+8]=a.x,C[J+Q+9]=a.y,C[J+Q+10]=a.z,C[J+Q+11]=Z.itemSize===4?a.w:1}}f={count:m,texture:P,size:new le(w,O)},o.set(h,f),h.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let _=0;for(let M=0;M<d.length;M++)_+=d[M];let y=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",f.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:l}}function pm(t,n,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,p=u.geometry,m=n.get(u,p);if(a.get(m)!==d)n.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let f=u.skeleton;if(a.get(f)!==d)f.update(),a.set(f,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class La extends Kt{constructor(t,n,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var ih=new Kt,Jl=new La(1,1),sh=new Ta,rh=new $c,oh=new Pa,Zl=[],$l=[],jl=new Float32Array(16),Ql=new Float32Array(9),ec=new Float32Array(4);function Es(t,n,s){let o=t[0];if(o<=0||o>0)return t;let a=n*s,l=Zl[a];if(l===void 0)l=new Float32Array(a),Zl[a]=l;if(n!==0){o.toArray(l,0);for(let c=1,h=0;c!==n;++c)h+=s,t[c].toArray(l,h)}return l}function Qt(t,n){if(t.length!==n.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==n[s])return!1;return!0}function en(t,n){for(let s=0,o=n.length;s<o;s++)t[s]=n[s]}function ho(t,n){let s=$l[n];if(s===void 0)s=new Int32Array(n),$l[n]=s;for(let o=0;o!==n;++o)s[o]=t.allocateTextureUnit();return s}function mm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function gm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Qt(s,n))return;t.uniform2fv(this.addr,n),en(s,n)}}function _m(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if(Qt(s,n))return;t.uniform3fv(this.addr,n),en(s,n)}}function xm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Qt(s,n))return;t.uniform4fv(this.addr,n),en(s,n)}}function ym(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Qt(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),en(s,n)}else{if(Qt(s,o))return;ec.set(o),t.uniformMatrix2fv(this.addr,!1,ec),en(s,o)}}function vm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Qt(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),en(s,n)}else{if(Qt(s,o))return;Ql.set(o),t.uniformMatrix3fv(this.addr,!1,Ql),en(s,o)}}function Mm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Qt(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),en(s,n)}else{if(Qt(s,o))return;jl.set(o),t.uniformMatrix4fv(this.addr,!1,jl),en(s,o)}}function bm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function Sm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Qt(s,n))return;t.uniform2iv(this.addr,n),en(s,n)}}function Em(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Qt(s,n))return;t.uniform3iv(this.addr,n),en(s,n)}}function Tm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Qt(s,n))return;t.uniform4iv(this.addr,n),en(s,n)}}function Am(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function wm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Qt(s,n))return;t.uniform2uiv(this.addr,n),en(s,n)}}function Rm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Qt(s,n))return;t.uniform3uiv(this.addr,n),en(s,n)}}function Cm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Qt(s,n))return;t.uniform4uiv(this.addr,n),en(s,n)}}function Pm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Jl.compareFunction=515,l=Jl;else l=ih;s.setTexture2D(n||l,a)}function Im(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(n||rh,a)}function Lm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(n||oh,a)}function Fm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(n||sh,a)}function Nm(t){switch(t){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return ym;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return wm;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Fm}}function Om(t,n){t.uniform1fv(this.addr,n)}function Dm(t,n){let s=Es(n,this.size,2);t.uniform2fv(this.addr,s)}function Um(t,n){let s=Es(n,this.size,3);t.uniform3fv(this.addr,s)}function Bm(t,n){let s=Es(n,this.size,4);t.uniform4fv(this.addr,s)}function Hm(t,n){let s=Es(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function zm(t,n){let s=Es(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Gm(t,n){let s=Es(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function km(t,n){t.uniform1iv(this.addr,n)}function Wm(t,n){t.uniform2iv(this.addr,n)}function Vm(t,n){t.uniform3iv(this.addr,n)}function Xm(t,n){t.uniform4iv(this.addr,n)}function qm(t,n){t.uniform1uiv(this.addr,n)}function Ym(t,n){t.uniform2uiv(this.addr,n)}function Km(t,n){t.uniform3uiv(this.addr,n)}function Jm(t,n){t.uniform4uiv(this.addr,n)}function Zm(t,n,s){let o=this.cache,a=n.length,l=ho(s,a);if(!Qt(o,l))t.uniform1iv(this.addr,l),en(o,l);for(let c=0;c!==a;++c)s.setTexture2D(n[c]||ih,l[c])}function $m(t,n,s){let o=this.cache,a=n.length,l=ho(s,a);if(!Qt(o,l))t.uniform1iv(this.addr,l),en(o,l);for(let c=0;c!==a;++c)s.setTexture3D(n[c]||rh,l[c])}function jm(t,n,s){let o=this.cache,a=n.length,l=ho(s,a);if(!Qt(o,l))t.uniform1iv(this.addr,l),en(o,l);for(let c=0;c!==a;++c)s.setTextureCube(n[c]||oh,l[c])}function Qm(t,n,s){let o=this.cache,a=n.length,l=ho(s,a);if(!Qt(o,l))t.uniform1iv(this.addr,l),en(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(n[c]||sh,l[c])}function e0(t){switch(t){case 5126:return Om;case 35664:return Dm;case 35665:return Um;case 35666:return Bm;case 35674:return Hm;case 35675:return zm;case 35676:return Gm;case 5124:case 35670:return km;case 35667:case 35671:return Wm;case 35668:case 35672:return Vm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Km;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}class ah{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=Nm(n.type)}}class lh{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=e0(n.type)}}class ch{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,n[c.id],s)}}}var oa=/(\w+)(\])?(\[|\.)?/g;function tc(t,n){t.seq.push(n),t.map[n.id]=n}function t0(t,n,s){let o=t.name,a=o.length;oa.lastIndex=0;while(!0){let l=oa.exec(o),c=oa.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){tc(s,d===void 0?new ah(h,t,n):new lh(h,t,n));break}else{let m=s.map[h];if(m===void 0)m=new ch(h),tc(s,m);s=m}}}class Ks{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);t0(a,l,this)}}setValue(t,n,s,o){let a=this.map[n];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,n,s){let o=n[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,n,s,o){for(let a=0,l=n.length;a!==l;++a){let c=n[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,n){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in n)s.push(l)}return s}}function nc(t,n,s){let o=t.createShader(n);return t.shaderSource(o,s),t.compileShader(o),o}var n0=37297,i0=0;function s0(t,n){let s=t.split(`
`),o=[],a=Math.max(n-6,0),l=Math.min(n+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===n?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var ic=new ft;function r0(t){bt._getMatrix(ic,bt.workingColorSpace,t);let n=`mat3( ${ic.elements.map((s)=>s.toFixed(4))} )`;switch(bt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function sc(t,n,s){let o=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+s0(t.getShaderSource(n),c)}else return a}function o0(t,n){let s=r0(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function a0(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Gr=new L;function l0(){bt.getLuminanceCoefficients(Gr);let t=Gr.x.toFixed(4),n=Gr.y.toFixed(4),s=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function c0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function h0(t){let n=[];for(let s in t){let o=t[s];if(o===!1)continue;n.push("#define "+s+" "+o)}return n.join(`
`)}function u0(t,n){let s={},o=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(n,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(n,c),locationSize:h}}return s}function Xs(t){return t!==""}function rc(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function oc(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(t){return t.replace(d0,p0)}var f0=new Map;function p0(t,n){let s=mt[n];if(s===void 0){let o=f0.get(n);if(o!==void 0)s=mt[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw Error("Can not resolve #include <"+n+">")}return ga(s)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(t){return t.replace(m0,g0)}function g0(t,n,s,o){let a="";for(let l=parseInt(n);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function lc(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function _0(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function x0(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function y0(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function v0(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function M0(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function b0(t,n,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=_0(s),d=x0(s),p=y0(s),m=v0(s),f=M0(s),_=c0(s),y=h0(l),M=a.createProgram(),g,x,A=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(Xs).join(`
`),g.length>0)g+=`
`;if(x=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(Xs).join(`
`),x.length>0)x+=`
`}else g=[lc(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),x=[lc(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+p:"",s.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?mt.tonemapping_pars_fragment:"",s.toneMapping!==0?a0("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,o0("linearToOutputTexel",s.outputColorSpace),l0(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(Xs).join(`
`);if(c=ga(c),c=rc(c,s),c=oc(c,s),h=ga(h),h=rc(h,s),h=oc(h,s),c=ac(c),h=ac(h),s.isRawShaderMaterial!==!0)A=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let v=A+g+c,w=A+x+h,O=nc(a,a.VERTEX_SHADER,v),C=nc(a,a.FRAGMENT_SHADER,w);if(a.attachShader(M,O),a.attachShader(M,C),s.index0AttributeName!==void 0)a.bindAttribLocation(M,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(M,0,"position");a.linkProgram(M);function P(D){if(t.debug.checkShaderErrors){let V=a.getProgramInfoLog(M).trim(),Z=a.getShaderInfoLog(O).trim(),J=a.getShaderInfoLog(C).trim(),te=!0,Q=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(te=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,M,O,C);else{let ce=sc(a,O,"vertex"),q=sc(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+ce+`
`+q)}else if(V!=="")console.warn("THREE.WebGLProgram: Program Info Log:",V);else if(Z===""||J==="")Q=!1;if(Q)D.diagnostics={runnable:te,programLog:V,vertexShader:{log:Z,prefix:g},fragmentShader:{log:J,prefix:x}}}a.deleteShader(O),a.deleteShader(C),W=new Ks(a,M),T=u0(a,M)}let W;this.getUniforms=function(){if(W===void 0)P(this);return W};let T;this.getAttributes=function(){if(T===void 0)P(this);return T};let E=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=a.getProgramParameter(M,n0);return E},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=i0++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=C,this}var S0=0;class hh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,o=this._getShaderStage(n),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new uh(t),n.set(t,s);return s}}class uh{constructor(t){this.id=S0++,this.code=t,this.usedTimes=0}}function E0(t,n,s,o,a,l,c){let h=new Aa,u=new hh,d=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:f,precision:_}=a,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){if(d.add(T),T===0)return"uv";return`uv${T}`}function g(T,E,D,V,Z){let J=V.fog,te=Z.geometry,Q=T.isMeshStandardMaterial?V.environment:null,ce=(T.isMeshStandardMaterial?s:n).get(T.envMap||Q),q=!!ce&&ce.mapping===306?ce.image.height:null,be=y[T.type];if(T.precision!==null){if(_=a.getMaxPrecision(T.precision),_!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead.")}let Se=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Je=Se!==void 0?Se.length:0,ct=0;if(te.morphAttributes.position!==void 0)ct=1;if(te.morphAttributes.normal!==void 0)ct=2;if(te.morphAttributes.color!==void 0)ct=3;let B,X,ye,ue;if(be){let Tt=Vn[be];B=Tt.vertexShader,X=Tt.fragmentShader}else B=T.vertexShader,X=T.fragmentShader,u.update(T),ye=u.getVertexShaderID(T),ue=u.getFragmentShaderID(T);let de=t.getRenderTarget(),De=t.state.buffers.depth.getReversed(),Ye=Z.isInstancedMesh===!0,Ue=Z.isBatchedMesh===!0,j=!!T.map,_e=!!T.matcap,N=!!ce,Fe=!!T.aoMap,fe=!!T.lightMap,Be=!!T.bumpMap,he=!!T.normalMap,je=!!T.displacementMap,ve=!!T.emissiveMap,Ne=!!T.metalnessMap,I=!!T.roughnessMap,b=T.anisotropy>0,k=T.clearcoat>0,re=T.dispersion>0,ae=T.iridescence>0,ee=T.sheen>0,Ze=T.transmission>0,Te=b&&!!T.anisotropyMap,Ie=k&&!!T.clearcoatMap,nt=k&&!!T.clearcoatNormalMap,xe=k&&!!T.clearcoatRoughnessMap,Ce=ae&&!!T.iridescenceMap,ot=ae&&!!T.iridescenceThicknessMap,Ve=ee&&!!T.sheenColorMap,He=ee&&!!T.sheenRoughnessMap,rt=!!T.specularMap,tt=!!T.specularColorMap,At=!!T.specularIntensityMap,H=Ze&&!!T.transmissionMap,pe=Ze&&!!T.thicknessMap,se=!!T.gradientMap,oe=!!T.alphaMap,Le=T.alphaTest>0,Ae=!!T.alphaHash,at=!!T.extensions,Ut=0;if(T.toneMapped){if(de===null||de.isXRRenderTarget===!0)Ut=t.toneMapping}let qt={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:B,fragmentShader:X,defines:T.defines,customVertexShaderID:ye,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:Ue,batchingColor:Ue&&Z._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,instancingMorph:Ye&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?t.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:"srgb-linear",alphaToCoverage:!!T.alphaToCoverage,map:j,matcap:_e,envMap:N,envMapMode:N&&ce.mapping,envMapCubeUVHeight:q,aoMap:Fe,lightMap:fe,bumpMap:Be,normalMap:he,displacementMap:f&&je,emissiveMap:ve,normalMapObjectSpace:he&&T.normalMapType===1,normalMapTangentSpace:he&&T.normalMapType===0,metalnessMap:Ne,roughnessMap:I,anisotropy:b,anisotropyMap:Te,clearcoat:k,clearcoatMap:Ie,clearcoatNormalMap:nt,clearcoatRoughnessMap:xe,dispersion:re,iridescence:ae,iridescenceMap:Ce,iridescenceThicknessMap:ot,sheen:ee,sheenColorMap:Ve,sheenRoughnessMap:He,specularMap:rt,specularColorMap:tt,specularIntensityMap:At,transmission:Ze,transmissionMap:H,thicknessMap:pe,gradientMap:se,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:oe,alphaTest:Le,alphaHash:Ae,combine:T.combine,mapUv:j&&M(T.map.channel),aoMapUv:Fe&&M(T.aoMap.channel),lightMapUv:fe&&M(T.lightMap.channel),bumpMapUv:Be&&M(T.bumpMap.channel),normalMapUv:he&&M(T.normalMap.channel),displacementMapUv:je&&M(T.displacementMap.channel),emissiveMapUv:ve&&M(T.emissiveMap.channel),metalnessMapUv:Ne&&M(T.metalnessMap.channel),roughnessMapUv:I&&M(T.roughnessMap.channel),anisotropyMapUv:Te&&M(T.anisotropyMap.channel),clearcoatMapUv:Ie&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:nt&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:He&&M(T.sheenRoughnessMap.channel),specularMapUv:rt&&M(T.specularMap.channel),specularColorMapUv:tt&&M(T.specularColorMap.channel),specularIntensityMapUv:At&&M(T.specularIntensityMap.channel),transmissionMapUv:H&&M(T.transmissionMap.channel),thicknessMapUv:pe&&M(T.thicknessMap.channel),alphaMapUv:oe&&M(T.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(he||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!te.attributes.uv&&(j||oe),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:De,skinning:Z.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Je,morphTextureStride:ct,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ut,decodeVideoTexture:j&&T.map.isVideoTexture===!0&&bt.getTransfer(T.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&bt.getTransfer(T.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:at&&T.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&T.extensions.multiDraw===!0||Ue)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qt.vertexUv1s=d.has(1),qt.vertexUv2s=d.has(2),qt.vertexUv3s=d.has(3),d.clear(),qt}function x(T){let E=[];if(T.shaderID)E.push(T.shaderID);else E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let D in T.defines)E.push(D),E.push(T.defines[D]);if(T.isRawShaderMaterial===!1)A(E,T),v(E,T),E.push(t.outputColorSpace);return E.push(T.customProgramCacheKey),E.join()}function A(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){if(h.disableAll(),E.supportsVertexTextures)h.enable(0);if(E.instancing)h.enable(1);if(E.instancingColor)h.enable(2);if(E.instancingMorph)h.enable(3);if(E.matcap)h.enable(4);if(E.envMap)h.enable(5);if(E.normalMapObjectSpace)h.enable(6);if(E.normalMapTangentSpace)h.enable(7);if(E.clearcoat)h.enable(8);if(E.iridescence)h.enable(9);if(E.alphaTest)h.enable(10);if(E.vertexColors)h.enable(11);if(E.vertexAlphas)h.enable(12);if(E.vertexUv1s)h.enable(13);if(E.vertexUv2s)h.enable(14);if(E.vertexUv3s)h.enable(15);if(E.vertexTangents)h.enable(16);if(E.anisotropy)h.enable(17);if(E.alphaHash)h.enable(18);if(E.batching)h.enable(19);if(E.dispersion)h.enable(20);if(E.batchingColor)h.enable(21);if(T.push(h.mask),h.disableAll(),E.fog)h.enable(0);if(E.useFog)h.enable(1);if(E.flatShading)h.enable(2);if(E.logarithmicDepthBuffer)h.enable(3);if(E.reverseDepthBuffer)h.enable(4);if(E.skinning)h.enable(5);if(E.morphTargets)h.enable(6);if(E.morphNormals)h.enable(7);if(E.morphColors)h.enable(8);if(E.premultipliedAlpha)h.enable(9);if(E.shadowMapEnabled)h.enable(10);if(E.doubleSided)h.enable(11);if(E.flipSided)h.enable(12);if(E.useDepthPacking)h.enable(13);if(E.dithering)h.enable(14);if(E.transmission)h.enable(15);if(E.sheen)h.enable(16);if(E.opaque)h.enable(17);if(E.pointsUvs)h.enable(18);if(E.decodeVideoTexture)h.enable(19);if(E.decodeVideoTextureEmissive)h.enable(20);if(E.alphaToCoverage)h.enable(21);T.push(h.mask)}function w(T){let E=y[T.type],D;if(E){let V=Vn[E];D=fd.clone(V.uniforms)}else D=T.uniforms;return D}function O(T,E){let D;for(let V=0,Z=p.length;V<Z;V++){let J=p[V];if(J.cacheKey===E){D=J,++D.usedTimes;break}}if(D===void 0)D=new b0(t,E,T,l),p.push(D);return D}function C(T){if(--T.usedTimes===0){let E=p.indexOf(T);p[E]=p[p.length-1],p.pop(),T.destroy()}}function P(T){u.remove(T)}function W(){u.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:w,acquireProgram:O,releaseProgram:C,releaseShaderCache:P,programs:p,dispose:W}}function T0(){let t=new WeakMap;function n(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:n,get:s,remove:o,update:a,dispose:l}}function A0(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function cc(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function hc(){let t=[],n=0,s=[],o=[],a=[];function l(){n=0,s.length=0,o.length=0,a.length=0}function c(m,f,_,y,M,g){let x=t[n];if(x===void 0)x={id:m.id,object:m,geometry:f,material:_,groupOrder:y,renderOrder:m.renderOrder,z:M,group:g},t[n]=x;else x.id=m.id,x.object=m,x.geometry=f,x.material=_,x.groupOrder=y,x.renderOrder=m.renderOrder,x.z=M,x.group=g;return n++,x}function h(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)o.push(x);else if(_.transparent===!0)a.push(x);else s.push(x)}function u(m,f,_,y,M,g){let x=c(m,f,_,y,M,g);if(_.transmission>0)o.unshift(x);else if(_.transparent===!0)a.unshift(x);else s.unshift(x)}function d(m,f){if(s.length>1)s.sort(m||A0);if(o.length>1)o.sort(f||cc);if(a.length>1)a.sort(f||cc)}function p(){for(let m=n,f=t.length;m<f;m++){let _=t[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:p,sort:d}}function w0(){let t=new WeakMap;function n(o,a){let l=t.get(o),c;if(l===void 0)c=new hc,t.set(o,[c]);else if(a>=l.length)c=new hc,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:n,dispose:s}}function R0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new L,color:new ke};break;case"SpotLight":s={position:new L,direction:new L,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new L,color:new ke,distance:0,decay:0};break;case"HemisphereLight":s={direction:new L,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":s={color:new ke,position:new L,halfWidth:new L,halfHeight:new L};break}return t[n.id]=s,s}}}function C0(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var P0=0;function I0(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function L0(t){let n=new R0,s=C0(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new L);let a=new L,l=new st,c=new st;function h(d){let p=0,m=0,f=0;for(let T=0;T<9;T++)o.probe[T].set(0,0,0);let _=0,y=0,M=0,g=0,x=0,A=0,v=0,w=0,O=0,C=0,P=0;d.sort(I0);for(let T=0,E=d.length;T<E;T++){let D=d[T],{color:V,intensity:Z,distance:J}=D,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=V.r*Z,m+=V.g*Z,f+=V.b*Z;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)o.probe[Q].addScaledVector(D.sh.coefficients[Q],Z);P++}else if(D.isDirectionalLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ce=D.shadow,q=s.get(D);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,o.directionalShadow[_]=q,o.directionalShadowMap[_]=te,o.directionalShadowMatrix[_]=D.shadow.matrix,A++}o.directional[_]=Q,_++}else if(D.isSpotLight){let Q=n.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(V).multiplyScalar(Z),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,o.spot[M]=Q;let ce=D.shadow;if(D.map){if(o.spotLightMap[O]=D.map,O++,ce.updateMatrices(D),D.castShadow)C++}if(o.spotLightMatrix[M]=ce.matrix,D.castShadow){let q=s.get(D);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,o.spotShadow[M]=q,o.spotShadowMap[M]=te,w++}M++}else if(D.isRectAreaLight){let Q=n.get(D);Q.color.copy(V).multiplyScalar(Z),Q.halfWidth.set(D.width*0.5,0,0),Q.halfHeight.set(0,D.height*0.5,0),o.rectArea[g]=Q,g++}else if(D.isPointLight){let Q=n.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let ce=D.shadow,q=s.get(D);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,q.shadowCameraNear=ce.camera.near,q.shadowCameraFar=ce.camera.far,o.pointShadow[y]=q,o.pointShadowMap[y]=te,o.pointShadowMatrix[y]=D.shadow.matrix,v++}o.point[y]=Q,y++}else if(D.isHemisphereLight){let Q=n.get(D);Q.skyColor.copy(D.color).multiplyScalar(Z),Q.groundColor.copy(D.groundColor).multiplyScalar(Z),o.hemi[x]=Q,x++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=we.LTC_FLOAT_1,o.rectAreaLTC2=we.LTC_FLOAT_2;else o.rectAreaLTC1=we.LTC_HALF_1,o.rectAreaLTC2=we.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=m,o.ambient[2]=f;let W=o.hash;if(W.directionalLength!==_||W.pointLength!==y||W.spotLength!==M||W.rectAreaLength!==g||W.hemiLength!==x||W.numDirectionalShadows!==A||W.numPointShadows!==v||W.numSpotShadows!==w||W.numSpotMaps!==O||W.numLightProbes!==P)o.directional.length=_,o.spot.length=M,o.rectArea.length=g,o.point.length=y,o.hemi.length=x,o.directionalShadow.length=A,o.directionalShadowMap.length=A,o.pointShadow.length=v,o.pointShadowMap.length=v,o.spotShadow.length=w,o.spotShadowMap.length=w,o.directionalShadowMatrix.length=A,o.pointShadowMatrix.length=v,o.spotLightMatrix.length=w+O-C,o.spotLightMap.length=O,o.numSpotLightShadowsWithMaps=C,o.numLightProbes=P,W.directionalLength=_,W.pointLength=y,W.spotLength=M,W.rectAreaLength=g,W.hemiLength=x,W.numDirectionalShadows=A,W.numPointShadows=v,W.numSpotShadows=w,W.numSpotMaps=O,W.numLightProbes=P,o.version=P0++}function u(d,p){let m=0,f=0,_=0,y=0,M=0,g=p.matrixWorldInverse;for(let x=0,A=d.length;x<A;x++){let v=d[x];if(v.isDirectionalLight){let w=o.directional[m];w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),m++}else if(v.isSpotLight){let w=o.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),_++}else if(v.isRectAreaLight){let w=o.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),c.identity(),l.copy(v.matrixWorld),l.premultiply(g),c.extractRotation(l),w.halfWidth.set(v.width*0.5,0,0),w.halfHeight.set(0,v.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),y++}else if(v.isPointLight){let w=o.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=o.hemi[M];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),M++}}}return{setup:h,setupView:u,state:o}}function uc(t){let n=new L0(t),s=[],o=[];function a(p){d.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function c(p){o.push(p)}function h(){n.setup(s)}function u(p){n.setupView(s,p)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function F0(t){let n=new WeakMap;function s(a,l=0){let c=n.get(a),h;if(c===void 0)h=new uc(t),n.set(a,[h]);else if(l>=c.length)h=new uc(t),c.push(h);else h=c[l];return h}function o(){n=new WeakMap}return{get:s,dispose:o}}class dh extends En{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fh extends En{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`;function D0(t,n,s){let o=new co,a=new le,l=new le,c=new Pt,h=new dh({depthPacking:3201}),u=new fh,d={},p=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:N0,fragmentShader:O0}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let y=new Dt;y.setAttribute("position",new Ht(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new me(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(C,P,W){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(C.length===0)return;let T=t.getRenderTarget(),E=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),V=t.state;V.setBlending(0),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=x!==3&&this.type===3,J=x===3&&this.type!==3;for(let te=0,Q=C.length;te<Q;te++){let ce=C[te],q=ce.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);let be=q.getFrameExtents();if(a.multiply(be),l.copy(q.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/be.x),a.x=l.x*be.x,q.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/be.y),a.y=l.y*be.y,q.mapSize.y=l.y}if(q.map===null||Z===!0||J===!0){let Je=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(q.map!==null)q.map.dispose();q.map=new pi(a.x,a.y,Je),q.map.texture.name=ce.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let Se=q.getViewportCount();for(let Je=0;Je<Se;Je++){let ct=q.getViewport(Je);c.set(l.x*ct.x,l.y*ct.y,l.x*ct.z,l.y*ct.w),V.viewport(c),q.updateMatrices(ce,Je),o=q.getFrustum(),w(P,W,q.camera,ce,this.type)}if(q.isPointLightShadow!==!0&&this.type===3)A(q,W);q.needsUpdate=!1}x=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,D)};function A(C,P){let W=n.update(M);if(f.defines.VSM_SAMPLES!==C.blurSamples)f.defines.VSM_SAMPLES=C.blurSamples,_.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new pi(a.x,a.y);f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,W,f,M,null),_.uniforms.shadow_pass.value=C.mapPass.texture,_.uniforms.resolution.value=C.mapSize,_.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,W,_,M,null)}function v(C,P,W,T){let E=null,D=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)E=D;else if(E=W.isPointLight===!0?u:h,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let V=E.uuid,Z=P.uuid,J=d[V];if(J===void 0)J={},d[V]=J;let te=J[Z];if(te===void 0)te=E.clone(),J[Z]=te,P.addEventListener("dispose",O);E=te}if(E.visible=P.visible,E.wireframe=P.wireframe,T===3)E.side=P.shadowSide!==null?P.shadowSide:P.side;else E.side=P.shadowSide!==null?P.shadowSide:m[P.side];if(E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,W.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let V=t.properties.get(E);V.light=W}return E}function w(C,P,W,T,E){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&E===3)&&(!C.frustumCulled||o.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let Z=n.update(C),J=C.material;if(Array.isArray(J)){let te=Z.groups;for(let Q=0,ce=te.length;Q<ce;Q++){let q=te[Q],be=J[q.materialIndex];if(be&&be.visible){let Se=v(C,be,T,E);C.onBeforeShadow(t,C,P,W,Z,Se,q),t.renderBufferDirect(W,null,Z,Se,C,q),C.onAfterShadow(t,C,P,W,Z,Se,q)}}}else if(J.visible){let te=v(C,J,T,E);C.onBeforeShadow(t,C,P,W,Z,te,null),t.renderBufferDirect(W,null,Z,te,C,null),C.onAfterShadow(t,C,P,W,Z,te,null)}}}let V=C.children;for(let Z=0,J=V.length;Z<J;Z++)w(V[Z],P,W,T,E)}function O(C){C.target.removeEventListener("dispose",O);for(let W in d){let T=d[W],E=C.target.uuid;if(E in T)T[E].dispose(),delete T[E]}}}var U0={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function B0(t,n){function s(){let H=!1,pe=new Pt,se=null,oe=new Pt(0,0,0,0);return{setMask:function(Le){if(se!==Le&&!H)t.colorMask(Le,Le,Le,Le),se=Le},setLocked:function(Le){H=Le},setClear:function(Le,Ae,at,Ut,qt){if(qt===!0)Le*=Ut,Ae*=Ut,at*=Ut;if(pe.set(Le,Ae,at,Ut),oe.equals(pe)===!1)t.clearColor(Le,Ae,at,Ut),oe.copy(pe)},reset:function(){H=!1,se=null,oe.set(-1,0,0,0)}}}function o(){let H=!1,pe=!1,se=null,oe=null,Le=null;return{setReversed:function(Ae){if(pe!==Ae){let at=n.get("EXT_clip_control");if(pe)at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT);else at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let Ut=Le;Le=null,this.setClear(Ut)}pe=Ae},getReversed:function(){return pe},setTest:function(Ae){if(Ae)de(t.DEPTH_TEST);else De(t.DEPTH_TEST)},setMask:function(Ae){if(se!==Ae&&!H)t.depthMask(Ae),se=Ae},setFunc:function(Ae){if(pe)Ae=U0[Ae];if(oe!==Ae){switch(Ae){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=Ae}},setLocked:function(Ae){H=Ae},setClear:function(Ae){if(Le!==Ae){if(pe)Ae=1-Ae;t.clearDepth(Ae),Le=Ae}},reset:function(){H=!1,se=null,oe=null,Le=null,pe=!1}}}function a(){let H=!1,pe=null,se=null,oe=null,Le=null,Ae=null,at=null,Ut=null,qt=null;return{setTest:function(Tt){if(!H)if(Tt)de(t.STENCIL_TEST);else De(t.STENCIL_TEST)},setMask:function(Tt){if(pe!==Tt&&!H)t.stencilMask(Tt),pe=Tt},setFunc:function(Tt,Vt,mn){if(se!==Tt||oe!==Vt||Le!==mn)t.stencilFunc(Tt,Vt,mn),se=Tt,oe=Vt,Le=mn},setOp:function(Tt,Vt,mn){if(Ae!==Tt||at!==Vt||Ut!==mn)t.stencilOp(Tt,Vt,mn),Ae=Tt,at=Vt,Ut=mn},setLocked:function(Tt){H=Tt},setClear:function(Tt){if(qt!==Tt)t.clearStencil(Tt),qt=Tt},reset:function(){H=!1,pe=null,se=null,oe=null,Le=null,Ae=null,at=null,Ut=null,qt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,p={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,O=null,C=null,P=new ke(0,0,0),W=0,T=!1,E=null,D=null,V=null,Z=null,J=null,te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ce=0,q=t.getParameter(t.VERSION);if(q.indexOf("WebGL")!==-1)ce=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=ce>=1;else if(q.indexOf("OpenGL ES")!==-1)ce=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=ce>=2;let be=null,Se={},Je=t.getParameter(t.SCISSOR_BOX),ct=t.getParameter(t.VIEWPORT),B=new Pt().fromArray(Je),X=new Pt().fromArray(ct);function ye(H,pe,se,oe){let Le=new Uint8Array(4),Ae=t.createTexture();t.bindTexture(H,Ae),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let at=0;at<se;at++)if(H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY)t.texImage3D(pe,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,Le);else t.texImage2D(pe+at,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Le);return Ae}let ue={};ue[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),de(t.DEPTH_TEST),c.setFunc(3),Be(!1),he(1),de(t.CULL_FACE),Fe(0);function de(H){if(p[H]!==!0)t.enable(H),p[H]=!0}function De(H){if(p[H]!==!1)t.disable(H),p[H]=!1}function Ye(H,pe){if(m[H]!==pe){if(t.bindFramebuffer(H,pe),m[H]=pe,H===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=pe;if(H===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function Ue(H,pe){let se=_,oe=!1;if(H){if(se=f.get(pe),se===void 0)se=[],f.set(pe,se);let Le=H.textures;if(se.length!==Le.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Ae=0,at=Le.length;Ae<at;Ae++)se[Ae]=t.COLOR_ATTACHMENT0+Ae;se.length=Le.length,oe=!0}}else if(se[0]!==t.BACK)se[0]=t.BACK,oe=!0;if(oe)t.drawBuffers(se)}function j(H){if(y!==H)return t.useProgram(H),y=H,!0;return!1}let _e={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};_e[103]=t.MIN,_e[104]=t.MAX;let N={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Fe(H,pe,se,oe,Le,Ae,at,Ut,qt,Tt){if(H===0){if(M===!0)De(t.BLEND),M=!1;return}if(M===!1)de(t.BLEND),M=!0;if(H!==5){if(H!==g||Tt!==T){if(x!==100||w!==100)t.blendEquation(t.FUNC_ADD),x=100,w=100;if(Tt)switch(H){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,v=null,O=null,C=null,P.set(0,0,0),W=0,g=H,T=Tt}return}if(Le=Le||pe,Ae=Ae||se,at=at||oe,pe!==x||Le!==w)t.blendEquationSeparate(_e[pe],_e[Le]),x=pe,w=Le;if(se!==A||oe!==v||Ae!==O||at!==C)t.blendFuncSeparate(N[se],N[oe],N[Ae],N[at]),A=se,v=oe,O=Ae,C=at;if(Ut.equals(P)===!1||qt!==W)t.blendColor(Ut.r,Ut.g,Ut.b,qt),P.copy(Ut),W=qt;g=H,T=!1}function fe(H,pe){H.side===2?De(t.CULL_FACE):de(t.CULL_FACE);let se=H.side===1;if(pe)se=!se;Be(se),H.blending===1&&H.transparent===!1?Fe(0):Fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),l.setMask(H.colorWrite);let oe=H.stencilWrite;if(h.setTest(oe),oe)h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass);ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?de(t.SAMPLE_ALPHA_TO_COVERAGE):De(t.SAMPLE_ALPHA_TO_COVERAGE)}function Be(H){if(E!==H){if(H)t.frontFace(t.CW);else t.frontFace(t.CCW);E=H}}function he(H){if(H!==0){if(de(t.CULL_FACE),H!==D)if(H===1)t.cullFace(t.BACK);else if(H===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else De(t.CULL_FACE);D=H}function je(H){if(H!==V){if(Q)t.lineWidth(H);V=H}}function ve(H,pe,se){if(H){if(de(t.POLYGON_OFFSET_FILL),Z!==pe||J!==se)t.polygonOffset(pe,se),Z=pe,J=se}else De(t.POLYGON_OFFSET_FILL)}function Ne(H){if(H)de(t.SCISSOR_TEST);else De(t.SCISSOR_TEST)}function I(H){if(H===void 0)H=t.TEXTURE0+te-1;if(be!==H)t.activeTexture(H),be=H}function b(H,pe,se){if(se===void 0)if(be===null)se=t.TEXTURE0+te-1;else se=be;let oe=Se[se];if(oe===void 0)oe={type:void 0,texture:void 0},Se[se]=oe;if(oe.type!==H||oe.texture!==pe){if(be!==se)t.activeTexture(se),be=se;t.bindTexture(H,pe||ue[H]),oe.type=H,oe.texture=pe}}function k(){let H=Se[be];if(H!==void 0&&H.type!==void 0)t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0}function re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{t.texSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ze(){try{t.texSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{t.texStorage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{t.texStorage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{t.texImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{t.texImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(H){if(B.equals(H)===!1)t.scissor(H.x,H.y,H.z,H.w),B.copy(H)}function He(H){if(X.equals(H)===!1)t.viewport(H.x,H.y,H.z,H.w),X.copy(H)}function rt(H,pe){let se=d.get(pe);if(se===void 0)se=new WeakMap,d.set(pe,se);let oe=se.get(H);if(oe===void 0)oe=t.getUniformBlockIndex(pe,H.name),se.set(H,oe)}function tt(H,pe){let oe=d.get(pe).get(H);if(u.get(pe)!==oe)t.uniformBlockBinding(pe,oe,H.__bindingPointIndex),u.set(pe,oe)}function At(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},be=null,Se={},m={},f=new WeakMap,_=[],y=null,M=!1,g=null,x=null,A=null,v=null,w=null,O=null,C=null,P=new ke(0,0,0),W=0,T=!1,E=null,D=null,V=null,Z=null,J=null,B.set(0,0,t.canvas.width,t.canvas.height),X.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:de,disable:De,bindFramebuffer:Ye,drawBuffers:Ue,useProgram:j,setBlending:Fe,setMaterial:fe,setFlipSided:Be,setCullFace:he,setLineWidth:je,setPolygonOffset:ve,setScissorTest:Ne,activeTexture:I,bindTexture:b,unbindTexture:k,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:Ce,texImage3D:ot,updateUBOMapping:rt,uniformBlockBinding:tt,texStorage2D:nt,texStorage3D:xe,texSubImage2D:ee,texSubImage3D:Ze,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ie,scissor:Ve,viewport:He,reset:At}}function dc(t,n,s,o){let a=H0(o);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function H0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function z0(t,n,s,o,a,l,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new le,p=new WeakMap,m,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function y(I,b){return _?new OffscreenCanvas(I,b):js("canvas")}function M(I,b,k){let re=1,ae=Ne(I);if(ae.width>k||ae.height>k)re=k/Math.max(ae.width,ae.height);if(re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(re*ae.width),Ze=Math.floor(re*ae.height);if(m===void 0)m=y(ee,Ze);let Te=b?y(ee,Ze):m;return Te.width=ee,Te.height=Ze,Te.getContext("2d").drawImage(I,0,0,ee,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ze+")."),Te}else{if("data"in I)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return I}return I}function g(I){return I.generateMipmaps}function x(I){t.generateMipmap(I)}function A(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function v(I,b,k,re,ae=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=b;if(b===t.RED){if(k===t.FLOAT)ee=t.R32F;if(k===t.HALF_FLOAT)ee=t.R16F;if(k===t.UNSIGNED_BYTE)ee=t.R8}if(b===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.R8UI;if(k===t.UNSIGNED_SHORT)ee=t.R16UI;if(k===t.UNSIGNED_INT)ee=t.R32UI;if(k===t.BYTE)ee=t.R8I;if(k===t.SHORT)ee=t.R16I;if(k===t.INT)ee=t.R32I}if(b===t.RG){if(k===t.FLOAT)ee=t.RG32F;if(k===t.HALF_FLOAT)ee=t.RG16F;if(k===t.UNSIGNED_BYTE)ee=t.RG8}if(b===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RG8UI;if(k===t.UNSIGNED_SHORT)ee=t.RG16UI;if(k===t.UNSIGNED_INT)ee=t.RG32UI;if(k===t.BYTE)ee=t.RG8I;if(k===t.SHORT)ee=t.RG16I;if(k===t.INT)ee=t.RG32I}if(b===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGB8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGB16UI;if(k===t.UNSIGNED_INT)ee=t.RGB32UI;if(k===t.BYTE)ee=t.RGB8I;if(k===t.SHORT)ee=t.RGB16I;if(k===t.INT)ee=t.RGB32I}if(b===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)ee=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)ee=t.RGBA16UI;if(k===t.UNSIGNED_INT)ee=t.RGBA32UI;if(k===t.BYTE)ee=t.RGBA8I;if(k===t.SHORT)ee=t.RGBA16I;if(k===t.INT)ee=t.RGBA32I}if(b===t.RGB){if(k===t.UNSIGNED_INT_5_9_9_9_REV)ee=t.RGB9_E5}if(b===t.RGBA){let Ze=ae?"linear":bt.getTransfer(re);if(k===t.FLOAT)ee=t.RGBA32F;if(k===t.HALF_FLOAT)ee=t.RGBA16F;if(k===t.UNSIGNED_BYTE)ee=Ze==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT_4_4_4_4)ee=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)ee=t.RGB5_A1}if(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)n.get("EXT_color_buffer_float");return ee}function w(I,b){let k;if(I){if(b===null||b===1014||b===1020)k=t.DEPTH24_STENCIL8;else if(b===1015)k=t.DEPTH32F_STENCIL8;else if(b===1012)k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===1014||b===1020)k=t.DEPTH_COMPONENT24;else if(b===1015)k=t.DEPTH_COMPONENT32F;else if(b===1012)k=t.DEPTH_COMPONENT16;return k}function O(I,b){if(g(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006)return Math.log2(Math.max(b.width,b.height))+1;else if(I.mipmaps!==void 0&&I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return b.mipmaps.length;else return 1}function C(I){let b=I.target;if(b.removeEventListener("dispose",C),W(b),b.isVideoTexture)p.delete(b)}function P(I){let b=I.target;b.removeEventListener("dispose",P),E(b)}function W(I){let b=o.get(I);if(b.__webglInit===void 0)return;let k=I.source,re=f.get(k);if(re){let ae=re[b.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)T(I);if(Object.keys(re).length===0)f.delete(k)}o.remove(I)}function T(I){let b=o.get(I);t.deleteTexture(b.__webglTexture);let k=I.source,re=f.get(k);delete re[b.__cacheKey],c.memory.textures--}function E(I){let b=o.get(I);if(I.depthTexture)I.depthTexture.dispose(),o.remove(I.depthTexture);if(I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ae=0;ae<b.__webglFramebuffer[re].length;ae++)t.deleteFramebuffer(b.__webglFramebuffer[re][ae]);else t.deleteFramebuffer(b.__webglFramebuffer[re]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)t.deleteFramebuffer(b.__webglFramebuffer[re]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let re=0;re<b.__webglColorRenderbuffer.length;re++)if(b.__webglColorRenderbuffer[re])t.deleteRenderbuffer(b.__webglColorRenderbuffer[re])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=I.textures;for(let re=0,ae=k.length;re<ae;re++){let ee=o.get(k[re]);if(ee.__webglTexture)t.deleteTexture(ee.__webglTexture),c.memory.textures--;o.remove(k[re])}o.remove(I)}let D=0;function V(){D=0}function Z(){let I=D;if(I>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures);return D+=1,I}function J(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function te(I,b){let k=o.get(I);if(I.isVideoTexture)je(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,I,b);return}}s.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+b)}function Q(I,b){let k=o.get(I);if(I.version>0&&k.__version!==I.version){X(k,I,b);return}s.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+b)}function ce(I,b){let k=o.get(I);if(I.version>0&&k.__version!==I.version){X(k,I,b);return}s.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+b)}function q(I,b){let k=o.get(I);if(I.version>0&&k.__version!==I.version){ye(k,I,b);return}s.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+b)}let be={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Se={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Je={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function ct(I,b){if(b.type===1015&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(I,t.TEXTURE_WRAP_S,be[b.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,be[b.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,be[b.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,Se[b.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Se[b.minFilter]),b.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Je[b.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003)return;if(b.minFilter!==1005&&b.minFilter!==1008)return;if(b.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||o.get(b).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");t.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),o.get(b).__currentAnisotropy=b.anisotropy}}}function B(I,b){let k=!1;if(I.__webglInit===void 0)I.__webglInit=!0,b.addEventListener("dispose",C);let re=b.source,ae=f.get(re);if(ae===void 0)ae={},f.set(re,ae);let ee=J(b);if(ee!==I.__cacheKey){if(ae[ee]===void 0)ae[ee]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,k=!0;ae[ee].usedTimes++;let Ze=ae[I.__cacheKey];if(Ze!==void 0){if(ae[I.__cacheKey].usedTimes--,Ze.usedTimes===0)T(b)}I.__cacheKey=ee,I.__webglTexture=ae[ee].texture}return k}function X(I,b,k){let re=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)re=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)re=t.TEXTURE_3D;let ae=B(I,b),ee=b.source;s.bindTexture(re,I.__webglTexture,t.TEXTURE0+k);let Ze=o.get(ee);if(ee.version!==Ze.__version||ae===!0){s.activeTexture(t.TEXTURE0+k);let Te=bt.getPrimaries(bt.workingColorSpace),Ie=b.colorSpace===""?null:bt.getPrimaries(b.colorSpace),nt=b.colorSpace===""||Te===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xe=M(b.image,!1,a.maxTextureSize);xe=ve(b,xe);let Ce=l.convert(b.format,b.colorSpace),ot=l.convert(b.type),Ve=v(b.internalFormat,Ce,ot,b.colorSpace,b.isVideoTexture);ct(re,b);let He,rt=b.mipmaps,tt=b.isVideoTexture!==!0,At=Ze.__version===void 0||ae===!0,H=ee.dataReady,pe=O(b,xe);if(b.isDepthTexture){if(Ve=w(b.format===1027,b.type),At)if(tt)s.texStorage2D(t.TEXTURE_2D,1,Ve,xe.width,xe.height);else s.texImage2D(t.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Ce,ot,null)}else if(b.isDataTexture)if(rt.length>0){if(tt&&At)s.texStorage2D(t.TEXTURE_2D,pe,Ve,rt[0].width,rt[0].height);for(let se=0,oe=rt.length;se<oe;se++)if(He=rt[se],tt){if(H)s.texSubImage2D(t.TEXTURE_2D,se,0,0,He.width,He.height,Ce,ot,He.data)}else s.texImage2D(t.TEXTURE_2D,se,Ve,He.width,He.height,0,Ce,ot,He.data);b.generateMipmaps=!1}else if(tt){if(At)s.texStorage2D(t.TEXTURE_2D,pe,Ve,xe.width,xe.height);if(H)s.texSubImage2D(t.TEXTURE_2D,0,0,0,xe.width,xe.height,Ce,ot,xe.data)}else s.texImage2D(t.TEXTURE_2D,0,Ve,xe.width,xe.height,0,Ce,ot,xe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(tt&&At)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Ve,rt[0].width,rt[0].height,xe.depth);for(let se=0,oe=rt.length;se<oe;se++)if(He=rt[se],b.format!==1023)if(Ce!==null)if(tt){if(H)if(b.layerUpdates.size>0){let Le=dc(He.width,He.height,b.format,b.type);for(let Ae of b.layerUpdates){let at=He.data.subarray(Ae*Le/He.data.BYTES_PER_ELEMENT,(Ae+1)*Le/He.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Ae,He.width,He.height,1,Ce,at)}b.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,He.width,He.height,xe.depth,Ce,He.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,Ve,He.width,He.height,xe.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(tt){if(H)s.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,He.width,He.height,xe.depth,Ce,ot,He.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,se,Ve,He.width,He.height,xe.depth,0,Ce,ot,He.data)}else{if(tt&&At)s.texStorage2D(t.TEXTURE_2D,pe,Ve,rt[0].width,rt[0].height);for(let se=0,oe=rt.length;se<oe;se++)if(He=rt[se],b.format!==1023)if(Ce!==null)if(tt){if(H)s.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,He.width,He.height,Ce,He.data)}else s.compressedTexImage2D(t.TEXTURE_2D,se,Ve,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(tt){if(H)s.texSubImage2D(t.TEXTURE_2D,se,0,0,He.width,He.height,Ce,ot,He.data)}else s.texImage2D(t.TEXTURE_2D,se,Ve,He.width,He.height,0,Ce,ot,He.data)}else if(b.isDataArrayTexture)if(tt){if(At)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Ve,xe.width,xe.height,xe.depth);if(H)if(b.layerUpdates.size>0){let se=dc(xe.width,xe.height,b.format,b.type);for(let oe of b.layerUpdates){let Le=xe.data.subarray(oe*se/xe.data.BYTES_PER_ELEMENT,(oe+1)*se/xe.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,xe.width,xe.height,1,Ce,ot,Le)}b.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,ot,xe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,Ve,xe.width,xe.height,xe.depth,0,Ce,ot,xe.data);else if(b.isData3DTexture)if(tt){if(At)s.texStorage3D(t.TEXTURE_3D,pe,Ve,xe.width,xe.height,xe.depth);if(H)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,ot,xe.data)}else s.texImage3D(t.TEXTURE_3D,0,Ve,xe.width,xe.height,xe.depth,0,Ce,ot,xe.data);else if(b.isFramebufferTexture){if(At)if(tt)s.texStorage2D(t.TEXTURE_2D,pe,Ve,xe.width,xe.height);else{let se=xe.width,oe=xe.height;for(let Le=0;Le<pe;Le++)s.texImage2D(t.TEXTURE_2D,Le,Ve,se,oe,0,Ce,ot,null),se>>=1,oe>>=1}}else if(rt.length>0){if(tt&&At){let se=Ne(rt[0]);s.texStorage2D(t.TEXTURE_2D,pe,Ve,se.width,se.height)}for(let se=0,oe=rt.length;se<oe;se++)if(He=rt[se],tt){if(H)s.texSubImage2D(t.TEXTURE_2D,se,0,0,Ce,ot,He)}else s.texImage2D(t.TEXTURE_2D,se,Ve,Ce,ot,He);b.generateMipmaps=!1}else if(tt){if(At){let se=Ne(xe);s.texStorage2D(t.TEXTURE_2D,pe,Ve,se.width,se.height)}if(H)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce,ot,xe)}else s.texImage2D(t.TEXTURE_2D,0,Ve,Ce,ot,xe);if(g(b))x(re);if(Ze.__version=ee.version,b.onUpdate)b.onUpdate(b)}I.__version=b.version}function ye(I,b,k){if(b.image.length!==6)return;let re=B(I,b),ae=b.source;s.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+k);let ee=o.get(ae);if(ae.version!==ee.__version||re===!0){s.activeTexture(t.TEXTURE0+k);let Ze=bt.getPrimaries(bt.workingColorSpace),Te=b.colorSpace===""?null:bt.getPrimaries(b.colorSpace),Ie=b.colorSpace===""||Ze===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let nt=b.isCompressedTexture||b.image[0].isCompressedTexture,xe=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let oe=0;oe<6;oe++){if(!nt&&!xe)Ce[oe]=M(b.image[oe],!0,a.maxCubemapSize);else Ce[oe]=xe?b.image[oe].image:b.image[oe];Ce[oe]=ve(b,Ce[oe])}let ot=Ce[0],Ve=l.convert(b.format,b.colorSpace),He=l.convert(b.type),rt=v(b.internalFormat,Ve,He,b.colorSpace),tt=b.isVideoTexture!==!0,At=ee.__version===void 0||re===!0,H=ae.dataReady,pe=O(b,ot);ct(t.TEXTURE_CUBE_MAP,b);let se;if(nt){if(tt&&At)s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,rt,ot.width,ot.height);for(let oe=0;oe<6;oe++){se=Ce[oe].mipmaps;for(let Le=0;Le<se.length;Le++){let Ae=se[Le];if(b.format!==1023)if(Ve!==null)if(tt){if(H)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ae.width,Ae.height,Ve,Ae.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,rt,Ae.width,Ae.height,0,Ae.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(tt){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,Ae.width,Ae.height,Ve,He,Ae.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,rt,Ae.width,Ae.height,0,Ve,He,Ae.data)}}}else{if(se=b.mipmaps,tt&&At){if(se.length>0)pe++;let oe=Ne(Ce[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,rt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(xe){if(tt){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ce[oe].width,Ce[oe].height,Ve,He,Ce[oe].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Ce[oe].width,Ce[oe].height,0,Ve,He,Ce[oe].data);for(let Le=0;Le<se.length;Le++){let at=se[Le].image[oe].image;if(tt){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,at.width,at.height,Ve,He,at.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,rt,at.width,at.height,0,Ve,He,at.data)}}else{if(tt){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ve,He,Ce[oe])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Ve,He,Ce[oe]);for(let Le=0;Le<se.length;Le++){let Ae=se[Le];if(tt){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Ve,He,Ae.image[oe])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,rt,Ve,He,Ae.image[oe])}}}if(g(b))x(t.TEXTURE_CUBE_MAP);if(ee.__version=ae.version,b.onUpdate)b.onUpdate(b)}I.__version=b.version}function ue(I,b,k,re,ae,ee){let Ze=l.convert(k.format,k.colorSpace),Te=l.convert(k.type),Ie=v(k.internalFormat,Ze,Te,k.colorSpace),nt=o.get(b),xe=o.get(k);if(xe.__renderTarget=b,!nt.__hasExternalTextures){let Ce=Math.max(1,b.width>>ee),ot=Math.max(1,b.height>>ee);if(ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY)s.texImage3D(ae,ee,Ie,Ce,ot,b.depth,0,Ze,Te,null);else s.texImage2D(ae,ee,Ie,Ce,ot,0,Ze,Te,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,I),he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ae,xe.__webglTexture,0,Be(b));else if(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,re,ae,xe.__webglTexture,ee);s.bindFramebuffer(t.FRAMEBUFFER,null)}function de(I,b,k){if(t.bindRenderbuffer(t.RENDERBUFFER,I),b.depthBuffer){let re=b.depthTexture,ae=re&&re.isDepthTexture?re.type:null,ee=w(b.stencilBuffer,ae),Ze=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=Be(b);if(he(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,ee,b.width,b.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,ee,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ze,t.RENDERBUFFER,I)}else{let re=b.textures;for(let ae=0;ae<re.length;ae++){let ee=re[ae],Ze=l.convert(ee.format,ee.colorSpace),Te=l.convert(ee.type),Ie=v(ee.internalFormat,Ze,Te,ee.colorSpace),nt=Be(b);if(k&&he(b)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,nt,Ie,b.width,b.height);else if(he(b))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt,Ie,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,Ie,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function De(I,b){if(b&&b.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=o.get(b.depthTexture);if(re.__renderTarget=b,!re.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0;te(b.depthTexture,0);let ae=re.__webglTexture,ee=Be(b);if(b.depthTexture.format===1026)if(he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(b.depthTexture.format===1027)if(he(b))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,ee);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw Error("Unknown depthTexture format")}function Ye(I){let b=o.get(I),k=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(re){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ae)};re.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=re}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,I)}else if(k){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(s.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),de(b.__webglDepthbuffer[re],I,!1);else{let ae=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ee)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),de(b.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,ae)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(I,b,k){let re=o.get(I);if(b!==void 0)ue(re.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)Ye(I)}function j(I){let b=I.texture,k=o.get(I),re=o.get(b);I.addEventListener("dispose",P);let ae=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Ze=ae.length>1;if(!Ze){if(re.__webglTexture===void 0)re.__webglTexture=t.createTexture();re.__version=b.version,c.memory.textures++}if(ee){k.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Te]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)k.__webglFramebuffer[Te][Ie]=t.createFramebuffer()}else k.__webglFramebuffer[Te]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Te=0;Te<b.mipmaps.length;Te++)k.__webglFramebuffer[Te]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Ze)for(let Te=0,Ie=ae.length;Te<Ie;Te++){let nt=o.get(ae[Te]);if(nt.__webglTexture===void 0)nt.__webglTexture=t.createTexture(),c.memory.textures++}if(I.samples>0&&he(I)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Te=0;Te<ae.length;Te++){let Ie=ae[Te];k.__webglColorRenderbuffer[Te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Te]);let nt=l.convert(Ie.format,Ie.colorSpace),xe=l.convert(Ie.type),Ce=v(Ie.internalFormat,nt,xe,Ie.colorSpace,I.isXRRenderTarget===!0),ot=Be(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,Ce,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,k.__webglColorRenderbuffer[Te])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),de(k.__webglDepthRenderbuffer,I,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){s.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),ct(t.TEXTURE_CUBE_MAP,b);for(let Te=0;Te<6;Te++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ue(k.__webglFramebuffer[Te][Ie],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ie);else ue(k.__webglFramebuffer[Te],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);if(g(b))x(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Ze){for(let Te=0,Ie=ae.length;Te<Ie;Te++){let nt=ae[Te],xe=o.get(nt);if(s.bindTexture(t.TEXTURE_2D,xe.__webglTexture),ct(t.TEXTURE_2D,nt),ue(k.__webglFramebuffer,I,nt,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,0),g(nt))x(t.TEXTURE_2D)}s.unbindTexture()}else{let Te=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)Te=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(Te,re.__webglTexture),ct(Te,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ue(k.__webglFramebuffer[Ie],I,b,t.COLOR_ATTACHMENT0,Te,Ie);else ue(k.__webglFramebuffer,I,b,t.COLOR_ATTACHMENT0,Te,0);if(g(b))x(Te);s.unbindTexture()}if(I.depthBuffer)Ye(I)}function _e(I){let b=I.textures;for(let k=0,re=b.length;k<re;k++){let ae=b[k];if(g(ae)){let ee=A(I),Ze=o.get(ae).__webglTexture;s.bindTexture(ee,Ze),x(ee),s.unbindTexture()}}}let N=[],Fe=[];function fe(I){if(I.samples>0){if(he(I)===!1){let{textures:b,width:k,height:re}=I,ae=t.COLOR_BUFFER_BIT,ee=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ze=o.get(I),Te=b.length>1;if(Te)for(let Ie=0;Ie<b.length;Ie++)s.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(I.resolveDepthBuffer){if(I.depthBuffer)ae|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)ae|=t.STENCIL_BUFFER_BIT}if(Te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ie]);let nt=o.get(b[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,nt,0)}if(t.blitFramebuffer(0,0,k,re,0,0,k,re,ae,t.NEAREST),u===!0){if(N.length=0,Fe.length=0,N.push(t.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1)N.push(ee),Fe.push(ee),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Fe);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,N)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Te)for(let Ie=0;Ie<b.length;Ie++){s.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ie]);let nt=o.get(b[Ie]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,nt,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&u){let b=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Be(I){return Math.min(a.maxSamples,I.samples)}function he(I){let b=o.get(I);return I.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function je(I){let b=c.render.frame;if(p.get(I)!==b)p.set(I,b),I.update()}function ve(I,b){let{colorSpace:k,format:re,type:ae}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return b;if(k!=="srgb-linear"&&k!=="")if(bt.getTransfer(k)==="srgb"){if(re!==1023||ae!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",k);return b}function Ne(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)d.width=I.displayWidth,d.height=I.displayHeight;else d.width=I.width,d.height=I.height;return d}this.allocateTextureUnit=Z,this.resetTextureUnits=V,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=q,this.rebindTextures=Ue,this.setupRenderTarget=j,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function G0(t,n){function s(o,a=""){let l,c=bt.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class ph extends jt{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Xt extends Ot{constructor(){super();this.isGroup=!0,this.type="Group"}}var k0={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let y of t.hand.values()){let M=n.getJointPose(y,s),g=this._getHandJoint(u,y);if(M!==null)g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius;g.visible=M!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),f=0.02,_=0.005;if(u.inputState.pinching&&m>f+_)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=f-_)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=n.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(k0)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new Xt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`;class mh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let o=new Kt,a=t.properties.get(o);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new zn({vertexShader:W0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new me(new _i(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gh extends Ui{constructor(t,n){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,p=null,m=null,f=null,_=null,y=new mh,M=n.getContextAttributes(),g=null,x=null,A=[],v=[],w=new le,O=null,C=new jt;C.viewport=new Pt;let P=new jt;P.viewport=new Pt;let W=[C,P],T=new ph,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=A[B];if(X===void 0)X=new to,A[B]=X;return X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=A[B];if(X===void 0)X=new to,A[B]=X;return X.getGripSpace()},this.getHand=function(B){let X=A[B];if(X===void 0)X=new to,A[B]=X;return X.getHandSpace()};function V(B){let X=v.indexOf(B.inputSource);if(X===-1)return;let ye=A[X];if(ye!==void 0)ye.update(B.inputSource,B.frame,u||l),ye.dispatchEvent({type:B.type,data:B.inputSource})}function Z(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",J);for(let B=0;B<A.length;B++){let X=v[B];if(X===null)continue;v[B]=null,A[B].disconnect(X)}E=null,D=null,y.reset(),t.setRenderTarget(g),f=null,m=null,p=null,o=null,x=null,ct.stop(),s.isPresenting=!1,t.setPixelRatio(O),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(a=B,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(c=B,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(B){u=B},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(B){if(o=B,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",J),M.xrCompatible!==!0)await n.makeXRCompatible();if(O=t.getPixelRatio(),t.getSize(w),o.renderState.layers===void 0){let X={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(o,n,X),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let X=null,ye=null,ue=null;if(M.depth)ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,X=M.stencil?1027:1026,ye=M.stencil?1020:1014;let de={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:a};p=new XRWebGLBinding(o,n),m=p.createProjectionLayer(de),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new pi(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new La(m.textureWidth,m.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),ct.setContext(o),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(B){for(let X=0;X<B.removed.length;X++){let ye=B.removed[X],ue=v.indexOf(ye);if(ue>=0)v[ue]=null,A[ue].disconnect(ye)}for(let X=0;X<B.added.length;X++){let ye=B.added[X],ue=v.indexOf(ye);if(ue===-1){for(let De=0;De<A.length;De++)if(De>=v.length){v.push(ye),ue=De;break}else if(v[De]===null){v[De]=ye,ue=De;break}if(ue===-1)break}let de=A[ue];if(de)de.connect(ye)}}let te=new L,Q=new L;function ce(B,X,ye){te.setFromMatrixPosition(X.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);let ue=te.distanceTo(Q),de=X.projectionMatrix.elements,De=ye.projectionMatrix.elements,Ye=de[14]/(de[10]-1),Ue=de[14]/(de[10]+1),j=(de[9]+1)/de[5],_e=(de[9]-1)/de[5],N=(de[8]-1)/de[0],Fe=(De[8]+1)/De[0],fe=Ye*N,Be=Ye*Fe,he=ue/(-N+Fe),je=he*-N;if(X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(je),B.translateZ(he),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),de[10]===-1)B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ve=Ye+he,Ne=Ue+he,I=fe-je,b=Be+(ue-je),k=j*Ue/Ne*ve,re=_e*Ue/Ne*ve;B.projectionMatrix.makePerspective(I,b,k,re,ve,Ne),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function q(B,X){if(X===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(o===null)return;let{near:X,far:ye}=B;if(y.texture!==null){if(y.depthNear>0)X=y.depthNear;if(y.depthFar>0)ye=y.depthFar}if(T.near=P.near=C.near=X,T.far=P.far=C.far=ye,E!==T.near||D!==T.far)o.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far;C.layers.mask=B.layers.mask|2,P.layers.mask=B.layers.mask|4,T.layers.mask=C.layers.mask|P.layers.mask;let ue=B.parent,de=T.cameras;q(T,ue);for(let De=0;De<de.length;De++)q(de[De],ue);if(de.length===2)ce(T,C,P);else T.projectionMatrix.copy(C.projectionMatrix);be(B,T,ue)};function be(B,X,ye){if(ye===null)B.matrix.copy(X.matrixWorld);else B.matrix.copy(ye.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=vs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(m===null&&f===null)return;return h},this.setFoveation=function(B){if(h=B,m!==null)m.fixedFoveation=B;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=B},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let Se=null;function Je(B,X){if(d=X.getViewerPose(u||l),_=X,d!==null){let ye=d.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let ue=!1;if(ye.length!==T.cameras.length)T.cameras.length=0,ue=!0;for(let De=0;De<ye.length;De++){let Ye=ye[De],Ue=null;if(f!==null)Ue=f.getViewport(Ye);else{let _e=p.getViewSubImage(m,Ye);if(Ue=_e.viewport,De===0)t.setRenderTargetTextures(x,_e.colorTexture,m.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(x)}let j=W[De];if(j===void 0)j=new jt,j.layers.enable(De),j.viewport=new Pt,W[De]=j;if(j.matrix.fromArray(Ye.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ye.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),De===0)T.matrix.copy(j.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(ue===!0)T.cameras.push(j)}let de=o.enabledFeatures;if(de&&de.includes("depth-sensing")){let De=p.getDepthInformation(ye[0]);if(De&&De.isValid&&De.texture)y.init(t,De,o.renderState)}}for(let ye=0;ye<A.length;ye++){let ue=v[ye],de=A[ye];if(ue!==null&&de!==void 0)de.update(ue,X,u||l)}if(Se)Se(B,X);if(X.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:X});_=null}let ct=new nh;ct.setAnimationLoop(Je),this.setAnimationLoop=function(B){Se=B},this.dispose=function(){}}}var Ii=new Cn,X0=new st;function q0(t,n){function s(g,x){if(g.matrixAutoUpdate===!0)g.updateMatrix();x.value.copy(g.matrix)}function o(g,x){if(x.color.getRGB(g.fogColor.value,Qc(t)),x.isFog)g.fogNear.value=x.near,g.fogFar.value=x.far;else if(x.isFogExp2)g.fogDensity.value=x.density}function a(g,x,A,v,w){if(x.isMeshBasicMaterial)l(g,x);else if(x.isMeshLambertMaterial)l(g,x);else if(x.isMeshToonMaterial)l(g,x),m(g,x);else if(x.isMeshPhongMaterial)l(g,x),p(g,x);else if(x.isMeshStandardMaterial){if(l(g,x),f(g,x),x.isMeshPhysicalMaterial)_(g,x,w)}else if(x.isMeshMatcapMaterial)l(g,x),y(g,x);else if(x.isMeshDepthMaterial)l(g,x);else if(x.isMeshDistanceMaterial)l(g,x),M(g,x);else if(x.isMeshNormalMaterial)l(g,x);else if(x.isLineBasicMaterial){if(c(g,x),x.isLineDashedMaterial)h(g,x)}else if(x.isPointsMaterial)u(g,x,A,v);else if(x.isSpriteMaterial)d(g,x);else if(x.isShadowMaterial)g.color.value.copy(x.color),g.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(g,x){if(g.opacity.value=x.opacity,x.color)g.diffuse.value.copy(x.color);if(x.emissive)g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)g.map.value=x.map,s(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.bumpMap){if(g.bumpMap.value=x.bumpMap,s(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===1)g.bumpScale.value*=-1}if(x.normalMap){if(g.normalMap.value=x.normalMap,s(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===1)g.normalScale.value.negate()}if(x.displacementMap)g.displacementMap.value=x.displacementMap,s(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias;if(x.emissiveMap)g.emissiveMap.value=x.emissiveMap,s(x.emissiveMap,g.emissiveMapTransform);if(x.specularMap)g.specularMap.value=x.specularMap,s(x.specularMap,g.specularMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest;let A=n.get(x),{envMap:v,envMapRotation:w}=A;if(v){if(g.envMap.value=v,Ii.copy(w),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)Ii.y*=-1,Ii.z*=-1;g.envMapRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Ii)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio}if(x.lightMap)g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,s(x.lightMap,g.lightMapTransform);if(x.aoMap)g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,s(x.aoMap,g.aoMapTransform)}function c(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map)g.map.value=x.map,s(x.map,g.mapTransform)}function h(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function u(g,x,A,v){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*A,g.scale.value=v*0.5,x.map)g.map.value=x.map,s(x.map,g.uvTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function d(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map)g.map.value=x.map,s(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,s(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function p(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,0.0001)}function m(g,x){if(x.gradientMap)g.gradientMap.value=x.gradientMap}function f(g,x){if(g.metalness.value=x.metalness,x.metalnessMap)g.metalnessMap.value=x.metalnessMap,s(x.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=x.roughness,x.roughnessMap)g.roughnessMap.value=x.roughnessMap,s(x.roughnessMap,g.roughnessMapTransform);if(x.envMap)g.envMapIntensity.value=x.envMapIntensity}function _(g,x,A){if(g.ior.value=x.ior,x.sheen>0){if(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)g.sheenColorMap.value=x.sheenColorMap,s(x.sheenColorMap,g.sheenColorMapTransform);if(x.sheenRoughnessMap)g.sheenRoughnessMap.value=x.sheenRoughnessMap,s(x.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)g.clearcoatMap.value=x.clearcoatMap,s(x.clearcoatMap,g.clearcoatMapTransform);if(x.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,s(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(g.clearcoatNormalMap.value=x.clearcoatNormalMap,s(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)g.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)g.dispersion.value=x.dispersion;if(x.iridescence>0){if(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)g.iridescenceMap.value=x.iridescenceMap,s(x.iridescenceMap,g.iridescenceMapTransform);if(x.iridescenceThicknessMap)g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,s(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(x.transmission>0){if(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap)g.transmissionMap.value=x.transmissionMap,s(x.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=x.thickness,x.thicknessMap)g.thicknessMap.value=x.thicknessMap,s(x.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)g.anisotropyMap.value=x.anisotropyMap,s(x.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap)g.specularColorMap.value=x.specularColorMap,s(x.specularColorMap,g.specularColorMapTransform);if(x.specularIntensityMap)g.specularIntensityMap.value=x.specularIntensityMap,s(x.specularIntensityMap,g.specularIntensityMapTransform)}function y(g,x){if(x.matcap)g.matcap.value=x.matcap}function M(g,x){let A=n.get(x).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function Y0(t,n,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,v){let w=v.program;o.uniformBlockBinding(A,w)}function d(A,v){let w=a[A.id];if(w===void 0)y(A),w=p(A),a[A.id]=w,A.addEventListener("dispose",g);let O=v.program;o.updateUBOMapping(A,O);let C=n.render.frame;if(l[A.id]!==C)f(A),l[A.id]=C}function p(A){let v=m();A.__bindingPointIndex=v;let w=t.createBuffer(),{__size:O,usage:C}=A;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,O,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,w),w}function m(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let v=a[A.id],{uniforms:w,__cache:O}=A;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let C=0,P=w.length;C<P;C++){let W=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,E=W.length;T<E;T++){let D=W[T];if(_(D,C,T,O)===!0){let V=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],J=0;for(let te=0;te<Z.length;te++){let Q=Z[te],ce=M(Q);if(typeof Q==="number"||typeof Q==="boolean")D.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,V+J,D.__data);else if(Q.isMatrix3)D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0;else Q.toArray(D.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,V,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(A,v,w,O){let C=A.value,P=v+"_"+w;if(O[P]===void 0){if(typeof C==="number"||typeof C==="boolean")O[P]=C;else O[P]=C.clone();return!0}else{let W=O[P];if(typeof C==="number"||typeof C==="boolean"){if(W!==C)return O[P]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function y(A){let v=A.uniforms,w=0,O=16;for(let P=0,W=v.length;P<W;P++){let T=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,D=T.length;E<D;E++){let V=T[E],Z=Array.isArray(V.value)?V.value:[V.value];for(let J=0,te=Z.length;J<te;J++){let Q=Z[J],ce=M(Q),q=w%O,be=q%ce.boundary,Se=q+be;if(w+=be,Se!==0&&O-Se<ce.storage)w+=O-Se;V.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=w,w+=ce.storage}}}let C=w%O;if(C>0)w+=O-C;return A.__size=w,A.__cache={},this}function M(A){let v={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")v.boundary=4,v.storage=4;else if(A.isVector2)v.boundary=8,v.storage=8;else if(A.isVector3||A.isColor)v.boundary=16,v.storage=12;else if(A.isVector4)v.boundary=16,v.storage=16;else if(A.isMatrix3)v.boundary=48,v.storage=48;else if(A.isMatrix4)v.boundary=64,v.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return v}function g(A){let v=A.target;v.removeEventListener("dispose",g);let w=c.indexOf(v.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(a[v.id]),delete a[v.id],delete l[v.id]}function x(){for(let A in a)t.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:u,update:d,dispose:x}}class Fa{constructor(t={}){let{canvas:n=Zu(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=l;let _=new Uint32Array(4),y=new Int32Array(4),M=null,g=null,x=[],A=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let v=this,w=!1,O=0,C=0,P=null,W=-1,T=null,E=new Pt,D=new Pt,V=null,Z=new ke(0),J=0,{width:te,height:Q}=n,ce=1,q=null,be=null,Se=new Pt(0,0,te,Q),Je=new Pt(0,0,te,Q),ct=!1,B=new co,X=!1,ye=!1,ue=new st,de=new st,De=new L,Ye=new Pt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function _e(){return P===null?ce:1}let N=s;function Fe(S,G){return n.getContext(S,G)}try{let S={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",oe,!1),n.addEventListener("webglcontextcreationerror",Le,!1),N===null){if(N=Fe("webgl2",S),N===null)if(Fe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let fe,Be,he,je,ve,Ne,I,b,k,re,ae,ee,Ze,Te,Ie,nt,xe,Ce,ot,Ve,He,rt,tt,At;function H(){if(fe=new cm(N),fe.init(),rt=new G0(N,fe),Be=new im(N,fe,t,rt),he=new B0(N,fe),Be.reverseDepthBuffer&&m)he.buffers.depth.setReversed(!0);je=new dm(N),ve=new T0,Ne=new z0(N,fe,he,ve,Be,rt,je),I=new rm(v),b=new lm(v),k=new xd(N),tt=new tm(N,k),re=new hm(N,k,je,tt),ae=new pm(N,re,k,je),ot=new fm(N,Be,Ne),nt=new sm(ve),ee=new E0(v,I,b,fe,Be,tt,nt),Ze=new q0(v,ve),Te=new w0,Ie=new F0(fe),Ce=new em(v,I,b,he,ae,f,h),xe=new D0(v,ae,Be),At=new Y0(N,je,Be,he),Ve=new nm(N,fe,je),He=new um(N,fe,je),je.programs=ee.programs,v.capabilities=Be,v.extensions=fe,v.properties=ve,v.renderLists=Te,v.shadowMap=xe,v.state=he,v.info=je}H();let pe=new gh(v,N);this.xr=pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(S){if(S===void 0)return;ce=S,this.setSize(te,Q,!1)},this.getSize=function(S){return S.set(te,Q)},this.setSize=function(S,G,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=S,Q=G,n.width=Math.floor(S*ce),n.height=Math.floor(G*ce),Y===!0)n.style.width=S+"px",n.style.height=G+"px";this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(te*ce,Q*ce).floor()},this.setDrawingBufferSize=function(S,G,Y){te=S,Q=G,ce=Y,n.width=Math.floor(S*Y),n.height=Math.floor(G*Y),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,G,Y,K){if(S.isVector4)Se.set(S.x,S.y,S.z,S.w);else Se.set(S,G,Y,K);he.viewport(E.copy(Se).multiplyScalar(ce).round())},this.getScissor=function(S){return S.copy(Je)},this.setScissor=function(S,G,Y,K){if(S.isVector4)Je.set(S.x,S.y,S.z,S.w);else Je.set(S,G,Y,K);he.scissor(D.copy(Je).multiplyScalar(ce).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){he.setScissorTest(ct=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){be=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(S=!0,G=!0,Y=!0){let K=0;if(S){let z=!1;if(P!==null){let ge=P.texture.format;z=ge===1033||ge===1031||ge===1029}if(z){let ge=P.texture.type,Re=ge===1009||ge===1014||ge===1012||ge===1020||ge===1017||ge===1018,ze=Ce.getClearColor(),Xe=Ce.getClearAlpha(),{r:et,g:it,b:We}=ze;if(Re)_[0]=et,_[1]=it,_[2]=We,_[3]=Xe,N.clearBufferuiv(N.COLOR,0,_);else y[0]=et,y[1]=it,y[2]=We,y[3]=Xe,N.clearBufferiv(N.COLOR,0,y)}else K|=N.COLOR_BUFFER_BIT}if(G)K|=N.DEPTH_BUFFER_BIT;if(Y)K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",oe,!1),n.removeEventListener("webglcontextcreationerror",Le,!1),Te.dispose(),Ie.dispose(),ve.dispose(),I.dispose(),b.dispose(),ae.dispose(),tt.dispose(),At.dispose(),ee.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",mn),pe.removeEventListener("sessionend",Mi),Wn.stop()};function se(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=je.autoReset,G=xe.enabled,Y=xe.autoUpdate,K=xe.needsUpdate,z=xe.type;H(),je.autoReset=S,xe.enabled=G,xe.autoUpdate=Y,xe.needsUpdate=K,xe.type=z}function Le(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ae(S){let G=S.target;G.removeEventListener("dispose",Ae),at(G)}function at(S){Ut(S),ve.remove(S)}function Ut(S){let G=ve.get(S).programs;if(G!==void 0){if(G.forEach(function(Y){ee.releaseProgram(Y)}),S.isShaderMaterial)ee.releaseShaderCache(S)}}this.renderBufferDirect=function(S,G,Y,K,z,ge){if(G===null)G=Ue;let Re=z.isMesh&&z.matrixWorld.determinant()<0,ze=Is(S,G,Y,K,z);he.setMaterial(K,Re);let Xe=Y.index,et=1;if(K.wireframe===!0){if(Xe=re.getWireframeAttribute(Y),Xe===void 0)return;et=2}let it=Y.drawRange,We=Y.attributes.position,xt=it.start*et,wt=(it.start+it.count)*et;if(ge!==null)xt=Math.max(xt,ge.start*et),wt=Math.min(wt,(ge.start+ge.count)*et);if(Xe!==null)xt=Math.max(xt,0),wt=Math.min(wt,Xe.count);else if(We!==void 0&&We!==null)xt=Math.max(xt,0),wt=Math.min(wt,We.count);let vt=wt-xt;if(vt<0||vt===1/0)return;tt.setup(z,K,ze,Y,Xe);let Jt,Mt=Ve;if(Xe!==null)Jt=k.get(Xe),Mt=He,Mt.setIndex(Jt);if(z.isMesh)if(K.wireframe===!0)he.setLineWidth(K.wireframeLinewidth*_e()),Mt.setMode(N.LINES);else Mt.setMode(N.TRIANGLES);else if(z.isLine){let qe=K.linewidth;if(qe===void 0)qe=1;if(he.setLineWidth(qe*_e()),z.isLineSegments)Mt.setMode(N.LINES);else if(z.isLineLoop)Mt.setMode(N.LINE_LOOP);else Mt.setMode(N.LINE_STRIP)}else if(z.isPoints)Mt.setMode(N.POINTS);else if(z.isSprite)Mt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Mt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!fe.get("WEBGL_multi_draw")){let{_multiDrawStarts:qe,_multiDrawCounts:vn,_multiDrawCount:Rt}=z,cn=Xe?k.get(Xe).bytesPerElement:1,Zn=ve.get(K).currentProgram.getUniforms();for(let sn=0;sn<Rt;sn++)Zn.setValue(N,"_gl_DrawID",sn),Mt.render(qe[sn]/cn,vn[sn])}else Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)Mt.renderInstances(xt,vt,z.count);else if(Y.isInstancedBufferGeometry){let qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,vn=Math.min(Y.instanceCount,qe);Mt.renderInstances(xt,vt,vn)}else Mt.render(xt,vt)};function qt(S,G,Y){if(S.transparent===!0&&S.side===2&&S.forceSinglePass===!1)S.side=1,S.needsUpdate=!0,Jn(S,G,Y),S.side=0,S.needsUpdate=!0,Jn(S,G,Y),S.side=2;else Jn(S,G,Y)}this.compile=function(S,G,Y=null){if(Y===null)Y=S;if(g=Ie.get(Y),g.init(G),A.push(g),Y.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(g.pushLight(z),z.castShadow)g.pushShadow(z)}}),S!==Y)S.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(g.pushLight(z),z.castShadow)g.pushShadow(z)}});g.setupLights();let K=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ge=z.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let ze=ge[Re];qt(ze,Y,z),K.add(ze)}else qt(ge,Y,z),K.add(ge)}),A.pop(),g=null,K},this.compileAsync=function(S,G,Y=null){let K=this.compile(S,G,Y);return new Promise((z)=>{function ge(){if(K.forEach(function(Re){if(ve.get(Re).currentProgram.isReady())K.delete(Re)}),K.size===0){z(S);return}setTimeout(ge,10)}if(fe.get("KHR_parallel_shader_compile")!==null)ge();else setTimeout(ge,10)})};let Tt=null;function Vt(S){if(Tt)Tt(S)}function mn(){Wn.stop()}function Mi(){Wn.start()}let Wn=new nh;if(Wn.setAnimationLoop(Vt),typeof self<"u")Wn.setContext(self);this.setAnimationLoop=function(S){Tt=S,pe.setAnimationLoop(S),S===null?Wn.stop():Wn.start()},pe.addEventListener("sessionstart",mn),pe.addEventListener("sessionend",Mi),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(G.parent===null&&G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(pe.enabled===!0&&pe.isPresenting===!0){if(pe.cameraAutoUpdate===!0)pe.updateCamera(G);G=pe.getCamera()}if(S.isScene===!0)S.onBeforeRender(v,S,G,P);if(g=Ie.get(S,A.length),g.init(G),A.push(g),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B.setFromProjectionMatrix(de),ye=this.localClippingEnabled,X=nt.init(this.clippingPlanes,ye),M=Te.get(S,x.length),M.init(),x.push(M),pe.enabled===!0&&pe.isPresenting===!0){let ge=v.xr.getDepthSensingMesh();if(ge!==null)Ki(ge,G,-1/0,v.sortObjects)}if(Ki(S,G,0,v.sortObjects),M.finish(),v.sortObjects===!0)M.sort(q,be);if(j=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,j)Ce.addToRenderList(M,S);if(this.info.render.frame++,X===!0)nt.beginShadows();let Y=g.state.shadowsArray;if(xe.render(Y,S,G),X===!0)nt.endShadows();if(this.info.autoReset===!0)this.info.reset();let K=M.opaque,z=M.transmissive;if(g.setupLights(),G.isArrayCamera){let ge=G.cameras;if(z.length>0)for(let Re=0,ze=ge.length;Re<ze;Re++){let Xe=ge[Re];yr(K,z,S,Xe)}if(j)Ce.render(S);for(let Re=0,ze=ge.length;Re<ze;Re++){let Xe=ge[Re];Rs(M,S,Xe,Xe.viewport)}}else{if(z.length>0)yr(K,z,S,G);if(j)Ce.render(S);Rs(M,S,G)}if(P!==null)Ne.updateMultisampleRenderTarget(P),Ne.updateRenderTargetMipmap(P);if(S.isScene===!0)S.onAfterRender(v,S,G);if(tt.resetDefaultState(),W=-1,T=null,A.pop(),A.length>0){if(g=A[A.length-1],X===!0)nt.setGlobalState(v.clippingPlanes,g.state.camera)}else g=null;if(x.pop(),x.length>0)M=x[x.length-1];else M=null};function Ki(S,G,Y,K){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(G)}else if(S.isLight){if(g.pushLight(S),S.castShadow)g.pushShadow(S)}else if(S.isSprite){if(!S.frustumCulled||B.intersectsSprite(S)){if(K)Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(de);let Re=ae.update(S),ze=S.material;if(ze.visible)M.push(S,Re,ze,Y,Ye.z,null)}}else if(S.isMesh||S.isLine||S.isPoints){if(!S.frustumCulled||B.intersectsObject(S)){let Re=ae.update(S),ze=S.material;if(K){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();Ye.copy(S.boundingSphere.center)}else{if(Re.boundingSphere===null)Re.computeBoundingSphere();Ye.copy(Re.boundingSphere.center)}Ye.applyMatrix4(S.matrixWorld).applyMatrix4(de)}if(Array.isArray(ze)){let Xe=Re.groups;for(let et=0,it=Xe.length;et<it;et++){let We=Xe[et],xt=ze[We.materialIndex];if(xt&&xt.visible)M.push(S,Re,xt,Y,Ye.z,We)}}else if(ze.visible)M.push(S,Re,ze,Y,Ye.z,null)}}}let ge=S.children;for(let Re=0,ze=ge.length;Re<ze;Re++)Ki(ge[Re],G,Y,K)}function Rs(S,G,Y,K){let{opaque:z,transmissive:ge,transparent:Re}=S;if(g.setupLightsView(Y),X===!0)nt.setGlobalState(v.clippingPlanes,Y);if(K)he.viewport(E.copy(K));if(z.length>0)bi(z,G,Y);if(ge.length>0)bi(ge,G,Y);if(Re.length>0)bi(Re,G,Y);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function yr(S,G,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[K.id]===void 0)g.state.transmissionRenderTarget[K.id]=new pi(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace});let ge=g.state.transmissionRenderTarget[K.id],Re=K.viewport||E;ge.setSize(Re.z,Re.w);let ze=v.getRenderTarget();if(v.setRenderTarget(ge),v.getClearColor(Z),J=v.getClearAlpha(),J<1)v.setClearColor(16777215,0.5);if(v.clear(),j)Ce.render(Y);let Xe=v.toneMapping;v.toneMapping=0;let et=K.viewport;if(K.viewport!==void 0)K.viewport=void 0;if(g.setupLightsView(K),X===!0)nt.setGlobalState(v.clippingPlanes,K);if(bi(S,Y,K),Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge),fe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let We=0,xt=G.length;We<xt;We++){let wt=G[We],{object:vt,geometry:Jt,material:Mt,group:qe}=wt;if(Mt.side===2&&vt.layers.test(K.layers)){let vn=Mt.side;Mt.side=1,Mt.needsUpdate=!0,Cs(vt,Y,K,Jt,Mt,qe),Mt.side=vn,Mt.needsUpdate=!0,it=!0}}if(it===!0)Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge)}if(v.setRenderTarget(ze),v.setClearColor(Z,J),et!==void 0)K.viewport=et;v.toneMapping=Xe}function bi(S,G,Y){let K=G.isScene===!0?G.overrideMaterial:null;for(let z=0,ge=S.length;z<ge;z++){let Re=S[z],{object:ze,geometry:Xe}=Re,et=K===null?Re.material:K,it=Re.group;if(ze.layers.test(Y.layers))Cs(ze,G,Y,Xe,et,it)}}function Cs(S,G,Y,K,z,ge){if(S.onBeforeRender(v,G,Y,K,z,ge),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,G,Y,K,S,ge),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1)z.side=1,z.needsUpdate=!0,v.renderBufferDirect(Y,G,K,z,S,ge),z.side=0,z.needsUpdate=!0,v.renderBufferDirect(Y,G,K,z,S,ge),z.side=2;else v.renderBufferDirect(Y,G,K,z,S,ge);S.onAfterRender(v,G,Y,K,z,ge)}function Jn(S,G,Y){if(G.isScene!==!0)G=Ue;let K=ve.get(S),z=g.state.lights,ge=g.state.shadowsArray,Re=z.state.version,ze=ee.getParameters(S,z.state,ge,G,Y),Xe=ee.getProgramCacheKey(ze),et=K.programs;if(K.environment=S.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(S.isMeshStandardMaterial?b:I).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,et===void 0)S.addEventListener("dispose",Ae),et=new Map,K.programs=et;let it=et.get(Xe);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Re)return Ji(S,ze),it}else ze.uniforms=ee.getUniforms(S),S.onBeforeCompile(ze,v),it=ee.acquireProgram(ze,Xe),et.set(Xe,it),K.uniforms=ze.uniforms;let We=K.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)We.clippingPlanes=nt.uniform;if(Ji(S,ze),K.needsLights=Nt(S),K.lightsStateVersion=Re,K.needsLights)We.ambientLightColor.value=z.state.ambient,We.lightProbe.value=z.state.probe,We.directionalLights.value=z.state.directional,We.directionalLightShadows.value=z.state.directionalShadow,We.spotLights.value=z.state.spot,We.spotLightShadows.value=z.state.spotShadow,We.rectAreaLights.value=z.state.rectArea,We.ltc_1.value=z.state.rectAreaLTC1,We.ltc_2.value=z.state.rectAreaLTC2,We.pointLights.value=z.state.point,We.pointLightShadows.value=z.state.pointShadow,We.hemisphereLights.value=z.state.hemi,We.directionalShadowMap.value=z.state.directionalShadowMap,We.directionalShadowMatrix.value=z.state.directionalShadowMatrix,We.spotShadowMap.value=z.state.spotShadowMap,We.spotLightMatrix.value=z.state.spotLightMatrix,We.spotLightMap.value=z.state.spotLightMap,We.pointShadowMap.value=z.state.pointShadowMap,We.pointShadowMatrix.value=z.state.pointShadowMatrix;return K.currentProgram=it,K.uniformsList=null,it}function Ps(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Ji(S,G){let Y=ve.get(S);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Is(S,G,Y,K,z){if(G.isScene!==!0)G=Ue;Ne.resetTextureUnits();let ge=G.fog,Re=K.isMeshStandardMaterial?G.environment:null,ze=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",Xe=(K.isMeshStandardMaterial?b:I).get(K.envMap||Re),et=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!Y.morphAttributes.position,xt=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color,vt=0;if(K.toneMapped){if(P===null||P.isXRRenderTarget===!0)vt=v.toneMapping}let Jt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=Jt!==void 0?Jt.length:0,qe=ve.get(K),vn=g.state.lights;if(X===!0){if(ye===!0||S!==T){let Bt=S===T&&K.id===W;nt.setState(K,S,Bt)}}let Rt=!1;if(K.version===qe.__version){if(qe.needsLights&&qe.lightsStateVersion!==vn.state.version)Rt=!0;else if(qe.outputColorSpace!==ze)Rt=!0;else if(z.isBatchedMesh&&qe.batching===!1)Rt=!0;else if(!z.isBatchedMesh&&qe.batching===!0)Rt=!0;else if(z.isBatchedMesh&&qe.batchingColor===!0&&z.colorTexture===null)Rt=!0;else if(z.isBatchedMesh&&qe.batchingColor===!1&&z.colorTexture!==null)Rt=!0;else if(z.isInstancedMesh&&qe.instancing===!1)Rt=!0;else if(!z.isInstancedMesh&&qe.instancing===!0)Rt=!0;else if(z.isSkinnedMesh&&qe.skinning===!1)Rt=!0;else if(!z.isSkinnedMesh&&qe.skinning===!0)Rt=!0;else if(z.isInstancedMesh&&qe.instancingColor===!0&&z.instanceColor===null)Rt=!0;else if(z.isInstancedMesh&&qe.instancingColor===!1&&z.instanceColor!==null)Rt=!0;else if(z.isInstancedMesh&&qe.instancingMorph===!0&&z.morphTexture===null)Rt=!0;else if(z.isInstancedMesh&&qe.instancingMorph===!1&&z.morphTexture!==null)Rt=!0;else if(qe.envMap!==Xe)Rt=!0;else if(K.fog===!0&&qe.fog!==ge)Rt=!0;else if(qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==nt.numPlanes||qe.numIntersection!==nt.numIntersection))Rt=!0;else if(qe.vertexAlphas!==et)Rt=!0;else if(qe.vertexTangents!==it)Rt=!0;else if(qe.morphTargets!==We)Rt=!0;else if(qe.morphNormals!==xt)Rt=!0;else if(qe.morphColors!==wt)Rt=!0;else if(qe.toneMapping!==vt)Rt=!0;else if(qe.morphTargetsCount!==Mt)Rt=!0}else Rt=!0,qe.__version=K.version;let cn=qe.currentProgram;if(Rt===!0)cn=Jn(K,G,z);let Zn=!1,sn=!1,Ln=!1,Lt=cn.getUniforms(),gn=qe.uniforms;if(he.useProgram(cn.program))Zn=!0,sn=!0,Ln=!0;if(K.id!==W)W=K.id,sn=!0;if(Zn||T!==S){if(he.buffers.depth.getReversed())ue.copy(S.projectionMatrix),ju(ue),Qu(ue),Lt.setValue(N,"projectionMatrix",ue);else Lt.setValue(N,"projectionMatrix",S.projectionMatrix);Lt.setValue(N,"viewMatrix",S.matrixWorldInverse);let rn=Lt.map.cameraPosition;if(rn!==void 0)rn.setValue(N,De.setFromMatrixPosition(S.matrixWorld));if(Be.logarithmicDepthBuffer)Lt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)Lt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0);if(T!==S)T=S,sn=!0,Ln=!0}if(z.isSkinnedMesh){Lt.setOptional(N,z,"bindMatrix"),Lt.setOptional(N,z,"bindMatrixInverse");let Bt=z.skeleton;if(Bt){if(Bt.boneTexture===null)Bt.computeBoneTexture();Lt.setValue(N,"boneTexture",Bt.boneTexture,Ne)}}if(z.isBatchedMesh){if(Lt.setOptional(N,z,"batchingTexture"),Lt.setValue(N,"batchingTexture",z._matricesTexture,Ne),Lt.setOptional(N,z,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",z._indirectTexture,Ne),Lt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null)Lt.setValue(N,"batchingColorTexture",z._colorsTexture,Ne)}let zt=Y.morphAttributes;if(zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)ot.update(z,Y,cn);if(sn||qe.receiveShadow!==z.receiveShadow)qe.receiveShadow=z.receiveShadow,Lt.setValue(N,"receiveShadow",z.receiveShadow);if(K.isMeshGouraudMaterial&&K.envMap!==null)gn.envMap.value=Xe,gn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1;if(K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null)gn.envMapIntensity.value=G.environmentIntensity;if(sn){if(Lt.setValue(N,"toneMappingExposure",v.toneMappingExposure),qe.needsLights)Si(gn,Ln);if(ge&&K.fog===!0)Ze.refreshFogUniforms(gn,ge);Ze.refreshMaterialUniforms(gn,K,ce,Q,g.state.transmissionRenderTarget[S.id]),Ks.upload(N,Ps(qe),gn,Ne)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0)Ks.upload(N,Ps(qe),gn,Ne),K.uniformsNeedUpdate=!1;if(K.isSpriteMaterial)Lt.setValue(N,"center",z.center);if(Lt.setValue(N,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(N,"normalMatrix",z.normalMatrix),Lt.setValue(N,"modelMatrix",z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Bt=K.uniformsGroups;for(let rn=0,Fn=Bt.length;rn<Fn;rn++){let Zi=Bt[rn];At.update(Zi,cn),At.bind(Zi,cn)}}return cn}function Si(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Nt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}if(this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,G,Y){ve.get(S.texture).__webglTexture=G,ve.get(S.depthTexture).__webglTexture=Y;let K=ve.get(S);if(K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,!K.__autoAllocateDepthBuffer){if(fe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(S,G){let Y=ve.get(S);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,Y=0){P=S,O=G,C=Y;let K=!0,z=null,ge=!1,Re=!1;if(S){let Xe=ve.get(S);if(Xe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(Xe.__webglFramebuffer===void 0)Ne.setupRenderTarget(S);else if(Xe.__hasExternalTextures)Ne.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(Xe.__boundDepthTexture!==We){if(We!==null&&ve.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(S)}}let et=S.texture;if(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)Re=!0;let it=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(it[G]))z=it[G][Y];else z=it[G];ge=!0}else if(S.samples>0&&Ne.useMultisampledRTT(S)===!1)z=ve.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(it))z=it[Y];else z=it;E.copy(S.viewport),D.copy(S.scissor),V=S.scissorTest}else E.copy(Se).multiplyScalar(ce).floor(),D.copy(Je).multiplyScalar(ce).floor(),V=ct;if(he.bindFramebuffer(N.FRAMEBUFFER,z)&&K)he.drawBuffers(S,z);if(he.viewport(E),he.scissor(D),he.setScissorTest(V),ge){let Xe=ve.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Xe.__webglTexture,Y)}else if(Re){let Xe=ve.get(S.texture),et=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.__webglTexture,Y||0,et)}W=-1},this.readRenderTargetPixels=function(S,G,Y,K,z,ge,Re){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0)ze=ze[Re];if(ze){he.bindFramebuffer(N.FRAMEBUFFER,ze);try{let Xe=S.texture,{format:et,type:it}=Xe;if(!Be.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(G>=0&&G<=S.width-K&&(Y>=0&&Y<=S.height-z))N.readPixels(G,Y,K,z,rt.convert(et),rt.convert(it),ge)}finally{let Xe=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(S,G,Y,K,z,ge,Re){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0)ze=ze[Re];if(ze){let Xe=S.texture,{format:et,type:it}=Xe;if(!Be.textureFormatReadable(et))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(it))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=S.width-K&&(Y>=0&&Y<=S.height-z)){he.bindFramebuffer(N.FRAMEBUFFER,ze);let We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(G,Y,K,z,rt.convert(et),rt.convert(it),0);let xt=P!==null?ve.get(P).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,xt);let wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $u(N,wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.deleteBuffer(We),N.deleteSync(wt),ge}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,G=null,Y=0){if(S.isTexture!==!0)Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1];let K=Math.pow(2,-Y),z=Math.floor(S.image.width*K),ge=Math.floor(S.image.height*K),Re=G!==null?G.x:0,ze=G!==null?G.y:0;Ne.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Re,ze,z,ge),he.unbindTexture()},this.copyTextureToTexture=function(S,G,Y=null,K=null,z=0){if(S.isTexture!==!0)Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,S=arguments[1],G=arguments[2],z=arguments[3]||0,Y=null;let ge,Re,ze,Xe,et,it,We,xt,wt,vt=S.isCompressedTexture?S.mipmaps[z]:S.image;if(Y!==null)ge=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,ze=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,et=Y.min.y,it=Y.isBox3?Y.min.z:0;else ge=vt.width,Re=vt.height,ze=vt.depth||1,Xe=0,et=0,it=0;if(K!==null)We=K.x,xt=K.y,wt=K.z;else We=0,xt=0,wt=0;let Jt=rt.convert(G.format),Mt=rt.convert(G.type),qe;if(G.isData3DTexture)Ne.setTexture3D(G,0),qe=N.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Ne.setTexture2DArray(G,0),qe=N.TEXTURE_2D_ARRAY;else Ne.setTexture2D(G,0),qe=N.TEXTURE_2D;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=N.getParameter(N.UNPACK_ROW_LENGTH),Rt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),cn=N.getParameter(N.UNPACK_SKIP_PIXELS),Zn=N.getParameter(N.UNPACK_SKIP_ROWS),sn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,it);let Ln=S.isDataArrayTexture||S.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let gn=ve.get(S),zt=ve.get(G),Bt=ve.get(gn.__renderTarget),rn=ve.get(zt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,Bt.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Fn=0;Fn<ze;Fn++){if(Ln)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,z,it+Fn);if(S.isDepthTexture){if(Lt)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,z,wt+Fn);N.blitFramebuffer(Xe,et,ge,Re,We,xt,ge,Re,N.DEPTH_BUFFER_BIT,N.NEAREST)}else if(Lt)N.copyTexSubImage3D(qe,z,We,xt,wt+Fn,Xe,et,ge,Re);else N.copyTexSubImage2D(qe,z,We,xt,wt+Fn,Xe,et,ge,Re)}he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Lt)if(S.isDataTexture||S.isData3DTexture)N.texSubImage3D(qe,z,We,xt,wt,ge,Re,ze,Jt,Mt,vt.data);else if(G.isCompressedArrayTexture)N.compressedTexSubImage3D(qe,z,We,xt,wt,ge,Re,ze,Jt,vt.data);else N.texSubImage3D(qe,z,We,xt,wt,ge,Re,ze,Jt,Mt,vt);else if(S.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,z,We,xt,ge,Re,Jt,Mt,vt.data);else if(S.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,z,We,xt,vt.width,vt.height,Jt,vt.data);else N.texSubImage2D(N.TEXTURE_2D,z,We,xt,ge,Re,Jt,Mt,vt);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,sn),z===0&&G.generateMipmaps)N.generateMipmap(qe);he.unbindTexture()},this.copyTextureToTexture3D=function(S,G,Y=null,K=null,z=0){if(S.isTexture!==!0)Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,S=arguments[2],G=arguments[3],z=arguments[4]||0;return Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,G,Y,K,z)},this.initRenderTarget=function(S){if(ve.get(S).__webglFramebuffer===void 0)Ne.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)Ne.setTextureCube(S,0);else if(S.isData3DTexture)Ne.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)Ne.setTexture2DArray(S,0);else Ne.setTexture2D(S,0);he.unbindTexture()},this.resetState=function(){O=0,C=0,P=null,he.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=bt._getDrawingBufferColorSpace(t),n.unpackColorSpace=bt._getUnpackColorSpace()}}class uo{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new ke(t),this.near=n,this.far=s}clone(){return new uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class or extends Ot{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class ar{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,s){t*=this.stride,s*=n.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=n.array[s+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Rn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Rn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var dn=new L;class Ni{constructor(t,n,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,s=this.data.count;n<s;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}getComponent(t,n){let s=this.array[t*this.data.stride+this.offset+n];if(this.normalized)s=Hn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=Ft(s,this.array);return this.data.array[t*this.data.stride+this.offset+n]=s,this}setX(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=Ft(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=Hn(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=Hn(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=Hn(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=Hn(n,this.array);return n}setXY(t,n,s){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this}setXYZ(t,n,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array),o=Ft(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)n=Ft(n,this.array),s=Ft(s,this.array),o=Ft(o,this.array),a=Ft(a,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return new Ht(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Ni(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class lr extends En{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ds,Us=new L,fs=new L,ps=new L,ms=new le,Bs=new le,_h=new st,kr=new L,Hs=new L,Wr=new L,fc=new le,aa=new le,pc=new le;class cr extends Ot{constructor(t=new lr){super();if(this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Dt;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new ar(n,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Ni(s,3,0,!1)),ds.setAttribute("uv",new Ni(s,2,3,!1))}this.geometry=ds,this.material=t,this.center=new le(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(fs.setFromMatrixScale(this.matrixWorld),_h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)fs.multiplyScalar(-ps.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Vr(kr.set(-0.5,-0.5,0),ps,l,fs,o,a),Vr(Hs.set(0.5,-0.5,0),ps,l,fs,o,a),Vr(Wr.set(0.5,0.5,0),ps,l,fs,o,a),fc.set(0,0),aa.set(1,0),pc.set(1,1);let c=t.ray.intersectTriangle(kr,Hs,Wr,!1,Us);if(c===null){if(Vr(Hs.set(-0.5,0.5,0),ps,l,fs,o,a),aa.set(0,1),c=t.ray.intersectTriangle(kr,Wr,Hs,!1,Us),c===null)return}let h=t.ray.origin.distanceTo(Us);if(h<t.near||h>t.far)return;n.push({distance:h,point:Us.clone(),uv:wn.getInterpolation(Us,kr,Hs,Wr,fc,aa,pc,new le),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Vr(t,n,s,o,a,l){if(ms.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)Bs.x=l*ms.x-a*ms.y,Bs.y=a*ms.x+l*ms.y;else Bs.copy(ms);t.copy(n),t.x+=Bs.x,t.y+=Bs.y,t.applyMatrix4(_h)}var mc=new L,gc=new Pt,_c=new Pt,K0=new L,xc=new st,Xr=new L,la=new Pn,yc=new st,ca=new sr;class Na extends me{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new xn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Pn;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Xr),this.boundingSphere.expandByPoint(Xr)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(la.copy(this.boundingSphere),la.applyMatrix4(o),t.ray.intersectsSphere(la)===!1)return;if(yc.copy(o).invert(),ca.copy(t.ray).applyMatrix4(yc),this.boundingBox!==null){if(ca.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,ca)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pt,n=this.geometry.attributes.skinWeight;for(let s=0,o=n.count;s<o;s++){t.fromBufferAttribute(n,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);n.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let s=this.skeleton,o=this.geometry;gc.fromBufferAttribute(o.attributes.skinIndex,t),_c.fromBufferAttribute(o.attributes.skinWeight,t),mc.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let a=0;a<4;a++){let l=_c.getComponent(a);if(l!==0){let c=gc.getComponent(a);xc.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),n.addScaledVector(K0.copy(mc).applyMatrix4(xc),l)}}return n.applyMatrix4(this.bindMatrixInverse)}}class fo extends Ot{constructor(){super();this.isBone=!0,this.type="Bone"}}class Oa extends Kt{constructor(t=null,n=1,s=1,o,a,l,c,h,u=1003,d=1003,p,m){super(null,l,c,h,u,d,o,a,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var vc=new st,J0=new st;class po{constructor(t=[],n=[]){this.uuid=Rn(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let s=new st;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,n=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:J0;vc.multiplyMatrices(c,n[a]),vc.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new po(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let s=new Oa(n,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=s,this}getBoneByName(t){for(let n=0,s=this.bones.length;n<s;n++){let o=this.bones[n];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=n[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new fo;this.bones.push(l),this.boneInverses.push(new st().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,s=this.boneInverses;for(let o=0,a=n.length;o<a;o++){let l=n[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class bs extends Ht{constructor(t,n,s,o=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var gs=new st,Mc=new st,qr=[],bc=new xn,Z0=new st,zs=new me,Gs=new Pn;class Yn extends me{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,Z0)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new xn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,gs),bc.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(bc)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Pn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,gs),Gs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Gs)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,n){let s=this.matrixWorld,o=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Gs.copy(this.boundingSphere),Gs.applyMatrix4(s),t.ray.intersectsSphere(Gs)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,gs),Mc.multiplyMatrices(s,gs),zs.matrixWorld=Mc,zs.raycast(t,qr);for(let l=0,c=qr.length;l<c;l++){let h=qr[l];h.instanceId=a,h.object=this,n.push(h)}qr.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Oa(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class mo extends En{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var no=new L,io=new L,Sc=new st,ks=new sr,Yr=new Pn,ha=new L,Ec=new L;class hr extends Ot{constructor(t=new Dt,n=new mo){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[0];for(let o=1,a=n.count;o<a;o++)no.fromBufferAttribute(n,o-1),io.fromBufferAttribute(n,o),s[o]=s[o-1],s[o]+=no.distanceTo(io);t.setAttribute("lineDistance",new Ct(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Yr.copy(s.boundingSphere),Yr.applyMatrix4(o),Yr.radius+=a,t.ray.intersectsSphere(Yr)===!1)return;Sc.copy(o).invert(),ks.copy(t.ray).applyMatrix4(Sc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let f=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let y=f,M=_-1;y<M;y+=u){let g=d.getX(y),x=d.getX(y+1),A=Kr(this,t,ks,h,g,x);if(A)n.push(A)}if(this.isLineLoop){let y=d.getX(_-1),M=d.getX(f),g=Kr(this,t,ks,h,y,M);if(g)n.push(g)}}else{let f=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let y=f,M=_-1;y<M;y+=u){let g=Kr(this,t,ks,h,y,y+1);if(g)n.push(g)}if(this.isLineLoop){let y=Kr(this,t,ks,h,_-1,f);if(y)n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Kr(t,n,s,o,a,l){let c=t.geometry.attributes.position;if(no.fromBufferAttribute(c,a),io.fromBufferAttribute(c,l),s.distanceSqToSegment(no,io,ha,Ec)>o)return;ha.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(ha);if(u<n.near||u>n.far)return;return{distance:u,point:Ec.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Tc=new L,Ac=new L;class Da extends hr{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[];for(let o=0,a=n.count;o<a;o+=2)Tc.fromBufferAttribute(n,o),Ac.fromBufferAttribute(n,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Tc.distanceTo(Ac);t.setAttribute("lineDistance",new Ct(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ua extends hr{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class Bi extends En{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var wc=new st,_a=new sr,Jr=new Pn,Zr=new L;class Hi extends Ot{constructor(t=new Dt,n=new Bi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Jr.copy(s.boundingSphere),Jr.applyMatrix4(o),Jr.radius+=a,t.ray.intersectsSphere(Jr)===!1)return;wc.copy(o).invert(),_a.copy(t.ray).applyMatrix4(wc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,p=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),f=Math.min(u.count,l.start+l.count);for(let _=m,y=f;_<y;_++){let M=u.getX(_);Zr.fromBufferAttribute(p,M),Rc(Zr,M,h,o,t,n,this)}}else{let m=Math.max(0,l.start),f=Math.min(p.count,l.start+l.count);for(let _=m,y=f;_<y;_++)Zr.fromBufferAttribute(p,_),Rc(Zr,_,h,o,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Rc(t,n,s,o,a,l,c){let h=_a.distanceSqToPoint(t);if(h<s){let u=new L;_a.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class ur extends Kt{constructor(t,n,s,o,a,l,c,h,u){super(t,n,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let s=this.getUtoTmapping(t);return this.getPoint(s,n)}getPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));return n}getSpacedPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPointAt(s/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],s,o=this.getPoint(0),a=0;n.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),n.push(a),o=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let s=this.getLengths(),o=0,a=s.length,l;if(n)l=n;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,f=(l-d)/m;return(o+f)/(a-1)}getTangent(t,n){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=n||(l.isVector2?new le:new L);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,n){let s=this.getUtoTmapping(t);return this.getTangent(s,n)}computeFrenetFrames(t,n){let s=new L,o=[],a=[],l=[],c=new L,h=new st;for(let f=0;f<=t;f++){let _=f/t;o[f]=this.getTangentAt(_,new L)}a[0]=new L,l[0]=new L;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),p=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(p<=u)u=p,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),l[f]=l[f-1].clone(),c.crossVectors(o[f-1],o[f]),c.length()>Number.EPSILON){c.normalize();let _=Math.acos($t(o[f-1].dot(o[f]),-1,1));a[f].applyMatrix4(h.makeRotationAxis(c,_))}l[f].crossVectors(o[f],a[f])}if(n===!0){let f=Math.acos($t(a[0].dot(a[t]),-1,1));if(f/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)f=-f;for(let _=1;_<=t;_++)a[_].applyMatrix4(h.makeRotationAxis(o[_],f*_)),l[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class go extends Gn{constructor(t=0,n=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new le){let s=n,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,f=u-this.aY;h=m*d-f*p+this.aX,u=m*p+f*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xh extends go{constructor(t,n,s,o,a,l){super(t,n,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Ba(){let t=0,n=0,s=0,o=0;function a(l,c,h,u){t=l,n=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,p,m){let f=(c-l)/d-(h-l)/(d+p)+(h-c)/p,_=(h-c)/p-(u-c)/(p+m)+(u-h)/m;f*=p,_*=p,a(c,h,f,_)},calc:function(l){let c=l*l,h=c*l;return t+n*l+s*c+o*h}}}var $r=new L,ua=new Ba,da=new Ba,fa=new Ba;class _o extends Gn{constructor(t=[],n=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=s,this.tension=o}getPoint(t,n=new L){let s=n,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else $r.subVectors(o[0],o[1]).add(o[0]),u=$r;let p=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else $r.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=$r;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,_=Math.pow(u.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(m),f),M=Math.pow(m.distanceToSquared(d),f);if(y<0.0001)y=1;if(_<0.0001)_=y;if(M<0.0001)M=y;ua.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,_,y,M),da.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,_,y,M),fa.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,_,y,M)}else if(this.curveType==="catmullrom")ua.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),da.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),fa.initCatmullRom(u.z,p.z,m.z,d.z,this.tension);return s.set(ua.calc(h),da.calc(h),fa.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new L().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cc(t,n,s,o,a){let l=(o-n)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function $0(t,n){let s=1-t;return s*s*n}function j0(t,n){return 2*(1-t)*t*n}function Q0(t,n){return t*t*n}function Js(t,n,s,o){return $0(t,n)+j0(t,s)+Q0(t,o)}function eg(t,n){let s=1-t;return s*s*s*n}function tg(t,n){let s=1-t;return 3*s*s*t*n}function ng(t,n){return 3*(1-t)*t*t*n}function ig(t,n){return t*t*t*n}function Zs(t,n,s,o,a){return eg(t,n)+tg(t,s)+ng(t,o)+ig(t,a)}class Ha extends Gn{constructor(t=new le,n=new le,s=new le,o=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Zs(t,o.x,a.x,l.x,c.x),Zs(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yh extends Gn{constructor(t=new L,n=new L,s=new L,o=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new L){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Zs(t,o.x,a.x,l.x,c.x),Zs(t,o.y,a.y,l.y,c.y),Zs(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class za extends Gn{constructor(t=new le,n=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new le){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Gn{constructor(t=new L,n=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new L){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ga extends Gn{constructor(t=new le,n=new le,s=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Js(t,o.x,a.x,l.x),Js(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ka extends Gn{constructor(t=new L,n=new L,s=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new L){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Js(t,o.x,a.x,l.x),Js(t,o.y,a.y,l.y),Js(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wa extends Gn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new le){let s=n,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(Cc(c,h.x,u.x,d.x,p.x),Cc(c,h.y,u.y,d.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new le().fromArray(o))}return this}}var so=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:_o,CubicBezierCurve:Ha,CubicBezierCurve3:yh,EllipseCurve:go,LineCurve:za,LineCurve3:vh,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:ka,SplineCurve:Wa});class Mh extends Gn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[s](n,t))}return this}getPoint(t,n){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let s=0,o=this.curves.length;s<o;s++)n+=this.curves[s].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;n.push(d),s=d}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,s=this.curves.length;n<s;n++){let o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(new so[o.type]().fromJSON(o))}return this}}class ro extends Mh{constructor(t){super();if(this.type="Path",this.currentPoint=new le,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,s=t.length;n<s;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let s=new za(this.currentPoint.clone(),new le(t,n));return this.curves.push(s),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,s,o){let a=new Ga(this.currentPoint.clone(),new le(t,n),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,n,s,o,a,l){let c=new Ha(this.currentPoint.clone(),new le(t,n),new le(s,o),new le(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),s=new Wa(n);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,s,o,a,l),this}absarc(t,n,s,o,a,l){return this.absellipse(t,n,s,s,o,a,l),this}ellipse(t,n,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,s,o,a,l,c,h),this}absellipse(t,n,s,o,a,l,c,h){let u=new go(t,n,s,o,a,l,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dr extends Dt{constructor(t=[new le(0,-0.5),new le(0.5,0),new le(0,0.5)],n=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:s,phiLength:o},n=Math.floor(n),o=$t(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/n,p=new L,m=new le,f=new L,_=new L,y=new L,M=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,y.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(y.x,y.y,y.z);break;default:M=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-M,f.z=g*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),h.push(f.x,f.y,f.z),y.copy(_)}for(let x=0;x<=n;x++){let A=s+x*d*o,v=Math.sin(A),w=Math.cos(A);for(let O=0;O<=t.length-1;O++){p.x=t[O].x*v,p.y=t[O].y,p.z=t[O].x*w,l.push(p.x,p.y,p.z),m.x=x/n,m.y=O/(t.length-1),c.push(m.x,m.y);let C=h[3*O+0]*v,P=h[3*O+1],W=h[3*O+0]*w;u.push(C,P,W)}}for(let x=0;x<n;x++)for(let A=0;A<t.length-1;A++){let v=A+x*t.length,w=v,O=v+t.length,C=v+t.length+1,P=v+1;a.push(w,O,P),a.push(C,P,O)}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2)),this.setAttribute("normal",new Ct(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.points,t.segments,t.phiStart,t.phiLength)}}class xo extends dr{constructor(t=1,n=1,s=4,o=8){let a=new ro;a.absarc(0,-n/2,t,Math.PI*1.5,0),a.absarc(0,n/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:s,radialSegments:o}}static fromJSON(t){return new xo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Tn extends Dt{constructor(t=1,n=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],p=[],m=[],f=[],_=0,y=[],M=s/2,g=0;if(x(),l===!1){if(t>0)A(!0);if(n>0)A(!1)}this.setIndex(d),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(f,2));function x(){let v=new L,w=new L,O=0,C=(n-t)/s;for(let P=0;P<=a;P++){let W=[],T=P/a,E=T*(n-t)+t;for(let D=0;D<=o;D++){let V=D/o,Z=V*h+c,J=Math.sin(Z),te=Math.cos(Z);w.x=E*J,w.y=-T*s+M,w.z=E*te,p.push(w.x,w.y,w.z),v.set(J,C,te).normalize(),m.push(v.x,v.y,v.z),f.push(V,1-T),W.push(_++)}y.push(W)}for(let P=0;P<o;P++)for(let W=0;W<a;W++){let T=y[W][P],E=y[W+1][P],D=y[W+1][P+1],V=y[W][P+1];if(t>0||W!==0)d.push(T,E,V),O+=3;if(n>0||W!==a-1)d.push(E,D,V),O+=3}u.addGroup(g,O,0),g+=O}function A(v){let w=_,O=new le,C=new L,P=0,W=v===!0?t:n,T=v===!0?1:-1;for(let D=1;D<=o;D++)p.push(0,M*T,0),m.push(0,T,0),f.push(0.5,0.5),_++;let E=_;for(let D=0;D<=o;D++){let Z=D/o*h+c,J=Math.cos(Z),te=Math.sin(Z);C.x=W*te,C.y=M*T,C.z=W*J,p.push(C.x,C.y,C.z),m.push(0,T,0),O.x=J*0.5+0.5,O.y=te*0.5*T+0.5,f.push(O.x,O.y),_++}for(let D=0;D<o;D++){let V=w+D,Z=E+D;if(v===!0)d.push(Z,Z+1,V);else d.push(Z+1,Z,V);P+=3}u.addGroup(g,P,v===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends Tn{constructor(t=1,n=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,n,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new yo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zi extends ro{constructor(t){super(t);this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let s=0,o=this.holes.length;s<o;s++)n[s]=this.holes[s].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,s=this.holes.length;n<s;n++){let o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(new ro().fromJSON(o))}return this}}var sg={triangulate:function(t,n,s=2){let o=n&&n.length,a=o?n[0]*s:t.length,l=bh(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,p,m,f,_;if(o)l=cg(t,n,l,s);if(t.length>80*s){h=d=t[0],u=p=t[1];for(let y=s;y<a;y+=s){if(m=t[y],f=t[y+1],m<h)h=m;if(f<u)u=f;if(m>d)d=m;if(f>p)p=f}_=Math.max(d-h,p-u),_=_!==0?32767/_:0}return er(l,c,s,h,u,_,0),c}};function bh(t,n,s,o,a){let l,c;if(a===vg(t,n,s,o)>0)for(l=n;l<s;l+=o)c=Pc(l,t[l],t[l+1],c);else for(l=s-o;l>=n;l-=o)c=Pc(l,t[l],t[l+1],c);if(c&&vo(c,c.next))nr(c),c=c.next;return c}function Oi(t,n){if(!t)return t;if(!n)n=t;let s=t,o;do if(o=!1,!s.steiner&&(vo(s,s.next)||Wt(s.prev,s,s.next)===0)){if(nr(s),s=n=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==n);return n}function er(t,n,s,o,a,l,c){if(!t)return;if(!c&&l)pg(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?og(t,o,a,l):rg(t)){n.push(u.i/s|0),n.push(t.i/s|0),n.push(d.i/s|0),nr(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)er(Oi(t),n,s,o,a,l,1);else if(c===1)t=ag(Oi(t),n,s),er(t,n,s,o,a,l,2);else if(c===2)lg(t,n,s,o,a,l);break}}}function rg(t){let n=t.prev,s=t,o=t.next;if(Wt(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=a>l?a>c?a:c:l>c?l:c,_=h>u?h>d?h:d:u>d?u:d,y=o.next;while(y!==n){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=_&&xs(a,h,l,u,c,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function og(t,n,s,o){let a=t.prev,l=t,c=t.next;if(Wt(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,p=a.y,m=l.y,f=c.y,_=h<u?h<d?h:d:u<d?u:d,y=p<m?p<f?p:f:m<f?m:f,M=h>u?h>d?h:d:u>d?u:d,g=p>m?p>f?p:f:m>f?m:f,x=xa(_,y,n,s,o),A=xa(M,g,n,s,o),{prevZ:v,nextZ:w}=t;while(v&&v.z>=x&&w&&w.z<=A){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==a&&v!==c&&xs(h,p,u,m,d,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==a&&w!==c&&xs(h,p,u,m,d,f,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(v&&v.z>=x){if(v.x>=_&&v.x<=M&&v.y>=y&&v.y<=g&&v!==a&&v!==c&&xs(h,p,u,m,d,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(w&&w.z<=A){if(w.x>=_&&w.x<=M&&w.y>=y&&w.y<=g&&w!==a&&w!==c&&xs(h,p,u,m,d,f,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ag(t,n,s){let o=t;do{let a=o.prev,l=o.next.next;if(!vo(a,l)&&Sh(a,o,o.next,l)&&tr(a,l)&&tr(l,a))n.push(a.i/s|0),n.push(o.i/s|0),n.push(l.i/s|0),nr(o),nr(o.next),o=t=l;o=o.next}while(o!==t);return Oi(o)}function lg(t,n,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&_g(c,h)){let u=Eh(c,h);c=Oi(c,c.next),u=Oi(u,u.next),er(c,n,s,o,a,l,0),er(u,n,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function cg(t,n,s,o){let a=[],l,c,h,u,d;for(l=0,c=n.length;l<c;l++){if(h=n[l]*o,u=l<c-1?n[l+1]*o:t.length,d=bh(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(gg(d))}a.sort(hg);for(l=0;l<a.length;l++)s=ug(a[l],s);return s}function hg(t,n){return t.x-n.x}function ug(t,n){let s=dg(t,n);if(!s)return n;let o=Eh(s,t);return Oi(o,o.next),Oi(s,s.next)}function dg(t,n){let s=n,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let f=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(f<=l&&f>o){if(o=f,a=s.x<s.next.x?s:s.next,f===l)return a}}s=s.next}while(s!==n);if(!a)return null;let h=a,u=a.x,d=a.y,p=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&xs(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),tr(s,t)&&(m<p||m===p&&(s.x>a.x||s.x===a.x&&fg(a,s))))a=s,p=m}s=s.next}while(s!==h);return a}function fg(t,n){return Wt(t.prev,t,n.prev)<0&&Wt(n.next,t,t.next)<0}function pg(t,n,s,o){let a=t;do{if(a.z===0)a.z=xa(a.x,a.y,n,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,mg(a)}function mg(t){let n,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(n=0;n<d;n++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function xa(t,n,s,o,a){return t=(t-s)*a|0,n=(n-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function gg(t){let n=t,s=t;do{if(n.x<s.x||n.x===s.x&&n.y<s.y)s=n;n=n.next}while(n!==t);return s}function xs(t,n,s,o,a,l,c,h){return(a-c)*(n-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(n-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function _g(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!xg(t,n)&&(tr(t,n)&&tr(n,t)&&yg(t,n)&&(Wt(t.prev,t,n.prev)||Wt(t,n.prev,n))||vo(t,n)&&Wt(t.prev,t,t.next)>0&&Wt(n.prev,n,n.next)>0)}function Wt(t,n,s){return(n.y-t.y)*(s.x-n.x)-(n.x-t.x)*(s.y-n.y)}function vo(t,n){return t.x===n.x&&t.y===n.y}function Sh(t,n,s,o){let a=Qr(Wt(t,n,s)),l=Qr(Wt(t,n,o)),c=Qr(Wt(s,o,t)),h=Qr(Wt(s,o,n));if(a!==l&&c!==h)return!0;if(a===0&&jr(t,s,n))return!0;if(l===0&&jr(t,o,n))return!0;if(c===0&&jr(s,t,o))return!0;if(h===0&&jr(s,n,o))return!0;return!1}function jr(t,n,s){return n.x<=Math.max(t.x,s.x)&&n.x>=Math.min(t.x,s.x)&&n.y<=Math.max(t.y,s.y)&&n.y>=Math.min(t.y,s.y)}function Qr(t){return t>0?1:t<0?-1:0}function xg(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&Sh(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}function tr(t,n){return Wt(t.prev,t,t.next)<0?Wt(t,n,t.next)>=0&&Wt(t,t.prev,n)>=0:Wt(t,n,t.prev)<0||Wt(t,t.next,n)<0}function yg(t,n){let s=t,o=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function Eh(t,n){let s=new ya(t.i,t.x,t.y),o=new ya(n.i,n.x,n.y),a=t.next,l=n.prev;return t.next=n,n.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function Pc(t,n,s,o){let a=new ya(t,n,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function nr(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ya(t,n,s){this.i=t,this.x=n,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(t,n,s,o){let a=0;for(let l=n,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class $s{static area(t){let n=t.length,s=0;for(let o=n-1,a=0;a<n;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return $s.area(t)<0}static triangulateShape(t,n){let s=[],o=[],a=[];Ic(t),Lc(s,t);let l=t.length;n.forEach(Ic);for(let h=0;h<n.length;h++)o.push(l),l+=n[h].length,Lc(s,n[h]);let c=sg.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function Ic(t){let n=t.length;if(n>2&&t[n-1].equals(t[0]))t.pop()}function Lc(t,n){for(let s=0;s<n.length;s++)t.push(n[s].x),t.push(n[s].y)}class Gi extends Dt{constructor(t=new zi([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),n={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.computeVertexNormals();function l(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:0.2,_=n.bevelSize!==void 0?n.bevelSize:f-0.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,M=n.bevelSegments!==void 0?n.bevelSegments:3,g=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:Mg,A,v=!1,w,O,C,P;if(g)A=g.getSpacedPoints(d),v=!0,m=!1,w=g.computeFrenetFrames(d,!1),O=new L,C=new L,P=new L;if(!m)M=0,f=0,_=0,y=0;let W=c.extractPoints(u),{shape:T,holes:E}=W;if(!$s.isClockWise(T)){T=T.reverse();for(let j=0,_e=E.length;j<_e;j++){let N=E[j];if($s.isClockWise(N))E[j]=N.reverse()}}let V=$s.triangulateShape(T,E),Z=T;for(let j=0,_e=E.length;j<_e;j++){let N=E[j];T=T.concat(N)}function J(j,_e,N){if(!_e)console.error("THREE.ExtrudeGeometry: vec does not exist");return j.clone().addScaledVector(_e,N)}let te=T.length,Q=V.length;function ce(j,_e,N){let Fe,fe,Be,he=j.x-_e.x,je=j.y-_e.y,ve=N.x-j.x,Ne=N.y-j.y,I=he*he+je*je,b=he*Ne-je*ve;if(Math.abs(b)>Number.EPSILON){let k=Math.sqrt(I),re=Math.sqrt(ve*ve+Ne*Ne),ae=_e.x-je/k,ee=_e.y+he/k,Ze=N.x-Ne/re,Te=N.y+ve/re,Ie=((Ze-ae)*Ne-(Te-ee)*ve)/(he*Ne-je*ve);Fe=ae+he*Ie-j.x,fe=ee+je*Ie-j.y;let nt=Fe*Fe+fe*fe;if(nt<=2)return new le(Fe,fe);else Be=Math.sqrt(nt/2)}else{let k=!1;if(he>Number.EPSILON){if(ve>Number.EPSILON)k=!0}else if(he<-Number.EPSILON){if(ve<-Number.EPSILON)k=!0}else if(Math.sign(je)===Math.sign(Ne))k=!0;if(k)Fe=-je,fe=he,Be=Math.sqrt(I);else Fe=he,fe=je,Be=Math.sqrt(I/2)}return new le(Fe/Be,fe/Be)}let q=[];for(let j=0,_e=Z.length,N=_e-1,Fe=j+1;j<_e;j++,N++,Fe++){if(N===_e)N=0;if(Fe===_e)Fe=0;q[j]=ce(Z[j],Z[N],Z[Fe])}let be=[],Se,Je=q.concat();for(let j=0,_e=E.length;j<_e;j++){let N=E[j];Se=[];for(let Fe=0,fe=N.length,Be=fe-1,he=Fe+1;Fe<fe;Fe++,Be++,he++){if(Be===fe)Be=0;if(he===fe)he=0;Se[Fe]=ce(N[Fe],N[Be],N[he])}be.push(Se),Je=Je.concat(Se)}for(let j=0;j<M;j++){let _e=j/M,N=f*Math.cos(_e*Math.PI/2),Fe=_*Math.sin(_e*Math.PI/2)+y;for(let fe=0,Be=Z.length;fe<Be;fe++){let he=J(Z[fe],q[fe],Fe);ue(he.x,he.y,-N)}for(let fe=0,Be=E.length;fe<Be;fe++){let he=E[fe];Se=be[fe];for(let je=0,ve=he.length;je<ve;je++){let Ne=J(he[je],Se[je],Fe);ue(Ne.x,Ne.y,-N)}}}let ct=_+y;for(let j=0;j<te;j++){let _e=m?J(T[j],Je[j],ct):T[j];if(!v)ue(_e.x,_e.y,0);else C.copy(w.normals[0]).multiplyScalar(_e.x),O.copy(w.binormals[0]).multiplyScalar(_e.y),P.copy(A[0]).add(C).add(O),ue(P.x,P.y,P.z)}for(let j=1;j<=d;j++)for(let _e=0;_e<te;_e++){let N=m?J(T[_e],Je[_e],ct):T[_e];if(!v)ue(N.x,N.y,p/d*j);else C.copy(w.normals[j]).multiplyScalar(N.x),O.copy(w.binormals[j]).multiplyScalar(N.y),P.copy(A[j]).add(C).add(O),ue(P.x,P.y,P.z)}for(let j=M-1;j>=0;j--){let _e=j/M,N=f*Math.cos(_e*Math.PI/2),Fe=_*Math.sin(_e*Math.PI/2)+y;for(let fe=0,Be=Z.length;fe<Be;fe++){let he=J(Z[fe],q[fe],Fe);ue(he.x,he.y,p+N)}for(let fe=0,Be=E.length;fe<Be;fe++){let he=E[fe];Se=be[fe];for(let je=0,ve=he.length;je<ve;je++){let Ne=J(he[je],Se[je],Fe);if(!v)ue(Ne.x,Ne.y,p+N);else ue(Ne.x,Ne.y+A[d-1].y,A[d-1].x+N)}}}B(),X();function B(){let j=o.length/3;if(m){let _e=0,N=te*_e;for(let Fe=0;Fe<Q;Fe++){let fe=V[Fe];de(fe[2]+N,fe[1]+N,fe[0]+N)}_e=d+M*2,N=te*_e;for(let Fe=0;Fe<Q;Fe++){let fe=V[Fe];de(fe[0]+N,fe[1]+N,fe[2]+N)}}else{for(let _e=0;_e<Q;_e++){let N=V[_e];de(N[2],N[1],N[0])}for(let _e=0;_e<Q;_e++){let N=V[_e];de(N[0]+te*d,N[1]+te*d,N[2]+te*d)}}s.addGroup(j,o.length/3-j,0)}function X(){let j=o.length/3,_e=0;ye(Z,_e),_e+=Z.length;for(let N=0,Fe=E.length;N<Fe;N++){let fe=E[N];ye(fe,_e),_e+=fe.length}s.addGroup(j,o.length/3-j,1)}function ye(j,_e){let N=j.length;while(--N>=0){let Fe=N,fe=N-1;if(fe<0)fe=j.length-1;for(let Be=0,he=d+M*2;Be<he;Be++){let je=te*Be,ve=te*(Be+1),Ne=_e+Fe+je,I=_e+fe+je,b=_e+fe+ve,k=_e+Fe+ve;De(Ne,I,b,k)}}}function ue(j,_e,N){h.push(j),h.push(_e),h.push(N)}function de(j,_e,N){Ye(j),Ye(_e),Ye(N);let Fe=o.length/3,fe=x.generateTopUV(s,o,Fe-3,Fe-2,Fe-1);Ue(fe[0]),Ue(fe[1]),Ue(fe[2])}function De(j,_e,N,Fe){Ye(j),Ye(_e),Ye(Fe),Ye(_e),Ye(N),Ye(Fe);let fe=o.length/3,Be=x.generateSideWallUV(s,o,fe-6,fe-3,fe-2,fe-1);Ue(Be[0]),Ue(Be[1]),Ue(Be[3]),Ue(Be[1]),Ue(Be[2]),Ue(Be[3])}function Ye(j){o.push(h[j*3+0]),o.push(h[j*3+1]),o.push(h[j*3+2])}function Ue(j){a.push(j.x),a.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,s=this.parameters.options;return bg(n,s,t)}static fromJSON(t,n){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=n[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new so[o.type]().fromJSON(o);return new Gi(s,t.options)}}var Mg={generateTopUV:function(t,n,s,o,a){let l=n[s*3],c=n[s*3+1],h=n[o*3],u=n[o*3+1],d=n[a*3],p=n[a*3+1];return[new le(l,c),new le(h,u),new le(d,p)]},generateSideWallUV:function(t,n,s,o,a,l){let c=n[s*3],h=n[s*3+1],u=n[s*3+2],d=n[o*3],p=n[o*3+1],m=n[o*3+2],f=n[a*3],_=n[a*3+1],y=n[a*3+2],M=n[l*3],g=n[l*3+1],x=n[l*3+2];if(Math.abs(h-p)<Math.abs(c-d))return[new le(c,1-u),new le(d,1-m),new le(f,1-y),new le(M,1-x)];else return[new le(h,1-u),new le(p,1-m),new le(_,1-y),new le(g,1-x)]}};function bg(t,n,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},n),n.extrudePath!==void 0)s.options.extrudePath=n.extrudePath.toJSON();return s}class fr extends Dt{constructor(t=1,n=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],p=new L,m=new L,f=[],_=[],y=[],M=[];for(let g=0;g<=s;g++){let x=[],A=g/s,v=0;if(g===0&&l===0)v=0.5/n;else if(g===s&&h===Math.PI)v=-0.5/n;for(let w=0;w<=n;w++){let O=w/n;p.x=-t*Math.cos(o+O*a)*Math.sin(l+A*c),p.y=t*Math.cos(l+A*c),p.z=t*Math.sin(o+O*a)*Math.sin(l+A*c),_.push(p.x,p.y,p.z),m.copy(p).normalize(),y.push(m.x,m.y,m.z),M.push(O+v,1-A),x.push(u++)}d.push(x)}for(let g=0;g<s;g++)for(let x=0;x<n;x++){let A=d[g][x+1],v=d[g][x],w=d[g+1][x],O=d[g+1][x+1];if(g!==0||l>0)f.push(A,v,O);if(g!==s-1||h<Math.PI)f.push(v,w,O)}this.setIndex(f),this.setAttribute("position",new Ct(_,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pr extends Dt{constructor(t=1,n=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new L,p=new L,m=new L;for(let f=0;f<=s;f++)for(let _=0;_<=o;_++){let y=_/o*a,M=f/s*Math.PI*2;p.x=(t+n*Math.cos(M))*Math.cos(y),p.y=(t+n*Math.cos(M))*Math.sin(y),p.z=n*Math.sin(M),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/o),u.push(f/s)}for(let f=1;f<=s;f++)for(let _=1;_<=o;_++){let y=(o+1)*f+_-1,M=(o+1)*(f-1)+_-1,g=(o+1)*(f-1)+_,x=(o+1)*f+_;l.push(y,M,x),l.push(M,g,x)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mo extends Dt{constructor(t=new ka(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(n,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new L,h=new L,u=new le,d=new L,p=[],m=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(m,3)),this.setAttribute("uv",new Ct(f,2));function y(){for(let A=0;A<n;A++)M(A);M(a===!1?n:0),x(),g()}function M(A){d=t.getPointAt(A/n,d);let v=l.normals[A],w=l.binormals[A];for(let O=0;O<=o;O++){let C=O/o*Math.PI*2,P=Math.sin(C),W=-Math.cos(C);h.x=W*v.x+P*w.x,h.y=W*v.y+P*w.y,h.z=W*v.z+P*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,p.push(c.x,c.y,c.z)}}function g(){for(let A=1;A<=n;A++)for(let v=1;v<=o;v++){let w=(o+1)*(A-1)+(v-1),O=(o+1)*A+(v-1),C=(o+1)*A+v,P=(o+1)*(A-1)+v;_.push(w,O,P),_.push(O,C,P)}}function x(){for(let A=0;A<=n;A++)for(let v=0;v<=o;v++)u.x=A/n,u.y=v/o,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mo(new so[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qe extends En{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yn extends Qe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function eo(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function Sg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Eg(t){function n(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(n),o}function Fc(t,n,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*n;for(let u=0;u!==n;++u)a[c++]=t[h+u]}return a}function Th(t,n,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)n.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)n.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)n.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class ki{constructor(t,n,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,o=n[s],a=n[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=n[++s],t<o)break e}l=n.length;break t}if(!(t>=a)){let c=n[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=n[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<n[c])l=c;else s=c+1}if(o=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)n[l]=s[a+l];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ah extends ki{constructor(t,n,s,o){super(t,n,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*n-s;break;case 2402:a=o.length-2,c=n+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-n;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=n}let u=(s-n)*0.5,d=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(s-n)/(o-n),y=_*_,M=y*_,g=-m*M+2*m*y-m*_,x=(1+m)*M+(-1.5-2*m)*y+(-0.5+m)*_+1,A=(-1-f)*M+(1.5+f)*y+0.5*_,v=f*M-f*y;for(let w=0;w!==c;++w)a[w]=g*l[d+w]+x*l[u+w]+A*l[h+w]+v*l[p+w];return a}}class wh extends ki{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-n)/(o-n),p=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*p+l[h+m]*d;return a}}class Rh extends ki{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class kn{constructor(t,n,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(n,this.TimeBufferType),this.values=eo(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]*=t}return this}trim(t,n){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>n)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(Sg(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let p=c*s,m=p-s,f=p+s;for(let _=0;_!==s;++_){let y=n[p+_];if(y!==n[m+_]||y!==n[f+_]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let p=c*s,m=l*s;for(let f=0;f!==s;++f)n[m+f]=n[p+f]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)n[h+u]=n[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=n.slice(0,l*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),o=new this.constructor(this.name,t,n);return o.createInterpolant=this.createInterpolant,o}}kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=2301;class Wi extends kn{constructor(t,n,s){super(t,n,s)}}Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=2300;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;class Va extends kn{}Va.prototype.ValueTypeName="color";class mi extends kn{}mi.prototype.ValueTypeName="number";class Ch extends ki{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-n)/(o-n),u=t*c;for(let d=u+c;u!==d;u+=4)pn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class xi extends kn{InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}}xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;class Vi extends kn{constructor(t,n,s){super(t,n,s)}}Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=2300;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends kn{}gi.prototype.ValueTypeName="vector";class Xa{constructor(t="",n=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=n,this.blendMode=o,this.uuid=Rn(),this.duration<0)this.resetDuration()}static parse(t){let n=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)n.push(Ag(s[l]).scale(o));let a=new this(t.name,t.duration,n,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let n=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)n.push(kn.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,n,s,o){let a=n.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=Eg(h);if(h=Fc(h,1,d),u=Fc(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new mi(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,n){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===n)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,n,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let p=d[1],m=o[p];if(!m)o[p]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],n,s));return l}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,m,f,_,y){if(f.length!==0){let M=[],g=[];if(Th(f,M,g,_),M.length!==0)y.push(new p(m,M,g))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let f={},_;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let y=0;y<m[_].morphTargets.length;y++)f[m[_].morphTargets[y]]=-1;for(let y in f){let M=[],g=[];for(let x=0;x!==m[_].morphTargets.length;++x){let A=m[_];M.push(A.time),g.push(A.morphTarget===y?1:0)}o.push(new mi(".morphTargetInfluence["+y+"]",M,g))}h=f.length*l}else{let f=".bones["+n[p].name+"]";s(gi,f+".position",m,"pos",o),s(xi,f+".quaternion",m,"rot",o),s(gi,f+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,n=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];n=Math.max(n,a.times[a.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Tg(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return Va;case"quaternion":return xi;case"bool":case"boolean":return Wi;case"string":return Vi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function Ag(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=Tg(t.type);if(t.times===void 0){let s=[],o=[];Th(t.keys,s,o,"value"),t.times=s,t.values=o}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var fi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Ph{constructor(t,n,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let f=u[p],_=u[p+1];if(f.global)f.lastIndex=0;if(f.test(d))return _}return null}}}var wg=new Ph;class yi{constructor(t){this.manager=t!==void 0?t:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(o,a){s.load(t,o,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ni={};class Ih extends Error{constructor(t,n){super(t);this.response=n}}class bo extends yi{constructor(t){super(t)}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=fi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(a);this.manager.itemEnd(t)},0),a;if(ni[t]!==void 0){ni[t].push({onLoad:n,onProgress:s,onError:o});return}ni[t]=[],ni[t].push({onLoad:n,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=ni[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=m?parseInt(m):0,_=f!==0,y=0,M=new ReadableStream({start(g){x();function x(){p.read().then(({done:A,value:v})=>{if(A)g.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:f});for(let O=0,C=d.length;O<C;O++){let P=d[O];if(P.onProgress)P.onProgress(w)}g.enqueue(v),x()}},(A)=>{g.error(A)})}}});return new Response(M)}else throw new Ih(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(m);return u.arrayBuffer().then((_)=>f.decode(_))}}}).then((u)=>{fi.add(t,u);let d=ni[t];delete ni[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onLoad)f.onLoad(u)}}).catch((u)=>{let d=ni[t];if(d===void 0)throw this.manager.itemError(t),u;delete ni[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onError)f.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Lh extends yi{constructor(t){super(t)}load(t,n,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l;let c=js("img");function h(){if(d(),fi.add(t,this),n)n(this);a.manager.itemEnd(t)}function u(p){if(d(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class qa extends yi{constructor(t){super(t)}load(t,n,s,o){let a=new Kt,l=new Lh(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,n!==void 0)n(a)},s,o),a}}class mr extends Ot{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Ya extends mr{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var pa=new st,Nc=new L,Oc=new L;class So{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;Nc.setFromMatrixPosition(t.matrixWorld),n.position.copy(Nc),Oc.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Oc),n.updateMatrixWorld(),pa.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fh extends So{constructor(){super(new jt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,s=vs*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||n.far;if(s!==n.fov||o!==n.aspect||a!==n.far)n.fov=s,n.aspect=o,n.far=a,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ka extends mr{constructor(t,n,s=0,o=Math.PI/3,a=0,l=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Dc=new st,Ws=new L,ma=new L;class Nh extends So{constructor(){super(new jt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,n=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Ws.setFromMatrixPosition(t.matrixWorld),s.position.copy(Ws),ma.copy(s.position),ma.add(this._cubeDirections[n]),s.up.copy(this._cubeUps[n]),s.lookAt(ma),s.updateMatrixWorld(),o.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Dc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc)}}class Xi extends mr{constructor(t,n,s=0,o=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Oh extends So{constructor(){super(new rr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class gr extends mr{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qi{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let s=0,o=t.length;s<o;s++)n+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(n))}catch(s){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class Ja extends yi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(n)n(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(fi.add(t,u),n)n(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);fi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});fi.add(t,h),a.manager.itemStart(t)}}var Za="\\[\\]\\.:\\/",Rg=new RegExp("["+Za+"]","g"),$a="[^"+Za+"]",Cg="[^"+Za.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",$a),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),Ng=new RegExp("^"+Pg+Ig+Lg+Fg+"$"),Og=["material","materials","bones","map"];class Dh{constructor(t,n,s){let o=s||It.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,o)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class It{constructor(t,n,s){this.path=n,this.parsedPath=s||It.parseTrackName(n),this.node=It.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new It(t,n,s);else return new It.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let n=Ng.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(Og.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===n||c.uuid===n)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[n++]=s[o]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=n;if(!t)t=It.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=Dh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function ja(t,n){if(n===qc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===ir||n===lo){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(n===ir)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class sl extends yi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Vh(n)}),this.register(function(n){return new Xh(n)}),this.register(function(n){return new eu(n)}),this.register(function(n){return new tu(n)}),this.register(function(n){return new nu(n)}),this.register(function(n){return new Yh(n)}),this.register(function(n){return new Kh(n)}),this.register(function(n){return new Jh(n)}),this.register(function(n){return new Zh(n)}),this.register(function(n){return new Wh(n)}),this.register(function(n){return new $h(n)}),this.register(function(n){return new qh(n)}),this.register(function(n){return new Qh(n)}),this.register(function(n){return new jh(n)}),this.register(function(n){return new Gh(n)}),this.register(function(n){return new iu(n)}),this.register(function(n){return new su(n)})}load(t,n,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=qi.extractUrlBase(t);l=qi.resolveURL(u,this.path)}else l=qi.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new bo(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){n(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===ru){try{l[yt.KHR_BINARY_GLTF]=new ou(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[yt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new uu(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let p=this.pluginCallbacks[d](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let p=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(p){case yt.KHR_MATERIALS_UNLIT:l[p]=new kh;break;case yt.KHR_DRACO_MESH_COMPRESSION:l[p]=new au(a,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:l[p]=new lu;break;case yt.KHR_MESH_QUANTIZATION:l[p]=new cu;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,n){let s=this;return new Promise(function(o,a){s.parse(t,n,o,a)})}}function Ug(){let t={};return{get:function(n){return t[n]},add:function(n,s){t[n]=s},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Gh{constructor(t){this.parser=t,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let n=this.parser,s="light:"+t,o=n.cache.get(s);if(o)return o;let a=n.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new ke(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],qn);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new gr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Xi(d),u.distance=p;break;case"spot":u=new Ka(d),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,si(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),n.cache.add(s,o),o}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(n.cache,c,h)})}}class kh{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(t,n,s){let o=[];t.color=new ke(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],qn),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Xn))}return Promise.all(o)}}class Wh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)n.emissiveIntensity=a;return Promise.resolve()}}class Vh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)n.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(n,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(n,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(n,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new le(c,c)}}return Promise.all(a)}}class Xh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class qh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)n.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(n,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)n.iridescenceIOR=l.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(n,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Yh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];n.sheenColor=new ke(0,0,0),n.sheenRoughness=0,n.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],qn)}if(l.sheenRoughnessFactor!==void 0)n.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(n,"sheenColorMap",l.sheenColorTexture,Xn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(n,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Kh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)n.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(n,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class Jh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(n,"thicknessMap",l.thicknessTexture));n.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return n.attenuationColor=new ke().setRGB(c[0],c[1],c[2],qn),Promise.all(a)}}class Zh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class $h{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(n,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(n.specularColor=new ke().setRGB(c[0],c[1],c[2],qn),l.specularColorTexture!==void 0)a.push(s.assignTexture(n,"specularColorMap",l.specularColorTexture,Xn));return Promise.all(a)}}class jh{constructor(t){this.parser=t,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(n,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Qh{constructor(t){this.parser=t,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return yn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)n.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)n.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(n,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class eu{constructor(t){this.parser=t,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=n.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,a.source,l)}}class tu{constructor(t){this.parser=t,this.name=yt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class nu{constructor(t){this.parser=t,this.name=yt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class iu{constructor(t){this.name=yt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,s=n.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:p}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,p,m,o.mode,o.filter).then(function(f){return f.buffer});else return l.ready.then(function(){let f=new ArrayBuffer(d*p);return l.decodeGltfBuffer(new Uint8Array(f),d,p,m,o.mode,o.filter),f})})}else return null}}class su{constructor(t){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,s=n.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=n.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==In.TRIANGLES&&u.mode!==In.TRIANGLE_STRIP&&u.mode!==In.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),p=d.isGroup?d.children:[d],m=u[0].count,f=[];for(let _ of p){let y=new st,M=new L,g=new pn,x=new L(1,1,1),A=new Yn(_.geometry,_.material,m);for(let v=0;v<m;v++){if(h.TRANSLATION)M.fromBufferAttribute(h.TRANSLATION,v);if(h.ROTATION)g.fromBufferAttribute(h.ROTATION,v);if(h.SCALE)x.fromBufferAttribute(h.SCALE,v);A.setMatrixAt(v,y.compose(M,g,x))}for(let v in h)if(v==="_COLOR_0"){let w=h[v];A.instanceColor=new bs(w.array,w.itemSize,w.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE")_.geometry.setAttribute(v,h[v]);Ot.prototype.copy.call(A,_),this.parser.assignFinalMaterial(A),f.push(A)}if(d.isGroup)return d.clear(),d.add(...f),d;return f[0]})}}var ru="glTF",_r=12,Uh={JSON:1313821514,BIN:5130562};class ou{constructor(t){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,_r),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==ru)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-_r,a=new DataView(t,_r),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===Uh.JSON){let u=new Uint8Array(t,_r+l,c);this.content=s.decode(u)}else if(h===Uh.BIN){let u=_r+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class au{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let p=nl[d]||d.toLowerCase();c[p]=l[d]}for(let d in t.attributes){let p=nl[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],f=Ts[m.componentType];u[p]=f.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",a).then(function(d){return new Promise(function(p,m){o.decodeDracoFile(d,function(f){for(let _ in f.attributes){let y=f.attributes[_],M=h[_];if(M!==void 0)y.normalized=M}p(f)},c,u,qn,m)})})}}class lu{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class cu{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}}class rl extends ki{constructor(t,n,s,o){super(t,n,s,o)}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)n[l]=s[a+l];return n}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-n,p=(s-n)/d,m=p*p,f=m*p,_=t*u,y=_-u,M=-2*f+3*m,g=f-m,x=1-M,A=g-m+p;for(let v=0;v!==c;v++){let w=l[y+v+c],O=l[y+v+h]*d,C=l[_+v+c],P=l[_+v]*d;a[v]=x*w+A*O+M*C+g*P}return a}}var Bg=new pn;class hu extends rl{interpolate_(t,n,s,o){let a=super.interpolate_(t,n,s,o);return Bg.fromArray(a).normalize().toArray(a),a}}var In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bh={9728:va,9729:ao,9984:kc,9985:Vc,9986:Wc,9987:Ma},Hh={33071:zc,33648:Gc,10497:Ss},Qa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hg={CUBICSPLINE:void 0,LINEAR:ba,STEP:Xc},el={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zg(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bc});return t.DefaultMaterial}function Yi(t,n,s){for(let o in s.extensions)if(t[o]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=s.extensions[o]}function si(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function Gg(t,n,s){let o=!1,a=!1,l=!1;for(let d=0,p=n.length;d<p;d++){let m=n[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,p=n.length;d<p;d++){let m=n[d];if(o){let f=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(f)}if(a){let f=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(f)}if(l){let f=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(f)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let p=d[0],m=d[1],f=d[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=f;return t.morphTargetsRelative=!0,t})}function kg(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let s=0,o=n.weights.length;s<o;s++)t.morphTargetInfluences[s]=n.weights[s];if(n.extras&&Array.isArray(n.extras.targetNames)){let s=n.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wg(t){let n,s=t.extensions&&t.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(s)n="draco:"+s.bufferView+":"+s.indices+":"+tl(s.attributes);else n=t.indices+":"+tl(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)n+=":"+tl(t.targets[o]);return n}function tl(t){let n="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)n+=s[o]+":"+t[s[o]]+";";return n}function il(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vg(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Xg=new st;class uu{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Ug,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new qa(this.options.manager);else this.textureLoader=new Ja(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Yi(a,c,o),si(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=n.length;o<a;o++){let l=n[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,s){if(t.refs[n]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[n]++,o}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)return o}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let s=[];for(let o=0;o<n.length;o++){let a=t(n[o]);if(a)s.push(a)}return s}getDependency(t,n){let s=t+":"+n,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(n);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":o=this.loadAccessor(n);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":o=this.loadBuffer(n);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":o=this.loadSkin(n);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":o=this.loadCamera(n);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,n)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let n=this.cache.get(t);if(!n){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],s=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(qi.resolveURL(n.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(s){let o=n.byteLength||0,a=n.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let n=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=Qa[o.type],c=Ts[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Ht(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=Qa[o.type],u=Ts[o.componentType],d=u.BYTES_PER_ELEMENT,p=d*h,m=o.byteOffset||0,f=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0,y,M;if(f&&f!==p){let g=Math.floor(m/f),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+g+":"+o.count,A=n.cache.get(x);if(!A)y=new u(c,g*f,o.count*f/d),A=new ar(y,f/d),n.cache.add(x,A);M=new Ni(A,h,m%f/d,_)}else{if(c===null)y=new u(o.count*h);else y=new u(c,m,o.count*h);M=new Ht(y,h,_)}if(o.sparse!==void 0){let g=Qa.SCALAR,x=Ts[o.sparse.indices.componentType],A=o.sparse.indices.byteOffset||0,v=o.sparse.values.byteOffset||0,w=new x(l[1],A,o.sparse.count*g),O=new u(l[2],v,o.sparse.count*h);if(c!==null)M=new Ht(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let C=0,P=w.length;C<P;C++){let W=w[C];if(M.setX(W,O[C*h]),h>=2)M.setY(W,O[C*h+1]);if(h>=3)M.setZ(W,O[C*h+2]);if(h>=4)M.setW(W,O[C*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=_}return M})}loadTexture(t){let n=this.json,s=this.options,a=n.textures[t].source,l=n.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,n,s){let o=this,a=this.json,l=a.textures[t],c=a.images[n],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=Bh[m.magFilter]||ao,d.minFilter=Bh[m.minFilter]||Ma,d.wrapS=Hh[m.wrapS]||Ss,d.wrapT=Hh[m.wrapT]||Ss,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==va&&d.minFilter!==ao,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(p){return new Promise(function(m,f){let _=m;if(n.isImageBitmapLoader===!0)_=function(y){let M=new Kt(y);M.needsUpdate=!0,m(M)};n.load(qi.resolveURL(p,a.path),_,void 0,f)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return si(p,l),p.userData.mimeType=l.mimeType||Vg(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=d,d}assignTexture(t,n,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[yt.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[n]=l,l})}assignFinalMaterial(t){let{geometry:n,material:s}=t,o=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,l=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Bi,En.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new mo,En.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return Qe}loadMaterial(t){let n=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[yt.KHR_MATERIALS_UNLIT]){let p=o[yt.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),u.push(p.extendParams(c,a,n))}else{let p=a.pbrMetallicRoughness||{};if(c.color=new ke(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],qn),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,Xn));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Di;let d=a.alphaMode||el.OPAQUE;if(d===el.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===el.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==ln){if(u.push(n.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new le(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;c.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==ln){if(u.push(n.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==ln){let p=a.emissiveFactor;c.emissive=new ke().setRGB(p[0],p[1],p[2],qn)}if(a.emissiveTexture!==void 0&&l!==ln)u.push(n.assignTexture(c,"emissiveMap",a.emissiveTexture,Xn));return Promise.all(u).then(function(){let p=new l(c);if(a.name)p.name=a.name;if(si(p,a),n.associations.set(p,{materials:t}),a.extensions)Yi(o,p,a);return p})}createUniqueName(t){let n=It.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return zh(h,c,n)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Wg(u),p=o[d];if(p)l.push(p.promise);else{let m;if(u.extensions&&u.extensions[yt.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=zh(new Dt,u,n);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let n=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?zg(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(n.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],p=[];for(let f=0,_=d.length;f<_;f++){let y=d[f],M=l[f],g,x=u[f];if(M.mode===In.TRIANGLES||M.mode===In.TRIANGLE_STRIP||M.mode===In.TRIANGLE_FAN||M.mode===void 0){if(g=a.isSkinnedMesh===!0?new Na(y,x):new me(y,x),g.isSkinnedMesh===!0)g.normalizeSkinWeights();if(M.mode===In.TRIANGLE_STRIP)g.geometry=ja(g.geometry,lo);else if(M.mode===In.TRIANGLE_FAN)g.geometry=ja(g.geometry,ir)}else if(M.mode===In.LINES)g=new Da(y,x);else if(M.mode===In.LINE_STRIP)g=new hr(y,x);else if(M.mode===In.LINE_LOOP)g=new Ua(y,x);else if(M.mode===In.POINTS)g=new Hi(y,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(g.geometry.morphAttributes).length>0)kg(g,a);if(g.name=n.createUniqueName(a.name||"mesh_"+t),si(g,a),M.extensions)Yi(o,g,M);n.assignFinalMaterial(g),p.push(g)}for(let f=0,_=p.length;f<_;f++)n.associations.set(p[f],{meshes:t,primitives:f});if(p.length===1){if(a.extensions)Yi(o,p[0],a);return p[0]}let m=new Xt;if(a.extensions)Yi(o,m,a);n.associations.set(m,{meshes:t});for(let f=0,_=p.length;f<_;f++)m.add(p[f]);return m})}loadCamera(t){let n,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")n=new jt(Yc.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")n=new rr(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)n.name=this.createUniqueName(s.name);return si(n,s),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],s=[];for(let o=0,a=n.joints.length;o<a;o++)s.push(this._loadNodeShallow(n.joints[o]));if(n.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",n.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];if(p){c.push(p);let m=new st;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new po(c,h)})}loadAnimation(t){let n=this.json,s=this,o=n.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let p=0,m=o.channels.length;p<m;p++){let f=o.channels[p],_=o.samplers[f.sampler],y=f.target,M=y.node,g=o.parameters!==void 0?o.parameters[_.input]:_.input,x=o.parameters!==void 0?o.parameters[_.output]:_.output;if(y.node===void 0)continue;l.push(this.getDependency("node",M)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",x)),u.push(_),d.push(y)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(p){let m=p[0],f=p[1],_=p[2],y=p[3],M=p[4],g=[];for(let x=0,A=m.length;x<A;x++){let v=m[x],w=f[x],O=_[x],C=y[x],P=M[x];if(v===void 0)continue;if(v.updateMatrix)v.updateMatrix();let W=s._createAnimationTracks(v,w,O,C,P);if(W)for(let T=0;T<W.length;T++)g.push(W[T])}return new Xa(a,void 0,g)})}createNodeMesh(t){let n=this.json,s=this,o=n.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let n=this.json,s=this,o=n.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],p=u[1],m=u[2];if(m!==null)d.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(m,Xg)});for(let f=0,_=p.length;f<_;f++)d.add(p[f]);return d})}_loadNodeShallow(t){let n=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=n.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new fo;else if(u.length>1)d=new Xt;else if(u.length===1)d=u[0];else d=new Ot;if(d!==u[0])for(let p=0,m=u.length;p<m;p++)d.add(u[p]);if(a.name)d.userData.name=a.name,d.name=l;if(si(d,a),a.extensions)Yi(s,d,a);if(a.matrix!==void 0){let p=new st;p.fromArray(a.matrix),d.applyMatrix4(p)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let n=this.extensions,s=this.json.scenes[t],o=this,a=new Xt;if(s.name)a.name=o.createUniqueName(s.name);if(si(a,s),s.extensions)Yi(n,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,p=h.length;d<p;d++)a.add(h[d]);let u=(d)=>{let p=new Map;for(let[m,f]of o.associations)if(m instanceof En||m instanceof Kt)p.set(m,f);return d.traverse((m)=>{let f=o.associations.get(m);if(f!=null)p.set(m,f)}),p};return o.associations=u(a),a})}_createAnimationTracks(t,n,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(vi[a.path]===vi.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(vi[a.path]){case vi.weights:u=mi;break;case vi.rotation:u=xi;break;case vi.position:case vi.scale:u=gi;break;default:switch(s.itemSize){case 1:u=mi;break;case 2:case 3:default:u=gi;break}break}let d=o.interpolation!==void 0?Hg[o.interpolation]:ba,p=this._getArrayFromAccessor(s);for(let m=0,f=h.length;m<f;m++){let _=new u(h[m]+"."+vi[a.path],n.array,p,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(_);l.push(_)}return l}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let s=il(n.constructor),o=new Float32Array(n.length);for(let a=0,l=n.length;a<l;a++)o[a]=n[a]*s;n=o}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof xi?hu:rl)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qg(t,n,s){let o=n.attributes,a=new xn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new L(u[0],u[1],u[2]),new L(d[0],d[1],d[2])),h.normalized){let p=il(Ts[h.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=n.targets;if(l!==void 0){let h=new L,u=new L;for(let d=0,p=l.length;d<p;d++){let m=l[d];if(m.POSITION!==void 0){let f=s.json.accessors[m.POSITION],{min:_,max:y}=f;if(_!==void 0&&y!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(y[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(y[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(y[2]))),f.normalized){let M=il(Ts[f.componentType]);u.multiplyScalar(M)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new Pn;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function zh(t,n,s){let o=n.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=nl[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(n.indices!==void 0&&!t.index){let c=s.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});a.push(c)}if(bt.workingColorSpace!==qn&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`);return si(t,n),qg(t,n,s),Promise.all(a).then(function(){return n.targets!==void 0?Gg(t,n.targets,s):t})}class ol extends or{constructor(){super();let t=new _t;t.deleteAttribute("uv");let n=new Qe({side:oo}),s=new Qe,o=new Xi(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new me(t,n);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new me(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new me(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new me(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new me(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new me(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new me(t,s);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new me(t,As(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let f=new me(t,As(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(0.1,2.425,2.751),this.add(f);let _=new me(t,As(17));_.position.set(14.904,12.198,-1.832),_.scale.set(0.15,4.265,6.331),this.add(_);let y=new me(t,As(43));y.position.set(-0.462,8.89,14.52),y.scale.set(4.38,5.441,0.088),this.add(y);let M=new me(t,As(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,0.1),this.add(M);let g=new me(t,As(100));g.position.set(0,20,0),g.scale.set(1,0.1,1),this.add(g)}dispose(){let t=new Set;this.traverse((n)=>{if(n.isMesh)t.add(n.geometry),t.add(n.material)});for(let n of t)n.dispose()}}function As(t){let n=new ln;return n.color.setScalar(t),n}var du="./cone-nkg3wyn5.glb";var fu="./tyre-ew7dp6ps.glb";var pu="./tree-pine-wa3pra95.glb";var mu="./tree-oak-xbv3vqn3.glb";var gu="./tree-default-1vzz41mn.glb";var _u="./bush-afs7wg3t.glb";var xu="./rock-cpebq1wq.glb";var yu="./barrier-red-sagyc5bd.glb";var vu="./barrier-white-z7a6s81z.glb";var Mu="./fence-d380zts6.glb";var bu="./light-post-124gww23.glb";var s_=(t)=>new URL(t,import.meta.url).href,Su={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"},r_=new Set;function xr(t,n,s,o){let l=[],c=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,f=Math.max(0.01,(p.y1-p.y0)/2);for(let _=0;_<14;_++){let y=_/14*Math.PI*2,M=Math.cos(y),g=Math.sin(y),x=Math.sign(M)*Math.pow(Math.abs(M),0.72)*p.w,A=m+Math.sign(g)*Math.pow(Math.abs(g),0.8)*f;l.push(p.x,A,x)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let f=(m+1)%14,_=p*14+m,y=p*14+f,M=(p+1)*14+m,g=(p+1)*14+f;c.push(_,M,y,y,M,g)}let h=(p,m)=>{let f=l.length/3;l.push(p.x,(p.y0+p.y1)/2,0);let _=t.indexOf(p)*14;for(let y=0;y<14;y++){let M=(y+1)%14;if(m)c.push(f,_+M,_+y);else c.push(f,_+y,_+M)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Dt;u.setAttribute("position",new Ct(l,3)),u.setIndex(c),u.computeVertexNormals();let d=new me(u,n);return d.castShadow=!o,s.add(d),d}function Eo(t,n,s,o=!1){let a=new Xt,l=new Xt;a.add(l);let c=(B,X=0.34)=>new yn({color:new ke(B),roughness:X,metalness:0.18,clearcoat:o?0:1,clearcoatRoughness:0.12,envMapIntensity:1.15,transparent:o,opacity:o?0.35:1,depthWrite:!o}),h=(B,X=0.6)=>new Qe({color:new ke(B),roughness:X,metalness:0.12,transparent:o,opacity:o?0.35:1,depthWrite:!o}),u=c(t),d=c(n,0.4),p=c(s,0.42),m=h("#141419",0.55),f=c("#1b1b22",0.38),_=h("#2c2c34",0.45),y=(B,X,ye,ue,de,De,Ye,Ue=l)=>{let j=new me(new _t(B,X,ye),Ye);return j.position.set(ue,de,De),j.castShadow=!o,Ue.add(j),j},M=(B,X,ye,ue)=>{let de=new L(...B),De=new L(...X),Ye=De.clone().sub(de),Ue=Ye.length(),j=new me(new Tn(ye,ye,Ue,8),ue);return j.position.copy(de).add(De).multiplyScalar(0.5),j.quaternion.setFromUnitVectors(new L(0,1,0),Ye.normalize()),j.castShadow=!o,l.add(j),j};{let B=new zi;B.moveTo(2.15,-0.52),B.lineTo(2.15,0.52),B.lineTo(0.9,0.78),B.lineTo(-1.9,0.82),B.lineTo(-2.78,0.62),B.lineTo(-2.78,-0.62),B.lineTo(-1.9,-0.82),B.lineTo(0.9,-0.78),B.closePath();let X=new me(new Gi(B,{depth:0.045,bevelEnabled:!1}),m);X.rotation.x=Math.PI/2,X.position.y=0.115,X.castShadow=!o,l.add(X)}for(let B=-2;B<=2;B++){let X=y(0.62,0.3,0.025,-2.62,0.26,B*0.24,m);X.rotation.z=0.32}let g=y(0.66,0.04,1.24,-2.6,0.42,0,m);g.rotation.z=0.32,xr([{x:2.72,w:0.085,y0:0.2,y1:0.34},{x:2.3,w:0.11,y0:0.24,y1:0.44},{x:1.8,w:0.14,y0:0.3,y1:0.56},{x:1.25,w:0.19,y0:0.36,y1:0.68},{x:0.78,w:0.27,y0:0.38,y1:0.76}],u,l,o);let x=y(1.95,0.025,0.13,1.78,0.545,0,d);x.rotation.z=0.145,xr([{x:0.95,w:0.3,y0:0.3,y1:0.78},{x:0.45,w:0.36,y0:0.26,y1:0.82},{x:-0.15,w:0.38,y0:0.26,y1:0.84},{x:-0.75,w:0.34,y0:0.3,y1:0.86}],u,l,o);let A=y(1.05,0.1,0.52,0.18,0.8,0,m);A.rotation.z=0.03,y(0.34,0.24,0.44,-0.38,0.82,0,f);let v=new me(new fr(0.185,22,16),d);v.position.set(0.02,0.94,0),v.scale.set(1.12,0.95,0.92),v.castShadow=!o,l.add(v);let w=y(0.16,0.09,0.27,0.17,0.97,0,h("#0a0d14",0.18));w.rotation.z=-0.18,y(0.3,0.035,0.1,0,1.12,0,u);{let B=[new L(-0.52,0.86,-0.3),new L(-0.28,1.02,-0.42),new L(0.22,1.06,-0.44),new L(0.62,1,-0.3),new L(0.78,0.92,0),new L(0.62,1,0.3),new L(0.22,1.06,0.44),new L(-0.28,1.02,0.42),new L(-0.52,0.86,0.3)],X=new me(new Mo(new _o(B),42,0.038,10),f);X.castShadow=!o,l.add(X),M([0.78,0.92,0],[0.98,0.66,0],0.034,f)}let O=new me(new pr(0.145,0.024,8,22),m);O.position.set(0.52,0.82,0),O.rotation.y=Math.PI/2,O.scale.set(1,0.82,1),l.add(O),y(0.05,0.05,0.24,0.52,0.82,0,d),M([0.52,0.82,0],[0.72,0.72,0],0.028,_);for(let B of[-1,1]){let X=xr([{x:0.72,w:0.2,y0:0.3,y1:0.66},{x:0.25,w:0.27,y0:0.24,y1:0.72},{x:-0.45,w:0.26,y0:0.24,y1:0.74},{x:-1.25,w:0.19,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],u,l,o);X.position.z=B*0.5;let ye=y(0.1,0.3,0.34,0.74,0.5,B*0.5,m);ye.rotation.z=-0.08;for(let Ye=0;Ye<3;Ye++){let Ue=y(0.34,0.018,0.3,-0.55-Ye*0.22,0.735,B*0.52,m);Ue.rotation.z=0.16}let ue=y(1.7,0.07,0.02,-0.35,0.56,B*0.775,d);ue.rotation.z=-0.03;let de=y(1.5,0.025,0.16,-0.7,0.17,B*0.86,m);de.rotation.x=B*0.18;let De=y(0.55,0.3,0.025,0.95,0.42,B*0.72,m);De.rotation.y=B*0.35,M([0.68,0.8,B*0.36],[0.74,0.88,B*0.58],0.016,m),y(0.05,0.07,0.13,0.74,0.9,B*0.6,u)}xr([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:-2.5,w:0.1,y0:0.44,y1:0.7}],u,l,o);{let B=new zi;B.moveTo(-0.72,0.92),B.lineTo(-1.5,1.02),B.lineTo(-2.42,0.98),B.lineTo(-2.42,0.68),B.lineTo(-1.4,0.8),B.lineTo(-0.72,0.8),B.closePath();let X=new me(new Gi(B,{depth:0.035,bevelEnabled:!1}),d);X.position.z=-0.0175,X.castShadow=!o,l.add(X)}let C=xr([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],f,l,o),P=y(0.06,0.2,0.26,-0.3,1,0,m);P.rotation.z=0.1;for(let B of[-1,1])y(0.16,0.07,0.07,-0.48,1.08,B*0.24,d);let W=new me(new Tn(0.055,0.065,0.22,12),_);W.rotation.z=Math.PI/2,W.position.set(-2.56,0.62,0),l.add(W);let T=y(0.52,0.035,2,2.62,0.1,0,f);T.rotation.z=-0.05;let E=y(0.4,0.03,1.92,2.5,0.17,0,p);E.rotation.z=0.22;let D=y(0.3,0.028,1.7,2.42,0.25,0,d);D.rotation.z=0.38;for(let B of[-1,1]){let X=new zi;X.moveTo(2.28,0.06),X.lineTo(2.9,0.06),X.lineTo(2.9,0.3),X.lineTo(2.55,0.38),X.lineTo(2.28,0.3),X.closePath();let ye=new me(new Gi(X,{depth:0.03,bevelEnabled:!1}),p);ye.position.z=B*0.985-0.015,ye.castShadow=!o,l.add(ye),y(0.26,0.025,0.34,2.52,0.34,B*0.82,f).rotation.set(B*0.12,B*-0.2,0.3),M([2.62,0.14,B*0.1],[2.72,0.26,B*0.05],0.022,m)}let V=y(0.3,0.035,1,-2.62,0.58,0,f);V.rotation.z=0.3;let Z=y(0.42,0.04,1.08,-2.66,0.94,0,u);Z.rotation.z=0.34;let J=y(0.36,0.035,1.08,-2.82,1.06,0,d);J.rotation.z=0.42,M([-2.45,0.66,0],[-2.66,0.94,0],0.045,m),y(0.2,0.12,0.14,-2.72,1,0,m);for(let B of[-1,1]){let X=new zi;X.moveTo(-2.38,0.52),X.lineTo(-2.98,0.6),X.lineTo(-2.98,1.14),X.lineTo(-2.6,1.12),X.lineTo(-2.38,0.86),X.closePath();let ye=new me(new Gi(X,{depth:0.03,bevelEnabled:!1}),u);ye.position.z=B*0.545-0.015,ye.castShadow=!o,l.add(ye);let ue=y(0.4,0.02,0.02,-2.78,0.78,B*0.565,m);ue.rotation.z=0.25}let te=new Qe({color:"#550000",emissive:new ke("#ff0000"),emissiveIntensity:0});y(0.06,0.24,0.13,-2.9,0.52,0,te);let Q=h("#1d1d22",0.62),ce=new Qe({color:new ke("#8f96a3"),roughness:0.32,metalness:0.8,transparent:o,opacity:o?0.35:1,depthWrite:!o}),q=[],be=[],Se=[],Je=[],ct=[[1.75,-1,!0],[1.75,1,!0],[-1.85,-1,!1],[-1.85,1,!1]];for(let[B,X,ye]of ct){let ue=ye?0.36:0.37,de=ye?0.46:0.55,De=new Xt;De.position.set(B,ue,X*(1-de/2));let Ye=new Xt;De.add(Ye);let Ue=[],j=de/2;Ue.push(new le(ue*0.52,-j)),Ue.push(new le(ue*0.86,-j)),Ue.push(new le(ue*0.985,-j*0.82)),Ue.push(new le(ue,-j*0.45)),Ue.push(new le(ue,j*0.45)),Ue.push(new le(ue*0.985,j*0.82)),Ue.push(new le(ue*0.86,j)),Ue.push(new le(ue*0.52,j));let _e=new me(new dr(Ue,40),Q);_e.rotation.x=Math.PI/2,_e.castShadow=!o,Ye.add(_e);let N=new me(new Tn(ue*0.54,ue*0.54,de*0.92,28),ce);N.rotation.x=Math.PI/2,Ye.add(N);for(let b=0;b<5;b++){let k=new me(new _t(0.07,ue*1.02,0.035),f);k.position.z=X*(j+0.004),k.rotation.z=b/5*Math.PI*2,Ye.add(k)}let Fe=new me(new Tn(0.062,0.062,0.06,6),d);Fe.rotation.x=Math.PI/2,Fe.position.z=X*(j+0.02),Ye.add(Fe);let fe=new Qe({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.35:1}),Be=new me(new pr(ue*0.8,0.018,8,40),fe);Be.position.z=X*(j+0.002),Ye.add(Be),Je.push(fe);let he=new Qe({color:"#1a0500",emissive:new ke("#ff4400"),emissiveIntensity:0}),je=new me(new Tn(0.13,0.13,0.05,16),he);if(je.rotation.x=Math.PI/2,je.position.z=X*(j-0.05),De.add(je),Se.push(he),ye)y(0.34,0.34,0.14,B+0.05,ue+0.02,X*0.62,m);if(l.add(De),be.push(Ye),ye)q.push(De);let ve=ue,Ne=X*0.72,I=X*0.3;M([B+0.34,ve+0.14,I],[B+0.04,ve+0.16,Ne],0.026,m),M([B-0.34,ve+0.14,I],[B-0.04,ve+0.16,Ne],0.026,m),M([B+0.36,ve-0.16,I],[B+0.04,ve-0.14,Ne],0.026,m),M([B-0.36,ve-0.16,I],[B-0.04,ve-0.14,Ne],0.026,m),M([B+(ye?0.18:-0.2),ve+0.42,X*0.24],[B,ve+0.17,Ne],0.022,_),M([B-0.3,ve+0.02,I],[B-0.06,ve,Ne],0.02,_)}if(!o){let B=document.createElement("canvas");B.width=128,B.height=64;let X=B.getContext("2d"),ye=X.createRadialGradient(64,32,4,64,32,62);ye.addColorStop(0,"rgba(0,0,0,0.5)"),ye.addColorStop(0.72,"rgba(0,0,0,0.28)"),ye.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=ye,X.save(),X.translate(64,32),X.scale(1,0.5),X.translate(-64,-32),X.fillRect(0,-32,128,128),X.restore();let ue=new me(new _i(6.1,2.45),new ln({map:new ur(B),transparent:!0,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(-0.05,0.012,0),ue.renderOrder=1,l.add(ue)}return{group:a,proc:l,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:s,ghost:o},frontWheels:q,extraFront:q,extraSpin:be,allWheels:[],steering:O,drsFlap:J,brakeGlow:Se,rainLight:te,compoundRings:Je}}function Kn(t,n=1){let s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d");t(o,256);let a=new ur(s);return a.wrapS=a.wrapT=Ss,a.repeat.set(n,n),a.anisotropy=8,a.colorSpace=Xn,a}function ws(t,n,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],p=0;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,O=_[0]+v*o,C=_[1]+w*o,P=s+(l?l[f]??0:0);h.set([O+v*n,P,C+w*n],f*6),h.set([O-v*n,P,C-w*n],f*6+3),u.set([p*a,1],f*4),u.set([p*a,0],f*4+2),p+=Math.hypot(y[0]-_[0],y[1]-_[1]);let W=(f+1)%c;d.push(f*2,W*2,f*2+1,f*2+1,W*2,W*2+1)}let m=new Dt;return m.setAttribute("position",new Ht(h,3)),m.setAttribute("uv",new Ht(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function Eu(t,n="#16161d",s="#f2f0ea"){let o=document.createElement("canvas");o.width=256,o.height=128;let a=o.getContext("2d");a.fillStyle=n,a.fillRect(0,0,256,128),a.strokeStyle=s,a.lineWidth=6,a.strokeRect(4,4,248,120),a.fillStyle=s,a.font="bold 64px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,68);let l=new ur(o);l.colorSpace=Xn;let c=new cr(new lr({map:l,transparent:!0}));return c.scale.set(3.4,1.7,1),c}function o_(t,n,s){let o=t.length,a=new Float32Array(o*4*3),l=[];for(let h=0;h<o;h++){let u=t[h],d=t[(h+1)%o],p=t[(h-1+o)%o],m=d[0]-p[0],f=d[1]-p[1],_=Math.hypot(m,f)||1;m/=_,f/=_;let y=-f,M=m,g=n[h]??0,x=s+Math.min(26,g*1.1);a.set([u[0]+y*s,g-0.04,u[1]+M*s],h*12),a.set([u[0]+y*x,-0.12,u[1]+M*x],h*12+3),a.set([u[0]-y*s,g-0.04,u[1]-M*s],h*12+6),a.set([u[0]-y*x,-0.12,u[1]-M*x],h*12+9);let A=(h+1)%o;l.push(h*4,A*4,h*4+1,h*4+1,A*4,A*4+1),l.push(h*4+2,h*4+3,A*4+2,h*4+3,A*4+3,A*4+2)}let c=new Dt;return c.setAttribute("position",new Ht(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function a_(t,n,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,p=(f)=>{let _=(f%l+l)%l,y=t[_],M=t[(_+1)%l],g=t[(_-1+l)%l],x=M[0]-g[0],A=M[1]-g[1],v=Math.hypot(x,A)||1;return x/=v,A/=v,[y[0]-A*s,n[_]??0,y[1]+x*s]};for(let f=0;f<l;f++){let[_,y,M]=p(f);c.push(_,y-0.05,M,_,y+o,M),h.push(d*0.14,0,d*0.14,1);let g=t[f],x=t[(f+1)%l];d+=Math.hypot(x[0]-g[0],x[1]-g[1]);let A=(f+1)%l,v=f<l*0.055||f>l*0.945;if(a&&v)continue;u.push(f*2,A*2,f*2+1,f*2+1,A*2,A*2+1)}let m=new Dt;return m.setAttribute("position",new Ct(c,3)),m.setAttribute("uv",new Ct(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var l_=["#2fbf71","#ffd12e","#e10600"];function Tu(t,n,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],p=new ke;for(let f=0;f<c;f++){let _=t[f],y=t[(f+1)%c],M=t[(f-1+c)%c],g=y[0]-M[0],x=y[1]-M[1],A=Math.hypot(g,x)||1;g/=A,x/=A;let v=-x,w=g,O=n[f]??0,C=_[0]+v*O,P=_[1]+w*O,W=(o[f]??0)+0.1,T=s[f]??0,E=l&&T===0?0:a;h.set([C+v*E,W,P+w*E],f*6),h.set([C-v*E,W,P-w*E],f*6+3),p.set(l_[T]??"#2fbf71"),u.set([p.r,p.g,p.b],f*6),u.set([p.r,p.g,p.b],f*6+3);let D=(f+1)%c;d.push(f*2,D*2,f*2+1,f*2+1,D*2,D*2+1)}let m=new Dt;return m.setAttribute("position",new Ht(h,3)),m.setAttribute("color",new Ht(u,3)),m.setIndex(d),m}var Au=new pn,wu=new pn,Ru=new pn,c_=new L(0,1,0),h_=new L(0,0,1),u_=new L(1,0,0);function To(t,n,s,o){Au.setFromAxisAngle(c_,-n),wu.setFromAxisAngle(h_,s),Ru.setFromAxisAngle(u_,o),t.quaternion.copy(Au).multiply(wu).multiply(Ru)}var d_={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.4,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function Y_(t){let{geom:n,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,i(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",p=d==="low"?1:d==="medium"?1.35:d==="high"?2:1.75,m=new Fa({antialias:d!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=d!=="low",m.shadowMap.type=Uc,m.toneMapping=Hc,m.outputColorSpace=Xn,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let f=new or,_=new Qs(m);f.environment=_.fromScene(new ol,0.04).texture,f.environmentIntensity=0.5;let y=new jt(54,1.6,0.18,4200),M=new Ya(14674175,2764582,1.15);f.add(M);let g=new gr(16773853,2.2);g.castShadow=d!=="low",g.shadow.mapSize.set(d==="medium"?1024:2048,d==="medium"?1024:2048),g.shadow.radius=3,g.shadow.bias=-0.0004,g.shadow.normalBias=0.03,g.shadow.camera.left=-90,g.shadow.camera.right=90,g.shadow.camera.top=90,g.shadow.camera.bottom=-90,g.shadow.camera.far=420,f.add(g),f.add(g.target);let x=new Xi(13624575,0,260,1.4);f.add(x);let A=1234567,v=()=>(A=(A*1103515245+12345)%2147483648,A/2147483648),w=n.pts,O=w.length,C=(R)=>{let F=w[(R%O+O)%O],U=w[((R+4)%O+O)%O];return Math.atan2(U[1]-F[1],U[0]-F[0])},P=(R,F)=>{let U=(R%O+O)%O,ne=w[U],Pe=C(U);return[ne[0]-Math.sin(Pe)*F,ne[1]+Math.cos(Pe)*F]},W=Math.max(1,...n.elevation??[0]),T=Math.max(0.16,Math.min(0.62,16/W)),E=w.map((R,F)=>(n.elevation?.[F]??0)*T),D=(R)=>E[(R%O+O)%O]??0,V=(R)=>{let F=(R%1+1)%1*O,U=Math.floor(F)%O,ne=(U+1)%O,Pe=F-Math.floor(F);return(E[U]??0)*(1-Pe)+(E[ne]??0)*Pe},Z=(R)=>{let F=Math.floor((R%1+1)%1*O)%O;return n.grade?.[F]??0},J=(R,F)=>{let U=D(R);if(U<=0.05||F<=12.5)return U;let ne=12.5+Math.min(26,U*1.1);if(F>=ne)return 0;return U*(1-(F-12.5)/(ne-12.5))},te=(R,F)=>{let U=0,ne=1/0;for(let Pe=0;Pe<O;Pe+=3){let ie=w[Pe],Ke=(ie[0]-R)**2+(ie[1]-F)**2;if(Ke<ne)ne=Ke,U=Pe}return E[U]??0},Q=25,ce=new Map;for(let R of w){let F=`${Math.floor(R[0]/Q)},${Math.floor(R[1]/Q)}`,U=ce.get(F)??[];U.push(R),ce.set(F,U)}let q=(R,F,U)=>{let ne=U,Pe=Math.ceil(U/Q),ie=Math.floor(R/Q),Ke=Math.floor(F/Q);for(let ht=ie-Pe;ht<=ie+Pe;ht++)for(let St=Ke-Pe;St<=Ke+Pe;St++)for(let pt of ce.get(`${ht},${St}`)??[]){let Gt=Math.hypot(pt[0]-R,pt[1]-F);if(Gt<ne)ne=Gt}return ne},be=(R,F,U,ne,Pe,ie)=>{let Ke=C(R),[ht,St]=P(R,F),pt=Math.cos(Ke),Gt=Math.sin(Ke),Et=-Math.sin(Ke),Me=Math.cos(Ke),Oe=F>=0?1:-1;for(let Ee=-U;Ee<=U+0.01;Ee+=4)for(let ut of[ne,(ne+Pe)/2,Pe]){let lt=ht+pt*Ee+Et*Oe*ut,dt=St+Gt*Ee+Me*Oe*ut;if(q(lt,dt,ie)<ie)return!1}return!0},Se=Kn((R,F)=>{R.fillStyle="#3a5c31",R.fillRect(0,0,F,F);for(let U=0;U<4;U++)R.fillStyle=U%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",R.fillRect(U*F/4,0,F/4,F);for(let U=0;U<9000;U++)R.fillStyle=["#446a39","#33552d","#4d753f","#3a6034","#557f45"][U%5],R.fillRect(v()*F,v()*F,2,3);for(let U=0;U<26;U++)R.fillStyle="rgba(122,110,72,0.10)",R.beginPath(),R.ellipse(v()*F,v()*F,12+v()*30,6+v()*14,v()*3,0,7),R.fill()},150),Je=Kn((R,F)=>{R.fillStyle="#35353e",R.fillRect(0,0,F,F);for(let ne=0;ne<14000;ne++){let Pe=40+Math.floor(v()*42);R.fillStyle=`rgb(${Pe},${Pe},${Pe+6})`,R.fillRect(v()*F,v()*F,2,2)}for(let[ne,Pe,ie]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let Ke=R.createLinearGradient(0,F*ne,0,F*(ne+Pe));Ke.addColorStop(0,"rgba(8,8,10,0)"),Ke.addColorStop(0.5,`rgba(8,8,10,${ie})`),Ke.addColorStop(1,"rgba(8,8,10,0)"),R.fillStyle=Ke,R.fillRect(0,F*ne,F,F*Pe)}R.fillStyle="rgba(12,12,15,0.5)",R.fillRect(F*0.02,0,3,F),R.fillRect(F*0.55,0,2,F);for(let ne=0;ne<7;ne++)R.fillStyle=`rgba(${20+v()*22},${20+v()*22},${26+v()*22},0.35)`,R.fillRect(v()*F,v()*F,26+v()*60,14+v()*30);let U=R.createLinearGradient(0,0,0,F);U.addColorStop(0,"rgba(150,138,110,0.20)"),U.addColorStop(0.09,"rgba(150,138,110,0)"),U.addColorStop(0.91,"rgba(150,138,110,0)"),U.addColorStop(1,"rgba(150,138,110,0.20)"),R.fillStyle=U,R.fillRect(0,0,F,F)}),ct=Kn((R,F)=>{R.fillStyle="#2e4a3a",R.fillRect(0,0,F,F);for(let U=0;U<7000;U++){let ne=34+Math.floor(v()*30);R.fillStyle=`rgb(${ne*0.7},${ne+18},${ne*0.8})`,R.fillRect(v()*F,v()*F,2,2)}R.fillStyle="rgba(232,228,218,0.16)";for(let U=0;U<4;U++)R.fillRect(U*F/4,0,3,F)}),B=Kn((R,F)=>{for(let U=0;U<4;U++){R.fillStyle=U%2?"#e9e5db":"#c8102e",R.fillRect(U*F/4,0,F/4,F);let ne=R.createLinearGradient(0,0,0,F);ne.addColorStop(0,"rgba(0,0,0,0.34)"),ne.addColorStop(0.22,"rgba(255,255,255,0.13)"),ne.addColorStop(0.8,"rgba(0,0,0,0.06)"),ne.addColorStop(1,"rgba(0,0,0,0.4)"),R.fillStyle=ne,R.fillRect(U*F/4,0,F/4,F)}for(let U=0;U<260;U++)R.fillStyle="rgba(15,15,18,0.28)",R.fillRect(v()*F,v()*F,4+v()*12,2)}),X=Kn((R,F)=>{R.fillStyle="#8a7a5c",R.fillRect(0,0,F,F);for(let U=0;U<5200;U++)R.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45"][U%4],R.fillRect(v()*F,v()*F,3,3)}),ye=w.map((R)=>R[0]),ue=w.map((R)=>R[1]),de=(Math.min(...ye)+Math.max(...ye))/2,De=(Math.min(...ue)+Math.max(...ue))/2,Ye=Math.max(Math.max(...ye)-Math.min(...ye),Math.max(...ue)-Math.min(...ue)),Ue=new me(new _i(Ye*2.6,Ye*2.6),new Qe({map:Se,roughness:1}));Ue.rotation.x=-Math.PI/2,Ue.position.set(de,-0.08,De),Ue.receiveShadow=!0,f.add(Ue);let j={top:{value:new ke("#5f93c4")},horizon:{value:new ke("#cfe0ee")}},_e=new me(new fr(2600,24,14),new zn({side:oo,depthWrite:!1,fog:!1,uniforms:j,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));_e.position.set(de,0,De),f.add(_e);let N=Kn((R,F)=>{R.clearRect(0,0,F,F);for(let U=0;U<26;U++){let ne=F*(0.2+v()*0.6),Pe=F*(0.38+v()*0.24),ie=18+v()*42,Ke=R.createRadialGradient(ne,Pe,2,ne,Pe,ie);Ke.addColorStop(0,"rgba(255,255,255,0.55)"),Ke.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=Ke,R.beginPath(),R.arc(ne,Pe,ie,0,7),R.fill()}}),Fe=new lr({map:N,transparent:!0,opacity:0.75,depthWrite:!1,fog:!1});for(let R=0;R<34;R++){let F=new cr(Fe),U=v()*Math.PI*2,ne=Ye*(0.7+v()*0.9);F.position.set(de+Math.cos(U)*ne,210+v()*190,De+Math.sin(U)*ne),F.scale.set(340+v()*420,90+v()*110,1),f.add(F)}let fe=new me(o_(w,E,12.5),new Qe({color:"#3d6034",roughness:1,side:Di}));fe.receiveShadow=!0,f.add(fe);let Be=new me(ws(w,13.6,-0.03,0,0.11,E),new Qe({map:X,roughness:1}));Be.receiveShadow=!0,f.add(Be);let he=new me(ws(w,11.1,-0.005,0,0.07,E),new Qe({map:ct,roughness:0.94}));he.receiveShadow=!0,f.add(he);let je=new me(ws(w,8.55,0.012,0,0.22,E),new Qe({map:B,roughness:0.85}));je.receiveShadow=!0,f.add(je);let ve=new Qe({map:Je,roughness:0.96,metalness:0.02}),Ne=new me(ws(w,7.5,0.03,0,0.09,E),ve);Ne.receiveShadow=!0,f.add(Ne);for(let R of[-7.15,7.15]){let F=new me(ws(w,0.18,0.055,R,0.05,E),new Qe({color:"#e8e4da",roughness:0.8}));f.add(F)}let I=Kn((R,F)=>{R.fillStyle="#b9bcc2",R.fillRect(0,0,F,F);for(let U=0;U<3;U++){let ne=26+U*78,Pe=R.createLinearGradient(0,ne,0,ne+62);Pe.addColorStop(0,"#d7dade"),Pe.addColorStop(0.45,"#9fa3ab"),Pe.addColorStop(1,"#6f737c"),R.fillStyle=Pe,R.fillRect(0,ne,F,62),R.fillStyle="rgba(30,30,36,0.55)",R.fillRect(0,ne+60,F,4)}R.fillStyle="#c8102e",R.fillRect(0,0,F,20),R.fillStyle="rgba(20,20,24,0.35)";for(let U=0;U<8;U++)R.fillRect(U*32+12,34,7,200);for(let U=0;U<500;U++)R.fillStyle="rgba(60,58,52,0.18)",R.fillRect(v()*F,v()*F,3,3)}),b=new Qe({map:I,roughness:0.62,metalness:0.08,side:Di});for(let R of[-14.3,14.3]){let F=new me(a_(w,E,R,1.02,R<0),b);F.castShadow=!0,F.receiveShadow=!0,f.add(F)}let k=new ln({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),re=new me(Tu(w,n.lineOffset??[],n.lineZone??[],E,0.2,!1),k);re.renderOrder=2,f.add(re);let ae=new ln({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),ee=new me(Tu(w,n.lineOffset??[],n.lineZone??[],E,0.3,!0),ae);ee.renderOrder=3,f.add(ee);let Ze=new Qe({color:"#3a3a44",roughness:0.6}),Te=new Qe({color:"#e8e4da",roughness:0.8}),Ie=[];for(let R=-70;R<=70;R+=2)Ie.push(P(R,-13.5));let nt=[...Ie,...[...Ie].reverse()],xe=new me(ws(nt,3.4,D(0)+0.02,0,0.06),new Qe({map:Je,roughness:0.95,color:"#b9b9c2"}));xe.receiveShadow=!0,f.add(xe);let Ce=w[0],ot=C(0),Ve=new Xt,He=new Qe({color:"#2b2e36",roughness:0.65}),rt=Kn((R,F)=>{R.fillStyle="#18222e",R.fillRect(0,0,F,F);for(let U=0;U<4;U++)for(let ne=0;ne<10;ne++){let Pe=v()>0.72;R.fillStyle=Pe?"#8a6f3c":["#22303f","#2a3c4e","#1d2a38"][Math.floor(v()*3)],R.fillRect(6+ne*25,8+U*62,19,50),R.fillStyle="rgba(255,255,255,0.13)",R.fillRect(6+ne*25,8+U*62,19,9)}},6),tt=88;while(tt>44&&!be(0,-9.9,tt,0,0,9))tt-=8;let At=84;while(At>40&&!be(0,-31,At,-8,8,19))At-=8;let H=new me(new _t(At*2,10.5,14),He);H.position.set(0,5.25,-31),H.castShadow=!0,Ve.add(H),rt.repeat.set(9,1);let pe=new Qe({map:rt,roughness:0.28,metalness:0.35,emissive:new ke("#ffd98a"),emissiveIntensity:0.15,emissiveMap:rt}),se=new me(new _t(At*2,4.6,0.25),pe);se.position.set(0,7.9,-23.85),Ve.add(se);let oe=new me(new _t(At*2+4,0.35,16),new Qe({color:"#454a55",roughness:0.6,metalness:0.25}));oe.position.set(0,10.75,-31),oe.castShadow=!0,Ve.add(oe);let Le=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Ae=At*2/10;for(let R=0;R<10;R++){let F=-At+(R+0.5)*Ae,U=new me(new _t(Ae-3,4.9,0.3),new Qe({color:"#101216",roughness:0.85}));U.position.set(F,2.45,-23.85),Ve.add(U);let ne=new me(new _t(Ae-3,1.15,0.34),new Qe({color:Le[R],roughness:0.5}));ne.position.set(F,5.45,-23.85),Ve.add(ne);let Pe=new me(new _t(0.14,4.9,0.34),new Qe({color:"#3c4048",roughness:0.7}));Pe.position.set(F,2.45,-23.83),Ve.add(Pe);let ie=new me(new _t(Ae-3,0.04,0.28),Te);ie.position.set(F,0.07,-16.4),Ve.add(ie)}let at=Eu("PIT LANE","#16161d","#f2f0ea");at.scale.set(13,3.25,1),at.position.set(0,12.6,-28),Ve.add(at);let Ut=new me(new _t(tt*2,1.05,0.45),new Qe({color:"#cfccc2",roughness:0.85}));Ut.position.set(0,0.52,-9.9),Ut.castShadow=!0,Ve.add(Ut);let qt=new me(new _t(tt*2,0.16,0.55),new Qe({color:"#c8102e",roughness:0.6}));qt.position.set(0,1.12,-9.9),Ve.add(qt);for(let R=0;R<=Math.floor(tt/4);R++){let F=new me(new _t(0.22,2.5,0.22),Ze);F.position.set(-tt+R*8,2.2,-9.9),Ve.add(F)}let Tt=new me(new _t(tt*2,1.7,0.05),new Qe({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Di}));Tt.position.set(0,2.5,-9.9),Ve.add(Tt),Ve.position.set(Ce[0],D(0),Ce[1]),Ve.rotation.y=-ot,f.add(Ve);let Vt=new Xt,mn=new Qe({color:"#3a3a44",roughness:0.6}),Mi=new Qe({color:"#22242c",roughness:0.45,metalness:0.55});for(let R of[-15.4,15.4]){for(let U of[-0.55,0.55]){let ne=new me(new _t(0.32,8.6,0.32),Mi);ne.position.set(U,4.3,R),ne.castShadow=!0,Vt.add(ne)}for(let U=0;U<5;U++){let ne=new me(new _t(1.35,0.14,0.14),Mi);ne.position.set(0,1+U*1.7,R),ne.rotation.z=U%2?0.7:-0.7,Vt.add(ne)}let F=new me(new _t(1.8,0.7,1.4),new Qe({color:"#8f8c82",roughness:0.9}));F.position.set(0,0.35,R),Vt.add(F)}for(let[R,F]of[[8.35,0],[7.35,0]]){let U=new me(new _t(0.3,0.3,31.6),Mi);U.position.set(0,R,F),U.castShadow=!0,Vt.add(U)}for(let R=0;R<=12;R++){let F=new me(new _t(0.13,1.25,0.13),Mi);F.position.set(0,7.85,-14.4+R*2.4),F.rotation.x=R%2?0.62:-0.62,Vt.add(F)}let Wn=Kn((R,F)=>{R.fillStyle="#101014",R.fillRect(0,0,F,F),R.fillStyle="#e10600",R.fillRect(0,F*0.72,F,F*0.28),R.fillStyle="#f2f0ea",R.font="bold 92px sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText("F1 ANALYSIS",F/2,F*0.38)});Wn.repeat.set(1,1);let Ki=new me(new _t(0.18,1.5,16),new Qe({map:Wn,roughness:0.55}));Ki.position.set(0.32,7.85,0),Vt.add(Ki);let Rs=new me(new _t(0.34,0.85,3.4),new Qe({color:"#0c0c10",roughness:0.6}));Rs.position.set(-0.45,6.55,0),Vt.add(Rs);for(let R=0;R<5;R++){let F=new me(new Tn(0.21,0.21,0.1,18),new Qe({color:"#2a0505",emissive:new ke("#ff1a1a"),emissiveIntensity:0.12}));F.rotation.z=Math.PI/2,F.position.set(-0.66,6.55,-1.28+R*0.64),Vt.add(F)}for(let R=0;R<10;R++)for(let F=0;F<2;F++){let U=new me(new _t(0.75,0.06,1.5),new Qe({color:(R+F)%2?"#101014":"#f2f0ea",roughness:0.8}));U.position.set(-0.38+F*0.76,0.06,-6.75+R*1.5),Vt.add(U)}Vt.position.set(Ce[0],D(0),Ce[1]),Vt.rotation.y=-ot,f.add(Vt);let yr=new Qe({color:"#f2f0ea",roughness:0.8});for(let R=0;R<20;R++){let F=Math.floor(R/2),U=R%2===0?-3.2:3.2,ne=18+F*16,Pe=Math.round((1-ne/n.total)*O)%O,[ie,Ke]=P(Pe,U),ht=new Xt;for(let[St,pt,Gt,Et]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let Me=new me(new _t(St,0.045,pt),yr);Me.position.set(Gt,0,Et),ht.add(Me)}ht.position.set(ie,D(Pe)+0.065,Ke),ht.rotation.y=-C(Pe),f.add(ht)}let bi=Kn((R,F)=>{R.fillStyle="#2a2a33",R.fillRect(0,0,F,F);for(let U=0;U<1800;U++)R.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][U%5],R.fillRect(v()*F,v()*F,3,4)},3);bi.repeat.set(7,1);let Cs=[],Jn=(R,F,U)=>{for(let ne of[U,U*0.8,U*0.62])for(let Pe of[30,35,40,46])for(let ie of[0,0.01,-0.01,0.025,-0.025]){let Ke=Math.floor(R+ie*O),ht=F*Pe;if(!be(Ke,ht,ne/2,-6.5,7,19))continue;let St=new Xt,pt=new Qe({color:"#565a63",roughness:0.9}),Gt=new Qe({map:bi,roughness:0.95});for(let lt=0;lt<5;lt++){let dt=new me(new _t(ne,1.5,2.7),[pt,pt,Gt,pt,pt,pt]);dt.position.set(0,0.95+lt*1.35,-4.5+lt*2.5),dt.castShadow=!0,St.add(dt)}let Et=new me(new _t(ne,1.4,0.3),new Qe({color:"#c8102e",roughness:0.6}));Et.position.set(0,0.7,-6.1),St.add(Et);for(let lt of[-ne/2,ne/2]){let dt=new me(new _t(0.35,7.6,13),pt);dt.position.set(lt,3.8,0.4),St.add(dt)}let Me=new me(new _t(ne+3,0.28,13.5),new Qe({color:"#cfd3d8",roughness:0.5,metalness:0.35}));Me.position.set(0,9.4,0.4),Me.castShadow=!0,St.add(Me);let Oe=new me(new _t(ne+3,0.55,0.25),new Qe({color:"#16161d",roughness:0.6}));Oe.position.set(0,9.15,-6.3),St.add(Oe);for(let lt of[-ne/2+2,0,ne/2-2]){let dt=new me(new _t(0.38,9.4,0.38),mn);dt.position.set(lt,4.7,6.2),St.add(dt)}let[Ee,ut]=P(Ke,ht);St.position.set(Ee,J(Ke,30),ut),St.rotation.y=-C(Ke)+(ht>0?0:Math.PI),Ps.add(St),Cs.push([Ee,ut,ne/2+9]);return}},Ps=new Xt;f.add(Ps),Jn(0,1,56),Jn(Math.floor(O*0.3),1,42),Jn(Math.floor(O*0.55),-1,42),Jn(Math.floor(O*0.8),1,42);let Ji=d==="low"?120:320,Is=new Yn(new Tn(0.22,0.32,2.6,6),new Qe({color:"#4a3626",roughness:1}),Ji),Si=new Yn(new yo(2.3,7.5,8),new Qe({color:"#3c6b38",roughness:1}),Ji),Nt=new Ot,S=0;for(let R=0;R<Ji;R++){let F=0,U=0,ne=0,Pe=!1;for(let Ke=0;Ke<14&&!Pe;Ke++){ne=Math.floor(v()*O);let ht=(v()>0.5?1:-1)*(30+v()*100);[F,U]=P(ne,ht),Pe=q(F,U,21)>=20.5}if(!Pe)continue;let ie=0.7+v()*1;Nt.position.set(F,J(ne,40)+1.3*ie,U),Nt.scale.set(ie,ie,ie),Nt.rotation.y=v()*Math.PI,Nt.updateMatrix(),Is.setMatrixAt(S,Nt.matrix),Nt.position.y=J(ne,40)+6*ie,Nt.updateMatrix(),Si.setMatrixAt(S,Nt.matrix),Si.setColorAt(S,new ke(["#3c6b38","#2f5c33","#4a7a3c","#5d8438"][S%4])),S++}Is.count=S,Si.count=S,Si.castShadow=d==="high";let G=new Xt;G.add(Is),G.add(Si),f.add(G);let Y=new Qe({color:"#2a2a33",emissive:new ke("#dfeaff"),emissiveIntensity:0}),K=28,z=[];for(let R=0;R<K;R++){let F=Math.floor(R/K*O),U=R%2?1:-1;for(let ne of[U,-U]){let Pe=!1;for(let ie of[19.5,23,27]){let[Ke,ht]=P(F,ne*ie);if(q(Ke,ht,18)<17.5)continue;z.push({idx:F,x:Ke,y:ht,side:ne}),Pe=!0;break}if(Pe)break}}let ge=new Yn(new Tn(0.16,0.22,15,6),mn,Math.max(1,z.length)),Re=new Yn(new _t(2.6,1.1,0.35),Y,Math.max(1,z.length));z.forEach((R,F)=>{Nt.position.set(R.x,J(R.idx,20)+7.5,R.y),Nt.scale.set(1,1,1),Nt.rotation.set(0,-C(R.idx),0),Nt.updateMatrix(),ge.setMatrixAt(F,Nt.matrix),Nt.position.y=J(R.idx,20)+14.6,Nt.updateMatrix(),Re.setMatrixAt(F,Nt.matrix)}),ge.count=z.length,Re.count=z.length,f.add(ge),f.add(Re);let ze=(R,F,U,ne="#16161d",Pe="#f2f0ea")=>{let ie=Math.floor(R*O)%O,Ke=0,ht=0,St=!1;for(let Me of[F,-F])if([Ke,ht]=P(ie,Me),q(Ke,ht,16)>=15){St=!0;break}if(!St)return;let pt=D(ie),Gt=new me(new _t(0.18,3.4,0.18),mn);Gt.position.set(Ke,pt+1.7,ht),f.add(Gt);let Et=Eu(U,ne,Pe);Et.position.set(Ke,pt+4.6,ht),f.add(Et)};ze(0.3333333333333333,15.8,"S2"),ze(0.6666666666666666,15.8,"S3"),ze(0.995,15.8,"S1");let Xe=[...n.corners??[]].sort((R,F)=>R.apexKmh-F.apexKmh).slice(0,6).map((R)=>({i:R.index,sign:R.sign}));for(let R of Xe)for(let[F,U]of[[150,"150"],[100,"100"],[50,"50"]]){let ne=Math.round(F/n.total*O);ze(((R.i-ne)%O+O)%O/O,-R.sign*15.8,U,"#f2f0ea","#16161d")}if(n.drsZone){let R=-9999;n.drsZone.forEach((F,U)=>{let ne=n.drsZone?.[(U-1+O)%O];if(F&&!ne&&U-R>O*0.1)R=U,ze(U/O,15.8,"DRS","#0d3d24","#2fbf71")})}let et=d==="low"?350:1100,it=new Float32Array(et*3);for(let R=0;R<et;R++)it[R*3]=(v()-0.5)*100,it[R*3+1]=v()*36,it[R*3+2]=(v()-0.5)*100;let We=new Dt;We.setAttribute("position",new Ht(it,3));let xt=new Hi(We,new Bi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));xt.visible=!1,f.add(xt);let wt=260,vt=new Float32Array(wt*3),Jt=new Float32Array(wt*3),Mt=new Float32Array(wt);vt.fill(-999);let qe=new Dt;qe.setAttribute("position",new Ht(vt,3));let vn=new Bi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Rt=new Hi(qe,vn);f.add(Rt);let cn=0,Zn=(R,F,U,ne,Pe,ie)=>{let Ke=cn;cn=(cn+1)%wt,vt.set([R,F,U],Ke*3),Jt.set([ne,Pe,ie],Ke*3),Mt[Ke]=0.9},sn=240,Ln=new Yn(new _i(2.4,0.42),new ln({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),sn);Ln.rotation.x=0;let Lt=0,gn=0;for(let R=0;R<sn;R++)Nt.position.set(0,-10,0),Nt.scale.set(1,1,1),Nt.rotation.set(-Math.PI/2,0,0),Nt.updateMatrix(),Ln.setMatrixAt(R,Nt.matrix);f.add(Ln);let zt=Eo(h.current.design.body,h.current.design.stripe,h.current.design.wing);f.add(zt.group);let Bt=null,rn=new Xt,Fn=[];for(let R=0;R<8;R++){let F=new me(new xo(0.26,0.85,3,8),new Qe({color:R%2?"#23232c":"#c8102e",roughness:0.8}));F.position.set(-3+R*0.9,0.85,R%2?2.2:-2.2),F.castShadow=!0,rn.add(F),Fn.push(F);let U=new me(new Tn(0.36,0.36,0.5,14),new Qe({color:"#0b0b0d",roughness:0.95}));U.position.set(-3+R*0.9,0.25,R%2?3.1:-3.1),rn.add(U)}rn.visible=!1,f.add(rn);let Zi=new jt(50,3.8,0.3,900),Nn=Eo("#f2f0ea","#9b978c","#55555f",!0);Nn.group.visible=!1,f.add(Nn.group);let Ao=new Map,wo=!1,al=[],Cu={leafsDark:{color:"#2f6636",map:null},leafsGreen:{color:"#478a3e",map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},ll=(R)=>{let F=R.clone(),U=Cu[F.name];if(U?.color)F.color.set(U.color);if(U&&U.map===null)F.map=null;if(U?.emissive)F.emissive.set(U.emissive),F.emissiveIntensity=0,al.push(F);if(F.name==="net")F.alphaTest=0.3,F.side=Di,F.depthWrite=!0;return F.roughness=Math.max(F.roughness,0.85),F.metalness=0,F},On=(R,F,U=!1)=>{if(F.length===0)return;R.updateMatrixWorld(!0);let ne=new xn().setFromObject(R),Pe=ne.getCenter(new L),ie=ne.getSize(new L);R.traverse((Ke)=>{let ht=Ke;if(!ht.isMesh)return;let St=ht.geometry.clone();St.applyMatrix4(ht.matrixWorld),St.translate(-Pe.x,-ne.min.y,-Pe.z);let pt=new Yn(St,ll(ht.material),F.length),Gt=new st,Et=new pn,Me=new Cn;if(F.forEach((Oe,Ee)=>{if(Me.set(0,Oe.rotY,Oe.flat?Math.PI/2:0),Et.setFromEuler(Me),Gt.compose(new L(Oe.x,Oe.y,Oe.z),Et,new L(Oe.scale[0]/ie.x,Oe.scale[1]/ie.y,Oe.scale[2]/ie.z)),pt.setMatrixAt(Ee,Gt),Oe.tint)pt.setColorAt(Ee,new ke(Oe.tint))}),pt.castShadow=U,pt.receiveShadow=!0,pt.instanceMatrix.needsUpdate=!0,pt.instanceColor)pt.instanceColor.needsUpdate=!0;f.add(pt)})},f_=(R,F,U,ne,Pe,ie,Ke)=>{let ht=new xn().setFromObject(R),St=ht.getCenter(new L),pt=ht.getSize(new L),Gt=R.clone(!0);Gt.traverse((Me)=>{let Oe=Me;if(!Oe.isMesh)return;Oe.castShadow=!0,Oe.receiveShadow=!0,Oe.material=ll(Oe.material)});let Et=new Xt;return Gt.position.set(-St.x,-ht.min.y,-St.z),Et.add(Gt),Et.scale.set(Ke[0]/pt.x,Ke[1]/pt.y,Ke[2]/pt.z),Et.position.set(U,ne,Pe),Et.rotation.y=ie,F.add(Et),Et},Ro=(R,F)=>{if(!Cs.every(([Ke,ht,St])=>Math.hypot(Ke-R,ht-F)>St))return!1;let U=R-Ce[0],ne=F-Ce[1],Pe=U*Math.cos(ot)+ne*Math.sin(ot),ie=-U*Math.sin(ot)+ne*Math.cos(ot);if(Math.abs(Pe)<92&&ie<-17&&ie>-42)return!1;return Math.hypot(U,ne)>55},Co=d==="low",Pu=new sl,Iu=async(R)=>(await Pu.loadAsync(s_(R))).scene;(async()=>{let R=[[pu,(Ee)=>On(Ee,F.pine,d==="high")],[mu,(Ee)=>On(Ee,F.oak,d==="high")],[gu,(Ee)=>On(Ee,F.def,d==="high")],[_u,(Ee)=>On(Ee,Pe)],[xu,(Ee)=>On(Ee,ie)],[Mu,(Ee)=>On(Ee,Ke)],[yu,(Ee)=>On(Ee,pt.red)],[vu,(Ee)=>On(Ee,pt.white)],[du,(Ee)=>On(Ee,Gt)],[fu,(Ee)=>On(Ee,Et)],[bu,(Ee)=>{On(Ee,Me),ge.visible=!1}]],F={pine:[],oak:[],def:[]},U=Co?110:240,ne=0;for(let Ee=0;Ee<2600&&ne<U;Ee++){let ut=Math.floor(v()*O),lt=v()>0.5?1:-1,[dt,$e]=P(ut,lt*(32+v()*72)),gt=2+Math.floor(v()*4);for(let Zt=0;Zt<gt&&ne<U;Zt++){let kt=dt+(v()-0.5)*20,tn=$e+(v()-0.5)*20;if(q(kt,tn,21)<20||!Ro(kt,tn))continue;let Ti=v(),_n=Ti<0.5?"pine":Ti<0.8?"oak":"def",$i=_n==="pine"?8+v()*5:_n==="oak"?6.5+v()*4:7+v()*4.5,hn=_n==="pine"?$i*0.36:$i*0.52;F[_n].push({x:kt,y:J(ut,34),z:tn,rotY:v()*Math.PI*2,scale:[hn,$i,hn],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(v()*4)]}),ne++}}let Pe=[];for(let Ee=0;Ee<700&&Pe.length<(Co?40:90);Ee++){let ut=Math.floor(v()*O),[lt,dt]=P(ut,(v()>0.5?1:-1)*(18+v()*26));if(q(lt,dt,18)<16.5||!Ro(lt,dt))continue;let $e=1.1+v()*1.1;Pe.push({x:lt,y:J(ut,22),z:dt,rotY:v()*Math.PI*2,scale:[$e*1.7,$e,$e*1.7]})}let ie=[];for(let Ee=0;Ee<400&&ie.length<34;Ee++){let ut=Math.floor(v()*O),[lt,dt]=P(ut,(v()>0.5?1:-1)*(20+v()*44));if(q(lt,dt,18)<17||!Ro(lt,dt))continue;let $e=0.8+v()*1.1;ie.push({x:lt,y:J(ut,26),z:dt,rotY:v()*Math.PI*2,scale:[$e*2.6,$e,$e*3.2]})}let Ke=[],ht=Co?14:9,St=Math.max(2,Math.round(ht/n.total*O));for(let Ee=0;Ee<O;Ee+=St)for(let ut of[-15.5,15.5]){if(ut<0&&(Ee<O*0.045||Ee>O*0.955))continue;let[lt,dt]=P(Ee,ut),$e=C(Ee),gt=(ht+0.4)/2;if(q(lt,dt,16)<14.6)continue;if(q(lt+Math.cos($e)*gt,dt+Math.sin($e)*gt,16)<14.2)continue;if(q(lt-Math.cos($e)*gt,dt-Math.sin($e)*gt,16)<14.2)continue;Ke.push({x:lt,y:J(Ee,15.5),z:dt,rotY:-C(Ee),scale:[ht+0.4,2.6,0.25]})}let pt={red:[],white:[]},Gt=[],Et=[];for(let Ee of Xe){let ut=-Ee.sign,lt=Math.max(1,Math.round(4.2/n.total*O)),dt=0;for(let $e=-9;$e<=9;$e++){let gt=Ee.i+$e*lt,[Zt,kt]=P(gt,ut*12.9);if(q(Zt,kt,14)>=11.8)pt[dt++%2?"white":"red"].push({x:Zt,y:J(gt,12.9),z:kt,rotY:-C(gt),scale:[4.3,0.55,0.45]})}for(let $e=-1;$e<=1;$e++){let gt=Ee.i+$e*Math.max(1,Math.round(7/n.total*O)),[Zt,kt]=P(gt,-ut*9.4);if(q(Zt,kt,12)>=8.6)Gt.push({x:Zt,y:J(gt,9.4),z:kt,rotY:v()*Math.PI,scale:[0.5,0.58,0.5]})}for(let $e=0;$e<5;$e++){let gt=Ee.i+($e-2)*Math.max(1,Math.round(3.2/n.total*O)),[Zt,kt]=P(gt,ut*14.1);if(q(Zt,kt,15)<12.6)continue;for(let tn=0;tn<3;tn++)Et.push({x:Zt,y:J(gt,14.1)+0.21+tn*0.42,z:kt,rotY:v()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][($e+tn)%3]})}}let Me=z.map((Ee)=>({x:Ee.x,y:J(Ee.idx,20),z:Ee.y,rotY:-C(Ee.idx)+(Ee.side>0?Math.PI:0),scale:[2.4,15,1.3]})),Oe=await Promise.allSettled(R.map(async([Ee,ut])=>{let lt=await Iu(Ee);if(!wo)ut(lt)}));if(!wo&&Oe.some((Ee)=>Ee.status==="fulfilled")){if(F.pine.length+F.oak.length+F.def.length>0)G.visible=!1;Po=""}})();let Lu=(R,F)=>{let U=d_[R];f.background=new ke(F&&R==="day"?"#5d6b78":U.bg);let ne={day:["#4f86bd","#d7e5f0"],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[Pe,ie]=ne[R];j.top.value.set(F&&R==="day"?"#54626e":Pe),j.horizon.value.set(F&&R==="day"?"#93a1ab":ie),Fe.opacity=R==="night"?0.12:F?0.88:0.55,Fe.color.set(R==="sunset"?"#f0b28a":F?"#8b98a3":"#ffffff"),ve.roughness=F?0.34:0.96,ve.metalness=F?0.32:0.02,ve.color.set(F?"#8d939e":"#ffffff"),f.fog=new uo(f.background,U.fog[0],U.fog[1]),M.intensity=U.hemi*(F?0.8:1),g.intensity=U.sun*(F?0.45:1),g.color.set(U.sunColor),m.toneMappingExposure=U.exposure,f.environmentIntensity=R==="day"?F?0.35:0.55:R==="sunset"?0.4:0.22,Y.emissiveIntensity=R==="night"?2.4:R==="sunset"?1.1:0;for(let Ke of al)Ke.emissiveIntensity=R==="night"?1.6:R==="sunset"?0.8:0.05;pe.emissiveIntensity=R==="day"?0.15:0.9,x.intensity=R==="night"?900:R==="sunset"?350:0},Po="",vr=()=>{let R=u.clientWidth||640,F=u.clientHeight||400;m.setSize(R,F,!1),y.aspect=R/F,y.updateProjectionMatrix()};if(vr(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(f,y),m.domElement.toDataURL("image/png")}catch{return null}};let cl=new ResizeObserver(vr);cl.observe(u);let Ei=new L(de,60,De+80),Ls=new L(de,1,De),Io=0,hl=performance.now(),ul="",Lo=0,Mr=0,Fo=0,dl=(R)=>{Io=requestAnimationFrame(dl);let F=Math.min(0.05,Math.max(0,(R-hl)/1000));hl=R;let U=h.current,ne=U.timeOfDay??"day",Pe=`${ne}-${U.rain}`;if(Pe!==Po)Po=Pe,Lu(ne,U.rain);if((U.quality??"auto")==="auto"&&F>0){if(Lo+=F,Mr+=1,Fo+=F,Fo>2&&Mr>20){let Me=Mr/Lo;if(Me<38&&p>1){if(p=Math.max(1,p-0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),vr(),p<=1.25)m.shadowMap.enabled=!1,g.castShadow=!1}else if(Me>57&&p<2)p=Math.min(2,p+0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),vr();Lo=0,Mr=0,Fo=0}}{let Me=U.racingLineLevel??"full",Oe=U.racingLine!==!1;if(re.visible=Oe&&Me!=="braking",ee.visible=Oe&&Me==="braking",k.vertexColors=Me!=="minimal",k.color.set(Me==="minimal"?"#f2f0ea":"#ffffff"),k.opacity=Me==="minimal"?0.38:0.78,Me!==ul)ul=Me,k.needsUpdate=!0}let ie=s.current;if(ie){let Me=Math.hypot(ie.vx,ie.vy),Oe=ie.arc!==void 0?V(ie.arc):te(ie.x,ie.y),Ee=Math.atan(Math.max(-0.12,Math.min(0.12,ie.grade??Z(ie.arc??0))));zt.group.position.set(ie.x,Oe+0.05,ie.y),To(zt.group,ie.heading,Ee,-(ie.steer??0)*Math.min(0.05,Me*0.0006));for(let Ge of zt.frontWheels)Ge.rotation.y=-(ie.steer??0)*0.42;for(let Ge of zt.extraFront)Ge.rotation.y=-(ie.steer??0)*0.42;for(let Ge of zt.allWheels)Ge.rotation.y+=Me*F/0.36;zt.glbSpin+=Me*F/0.35;for(let Ge of zt.extraSpin)Ge.rotation.z=-zt.glbSpin;for(let Ge of zt.glbWheels){if(Ge.front)Ge.wrap.rotation.y=-(ie.steer??0)*0.42;Ge.node.rotation.x=zt.glbSpin}zt.steering.rotation.x=-(ie.steer??0)*1.9,zt.drsFlap.rotation.z=ie.drsOpen?0.55:0.08;let ut=U.brakingRef?.current??!1;for(let Ge of zt.brakeGlow)Ge.emissiveIntensity+=((ut&&Me>12?2.6:0)-Ge.emissiveIntensity)*Math.min(1,F*9);zt.rainLight.emissiveIntensity=U.rain?Math.sin(R/130)>0?3:0.2:0;let lt=Su[ie.compound??"medium"]??"#ffd12e",dt=ie.tyreTemp??95;for(let Ge of zt.compoundRings)if(Ge.color.set(lt),dt>114)Ge.emissive.set("#ff4400"),Ge.emissiveIntensity=Math.min(1.6,(dt-114)*0.08);else if(dt<82)Ge.emissive.set("#2255aa"),Ge.emissiveIntensity=Math.min(0.9,(82-dt)*0.04);else Ge.emissiveIntensity=0;let $e=Math.cos(ie.heading),gt=Math.sin(ie.heading);if((U.throttleRef?.current??!1)&&Me<14||ie.offTrack){vn.color.set(ie.offTrack?"#a3916b":"#d8d5cc");for(let Ge=0;Ge<2;Ge++)Zn(ie.x-$e*2+(v()-0.5),Oe+0.4,ie.y-gt*2+(v()-0.5),-$e*3+(v()-0.5)*2,1.6+v(),-gt*3+(v()-0.5)*2)}else if(U.rain&&Me>18){vn.color.set("#bcd2e8");for(let Ge=0;Ge<3;Ge++)Zn(ie.x-$e*2.4+(v()-0.5)*1.4,Oe+0.5,ie.y-gt*2.4+(v()-0.5)*1.4,-$e*Me*0.22,2.4+v()*2,-gt*Me*0.22)}if(gn-=F,gn<=0&&Me>16&&(Math.abs(ie.steer??0)>0.62||ut)){gn=0.05;for(let Ge of[-0.85,0.85]){let un=Lt;Lt=(Lt+1)%sn,Nt.position.set(ie.x-$e*1.95-gt*Ge,Oe+0.075,ie.y-gt*1.95+$e*Ge),Nt.scale.set(1,1,1),Nt.rotation.set(-Math.PI/2,0,ie.heading),Nt.updateMatrix(),Ln.setMatrixAt(un,Nt.matrix)}Ln.instanceMatrix.needsUpdate=!0}let kt=ie.steer??0,tn=U.cameraMode==="tv",Ti=(tn?15.5:7.4+Me*0.016)*(U.cameraDistance??1),_n=(tn?6.8:2.3+Me*0.005)*(U.cameraHeight??1),$i=tn?0:-kt*Math.min(1.3,Me*0.018),hn=new L(ie.x+ie.vx*0.06-$e*Ti-gt*$i,Oe+_n,ie.y+ie.vy*0.06-gt*Ti+$e*$i);for(let Ge of[1,0.78,0.58,0.4]){let un=ie.x+(hn.x-ie.x)*Ge,Mn=ie.y+(hn.z-ie.y)*Ge;if(q(un,Mn,20)<=13||Ge===0.4){hn.x=un,hn.z=Mn,hn.y=Oe+_n*(0.55+0.45*Ge);break}}hn.y=Math.max(hn.y,te(hn.x,hn.z)+_n*0.8);let fl=tn?11:8.5+Me*0.11,pl=tn?0:kt*Math.min(4,Me*0.05),ml=ie.x+$e*fl-gt*pl,gl=ie.y+gt*fl+$e*pl,_l=new L(ml,te(ml,gl)+0.85,gl);if(Ei.distanceTo(hn)>18||Ei.distanceTo(new L(ie.x,Oe,ie.y))<4.2)Ei.copy(hn),Ls.copy(_l);Ei.lerp(hn,1-Math.exp(-F*(5.2+Me*0.05))),y.position.copy(Ei),y.up.set(0,1,0);let No=(ie.offTrack?0.04:0.01)*Math.min(1,Me/55);if(No>0.004&&!U.photoMode&&!tn)y.position.y+=Math.sin(R/31)*No,y.position.x+=Math.sin(R/47)*No*0.6;Ls.lerp(_l,1-Math.exp(-F*7.5)),y.lookAt(Ls);let xl=u.clientWidth/Math.max(1,u.clientHeight),yl=tn?44:xl>1.9?52:xl>1.35?56:64,vl=U.fovEffect===!1?yl:yl+Math.min(8,Me*0.09);if(Math.abs(y.fov-vl)>0.05)y.fov+=(vl-y.fov)*(1-Math.exp(-F*2.2)),y.updateProjectionMatrix();if((U.cameraMode==="cockpit"||U.cameraMode==="nose"||U.cameraMode==="pod")&&!U.photoMode){let Ge=U.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,fov:60}:U.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,fov:56}:{fwd:0.2,up:1.42,lat:0.14,lookUp:0.78,fov:62},un=(ie.offTrack?0.03:0.008)*Math.min(1,Me/50);y.position.set(ie.x+$e*Ge.fwd-gt*kt*Ge.lat,Oe+Ge.up+Math.sin(R/29)*un,ie.y+gt*Ge.fwd+$e*kt*Ge.lat),y.up.set(0,1,0);let Mn=ie.x+$e*45-gt*kt*5,ji=ie.y+gt*45+$e*kt*5;y.lookAt(Mn,te(Mn,ji)+Ge.lookUp,ji),Ei.copy(y.position),Ls.set(Mn,te(Mn,ji)+Ge.lookUp,ji);let Ml=U.fovEffect===!1?Ge.fov:Ge.fov+Math.min(5,Me*0.06);if(Math.abs(y.fov-Ml)>0.05)y.fov+=(Ml-y.fov)*(1-Math.exp(-F*2.2)),y.updateProjectionMatrix()}if(U.photoMode&&U.photoRef){let Ge=U.photoRef.current.orbit,un=Math.cos(Ge.el)*Math.cos(Ge.az)*Ge.dist,Mn=Math.cos(Ge.el)*Math.sin(Ge.az)*Ge.dist,ji=Math.sin(Ge.el)*Ge.dist;if(y.position.set(ie.x+un,Oe+0.8+ji,ie.y+Mn),y.lookAt(ie.x,Oe+0.8,ie.y),Ei.copy(y.position),Ls.set(ie.x,Oe+0.8,ie.y),Math.abs(y.fov-55)>0.05)y.fov=55,y.updateProjectionMatrix()}let Fu=U.pitTimerRef?.current??0;if(rn.visible=Fu>0,rn.visible)rn.position.set(ie.x,Oe,ie.y),rn.rotation.y=-ie.heading,Fn.forEach((Ge,un)=>{Ge.position.y=0.85+Math.abs(Math.sin(R/130+un*1.3))*0.16});let ri=U.remoteRef?.current;if(ri&&Date.now()-ri.ts<4000){if(!Bt)Bt=Eo(ri.color,"#f2f0ea","#16161d"),f.add(Bt.group);Bt.group.visible=!0,Bt.group.position.set(ri.x,te(ri.x,ri.y)+0.05,ri.y),To(Bt.group,ri.h,0,0),Bt.glbSpin+=F*16;for(let Ge of Bt.extraSpin)Ge.rotation.z=-Bt.glbSpin;for(let Ge of Bt.glbWheels)Ge.node.rotation.x=Bt.glbSpin}else if(Bt)Bt.group.visible=!1;if(g.position.set(ie.x+(ne==="sunset"?-140:90),Oe+(ne==="sunset"?42:130),ie.y+50),g.target.position.set(ie.x,Oe,ie.y),x.position.set(ie.x,Oe+26,ie.y),xt.visible=U.rain,U.rain){xt.position.set(ie.x,Oe,ie.y);let Ge=We.attributes.position;for(let un=0;un<et;un++){let Mn=Ge.getY(un)-F*48;if(Mn<0)Mn=36;Ge.setY(un,Mn)}Ge.needsUpdate=!0}}let Ke=!1;for(let Me=0;Me<wt;Me++){if((Mt[Me]??0)<=0)continue;if(Mt[Me]=(Mt[Me]??0)-F,Ke=!0,(Mt[Me]??0)<=0){vt.set([-999,-999,-999],Me*3);continue}vt[Me*3]=(vt[Me*3]??0)+(Jt[Me*3]??0)*F,vt[Me*3+1]=(vt[Me*3+1]??0)+(Jt[Me*3+1]??0)*F,vt[Me*3+2]=(vt[Me*3+2]??0)+(Jt[Me*3+2]??0)*F}if(Ke)qe.attributes.position.needsUpdate=!0;let ht=U.showAi?o.current:[],St=new Set;for(let Me of ht){St.add(Me.code);let Oe=Ao.get(Me.code);if(!Oe)Oe=Eo(Me.color,"#f2f0ea","#16161d"),Ao.set(Me.code,Oe),f.add(Oe.group);let Ee=(Me.arc%1+1)%1*O,ut=Math.floor(Ee)%O,lt=(ut+1)%O,dt=Ee-Math.floor(Ee),$e=w[ut],gt=w[lt],Zt=Math.atan2(gt[1]-$e[1],gt[0]-$e[0]),kt=-Math.sin(Zt),tn=Math.cos(Zt);Oe.group.visible=!0,Oe.group.position.set($e[0]+(gt[0]-$e[0])*dt+kt*Me.lane,V(Me.arc)+0.05,$e[1]+(gt[1]-$e[1])*dt+tn*Me.lane),To(Oe.group,Zt,Math.atan(Math.max(-0.12,Math.min(0.12,Z(Me.arc)))),0),Oe.glbSpin+=F*16;for(let _n of Oe.extraSpin)_n.rotation.z=-Oe.glbSpin;for(let _n of Oe.glbWheels)_n.node.rotation.x=Oe.glbSpin;let Ti=Su[Me.compound??"medium"]??"#ffd12e";for(let _n of Oe.compoundRings)_n.color.set(Ti);Oe.rainLight.emissiveIntensity=U.rain?Math.sin(R/130+ut)>0?3:0.2:0}for(let[Me,Oe]of Ao)if(!St.has(Me))Oe.group.visible=!1;let pt=a.current,Gt=l.current;if(U.showGhost&&pt&&Gt!==null&&pt.samples.length>1){let Me=Gt%pt.best,Oe=0,Ee=pt.samples.length-1;while(Oe<Ee){let lt=Math.floor((Oe+Ee)/2);if((pt.samples[lt]?.t??0)<Me)Oe=lt+1;else Ee=lt}let ut=pt.samples[Oe];if(ut){Nn.group.visible=!0,Nn.group.position.set(ut.x,te(ut.x,ut.y)+0.05,ut.y),To(Nn.group,ut.h,0,0),Nn.glbSpin+=F*16;for(let lt of Nn.extraSpin)lt.rotation.z=-Nn.glbSpin;for(let lt of Nn.glbWheels)lt.node.rotation.x=Nn.glbSpin}}else Nn.group.visible=!1;m.render(f,y);let Et=s.current;if(Et&&U.showMirror&&!U.photoMode&&u.clientWidth>420){let Me=Math.cos(Et.heading),Oe=Math.sin(Et.heading),Ee=Et.arc!==void 0?V(Et.arc):te(Et.x,Et.y);Zi.position.set(Et.x+Me*0.4,Ee+1.45,Et.y+Oe*0.4),Zi.lookAt(Et.x-Me*60,Ee+0.9,Et.y-Oe*60);let{clientWidth:ut,clientHeight:lt}=u,dt=Math.min(148,Math.floor(ut*0.165)),$e=Math.floor(dt/3.8),gt=Math.floor((ut-dt)/2),Zt=lt-$e-8,kt=zt.group.visible;zt.group.visible=!1,m.setScissorTest(!0),m.setScissor(gt,Zt,dt,$e),m.setViewport(gt,Zt,dt,$e),m.render(f,Zi),m.setScissorTest(!1),m.setViewport(0,0,ut,lt),zt.group.visible=kt}};return Io=requestAnimationFrame(dl),()=>{if(wo=!0,h.current.photoRef)h.current.photoRef.current.capture=null;r_.clear(),cancelAnimationFrame(Io),cl.disconnect(),m.dispose(),f.traverse((R)=>{if(R instanceof me||R instanceof Hi||R instanceof cr){let F=R;F.geometry?.dispose();let U=F.material;if(Array.isArray(U))U.forEach((ne)=>ne.dispose());else U?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{Y_ as Drive3D};
