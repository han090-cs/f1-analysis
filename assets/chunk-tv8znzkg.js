import{i,r,e}from"./main-qf3cwwcp.js";var _c=1;var xc=0,yc=1,Ni=2;var vc=4;var xs=1000,Mc=1001,bc=1002,ua=1003,Sc=1004;var Ec=1005;var eo=1006,Tc=1007;var da=1008;var Ac=2300,fa=2301;var wc=0,to=1,$s=2;var Qn="srgb",kn="srgb-linear";class Oi{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(n);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=1234567,zs=Math.PI/180,ms=180/Math.PI;function An(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(nn[t&255]+nn[t>>8&255]+nn[t>>16&255]+nn[t>>24&255]+"-"+nn[n&255]+nn[n>>8&255]+"-"+nn[n>>16&15|64]+nn[n>>24&255]+"-"+nn[s&63|128]+nn[s>>8&255]+"-"+nn[s>>16&255]+nn[s>>24&255]+nn[o&255]+nn[o>>8&255]+nn[o>>16&255]+nn[o>>24&255]).toLowerCase()}function Jt(t,n,s){return Math.max(n,Math.min(s,t))}function pa(t,n){return(t%n+n)%n}function gu(t,n,s,o,a){return o+(t-n)*(a-o)/(s-n)}function _u(t,n,s){if(t!==n)return(s-t)/(n-t);else return 0}function Gs(t,n,s){return(1-s)*t+s*n}function xu(t,n,s,o){return Gs(t,n,1-Math.exp(-s*o))}function yu(t,n=1){return n-Math.abs(pa(t,n*2)-n)}function vu(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*(3-2*t)}function Mu(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*t*(t*(t*6-15)+10)}function bu(t,n){return t+Math.floor(Math.random()*(n-t+1))}function Su(t,n){return t+Math.random()*(n-t)}function Eu(t){return t*(0.5-Math.random())}function Tu(t){if(t!==void 0)nl=t;let n=nl+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Au(t){return t*zs}function wu(t){return t*ms}function Ru(t){return(t&t-1)===0&&t!==0}function Cu(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Pu(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Iu(t,n,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((n+o)/2),p=c((n+o)/2),m=l((n-o)/2),f=c((n-o)/2),g=l((o-n)/2),y=c((o-n)/2);switch(a){case"XYX":t.set(h*p,u*m,u*f,h*d);break;case"YZY":t.set(u*f,h*p,u*m,h*d);break;case"ZXZ":t.set(u*m,u*f,h*p,h*d);break;case"XZX":t.set(h*p,u*y,u*g,h*d);break;case"YXY":t.set(u*g,h*p,u*y,h*d);break;case"ZYZ":t.set(u*y,u*g,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Fn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function It(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Rc={DEG2RAD:zs,RAD2DEG:ms,generateUUID:An,clamp:Jt,euclideanModulo:pa,mapLinear:gu,inverseLerp:_u,lerp:Gs,damp:xu,pingpong:yu,smoothstep:vu,smootherstep:Mu,randInt:bu,randFloat:Su,randFloatSpread:Eu,seededRandom:Tu,degToRad:Au,radToDeg:wu,isPowerOfTwo:Ru,ceilPowerOfTwo:Cu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Iu,normalize:It,denormalize:Fn};class le{constructor(t=0,n=0){le.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Jt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),o=Math.sin(n),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(t,n,s,o,a,l,c,h,u){if(lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u)}set(t,n,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=n,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],p=s[7],m=s[2],f=s[5],g=s[8],y=o[0],v=o[3],_=o[6],x=o[1],b=o[4],M=o[7],E=o[2],D=o[5],R=o[8];return a[0]=l*y+c*x+h*E,a[3]=l*v+c*b+h*D,a[6]=l*_+c*M+h*R,a[1]=u*y+d*x+p*E,a[4]=u*v+d*b+p*D,a[7]=u*_+d*M+p*R,a[2]=m*y+f*x+g*E,a[5]=m*v+f*b+g*D,a[8]=m*_+f*M+g*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return n*l*d-n*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=d*l-c*u,m=c*h-d*a,f=u*a-l*h,g=n*p+s*m+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=p*y,t[1]=(o*u-d*s)*y,t[2]=(c*s-o*l)*y,t[3]=m*y,t[4]=(d*n-o*h)*y,t[5]=(o*a-c*n)*y,t[6]=f*y,t[7]=(s*h-u*n)*y,t[8]=(l*n-s*a)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(To.makeScale(t,n)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,n){return this.premultiply(To.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var To=new lt;function Cc(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function qs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Lu(){let t=qs("canvas");return t.style.display="block",t}var il={};function Bs(t){if(t in il)return;il[t]=!0,console.warn(t)}function Fu(t,n,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Nu(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function Ou(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var gt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=jn(t.r),t.g=jn(t.g),t.b=jn(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=ps(t.r),t.g=ps(t.g),t.b=ps(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function jn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ps(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var sl=[0.64,0.33,0.3,0.6,0.15,0.06],rl=[0.2126,0.7152,0.0722],ol=[0.3127,0.329],al=new lt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ll=new lt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);gt.define({["srgb-linear"]:{primaries:sl,whitePoint:ol,transfer:"linear",toXYZ:al,fromXYZ:ll,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:sl,whitePoint:ol,transfer:"srgb",toXYZ:al,fromXYZ:ll,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Ki;class Pc{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ki===void 0)Ki=qs("canvas");Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=Ki}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=qs("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=jn(a[l]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(jn(n[s]/255)*255);else n[s]=jn(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Du=0;class ma{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Ao(o[l].image));else a.push(Ao(o[l]))}else a=Ao(o);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function Ao(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Pc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Uu=0;class Xt extends Oi{constructor(t=Xt.DEFAULT_IMAGE,n=Xt.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=Xt.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=An(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=300;Xt.DEFAULT_ANISOTROPY=1;class St{constructor(t=0,n=0,s=0,o=1){St.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*n+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*n+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*n+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*n+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],f=h[5],g=h[9],y=h[2],v=h[6],_=h[10];if(Math.abs(d-m)<0.01&&Math.abs(p-y)<0.01&&Math.abs(g-v)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(p+y)<0.1&&Math.abs(g+v)<0.1&&Math.abs(u+f+_-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(u+1)/2,M=(f+1)/2,E=(_+1)/2,D=(d+m)/4,R=(p+y)/4,N=(g+v)/4;if(b>M&&b>E)if(b<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(b),o=D/s,a=R/s;else if(M>E)if(M<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(M),s=D/o,a=N/o;else if(E<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(E),s=R/a,o=N/a;return this.set(s,o,a,n),this}let x=Math.sqrt((v-g)*(v-g)+(p-y)*(p-y)+(m-d)*(m-d));if(Math.abs(x)<0.001)x=1;return this.x=(v-g)/x,this.y=(p-y)/x,this.z=(m-d)/x,this.w=Math.acos((u+f+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ic extends Oi{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new St(0,0,t,n),this.scissorTest=!1,this.viewport=new St(0,0,t,n);let o={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new Xt(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new ma(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Ic{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class ga extends Xt{constructor(t=null,n=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lc extends Xt{constructor(t=null,n=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],p=s[o+3],m=a[l+0],f=a[l+1],g=a[l+2],y=a[l+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=f,t[n+2]=g,t[n+3]=y;return}if(p!==y||h!==m||u!==f||d!==g){let v=1-c,_=h*m+u*f+d*g+p*y,x=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){let E=Math.sqrt(b),D=Math.atan2(E,_*x);v=Math.sin(v*D)/E,c=Math.sin(c*D)/E}let M=c*x;if(h=h*v+m*M,u=u*v+f*M,d=d*v+g*M,p=p*v+y*M,v===1-c){let E=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=E,u*=E,d*=E,p*=E}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],p=a[l],m=a[l+1],f=a[l+2],g=a[l+3];return t[n]=c*g+d*p+h*f-u*m,t[n+1]=h*g+d*m+u*p-c*f,t[n+2]=u*g+d*f+c*m-h*p,t[n+3]=d*g-c*p-h*m-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),p=c(a/2),m=h(s/2),f=h(o/2),g=h(a/2);switch(l){case"XYZ":this._x=m*d*p+u*f*g,this._y=u*f*p-m*d*g,this._z=u*d*g+m*f*p,this._w=u*d*p-m*f*g;break;case"YXZ":this._x=m*d*p+u*f*g,this._y=u*f*p-m*d*g,this._z=u*d*g-m*f*p,this._w=u*d*p+m*f*g;break;case"ZXY":this._x=m*d*p-u*f*g,this._y=u*f*p+m*d*g,this._z=u*d*g+m*f*p,this._w=u*d*p-m*f*g;break;case"ZYX":this._x=m*d*p-u*f*g,this._y=u*f*p+m*d*g,this._z=u*d*g-m*f*p,this._w=u*d*p+m*f*g;break;case"YZX":this._x=m*d*p+u*f*g,this._y=u*f*p+m*d*g,this._z=u*d*g-m*f*p,this._w=u*d*p-m*f*g;break;case"XZY":this._x=m*d*p-u*f*g,this._y=u*f*p-m*d*g,this._z=u*d*g+m*f*p,this._w=u*d*p+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=s+c+p;if(m>0){let f=0.5/Math.sqrt(m+1);this._w=0.25/f,this._x=(d-h)*f,this._y=(a-u)*f,this._z=(l-o)*f}else if(s>c&&s>p){let f=2*Math.sqrt(1+s-c-p);this._w=(d-h)/f,this._x=0.25*f,this._y=(o+l)/f,this._z=(a+u)/f}else if(c>p){let f=2*Math.sqrt(1+c-s-p);this._w=(a-u)/f,this._x=(o+l)/f,this._y=0.25*f,this._z=(h+d)/f}else{let f=2*Math.sqrt(1+p-s-c);this._w=(l-o)/f,this._x=(a+u)/f,this._y=(h+d)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=n;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let f=1-n;return this._w=f*l+n*this._w,this._x=f*s+n*this._x,this._y=f*o+n*this._y,this._z=f*a+n*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),p=Math.sin((1-n)*d)/u,m=Math.sin(n*d)/u;return this._w=l*p+this._w*m,this._x=s*p+this._x*m,this._y=o*p+this._y*m,this._z=a*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,n=0,s=0){I.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(cl.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*o,this.y=a[1]*n+a[4]*s+a[7]*o,this.z=a[2]*n+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*n+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*n+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*n+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let n=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*n-a*o),p=2*(a*s-l*n);return this.x=n+h*u+l*p-c*d,this.y=s+h*d+c*u-a*p,this.z=o+h*p+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*o,this.y=a[1]*n+a[5]*s+a[9]*o,this.z=a[2]*n+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=n;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Jt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var wo=new I,cl=new an;class hn{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Pn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Pn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=Pn.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,Pn);else Pn.fromBufferAttribute(a,l);Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();gr.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();gr.copy(s.boundingBox)}gr.applyMatrix4(t.matrixWorld),this.union(gr)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),_r.subVectors(this.max,ws),Ji.subVectors(t.a,ws),$i.subVectors(t.b,ws),Zi.subVectors(t.c,ws),oi.subVectors($i,Ji),ai.subVectors(Zi,$i),Ei.subVectors(Ji,Zi);let n=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];if(!Ro(n,Ji,$i,Zi,_r))return!1;if(n=[1,0,0,0,1,0,0,0,1],!Ro(n,Ji,$i,Zi,_r))return!1;return xr.crossVectors(oi,ai),n=[xr.x,xr.y,xr.z],Ro(n,Ji,$i,Zi,_r)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Pn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var qn=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,gr=new hn,Ji=new I,$i=new I,Zi=new I,oi=new I,ai=new I,Ei=new I,ws=new I,_r=new I,xr=new I,Ti=new I;function Ro(t,n,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){Ti.fromArray(t,l);let h=a.x*Math.abs(Ti.x)+a.y*Math.abs(Ti.y)+a.z*Math.abs(Ti.z),u=n.dot(Ti),d=s.dot(Ti),p=o.dot(Ti);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var Bu=new hn,Rs=new I,Co=new I;class Rn{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else Bu.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let n=Rs.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),o=(s-this.radius)*0.5;this.center.addScaledVector(Rs,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Co)),this.expandByPoint(Rs.copy(t.center).sub(Co));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Yn=new I,Po=new I,yr=new I,li=new I,Io=new I,vr=new I,Lo=new I;class Zs{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Yn.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return Yn.copy(this.origin).addScaledVector(this.direction,n),Yn.distanceToSquared(t)}distanceSqToSegment(t,n,s,o){Po.copy(t).add(n).multiplyScalar(0.5),yr.copy(n).sub(t).normalize(),li.copy(this.origin).sub(Po);let a=t.distanceTo(n)*0.5,l=-this.direction.dot(yr),c=li.dot(this.direction),h=-li.dot(yr),u=li.lengthSq(),d=Math.abs(1-l*l),p,m,f,g;if(d>0)if(p=l*h-c,m=l*c-h,g=a*d,p>=0)if(m>=-g)if(m<=g){let y=1/d;p*=y,m*=y,f=p*(p+l*m+2*c)+m*(l*p+m+2*h)+u}else m=a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else m=-a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;else if(m<=-g)p=Math.max(0,-(-l*a+c)),m=p>0?-a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else if(m<=g)p=0,m=Math.min(Math.max(-a,-h),a),f=m*(m+2*h)+u;else p=Math.max(0,-(l*a+c)),m=p>0?a:Math.min(Math.max(-a,-h),a),f=-p*p+m*(m+2*h)+u;else m=l>0?-a:a,p=Math.max(0,-(l*m+c)),f=-p*p+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(Po).addScaledVector(yr,m);return f}intersectSphere(t,n){Yn.subVectors(t.center,this.origin);let s=Yn.dot(this.direction),o=Yn.dot(Yn)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,n,s,o,a){Io.subVectors(n,t),vr.subVectors(s,t),Lo.crossVectors(Io,vr);let l=this.direction.dot(Lo),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;li.subVectors(this.origin,t);let h=c*this.direction.dot(vr.crossVectors(li,vr));if(h<0)return null;let u=c*this.direction.dot(Io.cross(li));if(u<0)return null;if(h+u>l)return null;let d=-c*li.dot(Lo);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(t,n,s,o,a,l,c,h,u,d,p,m,f,g,y,v){if(nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u,d,p,m,f,g,y,v)}set(t,n,s,o,a,l,c,h,u,d,p,m,f,g,y,v){let _=this.elements;return _[0]=t,_[4]=n,_[8]=s,_[12]=o,_[1]=a,_[5]=l,_[9]=c,_[13]=h,_[2]=u,_[6]=d,_[10]=p,_[14]=m,_[3]=f,_[7]=g,_[11]=y,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,o=1/ji.setFromMatrixColumn(t,0).length(),a=1/ji.setFromMatrixColumn(t,1).length(),l=1/ji.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*l,n[9]=s[9]*l,n[10]=s[10]*l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let m=l*d,f=l*p,g=c*d,y=c*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=f+g*u,n[5]=m-y*u,n[9]=-c*h,n[2]=y-m*u,n[6]=g+f*u,n[10]=l*h}else if(t.order==="YXZ"){let m=h*d,f=h*p,g=u*d,y=u*p;n[0]=m+y*c,n[4]=g*c-f,n[8]=l*u,n[1]=l*p,n[5]=l*d,n[9]=-c,n[2]=f*c-g,n[6]=y+m*c,n[10]=l*h}else if(t.order==="ZXY"){let m=h*d,f=h*p,g=u*d,y=u*p;n[0]=m-y*c,n[4]=-l*p,n[8]=g+f*c,n[1]=f+g*c,n[5]=l*d,n[9]=y-m*c,n[2]=-l*u,n[6]=c,n[10]=l*h}else if(t.order==="ZYX"){let m=l*d,f=l*p,g=c*d,y=c*p;n[0]=h*d,n[4]=g*u-f,n[8]=m*u+y,n[1]=h*p,n[5]=y*u+m,n[9]=f*u-g,n[2]=-u,n[6]=c*h,n[10]=l*h}else if(t.order==="YZX"){let m=l*h,f=l*u,g=c*h,y=c*u;n[0]=h*d,n[4]=y-m*p,n[8]=g*p+f,n[1]=p,n[5]=l*d,n[9]=-c*d,n[2]=-u*d,n[6]=f*p+g,n[10]=m-y*p}else if(t.order==="XZY"){let m=l*h,f=l*u,g=c*h,y=c*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+y,n[5]=l*d,n[9]=f*p-g,n[2]=g*p-f,n[6]=c*d,n[10]=y*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hu,t,zu)}lookAt(t,n,s){let o=this.elements;if(_n.subVectors(t,n),_n.lengthSq()===0)_n.z=1;if(_n.normalize(),ci.crossVectors(s,_n),ci.lengthSq()===0){if(Math.abs(s.z)===1)_n.x+=0.0001;else _n.z+=0.0001;_n.normalize(),ci.crossVectors(s,_n)}return ci.normalize(),Mr.crossVectors(_n,ci),o[0]=ci.x,o[4]=Mr.x,o[8]=_n.x,o[1]=ci.y,o[5]=Mr.y,o[9]=_n.y,o[2]=ci.z,o[6]=Mr.z,o[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],p=s[5],m=s[9],f=s[13],g=s[2],y=s[6],v=s[10],_=s[14],x=s[3],b=s[7],M=s[11],E=s[15],D=o[0],R=o[4],N=o[8],W=o[12],T=o[1],w=o[5],O=o[9],K=o[13],q=o[2],Z=o[6],ne=o[10],Q=o[14],he=o[3],J=o[7],be=o[11],ye=o[15];return a[0]=l*D+c*T+h*q+u*he,a[4]=l*R+c*w+h*Z+u*J,a[8]=l*N+c*O+h*ne+u*be,a[12]=l*W+c*K+h*Q+u*ye,a[1]=d*D+p*T+m*q+f*he,a[5]=d*R+p*w+m*Z+f*J,a[9]=d*N+p*O+m*ne+f*be,a[13]=d*W+p*K+m*Q+f*ye,a[2]=g*D+y*T+v*q+_*he,a[6]=g*R+y*w+v*Z+_*J,a[10]=g*N+y*O+v*ne+_*be,a[14]=g*W+y*K+v*Q+_*ye,a[3]=x*D+b*T+M*q+E*he,a[7]=x*R+b*w+M*Z+E*J,a[11]=x*N+b*O+M*ne+E*be,a[15]=x*W+b*K+M*Q+E*ye,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],f=t[14],g=t[3],y=t[7],v=t[11],_=t[15];return g*(+a*h*p-o*u*p-a*c*m+s*u*m+o*c*f-s*h*f)+y*(+n*h*f-n*u*m+a*l*m-o*l*f+o*u*d-a*h*d)+v*(+n*u*p-n*c*f-a*l*p+s*l*f+a*c*d-s*u*d)+_*(-o*c*d-n*h*p+n*c*m+o*l*p-s*l*m+s*h*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=n,o[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],f=t[11],g=t[12],y=t[13],v=t[14],_=t[15],x=p*v*u-y*m*u+y*h*f-c*v*f-p*h*_+c*m*_,b=g*m*u-d*v*u-g*h*f+l*v*f+d*h*_-l*m*_,M=d*y*u-g*p*u+g*c*f-l*y*f-d*c*_+l*p*_,E=g*p*h-d*y*h-g*c*m+l*y*m+d*c*v-l*p*v,D=n*x+s*b+o*M+a*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return t[0]=x*R,t[1]=(y*m*a-p*v*a-y*o*f+s*v*f+p*o*_-s*m*_)*R,t[2]=(c*v*a-y*h*a+y*o*u-s*v*u-c*o*_+s*h*_)*R,t[3]=(p*h*a-c*m*a-p*o*u+s*m*u+c*o*f-s*h*f)*R,t[4]=b*R,t[5]=(d*v*a-g*m*a+g*o*f-n*v*f-d*o*_+n*m*_)*R,t[6]=(g*h*a-l*v*a-g*o*u+n*v*u+l*o*_-n*h*_)*R,t[7]=(l*m*a-d*h*a+d*o*u-n*m*u-l*o*f+n*h*f)*R,t[8]=M*R,t[9]=(g*p*a-d*y*a-g*s*f+n*y*f+d*s*_-n*p*_)*R,t[10]=(l*y*a-g*c*a+g*s*u-n*y*u-l*s*_+n*c*_)*R,t[11]=(d*c*a-l*p*a-d*s*u+n*p*u+l*s*f-n*c*f)*R,t[12]=E*R,t[13]=(d*y*o-g*p*o+g*s*m-n*y*m-d*s*v+n*p*v)*R,t[14]=(g*c*o-l*y*o-g*s*h+n*y*h+l*s*v-n*c*v)*R,t[15]=(l*p*o-d*c*o+d*s*h-n*p*h-l*s*m+n*c*m)*R,this}scale(t){let n=this.elements,{x:s,y:o,z:a}=t;return n[0]*=s,n[4]*=o,n[8]*=a,n[1]*=s,n[5]*=o,n[9]*=a,n[2]*=s,n[6]*=o,n[10]*=a,n[3]*=s,n[7]*=o,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),o=Math.sin(n),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=n,u=a+a,d=l+l,p=c+c,m=a*u,f=a*d,g=a*p,y=l*d,v=l*p,_=c*p,x=h*u,b=h*d,M=h*p,{x:E,y:D,z:R}=s;return o[0]=(1-(y+_))*E,o[1]=(f+M)*E,o[2]=(g-b)*E,o[3]=0,o[4]=(f-M)*D,o[5]=(1-(m+_))*D,o[6]=(v+x)*D,o[7]=0,o[8]=(g+b)*R,o[9]=(v-x)*R,o[10]=(1-(m+y))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){let o=this.elements,a=ji.set(o[0],o[1],o[2]).length(),l=ji.set(o[4],o[5],o[6]).length(),c=ji.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],In.copy(this);let u=1/a,d=1/l,p=1/c;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=d,In.elements[5]*=d,In.elements[6]*=d,In.elements[8]*=p,In.elements[9]*=p,In.elements[10]*=p,n.setFromRotationMatrix(In),s.x=a,s.y=l,s.z=c,this}makePerspective(t,n,s,o,a,l,c=2000){let h=this.elements,u=2*a/(n-t),d=2*a/(s-o),p=(n+t)/(n-t),m=(s+o)/(s-o),f,g;if(c===2000)f=-(l+a)/(l-a),g=-2*l*a/(l-a);else if(c===2001)f=-l/(l-a),g=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,s,o,a,l,c=2000){let h=this.elements,u=1/(n-t),d=1/(s-o),p=1/(l-a),m=(n+t)*u,f=(s+o)*d,g,y;if(c===2000)g=(l+a)*p,y=-2*p;else if(c===2001)g=a*p,y=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=y,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var ji=new I,In=new nt,Hu=new I(0,0,0),zu=new I(1,1,1),ci=new I,Mr=new I,_n=new I,hl=new nt,ul=new an;class wn{constructor(t=0,n=0,s=0,o=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],p=o[2],m=o[6],f=o[10];switch(n){case"XYZ":if(this._y=Math.asin(Jt(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,f),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Jt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,f),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(Jt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,f),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-Jt(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,f),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(Jt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(c,f);break;case"XZY":if(this._z=Math.asin(-Jt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class _a{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Gu=0,dl=new I,Qi=new an,Kn=new nt,br=new I,Cs=new I,ku=new I,Wu=new an,fl=new I(1,0,0),pl=new I(0,1,0),ml=new I(0,0,1),gl={type:"added"},Vu={type:"removed"},es={type:"childadded",child:null},Fo={type:"childremoved",child:null};class Lt extends Oi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();let t=new I,n=new wn,s=new an,o=new I(1,1,1);function a(){s.setFromEuler(n,!1)}function l(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new nt},normalMatrix:{value:new lt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Qi.setFromAxisAngle(t,n),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,n){return Qi.setFromAxisAngle(t,n),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,n){return dl.copy(t).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)br.copy(t);else br.set(t,n,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Kn.lookAt(Cs,br,this.up);else Kn.lookAt(br,Cs,this.up);if(this.quaternion.setFromRotationMatrix(Kn),o)Kn.extractRotation(o.matrixWorld),Qi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Qi.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),es.child=t,this.dispatchEvent(es),es.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(Vu),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,n);if(l!==void 0)return l}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];a(t.shapes,p)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(n){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),p=l(t.shapes),m=l(t.skeletons),f=l(t.animations),g=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(p.length>0)s.shapes=p;if(m.length>0)s.skeletons=m;if(f.length>0)s.animations=f;if(g.length>0)s.nodes=g}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new I,Jn=new I,No=new I,$n=new I,ts=new I,ns=new I,_l=new I,Oo=new I,Do=new I,Uo=new I,Bo=new St,Ho=new St,zo=new St;class Tn{constructor(t=new I,n=new I,s=new I){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),Ln.subVectors(t,n),o.cross(Ln);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,n,s,o,a){Ln.subVectors(o,n),Jn.subVectors(s,n),No.subVectors(t,n);let l=Ln.dot(Ln),c=Ln.dot(Jn),h=Ln.dot(No),u=Jn.dot(Jn),d=Jn.dot(No),p=l*u-c*c;if(p===0)return a.set(0,0,0),null;let m=1/p,f=(u*h-c*d)*m,g=(l*d-c*h)*m;return a.set(1-f-g,g,f)}static containsPoint(t,n,s,o){if(this.getBarycoord(t,n,s,o,$n)===null)return!1;return $n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,n,s,o,a,l,c,h){if(this.getBarycoord(t,n,s,o,$n)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,$n.x),h.addScaledVector(l,$n.y),h.addScaledVector(c,$n.z),h}static getInterpolatedAttribute(t,n,s,o,a,l){return Bo.setScalar(0),Ho.setScalar(0),zo.setScalar(0),Bo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,s),zo.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Bo,a.x),l.addScaledVector(Ho,a.y),l.addScaledVector(zo,a.z),l}static isFrontFacing(t,n,s,o){return Ln.subVectors(s,n),Jn.subVectors(t,n),Ln.cross(Jn).dot(o)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Ln.cross(Jn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Tn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,a){return Tn.getInterpolation(t,this.a,this.b,this.c,n,s,o,a)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,o=this.b,a=this.c,l,c;ts.subVectors(o,s),ns.subVectors(a,s),Oo.subVectors(t,s);let h=ts.dot(Oo),u=ns.dot(Oo);if(h<=0&&u<=0)return n.copy(s);Do.subVectors(t,o);let d=ts.dot(Do),p=ns.dot(Do);if(d>=0&&p<=d)return n.copy(o);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),n.copy(s).addScaledVector(ts,l);Uo.subVectors(t,a);let f=ts.dot(Uo),g=ns.dot(Uo);if(g>=0&&f<=g)return n.copy(a);let y=f*u-h*g;if(y<=0&&u>=0&&g<=0)return c=u/(u-g),n.copy(s).addScaledVector(ns,c);let v=d*g-f*p;if(v<=0&&p-d>=0&&f-g>=0)return _l.subVectors(a,o),c=(p-d)/(p-d+(f-g)),n.copy(o).addScaledVector(_l,c);let _=1/(v+y+m);return l=y*_,c=m*_,n.copy(s).addScaledVector(ts,l).addScaledVector(ns,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Go(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class We{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,gt.toWorkingColorSpace(this,n),this}setRGB(t,n,s,o=gt.workingColorSpace){return this.r=t,this.g=n,this.b=s,gt.toWorkingColorSpace(this,o),this}setHSL(t,n,s,o=gt.workingColorSpace){if(t=pa(t,1),n=Jt(n,0,1),s=Jt(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,l=2*s-a;this.r=Go(l,a,t+0.3333333333333333),this.g=Go(l,a,t),this.b=Go(l,a,t-0.3333333333333333)}return gt.toWorkingColorSpace(this,o),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(l===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=Fc[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return gt.fromWorkingColorSpace(sn.copy(this),t),Math.round(Jt(sn.r*255,0,255))*65536+Math.round(Jt(sn.g*255,0,255))*256+Math.round(Jt(sn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=gt.workingColorSpace){gt.fromWorkingColorSpace(sn.copy(this),n);let{r:s,g:o,b:a}=sn,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let p=l-c;switch(u=d<=0.5?p/(l+c):p/(2-l-c),l){case s:h=(o-a)/p+(o<a?6:0);break;case o:h=(a-s)/p+2;break;case a:h=(s-o)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=gt.workingColorSpace){return gt.fromWorkingColorSpace(sn.copy(this),n),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t="srgb"){gt.fromWorkingColorSpace(sn.copy(this),t);let{r:n,g:s,b:o}=sn;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+n,hi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(hi),t.getHSL(Sr);let s=Gs(hi.h,Sr.h,n),o=Gs(hi.s,Sr.s,n),a=Gs(hi.l,Sr.l,n);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*o,this.g=a[1]*n+a[4]*s+a[7]*o,this.b=a[2]*n+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var sn=new We;We.NAMES=Fc;var Xu=0;class yn extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=An(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(n){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let o=n.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends yn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Vt=new I,Er=new le;class Bt{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Er.fromBufferAttribute(this,n),Er.applyMatrix3(t),this.setXY(n,Er.x,Er.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(t),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=Fn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=It(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Fn(n,this.array);return n}setX(t,n){if(this.normalized)n=It(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Fn(n,this.array);return n}setY(t,n){if(this.normalized)n=It(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Fn(n,this.array);return n}setZ(t,n){if(this.normalized)n=It(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Fn(n,this.array);return n}setW(t,n){if(this.normalized)n=It(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=It(n,this.array),s=It(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){if(t*=this.itemSize,this.normalized)n=It(n,this.array),s=It(s,this.array),o=It(o,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t*=this.itemSize,this.normalized)n=It(n,this.array),s=It(s,this.array),o=It(o,this.array),a=It(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class xa extends Bt{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class ya extends Bt{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class bt extends Bt{constructor(t,n,s){super(new Float32Array(t),n,s)}}var qu=0,En=new nt,ko=new Lt,is=new I,xn=new hn,Ps=new hn,Qt=new I;class Ut extends Oi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Cc(t))?ya:xa)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new lt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,n,s){return En.makeTranslation(t,n,s),this.applyMatrix4(En),this}scale(t,n,s){return En.makeScale(t,n,s),this.applyMatrix4(En),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new bt(s,3))}else{for(let s=0,o=n.count;s<o;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new hn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];if(xn.setFromBufferAttribute(a),this.morphTargetsRelative)Qt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Qt);else this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Rn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let s=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),n)for(let a=0,l=n.length;a<l;a++){let c=n[a];if(Ps.setFromBufferAttribute(c),this.morphTargetsRelative)Qt.addVectors(xn.min,Ps.min),xn.expandByPoint(Qt),Qt.addVectors(xn.max,Ps.max),xn.expandByPoint(Qt);else xn.expandByPoint(Ps.min),xn.expandByPoint(Ps.max)}xn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)Qt.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(Qt));if(n)for(let a=0,l=n.length;a<l;a++){let c=n[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(Qt.fromBufferAttribute(c,u),h)is.fromBufferAttribute(t,u),Qt.add(is);o=Math.max(o,s.distanceToSquared(Qt))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Bt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let N=0;N<s.count;N++)c[N]=new I,h[N]=new I;let u=new I,d=new I,p=new I,m=new le,f=new le,g=new le,y=new I,v=new I;function _(N,W,T){u.fromBufferAttribute(s,N),d.fromBufferAttribute(s,W),p.fromBufferAttribute(s,T),m.fromBufferAttribute(a,N),f.fromBufferAttribute(a,W),g.fromBufferAttribute(a,T),d.sub(u),p.sub(u),f.sub(m),g.sub(m);let w=1/(f.x*g.y-g.x*f.y);if(!isFinite(w))return;y.copy(d).multiplyScalar(g.y).addScaledVector(p,-f.y).multiplyScalar(w),v.copy(p).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(w),c[N].add(y),c[W].add(y),c[T].add(y),h[N].add(v),h[W].add(v),h[T].add(v)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let N=0,W=x.length;N<W;++N){let T=x[N],{start:w,count:O}=T;for(let K=w,q=w+O;K<q;K+=3)_(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let b=new I,M=new I,E=new I,D=new I;function R(N){E.fromBufferAttribute(o,N),D.copy(E);let W=c[N];b.copy(W),b.sub(E.multiplyScalar(E.dot(W))).normalize(),M.crossVectors(D,W);let w=M.dot(h[N])<0?-1:1;l.setXYZW(N,b.x,b.y,b.z,w)}for(let N=0,W=x.length;N<W;++N){let T=x[N],{start:w,count:O}=T;for(let K=w,q=w+O;K<q;K+=3)R(t.getX(K+0)),R(t.getX(K+1)),R(t.getX(K+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Bt(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let m=0,f=s.count;m<f;m++)s.setXYZ(m,0,0,0);let o=new I,a=new I,l=new I,c=new I,h=new I,u=new I,d=new I,p=new I;if(t)for(let m=0,f=t.count;m<f;m+=3){let g=t.getX(m+0),y=t.getX(m+1),v=t.getX(m+2);o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),c.fromBufferAttribute(s,g),h.fromBufferAttribute(s,y),u.fromBufferAttribute(s,v),c.add(d),h.add(d),u.add(d),s.setXYZ(g,c.x,c.y,c.z),s.setXYZ(y,h.x,h.y,h.z),s.setXYZ(v,u.x,u.y,u.z)}else for(let m=0,f=n.count;m<f;m+=3)o.fromBufferAttribute(n,m+0),a.fromBufferAttribute(n,m+1),l.fromBufferAttribute(n,m+2),d.subVectors(l,a),p.subVectors(o,a),d.cross(p),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)Qt.fromBufferAttribute(t,n),Qt.normalize(),t.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:p}=c,m=new u.constructor(h.length*d),f=0,g=0;for(let y=0,v=h.length;y<v;y++){if(c.isInterleavedBufferAttribute)f=h[y]*c.data.stride+c.offset;else f=h[y]*d;for(let _=0;_<d;_++)m[g++]=u[f++]}return new Bt(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Ut,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);n.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++){let m=u[d],f=t(m,s);h.push(f)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let f=u[p];d.push(f.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(n))}let a=t.morphAttributes;for(let u in a){let d=[],p=a[u];for(let m=0,f=p.length;m<f;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let p=l[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var xl=new nt,Ai=new Zs,Tr=new Rn,yl=new I,Ar=new I,wr=new I,Rr=new I,Wo=new I,Cr=new I,vl=new I,Pr=new I;class Te extends Lt{constructor(t=new Ut,n=new un){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,n){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){Cr.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],p=a[h];if(d===0)continue;if(Wo.fromBufferAttribute(p,t),l)Cr.addScaledVector(Wo,d);else Cr.addScaledVector(Wo.sub(n),d)}n.add(Cr)}return n}raycast(t,n){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Tr.copy(s.boundingSphere),Tr.applyMatrix4(a),Ai.copy(t.ray).recast(t.near),Tr.containsPoint(Ai.origin)===!1){if(Ai.intersectSphere(Tr,yl)===null)return;if(Ai.origin.distanceToSquared(yl)>(t.far-t.near)**2)return}if(xl.copy(a).invert(),Ai.copy(t.ray).applyMatrix4(xl),s.boundingBox!==null){if(Ai.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,Ai)}_computeIntersections(t,n,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,{groups:m,drawRange:f}=a;if(c!==null)if(Array.isArray(l))for(let g=0,y=m.length;g<y;g++){let v=m[g],_=l[v.materialIndex],x=Math.max(v.start,f.start),b=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let M=x,E=b;M<E;M+=3){let D=c.getX(M),R=c.getX(M+1),N=c.getX(M+2);if(o=Ir(this,_,t,s,u,d,p,D,R,N),o)o.faceIndex=Math.floor(M/3),o.face.materialIndex=v.materialIndex,n.push(o)}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let v=g,_=y;v<_;v+=3){let x=c.getX(v),b=c.getX(v+1),M=c.getX(v+2);if(o=Ir(this,l,t,s,u,d,p,x,b,M),o)o.faceIndex=Math.floor(v/3),n.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let g=0,y=m.length;g<y;g++){let v=m[g],_=l[v.materialIndex],x=Math.max(v.start,f.start),b=Math.min(h.count,Math.min(v.start+v.count,f.start+f.count));for(let M=x,E=b;M<E;M+=3){let D=M,R=M+1,N=M+2;if(o=Ir(this,_,t,s,u,d,p,D,R,N),o)o.faceIndex=Math.floor(M/3),o.face.materialIndex=v.materialIndex,n.push(o)}}else{let g=Math.max(0,f.start),y=Math.min(h.count,f.start+f.count);for(let v=g,_=y;v<_;v+=3){let x=v,b=v+1,M=v+2;if(o=Ir(this,l,t,s,u,d,p,x,b,M),o)o.faceIndex=Math.floor(v/3),n.push(o)}}}}function Yu(t,n,s,o,a,l,c,h){let u;if(n.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,n.side===0,h);if(u===null)return null;Pr.copy(h),Pr.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(Pr);if(d<s.near||d>s.far)return null;return{distance:d,point:Pr.clone(),object:t}}function Ir(t,n,s,o,a,l,c,h,u,d){t.getVertexPosition(h,Ar),t.getVertexPosition(u,wr),t.getVertexPosition(d,Rr);let p=Yu(t,n,s,o,Ar,wr,Rr,vl);if(p){let m=new I;if(Tn.getBarycoord(vl,Ar,wr,Rr,m),a)p.uv=Tn.getInterpolatedAttribute(a,h,u,d,m,new le);if(l)p.uv1=Tn.getInterpolatedAttribute(l,h,u,d,m,new le);if(c){if(p.normal=Tn.getInterpolatedAttribute(c,h,u,d,m,new I),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let f={a:h,b:u,c:d,normal:new I,materialIndex:0};Tn.getNormal(Ar,wr,Rr,f.normal),p.face=f,p.barycoord=m}return p}class vt extends Ut{constructor(t=1,n=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],p=[],m=0,f=0;g("z","y","x",-1,-1,s,n,t,l,a,0),g("z","y","x",1,-1,s,n,-t,l,a,1),g("x","z","y",1,1,t,s,n,o,l,2),g("x","z","y",1,-1,t,s,-n,o,l,3),g("x","y","z",1,-1,t,n,s,o,a,4),g("x","y","z",-1,-1,t,n,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2));function g(y,v,_,x,b,M,E,D,R,N,W){let T=M/R,w=E/N,O=M/2,K=E/2,q=D/2,Z=R+1,ne=N+1,Q=0,he=0,J=new I;for(let be=0;be<ne;be++){let ye=be*w-K;for(let Ye=0;Ye<Z;Ye++){let Qe=Ye*T-O;J[y]=Qe*x,J[v]=ye*b,J[_]=q,u.push(J.x,J.y,J.z),J[y]=0,J[v]=0,J[_]=D>0?1:-1,d.push(J.x,J.y,J.z),p.push(Ye/R),p.push(1-be/N),Q+=1}}for(let be=0;be<N;be++)for(let ye=0;ye<R;ye++){let Ye=m+ye+Z*be,Qe=m+ye+Z*(be+1),U=m+(ye+1)+Z*(be+1),X=m+(ye+1)+Z*be;h.push(Ye,Qe,X),h.push(Qe,U,X),he+=6}c.addGroup(f,he,W),f+=he,m+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(t){let n={};for(let s in t){n[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][o]=null;else n[s][o]=a.clone();else if(Array.isArray(a))n[s][o]=a.slice();else n[s][o]=a}}return n}function on(t){let n={};for(let s=0;s<t.length;s++){let o=gs(t[s]);for(let a in o)n[a]=o[a]}return n}function Ku(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function Nc(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return gt.workingColorSpace}var Ju={clone:gs,merge:on},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends yn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)n.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)n.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)n.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)n.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)n.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)n.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)n.uniforms[o]={type:"m4",value:l.toArray()};else n.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class va extends Lt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ui=new I,Ml=new le,bl=new le;class $t extends va{constructor(t=50,n=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zs*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(zs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){ui.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,n){return this.getViewBounds(t,Ml,bl),n.subVectors(bl,Ml)}setViewOffset(t,n,s,o,a,l){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(zs*0.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,n-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var ss=-90,rs=1;class Oc extends Lt{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new $t(ss,rs,t,n);o.layers=this.layers,this.add(o);let a=new $t(ss,rs,t,n);a.layers=this.layers,this.add(a);let l=new $t(ss,rs,t,n);l.layers=this.layers,this.add(l);let c=new $t(ss,rs,t,n);c.layers=this.layers,this.add(c);let h=new $t(ss,rs,t,n);h.layers=this.layers,this.add(h);let u=new $t(ss,rs,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,o,a,l,c,h]=n;for(let u of n)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(n,a),t.setRenderTarget(s,1,o),t.render(n,l),t.setRenderTarget(s,2,o),t.render(n,c),t.setRenderTarget(s,3,o),t.render(n,h),t.setRenderTarget(s,4,o),t.render(n,u),s.texture.generateMipmaps=y,t.setRenderTarget(s,5,o),t.render(n,d),t.setRenderTarget(p,m,f),t.xr.enabled=g,s.texture.needsPMREMUpdate=!0}}class Ma extends Xt{constructor(t,n,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dc extends pi{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Ma(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new vt(5,5,5),a=new Nn({name:"CubemapFromEquirect",uniforms:gs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let l=new Te(o,a),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new Oc(1,10,this).update(t,l),n.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,n,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(n,s,o);t.setRenderTarget(a)}}var Vo=new I,ju=new I,Qu=new lt;class di{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let o=Vo.subVectors(s,n).cross(ju.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta(Vo),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||Qu.getNormalMatrix(t),o=this.coplanarPoint(Vo).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var wi=new Rn,Lr=new I;class no{constructor(t=new di,n=new di,s=new di,o=new di,a=new di,l=new di){this.planes=[t,n,s,o,a,l]}set(t,n,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],p=o[6],m=o[7],f=o[8],g=o[9],y=o[10],v=o[11],_=o[12],x=o[13],b=o[14],M=o[15];if(s[0].setComponents(h-a,m-u,v-f,M-_).normalize(),s[1].setComponents(h+a,m+u,v+f,M+_).normalize(),s[2].setComponents(h+l,m+d,v+g,M+x).normalize(),s[3].setComponents(h-l,m-d,v-g,M-x).normalize(),s[4].setComponents(h-c,m-p,v-y,M-b).normalize(),n===2000)s[5].setComponents(h+c,m+p,v+y,M+b).normalize();else if(n===2001)s[5].setComponents(c,p,y,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();wi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=0.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let n=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let o=n[s];if(Lr.x=o.normal.x>0?t.max.x:t.min.x,Lr.y=o.normal.y>0?t.max.y:t.min.y,Lr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Uc(){let t=null,n=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function ed(t){let n=new WeakMap;function s(h,u){let{array:d,usage:p}=h,m=d.byteLength,f=t.createBuffer();t.bindBuffer(u,f),t.bufferData(u,d,p),h.onUploadCallback();let g;if(d instanceof Float32Array)g=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)g=t.HALF_FLOAT;else g=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=t.SHORT;else if(d instanceof Uint32Array)g=t.UNSIGNED_INT;else if(d instanceof Int32Array)g=t.INT;else if(d instanceof Int8Array)g=t.BYTE;else if(d instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:p,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,p);else{m.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<m.length;g++){let y=m[f],v=m[g];if(v.start<=y.start+y.count+1)y.count=Math.max(y.count,v.start+v.count-y.start);else++f,m[f]=v}m.length=f+1;for(let g=0,y=m.length;g<y;g++){let v=m[g];t.bufferSubData(d,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=n.get(h);if(d===void 0)n.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class _i extends Ut{constructor(t=1,n=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};let a=t/2,l=n/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,p=t/c,m=n/h,f=[],g=[],y=[],v=[];for(let _=0;_<d;_++){let x=_*m-l;for(let b=0;b<u;b++){let M=b*p-a;g.push(M,-x,0),y.push(0,0,1),v.push(b/c),v.push(1-_/h)}}for(let _=0;_<h;_++)for(let x=0;x<c;x++){let b=x+u*_,M=x+u*(_+1),E=x+1+u*(_+1),D=x+1+u*_;f.push(b,M,D),f.push(M,E,D)}this.setIndex(f),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,Qd=`struct PhysicalMaterial {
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
}`,ef=`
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
#endif`;var tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,cp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,xp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,vp=`#define MATCAP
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
}`,Mp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Cp=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:td,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:od,aomap_fragment:ad,aomap_pars_fragment:ld,batching_pars_vertex:cd,batching_vertex:hd,begin_vertex:ud,beginnormal_vertex:dd,bsdfs:fd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:xd,clipping_planes_vertex:yd,color_fragment:vd,color_pars_fragment:Md,color_pars_vertex:bd,color_vertex:Sd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:wd,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Pd,colorspace_fragment:Id,colorspace_pars_fragment:Ld,envmap_fragment:Fd,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Od,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Yd,envmap_vertex:Ud,fog_vertex:Bd,fog_pars_vertex:Hd,fog_fragment:zd,fog_pars_fragment:Gd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Zd,lights_physical_fragment:jd,lights_physical_pars_fragment:Qd,lights_fragment_begin:ef,lights_fragment_maps:tf,lights_fragment_end:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:af,map_fragment:lf,map_pars_fragment:cf,map_particle_fragment:hf,map_particle_pars_fragment:uf,metalnessmap_fragment:df,metalnessmap_pars_fragment:ff,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:_f,morphtarget_vertex:xf,normal_fragment_begin:yf,normal_fragment_maps:vf,normal_pars_fragment:Mf,normal_pars_vertex:bf,normal_vertex:Sf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Rf,opaque_fragment:Cf,packing:Pf,premultiplied_alpha_fragment:If,project_vertex:Lf,dithering_fragment:Ff,dithering_pars_fragment:Nf,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Df,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Bf,shadowmap_vertex:Hf,shadowmask_pars_fragment:zf,skinbase_vertex:Gf,skinning_pars_vertex:kf,skinning_vertex:Wf,skinnormal_vertex:Vf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:Yf,tonemapping_pars_fragment:Kf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Zf,uv_pars_vertex:jf,uv_vertex:Qf,worldpos_vertex:ep,background_vert:tp,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:sp,cube_vert:rp,cube_frag:op,depth_vert:ap,depth_frag:lp,distanceRGBA_vert:cp,distanceRGBA_frag:hp,equirect_vert:up,equirect_frag:dp,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:_p,meshlambert_frag:xp,meshmatcap_vert:yp,meshmatcap_frag:vp,meshnormal_vert:Mp,meshnormal_frag:bp,meshphong_vert:Sp,meshphong_frag:Ep,meshphysical_vert:Tp,meshphysical_frag:Ap,meshtoon_vert:wp,meshtoon_frag:Rp,points_vert:Cp,points_frag:Pp,shadow_vert:Ip,shadow_frag:Lp,sprite_vert:Fp,sprite_frag:Np},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Gn={basic:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:on([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:on([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:on([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:on([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:on([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:on([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:on([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:on([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Fr={r:0,b:0,g:0},Ri=new wn,Op=new nt;function Dp(t,n,s,o,a,l,c){let h=new We(0),u=l===!0?0:1,d,p,m=null,f=0,g=null;function y(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture)M=(b.backgroundBlurriness>0?s:n).get(M);return M}function v(b){let M=!1,E=y(b);if(E===null)x(h,u);else if(E&&E.isColor)x(E,1),M=!0;let D=t.xr.getEnvironmentBlendMode();if(D==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(D==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||M)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function _(b,M){let E=y(M);if(E&&(E.isCubeTexture||E.mapping===306)){if(p===void 0)p=new Te(new vt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:gs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Ri.copy(M.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)Ri.y*=-1,Ri.z*=-1;if(p.material.uniforms.envMap.value=E,p.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(Ri)),p.material.toneMapped=gt.getTransfer(E.colorSpace)!=="srgb",m!==E||f!==E.version||g!==t.toneMapping)p.material.needsUpdate=!0,m=E,f=E.version,g=t.toneMapping;p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null)}else if(E&&E.isTexture){if(d===void 0)d=new Te(new _i(2,2),new Nn({name:"BackgroundMaterial",uniforms:gs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=E,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.toneMapped=gt.getTransfer(E.colorSpace)!=="srgb",E.matrixAutoUpdate===!0)E.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(E.matrix),m!==E||f!==E.version||g!==t.toneMapping)d.material.needsUpdate=!0,m=E,f=E.version,g=t.toneMapping;d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)}}function x(b,M){b.getRGB(Fr,Nc(t)),o.buffers.color.setClear(Fr.r,Fr.g,Fr.b,M,c)}return{getClearColor:function(){return h},setClearColor:function(b,M=1){h.set(b),u=M,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(b){u=b,x(h,u)},render:v,addToRenderList:_}}function Up(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=f(null),l=a,c=!1;function h(w,O,K,q,Z){let ne=!1,Q=m(q,K,O);if(l!==Q)l=Q,d(l.object);if(ne=g(w,q,K,Z),ne)y(w,q,K,Z);if(Z!==null)n.update(Z,t.ELEMENT_ARRAY_BUFFER);if(ne||c){if(c=!1,E(w,O,K,q),Z!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer)}}function u(){return t.createVertexArray()}function d(w){return t.bindVertexArray(w)}function p(w){return t.deleteVertexArray(w)}function m(w,O,K){let q=K.wireframe===!0,Z=o[w.id];if(Z===void 0)Z={},o[w.id]=Z;let ne=Z[O.id];if(ne===void 0)ne={},Z[O.id]=ne;let Q=ne[q];if(Q===void 0)Q=f(u()),ne[q]=Q;return Q}function f(w){let O=[],K=[],q=[];for(let Z=0;Z<s;Z++)O[Z]=0,K[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:K,attributeDivisors:q,object:w,attributes:{},index:null}}function g(w,O,K,q){let Z=l.attributes,ne=O.attributes,Q=0,he=K.getAttributes();for(let J in he)if(he[J].location>=0){let ye=Z[J],Ye=ne[J];if(Ye===void 0){if(J==="instanceMatrix"&&w.instanceMatrix)Ye=w.instanceMatrix;if(J==="instanceColor"&&w.instanceColor)Ye=w.instanceColor}if(ye===void 0)return!0;if(ye.attribute!==Ye)return!0;if(Ye&&ye.data!==Ye.data)return!0;Q++}if(l.attributesNum!==Q)return!0;if(l.index!==q)return!0;return!1}function y(w,O,K,q){let Z={},ne=O.attributes,Q=0,he=K.getAttributes();for(let J in he)if(he[J].location>=0){let ye=ne[J];if(ye===void 0){if(J==="instanceMatrix"&&w.instanceMatrix)ye=w.instanceMatrix;if(J==="instanceColor"&&w.instanceColor)ye=w.instanceColor}let Ye={};if(Ye.attribute=ye,ye&&ye.data)Ye.data=ye.data;Z[J]=Ye,Q++}l.attributes=Z,l.attributesNum=Q,l.index=q}function v(){let w=l.newAttributes;for(let O=0,K=w.length;O<K;O++)w[O]=0}function _(w){x(w,0)}function x(w,O){let K=l.newAttributes,q=l.enabledAttributes,Z=l.attributeDivisors;if(K[w]=1,q[w]===0)t.enableVertexAttribArray(w),q[w]=1;if(Z[w]!==O)t.vertexAttribDivisor(w,O),Z[w]=O}function b(){let w=l.newAttributes,O=l.enabledAttributes;for(let K=0,q=O.length;K<q;K++)if(O[K]!==w[K])t.disableVertexAttribArray(K),O[K]=0}function M(w,O,K,q,Z,ne,Q){if(Q===!0)t.vertexAttribIPointer(w,O,K,Z,ne);else t.vertexAttribPointer(w,O,K,q,Z,ne)}function E(w,O,K,q){v();let Z=q.attributes,ne=K.getAttributes(),Q=O.defaultAttributeValues;for(let he in ne){let J=ne[he];if(J.location>=0){let be=Z[he];if(be===void 0){if(he==="instanceMatrix"&&w.instanceMatrix)be=w.instanceMatrix;if(he==="instanceColor"&&w.instanceColor)be=w.instanceColor}if(be!==void 0){let ye=be.normalized,Ye=be.itemSize,Qe=n.get(be);if(Qe===void 0)continue;let{buffer:U,type:X,bytesPerElement:xe}=Qe,ue=X===t.INT||X===t.UNSIGNED_INT||be.gpuType===1013;if(be.isInterleavedBufferAttribute){let fe=be.data,Be=fe.stride,Xe=be.offset;if(fe.isInstancedInterleavedBuffer){for(let De=0;De<J.locationSize;De++)x(J.location+De,fe.meshPerAttribute);if(w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0)q._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let De=0;De<J.locationSize;De++)_(J.location+De);t.bindBuffer(t.ARRAY_BUFFER,U);for(let De=0;De<J.locationSize;De++)M(J.location+De,Ye/J.locationSize,X,ye,Be*xe,(Xe+Ye/J.locationSize*De)*xe,ue)}else{if(be.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)x(J.location+fe,be.meshPerAttribute);if(w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0)q._maxInstanceCount=be.meshPerAttribute*be.count}else for(let fe=0;fe<J.locationSize;fe++)_(J.location+fe);t.bindBuffer(t.ARRAY_BUFFER,U);for(let fe=0;fe<J.locationSize;fe++)M(J.location+fe,Ye/J.locationSize,X,ye,Ye*xe,Ye/J.locationSize*fe*xe,ue)}}else if(Q!==void 0){let ye=Q[he];if(ye!==void 0)switch(ye.length){case 2:t.vertexAttrib2fv(J.location,ye);break;case 3:t.vertexAttrib3fv(J.location,ye);break;case 4:t.vertexAttrib4fv(J.location,ye);break;default:t.vertexAttrib1fv(J.location,ye)}}}}b()}function D(){W();for(let w in o){let O=o[w];for(let K in O){let q=O[K];for(let Z in q)p(q[Z].object),delete q[Z];delete O[K]}delete o[w]}}function R(w){if(o[w.id]===void 0)return;let O=o[w.id];for(let K in O){let q=O[K];for(let Z in q)p(q[Z].object),delete q[Z];delete O[K]}delete o[w.id]}function N(w){for(let O in o){let K=o[O];if(K[w.id]===void 0)continue;let q=K[w.id];for(let Z in q)p(q[Z].object),delete q[Z];delete K[w.id]}}function W(){if(T(),c=!0,l===a)return;l=a,d(l.object)}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:W,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:_,disableUnusedAttributes:b}}function Bp(t,n,s){let o;function a(d){o=d}function l(d,p){t.drawArrays(o,d,p),s.update(p,o,1)}function c(d,p,m){if(m===0)return;t.drawArraysInstanced(o,d,p,m),s.update(p,o,m)}function h(d,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,p,0,m);let g=0;for(let y=0;y<m;y++)g+=p[y];s.update(g,o,1)}function u(d,p,m,f){if(m===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<d.length;y++)c(d[y],p[y],f[y]);else{g.multiDrawArraysInstancedWEBGL(o,d,0,p,0,f,0,m);let y=0;for(let v=0;v<m;v++)y+=p[v]*f[v];s.update(y,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hp(t,n,s,o){let a;function l(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let N=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(N){if(N!==1023&&o.convert(N)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(N){let W=N===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(N!==1009&&o.convert(N)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==1015&&!W)return!1;return!0}function u(N){if(N==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";N="mediump"}if(N==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",p=u(d);if(p!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p;let m=s.logarithmicDepthBuffer===!0,f=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:D,maxSamples:R}}function zp(t){let n=this,s=null,o=0,a=!1,l=!1,c=new di,h=new lt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let g=m.length!==0||f||o!==0||a;return a=f,o=m.length,g},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,f){s=p(m,f,0)},this.setState=function(m,f,g){let{clippingPlanes:y,clipIntersection:v,clipShadows:_}=m,x=t.get(m);if(!a||y===null||y.length===0||l&&!_)if(l)p(null);else d();else{let b=l?0:o,M=b*4,E=x.clippingState||null;u.value=E,E=p(y,f,M,g);for(let D=0;D!==M;++D)E[D]=s[D];x.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;n.numPlanes=o,n.numIntersection=0}function p(m,f,g,y){let v=m!==null?m.length:0,_=null;if(v!==0){if(_=u.value,y!==!0||_===null){let x=g+v*4,b=f.matrixWorldInverse;if(h.getNormalMatrix(b),_===null||_.length<x)_=new Float32Array(x);for(let M=0,E=g;M!==v;++M,E+=4)c.copy(m[M]).applyMatrix4(b,h),c.normal.toArray(_,E),_[E+3]=c.constant}u.value=_,u.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,_}}function Gp(t){let n=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Dc(u.height);return d.fromEquirectangularTexture(t,c),n.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function l(){n=new WeakMap}return{get:o,dispose:l}}class js extends va{constructor(t=-1,n=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+n,h=o-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var ds=4,Sl=[0.125,0.215,0.35,0.446,0.526,0.582],Ii=20,Xo=new js,El=new We,qo=null,Yo=0,Ko=0,Jo=!1,Pi=(1+Math.sqrt(5))/2,os=1/Pi,Tl=[new I(-Pi,os,0),new I(Pi,os,0),new I(-os,0,Pi),new I(os,0,Pi),new I(0,Pi,-os),new I(0,Pi,os),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class oa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,o=100){qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qo,Yo,Ko),this._renderer.xr.enabled=Jo,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=Al(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Al(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(a)),this._blurMaterial=Wp(a,t,n)}return o}_compileMaterial(t){let n=new Te(this._lodPlanes[0],t);this._renderer.compile(n,Xo)}_sceneToCubeUV(t,n,s,o){let c=new $t(90,1,n,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:p,toneMapping:m}=d;d.getClearColor(El),d.toneMapping=0,d.autoClear=!1;let f=new un({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Te(new vt,f),y=!1,v=t.background;if(v){if(v.isColor)f.color.copy(v),t.background=null,y=!0}else f.color.copy(El),y=!0;for(let _=0;_<6;_++){let x=_%3;if(x===0)c.up.set(0,h[_],0),c.lookAt(u[_],0,0);else if(x===1)c.up.set(0,0,h[_]),c.lookAt(0,u[_],0);else c.up.set(0,h[_],0),c.lookAt(0,0,u[_]);let b=this._cubeSize;if(Nr(o,x*b,_>2?b:0,b,b),d.setRenderTarget(o),y)d.render(g,c);d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=p,t.background=v}_textureToCubeUV(t,n){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=Rl();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=wl();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new Te(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;Nr(n,0,0,3*h,2*h),s.setRenderTarget(n),s.render(l,Xo)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Tl[(o-a-1)%Tl.length];this._blur(t,a-1,a,l,c)}n.autoClear=s}_blur(t,n,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,n,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,n,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new Te(this._lodPlanes[o],u),m=u.uniforms,f=this._sizeLods[s]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Ii-1),y=a/g,v=isFinite(a)?1+Math.floor(d*y):Ii;if(v>Ii)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ii}`);let _=[],x=0;for(let R=0;R<Ii;++R){let N=R/y,W=Math.exp(-N*N/2);if(_.push(W),R===0)x+=W;else if(R<v)x+=2*W}for(let R=0;R<_.length;R++)_[R]=_[R]/x;if(m.envMap.value=t.texture,m.samples.value=v,m.weights.value=_,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:b}=this;m.dTheta.value=g,m.mipInt.value=b-s;let M=this._sizeLods[o],E=3*M*(o>b-ds?o-b+ds:0),D=4*(this._cubeSize-M);Nr(n,E,D,3*M,2*M),h.setRenderTarget(n),h.render(p,Xo)}}function kp(t){let n=[],s=[],o=[],a=t,l=t-ds+1+Sl.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-ds)u=Sl[c-t+ds-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),p=-d,m=1+d,f=[p,p,m,p,m,m,p,p,m,m,p,m],g=6,y=6,v=3,_=2,x=1,b=new Float32Array(v*y*g),M=new Float32Array(_*y*g),E=new Float32Array(x*y*g);for(let R=0;R<g;R++){let N=R%3*2/3-1,W=R>2?0:-1,T=[N,W,0,N+0.6666666666666666,W,0,N+0.6666666666666666,W+1,0,N,W,0,N+0.6666666666666666,W+1,0,N,W+1,0];b.set(T,v*y*R),M.set(f,_*y*R);let w=[R,R,R,R,R,R];E.set(w,x*y*R)}let D=new Ut;if(D.setAttribute("position",new Bt(b,v)),D.setAttribute("uv",new Bt(M,_)),D.setAttribute("faceIndex",new Bt(E,x)),n.push(D),a>ds)a--}return{lodPlanes:n,sizeLods:s,sigmas:o}}function Al(t,n,s){let o=new pi(t,n,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Nr(t,n,s,o,a){t.viewport.set(n,s,o,a),t.scissor.set(n,s,o,a)}function Wp(t,n,s){let o=new Float32Array(Ii),a=new I(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ba(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wl(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ba(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rl(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ba(){return`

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
	`}function Vp(t){let n=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let m=n.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(s===null)s=new oa(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let g=h.image;if(d&&g&&g.height>0||p&&g&&a(g)){if(s===null)s=new oa(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let p=0;p<d;p++)if(h[p]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=n.get(u);if(d!==void 0)n.delete(u),d.dispose()}function c(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function Xp(t){let n={};function s(o){if(n[o]!==void 0)return n[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return n[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Bs("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function qp(t,n,s,o){let a={},l=new WeakMap;function c(m){let f=m.target;if(f.index!==null)n.remove(f.index);for(let y in f.attributes)n.remove(f.attributes[y]);for(let y in f.morphAttributes){let v=f.morphAttributes[y];for(let _=0,x=v.length;_<x;_++)n.remove(v[_])}f.removeEventListener("dispose",c),delete a[f.id];let g=l.get(f);if(g)n.remove(g),l.delete(f);if(o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;s.memory.geometries--}function h(m,f){if(a[f.id]===!0)return f;return f.addEventListener("dispose",c),a[f.id]=!0,s.memory.geometries++,f}function u(m){let f=m.attributes;for(let y in f)n.update(f[y],t.ARRAY_BUFFER);let g=m.morphAttributes;for(let y in g){let v=g[y];for(let _=0,x=v.length;_<x;_++)n.update(v[_],t.ARRAY_BUFFER)}}function d(m){let f=[],g=m.index,y=m.attributes.position,v=0;if(g!==null){let b=g.array;v=g.version;for(let M=0,E=b.length;M<E;M+=3){let D=b[M+0],R=b[M+1],N=b[M+2];f.push(D,R,R,N,N,D)}}else if(y!==void 0){let b=y.array;v=y.version;for(let M=0,E=b.length/3-1;M<E;M+=3){let D=M+0,R=M+1,N=M+2;f.push(D,R,R,N,N,D)}}else return;let _=new((Cc(f))?ya:xa)(f,1);_.version=v;let x=l.get(m);if(x)n.remove(x);l.set(m,_)}function p(m){let f=l.get(m);if(f){let g=m.index;if(g!==null){if(f.version<g.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function Yp(t,n,s){let o;function a(f){o=f}let l,c;function h(f){l=f.type,c=f.bytesPerElement}function u(f,g){t.drawElements(o,g,l,f*c),s.update(g,o,1)}function d(f,g,y){if(y===0)return;t.drawElementsInstanced(o,g,l,f*c,y),s.update(g,o,y)}function p(f,g,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,g,0,l,f,0,y);let _=0;for(let x=0;x<y;x++)_+=g[x];s.update(_,o,1)}function m(f,g,y,v){if(y===0)return;let _=n.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<f.length;x++)d(f[x]/c,g[x],v[x]);else{_.multiDrawElementsInstancedWEBGL(o,g,0,l,f,0,v,0,y);let x=0;for(let b=0;b<y;b++)x+=g[b]*v[b];s.update(x,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Kp(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Jp(t,n,s){let o=new WeakMap,a=new St;function l(c,h,u){let d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,f=o.get(h);if(f===void 0||f.count!==m){let T=function(){N.dispose(),o.delete(h),h.removeEventListener("dispose",T)};if(f!==void 0)f.texture.dispose();let g=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],M=0;if(g===!0)M=1;if(y===!0)M=2;if(v===!0)M=3;let E=h.attributes.position.count*M,D=1;if(E>n.maxTextureSize)D=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize;let R=new Float32Array(E*D*4*m),N=new ga(R,E,D,m);N.type=1015,N.needsUpdate=!0;let W=M*4;for(let w=0;w<m;w++){let O=_[w],K=x[w],q=b[w],Z=E*D*4*w;for(let ne=0;ne<O.count;ne++){let Q=ne*W;if(g===!0)a.fromBufferAttribute(O,ne),R[Z+Q+0]=a.x,R[Z+Q+1]=a.y,R[Z+Q+2]=a.z,R[Z+Q+3]=0;if(y===!0)a.fromBufferAttribute(K,ne),R[Z+Q+4]=a.x,R[Z+Q+5]=a.y,R[Z+Q+6]=a.z,R[Z+Q+7]=0;if(v===!0)a.fromBufferAttribute(q,ne),R[Z+Q+8]=a.x,R[Z+Q+9]=a.y,R[Z+Q+10]=a.z,R[Z+Q+11]=q.itemSize===4?a.w:1}}f={count:m,texture:N,size:new le(E,D)},o.set(h,f),h.addEventListener("dispose",T)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let g=0;for(let v=0;v<d.length;v++)g+=d[v];let y=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(t,"morphTargetBaseInfluence",y),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",f.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:l}}function $p(t,n,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,p=u.geometry,m=n.get(u,p);if(a.get(m)!==d)n.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let f=u.skeleton;if(a.get(f)!==d)f.update(),a.set(f,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class Sa extends Xt{constructor(t,n,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var Bc=new Xt,Cl=new Sa(1,1),Hc=new ga,zc=new Lc,Gc=new Ma,Pl=[],Il=[],Ll=new Float32Array(16),Fl=new Float32Array(9),Nl=new Float32Array(4);function ys(t,n,s){let o=t[0];if(o<=0||o>0)return t;let a=n*s,l=Pl[a];if(l===void 0)l=new Float32Array(a),Pl[a]=l;if(n!==0){o.toArray(l,0);for(let c=1,h=0;c!==n;++c)h+=s,t[c].toArray(l,h)}return l}function Zt(t,n){if(t.length!==n.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==n[s])return!1;return!0}function jt(t,n){for(let s=0,o=n.length;s<o;s++)t[s]=n[s]}function io(t,n){let s=Il[n];if(s===void 0)s=new Int32Array(n),Il[n]=s;for(let o=0;o!==n;++o)s[o]=t.allocateTextureUnit();return s}function Zp(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function jp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2fv(this.addr,n),jt(s,n)}}function Qp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if(Zt(s,n))return;t.uniform3fv(this.addr,n),jt(s,n)}}function em(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4fv(this.addr,n),jt(s,n)}}function tm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),jt(s,n)}else{if(Zt(s,o))return;Nl.set(o),t.uniformMatrix2fv(this.addr,!1,Nl),jt(s,o)}}function nm(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),jt(s,n)}else{if(Zt(s,o))return;Fl.set(o),t.uniformMatrix3fv(this.addr,!1,Fl),jt(s,o)}}function im(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),jt(s,n)}else{if(Zt(s,o))return;Ll.set(o),t.uniformMatrix4fv(this.addr,!1,Ll),jt(s,o)}}function sm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function rm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2iv(this.addr,n),jt(s,n)}}function om(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Zt(s,n))return;t.uniform3iv(this.addr,n),jt(s,n)}}function am(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4iv(this.addr,n),jt(s,n)}}function lm(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function cm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2uiv(this.addr,n),jt(s,n)}}function hm(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Zt(s,n))return;t.uniform3uiv(this.addr,n),jt(s,n)}}function um(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4uiv(this.addr,n),jt(s,n)}}function dm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Cl.compareFunction=515,l=Cl;else l=Bc;s.setTexture2D(n||l,a)}function fm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(n||zc,a)}function pm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(n||Gc,a)}function mm(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(n||Hc,a)}function gm(t){switch(t){case 5126:return Zp;case 35664:return jp;case 35665:return Qp;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return om;case 35669:case 35673:return am;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}function _m(t,n){t.uniform1fv(this.addr,n)}function xm(t,n){let s=ys(n,this.size,2);t.uniform2fv(this.addr,s)}function ym(t,n){let s=ys(n,this.size,3);t.uniform3fv(this.addr,s)}function vm(t,n){let s=ys(n,this.size,4);t.uniform4fv(this.addr,s)}function Mm(t,n){let s=ys(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function bm(t,n){let s=ys(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Sm(t,n){let s=ys(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Em(t,n){t.uniform1iv(this.addr,n)}function Tm(t,n){t.uniform2iv(this.addr,n)}function Am(t,n){t.uniform3iv(this.addr,n)}function wm(t,n){t.uniform4iv(this.addr,n)}function Rm(t,n){t.uniform1uiv(this.addr,n)}function Cm(t,n){t.uniform2uiv(this.addr,n)}function Pm(t,n){t.uniform3uiv(this.addr,n)}function Im(t,n){t.uniform4uiv(this.addr,n)}function Lm(t,n,s){let o=this.cache,a=n.length,l=io(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),jt(o,l);for(let c=0;c!==a;++c)s.setTexture2D(n[c]||Bc,l[c])}function Fm(t,n,s){let o=this.cache,a=n.length,l=io(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),jt(o,l);for(let c=0;c!==a;++c)s.setTexture3D(n[c]||zc,l[c])}function Nm(t,n,s){let o=this.cache,a=n.length,l=io(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),jt(o,l);for(let c=0;c!==a;++c)s.setTextureCube(n[c]||Gc,l[c])}function Om(t,n,s){let o=this.cache,a=n.length,l=io(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),jt(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(n[c]||Hc,l[c])}function Dm(t){switch(t){case 5126:return _m;case 35664:return xm;case 35665:return ym;case 35666:return vm;case 35674:return Mm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return wm;case 5125:return Rm;case 36294:return Cm;case 36295:return Pm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Om}}class kc{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=gm(n.type)}}class Wc{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Dm(n.type)}}class Vc{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,n[c.id],s)}}}var $o=/(\w+)(\])?(\[|\.)?/g;function Ol(t,n){t.seq.push(n),t.map[n.id]=n}function Um(t,n,s){let o=t.name,a=o.length;$o.lastIndex=0;while(!0){let l=$o.exec(o),c=$o.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){Ol(s,d===void 0?new kc(h,t,n):new Wc(h,t,n));break}else{let m=s.map[h];if(m===void 0)m=new Vc(h),Ol(s,m);s=m}}}class ks{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);Um(a,l,this)}}setValue(t,n,s,o){let a=this.map[n];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,n,s){let o=n[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,n,s,o){for(let a=0,l=n.length;a!==l;++a){let c=n[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,n){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in n)s.push(l)}return s}}function Dl(t,n,s){let o=t.createShader(n);return t.shaderSource(o,s),t.compileShader(o),o}var Bm=37297,Hm=0;function zm(t,n){let s=t.split(`
`),o=[],a=Math.max(n-6,0),l=Math.min(n+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===n?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var Ul=new lt;function Gm(t){gt._getMatrix(Ul,gt.workingColorSpace,t);let n=`mat3( ${Ul.elements.map((s)=>s.toFixed(4))} )`;switch(gt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function Bl(t,n,s){let o=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+zm(t.getShaderSource(n),c)}else return a}function km(t,n){let s=Gm(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Wm(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Or=new I;function Vm(){gt.getLuminanceCoefficients(Or);let t=Or.x.toFixed(4),n=Or.y.toFixed(4),s=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Xm(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function qm(t){let n=[];for(let s in t){let o=t[s];if(o===!1)continue;n.push("#define "+s+" "+o)}return n.join(`
`)}function Ym(t,n){let s={},o=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(n,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(n,c),locationSize:h}}return s}function Hs(t){return t!==""}function Hl(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function zl(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(t){return t.replace(Km,$m)}var Jm=new Map;function $m(t,n){let s=ut[n];if(s===void 0){let o=Jm.get(n);if(o!==void 0)s=ut[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw Error("Can not resolve #include <"+n+">")}return aa(s)}var Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(t){return t.replace(Zm,jm)}function jm(t,n,s,o){let a="";for(let l=parseInt(n);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function kl(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function Qm(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function eg(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function tg(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function ng(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function ig(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function sg(t,n,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=Qm(s),d=eg(s),p=tg(s),m=ng(s),f=ig(s),g=Xm(s),y=qm(l),v=a.createProgram(),_,x,b=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(Hs).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y].filter(Hs).join(`
`),x.length>0)x+=`
`}else _=[kl(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),x=[kl(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,y,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+p:"",s.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?ut.tonemapping_pars_fragment:"",s.toneMapping!==0?Wm("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,km("linearToOutputTexel",s.outputColorSpace),Vm(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(Hs).join(`
`);if(c=aa(c),c=Hl(c,s),c=zl(c,s),h=aa(h),h=Hl(h,s),h=zl(h,s),c=Gl(c),h=Gl(h),s.isRawShaderMaterial!==!0)b=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let M=b+_+c,E=b+x+h,D=Dl(a,a.VERTEX_SHADER,M),R=Dl(a,a.FRAGMENT_SHADER,E);if(a.attachShader(v,D),a.attachShader(v,R),s.index0AttributeName!==void 0)a.bindAttribLocation(v,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(v,0,"position");a.linkProgram(v);function N(O){if(t.debug.checkShaderErrors){let K=a.getProgramInfoLog(v).trim(),q=a.getShaderInfoLog(D).trim(),Z=a.getShaderInfoLog(R).trim(),ne=!0,Q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(ne=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,v,D,R);else{let he=Bl(a,D,"vertex"),J=Bl(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+K+`
`+he+`
`+J)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(q===""||Z==="")Q=!1;if(Q)O.diagnostics={runnable:ne,programLog:K,vertexShader:{log:q,prefix:_},fragmentShader:{log:Z,prefix:x}}}a.deleteShader(D),a.deleteShader(R),W=new ks(a,v),T=Ym(a,v)}let W;this.getUniforms=function(){if(W===void 0)N(this);return W};let T;this.getAttributes=function(){if(T===void 0)N(this);return T};let w=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=a.getProgramParameter(v,Bm);return w},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Hm++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=R,this}var rg=0;class Xc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,o=this._getShaderStage(n),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new qc(t),n.set(t,s);return s}}class qc{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}}function og(t,n,s,o,a,l,c){let h=new _a,u=new Xc,d=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:f,precision:g}=a,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){if(d.add(T),T===0)return"uv";return`uv${T}`}function _(T,w,O,K,q){let Z=K.fog,ne=q.geometry,Q=T.isMeshStandardMaterial?K.environment:null,he=(T.isMeshStandardMaterial?s:n).get(T.envMap||Q),J=!!he&&he.mapping===306?he.image.height:null,be=y[T.type];if(T.precision!==null){if(g=a.getMaxPrecision(T.precision),g!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead.")}let ye=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ye=ye!==void 0?ye.length:0,Qe=0;if(ne.morphAttributes.position!==void 0)Qe=1;if(ne.morphAttributes.normal!==void 0)Qe=2;if(ne.morphAttributes.color!==void 0)Qe=3;let U,X,xe,ue;if(be){let Mt=Gn[be];U=Mt.vertexShader,X=Mt.fragmentShader}else U=T.vertexShader,X=T.fragmentShader,u.update(T),xe=u.getVertexShaderID(T),ue=u.getFragmentShaderID(T);let fe=t.getRenderTarget(),Be=t.state.buffers.depth.getReversed(),Xe=q.isInstancedMesh===!0,De=q.isBatchedMesh===!0,j=!!T.map,ge=!!T.matcap,L=!!he,Ce=!!T.aoMap,de=!!T.lightMap,Ue=!!T.bumpMap,ce=!!T.normalMap,Ke=!!T.displacementMap,ve=!!T.emissiveMap,Ie=!!T.metalnessMap,P=!!T.roughnessMap,S=T.anisotropy>0,k=T.clearcoat>0,ie=T.dispersion>0,oe=T.iridescence>0,te=T.sheen>0,qe=T.transmission>0,Se=S&&!!T.anisotropyMap,Me=k&&!!T.clearcoatMap,et=k&&!!T.clearcoatNormalMap,_e=k&&!!T.clearcoatRoughnessMap,Le=oe&&!!T.iridescenceMap,ct=oe&&!!T.iridescenceThicknessMap,$e=te&&!!T.sheenColorMap,Ne=te&&!!T.sheenRoughnessMap,rt=!!T.specularMap,at=!!T.specularColorMap,Ft=!!T.specularIntensityMap,H=qe&&!!T.transmissionMap,pe=qe&&!!T.thicknessMap,ee=!!T.gradientMap,se=!!T.alphaMap,Ae=T.alphaTest>0,Re=!!T.alphaHash,ot=!!T.extensions,Ht=0;if(T.toneMapped){if(fe===null||fe.isXRRenderTarget===!0)Ht=t.toneMapping}let qt={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:U,fragmentShader:X,defines:T.defines,customVertexShaderID:xe,customFragmentShaderID:ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:De,batchingColor:De&&q._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&q.instanceColor!==null,instancingMorph:Xe&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!T.alphaToCoverage,map:j,matcap:ge,envMap:L,envMapMode:L&&he.mapping,envMapCubeUVHeight:J,aoMap:Ce,lightMap:de,bumpMap:Ue,normalMap:ce,displacementMap:f&&Ke,emissiveMap:ve,normalMapObjectSpace:ce&&T.normalMapType===1,normalMapTangentSpace:ce&&T.normalMapType===0,metalnessMap:Ie,roughnessMap:P,anisotropy:S,anisotropyMap:Se,clearcoat:k,clearcoatMap:Me,clearcoatNormalMap:et,clearcoatRoughnessMap:_e,dispersion:ie,iridescence:oe,iridescenceMap:Le,iridescenceThicknessMap:ct,sheen:te,sheenColorMap:$e,sheenRoughnessMap:Ne,specularMap:rt,specularColorMap:at,specularIntensityMap:Ft,transmission:qe,transmissionMap:H,thicknessMap:pe,gradientMap:ee,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:se,alphaTest:Ae,alphaHash:Re,combine:T.combine,mapUv:j&&v(T.map.channel),aoMapUv:Ce&&v(T.aoMap.channel),lightMapUv:de&&v(T.lightMap.channel),bumpMapUv:Ue&&v(T.bumpMap.channel),normalMapUv:ce&&v(T.normalMap.channel),displacementMapUv:Ke&&v(T.displacementMap.channel),emissiveMapUv:ve&&v(T.emissiveMap.channel),metalnessMapUv:Ie&&v(T.metalnessMap.channel),roughnessMapUv:P&&v(T.roughnessMap.channel),anisotropyMapUv:Se&&v(T.anisotropyMap.channel),clearcoatMapUv:Me&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(T.sheenRoughnessMap.channel),specularMapUv:rt&&v(T.specularMap.channel),specularColorMapUv:at&&v(T.specularColorMap.channel),specularIntensityMapUv:Ft&&v(T.specularIntensityMap.channel),transmissionMapUv:H&&v(T.transmissionMap.channel),thicknessMapUv:pe&&v(T.thicknessMap.channel),alphaMapUv:se&&v(T.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(ce||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ne.attributes.uv&&(j||se),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Be,skinning:q.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ye,morphTextureStride:Qe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&O.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ht,decodeVideoTexture:j&&T.map.isVideoTexture===!0&&gt.getTransfer(T.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&gt.getTransfer(T.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ot&&T.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&T.extensions.multiDraw===!0||De)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qt.vertexUv1s=d.has(1),qt.vertexUv2s=d.has(2),qt.vertexUv3s=d.has(3),d.clear(),qt}function x(T){let w=[];if(T.shaderID)w.push(T.shaderID);else w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let O in T.defines)w.push(O),w.push(T.defines[O]);if(T.isRawShaderMaterial===!1)b(w,T),M(w,T),w.push(t.outputColorSpace);return w.push(T.customProgramCacheKey),w.join()}function b(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function M(T,w){if(h.disableAll(),w.supportsVertexTextures)h.enable(0);if(w.instancing)h.enable(1);if(w.instancingColor)h.enable(2);if(w.instancingMorph)h.enable(3);if(w.matcap)h.enable(4);if(w.envMap)h.enable(5);if(w.normalMapObjectSpace)h.enable(6);if(w.normalMapTangentSpace)h.enable(7);if(w.clearcoat)h.enable(8);if(w.iridescence)h.enable(9);if(w.alphaTest)h.enable(10);if(w.vertexColors)h.enable(11);if(w.vertexAlphas)h.enable(12);if(w.vertexUv1s)h.enable(13);if(w.vertexUv2s)h.enable(14);if(w.vertexUv3s)h.enable(15);if(w.vertexTangents)h.enable(16);if(w.anisotropy)h.enable(17);if(w.alphaHash)h.enable(18);if(w.batching)h.enable(19);if(w.dispersion)h.enable(20);if(w.batchingColor)h.enable(21);if(T.push(h.mask),h.disableAll(),w.fog)h.enable(0);if(w.useFog)h.enable(1);if(w.flatShading)h.enable(2);if(w.logarithmicDepthBuffer)h.enable(3);if(w.reverseDepthBuffer)h.enable(4);if(w.skinning)h.enable(5);if(w.morphTargets)h.enable(6);if(w.morphNormals)h.enable(7);if(w.morphColors)h.enable(8);if(w.premultipliedAlpha)h.enable(9);if(w.shadowMapEnabled)h.enable(10);if(w.doubleSided)h.enable(11);if(w.flipSided)h.enable(12);if(w.useDepthPacking)h.enable(13);if(w.dithering)h.enable(14);if(w.transmission)h.enable(15);if(w.sheen)h.enable(16);if(w.opaque)h.enable(17);if(w.pointsUvs)h.enable(18);if(w.decodeVideoTexture)h.enable(19);if(w.decodeVideoTextureEmissive)h.enable(20);if(w.alphaToCoverage)h.enable(21);T.push(h.mask)}function E(T){let w=y[T.type],O;if(w){let K=Gn[w];O=Ju.clone(K.uniforms)}else O=T.uniforms;return O}function D(T,w){let O;for(let K=0,q=p.length;K<q;K++){let Z=p[K];if(Z.cacheKey===w){O=Z,++O.usedTimes;break}}if(O===void 0)O=new sg(t,w,T,l),p.push(O);return O}function R(T){if(--T.usedTimes===0){let w=p.indexOf(T);p[w]=p[p.length-1],p.pop(),T.destroy()}}function N(T){u.remove(T)}function W(){u.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:E,acquireProgram:D,releaseProgram:R,releaseShaderCache:N,programs:p,dispose:W}}function ag(){let t=new WeakMap;function n(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:n,get:s,remove:o,update:a,dispose:l}}function lg(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function Wl(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function Vl(){let t=[],n=0,s=[],o=[],a=[];function l(){n=0,s.length=0,o.length=0,a.length=0}function c(m,f,g,y,v,_){let x=t[n];if(x===void 0)x={id:m.id,object:m,geometry:f,material:g,groupOrder:y,renderOrder:m.renderOrder,z:v,group:_},t[n]=x;else x.id=m.id,x.object=m,x.geometry=f,x.material=g,x.groupOrder=y,x.renderOrder=m.renderOrder,x.z=v,x.group=_;return n++,x}function h(m,f,g,y,v,_){let x=c(m,f,g,y,v,_);if(g.transmission>0)o.push(x);else if(g.transparent===!0)a.push(x);else s.push(x)}function u(m,f,g,y,v,_){let x=c(m,f,g,y,v,_);if(g.transmission>0)o.unshift(x);else if(g.transparent===!0)a.unshift(x);else s.unshift(x)}function d(m,f){if(s.length>1)s.sort(m||lg);if(o.length>1)o.sort(f||Wl);if(a.length>1)a.sort(f||Wl)}function p(){for(let m=n,f=t.length;m<f;m++){let g=t[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:p,sort:d}}function cg(){let t=new WeakMap;function n(o,a){let l=t.get(o),c;if(l===void 0)c=new Vl,t.set(o,[c]);else if(a>=l.length)c=new Vl,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:n,dispose:s}}function hg(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new I,color:new We};break;case"SpotLight":s={position:new I,direction:new I,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new I,color:new We,distance:0,decay:0};break;case"HemisphereLight":s={direction:new I,skyColor:new We,groundColor:new We};break;case"RectAreaLight":s={color:new We,position:new I,halfWidth:new I,halfHeight:new I};break}return t[n.id]=s,s}}}function ug(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var dg=0;function fg(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function pg(t){let n=new hg,s=ug(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new I);let a=new I,l=new nt,c=new nt;function h(d){let p=0,m=0,f=0;for(let T=0;T<9;T++)o.probe[T].set(0,0,0);let g=0,y=0,v=0,_=0,x=0,b=0,M=0,E=0,D=0,R=0,N=0;d.sort(fg);for(let T=0,w=d.length;T<w;T++){let O=d[T],{color:K,intensity:q,distance:Z}=O,ne=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)p+=K.r*q,m+=K.g*q,f+=K.b*q;else if(O.isLightProbe){for(let Q=0;Q<9;Q++)o.probe[Q].addScaledVector(O.sh.coefficients[Q],q);N++}else if(O.isDirectionalLight){let Q=n.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let he=O.shadow,J=s.get(O);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,o.directionalShadow[g]=J,o.directionalShadowMap[g]=ne,o.directionalShadowMatrix[g]=O.shadow.matrix,b++}o.directional[g]=Q,g++}else if(O.isSpotLight){let Q=n.get(O);Q.position.setFromMatrixPosition(O.matrixWorld),Q.color.copy(K).multiplyScalar(q),Q.distance=Z,Q.coneCos=Math.cos(O.angle),Q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Q.decay=O.decay,o.spot[v]=Q;let he=O.shadow;if(O.map){if(o.spotLightMap[D]=O.map,D++,he.updateMatrices(O),O.castShadow)R++}if(o.spotLightMatrix[v]=he.matrix,O.castShadow){let J=s.get(O);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,o.spotShadow[v]=J,o.spotShadowMap[v]=ne,E++}v++}else if(O.isRectAreaLight){let Q=n.get(O);Q.color.copy(K).multiplyScalar(q),Q.halfWidth.set(O.width*0.5,0,0),Q.halfHeight.set(0,O.height*0.5,0),o.rectArea[_]=Q,_++}else if(O.isPointLight){let Q=n.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),Q.distance=O.distance,Q.decay=O.decay,O.castShadow){let he=O.shadow,J=s.get(O);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,J.shadowCameraNear=he.camera.near,J.shadowCameraFar=he.camera.far,o.pointShadow[y]=J,o.pointShadowMap[y]=ne,o.pointShadowMatrix[y]=O.shadow.matrix,M++}o.point[y]=Q,y++}else if(O.isHemisphereLight){let Q=n.get(O);Q.skyColor.copy(O.color).multiplyScalar(q),Q.groundColor.copy(O.groundColor).multiplyScalar(q),o.hemi[x]=Q,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=Ee.LTC_FLOAT_1,o.rectAreaLTC2=Ee.LTC_FLOAT_2;else o.rectAreaLTC1=Ee.LTC_HALF_1,o.rectAreaLTC2=Ee.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=m,o.ambient[2]=f;let W=o.hash;if(W.directionalLength!==g||W.pointLength!==y||W.spotLength!==v||W.rectAreaLength!==_||W.hemiLength!==x||W.numDirectionalShadows!==b||W.numPointShadows!==M||W.numSpotShadows!==E||W.numSpotMaps!==D||W.numLightProbes!==N)o.directional.length=g,o.spot.length=v,o.rectArea.length=_,o.point.length=y,o.hemi.length=x,o.directionalShadow.length=b,o.directionalShadowMap.length=b,o.pointShadow.length=M,o.pointShadowMap.length=M,o.spotShadow.length=E,o.spotShadowMap.length=E,o.directionalShadowMatrix.length=b,o.pointShadowMatrix.length=M,o.spotLightMatrix.length=E+D-R,o.spotLightMap.length=D,o.numSpotLightShadowsWithMaps=R,o.numLightProbes=N,W.directionalLength=g,W.pointLength=y,W.spotLength=v,W.rectAreaLength=_,W.hemiLength=x,W.numDirectionalShadows=b,W.numPointShadows=M,W.numSpotShadows=E,W.numSpotMaps=D,W.numLightProbes=N,o.version=dg++}function u(d,p){let m=0,f=0,g=0,y=0,v=0,_=p.matrixWorldInverse;for(let x=0,b=d.length;x<b;x++){let M=d[x];if(M.isDirectionalLight){let E=o.directional[m];E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(_),m++}else if(M.isSpotLight){let E=o.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let E=o.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),c.identity(),l.copy(M.matrixWorld),l.premultiply(_),c.extractRotation(l),E.halfWidth.set(M.width*0.5,0,0),E.halfHeight.set(0,M.height*0.5,0),E.halfWidth.applyMatrix4(c),E.halfHeight.applyMatrix4(c),y++}else if(M.isPointLight){let E=o.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let E=o.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(_),v++}}}return{setup:h,setupView:u,state:o}}function Xl(t){let n=new pg(t),s=[],o=[];function a(p){d.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function c(p){o.push(p)}function h(){n.setup(s)}function u(p){n.setupView(s,p)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function mg(t){let n=new WeakMap;function s(a,l=0){let c=n.get(a),h;if(c===void 0)h=new Xl(t),n.set(a,[h]);else if(l>=c.length)h=new Xl(t),c.push(h);else h=c[l];return h}function o(){n=new WeakMap}return{get:s,dispose:o}}class Yc extends yn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kc extends yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function xg(t,n,s){let o=new no,a=new le,l=new le,c=new St,h=new Yc({depthPacking:3201}),u=new Kc,d={},p=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:gg,fragmentShader:_g}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new Ut;y.setAttribute("position",new Bt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Te(y,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(R,N,W){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(R.length===0)return;let T=t.getRenderTarget(),w=t.getActiveCubeFace(),O=t.getActiveMipmapLevel(),K=t.state;K.setBlending(0),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let q=x!==3&&this.type===3,Z=x===3&&this.type!==3;for(let ne=0,Q=R.length;ne<Q;ne++){let he=R[ne],J=he.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;a.copy(J.mapSize);let be=J.getFrameExtents();if(a.multiply(be),l.copy(J.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/be.x),a.x=l.x*be.x,J.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/be.y),a.y=l.y*be.y,J.mapSize.y=l.y}if(J.map===null||q===!0||Z===!0){let Ye=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(J.map!==null)J.map.dispose();J.map=new pi(a.x,a.y,Ye),J.map.texture.name=he.name+".shadowMap",J.camera.updateProjectionMatrix()}t.setRenderTarget(J.map),t.clear();let ye=J.getViewportCount();for(let Ye=0;Ye<ye;Ye++){let Qe=J.getViewport(Ye);c.set(l.x*Qe.x,l.y*Qe.y,l.x*Qe.z,l.y*Qe.w),K.viewport(c),J.updateMatrices(he,Ye),o=J.getFrustum(),E(N,W,J.camera,he,this.type)}if(J.isPointLightShadow!==!0&&this.type===3)b(J,W);J.needsUpdate=!1}x=this.type,_.needsUpdate=!1,t.setRenderTarget(T,w,O)};function b(R,N){let W=n.update(v);if(f.defines.VSM_SAMPLES!==R.blurSamples)f.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new pi(a.x,a.y);f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(N,null,W,f,v,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(N,null,W,g,v,null)}function M(R,N,W,T){let w=null,O=W.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)w=O;else if(w=W.isPointLight===!0?u:h,t.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let K=w.uuid,q=N.uuid,Z=d[K];if(Z===void 0)Z={},d[K]=Z;let ne=Z[q];if(ne===void 0)ne=w.clone(),Z[q]=ne,N.addEventListener("dispose",D);w=ne}if(w.visible=N.visible,w.wireframe=N.wireframe,T===3)w.side=N.shadowSide!==null?N.shadowSide:N.side;else w.side=N.shadowSide!==null?N.shadowSide:m[N.side];if(w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let K=t.properties.get(w);K.light=W}return w}function E(R,N,W,T,w){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&w===3)&&(!R.frustumCulled||o.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld);let q=n.update(R),Z=R.material;if(Array.isArray(Z)){let ne=q.groups;for(let Q=0,he=ne.length;Q<he;Q++){let J=ne[Q],be=Z[J.materialIndex];if(be&&be.visible){let ye=M(R,be,T,w);R.onBeforeShadow(t,R,N,W,q,ye,J),t.renderBufferDirect(W,null,q,ye,R,J),R.onAfterShadow(t,R,N,W,q,ye,J)}}}else if(Z.visible){let ne=M(R,Z,T,w);R.onBeforeShadow(t,R,N,W,q,ne,null),t.renderBufferDirect(W,null,q,ne,R,null),R.onAfterShadow(t,R,N,W,q,ne,null)}}}let K=R.children;for(let q=0,Z=K.length;q<Z;q++)E(K[q],N,W,T,w)}function D(R){R.target.removeEventListener("dispose",D);for(let W in d){let T=d[W],w=R.target.uuid;if(w in T)T[w].dispose(),delete T[w]}}}var yg={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function vg(t,n){function s(){let H=!1,pe=new St,ee=null,se=new St(0,0,0,0);return{setMask:function(Ae){if(ee!==Ae&&!H)t.colorMask(Ae,Ae,Ae,Ae),ee=Ae},setLocked:function(Ae){H=Ae},setClear:function(Ae,Re,ot,Ht,qt){if(qt===!0)Ae*=Ht,Re*=Ht,ot*=Ht;if(pe.set(Ae,Re,ot,Ht),se.equals(pe)===!1)t.clearColor(Ae,Re,ot,Ht),se.copy(pe)},reset:function(){H=!1,ee=null,se.set(-1,0,0,0)}}}function o(){let H=!1,pe=!1,ee=null,se=null,Ae=null;return{setReversed:function(Re){if(pe!==Re){let ot=n.get("EXT_clip_control");if(pe)ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT);else ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);let Ht=Ae;Ae=null,this.setClear(Ht)}pe=Re},getReversed:function(){return pe},setTest:function(Re){if(Re)fe(t.DEPTH_TEST);else Be(t.DEPTH_TEST)},setMask:function(Re){if(ee!==Re&&!H)t.depthMask(Re),ee=Re},setFunc:function(Re){if(pe)Re=yg[Re];if(se!==Re){switch(Re){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}se=Re}},setLocked:function(Re){H=Re},setClear:function(Re){if(Ae!==Re){if(pe)Re=1-Re;t.clearDepth(Re),Ae=Re}},reset:function(){H=!1,ee=null,se=null,Ae=null,pe=!1}}}function a(){let H=!1,pe=null,ee=null,se=null,Ae=null,Re=null,ot=null,Ht=null,qt=null;return{setTest:function(Mt){if(!H)if(Mt)fe(t.STENCIL_TEST);else Be(t.STENCIL_TEST)},setMask:function(Mt){if(pe!==Mt&&!H)t.stencilMask(Mt),pe=Mt},setFunc:function(Mt,ln,fn){if(ee!==Mt||se!==ln||Ae!==fn)t.stencilFunc(Mt,ln,fn),ee=Mt,se=ln,Ae=fn},setOp:function(Mt,ln,fn){if(Re!==Mt||ot!==ln||Ht!==fn)t.stencilOp(Mt,ln,fn),Re=Mt,ot=ln,Ht=fn},setLocked:function(Mt){H=Mt},setClear:function(Mt){if(qt!==Mt)t.clearStencil(Mt),qt=Mt},reset:function(){H=!1,pe=null,ee=null,se=null,Ae=null,Re=null,ot=null,Ht=null,qt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,p={},m={},f=new WeakMap,g=[],y=null,v=!1,_=null,x=null,b=null,M=null,E=null,D=null,R=null,N=new We(0,0,0),W=0,T=!1,w=null,O=null,K=null,q=null,Z=null,ne=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,he=0,J=t.getParameter(t.VERSION);if(J.indexOf("WebGL")!==-1)he=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=he>=1;else if(J.indexOf("OpenGL ES")!==-1)he=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=he>=2;let be=null,ye={},Ye=t.getParameter(t.SCISSOR_BOX),Qe=t.getParameter(t.VIEWPORT),U=new St().fromArray(Ye),X=new St().fromArray(Qe);function xe(H,pe,ee,se){let Ae=new Uint8Array(4),Re=t.createTexture();t.bindTexture(H,Re),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ot=0;ot<ee;ot++)if(H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY)t.texImage3D(pe,0,t.RGBA,1,1,se,0,t.RGBA,t.UNSIGNED_BYTE,Ae);else t.texImage2D(pe+ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ae);return Re}let ue={};ue[t.TEXTURE_2D]=xe(t.TEXTURE_2D,t.TEXTURE_2D,1),ue[t.TEXTURE_CUBE_MAP]=xe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[t.TEXTURE_2D_ARRAY]=xe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ue[t.TEXTURE_3D]=xe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),fe(t.DEPTH_TEST),c.setFunc(3),Ue(!1),ce(1),fe(t.CULL_FACE),Ce(0);function fe(H){if(p[H]!==!0)t.enable(H),p[H]=!0}function Be(H){if(p[H]!==!1)t.disable(H),p[H]=!1}function Xe(H,pe){if(m[H]!==pe){if(t.bindFramebuffer(H,pe),m[H]=pe,H===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=pe;if(H===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function De(H,pe){let ee=g,se=!1;if(H){if(ee=f.get(pe),ee===void 0)ee=[],f.set(pe,ee);let Ae=H.textures;if(ee.length!==Ae.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let Re=0,ot=Ae.length;Re<ot;Re++)ee[Re]=t.COLOR_ATTACHMENT0+Re;ee.length=Ae.length,se=!0}}else if(ee[0]!==t.BACK)ee[0]=t.BACK,se=!0;if(se)t.drawBuffers(ee)}function j(H){if(y!==H)return t.useProgram(H),y=H,!0;return!1}let ge={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};ge[103]=t.MIN,ge[104]=t.MAX;let L={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Ce(H,pe,ee,se,Ae,Re,ot,Ht,qt,Mt){if(H===0){if(v===!0)Be(t.BLEND),v=!1;return}if(v===!1)fe(t.BLEND),v=!0;if(H!==5){if(H!==_||Mt!==T){if(x!==100||E!==100)t.blendEquation(t.FUNC_ADD),x=100,E=100;if(Mt)switch(H){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,M=null,D=null,R=null,N.set(0,0,0),W=0,_=H,T=Mt}return}if(Ae=Ae||pe,Re=Re||ee,ot=ot||se,pe!==x||Ae!==E)t.blendEquationSeparate(ge[pe],ge[Ae]),x=pe,E=Ae;if(ee!==b||se!==M||Re!==D||ot!==R)t.blendFuncSeparate(L[ee],L[se],L[Re],L[ot]),b=ee,M=se,D=Re,R=ot;if(Ht.equals(N)===!1||qt!==W)t.blendColor(Ht.r,Ht.g,Ht.b,qt),N.copy(Ht),W=qt;_=H,T=!1}function de(H,pe){H.side===2?Be(t.CULL_FACE):fe(t.CULL_FACE);let ee=H.side===1;if(pe)ee=!ee;Ue(ee),H.blending===1&&H.transparent===!1?Ce(0):Ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),l.setMask(H.colorWrite);let se=H.stencilWrite;if(h.setTest(se),se)h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass);ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(H){if(w!==H){if(H)t.frontFace(t.CW);else t.frontFace(t.CCW);w=H}}function ce(H){if(H!==0){if(fe(t.CULL_FACE),H!==O)if(H===1)t.cullFace(t.BACK);else if(H===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Be(t.CULL_FACE);O=H}function Ke(H){if(H!==K){if(Q)t.lineWidth(H);K=H}}function ve(H,pe,ee){if(H){if(fe(t.POLYGON_OFFSET_FILL),q!==pe||Z!==ee)t.polygonOffset(pe,ee),q=pe,Z=ee}else Be(t.POLYGON_OFFSET_FILL)}function Ie(H){if(H)fe(t.SCISSOR_TEST);else Be(t.SCISSOR_TEST)}function P(H){if(H===void 0)H=t.TEXTURE0+ne-1;if(be!==H)t.activeTexture(H),be=H}function S(H,pe,ee){if(ee===void 0)if(be===null)ee=t.TEXTURE0+ne-1;else ee=be;let se=ye[ee];if(se===void 0)se={type:void 0,texture:void 0},ye[ee]=se;if(se.type!==H||se.texture!==pe){if(be!==ee)t.activeTexture(ee),be=ee;t.bindTexture(H,pe||ue[H]),se.type=H,se.texture=pe}}function k(){let H=ye[be];if(H!==void 0&&H.type!==void 0)t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0}function ie(){try{t.compressedTexImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{t.texSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{t.texSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{t.texStorage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{t.texImage2D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{t.texImage3D.apply(t,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(H){if(U.equals(H)===!1)t.scissor(H.x,H.y,H.z,H.w),U.copy(H)}function Ne(H){if(X.equals(H)===!1)t.viewport(H.x,H.y,H.z,H.w),X.copy(H)}function rt(H,pe){let ee=d.get(pe);if(ee===void 0)ee=new WeakMap,d.set(pe,ee);let se=ee.get(H);if(se===void 0)se=t.getUniformBlockIndex(pe,H.name),ee.set(H,se)}function at(H,pe){let se=d.get(pe).get(H);if(u.get(pe)!==se)t.uniformBlockBinding(pe,se,H.__bindingPointIndex),u.set(pe,se)}function Ft(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},be=null,ye={},m={},f=new WeakMap,g=[],y=null,v=!1,_=null,x=null,b=null,M=null,E=null,D=null,R=null,N=new We(0,0,0),W=0,T=!1,w=null,O=null,K=null,q=null,Z=null,U.set(0,0,t.canvas.width,t.canvas.height),X.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:fe,disable:Be,bindFramebuffer:Xe,drawBuffers:De,useProgram:j,setBlending:Ce,setMaterial:de,setFlipSided:Ue,setCullFace:ce,setLineWidth:Ke,setPolygonOffset:ve,setScissorTest:Ie,activeTexture:P,bindTexture:S,unbindTexture:k,compressedTexImage2D:ie,compressedTexImage3D:oe,texImage2D:Le,texImage3D:ct,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:et,texStorage3D:_e,texSubImage2D:te,texSubImage3D:qe,compressedTexSubImage2D:Se,compressedTexSubImage3D:Me,scissor:$e,viewport:Ne,reset:Ft}}function ql(t,n,s,o){let a=Mg(o);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function Mg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function bg(t,n,s,o,a,l,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new le,p=new WeakMap,m,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function y(P,S){return g?new OffscreenCanvas(P,S):qs("canvas")}function v(P,S,k){let ie=1,oe=Ie(P);if(oe.width>k||oe.height>k)ie=k/Math.max(oe.width,oe.height);if(ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let te=Math.floor(ie*oe.width),qe=Math.floor(ie*oe.height);if(m===void 0)m=y(te,qe);let Se=S?y(te,qe):m;return Se.width=te,Se.height=qe,Se.getContext("2d").drawImage(P,0,0,te,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+qe+")."),Se}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+").");return P}return P}function _(P){return P.generateMipmaps}function x(P){t.generateMipmap(P)}function b(P){if(P.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function M(P,S,k,ie,oe=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=S;if(S===t.RED){if(k===t.FLOAT)te=t.R32F;if(k===t.HALF_FLOAT)te=t.R16F;if(k===t.UNSIGNED_BYTE)te=t.R8}if(S===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)te=t.R8UI;if(k===t.UNSIGNED_SHORT)te=t.R16UI;if(k===t.UNSIGNED_INT)te=t.R32UI;if(k===t.BYTE)te=t.R8I;if(k===t.SHORT)te=t.R16I;if(k===t.INT)te=t.R32I}if(S===t.RG){if(k===t.FLOAT)te=t.RG32F;if(k===t.HALF_FLOAT)te=t.RG16F;if(k===t.UNSIGNED_BYTE)te=t.RG8}if(S===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)te=t.RG8UI;if(k===t.UNSIGNED_SHORT)te=t.RG16UI;if(k===t.UNSIGNED_INT)te=t.RG32UI;if(k===t.BYTE)te=t.RG8I;if(k===t.SHORT)te=t.RG16I;if(k===t.INT)te=t.RG32I}if(S===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)te=t.RGB8UI;if(k===t.UNSIGNED_SHORT)te=t.RGB16UI;if(k===t.UNSIGNED_INT)te=t.RGB32UI;if(k===t.BYTE)te=t.RGB8I;if(k===t.SHORT)te=t.RGB16I;if(k===t.INT)te=t.RGB32I}if(S===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)te=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)te=t.RGBA16UI;if(k===t.UNSIGNED_INT)te=t.RGBA32UI;if(k===t.BYTE)te=t.RGBA8I;if(k===t.SHORT)te=t.RGBA16I;if(k===t.INT)te=t.RGBA32I}if(S===t.RGB){if(k===t.UNSIGNED_INT_5_9_9_9_REV)te=t.RGB9_E5}if(S===t.RGBA){let qe=oe?"linear":gt.getTransfer(ie);if(k===t.FLOAT)te=t.RGBA32F;if(k===t.HALF_FLOAT)te=t.RGBA16F;if(k===t.UNSIGNED_BYTE)te=qe==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT_4_4_4_4)te=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)te=t.RGB5_A1}if(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)n.get("EXT_color_buffer_float");return te}function E(P,S){let k;if(P){if(S===null||S===1014||S===1020)k=t.DEPTH24_STENCIL8;else if(S===1015)k=t.DEPTH32F_STENCIL8;else if(S===1012)k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===1014||S===1020)k=t.DEPTH_COMPONENT24;else if(S===1015)k=t.DEPTH_COMPONENT32F;else if(S===1012)k=t.DEPTH_COMPONENT16;return k}function D(P,S){if(_(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006)return Math.log2(Math.max(S.width,S.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return S.mipmaps.length;else return 1}function R(P){let S=P.target;if(S.removeEventListener("dispose",R),W(S),S.isVideoTexture)p.delete(S)}function N(P){let S=P.target;S.removeEventListener("dispose",N),w(S)}function W(P){let S=o.get(P);if(S.__webglInit===void 0)return;let k=P.source,ie=f.get(k);if(ie){let oe=ie[S.__cacheKey];if(oe.usedTimes--,oe.usedTimes===0)T(P);if(Object.keys(ie).length===0)f.delete(k)}o.remove(P)}function T(P){let S=o.get(P);t.deleteTexture(S.__webglTexture);let k=P.source,ie=f.get(k);delete ie[S.__cacheKey],c.memory.textures--}function w(P){let S=o.get(P);if(P.depthTexture)P.depthTexture.dispose(),o.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let oe=0;oe<S.__webglFramebuffer[ie].length;oe++)t.deleteFramebuffer(S.__webglFramebuffer[ie][oe]);else t.deleteFramebuffer(S.__webglFramebuffer[ie]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)t.deleteFramebuffer(S.__webglFramebuffer[ie]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)if(S.__webglColorRenderbuffer[ie])t.deleteRenderbuffer(S.__webglColorRenderbuffer[ie])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=P.textures;for(let ie=0,oe=k.length;ie<oe;ie++){let te=o.get(k[ie]);if(te.__webglTexture)t.deleteTexture(te.__webglTexture),c.memory.textures--;o.remove(k[ie])}o.remove(P)}let O=0;function K(){O=0}function q(){let P=O;if(P>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures);return O+=1,P}function Z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function ne(P,S){let k=o.get(P);if(P.isVideoTexture)Ke(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let ie=P.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,P,S);return}}s.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+S)}function Q(P,S){let k=o.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,S);return}s.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+S)}function he(P,S){let k=o.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,S);return}s.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+S)}function J(P,S){let k=o.get(P);if(P.version>0&&k.__version!==P.version){xe(k,P,S);return}s.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+S)}let be={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},ye={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Ye={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function Qe(P,S){if(S.type===1015&&n.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(P,t.TEXTURE_WRAP_S,be[S.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,be[S.wrapT]),P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)t.texParameteri(P,t.TEXTURE_WRAP_R,be[S.wrapR]);if(t.texParameteri(P,t.TEXTURE_MAG_FILTER,ye[S.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,ye[S.minFilter]),S.compareFunction)t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Ye[S.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||o.get(S).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");t.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),o.get(S).__currentAnisotropy=S.anisotropy}}}function U(P,S){let k=!1;if(P.__webglInit===void 0)P.__webglInit=!0,S.addEventListener("dispose",R);let ie=S.source,oe=f.get(ie);if(oe===void 0)oe={},f.set(ie,oe);let te=Z(S);if(te!==P.__cacheKey){if(oe[te]===void 0)oe[te]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,k=!0;oe[te].usedTimes++;let qe=oe[P.__cacheKey];if(qe!==void 0){if(oe[P.__cacheKey].usedTimes--,qe.usedTimes===0)T(S)}P.__cacheKey=te,P.__webglTexture=oe[te].texture}return k}function X(P,S,k){let ie=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)ie=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)ie=t.TEXTURE_3D;let oe=U(P,S),te=S.source;s.bindTexture(ie,P.__webglTexture,t.TEXTURE0+k);let qe=o.get(te);if(te.version!==qe.__version||oe===!0){s.activeTexture(t.TEXTURE0+k);let Se=gt.getPrimaries(gt.workingColorSpace),Me=S.colorSpace===""?null:gt.getPrimaries(S.colorSpace),et=S.colorSpace===""||Se===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _e=v(S.image,!1,a.maxTextureSize);_e=ve(S,_e);let Le=l.convert(S.format,S.colorSpace),ct=l.convert(S.type),$e=M(S.internalFormat,Le,ct,S.colorSpace,S.isVideoTexture);Qe(ie,S);let Ne,rt=S.mipmaps,at=S.isVideoTexture!==!0,Ft=qe.__version===void 0||oe===!0,H=te.dataReady,pe=D(S,_e);if(S.isDepthTexture){if($e=E(S.format===1027,S.type),Ft)if(at)s.texStorage2D(t.TEXTURE_2D,1,$e,_e.width,_e.height);else s.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,ct,null)}else if(S.isDataTexture)if(rt.length>0){if(at&&Ft)s.texStorage2D(t.TEXTURE_2D,pe,$e,rt[0].width,rt[0].height);for(let ee=0,se=rt.length;ee<se;ee++)if(Ne=rt[ee],at){if(H)s.texSubImage2D(t.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Le,ct,Ne.data)}else s.texImage2D(t.TEXTURE_2D,ee,$e,Ne.width,Ne.height,0,Le,ct,Ne.data);S.generateMipmaps=!1}else if(at){if(Ft)s.texStorage2D(t.TEXTURE_2D,pe,$e,_e.width,_e.height);if(H)s.texSubImage2D(t.TEXTURE_2D,0,0,0,_e.width,_e.height,Le,ct,_e.data)}else s.texImage2D(t.TEXTURE_2D,0,$e,_e.width,_e.height,0,Le,ct,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(at&&Ft)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,$e,rt[0].width,rt[0].height,_e.depth);for(let ee=0,se=rt.length;ee<se;ee++)if(Ne=rt[ee],S.format!==1023)if(Le!==null)if(at){if(H)if(S.layerUpdates.size>0){let Ae=ql(Ne.width,Ne.height,S.format,S.type);for(let Re of S.layerUpdates){let ot=Ne.data.subarray(Re*Ae/Ne.data.BYTES_PER_ELEMENT,(Re+1)*Ae/Ne.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,Re,Ne.width,Ne.height,1,Le,ot)}S.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,_e.depth,Le,Ne.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ee,$e,Ne.width,Ne.height,_e.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(at){if(H)s.texSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,Ne.width,Ne.height,_e.depth,Le,ct,Ne.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,ee,$e,Ne.width,Ne.height,_e.depth,0,Le,ct,Ne.data)}else{if(at&&Ft)s.texStorage2D(t.TEXTURE_2D,pe,$e,rt[0].width,rt[0].height);for(let ee=0,se=rt.length;ee<se;ee++)if(Ne=rt[ee],S.format!==1023)if(Le!==null)if(at){if(H)s.compressedTexSubImage2D(t.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Le,Ne.data)}else s.compressedTexImage2D(t.TEXTURE_2D,ee,$e,Ne.width,Ne.height,0,Ne.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(at){if(H)s.texSubImage2D(t.TEXTURE_2D,ee,0,0,Ne.width,Ne.height,Le,ct,Ne.data)}else s.texImage2D(t.TEXTURE_2D,ee,$e,Ne.width,Ne.height,0,Le,ct,Ne.data)}else if(S.isDataArrayTexture)if(at){if(Ft)s.texStorage3D(t.TEXTURE_2D_ARRAY,pe,$e,_e.width,_e.height,_e.depth);if(H)if(S.layerUpdates.size>0){let ee=ql(_e.width,_e.height,S.format,S.type);for(let se of S.layerUpdates){let Ae=_e.data.subarray(se*ee/_e.data.BYTES_PER_ELEMENT,(se+1)*ee/_e.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,se,_e.width,_e.height,1,Le,ct,Ae)}S.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Le,ct,_e.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,$e,_e.width,_e.height,_e.depth,0,Le,ct,_e.data);else if(S.isData3DTexture)if(at){if(Ft)s.texStorage3D(t.TEXTURE_3D,pe,$e,_e.width,_e.height,_e.depth);if(H)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Le,ct,_e.data)}else s.texImage3D(t.TEXTURE_3D,0,$e,_e.width,_e.height,_e.depth,0,Le,ct,_e.data);else if(S.isFramebufferTexture){if(Ft)if(at)s.texStorage2D(t.TEXTURE_2D,pe,$e,_e.width,_e.height);else{let ee=_e.width,se=_e.height;for(let Ae=0;Ae<pe;Ae++)s.texImage2D(t.TEXTURE_2D,Ae,$e,ee,se,0,Le,ct,null),ee>>=1,se>>=1}}else if(rt.length>0){if(at&&Ft){let ee=Ie(rt[0]);s.texStorage2D(t.TEXTURE_2D,pe,$e,ee.width,ee.height)}for(let ee=0,se=rt.length;ee<se;ee++)if(Ne=rt[ee],at){if(H)s.texSubImage2D(t.TEXTURE_2D,ee,0,0,Le,ct,Ne)}else s.texImage2D(t.TEXTURE_2D,ee,$e,Le,ct,Ne);S.generateMipmaps=!1}else if(at){if(Ft){let ee=Ie(_e);s.texStorage2D(t.TEXTURE_2D,pe,$e,ee.width,ee.height)}if(H)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Le,ct,_e)}else s.texImage2D(t.TEXTURE_2D,0,$e,Le,ct,_e);if(_(S))x(ie);if(qe.__version=te.version,S.onUpdate)S.onUpdate(S)}P.__version=S.version}function xe(P,S,k){if(S.image.length!==6)return;let ie=U(P,S),oe=S.source;s.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+k);let te=o.get(oe);if(oe.version!==te.__version||ie===!0){s.activeTexture(t.TEXTURE0+k);let qe=gt.getPrimaries(gt.workingColorSpace),Se=S.colorSpace===""?null:gt.getPrimaries(S.colorSpace),Me=S.colorSpace===""||qe===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let et=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,Le=[];for(let se=0;se<6;se++){if(!et&&!_e)Le[se]=v(S.image[se],!0,a.maxCubemapSize);else Le[se]=_e?S.image[se].image:S.image[se];Le[se]=ve(S,Le[se])}let ct=Le[0],$e=l.convert(S.format,S.colorSpace),Ne=l.convert(S.type),rt=M(S.internalFormat,$e,Ne,S.colorSpace),at=S.isVideoTexture!==!0,Ft=te.__version===void 0||ie===!0,H=oe.dataReady,pe=D(S,ct);Qe(t.TEXTURE_CUBE_MAP,S);let ee;if(et){if(at&&Ft)s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,rt,ct.width,ct.height);for(let se=0;se<6;se++){ee=Le[se].mipmaps;for(let Ae=0;Ae<ee.length;Ae++){let Re=ee[Ae];if(S.format!==1023)if($e!==null)if(at){if(H)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,Re.width,Re.height,$e,Re.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,rt,Re.width,Re.height,0,Re.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(at){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,Re.width,Re.height,$e,Ne,Re.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,rt,Re.width,Re.height,0,$e,Ne,Re.data)}}}else{if(ee=S.mipmaps,at&&Ft){if(ee.length>0)pe++;let se=Ie(Le[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,pe,rt,se.width,se.height)}for(let se=0;se<6;se++)if(_e){if(at){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le[se].width,Le[se].height,$e,Ne,Le[se].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Le[se].width,Le[se].height,0,$e,Ne,Le[se].data);for(let Ae=0;Ae<ee.length;Ae++){let ot=ee[Ae].image[se].image;if(at){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,ot.width,ot.height,$e,Ne,ot.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,rt,ot.width,ot.height,0,$e,Ne,ot.data)}}else{if(at){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,$e,Ne,Le[se])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,$e,Ne,Le[se]);for(let Ae=0;Ae<ee.length;Ae++){let Re=ee[Ae];if(at){if(H)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,$e,Ne,Re.image[se])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,rt,$e,Ne,Re.image[se])}}}if(_(S))x(t.TEXTURE_CUBE_MAP);if(te.__version=oe.version,S.onUpdate)S.onUpdate(S)}P.__version=S.version}function ue(P,S,k,ie,oe,te){let qe=l.convert(k.format,k.colorSpace),Se=l.convert(k.type),Me=M(k.internalFormat,qe,Se,k.colorSpace),et=o.get(S),_e=o.get(k);if(_e.__renderTarget=S,!et.__hasExternalTextures){let Le=Math.max(1,S.width>>te),ct=Math.max(1,S.height>>te);if(oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY)s.texImage3D(oe,te,Me,Le,ct,S.depth,0,qe,Se,null);else s.texImage2D(oe,te,Me,Le,ct,0,qe,Se,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,P),ce(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,oe,_e.__webglTexture,0,Ue(S));else if(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ie,oe,_e.__webglTexture,te);s.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(P,S,k){if(t.bindRenderbuffer(t.RENDERBUFFER,P),S.depthBuffer){let ie=S.depthTexture,oe=ie&&ie.isDepthTexture?ie.type:null,te=E(S.stencilBuffer,oe),qe=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=Ue(S);if(ce(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Se,te,S.width,S.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,Se,te,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,te,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,qe,t.RENDERBUFFER,P)}else{let ie=S.textures;for(let oe=0;oe<ie.length;oe++){let te=ie[oe],qe=l.convert(te.format,te.colorSpace),Se=l.convert(te.type),Me=M(te.internalFormat,qe,Se,te.colorSpace),et=Ue(S);if(k&&ce(S)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,et,Me,S.width,S.height);else if(ce(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et,Me,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,Me,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(P,S){if(S&&S.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=o.get(S.depthTexture);if(ie.__renderTarget=S,!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0;ne(S.depthTexture,0);let oe=ie.__webglTexture,te=Ue(S);if(S.depthTexture.format===1026)if(ce(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0,te);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0);else if(S.depthTexture.format===1027)if(ce(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0,te);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0);else throw Error("Unknown depthTexture format")}function Xe(P){let S=o.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(ie){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",oe)};ie.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=ie}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw Error("target.depthTexture not supported in Cube render targets");Be(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=t.createRenderbuffer(),fe(S.__webglDepthbuffer[ie],P,!1);else{let oe=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,te)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),fe(S.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,oe)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function De(P,S,k){let ie=o.get(P);if(S!==void 0)ue(ie.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)Xe(P)}function j(P){let S=P.texture,k=o.get(P),ie=o.get(S);P.addEventListener("dispose",N);let oe=P.textures,te=P.isWebGLCubeRenderTarget===!0,qe=oe.length>1;if(!qe){if(ie.__webglTexture===void 0)ie.__webglTexture=t.createTexture();ie.__version=S.version,c.memory.textures++}if(te){k.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[Se]=[];for(let Me=0;Me<S.mipmaps.length;Me++)k.__webglFramebuffer[Se][Me]=t.createFramebuffer()}else k.__webglFramebuffer[Se]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let Se=0;Se<S.mipmaps.length;Se++)k.__webglFramebuffer[Se]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(qe)for(let Se=0,Me=oe.length;Se<Me;Se++){let et=o.get(oe[Se]);if(et.__webglTexture===void 0)et.__webglTexture=t.createTexture(),c.memory.textures++}if(P.samples>0&&ce(P)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Se=0;Se<oe.length;Se++){let Me=oe[Se];k.__webglColorRenderbuffer[Se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Se]);let et=l.convert(Me.format,Me.colorSpace),_e=l.convert(Me.type),Le=M(Me.internalFormat,et,_e,Me.colorSpace,P.isXRRenderTarget===!0),ct=Ue(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,ct,Le,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,k.__webglColorRenderbuffer[Se])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),fe(k.__webglDepthRenderbuffer,P,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){s.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),Qe(t.TEXTURE_CUBE_MAP,S);for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ue(k.__webglFramebuffer[Se][Me],P,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Me);else ue(k.__webglFramebuffer[Se],P,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);if(_(S))x(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(qe){for(let Se=0,Me=oe.length;Se<Me;Se++){let et=oe[Se],_e=o.get(et);if(s.bindTexture(t.TEXTURE_2D,_e.__webglTexture),Qe(t.TEXTURE_2D,et),ue(k.__webglFramebuffer,P,et,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,0),_(et))x(t.TEXTURE_2D)}s.unbindTexture()}else{let Se=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)Se=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(Se,ie.__webglTexture),Qe(Se,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ue(k.__webglFramebuffer[Me],P,S,t.COLOR_ATTACHMENT0,Se,Me);else ue(k.__webglFramebuffer,P,S,t.COLOR_ATTACHMENT0,Se,0);if(_(S))x(Se);s.unbindTexture()}if(P.depthBuffer)Xe(P)}function ge(P){let S=P.textures;for(let k=0,ie=S.length;k<ie;k++){let oe=S[k];if(_(oe)){let te=b(P),qe=o.get(oe).__webglTexture;s.bindTexture(te,qe),x(te),s.unbindTexture()}}}let L=[],Ce=[];function de(P){if(P.samples>0){if(ce(P)===!1){let{textures:S,width:k,height:ie}=P,oe=t.COLOR_BUFFER_BIT,te=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,qe=o.get(P),Se=S.length>1;if(Se)for(let Me=0;Me<S.length;Me++)s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(P.resolveDepthBuffer){if(P.depthBuffer)oe|=t.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)oe|=t.STENCIL_BUFFER_BIT}if(Se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,qe.__webglColorRenderbuffer[Me]);let et=o.get(S[Me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,et,0)}if(t.blitFramebuffer(0,0,k,ie,0,0,k,ie,oe,t.NEAREST),u===!0){if(L.length=0,Ce.length=0,L.push(t.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.resolveDepthBuffer===!1)L.push(te),Ce.push(te),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ce);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,L)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Se)for(let Me=0;Me<S.length;Me++){s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,qe.__webglColorRenderbuffer[Me]);let et=o.get(S[Me]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,et,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){let S=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ue(P){return Math.min(a.maxSamples,P.samples)}function ce(P){let S=o.get(P);return P.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(P){let S=c.render.frame;if(p.get(P)!==S)p.set(P,S),P.update()}function ve(P,S){let{colorSpace:k,format:ie,type:oe}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return S;if(k!=="srgb-linear"&&k!=="")if(gt.getTransfer(k)==="srgb"){if(ie!==1023||oe!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",k);return S}function Ie(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)d.width=P.naturalWidth||P.width,d.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)d.width=P.displayWidth,d.height=P.displayHeight;else d.width=P.width,d.height=P.height;return d}this.allocateTextureUnit=q,this.resetTextureUnits=K,this.setTexture2D=ne,this.setTexture2DArray=Q,this.setTexture3D=he,this.setTextureCube=J,this.rebindTextures=De,this.setupRenderTarget=j,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ce}function Sg(t,n){function s(o,a=""){let l,c=gt.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class Jc extends $t{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Wt extends Lt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Eg={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let y of t.hand.values()){let v=n.getJointPose(y,s),_=this._getHandJoint(u,y);if(v!==null)_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius;_.visible=v!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),f=0.02,g=0.005;if(u.inputState.pinching&&m>f+g)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=f-g)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=n.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(Eg)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new Wt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`;class $c{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let o=new Xt,a=t.properties.get(o);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new Nn({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Te(new _i(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zc extends Oi{constructor(t,n){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,p=null,m=null,f=null,g=null,y=new $c,v=n.getContextAttributes(),_=null,x=null,b=[],M=[],E=new le,D=null,R=new $t;R.viewport=new St;let N=new $t;N.viewport=new St;let W=[R,N],T=new Jc,w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=b[U];if(X===void 0)X=new Jr,b[U]=X;return X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=b[U];if(X===void 0)X=new Jr,b[U]=X;return X.getGripSpace()},this.getHand=function(U){let X=b[U];if(X===void 0)X=new Jr,b[U]=X;return X.getHandSpace()};function K(U){let X=M.indexOf(U.inputSource);if(X===-1)return;let xe=b[X];if(xe!==void 0)xe.update(U.inputSource,U.frame,u||l),xe.dispatchEvent({type:U.type,data:U.inputSource})}function q(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",Z);for(let U=0;U<b.length;U++){let X=M[U];if(X===null)continue;M[U]=null,b[U].disconnect(X)}w=null,O=null,y.reset(),t.setRenderTarget(_),f=null,m=null,p=null,o=null,x=null,Qe.stop(),s.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){if(a=U,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){if(c=U,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(U){if(o=U,o!==null){if(_=t.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",q),o.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0)await n.makeXRCompatible();if(D=t.getPixelRatio(),t.getSize(E),o.renderState.layers===void 0){let X={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(o,n,X),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let X=null,xe=null,ue=null;if(v.depth)ue=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,X=v.stencil?1027:1026,xe=v.stencil?1020:1014;let fe={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:a};p=new XRWebGLBinding(o,n),m=p.createProjectionLayer(fe),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new pi(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Sa(m.textureWidth,m.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),Qe.setContext(o),Qe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(U){for(let X=0;X<U.removed.length;X++){let xe=U.removed[X],ue=M.indexOf(xe);if(ue>=0)M[ue]=null,b[ue].disconnect(xe)}for(let X=0;X<U.added.length;X++){let xe=U.added[X],ue=M.indexOf(xe);if(ue===-1){for(let Be=0;Be<b.length;Be++)if(Be>=M.length){M.push(xe),ue=Be;break}else if(M[Be]===null){M[Be]=xe,ue=Be;break}if(ue===-1)break}let fe=b[ue];if(fe)fe.connect(xe)}}let ne=new I,Q=new I;function he(U,X,xe){ne.setFromMatrixPosition(X.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);let ue=ne.distanceTo(Q),fe=X.projectionMatrix.elements,Be=xe.projectionMatrix.elements,Xe=fe[14]/(fe[10]-1),De=fe[14]/(fe[10]+1),j=(fe[9]+1)/fe[5],ge=(fe[9]-1)/fe[5],L=(fe[8]-1)/fe[0],Ce=(Be[8]+1)/Be[0],de=Xe*L,Ue=Xe*Ce,ce=ue/(-L+Ce),Ke=ce*-L;if(X.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ke),U.translateZ(ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),fe[10]===-1)U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ve=Xe+ce,Ie=De+ce,P=de-Ke,S=Ue+(ue-Ke),k=j*De/Ie*ve,ie=ge*De/Ie*ve;U.projectionMatrix.makePerspective(P,S,k,ie,ve,Ie),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function J(U,X){if(X===null)U.matrixWorld.copy(U.matrix);else U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix);U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(o===null)return;let{near:X,far:xe}=U;if(y.texture!==null){if(y.depthNear>0)X=y.depthNear;if(y.depthFar>0)xe=y.depthFar}if(T.near=N.near=R.near=X,T.far=N.far=R.far=xe,w!==T.near||O!==T.far)o.updateRenderState({depthNear:T.near,depthFar:T.far}),w=T.near,O=T.far;R.layers.mask=U.layers.mask|2,N.layers.mask=U.layers.mask|4,T.layers.mask=R.layers.mask|N.layers.mask;let ue=U.parent,fe=T.cameras;J(T,ue);for(let Be=0;Be<fe.length;Be++)J(fe[Be],ue);if(fe.length===2)he(T,R,N);else T.projectionMatrix.copy(R.projectionMatrix);be(U,T,ue)};function be(U,X,xe){if(xe===null)U.matrix.copy(X.matrixWorld);else U.matrix.copy(xe.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld);if(U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera)U.fov=ms*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(m===null&&f===null)return;return h},this.setFoveation=function(U){if(h=U,m!==null)m.fixedFoveation=U;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=U},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let ye=null;function Ye(U,X){if(d=X.getViewerPose(u||l),g=X,d!==null){let xe=d.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let ue=!1;if(xe.length!==T.cameras.length)T.cameras.length=0,ue=!0;for(let Be=0;Be<xe.length;Be++){let Xe=xe[Be],De=null;if(f!==null)De=f.getViewport(Xe);else{let ge=p.getViewSubImage(m,Xe);if(De=ge.viewport,Be===0)t.setRenderTargetTextures(x,ge.colorTexture,m.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(x)}let j=W[Be];if(j===void 0)j=new $t,j.layers.enable(Be),j.viewport=new St,W[Be]=j;if(j.matrix.fromArray(Xe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Xe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(De.x,De.y,De.width,De.height),Be===0)T.matrix.copy(j.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(ue===!0)T.cameras.push(j)}let fe=o.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let Be=p.getDepthInformation(xe[0]);if(Be&&Be.isValid&&Be.texture)y.init(t,Be,o.renderState)}}for(let xe=0;xe<b.length;xe++){let ue=M[xe],fe=b[xe];if(ue!==null&&fe!==void 0)fe.update(ue,X,u||l)}if(ye)ye(U,X);if(X.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:X});g=null}let Qe=new Uc;Qe.setAnimationLoop(Ye),this.setAnimationLoop=function(U){ye=U},this.dispose=function(){}}}var Ci=new wn,wg=new nt;function Rg(t,n){function s(_,x){if(_.matrixAutoUpdate===!0)_.updateMatrix();x.value.copy(_.matrix)}function o(_,x){if(x.color.getRGB(_.fogColor.value,Nc(t)),x.isFog)_.fogNear.value=x.near,_.fogFar.value=x.far;else if(x.isFogExp2)_.fogDensity.value=x.density}function a(_,x,b,M,E){if(x.isMeshBasicMaterial)l(_,x);else if(x.isMeshLambertMaterial)l(_,x);else if(x.isMeshToonMaterial)l(_,x),m(_,x);else if(x.isMeshPhongMaterial)l(_,x),p(_,x);else if(x.isMeshStandardMaterial){if(l(_,x),f(_,x),x.isMeshPhysicalMaterial)g(_,x,E)}else if(x.isMeshMatcapMaterial)l(_,x),y(_,x);else if(x.isMeshDepthMaterial)l(_,x);else if(x.isMeshDistanceMaterial)l(_,x),v(_,x);else if(x.isMeshNormalMaterial)l(_,x);else if(x.isLineBasicMaterial){if(c(_,x),x.isLineDashedMaterial)h(_,x)}else if(x.isPointsMaterial)u(_,x,b,M);else if(x.isSpriteMaterial)d(_,x);else if(x.isShadowMaterial)_.color.value.copy(x.color),_.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(_,x){if(_.opacity.value=x.opacity,x.color)_.diffuse.value.copy(x.color);if(x.emissive)_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)_.map.value=x.map,s(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,s(x.alphaMap,_.alphaMapTransform);if(x.bumpMap){if(_.bumpMap.value=x.bumpMap,s(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===1)_.bumpScale.value*=-1}if(x.normalMap){if(_.normalMap.value=x.normalMap,s(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===1)_.normalScale.value.negate()}if(x.displacementMap)_.displacementMap.value=x.displacementMap,s(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias;if(x.emissiveMap)_.emissiveMap.value=x.emissiveMap,s(x.emissiveMap,_.emissiveMapTransform);if(x.specularMap)_.specularMap.value=x.specularMap,s(x.specularMap,_.specularMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest;let b=n.get(x),{envMap:M,envMapRotation:E}=b;if(M){if(_.envMap.value=M,Ci.copy(E),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)Ci.y*=-1,Ci.z*=-1;_.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ci)),_.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio}if(x.lightMap)_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,s(x.lightMap,_.lightMapTransform);if(x.aoMap)_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,s(x.aoMap,_.aoMapTransform)}function c(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map)_.map.value=x.map,s(x.map,_.mapTransform)}function h(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function u(_,x,b,M){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*b,_.scale.value=M*0.5,x.map)_.map.value=x.map,s(x.map,_.uvTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,s(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function d(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map)_.map.value=x.map,s(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,s(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function p(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,0.0001)}function m(_,x){if(x.gradientMap)_.gradientMap.value=x.gradientMap}function f(_,x){if(_.metalness.value=x.metalness,x.metalnessMap)_.metalnessMap.value=x.metalnessMap,s(x.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=x.roughness,x.roughnessMap)_.roughnessMap.value=x.roughnessMap,s(x.roughnessMap,_.roughnessMapTransform);if(x.envMap)_.envMapIntensity.value=x.envMapIntensity}function g(_,x,b){if(_.ior.value=x.ior,x.sheen>0){if(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)_.sheenColorMap.value=x.sheenColorMap,s(x.sheenColorMap,_.sheenColorMapTransform);if(x.sheenRoughnessMap)_.sheenRoughnessMap.value=x.sheenRoughnessMap,s(x.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)_.clearcoatMap.value=x.clearcoatMap,s(x.clearcoatMap,_.clearcoatMapTransform);if(x.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,s(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(_.clearcoatNormalMap.value=x.clearcoatNormalMap,s(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)_.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)_.dispersion.value=x.dispersion;if(x.iridescence>0){if(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)_.iridescenceMap.value=x.iridescenceMap,s(x.iridescenceMap,_.iridescenceMapTransform);if(x.iridescenceThicknessMap)_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,s(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(x.transmission>0){if(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap)_.transmissionMap.value=x.transmissionMap,s(x.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=x.thickness,x.thicknessMap)_.thicknessMap.value=x.thicknessMap,s(x.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)_.anisotropyMap.value=x.anisotropyMap,s(x.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap)_.specularColorMap.value=x.specularColorMap,s(x.specularColorMap,_.specularColorMapTransform);if(x.specularIntensityMap)_.specularIntensityMap.value=x.specularIntensityMap,s(x.specularIntensityMap,_.specularIntensityMapTransform)}function y(_,x){if(x.matcap)_.matcap.value=x.matcap}function v(_,x){let b=n.get(x).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function Cg(t,n,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(b,M){let E=M.program;o.uniformBlockBinding(b,E)}function d(b,M){let E=a[b.id];if(E===void 0)y(b),E=p(b),a[b.id]=E,b.addEventListener("dispose",_);let D=M.program;o.updateUBOMapping(b,D);let R=n.render.frame;if(l[b.id]!==R)f(b),l[b.id]=R}function p(b){let M=m();b.__bindingPointIndex=M;let E=t.createBuffer(),{__size:D,usage:R}=b;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,D,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,E),E}function m(){for(let b=0;b<h;b++)if(c.indexOf(b)===-1)return c.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=a[b.id],{uniforms:E,__cache:D}=b;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let R=0,N=E.length;R<N;R++){let W=Array.isArray(E[R])?E[R]:[E[R]];for(let T=0,w=W.length;T<w;T++){let O=W[T];if(g(O,R,T,D)===!0){let K=O.__offset,q=Array.isArray(O.value)?O.value:[O.value],Z=0;for(let ne=0;ne<q.length;ne++){let Q=q[ne],he=v(Q);if(typeof Q==="number"||typeof Q==="boolean")O.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,K+Z,O.__data);else if(Q.isMatrix3)O.__data[0]=Q.elements[0],O.__data[1]=Q.elements[1],O.__data[2]=Q.elements[2],O.__data[3]=0,O.__data[4]=Q.elements[3],O.__data[5]=Q.elements[4],O.__data[6]=Q.elements[5],O.__data[7]=0,O.__data[8]=Q.elements[6],O.__data[9]=Q.elements[7],O.__data[10]=Q.elements[8],O.__data[11]=0;else Q.toArray(O.__data,Z),Z+=he.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,K,O.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(b,M,E,D){let R=b.value,N=M+"_"+E;if(D[N]===void 0){if(typeof R==="number"||typeof R==="boolean")D[N]=R;else D[N]=R.clone();return!0}else{let W=D[N];if(typeof R==="number"||typeof R==="boolean"){if(W!==R)return D[N]=R,!0}else if(W.equals(R)===!1)return W.copy(R),!0}return!1}function y(b){let M=b.uniforms,E=0,D=16;for(let N=0,W=M.length;N<W;N++){let T=Array.isArray(M[N])?M[N]:[M[N]];for(let w=0,O=T.length;w<O;w++){let K=T[w],q=Array.isArray(K.value)?K.value:[K.value];for(let Z=0,ne=q.length;Z<ne;Z++){let Q=q[Z],he=v(Q),J=E%D,be=J%he.boundary,ye=J+be;if(E+=be,ye!==0&&D-ye<he.storage)E+=D-ye;K.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=E,E+=he.storage}}}let R=E%D;if(R>0)E+=D-R;return b.__size=E,b.__cache={},this}function v(b){let M={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")M.boundary=4,M.storage=4;else if(b.isVector2)M.boundary=8,M.storage=8;else if(b.isVector3||b.isColor)M.boundary=16,M.storage=12;else if(b.isVector4)M.boundary=16,M.storage=16;else if(b.isMatrix3)M.boundary=48,M.storage=48;else if(b.isMatrix4)M.boundary=64,M.storage=64;else if(b.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b);return M}function _(b){let M=b.target;M.removeEventListener("dispose",_);let E=c.indexOf(M.__bindingPointIndex);c.splice(E,1),t.deleteBuffer(a[M.id]),delete a[M.id],delete l[M.id]}function x(){for(let b in a)t.deleteBuffer(a[b]);c=[],a={},l={}}return{bind:u,update:d,dispose:x}}class Ea{constructor(t={}){let{canvas:n=Lu(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=l;let g=new Uint32Array(4),y=new Int32Array(4),v=null,_=null,x=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let M=this,E=!1,D=0,R=0,N=null,W=-1,T=null,w=new St,O=new St,K=null,q=new We(0),Z=0,{width:ne,height:Q}=n,he=1,J=null,be=null,ye=new St(0,0,ne,Q),Ye=new St(0,0,ne,Q),Qe=!1,U=new no,X=!1,xe=!1,ue=new nt,fe=new nt,Be=new I,Xe=new St,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ge(){return N===null?he:1}let L=s;function Ce(A,G){return n.getContext(A,G)}try{let A={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",ee,!1),n.addEventListener("webglcontextrestored",se,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),L===null){if(L=Ce("webgl2",A),L===null)if(Ce("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let de,Ue,ce,Ke,ve,Ie,P,S,k,ie,oe,te,qe,Se,Me,et,_e,Le,ct,$e,Ne,rt,at,Ft;function H(){if(de=new Xp(L),de.init(),rt=new Sg(L,de),Ue=new Hp(L,de,t,rt),ce=new vg(L,de),Ue.reverseDepthBuffer&&m)ce.buffers.depth.setReversed(!0);Ke=new Kp(L),ve=new ag,Ie=new bg(L,de,ce,ve,Ue,rt,Ke),P=new Gp(M),S=new Vp(M),k=new ed(L),at=new Up(L,k),ie=new qp(L,k,Ke,at),oe=new $p(L,ie,k,Ke),ct=new Jp(L,Ue,Ie),et=new zp(ve),te=new og(M,P,S,de,Ue,at,et),qe=new Rg(M,ve),Se=new cg,Me=new mg(de),Le=new Dp(M,P,S,ce,oe,f,h),_e=new xg(M,oe,Ue),Ft=new Cg(L,Ke,Ue,ce),$e=new Bp(L,de,Ke),Ne=new Yp(L,de,Ke),Ke.programs=te.programs,M.capabilities=Ue,M.extensions=de,M.properties=ve,M.renderLists=Se,M.shadowMap=_e,M.state=ce,M.info=Ke}H();let pe=new Zc(M,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){if(A===void 0)return;he=A,this.setSize(ne,Q,!1)},this.getSize=function(A){return A.set(ne,Q)},this.setSize=function(A,G,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ne=A,Q=G,n.width=Math.floor(A*he),n.height=Math.floor(G*he),Y===!0)n.style.width=A+"px",n.style.height=G+"px";this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ne*he,Q*he).floor()},this.setDrawingBufferSize=function(A,G,Y){ne=A,Q=G,he=Y,n.width=Math.floor(A*Y),n.height=Math.floor(G*Y),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,G,Y,V){if(A.isVector4)ye.set(A.x,A.y,A.z,A.w);else ye.set(A,G,Y,V);ce.viewport(w.copy(ye).multiplyScalar(he).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,G,Y,V){if(A.isVector4)Ye.set(A.x,A.y,A.z,A.w);else Ye.set(A,G,Y,V);ce.scissor(O.copy(Ye).multiplyScalar(he).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){ce.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(A=!0,G=!0,Y=!0){let V=0;if(A){let z=!1;if(N!==null){let me=N.texture.format;z=me===1033||me===1031||me===1029}if(z){let me=N.texture.type,we=me===1009||me===1014||me===1012||me===1020||me===1017||me===1018,Ge=Le.getClearColor(),Ve=Le.getClearAlpha(),{r:Ze,g:it,b:ke}=Ge;if(we)g[0]=Ze,g[1]=it,g[2]=ke,g[3]=Ve,L.clearBufferuiv(L.COLOR,0,g);else y[0]=Ze,y[1]=it,y[2]=ke,y[3]=Ve,L.clearBufferiv(L.COLOR,0,y)}else V|=L.COLOR_BUFFER_BIT}if(G)V|=L.DEPTH_BUFFER_BIT;if(Y)V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ee,!1),n.removeEventListener("webglcontextrestored",se,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),Se.dispose(),Me.dispose(),ve.dispose(),P.dispose(),S.dispose(),oe.dispose(),at.dispose(),Ft.dispose(),te.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",fn),pe.removeEventListener("sessionend",Xi),Un.stop()};function ee(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Ke.autoReset,G=_e.enabled,Y=_e.autoUpdate,V=_e.needsUpdate,z=_e.type;H(),Ke.autoReset=A,_e.enabled=G,_e.autoUpdate=Y,_e.needsUpdate=V,_e.type=z}function Ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){let G=A.target;G.removeEventListener("dispose",Re),ot(G)}function ot(A){Ht(A),ve.remove(A)}function Ht(A){let G=ve.get(A).programs;if(G!==void 0){if(G.forEach(function(Y){te.releaseProgram(Y)}),A.isShaderMaterial)te.releaseShaderCache(A)}}this.renderBufferDirect=function(A,G,Y,V,z,me){if(G===null)G=De;let we=z.isMesh&&z.matrixWorld.determinant()<0,Ge=dr(A,G,Y,V,z);ce.setMaterial(V,we);let Ve=Y.index,Ze=1;if(V.wireframe===!0){if(Ve=ie.getWireframeAttribute(Y),Ve===void 0)return;Ze=2}let it=Y.drawRange,ke=Y.attributes.position,pt=it.start*Ze,Et=(it.start+it.count)*Ze;if(me!==null)pt=Math.max(pt,me.start*Ze),Et=Math.min(Et,(me.start+me.count)*Ze);if(Ve!==null)pt=Math.max(pt,0),Et=Math.min(Et,Ve.count);else if(ke!==void 0&&ke!==null)pt=Math.max(pt,0),Et=Math.min(Et,ke.count);let Ct=Et-pt;if(Ct<0||Ct===1/0)return;at.setup(z,V,Ge,Y,Ve);let _t,st=$e;if(Ve!==null)_t=k.get(Ve),st=Ne,st.setIndex(_t);if(z.isMesh)if(V.wireframe===!0)ce.setLineWidth(V.wireframeLinewidth*ge()),st.setMode(L.LINES);else st.setMode(L.TRIANGLES);else if(z.isLine){let Oe=V.linewidth;if(Oe===void 0)Oe=1;if(ce.setLineWidth(Oe*ge()),z.isLineSegments)st.setMode(L.LINES);else if(z.isLineLoop)st.setMode(L.LINE_LOOP);else st.setMode(L.LINE_STRIP)}else if(z.isPoints)st.setMode(L.POINTS);else if(z.isSprite)st.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)st.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!de.get("WEBGL_multi_draw")){let{_multiDrawStarts:Oe,_multiDrawCounts:Mn,_multiDrawCount:xt}=z,zt=Ve?k.get(Ve).bytesPerElement:1,Bn=ve.get(V).currentProgram.getUniforms();for(let en=0;en<xt;en++)Bn.setValue(L,"_gl_DrawID",en),st.render(Oe[en]/zt,Mn[en])}else st.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)st.renderInstances(pt,Ct,z.count);else if(Y.isInstancedBufferGeometry){let Oe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Mn=Math.min(Y.instanceCount,Oe);st.renderInstances(pt,Ct,Mn)}else st.render(pt,Ct)};function qt(A,G,Y){if(A.transparent===!0&&A.side===2&&A.forceSinglePass===!1)A.side=1,A.needsUpdate=!0,ti(A,G,Y),A.side=0,A.needsUpdate=!0,ti(A,G,Y),A.side=2;else ti(A,G,Y)}this.compile=function(A,G,Y=null){if(Y===null)Y=A;if(_=Me.get(Y),_.init(G),b.push(_),Y.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(_.pushLight(z),z.castShadow)_.pushShadow(z)}}),A!==Y)A.traverseVisible(function(z){if(z.isLight&&z.layers.test(G.layers)){if(_.pushLight(z),z.castShadow)_.pushShadow(z)}});_.setupLights();let V=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let me=z.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let Ge=me[we];qt(Ge,Y,z),V.add(Ge)}else qt(me,Y,z),V.add(me)}),b.pop(),_=null,V},this.compileAsync=function(A,G,Y=null){let V=this.compile(A,G,Y);return new Promise((z)=>{function me(){if(V.forEach(function(we){if(ve.get(we).currentProgram.isReady())V.delete(we)}),V.size===0){z(A);return}setTimeout(me,10)}if(de.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let Mt=null;function ln(A){if(Mt)Mt(A)}function fn(){Un.stop()}function Xi(){Un.start()}let Un=new Uc;if(Un.setAnimationLoop(ln),typeof self<"u")Un.setContext(self);this.setAnimationLoop=function(A){Mt=A,pe.setAnimationLoop(A),A===null?Un.stop():Un.start()},pe.addEventListener("sessionstart",fn),pe.addEventListener("sessionend",Xi),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(G.parent===null&&G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(pe.enabled===!0&&pe.isPresenting===!0){if(pe.cameraAutoUpdate===!0)pe.updateCamera(G);G=pe.getCamera()}if(A.isScene===!0)A.onBeforeRender(M,A,G,N);if(_=Me.get(A,b.length),_.init(G),b.push(_),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U.setFromProjectionMatrix(fe),xe=this.localClippingEnabled,X=et.init(this.clippingPlanes,xe),v=Se.get(A,x.length),v.init(),x.push(v),pe.enabled===!0&&pe.isPresenting===!0){let me=M.xr.getDepthSensingMesh();if(me!==null)Mi(me,G,-1/0,M.sortObjects)}if(Mi(A,G,0,M.sortObjects),v.finish(),M.sortObjects===!0)v.sort(J,be);if(j=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,j)Le.addToRenderList(v,A);if(this.info.render.frame++,X===!0)et.beginShadows();let Y=_.state.shadowsArray;if(_e.render(Y,A,G),X===!0)et.endShadows();if(this.info.autoReset===!0)this.info.reset();let V=v.opaque,z=v.transmissive;if(_.setupLights(),G.isArrayCamera){let me=G.cameras;if(z.length>0)for(let we=0,Ge=me.length;we<Ge;we++){let Ve=me[we];bi(V,z,A,Ve)}if(j)Le.render(A);for(let we=0,Ge=me.length;we<Ge;we++){let Ve=me[we];Rt(v,A,Ve,Ve.viewport)}}else{if(z.length>0)bi(V,z,A,G);if(j)Le.render(A);Rt(v,A,G)}if(N!==null)Ie.updateMultisampleRenderTarget(N),Ie.updateRenderTargetMipmap(N);if(A.isScene===!0)A.onAfterRender(M,A,G);if(at.resetDefaultState(),W=-1,T=null,b.pop(),b.length>0){if(_=b[b.length-1],X===!0)et.setGlobalState(M.clippingPlanes,_.state.camera)}else _=null;if(x.pop(),x.length>0)v=x[x.length-1];else v=null};function Mi(A,G,Y,V){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(G)}else if(A.isLight){if(_.pushLight(A),A.castShadow)_.pushShadow(A)}else if(A.isSprite){if(!A.frustumCulled||U.intersectsSprite(A)){if(V)Xe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let we=oe.update(A),Ge=A.material;if(Ge.visible)v.push(A,we,Ge,Y,Xe.z,null)}}else if(A.isMesh||A.isLine||A.isPoints){if(!A.frustumCulled||U.intersectsObject(A)){let we=oe.update(A),Ge=A.material;if(V){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();Xe.copy(A.boundingSphere.center)}else{if(we.boundingSphere===null)we.computeBoundingSphere();Xe.copy(we.boundingSphere.center)}Xe.applyMatrix4(A.matrixWorld).applyMatrix4(fe)}if(Array.isArray(Ge)){let Ve=we.groups;for(let Ze=0,it=Ve.length;Ze<it;Ze++){let ke=Ve[Ze],pt=Ge[ke.materialIndex];if(pt&&pt.visible)v.push(A,we,pt,Y,Xe.z,ke)}}else if(Ge.visible)v.push(A,we,Ge,Y,Xe.z,null)}}}let me=A.children;for(let we=0,Ge=me.length;we<Ge;we++)Mi(me[we],G,Y,V)}function Rt(A,G,Y,V){let{opaque:z,transmissive:me,transparent:we}=A;if(_.setupLightsView(Y),X===!0)et.setGlobalState(M.clippingPlanes,Y);if(V)ce.viewport(w.copy(V));if(z.length>0)Si(z,G,Y);if(me.length>0)Si(me,G,Y);if(we.length>0)Si(we,G,Y);ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function bi(A,G,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0)_.state.transmissionRenderTarget[V.id]=new pi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace});let me=_.state.transmissionRenderTarget[V.id],we=V.viewport||w;me.setSize(we.z,we.w);let Ge=M.getRenderTarget();if(M.setRenderTarget(me),M.getClearColor(q),Z=M.getClearAlpha(),Z<1)M.setClearColor(16777215,0.5);if(M.clear(),j)Le.render(Y);let Ve=M.toneMapping;M.toneMapping=0;let Ze=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(_.setupLightsView(V),X===!0)et.setGlobalState(M.clippingPlanes,V);if(Si(A,Y,V),Ie.updateMultisampleRenderTarget(me),Ie.updateRenderTargetMipmap(me),de.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ke=0,pt=G.length;ke<pt;ke++){let Et=G[ke],{object:Ct,geometry:_t,material:st,group:Oe}=Et;if(st.side===2&&Ct.layers.test(V.layers)){let Mn=st.side;st.side=1,st.needsUpdate=!0,Xn(Ct,Y,V,_t,st,Oe),st.side=Mn,st.needsUpdate=!0,it=!0}}if(it===!0)Ie.updateMultisampleRenderTarget(me),Ie.updateRenderTargetMipmap(me)}if(M.setRenderTarget(Ge),M.setClearColor(q,Z),Ze!==void 0)V.viewport=Ze;M.toneMapping=Ve}function Si(A,G,Y){let V=G.isScene===!0?G.overrideMaterial:null;for(let z=0,me=A.length;z<me;z++){let we=A[z],{object:Ge,geometry:Ve}=we,Ze=V===null?we.material:V,it=we.group;if(Ge.layers.test(Y.layers))Xn(Ge,G,Y,Ve,Ze,it)}}function Xn(A,G,Y,V,z,me){if(A.onBeforeRender(M,G,Y,V,z,me),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(M,G,Y,V,A,me),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1)z.side=1,z.needsUpdate=!0,M.renderBufferDirect(Y,G,V,z,A,me),z.side=0,z.needsUpdate=!0,M.renderBufferDirect(Y,G,V,z,A,me),z.side=2;else M.renderBufferDirect(Y,G,V,z,A,me);A.onAfterRender(M,G,Y,V,z,me)}function ti(A,G,Y){if(G.isScene!==!0)G=De;let V=ve.get(A),z=_.state.lights,me=_.state.shadowsArray,we=z.state.version,Ge=te.getParameters(A,z.state,me,G,Y),Ve=te.getProgramCacheKey(Ge),Ze=V.programs;if(V.environment=A.isMeshStandardMaterial?G.environment:null,V.fog=G.fog,V.envMap=(A.isMeshStandardMaterial?S:P).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ze===void 0)A.addEventListener("dispose",Re),Ze=new Map,V.programs=Ze;let it=Ze.get(Ve);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===we)return ni(A,Ge),it}else Ge.uniforms=te.getUniforms(A),A.onBeforeCompile(Ge,M),it=te.acquireProgram(Ge,Ve),Ze.set(Ve,it),V.uniforms=Ge.uniforms;let ke=V.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)ke.clippingPlanes=et.uniform;if(ni(A,Ge),V.needsLights=qi(A),V.lightsStateVersion=we,V.needsLights)ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.directionalShadowMap.value=z.state.directionalShadowMap,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotShadowMap.value=z.state.spotShadowMap,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMap.value=z.state.pointShadowMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix;return V.currentProgram=it,V.uniformsList=null,it}function bs(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=ks.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ni(A,G){let Y=ve.get(A);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function dr(A,G,Y,V,z){if(G.isScene!==!0)G=De;Ie.resetTextureUnits();let me=G.fog,we=V.isMeshStandardMaterial?G.environment:null,Ge=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:"srgb-linear",Ve=(V.isMeshStandardMaterial?S:P).get(V.envMap||we),Ze=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ke=!!Y.morphAttributes.position,pt=!!Y.morphAttributes.normal,Et=!!Y.morphAttributes.color,Ct=0;if(V.toneMapped){if(N===null||N.isXRRenderTarget===!0)Ct=M.toneMapping}let _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,st=_t!==void 0?_t.length:0,Oe=ve.get(V),Mn=_.state.lights;if(X===!0){if(xe===!0||A!==T){let mn=A===T&&V.id===W;et.setState(V,A,mn)}}let xt=!1;if(V.version===Oe.__version){if(Oe.needsLights&&Oe.lightsStateVersion!==Mn.state.version)xt=!0;else if(Oe.outputColorSpace!==Ge)xt=!0;else if(z.isBatchedMesh&&Oe.batching===!1)xt=!0;else if(!z.isBatchedMesh&&Oe.batching===!0)xt=!0;else if(z.isBatchedMesh&&Oe.batchingColor===!0&&z.colorTexture===null)xt=!0;else if(z.isBatchedMesh&&Oe.batchingColor===!1&&z.colorTexture!==null)xt=!0;else if(z.isInstancedMesh&&Oe.instancing===!1)xt=!0;else if(!z.isInstancedMesh&&Oe.instancing===!0)xt=!0;else if(z.isSkinnedMesh&&Oe.skinning===!1)xt=!0;else if(!z.isSkinnedMesh&&Oe.skinning===!0)xt=!0;else if(z.isInstancedMesh&&Oe.instancingColor===!0&&z.instanceColor===null)xt=!0;else if(z.isInstancedMesh&&Oe.instancingColor===!1&&z.instanceColor!==null)xt=!0;else if(z.isInstancedMesh&&Oe.instancingMorph===!0&&z.morphTexture===null)xt=!0;else if(z.isInstancedMesh&&Oe.instancingMorph===!1&&z.morphTexture!==null)xt=!0;else if(Oe.envMap!==Ve)xt=!0;else if(V.fog===!0&&Oe.fog!==me)xt=!0;else if(Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==et.numPlanes||Oe.numIntersection!==et.numIntersection))xt=!0;else if(Oe.vertexAlphas!==Ze)xt=!0;else if(Oe.vertexTangents!==it)xt=!0;else if(Oe.morphTargets!==ke)xt=!0;else if(Oe.morphNormals!==pt)xt=!0;else if(Oe.morphColors!==Et)xt=!0;else if(Oe.toneMapping!==Ct)xt=!0;else if(Oe.morphTargetsCount!==st)xt=!0}else xt=!0,Oe.__version=V.version;let zt=Oe.currentProgram;if(xt===!0)zt=ti(V,G,z);let Bn=!1,en=!1,ii=!1,Nt=zt.getUniforms(),pn=Oe.uniforms;if(ce.useProgram(zt.program))Bn=!0,en=!0,ii=!0;if(V.id!==W)W=V.id,en=!0;if(Bn||T!==A){if(ce.buffers.depth.getReversed())ue.copy(A.projectionMatrix),Nu(ue),Ou(ue),Nt.setValue(L,"projectionMatrix",ue);else Nt.setValue(L,"projectionMatrix",A.projectionMatrix);Nt.setValue(L,"viewMatrix",A.matrixWorldInverse);let cn=Nt.map.cameraPosition;if(cn!==void 0)cn.setValue(L,Be.setFromMatrixPosition(A.matrixWorld));if(Ue.logarithmicDepthBuffer)Nt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)Nt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0);if(T!==A)T=A,en=!0,ii=!0}if(z.isSkinnedMesh){Nt.setOptional(L,z,"bindMatrix"),Nt.setOptional(L,z,"bindMatrixInverse");let mn=z.skeleton;if(mn){if(mn.boneTexture===null)mn.computeBoneTexture();Nt.setValue(L,"boneTexture",mn.boneTexture,Ie)}}if(z.isBatchedMesh){if(Nt.setOptional(L,z,"batchingTexture"),Nt.setValue(L,"batchingTexture",z._matricesTexture,Ie),Nt.setOptional(L,z,"batchingIdTexture"),Nt.setValue(L,"batchingIdTexture",z._indirectTexture,Ie),Nt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null)Nt.setValue(L,"batchingColorTexture",z._colorsTexture,Ie)}let tn=Y.morphAttributes;if(tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)ct.update(z,Y,zt);if(en||Oe.receiveShadow!==z.receiveShadow)Oe.receiveShadow=z.receiveShadow,Nt.setValue(L,"receiveShadow",z.receiveShadow);if(V.isMeshGouraudMaterial&&V.envMap!==null)pn.envMap.value=Ve,pn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1;if(V.isMeshStandardMaterial&&V.envMap===null&&G.environment!==null)pn.envMapIntensity.value=G.environmentIntensity;if(en){if(Nt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights)Ss(pn,ii);if(me&&V.fog===!0)qe.refreshFogUniforms(pn,me);qe.refreshMaterialUniforms(pn,V,he,Q,_.state.transmissionRenderTarget[A.id]),ks.upload(L,bs(Oe),pn,Ie)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)ks.upload(L,bs(Oe),pn,Ie),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)Nt.setValue(L,"center",z.center);if(Nt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(L,"normalMatrix",z.normalMatrix),Nt.setValue(L,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let mn=V.uniformsGroups;for(let cn=0,bn=mn.length;cn<bn;cn++){let Hn=mn[cn];Ft.update(Hn,zt),Ft.bind(Hn,zt)}}return zt}function Ss(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function qi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}if(this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,G,Y){ve.get(A.texture).__webglTexture=G,ve.get(A.depthTexture).__webglTexture=Y;let V=ve.get(A);if(V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=Y===void 0,!V.__autoAllocateDepthBuffer){if(de.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(A,G){let Y=ve.get(A);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Y=0){N=A,D=G,R=Y;let V=!0,z=null,me=!1,we=!1;if(A){let Ve=ve.get(A);if(Ve.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Ve.__webglFramebuffer===void 0)Ie.setupRenderTarget(A);else if(Ve.__hasExternalTextures)Ie.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Ve.__boundDepthTexture!==ke){if(ke!==null&&ve.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(A)}}let Ze=A.texture;if(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)we=!0;let it=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(it[G]))z=it[G][Y];else z=it[G];me=!0}else if(A.samples>0&&Ie.useMultisampledRTT(A)===!1)z=ve.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(it))z=it[Y];else z=it;w.copy(A.viewport),O.copy(A.scissor),K=A.scissorTest}else w.copy(ye).multiplyScalar(he).floor(),O.copy(Ye).multiplyScalar(he).floor(),K=Qe;if(ce.bindFramebuffer(L.FRAMEBUFFER,z)&&V)ce.drawBuffers(A,z);if(ce.viewport(w),ce.scissor(O),ce.setScissorTest(K),me){let Ve=ve.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ve.__webglTexture,Y)}else if(we){let Ve=ve.get(A.texture),Ze=G||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,Y||0,Ze)}W=-1},this.readRenderTargetPixels=function(A,G,Y,V,z,me,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0)Ge=Ge[we];if(Ge){ce.bindFramebuffer(L.FRAMEBUFFER,Ge);try{let Ve=A.texture,{format:Ze,type:it}=Ve;if(!Ue.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(G>=0&&G<=A.width-V&&(Y>=0&&Y<=A.height-z))L.readPixels(G,Y,V,z,rt.convert(Ze),rt.convert(it),me)}finally{let Ve=N!==null?ve.get(N).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,G,Y,V,z,me,we){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0)Ge=Ge[we];if(Ge){let Ve=A.texture,{format:Ze,type:it}=Ve;if(!Ue.textureFormatReadable(Ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(it))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-V&&(Y>=0&&Y<=A.height-z)){ce.bindFramebuffer(L.FRAMEBUFFER,Ge);let ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),L.readPixels(G,Y,V,z,rt.convert(Ze),rt.convert(it),0);let pt=N!==null?ve.get(N).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,pt);let Et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fu(L,Et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.deleteBuffer(ke),L.deleteSync(Et),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,Y=0){if(A.isTexture!==!0)Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1];let V=Math.pow(2,-Y),z=Math.floor(A.image.width*V),me=Math.floor(A.image.height*V),we=G!==null?G.x:0,Ge=G!==null?G.y:0;Ie.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,we,Ge,z,me),ce.unbindTexture()},this.copyTextureToTexture=function(A,G,Y=null,V=null,z=0){if(A.isTexture!==!0)Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1],G=arguments[2],z=arguments[3]||0,Y=null;let me,we,Ge,Ve,Ze,it,ke,pt,Et,Ct=A.isCompressedTexture?A.mipmaps[z]:A.image;if(Y!==null)me=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Ge=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ze=Y.min.y,it=Y.isBox3?Y.min.z:0;else me=Ct.width,we=Ct.height,Ge=Ct.depth||1,Ve=0,Ze=0,it=0;if(V!==null)ke=V.x,pt=V.y,Et=V.z;else ke=0,pt=0,Et=0;let _t=rt.convert(G.format),st=rt.convert(G.type),Oe;if(G.isData3DTexture)Ie.setTexture3D(G,0),Oe=L.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Ie.setTexture2DArray(G,0),Oe=L.TEXTURE_2D_ARRAY;else Ie.setTexture2D(G,0),Oe=L.TEXTURE_2D;L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let Mn=L.getParameter(L.UNPACK_ROW_LENGTH),xt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zt=L.getParameter(L.UNPACK_SKIP_PIXELS),Bn=L.getParameter(L.UNPACK_SKIP_ROWS),en=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,it);let ii=A.isDataArrayTexture||A.isData3DTexture,Nt=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let pn=ve.get(A),tn=ve.get(G),mn=ve.get(pn.__renderTarget),cn=ve.get(tn.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,mn.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let bn=0;bn<Ge;bn++){if(ii)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(A).__webglTexture,z,it+bn);if(A.isDepthTexture){if(Nt)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,z,Et+bn);L.blitFramebuffer(Ve,Ze,me,we,ke,pt,me,we,L.DEPTH_BUFFER_BIT,L.NEAREST)}else if(Nt)L.copyTexSubImage3D(Oe,z,ke,pt,Et+bn,Ve,Ze,me,we);else L.copyTexSubImage2D(Oe,z,ke,pt,Et+bn,Ve,Ze,me,we)}ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Nt)if(A.isDataTexture||A.isData3DTexture)L.texSubImage3D(Oe,z,ke,pt,Et,me,we,Ge,_t,st,Ct.data);else if(G.isCompressedArrayTexture)L.compressedTexSubImage3D(Oe,z,ke,pt,Et,me,we,Ge,_t,Ct.data);else L.texSubImage3D(Oe,z,ke,pt,Et,me,we,Ge,_t,st,Ct);else if(A.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,z,ke,pt,me,we,_t,st,Ct.data);else if(A.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,z,ke,pt,Ct.width,Ct.height,_t,Ct.data);else L.texSubImage2D(L.TEXTURE_2D,z,ke,pt,me,we,_t,st,Ct);if(L.pixelStorei(L.UNPACK_ROW_LENGTH,Mn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,en),z===0&&G.generateMipmaps)L.generateMipmap(Oe);ce.unbindTexture()},this.copyTextureToTexture3D=function(A,G,Y=null,V=null,z=0){if(A.isTexture!==!0)Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,V=arguments[1]||null,A=arguments[2],G=arguments[3],z=arguments[4]||0;return Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,Y,V,z)},this.initRenderTarget=function(A){if(ve.get(A).__webglFramebuffer===void 0)Ie.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Ie.setTextureCube(A,0);else if(A.isData3DTexture)Ie.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Ie.setTexture2DArray(A,0);else Ie.setTexture2D(A,0);ce.unbindTexture()},this.resetState=function(){D=0,R=0,N=null,ce.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=gt._getDrawingBufferColorSpace(t),n.unpackColorSpace=gt._getUnpackColorSpace()}}class so{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new We(t),this.near=n,this.far=s}clone(){return new so(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ta extends Lt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Qs{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,s){t*=this.stride,s*=n.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=n.array[s+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=An();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=An();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var rn=new I;class Li{constructor(t,n,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,s=this.data.count;n<s;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix4(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)rn.fromBufferAttribute(this,n),rn.applyNormalMatrix(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)rn.fromBufferAttribute(this,n),rn.transformDirection(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}getComponent(t,n){let s=this.array[t*this.data.stride+this.offset+n];if(this.normalized)s=Fn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=It(s,this.array);return this.data.array[t*this.data.stride+this.offset+n]=s,this}setX(t,n){if(this.normalized)n=It(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=It(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=It(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=It(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=Fn(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=Fn(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=Fn(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=Fn(n,this.array);return n}setXY(t,n,s){if(t=t*this.data.stride+this.offset,this.normalized)n=It(n,this.array),s=It(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this}setXYZ(t,n,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=It(n,this.array),s=It(s,this.array),o=It(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)n=It(n,this.array),s=It(s,this.array),o=It(o,this.array),a=It(a,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return new Bt(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Li(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class er extends yn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var as,Is=new I,ls=new I,cs=new I,hs=new le,Ls=new le,jc=new nt,Dr=new I,Fs=new I,Ur=new I,Yl=new le,Zo=new le,Kl=new le;class tr extends Lt{constructor(t=new er){super();if(this.isSprite=!0,this.type="Sprite",as===void 0){as=new Ut;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new Qs(n,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Li(s,3,0,!1)),as.setAttribute("uv",new Li(s,2,3,!1))}this.geometry=as,this.material=t,this.center=new le(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ls.setFromMatrixScale(this.matrixWorld),jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ls.multiplyScalar(-cs.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Br(Dr.set(-0.5,-0.5,0),cs,l,ls,o,a),Br(Fs.set(0.5,-0.5,0),cs,l,ls,o,a),Br(Ur.set(0.5,0.5,0),cs,l,ls,o,a),Yl.set(0,0),Zo.set(1,0),Kl.set(1,1);let c=t.ray.intersectTriangle(Dr,Fs,Ur,!1,Is);if(c===null){if(Br(Fs.set(-0.5,0.5,0),cs,l,ls,o,a),Zo.set(0,1),c=t.ray.intersectTriangle(Dr,Ur,Fs,!1,Is),c===null)return}let h=t.ray.origin.distanceTo(Is);if(h<t.near||h>t.far)return;n.push({distance:h,point:Is.clone(),uv:Tn.getInterpolation(Is,Dr,Fs,Ur,Yl,Zo,Kl,new le),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Br(t,n,s,o,a,l){if(hs.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)Ls.x=l*hs.x-a*hs.y,Ls.y=a*hs.x+l*hs.y;else Ls.copy(hs);t.copy(n),t.x+=Ls.x,t.y+=Ls.y,t.applyMatrix4(jc)}var Jl=new I,$l=new St,Zl=new St,Pg=new I,jl=new nt,Hr=new I,jo=new Rn,Ql=new nt,Qo=new Zs;class Aa extends Te{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new hn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Rn;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Hr),this.boundingSphere.expandByPoint(Hr)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(jo.copy(this.boundingSphere),jo.applyMatrix4(o),t.ray.intersectsSphere(jo)===!1)return;if(Ql.copy(o).invert(),Qo.copy(t.ray).applyMatrix4(Ql),this.boundingBox!==null){if(Qo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,Qo)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new St,n=this.geometry.attributes.skinWeight;for(let s=0,o=n.count;s<o;s++){t.fromBufferAttribute(n,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);n.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let s=this.skeleton,o=this.geometry;$l.fromBufferAttribute(o.attributes.skinIndex,t),Zl.fromBufferAttribute(o.attributes.skinWeight,t),Jl.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let a=0;a<4;a++){let l=Zl.getComponent(a);if(l!==0){let c=$l.getComponent(a);jl.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),n.addScaledVector(Pg.copy(Jl).applyMatrix4(jl),l)}}return n.applyMatrix4(this.bindMatrixInverse)}}class ro extends Lt{constructor(){super();this.isBone=!0,this.type="Bone"}}class wa extends Xt{constructor(t=null,n=1,s=1,o,a,l,c,h,u=1003,d=1003,p,m){super(null,l,c,h,u,d,o,a,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ec=new nt,Ig=new nt;class oo{constructor(t=[],n=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let s=new nt;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,n=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:Ig;ec.multiplyMatrices(c,n[a]),ec.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new oo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let s=new wa(n,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=s,this}getBoneByName(t){for(let n=0,s=this.bones.length;n<s;n++){let o=this.bones[n];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=n[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new ro;this.bones.push(l),this.boneInverses.push(new nt().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,s=this.boneInverses;for(let o=0,a=n.length;o<a;o++){let l=n[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class _s extends Bt{constructor(t,n,s,o=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var us=new nt,tc=new nt,zr=[],nc=new hn,Lg=new nt,Ns=new Te,Os=new Rn;class Wn extends Te{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,Lg)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new hn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,us),nc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(nc)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Rn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,us),Os.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Os)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,n){let s=this.matrixWorld,o=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Os.copy(this.boundingSphere),Os.applyMatrix4(s),t.ray.intersectsSphere(Os)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,us),tc.multiplyMatrices(s,us),Ns.matrixWorld=tc,Ns.raycast(t,zr);for(let l=0,c=zr.length;l<c;l++){let h=zr[l];h.instanceId=a,h.object=this,n.push(h)}zr.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new wa(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class ao extends yn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var $r=new I,Zr=new I,ic=new nt,Ds=new Zs,Gr=new Rn,ea=new I,sc=new I;class nr extends Lt{constructor(t=new Ut,n=new ao){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[0];for(let o=1,a=n.count;o<a;o++)$r.fromBufferAttribute(n,o-1),Zr.fromBufferAttribute(n,o),s[o]=s[o-1],s[o]+=$r.distanceTo(Zr);t.setAttribute("lineDistance",new bt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Gr.copy(s.boundingSphere),Gr.applyMatrix4(o),Gr.radius+=a,t.ray.intersectsSphere(Gr)===!1)return;ic.copy(o).invert(),Ds.copy(t.ray).applyMatrix4(ic);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let f=Math.max(0,l.start),g=Math.min(d.count,l.start+l.count);for(let y=f,v=g-1;y<v;y+=u){let _=d.getX(y),x=d.getX(y+1),b=kr(this,t,Ds,h,_,x);if(b)n.push(b)}if(this.isLineLoop){let y=d.getX(g-1),v=d.getX(f),_=kr(this,t,Ds,h,y,v);if(_)n.push(_)}}else{let f=Math.max(0,l.start),g=Math.min(m.count,l.start+l.count);for(let y=f,v=g-1;y<v;y+=u){let _=kr(this,t,Ds,h,y,y+1);if(_)n.push(_)}if(this.isLineLoop){let y=kr(this,t,Ds,h,g-1,f);if(y)n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function kr(t,n,s,o,a,l){let c=t.geometry.attributes.position;if($r.fromBufferAttribute(c,a),Zr.fromBufferAttribute(c,l),s.distanceSqToSegment($r,Zr,ea,sc)>o)return;ea.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(ea);if(u<n.near||u>n.far)return;return{distance:u,point:sc.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var rc=new I,oc=new I;class Ra extends nr{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[];for(let o=0,a=n.count;o<a;o+=2)rc.fromBufferAttribute(n,o),oc.fromBufferAttribute(n,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+rc.distanceTo(oc);t.setAttribute("lineDistance",new bt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ca extends nr{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class Di extends yn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ac=new nt,la=new Zs,Wr=new Rn,Vr=new I;class Ui extends Lt{constructor(t=new Ut,n=new Di){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Wr.copy(s.boundingSphere),Wr.applyMatrix4(o),Wr.radius+=a,t.ray.intersectsSphere(Wr)===!1)return;ac.copy(o).invert(),la.copy(t.ray).applyMatrix4(ac);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,p=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),f=Math.min(u.count,l.start+l.count);for(let g=m,y=f;g<y;g++){let v=u.getX(g);Vr.fromBufferAttribute(p,v),lc(Vr,v,h,o,t,n,this)}}else{let m=Math.max(0,l.start),f=Math.min(p.count,l.start+l.count);for(let g=m,y=f;g<y;g++)Vr.fromBufferAttribute(p,g),lc(Vr,g,h,o,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function lc(t,n,s,o,a,l,c){let h=la.distanceSqToPoint(t);if(h<s){let u=new I;la.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class ir extends Xt{constructor(t,n,s,o,a,l,c,h,u){super(t,n,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let s=this.getUtoTmapping(t);return this.getPoint(s,n)}getPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));return n}getSpacedPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPointAt(s/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],s,o=this.getPoint(0),a=0;n.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),n.push(a),o=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let s=this.getLengths(),o=0,a=s.length,l;if(n)l=n;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,f=(l-d)/m;return(o+f)/(a-1)}getTangent(t,n){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=n||(l.isVector2?new le:new I);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,n){let s=this.getUtoTmapping(t);return this.getTangent(s,n)}computeFrenetFrames(t,n){let s=new I,o=[],a=[],l=[],c=new I,h=new nt;for(let f=0;f<=t;f++){let g=f/t;o[f]=this.getTangentAt(g,new I)}a[0]=new I,l[0]=new I;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),p=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(p<=u)u=p,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),l[f]=l[f-1].clone(),c.crossVectors(o[f-1],o[f]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(Jt(o[f-1].dot(o[f]),-1,1));a[f].applyMatrix4(h.makeRotationAxis(c,g))}l[f].crossVectors(o[f],a[f])}if(n===!0){let f=Math.acos(Jt(a[0].dot(a[t]),-1,1));if(f/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)f=-f;for(let g=1;g<=t;g++)a[g].applyMatrix4(h.makeRotationAxis(o[g],f*g)),l[g].crossVectors(o[g],a[g])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lo extends On{constructor(t=0,n=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new le){let s=n,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,f=u-this.aY;h=m*d-f*p+this.aX,u=m*p+f*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qc extends lo{constructor(t,n,s,o,a,l){super(t,n,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Pa(){let t=0,n=0,s=0,o=0;function a(l,c,h,u){t=l,n=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,p,m){let f=(c-l)/d-(h-l)/(d+p)+(h-c)/p,g=(h-c)/p-(u-c)/(p+m)+(u-h)/m;f*=p,g*=p,a(c,h,f,g)},calc:function(l){let c=l*l,h=c*l;return t+n*l+s*c+o*h}}}var Xr=new I,ta=new Pa,na=new Pa,ia=new Pa;class co extends On{constructor(t=[],n=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=s,this.tension=o}getPoint(t,n=new I){let s=n,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else Xr.subVectors(o[0],o[1]).add(o[0]),u=Xr;let p=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else Xr.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=Xr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,g=Math.pow(u.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(m),f),v=Math.pow(m.distanceToSquared(d),f);if(y<0.0001)y=1;if(g<0.0001)g=y;if(v<0.0001)v=y;ta.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,g,y,v),na.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,g,y,v),ia.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,g,y,v)}else if(this.curveType==="catmullrom")ta.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),na.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),ia.initCatmullRom(u.z,p.z,m.z,d.z,this.tension);return s.set(ta.calc(h),na.calc(h),ia.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new I().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(t,n,s,o,a){let l=(o-n)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function Fg(t,n){let s=1-t;return s*s*n}function Ng(t,n){return 2*(1-t)*t*n}function Og(t,n){return t*t*n}function Ws(t,n,s,o){return Fg(t,n)+Ng(t,s)+Og(t,o)}function Dg(t,n){let s=1-t;return s*s*s*n}function Ug(t,n){let s=1-t;return 3*s*s*t*n}function Bg(t,n){return 3*(1-t)*t*t*n}function Hg(t,n){return t*t*t*n}function Vs(t,n,s,o,a){return Dg(t,n)+Ug(t,s)+Bg(t,o)+Hg(t,a)}class Ia extends On{constructor(t=new le,n=new le,s=new le,o=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Vs(t,o.x,a.x,l.x,c.x),Vs(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eh extends On{constructor(t=new I,n=new I,s=new I,o=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new I){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Vs(t,o.x,a.x,l.x,c.x),Vs(t,o.y,a.y,l.y,c.y),Vs(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class La extends On{constructor(t=new le,n=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new le){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends On{constructor(t=new I,n=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fa extends On{constructor(t=new le,n=new le,s=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new le){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Ws(t,o.x,a.x,l.x),Ws(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Na extends On{constructor(t=new I,n=new I,s=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new I){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Ws(t,o.x,a.x,l.x),Ws(t,o.y,a.y,l.y),Ws(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oa extends On{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new le){let s=n,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(cc(c,h.x,u.x,d.x,p.x),cc(c,h.y,u.y,d.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new le().fromArray(o))}return this}}var jr=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:co,CubicBezierCurve:Ia,CubicBezierCurve3:eh,EllipseCurve:lo,LineCurve:La,LineCurve3:th,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Na,SplineCurve:Oa});class nh extends On{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[s](n,t))}return this}getPoint(t,n){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let s=0,o=this.curves.length;s<o;s++)n+=this.curves[s].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;n.push(d),s=d}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,s=this.curves.length;n<s;n++){let o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(new jr[o.type]().fromJSON(o))}return this}}class Qr extends nh{constructor(t){super();if(this.type="Path",this.currentPoint=new le,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,s=t.length;n<s;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let s=new La(this.currentPoint.clone(),new le(t,n));return this.curves.push(s),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,s,o){let a=new Fa(this.currentPoint.clone(),new le(t,n),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,n,s,o,a,l){let c=new Ia(this.currentPoint.clone(),new le(t,n),new le(s,o),new le(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),s=new Oa(n);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,s,o,a,l),this}absarc(t,n,s,o,a,l){return this.absellipse(t,n,s,s,o,a,l),this}ellipse(t,n,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,s,o,a,l,c,h),this}absellipse(t,n,s,o,a,l,c,h){let u=new lo(t,n,s,o,a,l,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sr extends Ut{constructor(t=[new le(0,-0.5),new le(0.5,0),new le(0,0.5)],n=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:s,phiLength:o},n=Math.floor(n),o=Jt(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/n,p=new I,m=new le,f=new I,g=new I,y=new I,v=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:v=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,f.x=_*1,f.y=-v,f.z=_*0,y.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case t.length-1:h.push(y.x,y.y,y.z);break;default:v=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,f.x=_*1,f.y=-v,f.z=_*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),h.push(f.x,f.y,f.z),y.copy(g)}for(let x=0;x<=n;x++){let b=s+x*d*o,M=Math.sin(b),E=Math.cos(b);for(let D=0;D<=t.length-1;D++){p.x=t[D].x*M,p.y=t[D].y,p.z=t[D].x*E,l.push(p.x,p.y,p.z),m.x=x/n,m.y=D/(t.length-1),c.push(m.x,m.y);let R=h[3*D+0]*M,N=h[3*D+1],W=h[3*D+0]*E;u.push(R,N,W)}}for(let x=0;x<n;x++)for(let b=0;b<t.length-1;b++){let M=b+x*t.length,E=M,D=M+t.length,R=M+t.length+1,N=M+1;a.push(E,D,N),a.push(R,N,D)}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("uv",new bt(c,2)),this.setAttribute("normal",new bt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.points,t.segments,t.phiStart,t.phiLength)}}class ho extends sr{constructor(t=1,n=1,s=4,o=8){let a=new Qr;a.absarc(0,-n/2,t,Math.PI*1.5,0),a.absarc(0,n/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:s,radialSegments:o}}static fromJSON(t){return new ho(t.radius,t.length,t.capSegments,t.radialSegments)}}class vn extends Ut{constructor(t=1,n=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],p=[],m=[],f=[],g=0,y=[],v=s/2,_=0;if(x(),l===!1){if(t>0)b(!0);if(n>0)b(!1)}this.setIndex(d),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(f,2));function x(){let M=new I,E=new I,D=0,R=(n-t)/s;for(let N=0;N<=a;N++){let W=[],T=N/a,w=T*(n-t)+t;for(let O=0;O<=o;O++){let K=O/o,q=K*h+c,Z=Math.sin(q),ne=Math.cos(q);E.x=w*Z,E.y=-T*s+v,E.z=w*ne,p.push(E.x,E.y,E.z),M.set(Z,R,ne).normalize(),m.push(M.x,M.y,M.z),f.push(K,1-T),W.push(g++)}y.push(W)}for(let N=0;N<o;N++)for(let W=0;W<a;W++){let T=y[W][N],w=y[W+1][N],O=y[W+1][N+1],K=y[W][N+1];if(t>0||W!==0)d.push(T,w,K),D+=3;if(n>0||W!==a-1)d.push(w,O,K),D+=3}u.addGroup(_,D,0),_+=D}function b(M){let E=g,D=new le,R=new I,N=0,W=M===!0?t:n,T=M===!0?1:-1;for(let O=1;O<=o;O++)p.push(0,v*T,0),m.push(0,T,0),f.push(0.5,0.5),g++;let w=g;for(let O=0;O<=o;O++){let q=O/o*h+c,Z=Math.cos(q),ne=Math.sin(q);R.x=W*ne,R.y=v*T,R.z=W*Z,p.push(R.x,R.y,R.z),m.push(0,T,0),D.x=Z*0.5+0.5,D.y=ne*0.5*T+0.5,f.push(D.x,D.y),g++}for(let O=0;O<o;O++){let K=E+O,q=w+O;if(M===!0)d.push(q,q+1,K);else d.push(q+1,q,K);N+=3}u.addGroup(_,N,M===!0?1:2),_+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class uo extends vn{constructor(t=1,n=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,n,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new uo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bi extends Qr{constructor(t){super(t);this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let s=0,o=this.holes.length;s<o;s++)n[s]=this.holes[s].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,s=this.holes.length;n<s;n++){let o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,s=t.holes.length;n<s;n++){let o=t.holes[n];this.holes.push(new Qr().fromJSON(o))}return this}}var zg={triangulate:function(t,n,s=2){let o=n&&n.length,a=o?n[0]*s:t.length,l=ih(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,p,m,f,g;if(o)l=Xg(t,n,l,s);if(t.length>80*s){h=d=t[0],u=p=t[1];for(let y=s;y<a;y+=s){if(m=t[y],f=t[y+1],m<h)h=m;if(f<u)u=f;if(m>d)d=m;if(f>p)p=f}g=Math.max(d-h,p-u),g=g!==0?32767/g:0}return Ys(l,c,s,h,u,g,0),c}};function ih(t,n,s,o,a){let l,c;if(a===n0(t,n,s,o)>0)for(l=n;l<s;l+=o)c=hc(l,t[l],t[l+1],c);else for(l=s-o;l>=n;l-=o)c=hc(l,t[l],t[l+1],c);if(c&&fo(c,c.next))Js(c),c=c.next;return c}function Fi(t,n){if(!t)return t;if(!n)n=t;let s=t,o;do if(o=!1,!s.steiner&&(fo(s,s.next)||Gt(s.prev,s,s.next)===0)){if(Js(s),s=n=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==n);return n}function Ys(t,n,s,o,a,l,c){if(!t)return;if(!c&&l)$g(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?kg(t,o,a,l):Gg(t)){n.push(u.i/s|0),n.push(t.i/s|0),n.push(d.i/s|0),Js(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)Ys(Fi(t),n,s,o,a,l,1);else if(c===1)t=Wg(Fi(t),n,s),Ys(t,n,s,o,a,l,2);else if(c===2)Vg(t,n,s,o,a,l);break}}}function Gg(t){let n=t.prev,s=t,o=t.next;if(Gt(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,y=o.next;while(y!==n){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&fs(a,h,l,u,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function kg(t,n,s,o){let a=t.prev,l=t,c=t.next;if(Gt(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,p=a.y,m=l.y,f=c.y,g=h<u?h<d?h:d:u<d?u:d,y=p<m?p<f?p:f:m<f?m:f,v=h>u?h>d?h:d:u>d?u:d,_=p>m?p>f?p:f:m>f?m:f,x=ca(g,y,n,s,o),b=ca(v,_,n,s,o),{prevZ:M,nextZ:E}=t;while(M&&M.z>=x&&E&&E.z<=b){if(M.x>=g&&M.x<=v&&M.y>=y&&M.y<=_&&M!==a&&M!==c&&fs(h,p,u,m,d,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,E.x>=g&&E.x<=v&&E.y>=y&&E.y<=_&&E!==a&&E!==c&&fs(h,p,u,m,d,f,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}while(M&&M.z>=x){if(M.x>=g&&M.x<=v&&M.y>=y&&M.y<=_&&M!==a&&M!==c&&fs(h,p,u,m,d,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(E&&E.z<=b){if(E.x>=g&&E.x<=v&&E.y>=y&&E.y<=_&&E!==a&&E!==c&&fs(h,p,u,m,d,f,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Wg(t,n,s){let o=t;do{let a=o.prev,l=o.next.next;if(!fo(a,l)&&sh(a,o,o.next,l)&&Ks(a,l)&&Ks(l,a))n.push(a.i/s|0),n.push(o.i/s|0),n.push(l.i/s|0),Js(o),Js(o.next),o=t=l;o=o.next}while(o!==t);return Fi(o)}function Vg(t,n,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&Qg(c,h)){let u=rh(c,h);c=Fi(c,c.next),u=Fi(u,u.next),Ys(c,n,s,o,a,l,0),Ys(u,n,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function Xg(t,n,s,o){let a=[],l,c,h,u,d;for(l=0,c=n.length;l<c;l++){if(h=n[l]*o,u=l<c-1?n[l+1]*o:t.length,d=ih(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(jg(d))}a.sort(qg);for(l=0;l<a.length;l++)s=Yg(a[l],s);return s}function qg(t,n){return t.x-n.x}function Yg(t,n){let s=Kg(t,n);if(!s)return n;let o=rh(s,t);return Fi(o,o.next),Fi(s,s.next)}function Kg(t,n){let s=n,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let f=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(f<=l&&f>o){if(o=f,a=s.x<s.next.x?s:s.next,f===l)return a}}s=s.next}while(s!==n);if(!a)return null;let h=a,u=a.x,d=a.y,p=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&fs(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),Ks(s,t)&&(m<p||m===p&&(s.x>a.x||s.x===a.x&&Jg(a,s))))a=s,p=m}s=s.next}while(s!==h);return a}function Jg(t,n){return Gt(t.prev,t,n.prev)<0&&Gt(n.next,t,t.next)<0}function $g(t,n,s,o){let a=t;do{if(a.z===0)a.z=ca(a.x,a.y,n,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Zg(a)}function Zg(t){let n,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(n=0;n<d;n++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function ca(t,n,s,o,a){return t=(t-s)*a|0,n=(n-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function jg(t){let n=t,s=t;do{if(n.x<s.x||n.x===s.x&&n.y<s.y)s=n;n=n.next}while(n!==t);return s}function fs(t,n,s,o,a,l,c,h){return(a-c)*(n-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(n-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function Qg(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!e0(t,n)&&(Ks(t,n)&&Ks(n,t)&&t0(t,n)&&(Gt(t.prev,t,n.prev)||Gt(t,n.prev,n))||fo(t,n)&&Gt(t.prev,t,t.next)>0&&Gt(n.prev,n,n.next)>0)}function Gt(t,n,s){return(n.y-t.y)*(s.x-n.x)-(n.x-t.x)*(s.y-n.y)}function fo(t,n){return t.x===n.x&&t.y===n.y}function sh(t,n,s,o){let a=Yr(Gt(t,n,s)),l=Yr(Gt(t,n,o)),c=Yr(Gt(s,o,t)),h=Yr(Gt(s,o,n));if(a!==l&&c!==h)return!0;if(a===0&&qr(t,s,n))return!0;if(l===0&&qr(t,o,n))return!0;if(c===0&&qr(s,t,o))return!0;if(h===0&&qr(s,n,o))return!0;return!1}function qr(t,n,s){return n.x<=Math.max(t.x,s.x)&&n.x>=Math.min(t.x,s.x)&&n.y<=Math.max(t.y,s.y)&&n.y>=Math.min(t.y,s.y)}function Yr(t){return t>0?1:t<0?-1:0}function e0(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&sh(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}function Ks(t,n){return Gt(t.prev,t,t.next)<0?Gt(t,n,t.next)>=0&&Gt(t,t.prev,n)>=0:Gt(t,n,t.prev)<0||Gt(t,t.next,n)<0}function t0(t,n){let s=t,o=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function rh(t,n){let s=new ha(t.i,t.x,t.y),o=new ha(n.i,n.x,n.y),a=t.next,l=n.prev;return t.next=n,n.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function hc(t,n,s,o){let a=new ha(t,n,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function Js(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ha(t,n,s){this.i=t,this.x=n,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n0(t,n,s,o){let a=0;for(let l=n,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class Xs{static area(t){let n=t.length,s=0;for(let o=n-1,a=0;a<n;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return Xs.area(t)<0}static triangulateShape(t,n){let s=[],o=[],a=[];uc(t),dc(s,t);let l=t.length;n.forEach(uc);for(let h=0;h<n.length;h++)o.push(l),l+=n[h].length,dc(s,n[h]);let c=zg.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function uc(t){let n=t.length;if(n>2&&t[n-1].equals(t[0]))t.pop()}function dc(t,n){for(let s=0;s<n.length;s++)t.push(n[s].x),t.push(n[s].y)}class Hi extends Ut{constructor(t=new Bi([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),n={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.computeVertexNormals();function l(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:0.2,g=n.bevelSize!==void 0?n.bevelSize:f-0.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:i0,b,M=!1,E,D,R,N;if(_)b=_.getSpacedPoints(d),M=!0,m=!1,E=_.computeFrenetFrames(d,!1),D=new I,R=new I,N=new I;if(!m)v=0,f=0,g=0,y=0;let W=c.extractPoints(u),{shape:T,holes:w}=W;if(!Xs.isClockWise(T)){T=T.reverse();for(let j=0,ge=w.length;j<ge;j++){let L=w[j];if(Xs.isClockWise(L))w[j]=L.reverse()}}let K=Xs.triangulateShape(T,w),q=T;for(let j=0,ge=w.length;j<ge;j++){let L=w[j];T=T.concat(L)}function Z(j,ge,L){if(!ge)console.error("THREE.ExtrudeGeometry: vec does not exist");return j.clone().addScaledVector(ge,L)}let ne=T.length,Q=K.length;function he(j,ge,L){let Ce,de,Ue,ce=j.x-ge.x,Ke=j.y-ge.y,ve=L.x-j.x,Ie=L.y-j.y,P=ce*ce+Ke*Ke,S=ce*Ie-Ke*ve;if(Math.abs(S)>Number.EPSILON){let k=Math.sqrt(P),ie=Math.sqrt(ve*ve+Ie*Ie),oe=ge.x-Ke/k,te=ge.y+ce/k,qe=L.x-Ie/ie,Se=L.y+ve/ie,Me=((qe-oe)*Ie-(Se-te)*ve)/(ce*Ie-Ke*ve);Ce=oe+ce*Me-j.x,de=te+Ke*Me-j.y;let et=Ce*Ce+de*de;if(et<=2)return new le(Ce,de);else Ue=Math.sqrt(et/2)}else{let k=!1;if(ce>Number.EPSILON){if(ve>Number.EPSILON)k=!0}else if(ce<-Number.EPSILON){if(ve<-Number.EPSILON)k=!0}else if(Math.sign(Ke)===Math.sign(Ie))k=!0;if(k)Ce=-Ke,de=ce,Ue=Math.sqrt(P);else Ce=ce,de=Ke,Ue=Math.sqrt(P/2)}return new le(Ce/Ue,de/Ue)}let J=[];for(let j=0,ge=q.length,L=ge-1,Ce=j+1;j<ge;j++,L++,Ce++){if(L===ge)L=0;if(Ce===ge)Ce=0;J[j]=he(q[j],q[L],q[Ce])}let be=[],ye,Ye=J.concat();for(let j=0,ge=w.length;j<ge;j++){let L=w[j];ye=[];for(let Ce=0,de=L.length,Ue=de-1,ce=Ce+1;Ce<de;Ce++,Ue++,ce++){if(Ue===de)Ue=0;if(ce===de)ce=0;ye[Ce]=he(L[Ce],L[Ue],L[ce])}be.push(ye),Ye=Ye.concat(ye)}for(let j=0;j<v;j++){let ge=j/v,L=f*Math.cos(ge*Math.PI/2),Ce=g*Math.sin(ge*Math.PI/2)+y;for(let de=0,Ue=q.length;de<Ue;de++){let ce=Z(q[de],J[de],Ce);ue(ce.x,ce.y,-L)}for(let de=0,Ue=w.length;de<Ue;de++){let ce=w[de];ye=be[de];for(let Ke=0,ve=ce.length;Ke<ve;Ke++){let Ie=Z(ce[Ke],ye[Ke],Ce);ue(Ie.x,Ie.y,-L)}}}let Qe=g+y;for(let j=0;j<ne;j++){let ge=m?Z(T[j],Ye[j],Qe):T[j];if(!M)ue(ge.x,ge.y,0);else R.copy(E.normals[0]).multiplyScalar(ge.x),D.copy(E.binormals[0]).multiplyScalar(ge.y),N.copy(b[0]).add(R).add(D),ue(N.x,N.y,N.z)}for(let j=1;j<=d;j++)for(let ge=0;ge<ne;ge++){let L=m?Z(T[ge],Ye[ge],Qe):T[ge];if(!M)ue(L.x,L.y,p/d*j);else R.copy(E.normals[j]).multiplyScalar(L.x),D.copy(E.binormals[j]).multiplyScalar(L.y),N.copy(b[j]).add(R).add(D),ue(N.x,N.y,N.z)}for(let j=v-1;j>=0;j--){let ge=j/v,L=f*Math.cos(ge*Math.PI/2),Ce=g*Math.sin(ge*Math.PI/2)+y;for(let de=0,Ue=q.length;de<Ue;de++){let ce=Z(q[de],J[de],Ce);ue(ce.x,ce.y,p+L)}for(let de=0,Ue=w.length;de<Ue;de++){let ce=w[de];ye=be[de];for(let Ke=0,ve=ce.length;Ke<ve;Ke++){let Ie=Z(ce[Ke],ye[Ke],Ce);if(!M)ue(Ie.x,Ie.y,p+L);else ue(Ie.x,Ie.y+b[d-1].y,b[d-1].x+L)}}}U(),X();function U(){let j=o.length/3;if(m){let ge=0,L=ne*ge;for(let Ce=0;Ce<Q;Ce++){let de=K[Ce];fe(de[2]+L,de[1]+L,de[0]+L)}ge=d+v*2,L=ne*ge;for(let Ce=0;Ce<Q;Ce++){let de=K[Ce];fe(de[0]+L,de[1]+L,de[2]+L)}}else{for(let ge=0;ge<Q;ge++){let L=K[ge];fe(L[2],L[1],L[0])}for(let ge=0;ge<Q;ge++){let L=K[ge];fe(L[0]+ne*d,L[1]+ne*d,L[2]+ne*d)}}s.addGroup(j,o.length/3-j,0)}function X(){let j=o.length/3,ge=0;xe(q,ge),ge+=q.length;for(let L=0,Ce=w.length;L<Ce;L++){let de=w[L];xe(de,ge),ge+=de.length}s.addGroup(j,o.length/3-j,1)}function xe(j,ge){let L=j.length;while(--L>=0){let Ce=L,de=L-1;if(de<0)de=j.length-1;for(let Ue=0,ce=d+v*2;Ue<ce;Ue++){let Ke=ne*Ue,ve=ne*(Ue+1),Ie=ge+Ce+Ke,P=ge+de+Ke,S=ge+de+ve,k=ge+Ce+ve;Be(Ie,P,S,k)}}}function ue(j,ge,L){h.push(j),h.push(ge),h.push(L)}function fe(j,ge,L){Xe(j),Xe(ge),Xe(L);let Ce=o.length/3,de=x.generateTopUV(s,o,Ce-3,Ce-2,Ce-1);De(de[0]),De(de[1]),De(de[2])}function Be(j,ge,L,Ce){Xe(j),Xe(ge),Xe(Ce),Xe(ge),Xe(L),Xe(Ce);let de=o.length/3,Ue=x.generateSideWallUV(s,o,de-6,de-3,de-2,de-1);De(Ue[0]),De(Ue[1]),De(Ue[3]),De(Ue[1]),De(Ue[2]),De(Ue[3])}function Xe(j){o.push(h[j*3+0]),o.push(h[j*3+1]),o.push(h[j*3+2])}function De(j){a.push(j.x),a.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,s=this.parameters.options;return s0(n,s,t)}static fromJSON(t,n){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=n[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new jr[o.type]().fromJSON(o);return new Hi(s,t.options)}}var i0={generateTopUV:function(t,n,s,o,a){let l=n[s*3],c=n[s*3+1],h=n[o*3],u=n[o*3+1],d=n[a*3],p=n[a*3+1];return[new le(l,c),new le(h,u),new le(d,p)]},generateSideWallUV:function(t,n,s,o,a,l){let c=n[s*3],h=n[s*3+1],u=n[s*3+2],d=n[o*3],p=n[o*3+1],m=n[o*3+2],f=n[a*3],g=n[a*3+1],y=n[a*3+2],v=n[l*3],_=n[l*3+1],x=n[l*3+2];if(Math.abs(h-p)<Math.abs(c-d))return[new le(c,1-u),new le(d,1-m),new le(f,1-y),new le(v,1-x)];else return[new le(h,1-u),new le(p,1-m),new le(g,1-y),new le(_,1-x)]}};function s0(t,n,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},n),n.extrudePath!==void 0)s.options.extrudePath=n.extrudePath.toJSON();return s}class rr extends Ut{constructor(t=1,n=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],p=new I,m=new I,f=[],g=[],y=[],v=[];for(let _=0;_<=s;_++){let x=[],b=_/s,M=0;if(_===0&&l===0)M=0.5/n;else if(_===s&&h===Math.PI)M=-0.5/n;for(let E=0;E<=n;E++){let D=E/n;p.x=-t*Math.cos(o+D*a)*Math.sin(l+b*c),p.y=t*Math.cos(l+b*c),p.z=t*Math.sin(o+D*a)*Math.sin(l+b*c),g.push(p.x,p.y,p.z),m.copy(p).normalize(),y.push(m.x,m.y,m.z),v.push(D+M,1-b),x.push(u++)}d.push(x)}for(let _=0;_<s;_++)for(let x=0;x<n;x++){let b=d[_][x+1],M=d[_][x],E=d[_+1][x],D=d[_+1][x+1];if(_!==0||l>0)f.push(b,M,D);if(_!==s-1||h<Math.PI)f.push(M,E,D)}this.setIndex(f),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class or extends Ut{constructor(t=1,n=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new I,p=new I,m=new I;for(let f=0;f<=s;f++)for(let g=0;g<=o;g++){let y=g/o*a,v=f/s*Math.PI*2;p.x=(t+n*Math.cos(v))*Math.cos(y),p.y=(t+n*Math.cos(v))*Math.sin(y),p.z=n*Math.sin(v),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/o),u.push(f/s)}for(let f=1;f<=s;f++)for(let g=1;g<=o;g++){let y=(o+1)*f+g-1,v=(o+1)*(f-1)+g-1,_=(o+1)*(f-1)+g,x=(o+1)*f+g;l.push(y,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class po extends Ut{constructor(t=new Na(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),n=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(n,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new I,h=new I,u=new le,d=new I,p=[],m=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(f,2));function y(){for(let b=0;b<n;b++)v(b);v(a===!1?n:0),x(),_()}function v(b){d=t.getPointAt(b/n,d);let M=l.normals[b],E=l.binormals[b];for(let D=0;D<=o;D++){let R=D/o*Math.PI*2,N=Math.sin(R),W=-Math.cos(R);h.x=W*M.x+N*E.x,h.y=W*M.y+N*E.y,h.z=W*M.z+N*E.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,p.push(c.x,c.y,c.z)}}function _(){for(let b=1;b<=n;b++)for(let M=1;M<=o;M++){let E=(o+1)*(b-1)+(M-1),D=(o+1)*b+(M-1),R=(o+1)*b+M,N=(o+1)*(b-1)+M;g.push(E,D,N),g.push(D,R,N)}}function x(){for(let b=0;b<=n;b++)for(let M=0;M<=o;M++)u.x=b/n,u.y=M/o,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new po(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class je extends yn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dn extends je{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Kr(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function r0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function o0(t){function n(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(n),o}function fc(t,n,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*n;for(let u=0;u!==n;++u)a[c++]=t[h+u]}return a}function oh(t,n,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)n.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)n.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)n.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class zi{constructor(t,n,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,o=n[s],a=n[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=n[++s],t<o)break e}l=n.length;break t}if(!(t>=a)){let c=n[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=n[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<n[c])l=c;else s=c+1}if(o=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)n[l]=s[a+l];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class ah extends zi{constructor(t,n,s,o){super(t,n,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*n-s;break;case 2402:a=o.length-2,c=n+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-n;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=n}let u=(s-n)*0.5,d=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(s-n)/(o-n),y=g*g,v=y*g,_=-m*v+2*m*y-m*g,x=(1+m)*v+(-1.5-2*m)*y+(-0.5+m)*g+1,b=(-1-f)*v+(1.5+f)*y+0.5*g,M=f*v-f*y;for(let E=0;E!==c;++E)a[E]=_*l[d+E]+x*l[u+E]+b*l[h+E]+M*l[p+E];return a}}class lh extends zi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-n)/(o-n),p=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*p+l[h+m]*d;return a}}class ch extends zi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class Dn{constructor(t,n,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(n,this.TimeBufferType),this.values=Kr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]*=t}return this}trim(t,n){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>n)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(r0(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let p=c*s,m=p-s,f=p+s;for(let g=0;g!==s;++g){let y=n[p+g];if(y!==n[m+g]||y!==n[f+g]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let p=c*s,m=l*s;for(let f=0;f!==s;++f)n[m+f]=n[p+f]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)n[h+u]=n[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=n.slice(0,l*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),o=new this.constructor(this.name,t,n);return o.createInterpolant=this.createInterpolant,o}}Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=2301;class Gi extends Dn{constructor(t,n,s){super(t,n,s)}}Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=2300;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Da extends Dn{}Da.prototype.ValueTypeName="color";class mi extends Dn{}mi.prototype.ValueTypeName="number";class hh extends zi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-n)/(o-n),u=t*c;for(let d=u+c;u!==d;u+=4)an.slerpFlat(a,0,l,u-c,l,u,h);return a}}class xi extends Dn{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}}xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;class ki extends Dn{constructor(t,n,s){super(t,n,s)}}ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=2300;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends Dn{}gi.prototype.ValueTypeName="vector";class Ua{constructor(t="",n=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=n,this.blendMode=o,this.uuid=An(),this.duration<0)this.resetDuration()}static parse(t){let n=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)n.push(l0(s[l]).scale(o));let a=new this(t.name,t.duration,n,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let n=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)n.push(Dn.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,n,s,o){let a=n.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=o0(h);if(h=fc(h,1,d),u=fc(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new mi(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,n){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===n)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,n,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let p=d[1],m=o[p];if(!m)o[p]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],n,s));return l}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,m,f,g,y){if(f.length!==0){let v=[],_=[];if(oh(f,v,_,g),v.length!==0)y.push(new p(m,v,_))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let f={},g;for(g=0;g<m.length;g++)if(m[g].morphTargets)for(let y=0;y<m[g].morphTargets.length;y++)f[m[g].morphTargets[y]]=-1;for(let y in f){let v=[],_=[];for(let x=0;x!==m[g].morphTargets.length;++x){let b=m[g];v.push(b.time),_.push(b.morphTarget===y?1:0)}o.push(new mi(".morphTargetInfluence["+y+"]",v,_))}h=f.length*l}else{let f=".bones["+n[p].name+"]";s(gi,f+".position",m,"pos",o),s(xi,f+".quaternion",m,"rot",o),s(gi,f+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,n=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];n=Math.max(n,a.times[a.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function a0(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return Da;case"quaternion":return xi;case"bool":case"boolean":return Gi;case"string":return ki}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function l0(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=a0(t.type);if(t.times===void 0){let s=[],o=[];oh(t.keys,s,o,"value"),t.times=s,t.values=o}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var fi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class uh{constructor(t,n,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let f=u[p],g=u[p+1];if(f.global)f.lastIndex=0;if(f.test(d))return g}return null}}}var c0=new uh;class yi{constructor(t){this.manager=t!==void 0?t:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(o,a){s.load(t,o,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={};class dh extends Error{constructor(t,n){super(t);this.response=n}}class mo extends yi{constructor(t){super(t)}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=fi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(a);this.manager.itemEnd(t)},0),a;if(Zn[t]!==void 0){Zn[t].push({onLoad:n,onProgress:s,onError:o});return}Zn[t]=[],Zn[t].push({onLoad:n,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Zn[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=m?parseInt(m):0,g=f!==0,y=0,v=new ReadableStream({start(_){x();function x(){p.read().then(({done:b,value:M})=>{if(b)_.close();else{y+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let D=0,R=d.length;D<R;D++){let N=d[D];if(N.onProgress)N.onProgress(E)}_.enqueue(M),x()}},(b)=>{_.error(b)})}}});return new Response(v)}else throw new dh(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(m);return u.arrayBuffer().then((g)=>f.decode(g))}}}).then((u)=>{fi.add(t,u);let d=Zn[t];delete Zn[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onLoad)f.onLoad(u)}}).catch((u)=>{let d=Zn[t];if(d===void 0)throw this.manager.itemError(t),u;delete Zn[t];for(let p=0,m=d.length;p<m;p++){let f=d[p];if(f.onError)f.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class fh extends yi{constructor(t){super(t)}load(t,n,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l;let c=qs("img");function h(){if(d(),fi.add(t,this),n)n(this);a.manager.itemEnd(t)}function u(p){if(d(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class Ba extends yi{constructor(t){super(t)}load(t,n,s,o){let a=new Xt,l=new fh(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,n!==void 0)n(a)},s,o),a}}class ar extends Lt{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new We(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Ha extends ar{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var sa=new nt,pc=new I,mc=new I;class go{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;pc.setFromMatrixPosition(t.matrixWorld),n.position.copy(pc),mc.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(mc),n.updateMatrixWorld(),sa.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ph extends go{constructor(){super(new $t(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,s=ms*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||n.far;if(s!==n.fov||o!==n.aspect||a!==n.far)n.fov=s,n.aspect=o,n.far=a,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class za extends ar{constructor(t,n,s=0,o=Math.PI/3,a=0,l=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var gc=new nt,Us=new I,ra=new I;class mh extends go{constructor(){super(new $t(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,n=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Us.setFromMatrixPosition(t.matrixWorld),s.position.copy(Us),ra.copy(s.position),ra.add(this._cubeDirections[n]),s.up.copy(this._cubeUps[n]),s.lookAt(ra),s.updateMatrixWorld(),o.makeTranslation(-Us.x,-Us.y,-Us.z),gc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc)}}class lr extends ar{constructor(t,n,s=0,o=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gh extends go{constructor(){super(new js(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class cr extends ar{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wi{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let s=0,o=t.length;s<o;s++)n+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(n))}catch(s){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class Ga extends yi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(n)n(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(fi.add(t,u),n)n(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);fi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});fi.add(t,h),a.manager.itemStart(t)}}var ka="\\[\\]\\.:\\/",h0=new RegExp("["+ka+"]","g"),Wa="[^"+ka+"]",u0="[^"+ka.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Wa),f0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wa),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wa),g0=new RegExp("^"+d0+f0+p0+m0+"$"),_0=["material","materials","bones","map"];class _h{constructor(t,n,s){let o=s||wt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,o)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class wt{constructor(t,n,s){this.path=n,this.parsedPath=s||wt.parseTrackName(n),this.node=wt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new wt(t,n,s);else return new wt.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let n=g0.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(_0.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===n||c.uuid===n)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[n++]=s[o]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=n;if(!t)t=wt.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=_h;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Va(t,n){if(n===wc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===$s||n===to){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(n===$s)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class $a extends yi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Th(n)}),this.register(function(n){return new Ah(n)}),this.register(function(n){return new Oh(n)}),this.register(function(n){return new Dh(n)}),this.register(function(n){return new Uh(n)}),this.register(function(n){return new Rh(n)}),this.register(function(n){return new Ch(n)}),this.register(function(n){return new Ph(n)}),this.register(function(n){return new Ih(n)}),this.register(function(n){return new Eh(n)}),this.register(function(n){return new Lh(n)}),this.register(function(n){return new wh(n)}),this.register(function(n){return new Nh(n)}),this.register(function(n){return new Fh(n)}),this.register(function(n){return new bh(n)}),this.register(function(n){return new Bh(n)}),this.register(function(n){return new Hh(n)})}load(t,n,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Wi.extractUrlBase(t);l=Wi.resolveURL(u,this.path)}else l=Wi.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new mo(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){n(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===zh){try{l[mt.KHR_BINARY_GLTF]=new Gh(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[mt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new qh(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let p=this.pluginCallbacks[d](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let p=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(p){case mt.KHR_MATERIALS_UNLIT:l[p]=new Sh;break;case mt.KHR_DRACO_MESH_COMPRESSION:l[p]=new kh(a,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:l[p]=new Wh;break;case mt.KHR_MESH_QUANTIZATION:l[p]=new Vh;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,n){let s=this;return new Promise(function(o,a){s.parse(t,n,o,a)})}}function y0(){let t={};return{get:function(n){return t[n]},add:function(n,s){t[n]=s},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bh{constructor(t){this.parser=t,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let n=this.parser,s="light:"+t,o=n.cache.get(s);if(o)return o;let a=n.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new We(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],kn);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new cr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new lr(d),u.distance=p;break;case"spot":u=new za(d),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ei(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),n.cache.add(s,o),o}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(n.cache,c,h)})}}class Sh{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(t,n,s){let o=[];t.color=new We(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],kn),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Qn))}return Promise.all(o)}}class Eh{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)n.emissiveIntensity=a;return Promise.resolve()}}class Th{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)n.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(n,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(n,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(n,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new le(c,c)}}return Promise.all(a)}}class Ah{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class wh{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)n.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(n,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)n.iridescenceIOR=l.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(n,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Rh{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];n.sheenColor=new We(0,0,0),n.sheenRoughness=0,n.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],kn)}if(l.sheenRoughnessFactor!==void 0)n.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(n,"sheenColorMap",l.sheenColorTexture,Qn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(n,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Ch{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)n.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(n,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class Ph{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(n,"thicknessMap",l.thicknessTexture));n.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return n.attenuationColor=new We().setRGB(c[0],c[1],c[2],kn),Promise.all(a)}}class Ih{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Lh{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(n,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(n.specularColor=new We().setRGB(c[0],c[1],c[2],kn),l.specularColorTexture!==void 0)a.push(s.assignTexture(n,"specularColorMap",l.specularColorTexture,Qn));return Promise.all(a)}}class Fh{constructor(t){this.parser=t,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(n,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Nh{constructor(t){this.parser=t,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return dn}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)n.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)n.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(n,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class Oh{constructor(t){this.parser=t,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=n.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,a.source,l)}}class Dh{constructor(t){this.parser=t,this.name=mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class Uh{constructor(t){this.parser=t,this.name=mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class Bh{constructor(t){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,s=n.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:p}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,p,m,o.mode,o.filter).then(function(f){return f.buffer});else return l.ready.then(function(){let f=new ArrayBuffer(d*p);return l.decodeGltfBuffer(new Uint8Array(f),d,p,m,o.mode,o.filter),f})})}else return null}}class Hh{constructor(t){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,s=n.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=n.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==Cn.TRIANGLES&&u.mode!==Cn.TRIANGLE_STRIP&&u.mode!==Cn.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),p=d.isGroup?d.children:[d],m=u[0].count,f=[];for(let g of p){let y=new nt,v=new I,_=new an,x=new I(1,1,1),b=new Wn(g.geometry,g.material,m);for(let M=0;M<m;M++){if(h.TRANSLATION)v.fromBufferAttribute(h.TRANSLATION,M);if(h.ROTATION)_.fromBufferAttribute(h.ROTATION,M);if(h.SCALE)x.fromBufferAttribute(h.SCALE,M);b.setMatrixAt(M,y.compose(v,_,x))}for(let M in h)if(M==="_COLOR_0"){let E=h[M];b.instanceColor=new _s(E.array,E.itemSize,E.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE")g.geometry.setAttribute(M,h[M]);Lt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}if(d.isGroup)return d.clear(),d.add(...f),d;return f[0]})}}var zh="glTF",hr=12,xh={JSON:1313821514,BIN:5130562};class Gh{constructor(t){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,hr),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==zh)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-hr,a=new DataView(t,hr),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===xh.JSON){let u=new Uint8Array(t,hr+l,c);this.content=s.decode(u)}else if(h===xh.BIN){let u=hr+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class kh{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let p=Ka[d]||d.toLowerCase();c[p]=l[d]}for(let d in t.attributes){let p=Ka[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],f=vs[m.componentType];u[p]=f.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",a).then(function(d){return new Promise(function(p,m){o.decodeDracoFile(d,function(f){for(let g in f.attributes){let y=f.attributes[g],v=h[g];if(v!==void 0)y.normalized=v}p(f)},c,u,kn,m)})})}}class Wh{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class Vh{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class Za extends zi{constructor(t,n,s,o){super(t,n,s,o)}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)n[l]=s[a+l];return n}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-n,p=(s-n)/d,m=p*p,f=m*p,g=t*u,y=g-u,v=-2*f+3*m,_=f-m,x=1-v,b=_-m+p;for(let M=0;M!==c;M++){let E=l[y+M+c],D=l[y+M+h]*d,R=l[g+M+c],N=l[g+M]*d;a[M]=x*E+b*D+v*R+_*N}return a}}var v0=new an;class Xh extends Za{interpolate_(t,n,s,o){let a=super.interpolate_(t,n,s,o);return v0.fromArray(a).normalize().toArray(a),a}}var Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yh={9728:ua,9729:eo,9984:Sc,9985:Tc,9986:Ec,9987:da},vh={33071:Mc,33648:bc,10497:xs},Xa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ka={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M0={CUBICSPLINE:void 0,LINEAR:fa,STEP:Ac},qa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function b0(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xc});return t.DefaultMaterial}function Vi(t,n,s){for(let o in s.extensions)if(t[o]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=s.extensions[o]}function ei(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function S0(t,n,s){let o=!1,a=!1,l=!1;for(let d=0,p=n.length;d<p;d++){let m=n[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,p=n.length;d<p;d++){let m=n[d];if(o){let f=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(f)}if(a){let f=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(f)}if(l){let f=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(f)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let p=d[0],m=d[1],f=d[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=f;return t.morphTargetsRelative=!0,t})}function E0(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let s=0,o=n.weights.length;s<o;s++)t.morphTargetInfluences[s]=n.weights[s];if(n.extras&&Array.isArray(n.extras.targetNames)){let s=n.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function T0(t){let n,s=t.extensions&&t.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(s)n="draco:"+s.bufferView+":"+s.indices+":"+Ya(s.attributes);else n=t.indices+":"+Ya(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)n+=":"+Ya(t.targets[o]);return n}function Ya(t){let n="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)n+=s[o]+":"+t[s[o]]+";";return n}function Ja(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A0(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var w0=new nt;class qh{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new y0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new Ba(this.options.manager);else this.textureLoader=new Ga(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Vi(a,c,o),ei(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=n.length;o<a;o++){let l=n[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,s){if(t.refs[n]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[n]++,o}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)return o}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let s=[];for(let o=0;o<n.length;o++){let a=t(n[o]);if(a)s.push(a)}return s}getDependency(t,n){let s=t+":"+n,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(n);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":o=this.loadAccessor(n);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":o=this.loadBuffer(n);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":o=this.loadSkin(n);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":o=this.loadCamera(n);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,n)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let n=this.cache.get(t);if(!n){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],s=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Wi.resolveURL(n.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(s){let o=n.byteLength||0,a=n.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let n=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=Xa[o.type],c=vs[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Bt(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=Xa[o.type],u=vs[o.componentType],d=u.BYTES_PER_ELEMENT,p=d*h,m=o.byteOffset||0,f=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,g=o.normalized===!0,y,v;if(f&&f!==p){let _=Math.floor(m/f),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+_+":"+o.count,b=n.cache.get(x);if(!b)y=new u(c,_*f,o.count*f/d),b=new Qs(y,f/d),n.cache.add(x,b);v=new Li(b,h,m%f/d,g)}else{if(c===null)y=new u(o.count*h);else y=new u(c,m,o.count*h);v=new Bt(y,h,g)}if(o.sparse!==void 0){let _=Xa.SCALAR,x=vs[o.sparse.indices.componentType],b=o.sparse.indices.byteOffset||0,M=o.sparse.values.byteOffset||0,E=new x(l[1],b,o.sparse.count*_),D=new u(l[2],M,o.sparse.count*h);if(c!==null)v=new Bt(v.array.slice(),v.itemSize,v.normalized);v.normalized=!1;for(let R=0,N=E.length;R<N;R++){let W=E[R];if(v.setX(W,D[R*h]),h>=2)v.setY(W,D[R*h+1]);if(h>=3)v.setZ(W,D[R*h+2]);if(h>=4)v.setW(W,D[R*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=g}return v})}loadTexture(t){let n=this.json,s=this.options,a=n.textures[t].source,l=n.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,n,s){let o=this,a=this.json,l=a.textures[t],c=a.images[n],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=yh[m.magFilter]||eo,d.minFilter=yh[m.minFilter]||da,d.wrapS=vh[m.wrapS]||xs,d.wrapT=vh[m.wrapT]||xs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==ua&&d.minFilter!==eo,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(p){return new Promise(function(m,f){let g=m;if(n.isImageBitmapLoader===!0)g=function(y){let v=new Xt(y);v.needsUpdate=!0,m(v)};n.load(Wi.resolveURL(p,a.path),g,void 0,f)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return ei(p,l),p.userData.mimeType=l.mimeType||A0(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=d,d}assignTexture(t,n,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[mt.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[n]=l,l})}assignFinalMaterial(t){let{geometry:n,material:s}=t,o=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,l=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Di,yn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new ao,yn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return je}loadMaterial(t){let n=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[mt.KHR_MATERIALS_UNLIT]){let p=o[mt.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),u.push(p.extendParams(c,a,n))}else{let p=a.pbrMetallicRoughness||{};if(c.color=new We(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],kn),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,Qn));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Ni;let d=a.alphaMode||qa.OPAQUE;if(d===qa.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===qa.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==un){if(u.push(n.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new le(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;c.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==un){if(u.push(n.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==un){let p=a.emissiveFactor;c.emissive=new We().setRGB(p[0],p[1],p[2],kn)}if(a.emissiveTexture!==void 0&&l!==un)u.push(n.assignTexture(c,"emissiveMap",a.emissiveTexture,Qn));return Promise.all(u).then(function(){let p=new l(c);if(a.name)p.name=a.name;if(ei(p,a),n.associations.set(p,{materials:t}),a.extensions)Vi(o,p,a);return p})}createUniqueName(t){let n=wt.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return Mh(h,c,n)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=T0(u),p=o[d];if(p)l.push(p.promise);else{let m;if(u.extensions&&u.extensions[mt.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=Mh(new Ut,u,n);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let n=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?b0(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(n.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],p=[];for(let f=0,g=d.length;f<g;f++){let y=d[f],v=l[f],_,x=u[f];if(v.mode===Cn.TRIANGLES||v.mode===Cn.TRIANGLE_STRIP||v.mode===Cn.TRIANGLE_FAN||v.mode===void 0){if(_=a.isSkinnedMesh===!0?new Aa(y,x):new Te(y,x),_.isSkinnedMesh===!0)_.normalizeSkinWeights();if(v.mode===Cn.TRIANGLE_STRIP)_.geometry=Va(_.geometry,to);else if(v.mode===Cn.TRIANGLE_FAN)_.geometry=Va(_.geometry,$s)}else if(v.mode===Cn.LINES)_=new Ra(y,x);else if(v.mode===Cn.LINE_STRIP)_=new nr(y,x);else if(v.mode===Cn.LINE_LOOP)_=new Ca(y,x);else if(v.mode===Cn.POINTS)_=new Ui(y,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);if(Object.keys(_.geometry.morphAttributes).length>0)E0(_,a);if(_.name=n.createUniqueName(a.name||"mesh_"+t),ei(_,a),v.extensions)Vi(o,_,v);n.assignFinalMaterial(_),p.push(_)}for(let f=0,g=p.length;f<g;f++)n.associations.set(p[f],{meshes:t,primitives:f});if(p.length===1){if(a.extensions)Vi(o,p[0],a);return p[0]}let m=new Wt;if(a.extensions)Vi(o,m,a);n.associations.set(m,{meshes:t});for(let f=0,g=p.length;f<g;f++)m.add(p[f]);return m})}loadCamera(t){let n,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")n=new $t(Rc.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")n=new js(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)n.name=this.createUniqueName(s.name);return ei(n,s),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],s=[];for(let o=0,a=n.joints.length;o<a;o++)s.push(this._loadNodeShallow(n.joints[o]));if(n.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",n.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];if(p){c.push(p);let m=new nt;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new oo(c,h)})}loadAnimation(t){let n=this.json,s=this,o=n.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let p=0,m=o.channels.length;p<m;p++){let f=o.channels[p],g=o.samplers[f.sampler],y=f.target,v=y.node,_=o.parameters!==void 0?o.parameters[g.input]:g.input,x=o.parameters!==void 0?o.parameters[g.output]:g.output;if(y.node===void 0)continue;l.push(this.getDependency("node",v)),c.push(this.getDependency("accessor",_)),h.push(this.getDependency("accessor",x)),u.push(g),d.push(y)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(p){let m=p[0],f=p[1],g=p[2],y=p[3],v=p[4],_=[];for(let x=0,b=m.length;x<b;x++){let M=m[x],E=f[x],D=g[x],R=y[x],N=v[x];if(M===void 0)continue;if(M.updateMatrix)M.updateMatrix();let W=s._createAnimationTracks(M,E,D,R,N);if(W)for(let T=0;T<W.length;T++)_.push(W[T])}return new Ua(a,void 0,_)})}createNodeMesh(t){let n=this.json,s=this,o=n.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let n=this.json,s=this,o=n.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],p=u[1],m=u[2];if(m!==null)d.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(m,w0)});for(let f=0,g=p.length;f<g;f++)d.add(p[f]);return d})}_loadNodeShallow(t){let n=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=n.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new ro;else if(u.length>1)d=new Wt;else if(u.length===1)d=u[0];else d=new Lt;if(d!==u[0])for(let p=0,m=u.length;p<m;p++)d.add(u[p]);if(a.name)d.userData.name=a.name,d.name=l;if(ei(d,a),a.extensions)Vi(s,d,a);if(a.matrix!==void 0){let p=new nt;p.fromArray(a.matrix),d.applyMatrix4(p)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let n=this.extensions,s=this.json.scenes[t],o=this,a=new Wt;if(s.name)a.name=o.createUniqueName(s.name);if(ei(a,s),s.extensions)Vi(n,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,p=h.length;d<p;d++)a.add(h[d]);let u=(d)=>{let p=new Map;for(let[m,f]of o.associations)if(m instanceof yn||m instanceof Xt)p.set(m,f);return d.traverse((m)=>{let f=o.associations.get(m);if(f!=null)p.set(m,f)}),p};return o.associations=u(a),a})}_createAnimationTracks(t,n,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(vi[a.path]===vi.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(vi[a.path]){case vi.weights:u=mi;break;case vi.rotation:u=xi;break;case vi.position:case vi.scale:u=gi;break;default:switch(s.itemSize){case 1:u=mi;break;case 2:case 3:default:u=gi;break}break}let d=o.interpolation!==void 0?M0[o.interpolation]:fa,p=this._getArrayFromAccessor(s);for(let m=0,f=h.length;m<f;m++){let g=new u(h[m]+"."+vi[a.path],n.array,p,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(g);l.push(g)}return l}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let s=Ja(n.constructor),o=new Float32Array(n.length);for(let a=0,l=n.length;a<l;a++)o[a]=n[a]*s;n=o}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof xi?Xh:Za)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function R0(t,n,s){let o=n.attributes,a=new hn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new I(u[0],u[1],u[2]),new I(d[0],d[1],d[2])),h.normalized){let p=Ja(vs[h.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=n.targets;if(l!==void 0){let h=new I,u=new I;for(let d=0,p=l.length;d<p;d++){let m=l[d];if(m.POSITION!==void 0){let f=s.json.accessors[m.POSITION],{min:g,max:y}=f;if(g!==void 0&&y!==void 0){if(u.setX(Math.max(Math.abs(g[0]),Math.abs(y[0]))),u.setY(Math.max(Math.abs(g[1]),Math.abs(y[1]))),u.setZ(Math.max(Math.abs(g[2]),Math.abs(y[2]))),f.normalized){let v=Ja(vs[f.componentType]);u.multiplyScalar(v)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new Rn;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function Mh(t,n,s){let o=n.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=Ka[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(n.indices!==void 0&&!t.index){let c=s.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});a.push(c)}if(gt.workingColorSpace!==kn&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`);return ei(t,n),R0(t,n,s),Promise.all(a).then(function(){return n.targets!==void 0?S0(t,n.targets,s):t})}var Yh="./cone-nkg3wyn5.glb";var Kh="./tyre-ew7dp6ps.glb";var Jh="./tree-pine-wa3pra95.glb";var $h="./tree-oak-xbv3vqn3.glb";var Zh="./tree-default-1vzz41mn.glb";var jh="./bush-afs7wg3t.glb";var Qh="./rock-cpebq1wq.glb";var eu="./barrier-red-sagyc5bd.glb";var tu="./barrier-white-z7a6s81z.glb";var nu="./fence-d380zts6.glb";var iu="./light-post-124gww23.glb";var z0=(t)=>new URL(t,import.meta.url).href,su={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"},G0=new Set;function ur(t,n,s,o){let l=[],c=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,f=Math.max(0.01,(p.y1-p.y0)/2);for(let g=0;g<14;g++){let y=g/14*Math.PI*2,v=Math.cos(y),_=Math.sin(y),x=Math.sign(v)*Math.pow(Math.abs(v),0.72)*p.w,b=m+Math.sign(_)*Math.pow(Math.abs(_),0.8)*f;l.push(p.x,b,x)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let f=(m+1)%14,g=p*14+m,y=p*14+f,v=(p+1)*14+m,_=(p+1)*14+f;c.push(g,v,y,y,v,_)}let h=(p,m)=>{let f=l.length/3;l.push(p.x,(p.y0+p.y1)/2,0);let g=t.indexOf(p)*14;for(let y=0;y<14;y++){let v=(y+1)%14;if(m)c.push(f,g+v,g+y);else c.push(f,g+y,g+v)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Ut;u.setAttribute("position",new bt(l,3)),u.setIndex(c),u.computeVertexNormals();let d=new Te(u,n);return d.castShadow=!o,s.add(d),d}function _o(t,n,s,o=!1){let a=new Wt,l=new Wt;a.add(l);let c=(U,X=0.34)=>new dn({color:new We(U),roughness:X,metalness:0.08,clearcoat:o?0:0.85,clearcoatRoughness:0.22,transparent:o,opacity:o?0.35:1,depthWrite:!o}),h=(U,X=0.6)=>new je({color:new We(U),roughness:X,metalness:0.12,transparent:o,opacity:o?0.35:1,depthWrite:!o}),u=c(t),d=c(n,0.4),p=c(s,0.42),m=h("#141419",0.55),f=c("#1b1b22",0.38),g=h("#2c2c34",0.45),y=(U,X,xe,ue,fe,Be,Xe,De=l)=>{let j=new Te(new vt(U,X,xe),Xe);return j.position.set(ue,fe,Be),j.castShadow=!o,De.add(j),j},v=(U,X,xe,ue)=>{let fe=new I(...U),Be=new I(...X),Xe=Be.clone().sub(fe),De=Xe.length(),j=new Te(new vn(xe,xe,De,8),ue);return j.position.copy(fe).add(Be).multiplyScalar(0.5),j.quaternion.setFromUnitVectors(new I(0,1,0),Xe.normalize()),j.castShadow=!o,l.add(j),j};{let U=new Bi;U.moveTo(2.15,-0.52),U.lineTo(2.15,0.52),U.lineTo(0.9,0.78),U.lineTo(-1.9,0.82),U.lineTo(-2.78,0.62),U.lineTo(-2.78,-0.62),U.lineTo(-1.9,-0.82),U.lineTo(0.9,-0.78),U.closePath();let X=new Te(new Hi(U,{depth:0.045,bevelEnabled:!1}),m);X.rotation.x=Math.PI/2,X.position.y=0.115,X.castShadow=!o,l.add(X)}for(let U=-2;U<=2;U++){let X=y(0.62,0.3,0.025,-2.62,0.26,U*0.24,m);X.rotation.z=0.32}let _=y(0.66,0.04,1.24,-2.6,0.42,0,m);_.rotation.z=0.32,ur([{x:2.72,w:0.085,y0:0.2,y1:0.34},{x:2.3,w:0.11,y0:0.24,y1:0.44},{x:1.8,w:0.14,y0:0.3,y1:0.56},{x:1.25,w:0.19,y0:0.36,y1:0.68},{x:0.78,w:0.27,y0:0.38,y1:0.76}],u,l,o);let x=y(1.95,0.025,0.13,1.78,0.545,0,d);x.rotation.z=0.145,ur([{x:0.95,w:0.3,y0:0.3,y1:0.78},{x:0.45,w:0.36,y0:0.26,y1:0.82},{x:-0.15,w:0.38,y0:0.26,y1:0.84},{x:-0.75,w:0.34,y0:0.3,y1:0.86}],u,l,o);let b=y(1.05,0.1,0.52,0.18,0.8,0,m);b.rotation.z=0.03,y(0.34,0.24,0.44,-0.38,0.82,0,f);let M=new Te(new rr(0.185,22,16),d);M.position.set(0.02,0.94,0),M.scale.set(1.12,0.95,0.92),M.castShadow=!o,l.add(M);let E=y(0.16,0.09,0.27,0.17,0.97,0,h("#0a0d14",0.18));E.rotation.z=-0.18,y(0.3,0.035,0.1,0,1.12,0,u);{let U=[new I(-0.52,0.86,-0.3),new I(-0.28,1.02,-0.42),new I(0.22,1.06,-0.44),new I(0.62,1,-0.3),new I(0.78,0.92,0),new I(0.62,1,0.3),new I(0.22,1.06,0.44),new I(-0.28,1.02,0.42),new I(-0.52,0.86,0.3)],X=new Te(new po(new co(U),42,0.038,10),f);X.castShadow=!o,l.add(X),v([0.78,0.92,0],[0.98,0.66,0],0.034,f)}let D=new Te(new or(0.145,0.024,8,22),m);D.position.set(0.52,0.82,0),D.rotation.y=Math.PI/2,D.scale.set(1,0.82,1),l.add(D),y(0.05,0.05,0.24,0.52,0.82,0,d),v([0.52,0.82,0],[0.72,0.72,0],0.028,g);for(let U of[-1,1]){let X=ur([{x:0.72,w:0.2,y0:0.3,y1:0.66},{x:0.25,w:0.27,y0:0.24,y1:0.72},{x:-0.45,w:0.26,y0:0.24,y1:0.74},{x:-1.25,w:0.19,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],u,l,o);X.position.z=U*0.5;let xe=y(0.1,0.3,0.34,0.74,0.5,U*0.5,m);xe.rotation.z=-0.08;for(let Xe=0;Xe<3;Xe++){let De=y(0.34,0.018,0.3,-0.55-Xe*0.22,0.735,U*0.52,m);De.rotation.z=0.16}let ue=y(1.7,0.07,0.02,-0.35,0.56,U*0.775,d);ue.rotation.z=-0.03;let fe=y(1.5,0.025,0.16,-0.7,0.17,U*0.86,m);fe.rotation.x=U*0.18;let Be=y(0.55,0.3,0.025,0.95,0.42,U*0.72,m);Be.rotation.y=U*0.35,v([0.68,0.8,U*0.36],[0.74,0.88,U*0.58],0.016,m),y(0.05,0.07,0.13,0.74,0.9,U*0.6,u)}ur([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:-2.5,w:0.1,y0:0.44,y1:0.7}],u,l,o);{let U=new Bi;U.moveTo(-0.72,0.92),U.lineTo(-1.5,1.02),U.lineTo(-2.42,0.98),U.lineTo(-2.42,0.68),U.lineTo(-1.4,0.8),U.lineTo(-0.72,0.8),U.closePath();let X=new Te(new Hi(U,{depth:0.035,bevelEnabled:!1}),d);X.position.z=-0.0175,X.castShadow=!o,l.add(X)}let R=ur([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],f,l,o),N=y(0.06,0.2,0.26,-0.3,1,0,m);N.rotation.z=0.1;for(let U of[-1,1])y(0.16,0.07,0.07,-0.48,1.08,U*0.24,d);let W=new Te(new vn(0.055,0.065,0.22,12),g);W.rotation.z=Math.PI/2,W.position.set(-2.56,0.62,0),l.add(W);let T=y(0.52,0.035,2,2.62,0.1,0,f);T.rotation.z=-0.05;let w=y(0.4,0.03,1.92,2.5,0.17,0,p);w.rotation.z=0.22;let O=y(0.3,0.028,1.7,2.42,0.25,0,d);O.rotation.z=0.38;for(let U of[-1,1]){let X=new Bi;X.moveTo(2.28,0.06),X.lineTo(2.9,0.06),X.lineTo(2.9,0.3),X.lineTo(2.55,0.38),X.lineTo(2.28,0.3),X.closePath();let xe=new Te(new Hi(X,{depth:0.03,bevelEnabled:!1}),p);xe.position.z=U*0.985-0.015,xe.castShadow=!o,l.add(xe),y(0.26,0.025,0.34,2.52,0.34,U*0.82,f).rotation.set(U*0.12,U*-0.2,0.3),v([2.62,0.14,U*0.1],[2.72,0.26,U*0.05],0.022,m)}let K=y(0.3,0.035,1,-2.62,0.58,0,f);K.rotation.z=0.3;let q=y(0.42,0.04,1.08,-2.66,0.94,0,u);q.rotation.z=0.34;let Z=y(0.36,0.035,1.08,-2.82,1.06,0,d);Z.rotation.z=0.42,v([-2.45,0.66,0],[-2.66,0.94,0],0.045,m),y(0.2,0.12,0.14,-2.72,1,0,m);for(let U of[-1,1]){let X=new Bi;X.moveTo(-2.38,0.52),X.lineTo(-2.98,0.6),X.lineTo(-2.98,1.14),X.lineTo(-2.6,1.12),X.lineTo(-2.38,0.86),X.closePath();let xe=new Te(new Hi(X,{depth:0.03,bevelEnabled:!1}),u);xe.position.z=U*0.545-0.015,xe.castShadow=!o,l.add(xe);let ue=y(0.4,0.02,0.02,-2.78,0.78,U*0.565,m);ue.rotation.z=0.25}let ne=new je({color:"#550000",emissive:new We("#ff0000"),emissiveIntensity:0});y(0.06,0.24,0.13,-2.9,0.52,0,ne);let Q=h("#1d1d22",0.62),he=new je({color:new We("#8f96a3"),roughness:0.32,metalness:0.8,transparent:o,opacity:o?0.35:1,depthWrite:!o}),J=[],be=[],ye=[],Ye=[],Qe=[[1.75,-1,!0],[1.75,1,!0],[-1.85,-1,!1],[-1.85,1,!1]];for(let[U,X,xe]of Qe){let ue=xe?0.36:0.37,fe=xe?0.46:0.55,Be=new Wt;Be.position.set(U,ue,X*(1-fe/2));let Xe=new Wt;Be.add(Xe);let De=[],j=fe/2;De.push(new le(ue*0.52,-j)),De.push(new le(ue*0.86,-j)),De.push(new le(ue*0.985,-j*0.82)),De.push(new le(ue,-j*0.45)),De.push(new le(ue,j*0.45)),De.push(new le(ue*0.985,j*0.82)),De.push(new le(ue*0.86,j)),De.push(new le(ue*0.52,j));let ge=new Te(new sr(De,40),Q);ge.rotation.x=Math.PI/2,ge.castShadow=!o,Xe.add(ge);let L=new Te(new vn(ue*0.54,ue*0.54,fe*0.92,28),he);L.rotation.x=Math.PI/2,Xe.add(L);for(let S=0;S<5;S++){let k=new Te(new vt(0.07,ue*1.02,0.035),f);k.position.z=X*(j+0.004),k.rotation.z=S/5*Math.PI*2,Xe.add(k)}let Ce=new Te(new vn(0.062,0.062,0.06,6),d);Ce.rotation.x=Math.PI/2,Ce.position.z=X*(j+0.02),Xe.add(Ce);let de=new je({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.35:1}),Ue=new Te(new or(ue*0.8,0.018,8,40),de);Ue.position.z=X*(j+0.002),Xe.add(Ue),Ye.push(de);let ce=new je({color:"#1a0500",emissive:new We("#ff4400"),emissiveIntensity:0}),Ke=new Te(new vn(0.13,0.13,0.05,16),ce);if(Ke.rotation.x=Math.PI/2,Ke.position.z=X*(j-0.05),Be.add(Ke),ye.push(ce),xe)y(0.34,0.34,0.14,U+0.05,ue+0.02,X*0.62,m);if(l.add(Be),be.push(Xe),xe)J.push(Be);let ve=ue,Ie=X*0.72,P=X*0.3;v([U+0.34,ve+0.14,P],[U+0.04,ve+0.16,Ie],0.026,m),v([U-0.34,ve+0.14,P],[U-0.04,ve+0.16,Ie],0.026,m),v([U+0.36,ve-0.16,P],[U+0.04,ve-0.14,Ie],0.026,m),v([U-0.36,ve-0.16,P],[U-0.04,ve-0.14,Ie],0.026,m),v([U+(xe?0.18:-0.2),ve+0.42,X*0.24],[U,ve+0.17,Ie],0.022,g),v([U-0.3,ve+0.02,P],[U-0.06,ve,Ie],0.02,g)}if(!o){let U=document.createElement("canvas");U.width=128,U.height=64;let X=U.getContext("2d"),xe=X.createRadialGradient(64,32,4,64,32,62);xe.addColorStop(0,"rgba(0,0,0,0.5)"),xe.addColorStop(0.72,"rgba(0,0,0,0.28)"),xe.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=xe,X.save(),X.translate(64,32),X.scale(1,0.5),X.translate(-64,-32),X.fillRect(0,-32,128,128),X.restore();let ue=new Te(new _i(6.1,2.45),new un({map:new ir(U),transparent:!0,depthWrite:!1}));ue.rotation.x=-Math.PI/2,ue.position.set(-0.05,0.012,0),ue.renderOrder=1,l.add(ue)}return{group:a,proc:l,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:s,ghost:o},frontWheels:J,extraFront:J,extraSpin:be,allWheels:[],steering:D,drsFlap:Z,brakeGlow:ye,rainLight:ne,compoundRings:Ye}}function Vn(t,n=1){let s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d");t(o,256);let a=new ir(s);return a.wrapS=a.wrapT=xs,a.repeat.set(n,n),a.anisotropy=8,a.colorSpace=Qn,a}function Ms(t,n,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],p=0;for(let f=0;f<c;f++){let g=t[f],y=t[(f+1)%c],v=t[(f-1+c)%c],_=y[0]-v[0],x=y[1]-v[1],b=Math.hypot(_,x)||1;_/=b,x/=b;let M=-x,E=_,D=g[0]+M*o,R=g[1]+E*o,N=s+(l?l[f]??0:0);h.set([D+M*n,N,R+E*n],f*6),h.set([D-M*n,N,R-E*n],f*6+3),u.set([p*a,1],f*4),u.set([p*a,0],f*4+2),p+=Math.hypot(y[0]-g[0],y[1]-g[1]);let W=(f+1)%c;d.push(f*2,W*2,f*2+1,f*2+1,W*2,W*2+1)}let m=new Ut;return m.setAttribute("position",new Bt(h,3)),m.setAttribute("uv",new Bt(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function ru(t,n="#16161d",s="#f2f0ea"){let o=document.createElement("canvas");o.width=256,o.height=128;let a=o.getContext("2d");a.fillStyle=n,a.fillRect(0,0,256,128),a.strokeStyle=s,a.lineWidth=6,a.strokeRect(4,4,248,120),a.fillStyle=s,a.font="bold 64px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,68);let l=new ir(o);l.colorSpace=Qn;let c=new tr(new er({map:l,transparent:!0}));return c.scale.set(3.4,1.7,1),c}function k0(t,n,s){let o=t.length,a=new Float32Array(o*4*3),l=[];for(let h=0;h<o;h++){let u=t[h],d=t[(h+1)%o],p=t[(h-1+o)%o],m=d[0]-p[0],f=d[1]-p[1],g=Math.hypot(m,f)||1;m/=g,f/=g;let y=-f,v=m,_=n[h]??0,x=s+Math.min(26,_*1.1);a.set([u[0]+y*s,_-0.04,u[1]+v*s],h*12),a.set([u[0]+y*x,-0.12,u[1]+v*x],h*12+3),a.set([u[0]-y*s,_-0.04,u[1]-v*s],h*12+6),a.set([u[0]-y*x,-0.12,u[1]-v*x],h*12+9);let b=(h+1)%o;l.push(h*4,b*4,h*4+1,h*4+1,b*4,b*4+1),l.push(h*4+2,h*4+3,b*4+2,h*4+3,b*4+3,b*4+2)}let c=new Ut;return c.setAttribute("position",new Bt(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function W0(t,n,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,p=(f)=>{let g=(f%l+l)%l,y=t[g],v=t[(g+1)%l],_=t[(g-1+l)%l],x=v[0]-_[0],b=v[1]-_[1],M=Math.hypot(x,b)||1;return x/=M,b/=M,[y[0]-b*s,n[g]??0,y[1]+x*s]};for(let f=0;f<l;f++){let[g,y,v]=p(f);c.push(g,y-0.05,v,g,y+o,v),h.push(d*0.14,0,d*0.14,1);let _=t[f],x=t[(f+1)%l];d+=Math.hypot(x[0]-_[0],x[1]-_[1]);let b=(f+1)%l,M=f<l*0.055||f>l*0.945;if(a&&M)continue;u.push(f*2,b*2,f*2+1,f*2+1,b*2,b*2+1)}let m=new Ut;return m.setAttribute("position",new bt(c,3)),m.setAttribute("uv",new bt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var V0=["#2fbf71","#ffd12e","#e10600"];function ou(t,n,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],p=new We;for(let f=0;f<c;f++){let g=t[f],y=t[(f+1)%c],v=t[(f-1+c)%c],_=y[0]-v[0],x=y[1]-v[1],b=Math.hypot(_,x)||1;_/=b,x/=b;let M=-x,E=_,D=n[f]??0,R=g[0]+M*D,N=g[1]+E*D,W=(o[f]??0)+0.1,T=s[f]??0,w=l&&T===0?0:a;h.set([R+M*w,W,N+E*w],f*6),h.set([R-M*w,W,N-E*w],f*6+3),p.set(V0[T]??"#2fbf71"),u.set([p.r,p.g,p.b],f*6),u.set([p.r,p.g,p.b],f*6+3);let O=(f+1)%c;d.push(f*2,O*2,f*2+1,f*2+1,O*2,O*2+1)}let m=new Ut;return m.setAttribute("position",new Bt(h,3)),m.setAttribute("color",new Bt(u,3)),m.setIndex(d),m}var au=new an,lu=new an,cu=new an,X0=new I(0,1,0),q0=new I(0,0,1),Y0=new I(1,0,0);function xo(t,n,s,o){au.setFromAxisAngle(X0,-n),lu.setFromAxisAngle(q0,s),cu.setFromAxisAngle(Y0,o),t.quaternion.copy(au).multiply(lu).multiply(cu)}var K0={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.4,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function T_(t){let{geom:n,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,i(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",p=d==="low"?1:d==="medium"?1.5:2,m=new Ea({antialias:d!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=d!=="low",m.shadowMap.type=_c,m.toneMapping=vc,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let f=new Ta,g=new $t(62,1.6,0.5,4200),y=new Ha(14674175,2764582,1.15);f.add(y);let v=new cr(16773853,2.2);v.castShadow=d!=="low",v.shadow.mapSize.set(2048,2048),v.shadow.bias=-0.0004,v.shadow.normalBias=0.03,v.shadow.camera.left=-75,v.shadow.camera.right=75,v.shadow.camera.top=75,v.shadow.camera.bottom=-75,v.shadow.camera.far=420,f.add(v),f.add(v.target);let _=new lr(13624575,0,260,1.4);f.add(_);let x=1234567,b=()=>(x=(x*1103515245+12345)%2147483648,x/2147483648),M=n.pts,E=M.length,D=(C)=>{let F=M[(C%E+E)%E],B=M[((C+4)%E+E)%E];return Math.atan2(B[1]-F[1],B[0]-F[0])},R=(C,F)=>{let B=(C%E+E)%E,re=M[B],He=D(B);return[re[0]-Math.sin(He)*F,re[1]+Math.cos(He)*F]},N=Math.max(1,...n.elevation??[0]),W=Math.max(0.16,Math.min(0.62,16/N)),T=M.map((C,F)=>(n.elevation?.[F]??0)*W),w=(C)=>T[(C%E+E)%E]??0,O=(C)=>{let F=(C%1+1)%1*E,B=Math.floor(F)%E,re=(B+1)%E,He=F-Math.floor(F);return(T[B]??0)*(1-He)+(T[re]??0)*He},K=(C)=>{let F=Math.floor((C%1+1)%1*E)%E;return n.grade?.[F]??0},q=(C,F)=>{let B=w(C);if(B<=0.05||F<=12.5)return B;let re=12.5+Math.min(26,B*1.1);if(F>=re)return 0;return B*(1-(F-12.5)/(re-12.5))},Z=(C,F)=>{let B=0,re=1/0;for(let He=0;He<E;He+=3){let ae=M[He],dt=(ae[0]-C)**2+(ae[1]-F)**2;if(dt<re)re=dt,B=He}return T[B]??0},ne=Vn((C,F)=>{C.fillStyle="#3a5c31",C.fillRect(0,0,F,F);for(let B=0;B<4;B++)C.fillStyle=B%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",C.fillRect(B*F/4,0,F/4,F);for(let B=0;B<9000;B++)C.fillStyle=["#446a39","#33552d","#4d753f","#3a6034","#557f45"][B%5],C.fillRect(b()*F,b()*F,2,3);for(let B=0;B<26;B++)C.fillStyle="rgba(122,110,72,0.10)",C.beginPath(),C.ellipse(b()*F,b()*F,12+b()*30,6+b()*14,b()*3,0,7),C.fill()},150),Q=Vn((C,F)=>{C.fillStyle="#35353e",C.fillRect(0,0,F,F);for(let re=0;re<14000;re++){let He=40+Math.floor(b()*42);C.fillStyle=`rgb(${He},${He},${He+6})`,C.fillRect(b()*F,b()*F,2,2)}for(let[re,He,ae]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let dt=C.createLinearGradient(0,F*re,0,F*(re+He));dt.addColorStop(0,"rgba(8,8,10,0)"),dt.addColorStop(0.5,`rgba(8,8,10,${ae})`),dt.addColorStop(1,"rgba(8,8,10,0)"),C.fillStyle=dt,C.fillRect(0,F*re,F,F*He)}C.fillStyle="rgba(12,12,15,0.5)",C.fillRect(F*0.02,0,3,F),C.fillRect(F*0.55,0,2,F);for(let re=0;re<7;re++)C.fillStyle=`rgba(${20+b()*22},${20+b()*22},${26+b()*22},0.35)`,C.fillRect(b()*F,b()*F,26+b()*60,14+b()*30);let B=C.createLinearGradient(0,0,0,F);B.addColorStop(0,"rgba(150,138,110,0.20)"),B.addColorStop(0.09,"rgba(150,138,110,0)"),B.addColorStop(0.91,"rgba(150,138,110,0)"),B.addColorStop(1,"rgba(150,138,110,0.20)"),C.fillStyle=B,C.fillRect(0,0,F,F)}),he=Vn((C,F)=>{C.fillStyle="#2e4a3a",C.fillRect(0,0,F,F);for(let B=0;B<7000;B++){let re=34+Math.floor(b()*30);C.fillStyle=`rgb(${re*0.7},${re+18},${re*0.8})`,C.fillRect(b()*F,b()*F,2,2)}C.fillStyle="rgba(232,228,218,0.16)";for(let B=0;B<4;B++)C.fillRect(B*F/4,0,3,F)}),J=Vn((C,F)=>{for(let B=0;B<4;B++){C.fillStyle=B%2?"#e9e5db":"#c8102e",C.fillRect(B*F/4,0,F/4,F);let re=C.createLinearGradient(0,0,0,F);re.addColorStop(0,"rgba(0,0,0,0.34)"),re.addColorStop(0.22,"rgba(255,255,255,0.13)"),re.addColorStop(0.8,"rgba(0,0,0,0.06)"),re.addColorStop(1,"rgba(0,0,0,0.4)"),C.fillStyle=re,C.fillRect(B*F/4,0,F/4,F)}for(let B=0;B<260;B++)C.fillStyle="rgba(15,15,18,0.28)",C.fillRect(b()*F,b()*F,4+b()*12,2)}),be=Vn((C,F)=>{C.fillStyle="#8a7a5c",C.fillRect(0,0,F,F);for(let B=0;B<5200;B++)C.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45"][B%4],C.fillRect(b()*F,b()*F,3,3)}),ye=M.map((C)=>C[0]),Ye=M.map((C)=>C[1]),Qe=(Math.min(...ye)+Math.max(...ye))/2,U=(Math.min(...Ye)+Math.max(...Ye))/2,X=Math.max(Math.max(...ye)-Math.min(...ye),Math.max(...Ye)-Math.min(...Ye)),xe=new Te(new _i(X*2.6,X*2.6),new je({map:ne,roughness:1}));xe.rotation.x=-Math.PI/2,xe.position.set(Qe,-0.08,U),xe.receiveShadow=!0,f.add(xe);let ue={top:{value:new We("#5f93c4")},horizon:{value:new We("#cfe0ee")}},fe=new Te(new rr(2600,24,14),new Nn({side:yc,depthWrite:!1,fog:!1,uniforms:ue,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));fe.position.set(Qe,0,U),f.add(fe);let Be=Vn((C,F)=>{C.clearRect(0,0,F,F);for(let B=0;B<26;B++){let re=F*(0.2+b()*0.6),He=F*(0.38+b()*0.24),ae=18+b()*42,dt=C.createRadialGradient(re,He,2,re,He,ae);dt.addColorStop(0,"rgba(255,255,255,0.55)"),dt.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=dt,C.beginPath(),C.arc(re,He,ae,0,7),C.fill()}}),Xe=new er({map:Be,transparent:!0,opacity:0.75,depthWrite:!1,fog:!1});for(let C=0;C<22;C++){let F=new tr(Xe),B=b()*Math.PI*2,re=X*(0.7+b()*0.9);F.position.set(Qe+Math.cos(B)*re,210+b()*190,U+Math.sin(B)*re),F.scale.set(340+b()*420,90+b()*110,1),f.add(F)}let De=new Te(k0(M,T,12.5),new je({color:"#3d6034",roughness:1,side:Ni}));De.receiveShadow=!0,f.add(De);let j=new Te(Ms(M,13.6,-0.03,0,0.11,T),new je({map:be,roughness:1}));j.receiveShadow=!0,f.add(j);let ge=new Te(Ms(M,11.1,-0.005,0,0.07,T),new je({map:he,roughness:0.94}));ge.receiveShadow=!0,f.add(ge);let L=new Te(Ms(M,8.55,0.012,0,0.22,T),new je({map:J,roughness:0.85}));L.receiveShadow=!0,f.add(L);let Ce=new je({map:Q,roughness:0.96,metalness:0.02}),de=new Te(Ms(M,7.5,0.03,0,0.09,T),Ce);de.receiveShadow=!0,f.add(de);for(let C of[-7.15,7.15]){let F=new Te(Ms(M,0.18,0.055,C,0.05,T),new je({color:"#e8e4da",roughness:0.8}));f.add(F)}let Ue=Vn((C,F)=>{C.fillStyle="#b9bcc2",C.fillRect(0,0,F,F);for(let B=0;B<3;B++){let re=26+B*78,He=C.createLinearGradient(0,re,0,re+62);He.addColorStop(0,"#d7dade"),He.addColorStop(0.45,"#9fa3ab"),He.addColorStop(1,"#6f737c"),C.fillStyle=He,C.fillRect(0,re,F,62),C.fillStyle="rgba(30,30,36,0.55)",C.fillRect(0,re+60,F,4)}C.fillStyle="#c8102e",C.fillRect(0,0,F,20),C.fillStyle="rgba(20,20,24,0.35)";for(let B=0;B<8;B++)C.fillRect(B*32+12,34,7,200);for(let B=0;B<500;B++)C.fillStyle="rgba(60,58,52,0.18)",C.fillRect(b()*F,b()*F,3,3)}),ce=new je({map:Ue,roughness:0.62,metalness:0.08,side:Ni});for(let C of[-14.3,14.3]){let F=new Te(W0(M,T,C,1.02,C<0),ce);F.castShadow=!0,F.receiveShadow=!0,f.add(F)}let Ke=new un({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ve=new Te(ou(M,n.lineOffset??[],n.lineZone??[],T,0.2,!1),Ke);ve.renderOrder=2,f.add(ve);let Ie=new un({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),P=new Te(ou(M,n.lineOffset??[],n.lineZone??[],T,0.3,!0),Ie);P.renderOrder=3,f.add(P);let S=new je({color:"#3a3a44",roughness:0.6}),k=new je({color:"#e8e4da",roughness:0.8}),ie=[];for(let C=-70;C<=70;C+=2)ie.push(R(C,-13.5));let oe=[...ie,...[...ie].reverse()],te=new Te(Ms(oe,3.4,w(0)+0.02,0,0.06),new je({map:Q,roughness:0.95,color:"#b9b9c2"}));te.receiveShadow=!0,f.add(te);let qe=M[0],Se=D(0),Me=new Wt,et=new je({color:"#2b2e36",roughness:0.65}),_e=Vn((C,F)=>{C.fillStyle="#18222e",C.fillRect(0,0,F,F);for(let B=0;B<4;B++)for(let re=0;re<10;re++){let He=b()>0.72;C.fillStyle=He?"#8a6f3c":["#22303f","#2a3c4e","#1d2a38"][Math.floor(b()*3)],C.fillRect(6+re*25,8+B*62,19,50),C.fillStyle="rgba(255,255,255,0.13)",C.fillRect(6+re*25,8+B*62,19,9)}},6),Le=new Te(new vt(168,10.5,15),et);Le.position.set(0,5.25,-30),Le.castShadow=!0,Me.add(Le),_e.repeat.set(9,1);let ct=new je({map:_e,roughness:0.28,metalness:0.35,emissive:new We("#ffd98a"),emissiveIntensity:0.15,emissiveMap:_e}),$e=new Te(new vt(168,4.6,0.25),ct);$e.position.set(0,7.9,-22.35),Me.add($e);let Ne=new Te(new vt(172,0.35,17),new je({color:"#2c2f38",roughness:0.6,metalness:0.25}));Ne.position.set(0,10.75,-30),Ne.castShadow=!0,Me.add(Ne);let rt=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"];for(let C=0;C<10;C++){let F=-75.6+C*16.8,B=new Te(new vt(13.5,4.9,0.3),new je({color:"#101216",roughness:0.85}));B.position.set(F,2.45,-22.35),Me.add(B);let re=new Te(new vt(13.5,1.15,0.34),new je({color:rt[C],roughness:0.5}));re.position.set(F,5.45,-22.35),Me.add(re);let He=new Te(new vt(0.14,4.9,0.34),new je({color:"#3c4048",roughness:0.7}));He.position.set(F,2.45,-22.33),Me.add(He);let ae=new Te(new vt(13.5,0.04,0.28),k);ae.position.set(F,0.07,-16.4),Me.add(ae)}let at=ru("PIT LANE","#16161d","#f2f0ea");at.scale.set(13,3.25,1),at.position.set(0,12.6,-27),Me.add(at);let Ft=new Te(new vt(176,1.05,0.45),new je({color:"#cfccc2",roughness:0.85}));Ft.position.set(0,0.52,-9.9),Ft.castShadow=!0,Me.add(Ft);let H=new Te(new vt(176,0.16,0.55),new je({color:"#c8102e",roughness:0.6}));H.position.set(0,1.12,-9.9),Me.add(H);for(let C=0;C<22;C++){let F=new Te(new vt(0.22,2.5,0.22),S);F.position.set(-84+C*8,2.2,-9.9),Me.add(F)}let pe=new Te(new vt(176,1.7,0.05),new je({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Ni}));pe.position.set(0,2.5,-9.9),Me.add(pe),Me.position.set(qe[0],w(0),qe[1]),Me.rotation.y=-Se,f.add(Me);let ee=new Wt,se=new je({color:"#3a3a44",roughness:0.6}),Ae=new je({color:"#22242c",roughness:0.45,metalness:0.55});for(let C of[-10.6,10.6]){for(let B of[-0.55,0.55]){let re=new Te(new vt(0.32,8.6,0.32),Ae);re.position.set(B,4.3,C),re.castShadow=!0,ee.add(re)}for(let B=0;B<5;B++){let re=new Te(new vt(1.35,0.14,0.14),Ae);re.position.set(0,1+B*1.7,C),re.rotation.z=B%2?0.7:-0.7,ee.add(re)}let F=new Te(new vt(1.8,0.7,1.4),new je({color:"#8f8c82",roughness:0.9}));F.position.set(0,0.35,C),ee.add(F)}for(let[C,F]of[[8.35,0],[7.35,0]]){let B=new Te(new vt(0.3,0.3,21.6),Ae);B.position.set(0,C,F),B.castShadow=!0,ee.add(B)}for(let C=0;C<=12;C++){let F=new Te(new vt(0.13,1.25,0.13),Ae);F.position.set(0,7.85,-10.2+C*1.7),F.rotation.x=C%2?0.62:-0.62,ee.add(F)}let Re=Vn((C,F)=>{C.fillStyle="#101014",C.fillRect(0,0,F,F),C.fillStyle="#e10600",C.fillRect(0,F*0.72,F,F*0.28),C.fillStyle="#f2f0ea",C.font="bold 92px sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillText("F1 ANALYSIS",F/2,F*0.38)});Re.repeat.set(1,1);let ot=new Te(new vt(0.18,1.5,13),new je({map:Re,roughness:0.55}));ot.position.set(0.32,7.85,0),ee.add(ot);let Ht=new Te(new vt(0.34,0.85,3.4),new je({color:"#0c0c10",roughness:0.6}));Ht.position.set(-0.45,6.55,0),ee.add(Ht);for(let C=0;C<5;C++){let F=new Te(new vn(0.21,0.21,0.1,18),new je({color:"#2a0505",emissive:new We("#ff1a1a"),emissiveIntensity:0.12}));F.rotation.z=Math.PI/2,F.position.set(-0.66,6.55,-1.28+C*0.64),ee.add(F)}for(let C=0;C<10;C++)for(let F=0;F<2;F++){let B=new Te(new vt(0.75,0.06,1.5),new je({color:(C+F)%2?"#101014":"#f2f0ea",roughness:0.8}));B.position.set(-0.38+F*0.76,0.06,-6.75+C*1.5),ee.add(B)}ee.position.set(qe[0],w(0),qe[1]),ee.rotation.y=-Se,f.add(ee);let qt=new je({color:"#f2f0ea",roughness:0.8});for(let C=0;C<20;C++){let F=Math.floor(C/2),B=C%2===0?-3.2:3.2,re=18+F*16,He=Math.round((1-re/n.total)*E)%E,[ae,dt]=R(He,B),Ot=new Wt;for(let[Dt,ht,kt,Tt]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let Pe=new Te(new vt(Dt,0.045,ht),qt);Pe.position.set(kt,0,Tt),Ot.add(Pe)}Ot.position.set(ae,w(He)+0.065,dt),Ot.rotation.y=-D(He),f.add(Ot)}let Mt=Vn((C,F)=>{C.fillStyle="#2a2a33",C.fillRect(0,0,F,F);for(let B=0;B<1800;B++)C.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][B%5],C.fillRect(b()*F,b()*F,3,4)},3);Mt.repeat.set(7,1);let ln=(C,F,B=70)=>{let re=new Wt;for(let Dt=0;Dt<5;Dt++){let ht=new je({color:"#4a4d55",roughness:0.9}),kt=new je({map:Mt,roughness:0.95}),Tt=new Te(new vt(B,1.6,3.2),[ht,ht,kt,ht,ht,ht]);Tt.position.set(0,1+Dt*1.55,Dt*3.1),Tt.castShadow=!0,re.add(Tt)}let He=new Te(new vt(B,1.5,0.3),new je({color:"#16161d",roughness:0.6}));He.position.set(0,0.75,-2.1),re.add(He);let ae=new Te(new vt(B+4,0.35,19),new je({color:"#1d1f27",roughness:0.55,metalness:0.3}));ae.position.set(0,11.5,7),ae.rotation.x=0.1,re.add(ae);for(let Dt of[-B/2+2,0,B/2-2]){let ht=new Te(new vt(0.4,11.5,0.4),se);ht.position.set(Dt,5.7,14.5),re.add(ht)}let[dt,Ot]=R(C,F);re.position.set(dt,q(C,29),Ot),re.rotation.y=-D(C)+(F>0?Math.PI:0),fn.add(re)},fn=new Wt;f.add(fn),ln(0,38,96),ln(Math.floor(E*0.3),33),ln(Math.floor(E*0.55),-33),ln(Math.floor(E*0.8),33);let Xi=d==="low"?120:320,Un=new Wn(new vn(0.22,0.32,2.6,6),new je({color:"#4a3626",roughness:1}),Xi),Mi=new Wn(new uo(2.3,7.5,8),new je({color:"#3c6b38",roughness:1}),Xi),Rt=new Lt;for(let C=0;C<Xi;C++){let F=Math.floor(b()*E),B=(b()>0.5?1:-1)*(24+b()*110),[re,He]=R(F,B),ae=0.8+b()*1.2;Rt.position.set(re,q(F,40)+1.3*ae,He),Rt.scale.set(ae,ae,ae),Rt.rotation.y=b()*Math.PI,Rt.updateMatrix(),Un.setMatrixAt(C,Rt.matrix),Rt.position.y=q(F,40)+6*ae,Rt.updateMatrix(),Mi.setMatrixAt(C,Rt.matrix)}Mi.castShadow=d==="high";let bi=new Wt;bi.add(Un),bi.add(Mi),f.add(bi);let Si=new je({color:"#2a2a33",emissive:new We("#dfeaff"),emissiveIntensity:0}),Xn=28,ti=new Wn(new vn(0.16,0.22,17,6),se,Xn),bs=new Wn(new vt(2.6,1.1,0.35),Si,Xn);for(let C=0;C<Xn;C++){let F=Math.floor(C/Xn*E),[B,re]=R(F,C%2?17:-17);Rt.position.set(B,q(F,17)+8.5,re),Rt.scale.set(1,1,1),Rt.rotation.set(0,-D(F),0),Rt.updateMatrix(),ti.setMatrixAt(C,Rt.matrix),Rt.position.y=q(F,17)+16.4,Rt.updateMatrix(),bs.setMatrixAt(C,Rt.matrix)}f.add(ti),f.add(bs);let ni=(C,F,B,re="#16161d",He="#f2f0ea")=>{let ae=Math.floor(C*E)%E,[dt,Ot]=R(ae,F),Dt=w(ae),ht=new Te(new vt(0.18,3.4,0.18),se);ht.position.set(dt,Dt+1.7,Ot),f.add(ht);let kt=ru(B,re,He);kt.position.set(dt,Dt+4.6,Ot),f.add(kt)};ni(0.3333333333333333,12,"S2"),ni(0.6666666666666666,12,"S3"),ni(0.995,12,"S1");let dr=[...n.corners??[]].sort((C,F)=>C.apexKmh-F.apexKmh).slice(0,6).map((C)=>({i:C.index,sign:C.sign}));for(let C of dr)for(let[F,B]of[[150,"150"],[100,"100"],[50,"50"]]){let re=Math.round(F/n.total*E);ni(((C.i-re)%E+E)%E/E,-C.sign*11,B,"#f2f0ea","#16161d")}if(n.drsZone){let C=-9999;n.drsZone.forEach((F,B)=>{let re=n.drsZone?.[(B-1+E)%E];if(F&&!re&&B-C>E*0.1)C=B,ni(B/E,11.5,"DRS","#0d3d24","#2fbf71")})}let Ss=d==="low"?350:1100,qi=new Float32Array(Ss*3);for(let C=0;C<Ss;C++)qi[C*3]=(b()-0.5)*100,qi[C*3+1]=b()*36,qi[C*3+2]=(b()-0.5)*100;let A=new Ut;A.setAttribute("position",new Bt(qi,3));let G=new Ui(A,new Di({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));G.visible=!1,f.add(G);let Y=260,V=new Float32Array(Y*3),z=new Float32Array(Y*3),me=new Float32Array(Y);V.fill(-999);let we=new Ut;we.setAttribute("position",new Bt(V,3));let Ge=new Di({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Ve=new Ui(we,Ge);f.add(Ve);let Ze=0,it=(C,F,B,re,He,ae)=>{let dt=Ze;Ze=(Ze+1)%Y,V.set([C,F,B],dt*3),z.set([re,He,ae],dt*3),me[dt]=0.9},ke=240,pt=new Wn(new _i(2.4,0.42),new un({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),ke);pt.rotation.x=0;let Et=0,Ct=0;for(let C=0;C<ke;C++)Rt.position.set(0,-10,0),Rt.scale.set(1,1,1),Rt.rotation.set(-Math.PI/2,0,0),Rt.updateMatrix(),pt.setMatrixAt(C,Rt.matrix);f.add(pt);let _t=_o(h.current.design.body,h.current.design.stripe,h.current.design.wing);f.add(_t.group);let st=null,Oe=new Wt,Mn=[];for(let C=0;C<8;C++){let F=new Te(new ho(0.26,0.85,3,8),new je({color:C%2?"#23232c":"#c8102e",roughness:0.8}));F.position.set(-3+C*0.9,0.85,C%2?2.2:-2.2),F.castShadow=!0,Oe.add(F),Mn.push(F);let B=new Te(new vn(0.36,0.36,0.5,14),new je({color:"#0b0b0d",roughness:0.95}));B.position.set(-3+C*0.9,0.25,C%2?3.1:-3.1),Oe.add(B)}Oe.visible=!1,f.add(Oe);let xt=new $t(48,3.2,0.5,900),zt=_o("#f2f0ea","#9b978c","#55555f",!0);zt.group.visible=!1,f.add(zt.group);let Bn=new Map,en=!1,ii=[],Nt={leafsDark:{color:"#2f6636",map:null},leafsGreen:{color:"#478a3e",map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},pn=(C)=>{let F=C.clone(),B=Nt[F.name];if(B?.color)F.color.set(B.color);if(B&&B.map===null)F.map=null;if(B?.emissive)F.emissive.set(B.emissive),F.emissiveIntensity=0,ii.push(F);if(F.name==="net")F.alphaTest=0.3,F.side=Ni,F.depthWrite=!0;return F.roughness=Math.max(F.roughness,0.85),F.metalness=0,F},tn=(C,F,B=!1)=>{if(F.length===0)return;C.updateMatrixWorld(!0);let re=new hn().setFromObject(C),He=re.getCenter(new I),ae=re.getSize(new I);C.traverse((dt)=>{let Ot=dt;if(!Ot.isMesh)return;let Dt=Ot.geometry.clone();Dt.applyMatrix4(Ot.matrixWorld),Dt.translate(-He.x,-re.min.y,-He.z);let ht=new Wn(Dt,pn(Ot.material),F.length),kt=new nt,Tt=new an,Pe=new wn;if(F.forEach((ze,Fe)=>{if(Pe.set(0,ze.rotY,ze.flat?Math.PI/2:0),Tt.setFromEuler(Pe),kt.compose(new I(ze.x,ze.y,ze.z),Tt,new I(ze.scale[0]/ae.x,ze.scale[1]/ae.y,ze.scale[2]/ae.z)),ht.setMatrixAt(Fe,kt),ze.tint)ht.setColorAt(Fe,new We(ze.tint))}),ht.castShadow=B,ht.receiveShadow=!0,ht.instanceMatrix.needsUpdate=!0,ht.instanceColor)ht.instanceColor.needsUpdate=!0;f.add(ht)})},mn=(C,F,B,re,He,ae,dt)=>{let Ot=new hn().setFromObject(C),Dt=Ot.getCenter(new I),ht=Ot.getSize(new I),kt=C.clone(!0);kt.traverse((Pe)=>{let ze=Pe;if(!ze.isMesh)return;ze.castShadow=!0,ze.receiveShadow=!0,ze.material=pn(ze.material)});let Tt=new Wt;return kt.position.set(-Dt.x,-Ot.min.y,-Dt.z),Tt.add(kt),Tt.scale.set(dt[0]/ht.x,dt[1]/ht.y,dt[2]/ht.z),Tt.position.set(B,re,He),Tt.rotation.y=ae,F.add(Tt),Tt},cn=25,bn=new Map;for(let C of M){let F=`${Math.floor(C[0]/cn)},${Math.floor(C[1]/cn)}`,B=bn.get(F)??[];B.push(C),bn.set(F,B)}let Hn=(C,F,B)=>{let re=B,He=Math.ceil(B/cn),ae=Math.floor(C/cn),dt=Math.floor(F/cn);for(let Ot=ae-He;Ot<=ae+He;Ot++)for(let Dt=dt-He;Dt<=dt+He;Dt++)for(let ht of bn.get(`${Ot},${Dt}`)??[]){let kt=Math.hypot(ht[0]-C,ht[1]-F);if(kt<re)re=kt}return re},hu=[[0,34],[Math.floor(E*0.3),28],[Math.floor(E*0.55),-28],[Math.floor(E*0.8),28]].map(([C,F])=>R(C,F)),yo=(C,F)=>hu.every(([B,re])=>Math.hypot(B-C,re-F)>42)&&Math.hypot(qe[0]-C,qe[1]-F)>60,vo=d==="low",uu=new $a,du=async(C)=>(await uu.loadAsync(z0(C))).scene;(async()=>{let C=[[Jh,(Fe)=>tn(Fe,F.pine,d==="high")],[$h,(Fe)=>tn(Fe,F.oak,d==="high")],[Zh,(Fe)=>tn(Fe,F.def,d==="high")],[jh,(Fe)=>tn(Fe,He)],[Qh,(Fe)=>tn(Fe,ae)],[nu,(Fe)=>tn(Fe,dt)],[eu,(Fe)=>tn(Fe,ht.red)],[tu,(Fe)=>tn(Fe,ht.white)],[Yh,(Fe)=>tn(Fe,kt)],[Kh,(Fe)=>tn(Fe,Tt)],[iu,(Fe)=>{tn(Fe,Pe),ti.visible=!1}]],F={pine:[],oak:[],def:[]},B=vo?110:240,re=0;for(let Fe=0;Fe<2600&&re<B;Fe++){let ft=Math.floor(b()*E),yt=b()>0.5?1:-1,[Pt,tt]=R(ft,yt*(27+b()*68)),At=2+Math.floor(b()*4);for(let Yt=0;Yt<At&&re<B;Yt++){let Kt=Pt+(b()-0.5)*26,Sn=tt+(b()-0.5)*26;if(Hn(Kt,Sn,20)<17.5||!yo(Kt,Sn))continue;let si=b(),gn=si<0.5?"pine":si<0.8?"oak":"def",Yi=gn==="pine"?9+b()*6:gn==="oak"?7+b()*4.5:8+b()*5,Ts=gn==="pine"?Yi*0.36:Yi*0.52;F[gn].push({x:Kt,y:q(ft,34),z:Sn,rotY:b()*Math.PI*2,scale:[Ts,Yi,Ts],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(b()*4)]}),re++}}let He=[];for(let Fe=0;Fe<700&&He.length<(vo?40:90);Fe++){let ft=Math.floor(b()*E),[yt,Pt]=R(ft,(b()>0.5?1:-1)*(15.5+b()*26));if(Hn(yt,Pt,18)<14.5||!yo(yt,Pt))continue;let tt=1.1+b()*1.1;He.push({x:yt,y:q(ft,22),z:Pt,rotY:b()*Math.PI*2,scale:[tt*1.7,tt,tt*1.7]})}let ae=[];for(let Fe=0;Fe<400&&ae.length<34;Fe++){let ft=Math.floor(b()*E),[yt,Pt]=R(ft,(b()>0.5?1:-1)*(17+b()*44));if(Hn(yt,Pt,18)<15||!yo(yt,Pt))continue;let tt=0.8+b()*1.1;ae.push({x:yt,y:q(ft,26),z:Pt,rotY:b()*Math.PI*2,scale:[tt*2.6,tt,tt*3.2]})}let dt=[],Ot=vo?14:9,Dt=Math.max(2,Math.round(Ot/n.total*E));for(let Fe=0;Fe<E;Fe+=Dt)for(let ft of[-15.5,15.5]){if(ft<0&&(Fe<E*0.045||Fe>E*0.955))continue;let[yt,Pt]=R(Fe,ft);if(Hn(yt,Pt,16)<13.8)continue;dt.push({x:yt,y:q(Fe,15.5),z:Pt,rotY:-D(Fe),scale:[Ot+0.4,2.6,0.25]})}let ht={red:[],white:[]},kt=[],Tt=[];for(let Fe of dr){let ft=-Fe.sign,yt=Math.max(1,Math.round(4.2/n.total*E)),Pt=0;for(let tt=-9;tt<=9;tt++){let At=Fe.i+tt*yt,[Yt,Kt]=R(At,ft*12.9);if(Hn(Yt,Kt,14)>=11.8)ht[Pt++%2?"white":"red"].push({x:Yt,y:q(At,12.9),z:Kt,rotY:-D(At),scale:[4.3,0.55,0.45]})}for(let tt=-1;tt<=1;tt++){let At=Fe.i+tt*Math.max(1,Math.round(7/n.total*E)),[Yt,Kt]=R(At,-ft*9.4);if(Hn(Yt,Kt,12)>=8.6)kt.push({x:Yt,y:q(At,9.4),z:Kt,rotY:b()*Math.PI,scale:[0.5,0.58,0.5]})}for(let tt=0;tt<5;tt++){let At=Fe.i+(tt-2)*Math.max(1,Math.round(3.2/n.total*E)),[Yt,Kt]=R(At,ft*14.1);if(Hn(Yt,Kt,15)<12.6)continue;for(let Sn=0;Sn<3;Sn++)Tt.push({x:Yt,y:q(At,14.1)+0.21+Sn*0.42,z:Kt,rotY:b()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(tt+Sn)%3]})}}let Pe=[];for(let Fe=0;Fe<Xn;Fe++){let ft=Math.floor(Fe/Xn*E),yt=Fe%2?17:-17,[Pt,tt]=R(ft,yt);Pe.push({x:Pt,y:q(ft,17),z:tt,rotY:-D(ft)+(yt>0?Math.PI:0),scale:[2.4,16.5,1.3]})}let ze=await Promise.allSettled(C.map(async([Fe,ft])=>{let yt=await du(Fe);if(!en)ft(yt)}));if(!en&&ze.some((Fe)=>Fe.status==="fulfilled")){if(F.pine.length+F.oak.length+F.def.length>0)bi.visible=!1;Mo=""}})();let fu=(C,F)=>{let B=K0[C];f.background=new We(F&&C==="day"?"#5d6b78":B.bg);let re={day:["#4f86bd","#d7e5f0"],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[He,ae]=re[C];ue.top.value.set(F&&C==="day"?"#54626e":He),ue.horizon.value.set(F&&C==="day"?"#93a1ab":ae),Xe.opacity=C==="night"?0.14:F?0.92:0.72,Xe.color.set(C==="sunset"?"#f0b28a":F?"#8b98a3":"#ffffff"),Ce.roughness=F?0.34:0.96,Ce.metalness=F?0.32:0.02,Ce.color.set(F?"#8d939e":"#ffffff"),f.fog=new so(f.background,B.fog[0],B.fog[1]),y.intensity=B.hemi*(F?0.8:1),v.intensity=B.sun*(F?0.45:1),v.color.set(B.sunColor),m.toneMappingExposure=B.exposure,Si.emissiveIntensity=C==="night"?2.4:C==="sunset"?1.1:0;for(let dt of ii)dt.emissiveIntensity=C==="night"?1.6:C==="sunset"?0.8:0.05;ct.emissiveIntensity=C==="day"?0.15:0.9,_.intensity=C==="night"?900:C==="sunset"?350:0},Mo="",fr=()=>{let C=u.clientWidth||640,F=u.clientHeight||400;m.setSize(C,F,!1),g.aspect=C/F,g.updateProjectionMatrix()};if(fr(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(f,g),m.domElement.toDataURL("image/png")}catch{return null}};let ja=new ResizeObserver(fr);ja.observe(u);let Es=new I(Qe,60,U+80),pr=new I(Qe,1,U),bo=0,Qa=performance.now(),el="",So=0,mr=0,Eo=0,tl=(C)=>{bo=requestAnimationFrame(tl);let F=Math.min(0.05,Math.max(0,(C-Qa)/1000));Qa=C;let B=h.current,re=B.timeOfDay??"day",He=`${re}-${B.rain}`;if(He!==Mo)Mo=He,fu(re,B.rain);if((B.quality??"auto")==="auto"&&F>0){if(So+=F,mr+=1,Eo+=F,Eo>2.5&&mr>20){let Pe=mr/So;if(Pe<34&&p>1){if(p=Math.max(1,p-0.5),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),fr(),p<=1.25)m.shadowMap.enabled=!1,v.castShadow=!1}else if(Pe>57&&p<2)p=Math.min(2,p+0.5),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),fr();So=0,mr=0,Eo=0}}{let Pe=B.racingLineLevel??"full",ze=B.racingLine!==!1;if(ve.visible=ze&&Pe!=="braking",P.visible=ze&&Pe==="braking",Ke.vertexColors=Pe!=="minimal",Ke.color.set(Pe==="minimal"?"#f2f0ea":"#ffffff"),Ke.opacity=Pe==="minimal"?0.38:0.78,Pe!==el)el=Pe,Ke.needsUpdate=!0}let ae=s.current;if(ae){let Pe=Math.hypot(ae.vx,ae.vy),ze=ae.arc!==void 0?O(ae.arc):Z(ae.x,ae.y),Fe=Math.atan(Math.max(-0.12,Math.min(0.12,ae.grade??K(ae.arc??0))));_t.group.position.set(ae.x,ze+0.05,ae.y),xo(_t.group,ae.heading,Fe,-(ae.steer??0)*Math.min(0.05,Pe*0.0006));for(let Je of _t.frontWheels)Je.rotation.y=-(ae.steer??0)*0.42;for(let Je of _t.extraFront)Je.rotation.y=-(ae.steer??0)*0.42;for(let Je of _t.allWheels)Je.rotation.y+=Pe*F/0.36;_t.glbSpin+=Pe*F/0.35;for(let Je of _t.extraSpin)Je.rotation.z=-_t.glbSpin;for(let Je of _t.glbWheels){if(Je.front)Je.wrap.rotation.y=-(ae.steer??0)*0.42;Je.node.rotation.x=_t.glbSpin}_t.steering.rotation.x=-(ae.steer??0)*1.9,_t.drsFlap.rotation.z=ae.drsOpen?0.55:0.08;let ft=B.brakingRef?.current??!1;for(let Je of _t.brakeGlow)Je.emissiveIntensity+=((ft&&Pe>12?2.6:0)-Je.emissiveIntensity)*Math.min(1,F*9);_t.rainLight.emissiveIntensity=B.rain?Math.sin(C/130)>0?3:0.2:0;let yt=su[ae.compound??"medium"]??"#ffd12e",Pt=ae.tyreTemp??95;for(let Je of _t.compoundRings)if(Je.color.set(yt),Pt>114)Je.emissive.set("#ff4400"),Je.emissiveIntensity=Math.min(1.6,(Pt-114)*0.08);else if(Pt<82)Je.emissive.set("#2255aa"),Je.emissiveIntensity=Math.min(0.9,(82-Pt)*0.04);else Je.emissiveIntensity=0;let tt=Math.cos(ae.heading),At=Math.sin(ae.heading);if((B.throttleRef?.current??!1)&&Pe<14||ae.offTrack){Ge.color.set(ae.offTrack?"#a3916b":"#d8d5cc");for(let Je=0;Je<2;Je++)it(ae.x-tt*2+(b()-0.5),ze+0.4,ae.y-At*2+(b()-0.5),-tt*3+(b()-0.5)*2,1.6+b(),-At*3+(b()-0.5)*2)}else if(B.rain&&Pe>18){Ge.color.set("#bcd2e8");for(let Je=0;Je<3;Je++)it(ae.x-tt*2.4+(b()-0.5)*1.4,ze+0.5,ae.y-At*2.4+(b()-0.5)*1.4,-tt*Pe*0.22,2.4+b()*2,-At*Pe*0.22)}if(Ct-=F,Ct<=0&&Pe>16&&(Math.abs(ae.steer??0)>0.62||ft)){Ct=0.05;for(let Je of[-0.85,0.85]){let zn=Et;Et=(Et+1)%ke,Rt.position.set(ae.x-tt*1.95-At*Je,ze+0.075,ae.y-At*1.95+tt*Je),Rt.scale.set(1,1,1),Rt.rotation.set(-Math.PI/2,0,ae.heading),Rt.updateMatrix(),pt.setMatrixAt(zn,Rt.matrix)}pt.instanceMatrix.needsUpdate=!0}let Kt=(8.9+Pe*0.034)*(B.cameraDistance??1),Sn=(2.85+Pe*0.009)*(B.cameraHeight??1),si=new I(ae.x-tt*Kt,ze+Sn,ae.y-At*Kt),gn=7.5+Pe*0.14,Yi=new I(ae.x+tt*gn,ze+0.72,ae.y+At*gn);if(Es.distanceTo(si)>25)Es.copy(si),pr.copy(Yi);Es.lerp(si,1-Math.exp(-F*5.2)),g.position.copy(Es),pr.lerp(Yi,1-Math.exp(-F*6)),g.lookAt(pr);let Ts=B.fovEffect===!1?62:60+Math.min(11,Pe*0.12);if(Math.abs(g.fov-Ts)>0.05)g.fov+=(Ts-g.fov)*Math.min(1,F*3),g.updateProjectionMatrix();if(B.cameraMode==="cockpit"&&!B.photoMode){if(g.position.set(ae.x+tt*0.32,ze+1.24,ae.y+At*0.32),g.lookAt(ae.x+tt*42,ze+0.78,ae.y+At*42),Math.abs(g.fov-66)>0.05)g.fov=66,g.updateProjectionMatrix()}if(B.photoMode&&B.photoRef){let Je=B.photoRef.current.orbit,zn=Math.cos(Je.el)*Math.cos(Je.az)*Je.dist,As=Math.cos(Je.el)*Math.sin(Je.az)*Je.dist,mu=Math.sin(Je.el)*Je.dist;if(g.position.set(ae.x+zn,ze+0.8+mu,ae.y+As),g.lookAt(ae.x,ze+0.8,ae.y),Es.copy(g.position),pr.set(ae.x,ze+0.8,ae.y),Math.abs(g.fov-55)>0.05)g.fov=55,g.updateProjectionMatrix()}let pu=B.pitTimerRef?.current??0;if(Oe.visible=pu>0,Oe.visible)Oe.position.set(ae.x,ze,ae.y),Oe.rotation.y=-ae.heading,Mn.forEach((Je,zn)=>{Je.position.y=0.85+Math.abs(Math.sin(C/130+zn*1.3))*0.16});let ri=B.remoteRef?.current;if(ri&&Date.now()-ri.ts<4000){if(!st)st=_o(ri.color,"#f2f0ea","#16161d"),f.add(st.group);st.group.visible=!0,st.group.position.set(ri.x,Z(ri.x,ri.y)+0.05,ri.y),xo(st.group,ri.h,0,0),st.glbSpin+=F*16;for(let Je of st.extraSpin)Je.rotation.z=-st.glbSpin;for(let Je of st.glbWheels)Je.node.rotation.x=st.glbSpin}else if(st)st.group.visible=!1;if(v.position.set(ae.x+(re==="sunset"?-140:90),ze+(re==="sunset"?42:130),ae.y+50),v.target.position.set(ae.x,ze,ae.y),_.position.set(ae.x,ze+26,ae.y),G.visible=B.rain,B.rain){G.position.set(ae.x,ze,ae.y);let Je=A.attributes.position;for(let zn=0;zn<Ss;zn++){let As=Je.getY(zn)-F*48;if(As<0)As=36;Je.setY(zn,As)}Je.needsUpdate=!0}}let dt=!1;for(let Pe=0;Pe<Y;Pe++){if((me[Pe]??0)<=0)continue;if(me[Pe]=(me[Pe]??0)-F,dt=!0,(me[Pe]??0)<=0){V.set([-999,-999,-999],Pe*3);continue}V[Pe*3]=(V[Pe*3]??0)+(z[Pe*3]??0)*F,V[Pe*3+1]=(V[Pe*3+1]??0)+(z[Pe*3+1]??0)*F,V[Pe*3+2]=(V[Pe*3+2]??0)+(z[Pe*3+2]??0)*F}if(dt)we.attributes.position.needsUpdate=!0;let Ot=B.showAi?o.current:[],Dt=new Set;for(let Pe of Ot){Dt.add(Pe.code);let ze=Bn.get(Pe.code);if(!ze)ze=_o(Pe.color,"#f2f0ea","#16161d"),Bn.set(Pe.code,ze),f.add(ze.group);let Fe=(Pe.arc%1+1)%1*E,ft=Math.floor(Fe)%E,yt=(ft+1)%E,Pt=Fe-Math.floor(Fe),tt=M[ft],At=M[yt],Yt=Math.atan2(At[1]-tt[1],At[0]-tt[0]),Kt=-Math.sin(Yt),Sn=Math.cos(Yt);ze.group.visible=!0,ze.group.position.set(tt[0]+(At[0]-tt[0])*Pt+Kt*Pe.lane,O(Pe.arc)+0.05,tt[1]+(At[1]-tt[1])*Pt+Sn*Pe.lane),xo(ze.group,Yt,Math.atan(Math.max(-0.12,Math.min(0.12,K(Pe.arc)))),0),ze.glbSpin+=F*16;for(let gn of ze.extraSpin)gn.rotation.z=-ze.glbSpin;for(let gn of ze.glbWheels)gn.node.rotation.x=ze.glbSpin;let si=su[Pe.compound??"medium"]??"#ffd12e";for(let gn of ze.compoundRings)gn.color.set(si);ze.rainLight.emissiveIntensity=B.rain?Math.sin(C/130+ft)>0?3:0.2:0}for(let[Pe,ze]of Bn)if(!Dt.has(Pe))ze.group.visible=!1;let ht=a.current,kt=l.current;if(B.showGhost&&ht&&kt!==null&&ht.samples.length>1){let Pe=kt%ht.best,ze=0,Fe=ht.samples.length-1;while(ze<Fe){let yt=Math.floor((ze+Fe)/2);if((ht.samples[yt]?.t??0)<Pe)ze=yt+1;else Fe=yt}let ft=ht.samples[ze];if(ft){zt.group.visible=!0,zt.group.position.set(ft.x,Z(ft.x,ft.y)+0.05,ft.y),xo(zt.group,ft.h,0,0),zt.glbSpin+=F*16;for(let yt of zt.extraSpin)yt.rotation.z=-zt.glbSpin;for(let yt of zt.glbWheels)yt.node.rotation.x=zt.glbSpin}}else zt.group.visible=!1;m.render(f,g);let Tt=s.current;if(Tt&&B.showMirror&&!B.photoMode&&u.clientWidth>420){let Pe=Math.cos(Tt.heading),ze=Math.sin(Tt.heading),Fe=Tt.arc!==void 0?O(Tt.arc):Z(Tt.x,Tt.y);xt.position.set(Tt.x+Pe*0.4,Fe+1.45,Tt.y+ze*0.4),xt.lookAt(Tt.x-Pe*60,Fe+0.9,Tt.y-ze*60);let{clientWidth:ft,clientHeight:yt}=u,Pt=Math.min(170,Math.floor(ft*0.2)),tt=Math.floor(Pt/3.2),At=Math.floor((ft-Pt)/2),Yt=yt-tt-8,Kt=_t.group.visible;_t.group.visible=!1,m.setScissorTest(!0),m.setScissor(At,Yt,Pt,tt),m.setViewport(At,Yt,Pt,tt),m.render(f,xt),m.setScissorTest(!1),m.setViewport(0,0,ft,yt),_t.group.visible=Kt}};return bo=requestAnimationFrame(tl),()=>{if(en=!0,h.current.photoRef)h.current.photoRef.current.capture=null;G0.clear(),cancelAnimationFrame(bo),ja.disconnect(),m.dispose(),f.traverse((C)=>{if(C instanceof Te||C instanceof Ui||C instanceof tr){let F=C;F.geometry?.dispose();let B=F.material;if(Array.isArray(B))B.forEach((re)=>re.dispose());else B?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{T_ as Drive3D};
