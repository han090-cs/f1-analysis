import{n,r,e}from"./main-x1xbdya9.js";var nd=1,id=2;var sd=0,Ba=1,Hn=2;var ka=2;var rd=4;var Cs=1000,od=1001,ad=1002,xc=1003,ld=1004;var cd=1005;var za=1006,hd=1007;var Mc=1008;var ud=2300,vc=2301;var dd=0,Ga=1,xo=2;var Bn="srgb",Ei="srgb-linear";class Ps{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,ao=Math.PI/180,mr=180/Math.PI;function si(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(In[t&255]+In[t>>8&255]+In[t>>16&255]+In[t>>24&255]+"-"+In[i&255]+In[i>>8&255]+"-"+In[i>>16&15|64]+In[i>>24&255]+"-"+In[s&63|128]+In[s>>8&255]+"-"+In[s>>16&255]+In[s>>24&255]+In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]).toLowerCase()}function mn(t,i,s){return Math.max(i,Math.min(s,t))}function bc(t,i){return(t%i+i)%i}function dp(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function fp(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function lo(t,i,s){return(1-s)*t+s*i}function pp(t,i,s,o){return lo(t,i,1-Math.exp(-s*o))}function mp(t,i=1){return i-Math.abs(bc(t,i*2)-i)}function gp(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function yp(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function _p(t,i){return t+Math.floor(Math.random()*(i-t+1))}function xp(t,i){return t+Math.random()*(i-t)}function Mp(t){return t*(0.5-Math.random())}function vp(t){if(t!==void 0)zh=t;let i=zh+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function bp(t){return t*ao}function Ep(t){return t*mr}function Sp(t){return(t&t-1)===0&&t!==0}function wp(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Tp(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ap(t,i,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((i+o)/2),f=c((i+o)/2),m=l((i-o)/2),p=c((i-o)/2),_=l((o-i)/2),M=c((o-i)/2);switch(a){case"XYX":t.set(h*f,u*m,u*p,h*d);break;case"YZY":t.set(u*p,h*f,u*m,h*d);break;case"ZXZ":t.set(u*m,u*p,h*f,h*d);break;case"XZX":t.set(h*f,u*M,u*_,h*d);break;case"YXY":t.set(u*_,h*f,u*M,h*d);break;case"ZYZ":t.set(u*M,u*_,h*f,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function pi(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function $t(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var fd={DEG2RAD:ao,RAD2DEG:mr,generateUUID:si,clamp:mn,euclideanModulo:bc,mapLinear:dp,inverseLerp:fp,lerp:lo,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:yp,randInt:_p,randFloat:xp,randFloatSpread:Mp,seededRandom:vp,degToRad:bp,radToDeg:Ep,isPowerOfTwo:Sp,ceilPowerOfTwo:wp,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:$t,denormalize:pi};class Ie{constructor(t=0,i=0){Ie.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(mn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lt{constructor(t,i,s,o,a,l,c,h,u){if(Lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u)}set(t,i,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=i,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],f=s[7],m=s[2],p=s[5],_=s[8],M=o[0],b=o[3],y=o[6],x=o[1],R=o[4],E=o[7],w=o[2],ee=o[5],A=o[8];return a[0]=l*M+c*x+h*w,a[3]=l*b+c*R+h*ee,a[6]=l*y+c*E+h*A,a[1]=u*M+d*x+f*w,a[4]=u*b+d*R+f*ee,a[7]=u*y+d*E+f*A,a[2]=m*M+p*x+_*w,a[5]=m*b+p*R+_*ee,a[8]=m*y+p*E+_*A,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return i*l*d-i*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=d*l-c*u,m=c*h-d*a,p=u*a-l*h,_=i*f+s*m+o*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(o*u-d*s)*M,t[2]=(c*s-o*l)*M,t[3]=m*M,t[4]=(d*i-o*h)*M,t[5]=(o*a-c*i)*M,t[6]=p*M,t[7]=(s*h-u*i)*M,t[8]=(l*i-s*a)*M,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+i,0,0,1),this}scale(t,i){return this.premultiply(Dl.makeScale(t,i)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,i){return this.premultiply(Dl.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Dl=new Lt;function pd(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function po(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Rp(){let t=po("canvas");return t.style.display="block",t}var Gh={};function ro(t){if(t in Gh)return;Gh[t]=!0,console.warn(t)}function Cp(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Pp(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function Ip(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var Ht={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Ni(t.r),t.g=Ni(t.g),t.b=Ni(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=pr(t.r),t.g=pr(t.g),t.b=pr(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ni(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function pr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Wh=[0.64,0.33,0.3,0.6,0.15,0.06],Vh=[0.2126,0.7152,0.0722],Xh=[0.3127,0.329],Yh=new Lt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qh=new Lt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Ht.define({["srgb-linear"]:{primaries:Wh,whitePoint:Xh,transfer:"linear",toXYZ:Yh,fromXYZ:qh,luminanceCoefficients:Vh,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Wh,whitePoint:Xh,transfer:"srgb",toXYZ:Yh,fromXYZ:qh,luminanceCoefficients:Vh,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Zs;class md{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(Zs===void 0)Zs=po("canvas");Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=Zs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=po("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Ni(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Ni(i[s]/255)*255);else i[s]=Ni(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Lp=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Nl(o[l].image));else a.push(Nl(o[l]))}else a=Nl(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function Nl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return md.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Fp=0;class hn extends Ps{constructor(t=hn.DEFAULT_IMAGE,i=hn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=hn.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=si(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=300;hn.DEFAULT_ANISOTROPY=1;class Wt{constructor(t=0,i=0,s=0,o=1){Wt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],f=h[8],m=h[1],p=h[5],_=h[9],M=h[2],b=h[6],y=h[10];if(Math.abs(d-m)<0.01&&Math.abs(f-M)<0.01&&Math.abs(_-b)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(f+M)<0.1&&Math.abs(_+b)<0.1&&Math.abs(u+p+y-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let R=(u+1)/2,E=(p+1)/2,w=(y+1)/2,ee=(d+m)/4,A=(f+M)/4,z=(_+b)/4;if(R>E&&R>w)if(R<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(R),o=ee/s,a=A/s;else if(E>w)if(E<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(E),s=ee/o,a=z/o;else if(w<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(w),s=A/a,o=z/a;return this.set(s,o,a,i),this}let x=Math.sqrt((b-_)*(b-_)+(f-M)*(f-M)+(m-d)*(m-d));if(Math.abs(x)<0.001)x=1;return this.x=(b-_)/x,this.y=(f-M)/x,this.z=(m-d)/x,this.w=Math.acos((u+p+y-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends Ps{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Wt(0,0,t,i),this.scissorTest=!1,this.viewport=new Wt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new hn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new Ec(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends gd{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class Sc extends hn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yd extends hn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],f=s[o+3],m=a[l+0],p=a[l+1],_=a[l+2],M=a[l+3];if(c===0){t[i+0]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f;return}if(c===1){t[i+0]=m,t[i+1]=p,t[i+2]=_,t[i+3]=M;return}if(f!==M||h!==m||u!==p||d!==_){let b=1-c,y=h*m+u*p+d*_+f*M,x=y>=0?1:-1,R=1-y*y;if(R>Number.EPSILON){let w=Math.sqrt(R),ee=Math.atan2(w,y*x);b=Math.sin(b*ee)/w,c=Math.sin(c*ee)/w}let E=c*x;if(h=h*b+m*E,u=u*b+p*E,d=d*b+_*E,f=f*b+M*E,b===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+f*f);h*=w,u*=w,d*=w,f*=w}}t[i]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f}static multiplyQuaternionsFlat(t,i,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],f=a[l],m=a[l+1],p=a[l+2],_=a[l+3];return t[i]=c*_+d*f+h*p-u*m,t[i+1]=h*_+d*m+u*f-c*p,t[i+2]=u*_+d*p+c*m-h*f,t[i+3]=d*_-c*f-h*m-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),f=c(a/2),m=h(s/2),p=h(o/2),_=h(a/2);switch(l){case"XYZ":this._x=m*d*f+u*p*_,this._y=u*p*f-m*d*_,this._z=u*d*_+m*p*f,this._w=u*d*f-m*p*_;break;case"YXZ":this._x=m*d*f+u*p*_,this._y=u*p*f-m*d*_,this._z=u*d*_-m*p*f,this._w=u*d*f+m*p*_;break;case"ZXY":this._x=m*d*f-u*p*_,this._y=u*p*f+m*d*_,this._z=u*d*_+m*p*f,this._w=u*d*f-m*p*_;break;case"ZYX":this._x=m*d*f-u*p*_,this._y=u*p*f+m*d*_,this._z=u*d*_-m*p*f,this._w=u*d*f+m*p*_;break;case"YZX":this._x=m*d*f+u*p*_,this._y=u*p*f+m*d*_,this._z=u*d*_-m*p*f,this._w=u*d*f-m*p*_;break;case"XZY":this._x=m*d*f-u*p*_,this._y=u*p*f-m*d*_,this._z=u*d*_+m*p*f,this._w=u*d*f+m*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10],m=s+c+f;if(m>0){let p=0.5/Math.sqrt(m+1);this._w=0.25/p,this._x=(d-h)*p,this._y=(a-u)*p,this._z=(l-o)*p}else if(s>c&&s>f){let p=2*Math.sqrt(1+s-c-f);this._w=(d-h)/p,this._x=0.25*p,this._y=(o+l)/p,this._z=(a+u)/p}else if(c>f){let p=2*Math.sqrt(1+c-s-f);this._w=(a-u)/p,this._x=(o+l)/p,this._y=0.25*p,this._z=(h+d)/p}else{let p=2*Math.sqrt(1+f-s-c);this._w=(l-o)/p,this._x=(a+u)/p,this._y=(h+d)/p,this._z=0.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=i;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-i;return this._w=p*l+i*this._w,this._x=p*s+i*this._x,this._y=p*o+i*this._y,this._z=p*a+i*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),f=Math.sin((1-i)*d)/u,m=Math.sin(i*d)/u;return this._w=l*f+this._w*m,this._x=s*f+this._x*m,this._y=o*f+this._y*m,this._z=a*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,i=0,s=0){H.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*i-a*o),f=2*(a*s-l*i);return this.x=i+h*u+l*f-c*d,this.y=s+h*d+c*u-a*f,this.z=o+h*f+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=i;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(mn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ol=new H,Zh=new kn;class Gn{constructor(t=new H(1/0,1/0,1/0),i=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ui.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ui.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=ui.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,ui);else ui.fromBufferAttribute(a,l);ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ta.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();ta.copy(s.boundingBox)}ta.applyMatrix4(t.matrixWorld),this.union(ta)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),na.subVectors(this.max,Zr),Ks.subVectors(t.a,Zr),$s.subVectors(t.b,Zr),Js.subVectors(t.c,Zr),$i.subVectors($s,Ks),Ji.subVectors(Js,$s),xs.subVectors(Ks,Js);let i=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-xs.z,xs.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,xs.z,0,-xs.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-xs.y,xs.x,0];if(!Ul(i,Ks,$s,Js,na))return!1;if(i=[1,0,0,0,1,0,0,0,1],!Ul(i,Ks,$s,Js,na))return!1;return ia.crossVectors($i,Ji),i=[ia.x,ia.y,ia.z],Ul(i,Ks,$s,Js,na)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ui).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Ci=[new H,new H,new H,new H,new H,new H,new H,new H],ui=new H,ta=new Gn,Ks=new H,$s=new H,Js=new H,$i=new H,Ji=new H,xs=new H,Zr=new H,na=new H,ia=new H,Ms=new H;function Ul(t,i,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){Ms.fromArray(t,l);let h=a.x*Math.abs(Ms.x)+a.y*Math.abs(Ms.y)+a.z*Math.abs(Ms.z),u=i.dot(Ms),d=s.dot(Ms),f=o.dot(Ms);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>h)return!1}return!0}var Dp=new Gn,Kr=new H,Hl=new H;class oi{constructor(t=new H,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else Dp.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let i=Kr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(Kr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Hl)),this.expandByPoint(Kr.copy(t.center).sub(Hl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Pi=new H,Bl=new H,sa=new H,ji=new H,kl=new H,ra=new H,zl=new H;class Mo{constructor(t=new H,i=new H(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Pi.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return Pi.copy(this.origin).addScaledVector(this.direction,i),Pi.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){Bl.copy(t).add(i).multiplyScalar(0.5),sa.copy(i).sub(t).normalize(),ji.copy(this.origin).sub(Bl);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(sa),c=ji.dot(this.direction),h=-ji.dot(sa),u=ji.lengthSq(),d=Math.abs(1-l*l),f,m,p,_;if(d>0)if(f=l*h-c,m=l*c-h,_=a*d,f>=0)if(m>=-_)if(m<=_){let M=1/d;f*=M,m*=M,p=f*(f+l*m+2*c)+m*(l*f+m+2*h)+u}else m=a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else m=-a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else if(m<=-_)f=Math.max(0,-(-l*a+c)),m=f>0?-a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else if(m<=_)f=0,m=Math.min(Math.max(-a,-h),a),p=m*(m+2*h)+u;else f=Math.max(0,-(l*a+c)),m=f>0?a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else m=l>0?-a:a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,f);if(o)o.copy(Bl).addScaledVector(sa,m);return p}intersectSphere(t,i){Pi.subVectors(t.center,this.origin);let s=Pi.dot(this.direction),o=Pi.dot(Pi)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,i);return this.at(c,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(f>=0)c=(t.min.z-m.z)*f,h=(t.max.z-m.z)*f;else c=(t.max.z-m.z)*f,h=(t.min.z-m.z)*f;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,i,s,o,a){kl.subVectors(i,t),ra.subVectors(s,t),zl.crossVectors(kl,ra);let l=this.direction.dot(zl),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;ji.subVectors(this.origin,t);let h=c*this.direction.dot(ra.crossVectors(ji,ra));if(h<0)return null;let u=c*this.direction.dot(kl.cross(ji));if(u<0)return null;if(h+u>l)return null;let d=-c*ji.dot(zl);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(t,i,s,o,a,l,c,h,u,d,f,m,p,_,M,b){if(At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u,d,f,m,p,_,M,b)}set(t,i,s,o,a,l,c,h,u,d,f,m,p,_,M,b){let y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=o,y[1]=a,y[5]=l,y[9]=c,y[13]=h,y[2]=u,y[6]=d,y[10]=f,y[14]=m,y[3]=p,y[7]=_,y[11]=M,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/js.setFromMatrixColumn(t,0).length(),a=1/js.setFromMatrixColumn(t,1).length(),l=1/js.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let m=l*d,p=l*f,_=c*d,M=c*f;i[0]=h*d,i[4]=-h*f,i[8]=u,i[1]=p+_*u,i[5]=m-M*u,i[9]=-c*h,i[2]=M-m*u,i[6]=_+p*u,i[10]=l*h}else if(t.order==="YXZ"){let m=h*d,p=h*f,_=u*d,M=u*f;i[0]=m+M*c,i[4]=_*c-p,i[8]=l*u,i[1]=l*f,i[5]=l*d,i[9]=-c,i[2]=p*c-_,i[6]=M+m*c,i[10]=l*h}else if(t.order==="ZXY"){let m=h*d,p=h*f,_=u*d,M=u*f;i[0]=m-M*c,i[4]=-l*f,i[8]=_+p*c,i[1]=p+_*c,i[5]=l*d,i[9]=M-m*c,i[2]=-l*u,i[6]=c,i[10]=l*h}else if(t.order==="ZYX"){let m=l*d,p=l*f,_=c*d,M=c*f;i[0]=h*d,i[4]=_*u-p,i[8]=m*u+M,i[1]=h*f,i[5]=M*u+m,i[9]=p*u-_,i[2]=-u,i[6]=c*h,i[10]=l*h}else if(t.order==="YZX"){let m=l*h,p=l*u,_=c*h,M=c*u;i[0]=h*d,i[4]=M-m*f,i[8]=_*f+p,i[1]=f,i[5]=l*d,i[9]=-c*d,i[2]=-u*d,i[6]=p*f+_,i[10]=m-M*f}else if(t.order==="XZY"){let m=l*h,p=l*u,_=c*h,M=c*u;i[0]=h*d,i[4]=-f,i[8]=u*d,i[1]=m*f+M,i[5]=l*d,i[9]=p*f-_,i[2]=_*f-p,i[6]=c*d,i[10]=M*f+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Op)}lookAt(t,i,s){let o=this.elements;if($n.subVectors(t,i),$n.lengthSq()===0)$n.z=1;if($n.normalize(),Qi.crossVectors(s,$n),Qi.lengthSq()===0){if(Math.abs(s.z)===1)$n.x+=0.0001;else $n.z+=0.0001;$n.normalize(),Qi.crossVectors(s,$n)}return Qi.normalize(),oa.crossVectors($n,Qi),o[0]=Qi.x,o[4]=oa.x,o[8]=$n.x,o[1]=Qi.y,o[5]=oa.y,o[9]=$n.y,o[2]=Qi.z,o[6]=oa.z,o[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],f=s[5],m=s[9],p=s[13],_=s[2],M=s[6],b=s[10],y=s[14],x=s[3],R=s[7],E=s[11],w=s[15],ee=o[0],A=o[4],z=o[8],te=o[12],I=o[1],F=o[5],Z=o[9],B=o[13],de=o[2],D=o[6],ue=o[10],K=o[14],ye=o[3],le=o[7],Ye=o[11],We=o[15];return a[0]=l*ee+c*I+h*de+u*ye,a[4]=l*A+c*F+h*D+u*le,a[8]=l*z+c*Z+h*ue+u*Ye,a[12]=l*te+c*B+h*K+u*We,a[1]=d*ee+f*I+m*de+p*ye,a[5]=d*A+f*F+m*D+p*le,a[9]=d*z+f*Z+m*ue+p*Ye,a[13]=d*te+f*B+m*K+p*We,a[2]=_*ee+M*I+b*de+y*ye,a[6]=_*A+M*F+b*D+y*le,a[10]=_*z+M*Z+b*ue+y*Ye,a[14]=_*te+M*B+b*K+y*We,a[3]=x*ee+R*I+E*de+w*ye,a[7]=x*A+R*F+E*D+w*le,a[11]=x*z+R*Z+E*ue+w*Ye,a[15]=x*te+R*B+E*K+w*We,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],f=t[6],m=t[10],p=t[14],_=t[3],M=t[7],b=t[11],y=t[15];return _*(+a*h*f-o*u*f-a*c*m+s*u*m+o*c*p-s*h*p)+M*(+i*h*p-i*u*m+a*l*m-o*l*p+o*u*d-a*h*d)+b*(+i*u*f-i*c*p-a*l*f+s*l*p+a*c*d-s*u*d)+y*(-o*c*d-i*h*f+i*c*m+o*l*f-s*l*m+s*h*d)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=t[9],m=t[10],p=t[11],_=t[12],M=t[13],b=t[14],y=t[15],x=f*b*u-M*m*u+M*h*p-c*b*p-f*h*y+c*m*y,R=_*m*u-d*b*u-_*h*p+l*b*p+d*h*y-l*m*y,E=d*M*u-_*f*u+_*c*p-l*M*p-d*c*y+l*f*y,w=_*f*h-d*M*h-_*c*m+l*M*m+d*c*b-l*f*b,ee=i*x+s*R+o*E+a*w;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/ee;return t[0]=x*A,t[1]=(M*m*a-f*b*a-M*o*p+s*b*p+f*o*y-s*m*y)*A,t[2]=(c*b*a-M*h*a+M*o*u-s*b*u-c*o*y+s*h*y)*A,t[3]=(f*h*a-c*m*a-f*o*u+s*m*u+c*o*p-s*h*p)*A,t[4]=R*A,t[5]=(d*b*a-_*m*a+_*o*p-i*b*p-d*o*y+i*m*y)*A,t[6]=(_*h*a-l*b*a-_*o*u+i*b*u+l*o*y-i*h*y)*A,t[7]=(l*m*a-d*h*a+d*o*u-i*m*u-l*o*p+i*h*p)*A,t[8]=E*A,t[9]=(_*f*a-d*M*a-_*s*p+i*M*p+d*s*y-i*f*y)*A,t[10]=(l*M*a-_*c*a+_*s*u-i*M*u-l*s*y+i*c*y)*A,t[11]=(d*c*a-l*f*a-d*s*u+i*f*u+l*s*p-i*c*p)*A,t[12]=w*A,t[13]=(d*M*o-_*f*o+_*s*m-i*M*m-d*s*b+i*f*b)*A,t[14]=(_*c*o-l*M*o-_*s*h+i*M*h+l*s*b-i*c*b)*A,t[15]=(l*f*o-d*c*o+d*s*h-i*f*h-l*s*m+i*c*m)*A,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=i,u=a+a,d=l+l,f=c+c,m=a*u,p=a*d,_=a*f,M=l*d,b=l*f,y=c*f,x=h*u,R=h*d,E=h*f,{x:w,y:ee,z:A}=s;return o[0]=(1-(M+y))*w,o[1]=(p+E)*w,o[2]=(_-R)*w,o[3]=0,o[4]=(p-E)*ee,o[5]=(1-(m+y))*ee,o[6]=(b+x)*ee,o[7]=0,o[8]=(_+R)*A,o[9]=(b-x)*A,o[10]=(1-(m+M))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=js.set(o[0],o[1],o[2]).length(),l=js.set(o[4],o[5],o[6]).length(),c=js.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],di.copy(this);let u=1/a,d=1/l,f=1/c;return di.elements[0]*=u,di.elements[1]*=u,di.elements[2]*=u,di.elements[4]*=d,di.elements[5]*=d,di.elements[6]*=d,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,i.setFromRotationMatrix(di),s.x=a,s.y=l,s.z=c,this}makePerspective(t,i,s,o,a,l,c=2000){let h=this.elements,u=2*a/(i-t),d=2*a/(s-o),f=(i+t)/(i-t),m=(s+o)/(s-o),p,_;if(c===2000)p=-(l+a)/(l-a),_=-2*l*a/(l-a);else if(c===2001)p=-l/(l-a),_=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,s,o,a,l,c=2000){let h=this.elements,u=1/(i-t),d=1/(s-o),f=1/(l-a),m=(i+t)*u,p=(s+o)*d,_,M;if(c===2000)_=(l+a)*f,M=-2*f;else if(c===2001)_=a*f,M=-1*f;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=M,h[14]=-_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var js=new H,di=new At,Np=new H(0,0,0),Op=new H(1,1,1),Qi=new H,oa=new H,$n=new H,Kh=new At,$h=new kn;class ri{constructor(t=0,i=0,s=0,o=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],m=o[6],p=o[10];switch(i){case"XYZ":if(this._y=Math.asin(mn(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,p),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-mn(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,p),this._z=Math.atan2(h,u);else this._y=Math.atan2(-f,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(mn(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-f,p),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-mn(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(m,p),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(mn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a);else this._x=0,this._y=Math.atan2(c,p);break;case"XZY":if(this._z=Math.asin(-mn(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,p),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class wc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Up=0,Jh=new H,Qs=new kn,Ii=new At,aa=new H,$r=new H,Hp=new H,Bp=new kn,jh=new H(1,0,0),Qh=new H(0,1,0),eu=new H(0,0,1),tu={type:"added"},kp={type:"removed"},er={type:"childadded",child:null},Gl={type:"childremoved",child:null};class Gt extends Ps{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();let t=new H,i=new ri,s=new kn,o=new H(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new At},normalMatrix:{value:new Lt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qs.setFromAxisAngle(t,i),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,i){return Qs.setFromAxisAngle(t,i),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,i){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)aa.copy(t);else aa.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ii.lookAt($r,aa,this.up);else Ii.lookAt(aa,$r,this.up);if(this.quaternion.setFromRotationMatrix(Ii),o)Ii.extractRotation(o.matrixWorld),Qs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Qs.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),er.child=t,this.dispatchEvent(er),er.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(kp),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let f=h[u];a(t.shapes,f)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(i){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),f=l(t.shapes),m=l(t.skeletons),p=l(t.animations),_=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(f.length>0)s.shapes=f;if(m.length>0)s.skeletons=m;if(p.length>0)s.animations=p;if(_.length>0)s.nodes=_}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Gt.DEFAULT_UP=new H(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new H,Li=new H,Wl=new H,Fi=new H,tr=new H,nr=new H,nu=new H,Vl=new H,Xl=new H,Yl=new H,ql=new Wt,Zl=new Wt,Kl=new Wt;class ii{constructor(t=new H,i=new H,s=new H){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),fi.subVectors(t,i),o.cross(fi);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){fi.subVectors(o,i),Li.subVectors(s,i),Wl.subVectors(t,i);let l=fi.dot(fi),c=fi.dot(Li),h=fi.dot(Wl),u=Li.dot(Li),d=Li.dot(Wl),f=l*u-c*c;if(f===0)return a.set(0,0,0),null;let m=1/f,p=(u*h-c*d)*m,_=(l*d-c*h)*m;return a.set(1-p-_,_,p)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,Fi)===null)return!1;return Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,i,s,o,a,l,c,h){if(this.getBarycoord(t,i,s,o,Fi)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Fi.x),h.addScaledVector(l,Fi.y),h.addScaledVector(c,Fi.z),h}static getInterpolatedAttribute(t,i,s,o,a,l){return ql.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),ql.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,s),Kl.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(ql,a.x),l.addScaledVector(Zl,a.y),l.addScaledVector(Kl,a.z),l}static isFrontFacing(t,i,s,o){return fi.subVectors(s,i),Li.subVectors(t,i),fi.cross(Li).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),fi.cross(Li).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ii.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return ii.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,c;tr.subVectors(o,s),nr.subVectors(a,s),Vl.subVectors(t,s);let h=tr.dot(Vl),u=nr.dot(Vl);if(h<=0&&u<=0)return i.copy(s);Xl.subVectors(t,o);let d=tr.dot(Xl),f=nr.dot(Xl);if(d>=0&&f<=d)return i.copy(o);let m=h*f-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),i.copy(s).addScaledVector(tr,l);Yl.subVectors(t,a);let p=tr.dot(Yl),_=nr.dot(Yl);if(_>=0&&p<=_)return i.copy(a);let M=p*u-h*_;if(M<=0&&u>=0&&_<=0)return c=u/(u-_),i.copy(s).addScaledVector(nr,c);let b=d*_-p*f;if(b<=0&&f-d>=0&&p-_>=0)return nu.subVectors(a,o),c=(f-d)/(f-d+(p-_)),i.copy(o).addScaledVector(nu,c);let y=1/(b+M+m);return l=M*y,c=m*y,i.copy(s).addScaledVector(tr,l).addScaledVector(nr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},la={h:0,s:0,l:0};function $l(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class Le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=Ht.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ht.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=Ht.workingColorSpace){if(t=bc(t,1),i=mn(i,0,1),s=mn(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=$l(l,a,t+0.3333333333333333),this.g=$l(l,a,t),this.b=$l(l,a,t-0.3333333333333333)}return Ht.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=_d[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ht.fromWorkingColorSpace(Ln.copy(this),t),Math.round(mn(Ln.r*255,0,255))*65536+Math.round(mn(Ln.g*255,0,255))*256+Math.round(mn(Ln.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Ln.copy(this),i);let{r:s,g:o,b:a}=Ln,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let f=l-c;switch(u=d<=0.5?f/(l+c):f/(2-l-c),l){case s:h=(o-a)/f+(o<a?6:0);break;case o:h=(a-s)/f+2;break;case a:h=(s-o)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,i=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Ln.copy(this),i),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t="srgb"){Ht.fromWorkingColorSpace(Ln.copy(this),t);let{r:i,g:s,b:o}=Ln;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(es),this.setHSL(es.h+t,es.s+i,es.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(es),t.getHSL(la);let s=lo(es.h,la.h,i),o=lo(es.s,la.s,i),a=lo(es.l,la.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ln=new Le;Le.NAMES=_d;var zp=0;class jn extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=si(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xn extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var cn=new H,ca=new Ie;class Yt{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ca.fromBufferAttribute(this,i),ca.applyMatrix3(t),this.setXY(i,ca.x,ca.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix3(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix4(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyNormalMatrix(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.transformDirection(t),this.setXYZ(i,cn.x,cn.y,cn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=pi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=$t(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=pi(i,this.array);return i}setX(t,i){if(this.normalized)i=$t(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=pi(i,this.array);return i}setY(t,i){if(this.normalized)i=$t(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=pi(i,this.array);return i}setZ(t,i){if(this.normalized)i=$t(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=pi(i,this.array);return i}setW(t,i){if(this.normalized)i=$t(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=$t(i,this.array),s=$t(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array),a=$t(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Tc extends Yt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Ac extends Yt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Bt extends Yt{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Gp=0,ni=new At,Jl=new Gt,ir=new H,Jn=new Gn,Jr=new Gn,Sn=new H;class qt extends Ps{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((pd(t))?Ac:Tc)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new Lt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,i,s){return ni.makeTranslation(t,i,s),this.applyMatrix4(ni),this}scale(t,i,s){return ni.makeScale(t,i,s),this.applyMatrix4(ni),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Bt(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if(Jn.setFromBufferAttribute(a),this.morphTargetsRelative)Sn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Sn);else this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new oi;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let s=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let c=i[a];if(Jr.setFromBufferAttribute(c),this.morphTargetsRelative)Sn.addVectors(Jn.min,Jr.min),Jn.expandByPoint(Sn),Sn.addVectors(Jn.max,Jr.max),Jn.expandByPoint(Sn);else Jn.expandByPoint(Jr.min),Jn.expandByPoint(Jr.max)}Jn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)Sn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(Sn));if(i)for(let a=0,l=i.length;a<l;a++){let c=i[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(Sn.fromBufferAttribute(c,u),h)ir.fromBufferAttribute(t,u),Sn.add(ir);o=Math.max(o,s.distanceToSquared(Sn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Yt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let z=0;z<s.count;z++)c[z]=new H,h[z]=new H;let u=new H,d=new H,f=new H,m=new Ie,p=new Ie,_=new Ie,M=new H,b=new H;function y(z,te,I){u.fromBufferAttribute(s,z),d.fromBufferAttribute(s,te),f.fromBufferAttribute(s,I),m.fromBufferAttribute(a,z),p.fromBufferAttribute(a,te),_.fromBufferAttribute(a,I),d.sub(u),f.sub(u),p.sub(m),_.sub(m);let F=1/(p.x*_.y-_.x*p.y);if(!isFinite(F))return;M.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),b.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),c[z].add(M),c[te].add(M),c[I].add(M),h[z].add(b),h[te].add(b),h[I].add(b)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let z=0,te=x.length;z<te;++z){let I=x[z],{start:F,count:Z}=I;for(let B=F,de=F+Z;B<de;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let R=new H,E=new H,w=new H,ee=new H;function A(z){w.fromBufferAttribute(o,z),ee.copy(w);let te=c[z];R.copy(te),R.sub(w.multiplyScalar(w.dot(te))).normalize(),E.crossVectors(ee,te);let F=E.dot(h[z])<0?-1:1;l.setXYZW(z,R.x,R.y,R.z,F)}for(let z=0,te=x.length;z<te;++z){let I=x[z],{start:F,count:Z}=I;for(let B=F,de=F+Z;B<de;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let m=0,p=s.count;m<p;m++)s.setXYZ(m,0,0,0);let o=new H,a=new H,l=new H,c=new H,h=new H,u=new H,d=new H,f=new H;if(t)for(let m=0,p=t.count;m<p;m+=3){let _=t.getX(m+0),M=t.getX(m+1),b=t.getX(m+2);o.fromBufferAttribute(i,_),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,b),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),c.fromBufferAttribute(s,_),h.fromBufferAttribute(s,M),u.fromBufferAttribute(s,b),c.add(d),h.add(d),u.add(d),s.setXYZ(_,c.x,c.y,c.z),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(b,u.x,u.y,u.z)}else for(let m=0,p=i.count;m<p;m+=3)o.fromBufferAttribute(i,m+0),a.fromBufferAttribute(i,m+1),l.fromBufferAttribute(i,m+2),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Sn.fromBufferAttribute(t,i),Sn.normalize(),t.setXYZ(i,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:f}=c,m=new u.constructor(h.length*d),p=0,_=0;for(let M=0,b=h.length;M<b;M++){if(c.isInterleavedBufferAttribute)p=h[M]*c.data.stride+c.offset;else p=h[M]*d;for(let y=0;y<d;y++)m[_++]=u[p++]}return new Yt(m,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new qt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);i.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++){let m=u[d],p=t(m,s);h.push(p)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let f=0,m=u.length;f<m;f++){let p=u[f];d.push(p.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(i))}let a=t.morphAttributes;for(let u in a){let d=[],f=a[u];for(let m=0,p=f.length;m<p;m++)d.push(f[m].clone(i));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let f=l[u];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var iu=new At,vs=new Mo,ha=new oi,su=new H,ua=new H,da=new H,fa=new H,jl=new H,pa=new H,ru=new H,ma=new H;class re extends Gt{constructor(t=new qt,i=new xn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){pa.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],f=a[h];if(d===0)continue;if(jl.fromBufferAttribute(f,t),l)pa.addScaledVector(jl,d);else pa.addScaledVector(jl.sub(i),d)}i.add(pa)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(ha.copy(s.boundingSphere),ha.applyMatrix4(a),vs.copy(t.ray).recast(t.near),ha.containsPoint(vs.origin)===!1){if(vs.intersectSphere(ha,su)===null)return;if(vs.origin.distanceToSquared(su)>(t.far-t.near)**2)return}if(iu.copy(a).invert(),vs.copy(t.ray).applyMatrix4(iu),s.boundingBox!==null){if(vs.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,vs)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,{groups:m,drawRange:p}=a;if(c!==null)if(Array.isArray(l))for(let _=0,M=m.length;_<M;_++){let b=m[_],y=l[b.materialIndex],x=Math.max(b.start,p.start),R=Math.min(c.count,Math.min(b.start+b.count,p.start+p.count));for(let E=x,w=R;E<w;E+=3){let ee=c.getX(E),A=c.getX(E+1),z=c.getX(E+2);if(o=ga(this,y,t,s,u,d,f,ee,A,z),o)o.faceIndex=Math.floor(E/3),o.face.materialIndex=b.materialIndex,i.push(o)}}else{let _=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let b=_,y=M;b<y;b+=3){let x=c.getX(b),R=c.getX(b+1),E=c.getX(b+2);if(o=ga(this,l,t,s,u,d,f,x,R,E),o)o.faceIndex=Math.floor(b/3),i.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let _=0,M=m.length;_<M;_++){let b=m[_],y=l[b.materialIndex],x=Math.max(b.start,p.start),R=Math.min(h.count,Math.min(b.start+b.count,p.start+p.count));for(let E=x,w=R;E<w;E+=3){let ee=E,A=E+1,z=E+2;if(o=ga(this,y,t,s,u,d,f,ee,A,z),o)o.faceIndex=Math.floor(E/3),o.face.materialIndex=b.materialIndex,i.push(o)}}else{let _=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let b=_,y=M;b<y;b+=3){let x=b,R=b+1,E=b+2;if(o=ga(this,l,t,s,u,d,f,x,R,E),o)o.faceIndex=Math.floor(b/3),i.push(o)}}}}function Wp(t,i,s,o,a,l,c,h){let u;if(i.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,i.side===0,h);if(u===null)return null;ma.copy(h),ma.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(ma);if(d<s.near||d>s.far)return null;return{distance:d,point:ma.clone(),object:t}}function ga(t,i,s,o,a,l,c,h,u,d){t.getVertexPosition(h,ua),t.getVertexPosition(u,da),t.getVertexPosition(d,fa);let f=Wp(t,i,s,o,ua,da,fa,ru);if(f){let m=new H;if(ii.getBarycoord(ru,ua,da,fa,m),a)f.uv=ii.getInterpolatedAttribute(a,h,u,d,m,new Ie);if(l)f.uv1=ii.getInterpolatedAttribute(l,h,u,d,m,new Ie);if(c){if(f.normal=ii.getInterpolatedAttribute(c,h,u,d,m,new H),f.normal.dot(o.direction)>0)f.normal.multiplyScalar(-1)}let p={a:h,b:u,c:d,normal:new H,materialIndex:0};ii.getNormal(ua,da,fa,p.normal),f.face=p,f.barycoord=m}return f}class He extends qt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],f=[],m=0,p=0;_("z","y","x",-1,-1,s,i,t,l,a,0),_("z","y","x",1,-1,s,i,-t,l,a,1),_("x","z","y",1,1,t,s,i,o,l,2),_("x","z","y",1,-1,t,s,-i,o,l,3),_("x","y","z",1,-1,t,i,s,o,a,4),_("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function _(M,b,y,x,R,E,w,ee,A,z,te){let I=E/A,F=w/z,Z=E/2,B=w/2,de=ee/2,D=A+1,ue=z+1,K=0,ye=0,le=new H;for(let Ye=0;Ye<ue;Ye++){let We=Ye*F-B;for(let nt=0;nt<D;nt++){let _t=nt*I-Z;le[M]=_t*x,le[b]=We*R,le[y]=de,u.push(le.x,le.y,le.z),le[M]=0,le[b]=0,le[y]=ee>0?1:-1,d.push(le.x,le.y,le.z),f.push(nt/A),f.push(1-Ye/z),K+=1}}for(let Ye=0;Ye<z;Ye++)for(let We=0;We<A;We++){let nt=m+We+D*Ye,_t=m+We+D*(Ye+1),Me=m+(We+1)+D*(Ye+1),Ae=m+(We+1)+D*Ye;h.push(nt,_t,Ae),h.push(_t,Me,Ae),ye+=6}c.addGroup(p,ye,te),p+=ye,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function Un(t){let i={};for(let s=0;s<t.length;s++){let o=gr(t[s]);for(let a in o)i[a]=o[a]}return i}function Vp(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function xd(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return Ht.workingColorSpace}var Xp={clone:gr,merge:Un},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends jn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Rc extends Gt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ts=new H,ou=new Ie,au=new Ie;class gn extends Rc{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ao*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ao*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ts.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,i){return this.getViewBounds(t,ou,au),i.subVectors(au,ou)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(ao*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,i-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var sr=-90,rr=1;class Md extends Gt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new gn(sr,rr,t,i);o.layers=this.layers,this.add(o);let a=new gn(sr,rr,t,i);a.layers=this.layers,this.add(a);let l=new gn(sr,rr,t,i);l.layers=this.layers,this.add(l);let c=new gn(sr,rr,t,i);c.layers=this.layers,this.add(c);let h=new gn(sr,rr,t,i);h.layers=this.layers,this.add(h);let u=new gn(sr,rr,t,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,c,h]=i;for(let u of i)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of i)this.add(u),u.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,c),t.setRenderTarget(s,3,o),t.render(i,h),t.setRenderTarget(s,4,o),t.render(i,u),s.texture.generateMipmaps=M,t.setRenderTarget(s,5,o),t.render(i,d),t.setRenderTarget(f,m,p),t.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Cc extends hn{constructor(t,i,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends ss{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Cc(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new He(5,5,5),a=new mi({name:"CubemapFromEquirect",uniforms:gr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new re(o,a),c=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new Md(1,10,this).update(t,l),i.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var Ql=new H,Zp=new H,Kp=new Lt;class ns{constructor(t=new H(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=Ql.subVectors(s,i).cross(Zp.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(Ql),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||Kp.getNormalMatrix(t),o=this.coplanarPoint(Ql).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var bs=new oi,ya=new H;class Wa{constructor(t=new ns,i=new ns,s=new ns,o=new ns,a=new ns,l=new ns){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(i),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],m=o[7],p=o[8],_=o[9],M=o[10],b=o[11],y=o[12],x=o[13],R=o[14],E=o[15];if(s[0].setComponents(h-a,m-u,b-p,E-y).normalize(),s[1].setComponents(h+a,m+u,b+p,E+y).normalize(),s[2].setComponents(h+l,m+d,b+_,E+x).normalize(),s[3].setComponents(h-l,m-d,b-_,E-x).normalize(),s[4].setComponents(h-c,m-f,b-M,E-R).normalize(),i===2000)s[5].setComponents(h+c,m+f,b+M,E+R).normalize();else if(i===2001)s[5].setComponents(c,f,M,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();bs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){return bs.center.set(0,0,0),bs.radius=0.7071067811865476,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(ya.x=o.normal.x>0?t.max.x:t.min.x,ya.y=o.normal.y>0?t.max.y:t.min.y,ya.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bd(){let t=null,i=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function $p(t){let i=new WeakMap;function s(h,u){let{array:d,usage:f}=h,m=d.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,d,f),h.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)_=t.HALF_FLOAT;else _=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:f,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,f);else{m.sort((_,M)=>_.start-M.start);let p=0;for(let _=1;_<m.length;_++){let M=m[p],b=m[_];if(b.start<=M.start+M.count+1)M.count=Math.max(M.count,b.start+b.count-M.start);else++p,m[p]=b}m.length=p+1;for(let _=0,M=m.length;_<M;_++){let b=m[_];t.bufferSubData(d,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return i.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=i.get(h);if(u)t.deleteBuffer(u.buffer),i.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let f=i.get(h);if(!f||f.version<h.version)i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class un extends qt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,f=t/c,m=i/h,p=[],_=[],M=[],b=[];for(let y=0;y<d;y++){let x=y*m-l;for(let R=0;R<u;R++){let E=R*f-a;_.push(E,-x,0),M.push(0,0,1),b.push(R/c),b.push(1-y/h)}}for(let y=0;y<h;y++)for(let x=0;x<c;x++){let R=x+u*y,E=x+u*(y+1),w=x+1+u*(y+1),ee=x+1+u*y;p.push(R,E,ee),p.push(E,w,ee)}this.setIndex(p),this.setAttribute("position",new Bt(_,3)),this.setAttribute("normal",new Bt(M,3)),this.setAttribute("uv",new Bt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`;var Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Jp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:om,begin_vertex:am,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:ym,color_pars_vertex:_m,color_vertex:xm,common:Mm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Em,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Tm,colorspace_fragment:Am,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Im,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Wm,envmap_vertex:Fm,fog_vertex:Dm,fog_pars_vertex:Nm,fog_fragment:Om,fog_pars_fragment:Um,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Bm,lights_lambert_fragment:km,lights_lambert_pars_fragment:zm,lights_pars_begin:Gm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Xm,lights_phong_fragment:Ym,lights_phong_pars_fragment:qm,lights_physical_fragment:Zm,lights_physical_pars_fragment:Km,lights_fragment_begin:$m,lights_fragment_maps:Jm,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:o0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:y0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:F0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:O0,skinning_pars_vertex:U0,skinning_vertex:H0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:z0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:V0,transmission_pars_fragment:X0,uv_pars_fragment:Y0,uv_pars_vertex:q0,uv_vertex:Z0,worldpos_vertex:K0,background_vert:$0,background_frag:J0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:og,equirect_frag:ag,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:yg,meshphong_vert:_g,meshphong_frag:xg,meshphysical_vert:Mg,meshphysical_frag:vg,meshtoon_vert:bg,meshtoon_frag:Eg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},qe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ie(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},bi={basic:{uniforms:Un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Un([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Un([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Un([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Un([qe.points,qe.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Un([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Un([qe.common,qe.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Un([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Un([qe.sprite,qe.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Un([qe.common,qe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Un([qe.lights,qe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};bi.physical={uniforms:Un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var _a={r:0,b:0,g:0},Es=new ri,Pg=new At;function Ig(t,i,s,o,a,l,c){let h=new Le(0),u=l===!0?0:1,d,f,m=null,p=0,_=null;function M(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture)E=(R.backgroundBlurriness>0?s:i).get(E);return E}function b(R){let E=!1,w=M(R);if(w===null)x(h,u);else if(w&&w.isColor)x(w,1),E=!0;let ee=t.xr.getEnvironmentBlendMode();if(ee==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(ee==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||E)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function y(R,E){let w=M(E);if(w&&(w.isCubeTexture||w.mapping===306)){if(f===void 0)f=new re(new He(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:gr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(ee,A,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f);if(Es.copy(E.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)Es.y*=-1,Es.z*=-1;if(f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(Es)),f.material.toneMapped=Ht.getTransfer(w.colorSpace)!=="srgb",m!==w||p!==w.version||_!==t.toneMapping)f.material.needsUpdate=!0,m=w,p=w.version,_=t.toneMapping;f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new re(new un(2,2),new mi({name:"BackgroundMaterial",uniforms:gr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=Ht.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||p!==w.version||_!==t.toneMapping)d.material.needsUpdate=!0,m=w,p=w.version,_=t.toneMapping;d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null)}}function x(R,E){R.getRGB(_a,xd(t)),o.buffers.color.setClear(_a.r,_a.g,_a.b,E,c)}return{getClearColor:function(){return h},setClearColor:function(R,E=1){h.set(R),u=E,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(R){u=R,x(h,u)},render:b,addToRenderList:y}}function Lg(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=p(null),l=a,c=!1;function h(F,Z,B,de,D){let ue=!1,K=m(de,B,Z);if(l!==K)l=K,d(l.object);if(ue=_(F,de,B,D),ue)M(F,de,B,D);if(D!==null)i.update(D,t.ELEMENT_ARRAY_BUFFER);if(ue||c){if(c=!1,w(F,Z,B,de),D!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(D).buffer)}}function u(){return t.createVertexArray()}function d(F){return t.bindVertexArray(F)}function f(F){return t.deleteVertexArray(F)}function m(F,Z,B){let de=B.wireframe===!0,D=o[F.id];if(D===void 0)D={},o[F.id]=D;let ue=D[Z.id];if(ue===void 0)ue={},D[Z.id]=ue;let K=ue[de];if(K===void 0)K=p(u()),ue[de]=K;return K}function p(F){let Z=[],B=[],de=[];for(let D=0;D<s;D++)Z[D]=0,B[D]=0,de[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:B,attributeDivisors:de,object:F,attributes:{},index:null}}function _(F,Z,B,de){let D=l.attributes,ue=Z.attributes,K=0,ye=B.getAttributes();for(let le in ye)if(ye[le].location>=0){let We=D[le],nt=ue[le];if(nt===void 0){if(le==="instanceMatrix"&&F.instanceMatrix)nt=F.instanceMatrix;if(le==="instanceColor"&&F.instanceColor)nt=F.instanceColor}if(We===void 0)return!0;if(We.attribute!==nt)return!0;if(nt&&We.data!==nt.data)return!0;K++}if(l.attributesNum!==K)return!0;if(l.index!==de)return!0;return!1}function M(F,Z,B,de){let D={},ue=Z.attributes,K=0,ye=B.getAttributes();for(let le in ye)if(ye[le].location>=0){let We=ue[le];if(We===void 0){if(le==="instanceMatrix"&&F.instanceMatrix)We=F.instanceMatrix;if(le==="instanceColor"&&F.instanceColor)We=F.instanceColor}let nt={};if(nt.attribute=We,We&&We.data)nt.data=We.data;D[le]=nt,K++}l.attributes=D,l.attributesNum=K,l.index=de}function b(){let F=l.newAttributes;for(let Z=0,B=F.length;Z<B;Z++)F[Z]=0}function y(F){x(F,0)}function x(F,Z){let B=l.newAttributes,de=l.enabledAttributes,D=l.attributeDivisors;if(B[F]=1,de[F]===0)t.enableVertexAttribArray(F),de[F]=1;if(D[F]!==Z)t.vertexAttribDivisor(F,Z),D[F]=Z}function R(){let F=l.newAttributes,Z=l.enabledAttributes;for(let B=0,de=Z.length;B<de;B++)if(Z[B]!==F[B])t.disableVertexAttribArray(B),Z[B]=0}function E(F,Z,B,de,D,ue,K){if(K===!0)t.vertexAttribIPointer(F,Z,B,D,ue);else t.vertexAttribPointer(F,Z,B,de,D,ue)}function w(F,Z,B,de){b();let D=de.attributes,ue=B.getAttributes(),K=Z.defaultAttributeValues;for(let ye in ue){let le=ue[ye];if(le.location>=0){let Ye=D[ye];if(Ye===void 0){if(ye==="instanceMatrix"&&F.instanceMatrix)Ye=F.instanceMatrix;if(ye==="instanceColor"&&F.instanceColor)Ye=F.instanceColor}if(Ye!==void 0){let We=Ye.normalized,nt=Ye.itemSize,_t=i.get(Ye);if(_t===void 0)continue;let{buffer:Me,type:Ae,bytesPerElement:Ge}=_t,Je=Ae===t.INT||Ae===t.UNSIGNED_INT||Ye.gpuType===1013;if(Ye.isInterleavedBufferAttribute){let Ue=Ye.data,gt=Ue.stride,it=Ye.offset;if(Ue.isInstancedInterleavedBuffer){for(let et=0;et<le.locationSize;et++)x(le.location+et,Ue.meshPerAttribute);if(F.isInstancedMesh!==!0&&de._maxInstanceCount===void 0)de._maxInstanceCount=Ue.meshPerAttribute*Ue.count}else for(let et=0;et<le.locationSize;et++)y(le.location+et);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let et=0;et<le.locationSize;et++)E(le.location+et,nt/le.locationSize,Ae,We,gt*Ge,(it+nt/le.locationSize*et)*Ge,Je)}else{if(Ye.isInstancedBufferAttribute){for(let Ue=0;Ue<le.locationSize;Ue++)x(le.location+Ue,Ye.meshPerAttribute);if(F.isInstancedMesh!==!0&&de._maxInstanceCount===void 0)de._maxInstanceCount=Ye.meshPerAttribute*Ye.count}else for(let Ue=0;Ue<le.locationSize;Ue++)y(le.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let Ue=0;Ue<le.locationSize;Ue++)E(le.location+Ue,nt/le.locationSize,Ae,We,nt*Ge,nt/le.locationSize*Ue*Ge,Je)}}else if(K!==void 0){let We=K[ye];if(We!==void 0)switch(We.length){case 2:t.vertexAttrib2fv(le.location,We);break;case 3:t.vertexAttrib3fv(le.location,We);break;case 4:t.vertexAttrib4fv(le.location,We);break;default:t.vertexAttrib1fv(le.location,We)}}}}R()}function ee(){te();for(let F in o){let Z=o[F];for(let B in Z){let de=Z[B];for(let D in de)f(de[D].object),delete de[D];delete Z[B]}delete o[F]}}function A(F){if(o[F.id]===void 0)return;let Z=o[F.id];for(let B in Z){let de=Z[B];for(let D in de)f(de[D].object),delete de[D];delete Z[B]}delete o[F.id]}function z(F){for(let Z in o){let B=o[Z];if(B[F.id]===void 0)continue;let de=B[F.id];for(let D in de)f(de[D].object),delete de[D];delete B[F.id]}}function te(){if(I(),c=!0,l===a)return;l=a,d(l.object)}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:te,resetDefaultState:I,dispose:ee,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:y,disableUnusedAttributes:R}}function Fg(t,i,s){let o;function a(d){o=d}function l(d,f){t.drawArrays(o,d,f),s.update(f,o,1)}function c(d,f,m){if(m===0)return;t.drawArraysInstanced(o,d,f,m),s.update(f,o,m)}function h(d,f,m){if(m===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,f,0,m);let _=0;for(let M=0;M<m;M++)_+=f[M];s.update(_,o,1)}function u(d,f,m,p){if(m===0)return;let _=i.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<d.length;M++)c(d[M],f[M],p[M]);else{_.multiDrawArraysInstancedWEBGL(o,d,0,f,0,p,0,m);let M=0;for(let b=0;b<m;b++)M+=f[b]*p[b];s.update(M,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dg(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let z=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(z){if(z!==1023&&o.convert(z)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(z){let te=z===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(z!==1009&&o.convert(z)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==1015&&!te)return!1;return!0}function u(z){if(z==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";z="mediump"}if(z==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",f=u(d);if(f!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",f,"instead."),d=f;let m=s.logarithmicDepthBuffer===!0,p=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),R=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),ee=M>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:_,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:w,vertexTextures:ee,maxSamples:A}}function Ng(t){let i=this,s=null,o=0,a=!1,l=!1,c=new ns,h=new Lt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let _=m.length!==0||p||o!==0||a;return a=p,o=m.length,_},this.beginShadows=function(){l=!0,f(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,p){s=f(m,p,0)},this.setState=function(m,p,_){let{clippingPlanes:M,clipIntersection:b,clipShadows:y}=m,x=t.get(m);if(!a||M===null||M.length===0||l&&!y)if(l)f(null);else d();else{let R=l?0:o,E=R*4,w=x.clippingState||null;u.value=w,w=f(M,p,E,_);for(let ee=0;ee!==E;++ee)w[ee]=s[ee];x.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function f(m,p,_,M){let b=m!==null?m.length:0,y=null;if(b!==0){if(y=u.value,M!==!0||y===null){let x=_+b*4,R=p.matrixWorldInverse;if(h.getNormalMatrix(R),y===null||y.length<x)y=new Float32Array(x);for(let E=0,w=_;E!==b;++E,w+=4)c.copy(m[E]).applyMatrix4(R,h),c.normal.toArray(y,w),y[w+3]=c.constant}u.value=y,u.needsUpdate=!0}return i.numPlanes=b,i.numIntersection=0,y}}function Og(t){let i=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(i.has(c)){let u=i.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new vd(u.height);return d.fromEquirectangularTexture(t,c),i.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=i.get(h);if(u!==void 0)i.delete(h),u.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class vo extends Rc{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+i,h=o-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var dr=4,lu=[0.125,0.215,0.35,0.446,0.526,0.582],Ts=20,ec=new vo,cu=new Le,tc=null,nc=0,ic=0,sc=!1,ws=(1+Math.sqrt(5))/2,or=1/ws,hu=[new H(-ws,or,0),new H(ws,or,0),new H(-or,0,ws),new H(or,0,ws),new H(0,ws,-or),new H(0,ws,or),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class mo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=uu(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=uu(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(a)),this._blurMaterial=Hg(a,t,i)}return o}_compileMaterial(t){let i=new re(this._lodPlanes[0],t);this._renderer.compile(i,ec)}_sceneToCubeUV(t,i,s,o){let c=new gn(90,1,i,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:f,toneMapping:m}=d;d.getClearColor(cu),d.toneMapping=0,d.autoClear=!1;let p=new xn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new re(new He,p),M=!1,b=t.background;if(b){if(b.isColor)p.color.copy(b),t.background=null,M=!0}else p.color.copy(cu),M=!0;for(let y=0;y<6;y++){let x=y%3;if(x===0)c.up.set(0,h[y],0),c.lookAt(u[y],0,0);else if(x===1)c.up.set(0,0,h[y]),c.lookAt(0,u[y],0);else c.up.set(0,h[y],0),c.lookAt(0,0,u[y]);let R=this._cubeSize;if(xa(o,x*R,y>2?R:0,R,R),d.setRenderTarget(o),M)d.render(_,c);d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=b}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=fu();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=du();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new re(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;xa(i,0,0,3*h,2*h),s.setRenderTarget(i),s.render(l,ec)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=hu[(o-a-1)%hu.length];this._blur(t,a-1,a,l,c)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new re(this._lodPlanes[o],u),m=u.uniforms,p=this._sizeLods[s]-1,_=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),M=a/_,b=isFinite(a)?1+Math.floor(d*M):Ts;if(b>Ts)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ts}`);let y=[],x=0;for(let A=0;A<Ts;++A){let z=A/M,te=Math.exp(-z*z/2);if(y.push(te),A===0)x+=te;else if(A<b)x+=2*te}for(let A=0;A<y.length;A++)y[A]=y[A]/x;if(m.envMap.value=t.texture,m.samples.value=b,m.weights.value=y,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:R}=this;m.dTheta.value=_,m.mipInt.value=R-s;let E=this._sizeLods[o],w=3*E*(o>R-dr?o-R+dr:0),ee=4*(this._cubeSize-E);xa(i,w,ee,3*E,2*E),h.setRenderTarget(i),h.render(f,ec)}}function Ug(t){let i=[],s=[],o=[],a=t,l=t-dr+1+lu.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-dr)u=lu[c-t+dr-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),f=-d,m=1+d,p=[f,f,m,f,m,m,f,f,m,m,f,m],_=6,M=6,b=3,y=2,x=1,R=new Float32Array(b*M*_),E=new Float32Array(y*M*_),w=new Float32Array(x*M*_);for(let A=0;A<_;A++){let z=A%3*2/3-1,te=A>2?0:-1,I=[z,te,0,z+0.6666666666666666,te,0,z+0.6666666666666666,te+1,0,z,te,0,z+0.6666666666666666,te+1,0,z,te+1,0];R.set(I,b*M*A),E.set(p,y*M*A);let F=[A,A,A,A,A,A];w.set(F,x*M*A)}let ee=new qt;if(ee.setAttribute("position",new Yt(R,b)),ee.setAttribute("uv",new Yt(E,y)),ee.setAttribute("faceIndex",new Yt(w,x)),i.push(ee),a>dr)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function uu(t,i,s){let o=new ss(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function xa(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function Hg(t,i,s){let o=new Float32Array(Ts),a=new H(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function du(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fu(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Bg(t){let i=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,f=u===301||u===302;if(d||f){let m=i.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(s===null)s=new mo(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let _=h.image;if(d&&_&&_.height>0||f&&_&&a(_)){if(s===null)s=new mo(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let f=0;f<d;f++)if(h[f]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=i.get(u);if(d!==void 0)i.delete(u),d.dispose()}function c(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function kg(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)ro("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function zg(t,i,s,o){let a={},l=new WeakMap;function c(m){let p=m.target;if(p.index!==null)i.remove(p.index);for(let M in p.attributes)i.remove(p.attributes[M]);for(let M in p.morphAttributes){let b=p.morphAttributes[M];for(let y=0,x=b.length;y<x;y++)i.remove(b[y])}p.removeEventListener("dispose",c),delete a[p.id];let _=l.get(p);if(_)i.remove(_),l.delete(p);if(o.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;s.memory.geometries--}function h(m,p){if(a[p.id]===!0)return p;return p.addEventListener("dispose",c),a[p.id]=!0,s.memory.geometries++,p}function u(m){let p=m.attributes;for(let M in p)i.update(p[M],t.ARRAY_BUFFER);let _=m.morphAttributes;for(let M in _){let b=_[M];for(let y=0,x=b.length;y<x;y++)i.update(b[y],t.ARRAY_BUFFER)}}function d(m){let p=[],_=m.index,M=m.attributes.position,b=0;if(_!==null){let R=_.array;b=_.version;for(let E=0,w=R.length;E<w;E+=3){let ee=R[E+0],A=R[E+1],z=R[E+2];p.push(ee,A,A,z,z,ee)}}else if(M!==void 0){let R=M.array;b=M.version;for(let E=0,w=R.length/3-1;E<w;E+=3){let ee=E+0,A=E+1,z=E+2;p.push(ee,A,A,z,z,ee)}}else return;let y=new((pd(p))?Ac:Tc)(p,1);y.version=b;let x=l.get(m);if(x)i.remove(x);l.set(m,y)}function f(m){let p=l.get(m);if(p){let _=m.index;if(_!==null){if(p.version<_.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:f}}function Gg(t,i,s){let o;function a(p){o=p}let l,c;function h(p){l=p.type,c=p.bytesPerElement}function u(p,_){t.drawElements(o,_,l,p*c),s.update(_,o,1)}function d(p,_,M){if(M===0)return;t.drawElementsInstanced(o,_,l,p*c,M),s.update(_,o,M)}function f(p,_,M){if(M===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,_,0,l,p,0,M);let y=0;for(let x=0;x<M;x++)y+=_[x];s.update(y,o,1)}function m(p,_,M,b){if(M===0)return;let y=i.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<p.length;x++)d(p[x]/c,_[x],b[x]);else{y.multiDrawElementsInstancedWEBGL(o,_,0,l,p,0,b,0,M);let x=0;for(let R=0;R<M;R++)x+=_[R]*b[R];s.update(x,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Wg(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Vg(t,i,s){let o=new WeakMap,a=new Wt;function l(c,h,u){let d=c.morphTargetInfluences,f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,p=o.get(h);if(p===void 0||p.count!==m){let I=function(){z.dispose(),o.delete(h),h.removeEventListener("dispose",I)};if(p!==void 0)p.texture.dispose();let _=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],E=0;if(_===!0)E=1;if(M===!0)E=2;if(b===!0)E=3;let w=h.attributes.position.count*E,ee=1;if(w>i.maxTextureSize)ee=Math.ceil(w/i.maxTextureSize),w=i.maxTextureSize;let A=new Float32Array(w*ee*4*m),z=new Sc(A,w,ee,m);z.type=1015,z.needsUpdate=!0;let te=E*4;for(let F=0;F<m;F++){let Z=y[F],B=x[F],de=R[F],D=w*ee*4*F;for(let ue=0;ue<Z.count;ue++){let K=ue*te;if(_===!0)a.fromBufferAttribute(Z,ue),A[D+K+0]=a.x,A[D+K+1]=a.y,A[D+K+2]=a.z,A[D+K+3]=0;if(M===!0)a.fromBufferAttribute(B,ue),A[D+K+4]=a.x,A[D+K+5]=a.y,A[D+K+6]=a.z,A[D+K+7]=0;if(b===!0)a.fromBufferAttribute(de,ue),A[D+K+8]=a.x,A[D+K+9]=a.y,A[D+K+10]=a.z,A[D+K+11]=de.itemSize===4?a.w:1}}p={count:m,texture:z,size:new Ie(w,ee)},o.set(h,p),h.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let _=0;for(let b=0;b<d.length;b++)_+=d[b];let M=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(t,"morphTargetBaseInfluence",M),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",p.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:l}}function Xg(t,i,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,f=u.geometry,m=i.get(u,f);if(a.get(m)!==d)i.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let p=u.skeleton;if(a.get(p)!==d)p.update(),a.set(p,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class Ic extends hn{constructor(t,i,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var Ed=new hn,pu=new Ic(1,1),Sd=new Sc,wd=new yd,Td=new Cc,mu=[],gu=[],yu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function _r(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=mu[a];if(l===void 0)l=new Float32Array(a),mu[a]=l;if(i!==0){o.toArray(l,0);for(let c=1,h=0;c!==i;++c)h+=s,t[c].toArray(l,h)}return l}function yn(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function _n(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function Va(t,i){let s=gu[i];if(s===void 0)s=new Int32Array(i),gu[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function Yg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function qg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(yn(s,i))return;t.uniform2fv(this.addr,i),_n(s,i)}}function Zg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(yn(s,i))return;t.uniform3fv(this.addr,i),_n(s,i)}}function Kg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(yn(s,i))return;t.uniform4fv(this.addr,i),_n(s,i)}}function $g(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(yn(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),_n(s,i)}else{if(yn(s,o))return;xu.set(o),t.uniformMatrix2fv(this.addr,!1,xu),_n(s,o)}}function Jg(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(yn(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),_n(s,i)}else{if(yn(s,o))return;_u.set(o),t.uniformMatrix3fv(this.addr,!1,_u),_n(s,o)}}function jg(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(yn(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),_n(s,i)}else{if(yn(s,o))return;yu.set(o),t.uniformMatrix4fv(this.addr,!1,yu),_n(s,o)}}function Qg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function ey(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(yn(s,i))return;t.uniform2iv(this.addr,i),_n(s,i)}}function ty(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(yn(s,i))return;t.uniform3iv(this.addr,i),_n(s,i)}}function ny(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(yn(s,i))return;t.uniform4iv(this.addr,i),_n(s,i)}}function iy(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function sy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(yn(s,i))return;t.uniform2uiv(this.addr,i),_n(s,i)}}function ry(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(yn(s,i))return;t.uniform3uiv(this.addr,i),_n(s,i)}}function oy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(yn(s,i))return;t.uniform4uiv(this.addr,i),_n(s,i)}}function ay(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)pu.compareFunction=515,l=pu;else l=Ed;s.setTexture2D(i||l,a)}function ly(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||wd,a)}function cy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||Td,a)}function hy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||Sd,a)}function uy(t){switch(t){case 5126:return Yg;case 35664:return qg;case 35665:return Zg;case 35666:return Kg;case 35674:return $g;case 35675:return Jg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function dy(t,i){t.uniform1fv(this.addr,i)}function fy(t,i){let s=_r(i,this.size,2);t.uniform2fv(this.addr,s)}function py(t,i){let s=_r(i,this.size,3);t.uniform3fv(this.addr,s)}function my(t,i){let s=_r(i,this.size,4);t.uniform4fv(this.addr,s)}function gy(t,i){let s=_r(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function yy(t,i){let s=_r(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function _y(t,i){let s=_r(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function xy(t,i){t.uniform1iv(this.addr,i)}function My(t,i){t.uniform2iv(this.addr,i)}function vy(t,i){t.uniform3iv(this.addr,i)}function by(t,i){t.uniform4iv(this.addr,i)}function Ey(t,i){t.uniform1uiv(this.addr,i)}function Sy(t,i){t.uniform2uiv(this.addr,i)}function wy(t,i){t.uniform3uiv(this.addr,i)}function Ty(t,i){t.uniform4uiv(this.addr,i)}function Ay(t,i,s){let o=this.cache,a=i.length,l=Va(s,a);if(!yn(o,l))t.uniform1iv(this.addr,l),_n(o,l);for(let c=0;c!==a;++c)s.setTexture2D(i[c]||Ed,l[c])}function Ry(t,i,s){let o=this.cache,a=i.length,l=Va(s,a);if(!yn(o,l))t.uniform1iv(this.addr,l),_n(o,l);for(let c=0;c!==a;++c)s.setTexture3D(i[c]||wd,l[c])}function Cy(t,i,s){let o=this.cache,a=i.length,l=Va(s,a);if(!yn(o,l))t.uniform1iv(this.addr,l),_n(o,l);for(let c=0;c!==a;++c)s.setTextureCube(i[c]||Td,l[c])}function Py(t,i,s){let o=this.cache,a=i.length,l=Va(s,a);if(!yn(o,l))t.uniform1iv(this.addr,l),_n(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(i[c]||Sd,l[c])}function Iy(t){switch(t){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return yy;case 35676:return _y;case 5124:case 35670:return xy;case 35667:case 35671:return My;case 35668:case 35672:return vy;case 35669:case 35673:return by;case 5125:return Ey;case 36294:return Sy;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}class Ad{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=uy(i.type)}}class Rd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Iy(i.type)}}class Cd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,i[c.id],s)}}}var rc=/(\w+)(\])?(\[|\.)?/g;function Mu(t,i){t.seq.push(i),t.map[i.id]=i}function Ly(t,i,s){let o=t.name,a=o.length;rc.lastIndex=0;while(!0){let l=rc.exec(o),c=rc.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){Mu(s,d===void 0?new Ad(h,t,i):new Rd(h,t,i));break}else{let m=s.map[h];if(m===void 0)m=new Cd(h),Mu(s,m);s=m}}}class co{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);Ly(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let c=i[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function vu(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var Fy=37297,Dy=0;function Ny(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===i?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var bu=new Lt;function Oy(t){Ht._getMatrix(bu,Ht.workingColorSpace,t);let i=`mat3( ${bu.elements.map((s)=>s.toFixed(4))} )`;switch(Ht.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function Eu(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+Ny(t.getShaderSource(i),c)}else return a}function Uy(t,i){let s=Oy(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Hy(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Ma=new H;function By(){Ht.getLuminanceCoefficients(Ma);let t=Ma.x.toFixed(4),i=Ma.y.toFixed(4),s=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ky(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function zy(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function Gy(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(i,c),locationSize:h}}return s}function oo(t){return t!==""}function Su(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function wu(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(t){return t.replace(Wy,Xy)}var Vy=new Map;function Xy(t,i){let s=Ft[i];if(s===void 0){let o=Vy.get(i);if(o!==void 0)s=Ft[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return mc(s)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(t){return t.replace(Yy,qy)}function qy(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Au(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function Zy(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function Ky(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function $y(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function Jy(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function jy(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function Qy(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=Zy(s),d=Ky(s),f=$y(s),m=Jy(s),p=jy(s),_=ky(s),M=zy(l),b=a.createProgram(),y,x,R=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(oo).join(`
`),y.length>0)y+=`
`;if(x=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(oo).join(`
`),x.length>0)x+=`
`}else y=[Au(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),x=[Au(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+f:"",s.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?Ft.tonemapping_pars_fragment:"",s.toneMapping!==0?Hy("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Uy("linearToOutputTexel",s.outputColorSpace),By(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(oo).join(`
`);if(c=mc(c),c=Su(c,s),c=wu(c,s),h=mc(h),h=Su(h,s),h=wu(h,s),c=Tu(c),h=Tu(h),s.isRawShaderMaterial!==!0)R=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let E=R+y+c,w=R+x+h,ee=vu(a,a.VERTEX_SHADER,E),A=vu(a,a.FRAGMENT_SHADER,w);if(a.attachShader(b,ee),a.attachShader(b,A),s.index0AttributeName!==void 0)a.bindAttribLocation(b,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(b,0,"position");a.linkProgram(b);function z(Z){if(t.debug.checkShaderErrors){let B=a.getProgramInfoLog(b).trim(),de=a.getShaderInfoLog(ee).trim(),D=a.getShaderInfoLog(A).trim(),ue=!0,K=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(ue=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,b,ee,A);else{let ye=Eu(a,ee,"vertex"),le=Eu(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+B+`
`+ye+`
`+le)}else if(B!=="")console.warn("THREE.WebGLProgram: Program Info Log:",B);else if(de===""||D==="")K=!1;if(K)Z.diagnostics={runnable:ue,programLog:B,vertexShader:{log:de,prefix:y},fragmentShader:{log:D,prefix:x}}}a.deleteShader(ee),a.deleteShader(A),te=new co(a,b),I=Gy(a,b)}let te;this.getUniforms=function(){if(te===void 0)z(this);return te};let I;this.getAttributes=function(){if(I===void 0)z(this);return I};let F=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(F===!1)F=a.getProgramParameter(b,Fy);return F},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Dy++,this.cacheKey=i,this.usedTimes=1,this.program=b,this.vertexShader=ee,this.fragmentShader=A,this}var e_=0;class Pd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Id(t),i.set(t,s);return s}}class Id{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}}function t_(t,i,s,o,a,l,c){let h=new wc,u=new Pd,d=new Set,f=[],{logarithmicDepthBuffer:m,vertexTextures:p,precision:_}=a,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(I){if(d.add(I),I===0)return"uv";return`uv${I}`}function y(I,F,Z,B,de){let D=B.fog,ue=de.geometry,K=I.isMeshStandardMaterial?B.environment:null,ye=(I.isMeshStandardMaterial?s:i).get(I.envMap||K),le=!!ye&&ye.mapping===306?ye.image.height:null,Ye=M[I.type];if(I.precision!==null){if(_=a.getMaxPrecision(I.precision),_!==I.precision)console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",_,"instead.")}let We=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,nt=We!==void 0?We.length:0,_t=0;if(ue.morphAttributes.position!==void 0)_t=1;if(ue.morphAttributes.normal!==void 0)_t=2;if(ue.morphAttributes.color!==void 0)_t=3;let Me,Ae,Ge,Je;if(Ye){let St=bi[Ye];Me=St.vertexShader,Ae=St.fragmentShader}else Me=I.vertexShader,Ae=I.fragmentShader,u.update(I),Ge=u.getVertexShaderID(I),Je=u.getFragmentShaderID(I);let Ue=t.getRenderTarget(),gt=t.state.buffers.depth.getReversed(),it=de.isInstancedMesh===!0,et=de.isBatchedMesh===!0,we=!!I.map,Ne=!!I.matcap,G=!!ye,st=!!I.aoMap,Fe=!!I.lightMap,ot=!!I.bumpMap,Pe=!!I.normalMap,ft=!!I.displacementMap,ke=!!I.emissiveMap,O=!!I.metalnessMap,T=!!I.roughnessMap,S=I.anisotropy>0,C=I.clearcoat>0,J=I.dispersion>0,W=I.iridescence>0,j=I.sheen>0,_e=I.transmission>0,pe=S&&!!I.anisotropyMap,be=C&&!!I.clearcoatMap,at=C&&!!I.clearcoatNormalMap,Re=C&&!!I.clearcoatRoughnessMap,De=W&&!!I.iridescenceMap,je=W&&!!I.iridescenceThicknessMap,mt=j&&!!I.sheenColorMap,Ve=j&&!!I.sheenRoughnessMap,lt=!!I.specularMap,xt=!!I.specularColorMap,Pt=!!I.specularIntensityMap,q=_e&&!!I.transmissionMap,Ce=_e&&!!I.thicknessMap,xe=!!I.gradientMap,Ee=!!I.alphaMap,Xe=I.alphaTest>0,ze=!!I.alphaHash,tt=!!I.extensions,dt=0;if(I.toneMapped){if(Ue===null||Ue.isXRRenderTarget===!0)dt=t.toneMapping}let Rt={shaderID:Ye,shaderType:I.type,shaderName:I.name,vertexShader:Me,fragmentShader:Ae,defines:I.defines,customVertexShaderID:Ge,customFragmentShaderID:Je,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:_,batching:et,batchingColor:et&&de._colorsTexture!==null,instancing:it,instancingColor:it&&de.instanceColor!==null,instancingMorph:it&&de.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ue===null?t.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:"srgb-linear",alphaToCoverage:!!I.alphaToCoverage,map:we,matcap:Ne,envMap:G,envMapMode:G&&ye.mapping,envMapCubeUVHeight:le,aoMap:st,lightMap:Fe,bumpMap:ot,normalMap:Pe,displacementMap:p&&ft,emissiveMap:ke,normalMapObjectSpace:Pe&&I.normalMapType===1,normalMapTangentSpace:Pe&&I.normalMapType===0,metalnessMap:O,roughnessMap:T,anisotropy:S,anisotropyMap:pe,clearcoat:C,clearcoatMap:be,clearcoatNormalMap:at,clearcoatRoughnessMap:Re,dispersion:J,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:je,sheen:j,sheenColorMap:mt,sheenRoughnessMap:Ve,specularMap:lt,specularColorMap:xt,specularIntensityMap:Pt,transmission:_e,transmissionMap:q,thicknessMap:Ce,gradientMap:xe,opaque:I.transparent===!1&&I.blending===1&&I.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Xe,alphaHash:ze,combine:I.combine,mapUv:we&&b(I.map.channel),aoMapUv:st&&b(I.aoMap.channel),lightMapUv:Fe&&b(I.lightMap.channel),bumpMapUv:ot&&b(I.bumpMap.channel),normalMapUv:Pe&&b(I.normalMap.channel),displacementMapUv:ft&&b(I.displacementMap.channel),emissiveMapUv:ke&&b(I.emissiveMap.channel),metalnessMapUv:O&&b(I.metalnessMap.channel),roughnessMapUv:T&&b(I.roughnessMap.channel),anisotropyMapUv:pe&&b(I.anisotropyMap.channel),clearcoatMapUv:be&&b(I.clearcoatMap.channel),clearcoatNormalMapUv:at&&b(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(I.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&b(I.iridescenceMap.channel),iridescenceThicknessMapUv:je&&b(I.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&b(I.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&b(I.sheenRoughnessMap.channel),specularMapUv:lt&&b(I.specularMap.channel),specularColorMapUv:xt&&b(I.specularColorMap.channel),specularIntensityMapUv:Pt&&b(I.specularIntensityMap.channel),transmissionMapUv:q&&b(I.transmissionMap.channel),thicknessMapUv:Ce&&b(I.thicknessMap.channel),alphaMapUv:Ee&&b(I.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Pe||S),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:de.isPoints===!0&&!!ue.attributes.uv&&(we||Ee),fog:!!D,useFog:I.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:gt,skinning:de.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:_t,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:I.dithering,shadowMapEnabled:t.shadowMap.enabled&&Z.length>0,shadowMapType:t.shadowMap.type,toneMapping:dt,decodeVideoTexture:we&&I.map.isVideoTexture===!0&&Ht.getTransfer(I.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ke&&I.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(I.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===2,flipSided:I.side===1,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:tt&&I.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&I.extensions.multiDraw===!0||et)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Rt.vertexUv1s=d.has(1),Rt.vertexUv2s=d.has(2),Rt.vertexUv3s=d.has(3),d.clear(),Rt}function x(I){let F=[];if(I.shaderID)F.push(I.shaderID);else F.push(I.customVertexShaderID),F.push(I.customFragmentShaderID);if(I.defines!==void 0)for(let Z in I.defines)F.push(Z),F.push(I.defines[Z]);if(I.isRawShaderMaterial===!1)R(F,I),E(F,I),F.push(t.outputColorSpace);return F.push(I.customProgramCacheKey),F.join()}function R(I,F){I.push(F.precision),I.push(F.outputColorSpace),I.push(F.envMapMode),I.push(F.envMapCubeUVHeight),I.push(F.mapUv),I.push(F.alphaMapUv),I.push(F.lightMapUv),I.push(F.aoMapUv),I.push(F.bumpMapUv),I.push(F.normalMapUv),I.push(F.displacementMapUv),I.push(F.emissiveMapUv),I.push(F.metalnessMapUv),I.push(F.roughnessMapUv),I.push(F.anisotropyMapUv),I.push(F.clearcoatMapUv),I.push(F.clearcoatNormalMapUv),I.push(F.clearcoatRoughnessMapUv),I.push(F.iridescenceMapUv),I.push(F.iridescenceThicknessMapUv),I.push(F.sheenColorMapUv),I.push(F.sheenRoughnessMapUv),I.push(F.specularMapUv),I.push(F.specularColorMapUv),I.push(F.specularIntensityMapUv),I.push(F.transmissionMapUv),I.push(F.thicknessMapUv),I.push(F.combine),I.push(F.fogExp2),I.push(F.sizeAttenuation),I.push(F.morphTargetsCount),I.push(F.morphAttributeCount),I.push(F.numDirLights),I.push(F.numPointLights),I.push(F.numSpotLights),I.push(F.numSpotLightMaps),I.push(F.numHemiLights),I.push(F.numRectAreaLights),I.push(F.numDirLightShadows),I.push(F.numPointLightShadows),I.push(F.numSpotLightShadows),I.push(F.numSpotLightShadowsWithMaps),I.push(F.numLightProbes),I.push(F.shadowMapType),I.push(F.toneMapping),I.push(F.numClippingPlanes),I.push(F.numClipIntersection),I.push(F.depthPacking)}function E(I,F){if(h.disableAll(),F.supportsVertexTextures)h.enable(0);if(F.instancing)h.enable(1);if(F.instancingColor)h.enable(2);if(F.instancingMorph)h.enable(3);if(F.matcap)h.enable(4);if(F.envMap)h.enable(5);if(F.normalMapObjectSpace)h.enable(6);if(F.normalMapTangentSpace)h.enable(7);if(F.clearcoat)h.enable(8);if(F.iridescence)h.enable(9);if(F.alphaTest)h.enable(10);if(F.vertexColors)h.enable(11);if(F.vertexAlphas)h.enable(12);if(F.vertexUv1s)h.enable(13);if(F.vertexUv2s)h.enable(14);if(F.vertexUv3s)h.enable(15);if(F.vertexTangents)h.enable(16);if(F.anisotropy)h.enable(17);if(F.alphaHash)h.enable(18);if(F.batching)h.enable(19);if(F.dispersion)h.enable(20);if(F.batchingColor)h.enable(21);if(I.push(h.mask),h.disableAll(),F.fog)h.enable(0);if(F.useFog)h.enable(1);if(F.flatShading)h.enable(2);if(F.logarithmicDepthBuffer)h.enable(3);if(F.reverseDepthBuffer)h.enable(4);if(F.skinning)h.enable(5);if(F.morphTargets)h.enable(6);if(F.morphNormals)h.enable(7);if(F.morphColors)h.enable(8);if(F.premultipliedAlpha)h.enable(9);if(F.shadowMapEnabled)h.enable(10);if(F.doubleSided)h.enable(11);if(F.flipSided)h.enable(12);if(F.useDepthPacking)h.enable(13);if(F.dithering)h.enable(14);if(F.transmission)h.enable(15);if(F.sheen)h.enable(16);if(F.opaque)h.enable(17);if(F.pointsUvs)h.enable(18);if(F.decodeVideoTexture)h.enable(19);if(F.decodeVideoTextureEmissive)h.enable(20);if(F.alphaToCoverage)h.enable(21);I.push(h.mask)}function w(I){let F=M[I.type],Z;if(F){let B=bi[F];Z=Xp.clone(B.uniforms)}else Z=I.uniforms;return Z}function ee(I,F){let Z;for(let B=0,de=f.length;B<de;B++){let D=f[B];if(D.cacheKey===F){Z=D,++Z.usedTimes;break}}if(Z===void 0)Z=new Qy(t,F,I,l),f.push(Z);return Z}function A(I){if(--I.usedTimes===0){let F=f.indexOf(I);f[F]=f[f.length-1],f.pop(),I.destroy()}}function z(I){u.remove(I)}function te(){u.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:w,acquireProgram:ee,releaseProgram:A,releaseShaderCache:z,programs:f,dispose:te}}function n_(){let t=new WeakMap;function i(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function i_(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Ru(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function Cu(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function c(m,p,_,M,b,y){let x=t[i];if(x===void 0)x={id:m.id,object:m,geometry:p,material:_,groupOrder:M,renderOrder:m.renderOrder,z:b,group:y},t[i]=x;else x.id=m.id,x.object=m,x.geometry=p,x.material=_,x.groupOrder=M,x.renderOrder=m.renderOrder,x.z=b,x.group=y;return i++,x}function h(m,p,_,M,b,y){let x=c(m,p,_,M,b,y);if(_.transmission>0)o.push(x);else if(_.transparent===!0)a.push(x);else s.push(x)}function u(m,p,_,M,b,y){let x=c(m,p,_,M,b,y);if(_.transmission>0)o.unshift(x);else if(_.transparent===!0)a.unshift(x);else s.unshift(x)}function d(m,p){if(s.length>1)s.sort(m||i_);if(o.length>1)o.sort(p||Ru);if(a.length>1)a.sort(p||Ru)}function f(){for(let m=i,p=t.length;m<p;m++){let _=t[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:f,sort:d}}function s_(){let t=new WeakMap;function i(o,a){let l=t.get(o),c;if(l===void 0)c=new Cu,t.set(o,[c]);else if(a>=l.length)c=new Cu,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:i,dispose:s}}function r_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new H,color:new Le};break;case"SpotLight":s={position:new H,direction:new H,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new H,color:new Le,distance:0,decay:0};break;case"HemisphereLight":s={direction:new H,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":s={color:new Le,position:new H,halfWidth:new H,halfHeight:new H};break}return t[i.id]=s,s}}}function o_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var a_=0;function l_(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function c_(t){let i=new r_,s=o_(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new H);let a=new H,l=new At,c=new At;function h(d){let f=0,m=0,p=0;for(let I=0;I<9;I++)o.probe[I].set(0,0,0);let _=0,M=0,b=0,y=0,x=0,R=0,E=0,w=0,ee=0,A=0,z=0;d.sort(l_);for(let I=0,F=d.length;I<F;I++){let Z=d[I],{color:B,intensity:de,distance:D}=Z,ue=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)f+=B.r*de,m+=B.g*de,p+=B.b*de;else if(Z.isLightProbe){for(let K=0;K<9;K++)o.probe[K].addScaledVector(Z.sh.coefficients[K],de);z++}else if(Z.isDirectionalLight){let K=i.get(Z);if(K.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let ye=Z.shadow,le=s.get(Z);le.shadowIntensity=ye.intensity,le.shadowBias=ye.bias,le.shadowNormalBias=ye.normalBias,le.shadowRadius=ye.radius,le.shadowMapSize=ye.mapSize,o.directionalShadow[_]=le,o.directionalShadowMap[_]=ue,o.directionalShadowMatrix[_]=Z.shadow.matrix,R++}o.directional[_]=K,_++}else if(Z.isSpotLight){let K=i.get(Z);K.position.setFromMatrixPosition(Z.matrixWorld),K.color.copy(B).multiplyScalar(de),K.distance=D,K.coneCos=Math.cos(Z.angle),K.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),K.decay=Z.decay,o.spot[b]=K;let ye=Z.shadow;if(Z.map){if(o.spotLightMap[ee]=Z.map,ee++,ye.updateMatrices(Z),Z.castShadow)A++}if(o.spotLightMatrix[b]=ye.matrix,Z.castShadow){let le=s.get(Z);le.shadowIntensity=ye.intensity,le.shadowBias=ye.bias,le.shadowNormalBias=ye.normalBias,le.shadowRadius=ye.radius,le.shadowMapSize=ye.mapSize,o.spotShadow[b]=le,o.spotShadowMap[b]=ue,w++}b++}else if(Z.isRectAreaLight){let K=i.get(Z);K.color.copy(B).multiplyScalar(de),K.halfWidth.set(Z.width*0.5,0,0),K.halfHeight.set(0,Z.height*0.5,0),o.rectArea[y]=K,y++}else if(Z.isPointLight){let K=i.get(Z);if(K.color.copy(Z.color).multiplyScalar(Z.intensity),K.distance=Z.distance,K.decay=Z.decay,Z.castShadow){let ye=Z.shadow,le=s.get(Z);le.shadowIntensity=ye.intensity,le.shadowBias=ye.bias,le.shadowNormalBias=ye.normalBias,le.shadowRadius=ye.radius,le.shadowMapSize=ye.mapSize,le.shadowCameraNear=ye.camera.near,le.shadowCameraFar=ye.camera.far,o.pointShadow[M]=le,o.pointShadowMap[M]=ue,o.pointShadowMatrix[M]=Z.shadow.matrix,E++}o.point[M]=K,M++}else if(Z.isHemisphereLight){let K=i.get(Z);K.skyColor.copy(Z.color).multiplyScalar(de),K.groundColor.copy(Z.groundColor).multiplyScalar(de),o.hemi[x]=K,x++}}if(y>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=qe.LTC_FLOAT_1,o.rectAreaLTC2=qe.LTC_FLOAT_2;else o.rectAreaLTC1=qe.LTC_HALF_1,o.rectAreaLTC2=qe.LTC_HALF_2;o.ambient[0]=f,o.ambient[1]=m,o.ambient[2]=p;let te=o.hash;if(te.directionalLength!==_||te.pointLength!==M||te.spotLength!==b||te.rectAreaLength!==y||te.hemiLength!==x||te.numDirectionalShadows!==R||te.numPointShadows!==E||te.numSpotShadows!==w||te.numSpotMaps!==ee||te.numLightProbes!==z)o.directional.length=_,o.spot.length=b,o.rectArea.length=y,o.point.length=M,o.hemi.length=x,o.directionalShadow.length=R,o.directionalShadowMap.length=R,o.pointShadow.length=E,o.pointShadowMap.length=E,o.spotShadow.length=w,o.spotShadowMap.length=w,o.directionalShadowMatrix.length=R,o.pointShadowMatrix.length=E,o.spotLightMatrix.length=w+ee-A,o.spotLightMap.length=ee,o.numSpotLightShadowsWithMaps=A,o.numLightProbes=z,te.directionalLength=_,te.pointLength=M,te.spotLength=b,te.rectAreaLength=y,te.hemiLength=x,te.numDirectionalShadows=R,te.numPointShadows=E,te.numSpotShadows=w,te.numSpotMaps=ee,te.numLightProbes=z,o.version=a_++}function u(d,f){let m=0,p=0,_=0,M=0,b=0,y=f.matrixWorldInverse;for(let x=0,R=d.length;x<R;x++){let E=d[x];if(E.isDirectionalLight){let w=o.directional[m];w.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(y),m++}else if(E.isSpotLight){let w=o.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(y),_++}else if(E.isRectAreaLight){let w=o.rectArea[M];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(y),c.identity(),l.copy(E.matrixWorld),l.premultiply(y),c.extractRotation(l),w.halfWidth.set(E.width*0.5,0,0),w.halfHeight.set(0,E.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(E.isPointLight){let w=o.point[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(y),p++}else if(E.isHemisphereLight){let w=o.hemi[b];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(y),b++}}}return{setup:h,setupView:u,state:o}}function Pu(t){let i=new c_(t),s=[],o=[];function a(f){d.camera=f,s.length=0,o.length=0}function l(f){s.push(f)}function c(f){o.push(f)}function h(){i.setup(s)}function u(f){i.setupView(s,f)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function h_(t){let i=new WeakMap;function s(a,l=0){let c=i.get(a),h;if(c===void 0)h=new Pu(t),i.set(a,[h]);else if(l>=c.length)h=new Pu(t),c.push(h);else h=c[l];return h}function o(){i=new WeakMap}return{get:s,dispose:o}}class Ld extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fd extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function f_(t,i,s){let o=new Wa,a=new Ie,l=new Ie,c=new Wt,h=new Ld({depthPacking:3201}),u=new Fd,d={},f=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let M=new qt;M.setAttribute("position",new Yt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new re(M,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(A,z,te){if(y.enabled===!1)return;if(y.autoUpdate===!1&&y.needsUpdate===!1)return;if(A.length===0)return;let I=t.getRenderTarget(),F=t.getActiveCubeFace(),Z=t.getActiveMipmapLevel(),B=t.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let de=x!==3&&this.type===3,D=x===3&&this.type!==3;for(let ue=0,K=A.length;ue<K;ue++){let ye=A[ue],le=ye.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;a.copy(le.mapSize);let Ye=le.getFrameExtents();if(a.multiply(Ye),l.copy(le.mapSize),a.x>f||a.y>f){if(a.x>f)l.x=Math.floor(f/Ye.x),a.x=l.x*Ye.x,le.mapSize.x=l.x;if(a.y>f)l.y=Math.floor(f/Ye.y),a.y=l.y*Ye.y,le.mapSize.y=l.y}if(le.map===null||de===!0||D===!0){let nt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(le.map!==null)le.map.dispose();le.map=new ss(a.x,a.y,nt),le.map.texture.name=ye.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let We=le.getViewportCount();for(let nt=0;nt<We;nt++){let _t=le.getViewport(nt);c.set(l.x*_t.x,l.y*_t.y,l.x*_t.z,l.y*_t.w),B.viewport(c),le.updateMatrices(ye,nt),o=le.getFrustum(),w(z,te,le.camera,ye,this.type)}if(le.isPointLightShadow!==!0&&this.type===3)R(le,te);le.needsUpdate=!1}x=this.type,y.needsUpdate=!1,t.setRenderTarget(I,F,Z)};function R(A,z){let te=i.update(b);if(p.defines.VSM_SAMPLES!==A.blurSamples)p.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new ss(a.x,a.y);p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(z,null,te,p,b,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value=A.mapSize,_.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(z,null,te,_,b,null)}function E(A,z,te,I){let F=null,Z=te.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(Z!==void 0)F=Z;else if(F=te.isPointLight===!0?u:h,t.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let B=F.uuid,de=z.uuid,D=d[B];if(D===void 0)D={},d[B]=D;let ue=D[de];if(ue===void 0)ue=F.clone(),D[de]=ue,z.addEventListener("dispose",ee);F=ue}if(F.visible=z.visible,F.wireframe=z.wireframe,I===3)F.side=z.shadowSide!==null?z.shadowSide:z.side;else F.side=z.shadowSide!==null?z.shadowSide:m[z.side];if(F.alphaMap=z.alphaMap,F.alphaTest=z.alphaTest,F.map=z.map,F.clipShadows=z.clipShadows,F.clippingPlanes=z.clippingPlanes,F.clipIntersection=z.clipIntersection,F.displacementMap=z.displacementMap,F.displacementScale=z.displacementScale,F.displacementBias=z.displacementBias,F.wireframeLinewidth=z.wireframeLinewidth,F.linewidth=z.linewidth,te.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let B=t.properties.get(F);B.light=te}return F}function w(A,z,te,I,F){if(A.visible===!1)return;if(A.layers.test(z.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&F===3)&&(!A.frustumCulled||o.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld);let de=i.update(A),D=A.material;if(Array.isArray(D)){let ue=de.groups;for(let K=0,ye=ue.length;K<ye;K++){let le=ue[K],Ye=D[le.materialIndex];if(Ye&&Ye.visible){let We=E(A,Ye,I,F);A.onBeforeShadow(t,A,z,te,de,We,le),t.renderBufferDirect(te,null,de,We,A,le),A.onAfterShadow(t,A,z,te,de,We,le)}}}else if(D.visible){let ue=E(A,D,I,F);A.onBeforeShadow(t,A,z,te,de,ue,null),t.renderBufferDirect(te,null,de,ue,A,null),A.onAfterShadow(t,A,z,te,de,ue,null)}}}let B=A.children;for(let de=0,D=B.length;de<D;de++)w(B[de],z,te,I,F)}function ee(A){A.target.removeEventListener("dispose",ee);for(let te in d){let I=d[te],F=A.target.uuid;if(F in I)I[F].dispose(),delete I[F]}}}var p_={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function m_(t,i){function s(){let q=!1,Ce=new Wt,xe=null,Ee=new Wt(0,0,0,0);return{setMask:function(Xe){if(xe!==Xe&&!q)t.colorMask(Xe,Xe,Xe,Xe),xe=Xe},setLocked:function(Xe){q=Xe},setClear:function(Xe,ze,tt,dt,Rt){if(Rt===!0)Xe*=dt,ze*=dt,tt*=dt;if(Ce.set(Xe,ze,tt,dt),Ee.equals(Ce)===!1)t.clearColor(Xe,ze,tt,dt),Ee.copy(Ce)},reset:function(){q=!1,xe=null,Ee.set(-1,0,0,0)}}}function o(){let q=!1,Ce=!1,xe=null,Ee=null,Xe=null;return{setReversed:function(ze){if(Ce!==ze){let tt=i.get("EXT_clip_control");if(Ce)tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT);else tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let dt=Xe;Xe=null,this.setClear(dt)}Ce=ze},getReversed:function(){return Ce},setTest:function(ze){if(ze)Ue(t.DEPTH_TEST);else gt(t.DEPTH_TEST)},setMask:function(ze){if(xe!==ze&&!q)t.depthMask(ze),xe=ze},setFunc:function(ze){if(Ce)ze=p_[ze];if(Ee!==ze){switch(ze){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=ze}},setLocked:function(ze){q=ze},setClear:function(ze){if(Xe!==ze){if(Ce)ze=1-ze;t.clearDepth(ze),Xe=ze}},reset:function(){q=!1,xe=null,Ee=null,Xe=null,Ce=!1}}}function a(){let q=!1,Ce=null,xe=null,Ee=null,Xe=null,ze=null,tt=null,dt=null,Rt=null;return{setTest:function(St){if(!q)if(St)Ue(t.STENCIL_TEST);else gt(t.STENCIL_TEST)},setMask:function(St){if(Ce!==St&&!q)t.stencilMask(St),Ce=St},setFunc:function(St,tn,en){if(xe!==St||Ee!==tn||Xe!==en)t.stencilFunc(St,tn,en),xe=St,Ee=tn,Xe=en},setOp:function(St,tn,en){if(ze!==St||tt!==tn||dt!==en)t.stencilOp(St,tn,en),ze=St,tt=tn,dt=en},setLocked:function(St){q=St},setClear:function(St){if(Rt!==St)t.clearStencil(St),Rt=St},reset:function(){q=!1,Ce=null,xe=null,Ee=null,Xe=null,ze=null,tt=null,dt=null,Rt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,f={},m={},p=new WeakMap,_=[],M=null,b=!1,y=null,x=null,R=null,E=null,w=null,ee=null,A=null,z=new Le(0,0,0),te=0,I=!1,F=null,Z=null,B=null,de=null,D=null,ue=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ye=0,le=t.getParameter(t.VERSION);if(le.indexOf("WebGL")!==-1)ye=parseFloat(/^WebGL (\d)/.exec(le)[1]),K=ye>=1;else if(le.indexOf("OpenGL ES")!==-1)ye=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),K=ye>=2;let Ye=null,We={},nt=t.getParameter(t.SCISSOR_BOX),_t=t.getParameter(t.VIEWPORT),Me=new Wt().fromArray(nt),Ae=new Wt().fromArray(_t);function Ge(q,Ce,xe,Ee){let Xe=new Uint8Array(4),ze=t.createTexture();t.bindTexture(q,ze),t.texParameteri(q,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(q,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let tt=0;tt<xe;tt++)if(q===t.TEXTURE_3D||q===t.TEXTURE_2D_ARRAY)t.texImage3D(Ce,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,Xe);else t.texImage2D(Ce+tt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Xe);return ze}let Je={};Je[t.TEXTURE_2D]=Ge(t.TEXTURE_2D,t.TEXTURE_2D,1),Je[t.TEXTURE_CUBE_MAP]=Ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[t.TEXTURE_2D_ARRAY]=Ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Je[t.TEXTURE_3D]=Ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Ue(t.DEPTH_TEST),c.setFunc(3),ot(!1),Pe(1),Ue(t.CULL_FACE),st(0);function Ue(q){if(f[q]!==!0)t.enable(q),f[q]=!0}function gt(q){if(f[q]!==!1)t.disable(q),f[q]=!1}function it(q,Ce){if(m[q]!==Ce){if(t.bindFramebuffer(q,Ce),m[q]=Ce,q===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=Ce;if(q===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=Ce;return!0}return!1}function et(q,Ce){let xe=_,Ee=!1;if(q){if(xe=p.get(Ce),xe===void 0)xe=[],p.set(Ce,xe);let Xe=q.textures;if(xe.length!==Xe.length||xe[0]!==t.COLOR_ATTACHMENT0){for(let ze=0,tt=Xe.length;ze<tt;ze++)xe[ze]=t.COLOR_ATTACHMENT0+ze;xe.length=Xe.length,Ee=!0}}else if(xe[0]!==t.BACK)xe[0]=t.BACK,Ee=!0;if(Ee)t.drawBuffers(xe)}function we(q){if(M!==q)return t.useProgram(q),M=q,!0;return!1}let Ne={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Ne[103]=t.MIN,Ne[104]=t.MAX;let G={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function st(q,Ce,xe,Ee,Xe,ze,tt,dt,Rt,St){if(q===0){if(b===!0)gt(t.BLEND),b=!1;return}if(b===!1)Ue(t.BLEND),b=!0;if(q!==5){if(q!==y||St!==I){if(x!==100||w!==100)t.blendEquation(t.FUNC_ADD),x=100,w=100;if(St)switch(q){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}R=null,E=null,ee=null,A=null,z.set(0,0,0),te=0,y=q,I=St}return}if(Xe=Xe||Ce,ze=ze||xe,tt=tt||Ee,Ce!==x||Xe!==w)t.blendEquationSeparate(Ne[Ce],Ne[Xe]),x=Ce,w=Xe;if(xe!==R||Ee!==E||ze!==ee||tt!==A)t.blendFuncSeparate(G[xe],G[Ee],G[ze],G[tt]),R=xe,E=Ee,ee=ze,A=tt;if(dt.equals(z)===!1||Rt!==te)t.blendColor(dt.r,dt.g,dt.b,Rt),z.copy(dt),te=Rt;y=q,I=!1}function Fe(q,Ce){q.side===2?gt(t.CULL_FACE):Ue(t.CULL_FACE);let xe=q.side===1;if(Ce)xe=!xe;ot(xe),q.blending===1&&q.transparent===!1?st(0):st(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),c.setFunc(q.depthFunc),c.setTest(q.depthTest),c.setMask(q.depthWrite),l.setMask(q.colorWrite);let Ee=q.stencilWrite;if(h.setTest(Ee),Ee)h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass);ke(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ue(t.SAMPLE_ALPHA_TO_COVERAGE):gt(t.SAMPLE_ALPHA_TO_COVERAGE)}function ot(q){if(F!==q){if(q)t.frontFace(t.CW);else t.frontFace(t.CCW);F=q}}function Pe(q){if(q!==0){if(Ue(t.CULL_FACE),q!==Z)if(q===1)t.cullFace(t.BACK);else if(q===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else gt(t.CULL_FACE);Z=q}function ft(q){if(q!==B){if(K)t.lineWidth(q);B=q}}function ke(q,Ce,xe){if(q){if(Ue(t.POLYGON_OFFSET_FILL),de!==Ce||D!==xe)t.polygonOffset(Ce,xe),de=Ce,D=xe}else gt(t.POLYGON_OFFSET_FILL)}function O(q){if(q)Ue(t.SCISSOR_TEST);else gt(t.SCISSOR_TEST)}function T(q){if(q===void 0)q=t.TEXTURE0+ue-1;if(Ye!==q)t.activeTexture(q),Ye=q}function S(q,Ce,xe){if(xe===void 0)if(Ye===null)xe=t.TEXTURE0+ue-1;else xe=Ye;let Ee=We[xe];if(Ee===void 0)Ee={type:void 0,texture:void 0},We[xe]=Ee;if(Ee.type!==q||Ee.texture!==Ce){if(Ye!==xe)t.activeTexture(xe),Ye=xe;t.bindTexture(q,Ce||Je[q]),Ee.type=q,Ee.texture=Ce}}function C(){let q=We[Ye];if(q!==void 0&&q.type!==void 0)t.bindTexture(q.type,null),q.type=void 0,q.texture=void 0}function J(){try{t.compressedTexImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function W(){try{t.compressedTexImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{t.texSubImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{t.texSubImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{t.texStorage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(){try{t.texStorage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{t.texImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function je(){try{t.texImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(q){if(Me.equals(q)===!1)t.scissor(q.x,q.y,q.z,q.w),Me.copy(q)}function Ve(q){if(Ae.equals(q)===!1)t.viewport(q.x,q.y,q.z,q.w),Ae.copy(q)}function lt(q,Ce){let xe=d.get(Ce);if(xe===void 0)xe=new WeakMap,d.set(Ce,xe);let Ee=xe.get(q);if(Ee===void 0)Ee=t.getUniformBlockIndex(Ce,q.name),xe.set(q,Ee)}function xt(q,Ce){let Ee=d.get(Ce).get(q);if(u.get(Ce)!==Ee)t.uniformBlockBinding(Ce,Ee,q.__bindingPointIndex),u.set(Ce,Ee)}function Pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Ye=null,We={},m={},p=new WeakMap,_=[],M=null,b=!1,y=null,x=null,R=null,E=null,w=null,ee=null,A=null,z=new Le(0,0,0),te=0,I=!1,F=null,Z=null,B=null,de=null,D=null,Me.set(0,0,t.canvas.width,t.canvas.height),Ae.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:Ue,disable:gt,bindFramebuffer:it,drawBuffers:et,useProgram:we,setBlending:st,setMaterial:Fe,setFlipSided:ot,setCullFace:Pe,setLineWidth:ft,setPolygonOffset:ke,setScissorTest:O,activeTexture:T,bindTexture:S,unbindTexture:C,compressedTexImage2D:J,compressedTexImage3D:W,texImage2D:De,texImage3D:je,updateUBOMapping:lt,uniformBlockBinding:xt,texStorage2D:at,texStorage3D:Re,texSubImage2D:j,texSubImage3D:_e,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:mt,viewport:Ve,reset:Pt}}function Iu(t,i,s,o){let a=g_(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function g_(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function y_(t,i,s,o,a,l,c){let h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ie,f=new WeakMap,m,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function M(T,S){return _?new OffscreenCanvas(T,S):po("canvas")}function b(T,S,C){let J=1,W=O(T);if(W.width>C||W.height>C)J=C/Math.max(W.width,W.height);if(J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let j=Math.floor(J*W.width),_e=Math.floor(J*W.height);if(m===void 0)m=M(j,_e);let pe=S?M(j,_e):m;return pe.width=j,pe.height=_e,pe.getContext("2d").drawImage(T,0,0,j,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+j+"x"+_e+")."),pe}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+").");return T}return T}function y(T){return T.generateMipmaps}function x(T){t.generateMipmap(T)}function R(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(T,S,C,J,W=!1){if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=S;if(S===t.RED){if(C===t.FLOAT)j=t.R32F;if(C===t.HALF_FLOAT)j=t.R16F;if(C===t.UNSIGNED_BYTE)j=t.R8}if(S===t.RED_INTEGER){if(C===t.UNSIGNED_BYTE)j=t.R8UI;if(C===t.UNSIGNED_SHORT)j=t.R16UI;if(C===t.UNSIGNED_INT)j=t.R32UI;if(C===t.BYTE)j=t.R8I;if(C===t.SHORT)j=t.R16I;if(C===t.INT)j=t.R32I}if(S===t.RG){if(C===t.FLOAT)j=t.RG32F;if(C===t.HALF_FLOAT)j=t.RG16F;if(C===t.UNSIGNED_BYTE)j=t.RG8}if(S===t.RG_INTEGER){if(C===t.UNSIGNED_BYTE)j=t.RG8UI;if(C===t.UNSIGNED_SHORT)j=t.RG16UI;if(C===t.UNSIGNED_INT)j=t.RG32UI;if(C===t.BYTE)j=t.RG8I;if(C===t.SHORT)j=t.RG16I;if(C===t.INT)j=t.RG32I}if(S===t.RGB_INTEGER){if(C===t.UNSIGNED_BYTE)j=t.RGB8UI;if(C===t.UNSIGNED_SHORT)j=t.RGB16UI;if(C===t.UNSIGNED_INT)j=t.RGB32UI;if(C===t.BYTE)j=t.RGB8I;if(C===t.SHORT)j=t.RGB16I;if(C===t.INT)j=t.RGB32I}if(S===t.RGBA_INTEGER){if(C===t.UNSIGNED_BYTE)j=t.RGBA8UI;if(C===t.UNSIGNED_SHORT)j=t.RGBA16UI;if(C===t.UNSIGNED_INT)j=t.RGBA32UI;if(C===t.BYTE)j=t.RGBA8I;if(C===t.SHORT)j=t.RGBA16I;if(C===t.INT)j=t.RGBA32I}if(S===t.RGB){if(C===t.UNSIGNED_INT_5_9_9_9_REV)j=t.RGB9_E5}if(S===t.RGBA){let _e=W?"linear":Ht.getTransfer(J);if(C===t.FLOAT)j=t.RGBA32F;if(C===t.HALF_FLOAT)j=t.RGBA16F;if(C===t.UNSIGNED_BYTE)j=_e==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(C===t.UNSIGNED_SHORT_4_4_4_4)j=t.RGBA4;if(C===t.UNSIGNED_SHORT_5_5_5_1)j=t.RGB5_A1}if(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)i.get("EXT_color_buffer_float");return j}function w(T,S){let C;if(T){if(S===null||S===1014||S===1020)C=t.DEPTH24_STENCIL8;else if(S===1015)C=t.DEPTH32F_STENCIL8;else if(S===1012)C=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===1014||S===1020)C=t.DEPTH_COMPONENT24;else if(S===1015)C=t.DEPTH_COMPONENT32F;else if(S===1012)C=t.DEPTH_COMPONENT16;return C}function ee(T,S){if(y(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006)return Math.log2(Math.max(S.width,S.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return S.mipmaps.length;else return 1}function A(T){let S=T.target;if(S.removeEventListener("dispose",A),te(S),S.isVideoTexture)f.delete(S)}function z(T){let S=T.target;S.removeEventListener("dispose",z),F(S)}function te(T){let S=o.get(T);if(S.__webglInit===void 0)return;let C=T.source,J=p.get(C);if(J){let W=J[S.__cacheKey];if(W.usedTimes--,W.usedTimes===0)I(T);if(Object.keys(J).length===0)p.delete(C)}o.remove(T)}function I(T){let S=o.get(T);t.deleteTexture(S.__webglTexture);let C=T.source,J=p.get(C);delete J[S.__cacheKey],c.memory.textures--}function F(T){let S=o.get(T);if(T.depthTexture)T.depthTexture.dispose(),o.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let W=0;W<S.__webglFramebuffer[J].length;W++)t.deleteFramebuffer(S.__webglFramebuffer[J][W]);else t.deleteFramebuffer(S.__webglFramebuffer[J]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)t.deleteFramebuffer(S.__webglFramebuffer[J]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let J=0;J<S.__webglColorRenderbuffer.length;J++)if(S.__webglColorRenderbuffer[J])t.deleteRenderbuffer(S.__webglColorRenderbuffer[J])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let C=T.textures;for(let J=0,W=C.length;J<W;J++){let j=o.get(C[J]);if(j.__webglTexture)t.deleteTexture(j.__webglTexture),c.memory.textures--;o.remove(C[J])}o.remove(T)}let Z=0;function B(){Z=0}function de(){let T=Z;if(T>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures);return Z+=1,T}function D(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function ue(T,S){let C=o.get(T);if(T.isVideoTexture)ft(T);if(T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(C,T,S);return}}s.bindTexture(t.TEXTURE_2D,C.__webglTexture,t.TEXTURE0+S)}function K(T,S){let C=o.get(T);if(T.version>0&&C.__version!==T.version){Ae(C,T,S);return}s.bindTexture(t.TEXTURE_2D_ARRAY,C.__webglTexture,t.TEXTURE0+S)}function ye(T,S){let C=o.get(T);if(T.version>0&&C.__version!==T.version){Ae(C,T,S);return}s.bindTexture(t.TEXTURE_3D,C.__webglTexture,t.TEXTURE0+S)}function le(T,S){let C=o.get(T);if(T.version>0&&C.__version!==T.version){Ge(C,T,S);return}s.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+S)}let Ye={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},We={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},nt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function _t(T,S){if(S.type===1015&&i.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(T,t.TEXTURE_WRAP_S,Ye[S.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Ye[S.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,Ye[S.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,We[S.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,We[S.minFilter]),S.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,nt[S.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||o.get(S).__currentAnisotropy){let C=i.get("EXT_texture_filter_anisotropic");t.texParameterf(T,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),o.get(S).__currentAnisotropy=S.anisotropy}}}function Me(T,S){let C=!1;if(T.__webglInit===void 0)T.__webglInit=!0,S.addEventListener("dispose",A);let J=S.source,W=p.get(J);if(W===void 0)W={},p.set(J,W);let j=D(S);if(j!==T.__cacheKey){if(W[j]===void 0)W[j]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,C=!0;W[j].usedTimes++;let _e=W[T.__cacheKey];if(_e!==void 0){if(W[T.__cacheKey].usedTimes--,_e.usedTimes===0)I(S)}T.__cacheKey=j,T.__webglTexture=W[j].texture}return C}function Ae(T,S,C){let J=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)J=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)J=t.TEXTURE_3D;let W=Me(T,S),j=S.source;s.bindTexture(J,T.__webglTexture,t.TEXTURE0+C);let _e=o.get(j);if(j.version!==_e.__version||W===!0){s.activeTexture(t.TEXTURE0+C);let pe=Ht.getPrimaries(Ht.workingColorSpace),be=S.colorSpace===""?null:Ht.getPrimaries(S.colorSpace),at=S.colorSpace===""||pe===be?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Re=b(S.image,!1,a.maxTextureSize);Re=ke(S,Re);let De=l.convert(S.format,S.colorSpace),je=l.convert(S.type),mt=E(S.internalFormat,De,je,S.colorSpace,S.isVideoTexture);_t(J,S);let Ve,lt=S.mipmaps,xt=S.isVideoTexture!==!0,Pt=_e.__version===void 0||W===!0,q=j.dataReady,Ce=ee(S,Re);if(S.isDepthTexture){if(mt=w(S.format===1027,S.type),Pt)if(xt)s.texStorage2D(t.TEXTURE_2D,1,mt,Re.width,Re.height);else s.texImage2D(t.TEXTURE_2D,0,mt,Re.width,Re.height,0,De,je,null)}else if(S.isDataTexture)if(lt.length>0){if(xt&&Pt)s.texStorage2D(t.TEXTURE_2D,Ce,mt,lt[0].width,lt[0].height);for(let xe=0,Ee=lt.length;xe<Ee;xe++)if(Ve=lt[xe],xt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,Ve.width,Ve.height,De,je,Ve.data)}else s.texImage2D(t.TEXTURE_2D,xe,mt,Ve.width,Ve.height,0,De,je,Ve.data);S.generateMipmaps=!1}else if(xt){if(Pt)s.texStorage2D(t.TEXTURE_2D,Ce,mt,Re.width,Re.height);if(q)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Re.width,Re.height,De,je,Re.data)}else s.texImage2D(t.TEXTURE_2D,0,mt,Re.width,Re.height,0,De,je,Re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(xt&&Pt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,mt,lt[0].width,lt[0].height,Re.depth);for(let xe=0,Ee=lt.length;xe<Ee;xe++)if(Ve=lt[xe],S.format!==1023)if(De!==null)if(xt){if(q)if(S.layerUpdates.size>0){let Xe=Iu(Ve.width,Ve.height,S.format,S.type);for(let ze of S.layerUpdates){let tt=Ve.data.subarray(ze*Xe/Ve.data.BYTES_PER_ELEMENT,(ze+1)*Xe/Ve.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,ze,Ve.width,Ve.height,1,De,tt)}S.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Ve.width,Ve.height,Re.depth,De,Ve.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,mt,Ve.width,Ve.height,Re.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xt){if(q)s.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Ve.width,Ve.height,Re.depth,De,je,Ve.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,xe,mt,Ve.width,Ve.height,Re.depth,0,De,je,Ve.data)}else{if(xt&&Pt)s.texStorage2D(t.TEXTURE_2D,Ce,mt,lt[0].width,lt[0].height);for(let xe=0,Ee=lt.length;xe<Ee;xe++)if(Ve=lt[xe],S.format!==1023)if(De!==null)if(xt){if(q)s.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,Ve.width,Ve.height,De,Ve.data)}else s.compressedTexImage2D(t.TEXTURE_2D,xe,mt,Ve.width,Ve.height,0,Ve.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,Ve.width,Ve.height,De,je,Ve.data)}else s.texImage2D(t.TEXTURE_2D,xe,mt,Ve.width,Ve.height,0,De,je,Ve.data)}else if(S.isDataArrayTexture)if(xt){if(Pt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,mt,Re.width,Re.height,Re.depth);if(q)if(S.layerUpdates.size>0){let xe=Iu(Re.width,Re.height,S.format,S.type);for(let Ee of S.layerUpdates){let Xe=Re.data.subarray(Ee*xe/Re.data.BYTES_PER_ELEMENT,(Ee+1)*xe/Re.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ee,Re.width,Re.height,1,De,je,Xe)}S.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,De,je,Re.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,mt,Re.width,Re.height,Re.depth,0,De,je,Re.data);else if(S.isData3DTexture)if(xt){if(Pt)s.texStorage3D(t.TEXTURE_3D,Ce,mt,Re.width,Re.height,Re.depth);if(q)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,De,je,Re.data)}else s.texImage3D(t.TEXTURE_3D,0,mt,Re.width,Re.height,Re.depth,0,De,je,Re.data);else if(S.isFramebufferTexture){if(Pt)if(xt)s.texStorage2D(t.TEXTURE_2D,Ce,mt,Re.width,Re.height);else{let xe=Re.width,Ee=Re.height;for(let Xe=0;Xe<Ce;Xe++)s.texImage2D(t.TEXTURE_2D,Xe,mt,xe,Ee,0,De,je,null),xe>>=1,Ee>>=1}}else if(lt.length>0){if(xt&&Pt){let xe=O(lt[0]);s.texStorage2D(t.TEXTURE_2D,Ce,mt,xe.width,xe.height)}for(let xe=0,Ee=lt.length;xe<Ee;xe++)if(Ve=lt[xe],xt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,De,je,Ve)}else s.texImage2D(t.TEXTURE_2D,xe,mt,De,je,Ve);S.generateMipmaps=!1}else if(xt){if(Pt){let xe=O(Re);s.texStorage2D(t.TEXTURE_2D,Ce,mt,xe.width,xe.height)}if(q)s.texSubImage2D(t.TEXTURE_2D,0,0,0,De,je,Re)}else s.texImage2D(t.TEXTURE_2D,0,mt,De,je,Re);if(y(S))x(J);if(_e.__version=j.version,S.onUpdate)S.onUpdate(S)}T.__version=S.version}function Ge(T,S,C){if(S.image.length!==6)return;let J=Me(T,S),W=S.source;s.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+C);let j=o.get(W);if(W.version!==j.__version||J===!0){s.activeTexture(t.TEXTURE0+C);let _e=Ht.getPrimaries(Ht.workingColorSpace),pe=S.colorSpace===""?null:Ht.getPrimaries(S.colorSpace),be=S.colorSpace===""||_e===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,De=[];for(let Ee=0;Ee<6;Ee++){if(!at&&!Re)De[Ee]=b(S.image[Ee],!0,a.maxCubemapSize);else De[Ee]=Re?S.image[Ee].image:S.image[Ee];De[Ee]=ke(S,De[Ee])}let je=De[0],mt=l.convert(S.format,S.colorSpace),Ve=l.convert(S.type),lt=E(S.internalFormat,mt,Ve,S.colorSpace),xt=S.isVideoTexture!==!0,Pt=j.__version===void 0||J===!0,q=W.dataReady,Ce=ee(S,je);_t(t.TEXTURE_CUBE_MAP,S);let xe;if(at){if(xt&&Pt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,lt,je.width,je.height);for(let Ee=0;Ee<6;Ee++){xe=De[Ee].mipmaps;for(let Xe=0;Xe<xe.length;Xe++){let ze=xe[Xe];if(S.format!==1023)if(mt!==null)if(xt){if(q)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,0,0,ze.width,ze.height,mt,ze.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,lt,ze.width,ze.height,0,ze.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(xt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,0,0,ze.width,ze.height,mt,Ve,ze.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe,lt,ze.width,ze.height,0,mt,Ve,ze.data)}}}else{if(xe=S.mipmaps,xt&&Pt){if(xe.length>0)Ce++;let Ee=O(De[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,lt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Re){if(xt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,De[Ee].width,De[Ee].height,mt,Ve,De[Ee].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,lt,De[Ee].width,De[Ee].height,0,mt,Ve,De[Ee].data);for(let Xe=0;Xe<xe.length;Xe++){let tt=xe[Xe].image[Ee].image;if(xt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,0,0,tt.width,tt.height,mt,Ve,tt.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,lt,tt.width,tt.height,0,mt,Ve,tt.data)}}else{if(xt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,mt,Ve,De[Ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,lt,mt,Ve,De[Ee]);for(let Xe=0;Xe<xe.length;Xe++){let ze=xe[Xe];if(xt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,0,0,mt,Ve,ze.image[Ee])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe+1,lt,mt,Ve,ze.image[Ee])}}}if(y(S))x(t.TEXTURE_CUBE_MAP);if(j.__version=W.version,S.onUpdate)S.onUpdate(S)}T.__version=S.version}function Je(T,S,C,J,W,j){let _e=l.convert(C.format,C.colorSpace),pe=l.convert(C.type),be=E(C.internalFormat,_e,pe,C.colorSpace),at=o.get(S),Re=o.get(C);if(Re.__renderTarget=S,!at.__hasExternalTextures){let De=Math.max(1,S.width>>j),je=Math.max(1,S.height>>j);if(W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY)s.texImage3D(W,j,be,De,je,S.depth,0,_e,pe,null);else s.texImage2D(W,j,be,De,je,0,_e,pe,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,T),Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,W,Re.__webglTexture,0,ot(S));else if(W===t.TEXTURE_2D||W>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,J,W,Re.__webglTexture,j);s.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(T,S,C){if(t.bindRenderbuffer(t.RENDERBUFFER,T),S.depthBuffer){let J=S.depthTexture,W=J&&J.isDepthTexture?J.type:null,j=w(S.stencilBuffer,W),_e=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=ot(S);if(Pe(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,j,S.width,S.height);else if(C)t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,j,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,j,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,T)}else{let J=S.textures;for(let W=0;W<J.length;W++){let j=J[W],_e=l.convert(j.format,j.colorSpace),pe=l.convert(j.type),be=E(j.internalFormat,_e,pe,j.colorSpace),at=ot(S);if(C&&Pe(S)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,at,be,S.width,S.height);else if(Pe(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,at,be,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,be,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function gt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=o.get(S.depthTexture);if(J.__renderTarget=S,!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0;ue(S.depthTexture,0);let W=J.__webglTexture,j=ot(S);if(S.depthTexture.format===1026)if(Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0);else if(S.depthTexture.format===1027)if(Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0);else throw Error("Unknown depthTexture format")}function it(T){let S=o.get(T),C=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(J){let W=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",W)};J.addEventListener("dispose",W),S.__depthDisposeCallback=W}S.__boundDepthTexture=J}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(C)throw Error("target.depthTexture not supported in Cube render targets");gt(S.__webglFramebuffer,T)}else if(C){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=t.createRenderbuffer(),Ue(S.__webglDepthbuffer[J],T,!1);else{let W=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,j),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,j)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Ue(S.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,W)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function et(T,S,C){let J=o.get(T);if(S!==void 0)Je(J.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(C!==void 0)it(T)}function we(T){let S=T.texture,C=o.get(T),J=o.get(S);T.addEventListener("dispose",z);let W=T.textures,j=T.isWebGLCubeRenderTarget===!0,_e=W.length>1;if(!_e){if(J.__webglTexture===void 0)J.__webglTexture=t.createTexture();J.__version=S.version,c.memory.textures++}if(j){C.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){C.__webglFramebuffer[pe]=[];for(let be=0;be<S.mipmaps.length;be++)C.__webglFramebuffer[pe][be]=t.createFramebuffer()}else C.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){C.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)C.__webglFramebuffer[pe]=t.createFramebuffer()}else C.__webglFramebuffer=t.createFramebuffer();if(_e)for(let pe=0,be=W.length;pe<be;pe++){let at=o.get(W[pe]);if(at.__webglTexture===void 0)at.__webglTexture=t.createTexture(),c.memory.textures++}if(T.samples>0&&Pe(T)===!1){C.__webglMultisampledFramebuffer=t.createFramebuffer(),C.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let pe=0;pe<W.length;pe++){let be=W[pe];C.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,C.__webglColorRenderbuffer[pe]);let at=l.convert(be.format,be.colorSpace),Re=l.convert(be.type),De=E(be.internalFormat,at,Re,be.colorSpace,T.isXRRenderTarget===!0),je=ot(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,je,De,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,C.__webglColorRenderbuffer[pe])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)C.__webglDepthRenderbuffer=t.createRenderbuffer(),Ue(C.__webglDepthRenderbuffer,T,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(j){s.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),_t(t.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)Je(C.__webglFramebuffer[pe][be],T,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else Je(C.__webglFramebuffer[pe],T,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);if(y(S))x(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(_e){for(let pe=0,be=W.length;pe<be;pe++){let at=W[pe],Re=o.get(at);if(s.bindTexture(t.TEXTURE_2D,Re.__webglTexture),_t(t.TEXTURE_2D,at),Je(C.__webglFramebuffer,T,at,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,0),y(at))x(t.TEXTURE_2D)}s.unbindTexture()}else{let pe=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)pe=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(pe,J.__webglTexture),_t(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)Je(C.__webglFramebuffer[be],T,S,t.COLOR_ATTACHMENT0,pe,be);else Je(C.__webglFramebuffer,T,S,t.COLOR_ATTACHMENT0,pe,0);if(y(S))x(pe);s.unbindTexture()}if(T.depthBuffer)it(T)}function Ne(T){let S=T.textures;for(let C=0,J=S.length;C<J;C++){let W=S[C];if(y(W)){let j=R(T),_e=o.get(W).__webglTexture;s.bindTexture(j,_e),x(j),s.unbindTexture()}}}let G=[],st=[];function Fe(T){if(T.samples>0){if(Pe(T)===!1){let{textures:S,width:C,height:J}=T,W=t.COLOR_BUFFER_BIT,j=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=o.get(T),pe=S.length>1;if(pe)for(let be=0;be<S.length;be++)s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<S.length;be++){if(T.resolveDepthBuffer){if(T.depthBuffer)W|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)W|=t.STENCIL_BUFFER_BIT}if(pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let at=o.get(S[be]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,at,0)}if(t.blitFramebuffer(0,0,C,J,0,0,C,J,W,t.NEAREST),u===!0){if(G.length=0,st.length=0,G.push(t.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1)G.push(j),st.push(j),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,st);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,G)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<S.length;be++){s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let at=o.get(S[be]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.TEXTURE_2D,at,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&u){let S=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function ot(T){return Math.min(a.maxSamples,T.samples)}function Pe(T){let S=o.get(T);return T.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(T){let S=c.render.frame;if(f.get(T)!==S)f.set(T,S),T.update()}function ke(T,S){let{colorSpace:C,format:J,type:W}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return S;if(C!=="srgb-linear"&&C!=="")if(Ht.getTransfer(C)==="srgb"){if(J!==1023||W!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",C);return S}function O(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)d.width=T.displayWidth,d.height=T.displayHeight;else d.width=T.width,d.height=T.height;return d}this.allocateTextureUnit=de,this.resetTextureUnits=B,this.setTexture2D=ue,this.setTexture2DArray=K,this.setTexture3D=ye,this.setTextureCube=le,this.rebindTextures=et,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Pe}function __(t,i){function s(o,a=""){let l,c=Ht.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class Dd extends gn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Nt extends Gt{constructor(){super();this.isGroup=!0,this.type="Group"}}var x_={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let M of t.hand.values()){let b=i.getJointPose(M,s),y=this._getHandJoint(u,M);if(b!==null)y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius;y.visible=b!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],m=d.position.distanceTo(f.position),p=0.02,_=0.005;if(u.inputState.pinching&&m>p+_)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=p-_)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(x_)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Nt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`;class Nd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new hn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new mi({vertexShader:M_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new re(new un(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Od extends Ps{constructor(t,i){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,f=null,m=null,p=null,_=null,M=new Nd,b=i.getContextAttributes(),y=null,x=null,R=[],E=[],w=new Ie,ee=null,A=new gn;A.viewport=new Wt;let z=new gn;z.viewport=new Wt;let te=[A,z],I=new Dd,F=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Me){let Ae=R[Me];if(Ae===void 0)Ae=new Da,R[Me]=Ae;return Ae.getTargetRaySpace()},this.getControllerGrip=function(Me){let Ae=R[Me];if(Ae===void 0)Ae=new Da,R[Me]=Ae;return Ae.getGripSpace()},this.getHand=function(Me){let Ae=R[Me];if(Ae===void 0)Ae=new Da,R[Me]=Ae;return Ae.getHandSpace()};function B(Me){let Ae=E.indexOf(Me.inputSource);if(Ae===-1)return;let Ge=R[Ae];if(Ge!==void 0)Ge.update(Me.inputSource,Me.frame,u||l),Ge.dispatchEvent({type:Me.type,data:Me.inputSource})}function de(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",de),o.removeEventListener("inputsourceschange",D);for(let Me=0;Me<R.length;Me++){let Ae=E[Me];if(Ae===null)continue;E[Me]=null,R[Me].disconnect(Ae)}F=null,Z=null,M.reset(),t.setRenderTarget(y),p=null,m=null,f=null,o=null,x=null,_t.stop(),s.isPresenting=!1,t.setPixelRatio(ee),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Me){if(a=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Me){if(c=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(Me){u=Me},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(Me){if(o=Me,o!==null){if(y=t.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",de),o.addEventListener("inputsourceschange",D),b.xrCompatible!==!0)await i.makeXRCompatible();if(ee=t.getPixelRatio(),t.getSize(w),o.renderState.layers===void 0){let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(o,i,Ae),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ss(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}else{let Ae=null,Ge=null,Je=null;if(b.depth)Je=b.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=b.stencil?1027:1026,Ge=b.stencil?1020:1014;let Ue={colorFormat:i.RGBA8,depthFormat:Je,scaleFactor:a};f=new XRWebGLBinding(o,i),m=f.createProjectionLayer(Ue),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new ss(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Ic(m.textureWidth,m.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),_t.setContext(o),_t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function D(Me){for(let Ae=0;Ae<Me.removed.length;Ae++){let Ge=Me.removed[Ae],Je=E.indexOf(Ge);if(Je>=0)E[Je]=null,R[Je].disconnect(Ge)}for(let Ae=0;Ae<Me.added.length;Ae++){let Ge=Me.added[Ae],Je=E.indexOf(Ge);if(Je===-1){for(let gt=0;gt<R.length;gt++)if(gt>=E.length){E.push(Ge),Je=gt;break}else if(E[gt]===null){E[gt]=Ge,Je=gt;break}if(Je===-1)break}let Ue=R[Je];if(Ue)Ue.connect(Ge)}}let ue=new H,K=new H;function ye(Me,Ae,Ge){ue.setFromMatrixPosition(Ae.matrixWorld),K.setFromMatrixPosition(Ge.matrixWorld);let Je=ue.distanceTo(K),Ue=Ae.projectionMatrix.elements,gt=Ge.projectionMatrix.elements,it=Ue[14]/(Ue[10]-1),et=Ue[14]/(Ue[10]+1),we=(Ue[9]+1)/Ue[5],Ne=(Ue[9]-1)/Ue[5],G=(Ue[8]-1)/Ue[0],st=(gt[8]+1)/gt[0],Fe=it*G,ot=it*st,Pe=Je/(-G+st),ft=Pe*-G;if(Ae.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.translateX(ft),Me.translateZ(Pe),Me.matrixWorld.compose(Me.position,Me.quaternion,Me.scale),Me.matrixWorldInverse.copy(Me.matrixWorld).invert(),Ue[10]===-1)Me.projectionMatrix.copy(Ae.projectionMatrix),Me.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{let ke=it+Pe,O=et+Pe,T=Fe-ft,S=ot+(Je-ft),C=we*et/O*ke,J=Ne*et/O*ke;Me.projectionMatrix.makePerspective(T,S,C,J,ke,O),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert()}}function le(Me,Ae){if(Ae===null)Me.matrixWorld.copy(Me.matrix);else Me.matrixWorld.multiplyMatrices(Ae.matrixWorld,Me.matrix);Me.matrixWorldInverse.copy(Me.matrixWorld).invert()}this.updateCamera=function(Me){if(o===null)return;let{near:Ae,far:Ge}=Me;if(M.texture!==null){if(M.depthNear>0)Ae=M.depthNear;if(M.depthFar>0)Ge=M.depthFar}if(I.near=z.near=A.near=Ae,I.far=z.far=A.far=Ge,F!==I.near||Z!==I.far)o.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,Z=I.far;A.layers.mask=Me.layers.mask|2,z.layers.mask=Me.layers.mask|4,I.layers.mask=A.layers.mask|z.layers.mask;let Je=Me.parent,Ue=I.cameras;le(I,Je);for(let gt=0;gt<Ue.length;gt++)le(Ue[gt],Je);if(Ue.length===2)ye(I,A,z);else I.projectionMatrix.copy(A.projectionMatrix);Ye(Me,I,Je)};function Ye(Me,Ae,Ge){if(Ge===null)Me.matrix.copy(Ae.matrixWorld);else Me.matrix.copy(Ge.matrixWorld),Me.matrix.invert(),Me.matrix.multiply(Ae.matrixWorld);if(Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.updateMatrixWorld(!0),Me.projectionMatrix.copy(Ae.projectionMatrix),Me.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),Me.isPerspectiveCamera)Me.fov=mr*2*Math.atan(1/Me.projectionMatrix.elements[5]),Me.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(m===null&&p===null)return;return h},this.setFoveation=function(Me){if(h=Me,m!==null)m.fixedFoveation=Me;if(p!==null&&p.fixedFoveation!==void 0)p.fixedFoveation=Me},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(I)};let We=null;function nt(Me,Ae){if(d=Ae.getViewerPose(u||l),_=Ae,d!==null){let Ge=d.views;if(p!==null)t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x);let Je=!1;if(Ge.length!==I.cameras.length)I.cameras.length=0,Je=!0;for(let gt=0;gt<Ge.length;gt++){let it=Ge[gt],et=null;if(p!==null)et=p.getViewport(it);else{let Ne=f.getViewSubImage(m,it);if(et=Ne.viewport,gt===0)t.setRenderTargetTextures(x,Ne.colorTexture,m.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(x)}let we=te[gt];if(we===void 0)we=new gn,we.layers.enable(gt),we.viewport=new Wt,te[gt]=we;if(we.matrix.fromArray(it.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(it.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(et.x,et.y,et.width,et.height),gt===0)I.matrix.copy(we.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(Je===!0)I.cameras.push(we)}let Ue=o.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let gt=f.getDepthInformation(Ge[0]);if(gt&&gt.isValid&&gt.texture)M.init(t,gt,o.renderState)}}for(let Ge=0;Ge<R.length;Ge++){let Je=E[Ge],Ue=R[Ge];if(Je!==null&&Ue!==void 0)Ue.update(Je,Ae,u||l)}if(We)We(Me,Ae);if(Ae.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:Ae});_=null}let _t=new bd;_t.setAnimationLoop(nt),this.setAnimationLoop=function(Me){We=Me},this.dispose=function(){}}}var Ss=new ri,b_=new At;function E_(t,i){function s(y,x){if(y.matrixAutoUpdate===!0)y.updateMatrix();x.value.copy(y.matrix)}function o(y,x){if(x.color.getRGB(y.fogColor.value,xd(t)),x.isFog)y.fogNear.value=x.near,y.fogFar.value=x.far;else if(x.isFogExp2)y.fogDensity.value=x.density}function a(y,x,R,E,w){if(x.isMeshBasicMaterial)l(y,x);else if(x.isMeshLambertMaterial)l(y,x);else if(x.isMeshToonMaterial)l(y,x),m(y,x);else if(x.isMeshPhongMaterial)l(y,x),f(y,x);else if(x.isMeshStandardMaterial){if(l(y,x),p(y,x),x.isMeshPhysicalMaterial)_(y,x,w)}else if(x.isMeshMatcapMaterial)l(y,x),M(y,x);else if(x.isMeshDepthMaterial)l(y,x);else if(x.isMeshDistanceMaterial)l(y,x),b(y,x);else if(x.isMeshNormalMaterial)l(y,x);else if(x.isLineBasicMaterial){if(c(y,x),x.isLineDashedMaterial)h(y,x)}else if(x.isPointsMaterial)u(y,x,R,E);else if(x.isSpriteMaterial)d(y,x);else if(x.isShadowMaterial)y.color.value.copy(x.color),y.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(y,x){if(y.opacity.value=x.opacity,x.color)y.diffuse.value.copy(x.color);if(x.emissive)y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)y.map.value=x.map,s(x.map,y.mapTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.bumpMap){if(y.bumpMap.value=x.bumpMap,s(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===1)y.bumpScale.value*=-1}if(x.normalMap){if(y.normalMap.value=x.normalMap,s(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===1)y.normalScale.value.negate()}if(x.displacementMap)y.displacementMap.value=x.displacementMap,s(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias;if(x.emissiveMap)y.emissiveMap.value=x.emissiveMap,s(x.emissiveMap,y.emissiveMapTransform);if(x.specularMap)y.specularMap.value=x.specularMap,s(x.specularMap,y.specularMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest;let R=i.get(x),{envMap:E,envMapRotation:w}=R;if(E){if(y.envMap.value=E,Ss.copy(w),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)Ss.y*=-1,Ss.z*=-1;y.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Ss)),y.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio}if(x.lightMap)y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,s(x.lightMap,y.lightMapTransform);if(x.aoMap)y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,s(x.aoMap,y.aoMapTransform)}function c(y,x){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map)y.map.value=x.map,s(x.map,y.mapTransform)}function h(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function u(y,x,R,E){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*R,y.scale.value=E*0.5,x.map)y.map.value=x.map,s(x.map,y.uvTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest}function d(y,x){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map)y.map.value=x.map,s(x.map,y.mapTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest}function f(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,0.0001)}function m(y,x){if(x.gradientMap)y.gradientMap.value=x.gradientMap}function p(y,x){if(y.metalness.value=x.metalness,x.metalnessMap)y.metalnessMap.value=x.metalnessMap,s(x.metalnessMap,y.metalnessMapTransform);if(y.roughness.value=x.roughness,x.roughnessMap)y.roughnessMap.value=x.roughnessMap,s(x.roughnessMap,y.roughnessMapTransform);if(x.envMap)y.envMapIntensity.value=x.envMapIntensity}function _(y,x,R){if(y.ior.value=x.ior,x.sheen>0){if(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)y.sheenColorMap.value=x.sheenColorMap,s(x.sheenColorMap,y.sheenColorMapTransform);if(x.sheenRoughnessMap)y.sheenRoughnessMap.value=x.sheenRoughnessMap,s(x.sheenRoughnessMap,y.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)y.clearcoatMap.value=x.clearcoatMap,s(x.clearcoatMap,y.clearcoatMapTransform);if(x.clearcoatRoughnessMap)y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,s(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(y.clearcoatNormalMap.value=x.clearcoatNormalMap,s(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)y.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)y.dispersion.value=x.dispersion;if(x.iridescence>0){if(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)y.iridescenceMap.value=x.iridescenceMap,s(x.iridescenceMap,y.iridescenceMapTransform);if(x.iridescenceThicknessMap)y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,s(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform)}if(x.transmission>0){if(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap)y.transmissionMap.value=x.transmissionMap,s(x.transmissionMap,y.transmissionMapTransform);if(y.thickness.value=x.thickness,x.thicknessMap)y.thicknessMap.value=x.thicknessMap,s(x.thicknessMap,y.thicknessMapTransform);y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)y.anisotropyMap.value=x.anisotropyMap,s(x.anisotropyMap,y.anisotropyMapTransform)}if(y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap)y.specularColorMap.value=x.specularColorMap,s(x.specularColorMap,y.specularColorMapTransform);if(x.specularIntensityMap)y.specularIntensityMap.value=x.specularIntensityMap,s(x.specularIntensityMap,y.specularIntensityMapTransform)}function M(y,x){if(x.matcap)y.matcap.value=x.matcap}function b(y,x){let R=i.get(x).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function S_(t,i,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(R,E){let w=E.program;o.uniformBlockBinding(R,w)}function d(R,E){let w=a[R.id];if(w===void 0)M(R),w=f(R),a[R.id]=w,R.addEventListener("dispose",y);let ee=E.program;o.updateUBOMapping(R,ee);let A=i.render.frame;if(l[R.id]!==A)p(R),l[R.id]=A}function f(R){let E=m();R.__bindingPointIndex=E;let w=t.createBuffer(),{__size:ee,usage:A}=R;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,ee,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,w),w}function m(){for(let R=0;R<h;R++)if(c.indexOf(R)===-1)return c.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let E=a[R.id],{uniforms:w,__cache:ee}=R;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let A=0,z=w.length;A<z;A++){let te=Array.isArray(w[A])?w[A]:[w[A]];for(let I=0,F=te.length;I<F;I++){let Z=te[I];if(_(Z,A,I,ee)===!0){let B=Z.__offset,de=Array.isArray(Z.value)?Z.value:[Z.value],D=0;for(let ue=0;ue<de.length;ue++){let K=de[ue],ye=b(K);if(typeof K==="number"||typeof K==="boolean")Z.__data[0]=K,t.bufferSubData(t.UNIFORM_BUFFER,B+D,Z.__data);else if(K.isMatrix3)Z.__data[0]=K.elements[0],Z.__data[1]=K.elements[1],Z.__data[2]=K.elements[2],Z.__data[3]=0,Z.__data[4]=K.elements[3],Z.__data[5]=K.elements[4],Z.__data[6]=K.elements[5],Z.__data[7]=0,Z.__data[8]=K.elements[6],Z.__data[9]=K.elements[7],Z.__data[10]=K.elements[8],Z.__data[11]=0;else K.toArray(Z.__data,D),D+=ye.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,B,Z.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(R,E,w,ee){let A=R.value,z=E+"_"+w;if(ee[z]===void 0){if(typeof A==="number"||typeof A==="boolean")ee[z]=A;else ee[z]=A.clone();return!0}else{let te=ee[z];if(typeof A==="number"||typeof A==="boolean"){if(te!==A)return ee[z]=A,!0}else if(te.equals(A)===!1)return te.copy(A),!0}return!1}function M(R){let E=R.uniforms,w=0,ee=16;for(let z=0,te=E.length;z<te;z++){let I=Array.isArray(E[z])?E[z]:[E[z]];for(let F=0,Z=I.length;F<Z;F++){let B=I[F],de=Array.isArray(B.value)?B.value:[B.value];for(let D=0,ue=de.length;D<ue;D++){let K=de[D],ye=b(K),le=w%ee,Ye=le%ye.boundary,We=le+Ye;if(w+=Ye,We!==0&&ee-We<ye.storage)w+=ee-We;B.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=ye.storage}}}let A=w%ee;if(A>0)w+=ee-A;return R.__size=w,R.__cache={},this}function b(R){let E={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")E.boundary=4,E.storage=4;else if(R.isVector2)E.boundary=8,E.storage=8;else if(R.isVector3||R.isColor)E.boundary=16,E.storage=12;else if(R.isVector4)E.boundary=16,E.storage=16;else if(R.isMatrix3)E.boundary=48,E.storage=48;else if(R.isMatrix4)E.boundary=64,E.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return E}function y(R){let E=R.target;E.removeEventListener("dispose",y);let w=c.indexOf(E.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(a[E.id]),delete a[E.id],delete l[E.id]}function x(){for(let R in a)t.deleteBuffer(a[R]);c=[],a={},l={}}return{bind:u,update:d,dispose:x}}class Lc{constructor(t={}){let{canvas:i=Rp(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=l;let _=new Uint32Array(4),M=new Int32Array(4),b=null,y=null,x=[],R=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let E=this,w=!1,ee=0,A=0,z=null,te=-1,I=null,F=new Wt,Z=new Wt,B=null,de=new Le(0),D=0,{width:ue,height:K}=i,ye=1,le=null,Ye=null,We=new Wt(0,0,ue,K),nt=new Wt(0,0,ue,K),_t=!1,Me=new Wa,Ae=!1,Ge=!1,Je=new At,Ue=new At,gt=new H,it=new Wt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ne(){return z===null?ye:1}let G=s;function st(L,se){return i.getContext(L,se)}try{let L={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",xe,!1),i.addEventListener("webglcontextrestored",Ee,!1),i.addEventListener("webglcontextcreationerror",Xe,!1),G===null){if(G=st("webgl2",L),G===null)if(st("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,ot,Pe,ft,ke,O,T,S,C,J,W,j,_e,pe,be,at,Re,De,je,mt,Ve,lt,xt,Pt;function q(){if(Fe=new kg(G),Fe.init(),lt=new __(G,Fe),ot=new Dg(G,Fe,t,lt),Pe=new m_(G,Fe),ot.reverseDepthBuffer&&m)Pe.buffers.depth.setReversed(!0);ft=new Wg(G),ke=new n_,O=new y_(G,Fe,Pe,ke,ot,lt,ft),T=new Og(E),S=new Bg(E),C=new $p(G),xt=new Lg(G,C),J=new zg(G,C,ft,xt),W=new Xg(G,J,C,ft),je=new Vg(G,ot,O),at=new Ng(ke),j=new t_(E,T,S,Fe,ot,xt,at),_e=new E_(E,ke),pe=new s_,be=new h_(Fe),De=new Ig(E,T,S,Pe,W,p,h),Re=new f_(E,W,ot),Pt=new S_(G,ft,ot,Pe),mt=new Fg(G,Fe,ft),Ve=new Gg(G,Fe,ft),ft.programs=j.programs,E.capabilities=ot,E.extensions=Fe,E.properties=ke,E.renderLists=pe,E.shadowMap=Re,E.state=Pe,E.info=ft}q();let Ce=new Od(E,G);this.xr=Ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(L){if(L===void 0)return;ye=L,this.setSize(ue,K,!1)},this.getSize=function(L){return L.set(ue,K)},this.setSize=function(L,se,ce=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ue=L,K=se,i.width=Math.floor(L*ye),i.height=Math.floor(se*ye),ce===!0)i.style.width=L+"px",i.style.height=se+"px";this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(ue*ye,K*ye).floor()},this.setDrawingBufferSize=function(L,se,ce){ue=L,K=se,ye=ce,i.width=Math.floor(L*ce),i.height=Math.floor(se*ce),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(We)},this.setViewport=function(L,se,ce,he){if(L.isVector4)We.set(L.x,L.y,L.z,L.w);else We.set(L,se,ce,he);Pe.viewport(F.copy(We).multiplyScalar(ye).round())},this.getScissor=function(L){return L.copy(nt)},this.setScissor=function(L,se,ce,he){if(L.isVector4)nt.set(L.x,L.y,L.z,L.w);else nt.set(L,se,ce,he);Pe.scissor(Z.copy(nt).multiplyScalar(ye).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(L){Pe.setScissorTest(_t=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){Ye=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(L=!0,se=!0,ce=!0){let he=0;if(L){let ne=!1;if(z!==null){let Oe=z.texture.format;ne=Oe===1033||Oe===1031||Oe===1029}if(ne){let Oe=z.texture.type,Ke=Oe===1009||Oe===1014||Oe===1012||Oe===1020||Oe===1017||Oe===1018,ct=De.getClearColor(),ht=De.getClearAlpha(),{r:Ze,g:wt,b:pt}=ct;if(Ke)_[0]=Ze,_[1]=wt,_[2]=pt,_[3]=ht,G.clearBufferuiv(G.COLOR,0,_);else M[0]=Ze,M[1]=wt,M[2]=pt,M[3]=ht,G.clearBufferiv(G.COLOR,0,M)}else he|=G.COLOR_BUFFER_BIT}if(se)he|=G.DEPTH_BUFFER_BIT;if(ce)he|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);G.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xe,!1),i.removeEventListener("webglcontextrestored",Ee,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),pe.dispose(),be.dispose(),ke.dispose(),T.dispose(),S.dispose(),W.dispose(),xt.dispose(),Pt.dispose(),j.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",en),Ce.removeEventListener("sessionend",an),ci.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=ft.autoReset,se=Re.enabled,ce=Re.autoUpdate,he=Re.needsUpdate,ne=Re.type;q(),ft.autoReset=L,Re.enabled=se,Re.autoUpdate=ce,Re.needsUpdate=he,Re.type=ne}function Xe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ze(L){let se=L.target;se.removeEventListener("dispose",ze),tt(se)}function tt(L){dt(L),ke.remove(L)}function dt(L){let se=ke.get(L).programs;if(se!==void 0){if(se.forEach(function(ce){j.releaseProgram(ce)}),L.isShaderMaterial)j.releaseShaderCache(L)}}this.renderBufferDirect=function(L,se,ce,he,ne,Oe){if(se===null)se=et;let Ke=ne.isMesh&&ne.matrixWorld.determinant()<0,ct=cl(L,se,ce,he,ne);Pe.setMaterial(he,Ke);let ht=ce.index,Ze=1;if(he.wireframe===!0){if(ht=J.getWireframeAttribute(ce),ht===void 0)return;Ze=2}let wt=ce.drawRange,pt=ce.attributes.position,It=wt.start*Ze,Ct=(wt.start+wt.count)*Ze;if(Oe!==null)It=Math.max(It,Oe.start*Ze),Ct=Math.min(Ct,(Oe.start+Oe.count)*Ze);if(ht!==null)It=Math.max(It,0),Ct=Math.min(Ct,ht.count);else if(pt!==void 0&&pt!==null)It=Math.max(It,0),Ct=Math.min(Ct,pt.count);let Zt=Ct-It;if(Zt<0||Zt===1/0)return;xt.setup(ne,he,ct,ce,ht);let wn,zt=mt;if(ht!==null)wn=C.get(ht),zt=Ve,zt.setIndex(wn);if(ne.isMesh)if(he.wireframe===!0)Pe.setLineWidth(he.wireframeLinewidth*Ne()),zt.setMode(G.LINES);else zt.setMode(G.TRIANGLES);else if(ne.isLine){let yt=he.linewidth;if(yt===void 0)yt=1;if(Pe.setLineWidth(yt*Ne()),ne.isLineSegments)zt.setMode(G.LINES);else if(ne.isLineLoop)zt.setMode(G.LINE_LOOP);else zt.setMode(G.LINE_STRIP)}else if(ne.isPoints)zt.setMode(G.POINTS);else if(ne.isSprite)zt.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)zt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(!Fe.get("WEBGL_multi_draw")){let{_multiDrawStarts:yt,_multiDrawCounts:Qn,_multiDrawCount:Dt}=ne,dn=ht?C.get(ht).bytesPerElement:1,Ti=ke.get(he).currentProgram.getUniforms();for(let Rn=0;Rn<Dt;Rn++)Ti.setValue(G,"_gl_DrawID",Rn),zt.render(yt[Rn]/dn,Qn[Rn])}else zt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)zt.renderInstances(It,Zt,ne.count);else if(ce.isInstancedBufferGeometry){let yt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Qn=Math.min(ce.instanceCount,yt);zt.renderInstances(It,Zt,Qn)}else zt.render(It,Zt)};function Rt(L,se,ce){if(L.transparent===!0&&L.side===2&&L.forceSinglePass===!1)L.side=1,L.needsUpdate=!0,ms(L,se,ce),L.side=0,L.needsUpdate=!0,ms(L,se,ce),L.side=2;else ms(L,se,ce)}this.compile=function(L,se,ce=null){if(ce===null)ce=L;if(y=be.get(ce),y.init(se),R.push(y),ce.traverseVisible(function(ne){if(ne.isLight&&ne.layers.test(se.layers)){if(y.pushLight(ne),ne.castShadow)y.pushShadow(ne)}}),L!==ce)L.traverseVisible(function(ne){if(ne.isLight&&ne.layers.test(se.layers)){if(y.pushLight(ne),ne.castShadow)y.pushShadow(ne)}});y.setupLights();let he=new Set;return L.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Oe=ne.material;if(Oe)if(Array.isArray(Oe))for(let Ke=0;Ke<Oe.length;Ke++){let ct=Oe[Ke];Rt(ct,ce,ne),he.add(ct)}else Rt(Oe,ce,ne),he.add(Oe)}),R.pop(),y=null,he},this.compileAsync=function(L,se,ce=null){let he=this.compile(L,se,ce);return new Promise((ne)=>{function Oe(){if(he.forEach(function(Ke){if(ke.get(Ke).currentProgram.isReady())he.delete(Ke)}),he.size===0){ne(L);return}setTimeout(Oe,10)}if(Fe.get("KHR_parallel_shader_compile")!==null)Oe();else setTimeout(Oe,10)})};let St=null;function tn(L){if(St)St(L)}function en(){ci.stop()}function an(){ci.start()}let ci=new bd;if(ci.setAnimationLoop(tn),typeof self<"u")ci.setContext(self);this.setAnimationLoop=function(L){St=L,Ce.setAnimationLoop(L),L===null?ci.stop():ci.start()},Ce.addEventListener("sessionstart",en),Ce.addEventListener("sessionend",an),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(se.parent===null&&se.matrixWorldAutoUpdate===!0)se.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(se);se=Ce.getCamera()}if(L.isScene===!0)L.onBeforeRender(E,L,se,z);if(y=be.get(L,R.length),y.init(se),R.push(y),Ue.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Me.setFromProjectionMatrix(Ue),Ge=this.localClippingEnabled,Ae=at.init(this.clippingPlanes,Ge),b=pe.get(L,x.length),b.init(),x.push(b),Ce.enabled===!0&&Ce.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();if(Oe!==null)ds(Oe,se,-1/0,E.sortObjects)}if(ds(L,se,0,E.sortObjects),b.finish(),E.sortObjects===!0)b.sort(le,Ye);if(we=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,we)De.addToRenderList(b,L);if(this.info.render.frame++,Ae===!0)at.beginShadows();let ce=y.state.shadowsArray;if(Re.render(ce,L,se),Ae===!0)at.endShadows();if(this.info.autoReset===!0)this.info.reset();let he=b.opaque,ne=b.transmissive;if(y.setupLights(),se.isArrayCamera){let Oe=se.cameras;if(ne.length>0)for(let Ke=0,ct=Oe.length;Ke<ct;Ke++){let ht=Oe[Ke];ps(he,ne,L,ht)}if(we)De.render(L);for(let Ke=0,ct=Oe.length;Ke<ct;Ke++){let ht=Oe[Ke];fs(b,L,ht,ht.viewport)}}else{if(ne.length>0)ps(he,ne,L,se);if(we)De.render(L);fs(b,L,se)}if(z!==null)O.updateMultisampleRenderTarget(z),O.updateRenderTargetMipmap(z);if(L.isScene===!0)L.onAfterRender(E,L,se);if(xt.resetDefaultState(),te=-1,I=null,R.pop(),R.length>0){if(y=R[R.length-1],Ae===!0)at.setGlobalState(E.clippingPlanes,y.state.camera)}else y=null;if(x.pop(),x.length>0)b=x[x.length-1];else b=null};function ds(L,se,ce,he){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(se)}else if(L.isLight){if(y.pushLight(L),L.castShadow)y.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||Me.intersectsSprite(L)){if(he)it.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ue);let Ke=W.update(L),ct=L.material;if(ct.visible)b.push(L,Ke,ct,ce,it.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||Me.intersectsObject(L)){let Ke=W.update(L),ct=L.material;if(he){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();it.copy(L.boundingSphere.center)}else{if(Ke.boundingSphere===null)Ke.computeBoundingSphere();it.copy(Ke.boundingSphere.center)}it.applyMatrix4(L.matrixWorld).applyMatrix4(Ue)}if(Array.isArray(ct)){let ht=Ke.groups;for(let Ze=0,wt=ht.length;Ze<wt;Ze++){let pt=ht[Ze],It=ct[pt.materialIndex];if(It&&It.visible)b.push(L,Ke,It,ce,it.z,pt)}}else if(ct.visible)b.push(L,Ke,ct,ce,it.z,null)}}}let Oe=L.children;for(let Ke=0,ct=Oe.length;Ke<ct;Ke++)ds(Oe[Ke],se,ce,he)}function fs(L,se,ce,he){let{opaque:ne,transmissive:Oe,transparent:Ke}=L;if(y.setupLightsView(ce),Ae===!0)at.setGlobalState(E.clippingPlanes,ce);if(he)Pe.viewport(F.copy(he));if(ne.length>0)Bs(ne,se,ce);if(Oe.length>0)Bs(Oe,se,ce);if(Ke.length>0)Bs(Ke,se,ce);Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ps(L,se,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[he.id]===void 0)y.state.transmissionRenderTarget[he.id]=new ss(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace});let Oe=y.state.transmissionRenderTarget[he.id],Ke=he.viewport||F;Oe.setSize(Ke.z,Ke.w);let ct=E.getRenderTarget();if(E.setRenderTarget(Oe),E.getClearColor(de),D=E.getClearAlpha(),D<1)E.setClearColor(16777215,0.5);if(E.clear(),we)De.render(ce);let ht=E.toneMapping;E.toneMapping=0;let Ze=he.viewport;if(he.viewport!==void 0)he.viewport=void 0;if(y.setupLightsView(he),Ae===!0)at.setGlobalState(E.clippingPlanes,he);if(Bs(L,ce,he),O.updateMultisampleRenderTarget(Oe),O.updateRenderTargetMipmap(Oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let pt=0,It=se.length;pt<It;pt++){let Ct=se[pt],{object:Zt,geometry:wn,material:zt,group:yt}=Ct;if(zt.side===2&&Zt.layers.test(he.layers)){let Qn=zt.side;zt.side=1,zt.needsUpdate=!0,wr(Zt,ce,he,wn,zt,yt),zt.side=Qn,zt.needsUpdate=!0,wt=!0}}if(wt===!0)O.updateMultisampleRenderTarget(Oe),O.updateRenderTargetMipmap(Oe)}if(E.setRenderTarget(ct),E.setClearColor(de,D),Ze!==void 0)he.viewport=Ze;E.toneMapping=ht}function Bs(L,se,ce){let he=se.isScene===!0?se.overrideMaterial:null;for(let ne=0,Oe=L.length;ne<Oe;ne++){let Ke=L[ne],{object:ct,geometry:ht}=Ke,Ze=he===null?Ke.material:he,wt=Ke.group;if(ct.layers.test(ce.layers))wr(ct,se,ce,ht,Ze,wt)}}function wr(L,se,ce,he,ne,Oe){if(L.onBeforeRender(E,se,ce,he,ne,Oe),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ne.onBeforeRender(E,se,ce,he,L,Oe),ne.transparent===!0&&ne.side===2&&ne.forceSinglePass===!1)ne.side=1,ne.needsUpdate=!0,E.renderBufferDirect(ce,se,he,ne,L,Oe),ne.side=0,ne.needsUpdate=!0,E.renderBufferDirect(ce,se,he,ne,L,Oe),ne.side=2;else E.renderBufferDirect(ce,se,he,ne,L,Oe);L.onAfterRender(E,se,ce,he,ne,Oe)}function ms(L,se,ce){if(se.isScene!==!0)se=et;let he=ke.get(L),ne=y.state.lights,Oe=y.state.shadowsArray,Ke=ne.state.version,ct=j.getParameters(L,ne.state,Oe,se,ce),ht=j.getProgramCacheKey(ct),Ze=he.programs;if(he.environment=L.isMeshStandardMaterial?se.environment:null,he.fog=se.fog,he.envMap=(L.isMeshStandardMaterial?S:T).get(L.envMap||he.environment),he.envMapRotation=he.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,Ze===void 0)L.addEventListener("dispose",ze),Ze=new Map,he.programs=Ze;let wt=Ze.get(ht);if(wt!==void 0){if(he.currentProgram===wt&&he.lightsStateVersion===Ke)return Fo(L,ct),wt}else ct.uniforms=j.getUniforms(L),L.onBeforeCompile(ct,E),wt=j.acquireProgram(ct,ht),Ze.set(ht,wt),he.uniforms=ct.uniforms;let pt=he.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)pt.clippingPlanes=at.uniform;if(Fo(L,ct),he.needsLights=Tr(L),he.lightsStateVersion=Ke,he.needsLights)pt.ambientLightColor.value=ne.state.ambient,pt.lightProbe.value=ne.state.probe,pt.directionalLights.value=ne.state.directional,pt.directionalLightShadows.value=ne.state.directionalShadow,pt.spotLights.value=ne.state.spot,pt.spotLightShadows.value=ne.state.spotShadow,pt.rectAreaLights.value=ne.state.rectArea,pt.ltc_1.value=ne.state.rectAreaLTC1,pt.ltc_2.value=ne.state.rectAreaLTC2,pt.pointLights.value=ne.state.point,pt.pointLightShadows.value=ne.state.pointShadow,pt.hemisphereLights.value=ne.state.hemi,pt.directionalShadowMap.value=ne.state.directionalShadowMap,pt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,pt.spotShadowMap.value=ne.state.spotShadowMap,pt.spotLightMatrix.value=ne.state.spotLightMatrix,pt.spotLightMap.value=ne.state.spotLightMap,pt.pointShadowMap.value=ne.state.pointShadowMap,pt.pointShadowMatrix.value=ne.state.pointShadowMatrix;return he.currentProgram=wt,he.uniformsList=null,wt}function Lo(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=co.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Fo(L,se){let ce=ke.get(L);ce.outputColorSpace=se.outputColorSpace,ce.batching=se.batching,ce.batchingColor=se.batchingColor,ce.instancing=se.instancing,ce.instancingColor=se.instancingColor,ce.instancingMorph=se.instancingMorph,ce.skinning=se.skinning,ce.morphTargets=se.morphTargets,ce.morphNormals=se.morphNormals,ce.morphColors=se.morphColors,ce.morphTargetsCount=se.morphTargetsCount,ce.numClippingPlanes=se.numClippingPlanes,ce.numIntersection=se.numClipIntersection,ce.vertexAlphas=se.vertexAlphas,ce.vertexTangents=se.vertexTangents,ce.toneMapping=se.toneMapping}function cl(L,se,ce,he,ne){if(se.isScene!==!0)se=et;O.resetTextureUnits();let Oe=se.fog,Ke=he.isMeshStandardMaterial?se.environment:null,ct=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:"srgb-linear",ht=(he.isMeshStandardMaterial?S:T).get(he.envMap||Ke),Ze=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,wt=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),pt=!!ce.morphAttributes.position,It=!!ce.morphAttributes.normal,Ct=!!ce.morphAttributes.color,Zt=0;if(he.toneMapped){if(z===null||z.isXRRenderTarget===!0)Zt=E.toneMapping}let wn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,zt=wn!==void 0?wn.length:0,yt=ke.get(he),Qn=y.state.lights;if(Ae===!0){if(Ge===!0||L!==I){let Cn=L===I&&he.id===te;at.setState(he,L,Cn)}}let Dt=!1;if(he.version===yt.__version){if(yt.needsLights&&yt.lightsStateVersion!==Qn.state.version)Dt=!0;else if(yt.outputColorSpace!==ct)Dt=!0;else if(ne.isBatchedMesh&&yt.batching===!1)Dt=!0;else if(!ne.isBatchedMesh&&yt.batching===!0)Dt=!0;else if(ne.isBatchedMesh&&yt.batchingColor===!0&&ne.colorTexture===null)Dt=!0;else if(ne.isBatchedMesh&&yt.batchingColor===!1&&ne.colorTexture!==null)Dt=!0;else if(ne.isInstancedMesh&&yt.instancing===!1)Dt=!0;else if(!ne.isInstancedMesh&&yt.instancing===!0)Dt=!0;else if(ne.isSkinnedMesh&&yt.skinning===!1)Dt=!0;else if(!ne.isSkinnedMesh&&yt.skinning===!0)Dt=!0;else if(ne.isInstancedMesh&&yt.instancingColor===!0&&ne.instanceColor===null)Dt=!0;else if(ne.isInstancedMesh&&yt.instancingColor===!1&&ne.instanceColor!==null)Dt=!0;else if(ne.isInstancedMesh&&yt.instancingMorph===!0&&ne.morphTexture===null)Dt=!0;else if(ne.isInstancedMesh&&yt.instancingMorph===!1&&ne.morphTexture!==null)Dt=!0;else if(yt.envMap!==ht)Dt=!0;else if(he.fog===!0&&yt.fog!==Oe)Dt=!0;else if(yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==at.numPlanes||yt.numIntersection!==at.numIntersection))Dt=!0;else if(yt.vertexAlphas!==Ze)Dt=!0;else if(yt.vertexTangents!==wt)Dt=!0;else if(yt.morphTargets!==pt)Dt=!0;else if(yt.morphNormals!==It)Dt=!0;else if(yt.morphColors!==Ct)Dt=!0;else if(yt.toneMapping!==Zt)Dt=!0;else if(yt.morphTargetsCount!==zt)Dt=!0}else Dt=!0,yt.__version=he.version;let dn=yt.currentProgram;if(Dt===!0)dn=ms(he,se,ne);let Ti=!1,Rn=!1,zi=!1,Jt=dn.getUniforms(),Fn=yt.uniforms;if(Pe.useProgram(dn.program))Ti=!0,Rn=!0,zi=!0;if(he.id!==te)te=he.id,Rn=!0;if(Ti||I!==L){if(Pe.buffers.depth.getReversed())Je.copy(L.projectionMatrix),Pp(Je),Ip(Je),Jt.setValue(G,"projectionMatrix",Je);else Jt.setValue(G,"projectionMatrix",L.projectionMatrix);Jt.setValue(G,"viewMatrix",L.matrixWorldInverse);let Yn=Jt.map.cameraPosition;if(Yn!==void 0)Yn.setValue(G,gt.setFromMatrixPosition(L.matrixWorld));if(ot.logarithmicDepthBuffer)Jt.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)Jt.setValue(G,"isOrthographic",L.isOrthographicCamera===!0);if(I!==L)I=L,Rn=!0,zi=!0}if(ne.isSkinnedMesh){Jt.setOptional(G,ne,"bindMatrix"),Jt.setOptional(G,ne,"bindMatrixInverse");let Cn=ne.skeleton;if(Cn){if(Cn.boneTexture===null)Cn.computeBoneTexture();Jt.setValue(G,"boneTexture",Cn.boneTexture,O)}}if(ne.isBatchedMesh){if(Jt.setOptional(G,ne,"batchingTexture"),Jt.setValue(G,"batchingTexture",ne._matricesTexture,O),Jt.setOptional(G,ne,"batchingIdTexture"),Jt.setValue(G,"batchingIdTexture",ne._indirectTexture,O),Jt.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null)Jt.setValue(G,"batchingColorTexture",ne._colorsTexture,O)}let Gi=ce.morphAttributes;if(Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)je.update(ne,ce,dn);if(Rn||yt.receiveShadow!==ne.receiveShadow)yt.receiveShadow=ne.receiveShadow,Jt.setValue(G,"receiveShadow",ne.receiveShadow);if(he.isMeshGouraudMaterial&&he.envMap!==null)Fn.envMap.value=ht,Fn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1;if(he.isMeshStandardMaterial&&he.envMap===null&&se.environment!==null)Fn.envMapIntensity.value=se.environmentIntensity;if(Rn){if(Jt.setValue(G,"toneMappingExposure",E.toneMappingExposure),yt.needsLights)gs(Fn,zi);if(Oe&&he.fog===!0)_e.refreshFogUniforms(Fn,Oe);_e.refreshMaterialUniforms(Fn,he,ye,K,y.state.transmissionRenderTarget[L.id]),co.upload(G,Lo(yt),Fn,O)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0)co.upload(G,Lo(yt),Fn,O),he.uniformsNeedUpdate=!1;if(he.isSpriteMaterial)Jt.setValue(G,"center",ne.center);if(Jt.setValue(G,"modelViewMatrix",ne.modelViewMatrix),Jt.setValue(G,"normalMatrix",ne.normalMatrix),Jt.setValue(G,"modelMatrix",ne.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Cn=he.uniformsGroups;for(let Yn=0,ei=Cn.length;Yn<ei;Yn++){let ks=Cn[Yn];Pt.update(ks,dn),Pt.bind(ks,dn)}}return dn}function gs(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function Tr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}if(this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,se,ce){ke.get(L.texture).__webglTexture=se,ke.get(L.depthTexture).__webglTexture=ce;let he=ke.get(L);if(he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ce===void 0,!he.__autoAllocateDepthBuffer){if(Fe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,se){let ce=ke.get(L);ce.__webglFramebuffer=se,ce.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,ce=0){z=L,ee=se,A=ce;let he=!0,ne=null,Oe=!1,Ke=!1;if(L){let ht=ke.get(L);if(ht.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(G.FRAMEBUFFER,null),he=!1;else if(ht.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(ht.__hasExternalTextures)O.rebindTextures(L,ke.get(L.texture).__webglTexture,ke.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let pt=L.depthTexture;if(ht.__boundDepthTexture!==pt){if(pt!==null&&ke.has(pt)&&(L.width!==pt.image.width||L.height!==pt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}let Ze=L.texture;if(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)Ke=!0;let wt=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(wt[se]))ne=wt[se][ce];else ne=wt[se];Oe=!0}else if(L.samples>0&&O.useMultisampledRTT(L)===!1)ne=ke.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(wt))ne=wt[ce];else ne=wt;F.copy(L.viewport),Z.copy(L.scissor),B=L.scissorTest}else F.copy(We).multiplyScalar(ye).floor(),Z.copy(nt).multiplyScalar(ye).floor(),B=_t;if(Pe.bindFramebuffer(G.FRAMEBUFFER,ne)&&he)Pe.drawBuffers(L,ne);if(Pe.viewport(F),Pe.scissor(Z),Pe.setScissorTest(B),Oe){let ht=ke.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+se,ht.__webglTexture,ce)}else if(Ke){let ht=ke.get(L.texture),Ze=se||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.__webglTexture,ce||0,Ze)}te=-1},this.readRenderTargetPixels=function(L,se,ce,he,ne,Oe,Ke){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ke!==void 0)ct=ct[Ke];if(ct){Pe.bindFramebuffer(G.FRAMEBUFFER,ct);try{let ht=L.texture,{format:Ze,type:wt}=ht;if(!ot.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(se>=0&&se<=L.width-he&&(ce>=0&&ce<=L.height-ne))G.readPixels(se,ce,he,ne,lt.convert(Ze),lt.convert(wt),Oe)}finally{let ht=z!==null?ke.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(L,se,ce,he,ne,Oe,Ke){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ke!==void 0)ct=ct[Ke];if(ct){let ht=L.texture,{format:Ze,type:wt}=ht;if(!ot.textureFormatReadable(Ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(wt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-he&&(ce>=0&&ce<=L.height-ne)){Pe.bindFramebuffer(G.FRAMEBUFFER,ct);let pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.bufferData(G.PIXEL_PACK_BUFFER,Oe.byteLength,G.STREAM_READ),G.readPixels(se,ce,he,ne,lt.convert(Ze),lt.convert(wt),0);let It=z!==null?ke.get(z).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,It);let Ct=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Cp(G,Ct,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Oe),G.deleteBuffer(pt),G.deleteSync(Ct),Oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,ce=0){if(L.isTexture!==!0)ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1];let he=Math.pow(2,-ce),ne=Math.floor(L.image.width*he),Oe=Math.floor(L.image.height*he),Ke=se!==null?se.x:0,ct=se!==null?se.y:0;O.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,ce,0,0,Ke,ct,ne,Oe),Pe.unbindTexture()},this.copyTextureToTexture=function(L,se,ce=null,he=null,ne=0){if(L.isTexture!==!0)ro("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,L=arguments[1],se=arguments[2],ne=arguments[3]||0,ce=null;let Oe,Ke,ct,ht,Ze,wt,pt,It,Ct,Zt=L.isCompressedTexture?L.mipmaps[ne]:L.image;if(ce!==null)Oe=ce.max.x-ce.min.x,Ke=ce.max.y-ce.min.y,ct=ce.isBox3?ce.max.z-ce.min.z:1,ht=ce.min.x,Ze=ce.min.y,wt=ce.isBox3?ce.min.z:0;else Oe=Zt.width,Ke=Zt.height,ct=Zt.depth||1,ht=0,Ze=0,wt=0;if(he!==null)pt=he.x,It=he.y,Ct=he.z;else pt=0,It=0,Ct=0;let wn=lt.convert(se.format),zt=lt.convert(se.type),yt;if(se.isData3DTexture)O.setTexture3D(se,0),yt=G.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)O.setTexture2DArray(se,0),yt=G.TEXTURE_2D_ARRAY;else O.setTexture2D(se,0),yt=G.TEXTURE_2D;G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,se.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,se.unpackAlignment);let Qn=G.getParameter(G.UNPACK_ROW_LENGTH),Dt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),dn=G.getParameter(G.UNPACK_SKIP_PIXELS),Ti=G.getParameter(G.UNPACK_SKIP_ROWS),Rn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Zt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Zt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ht),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ze),G.pixelStorei(G.UNPACK_SKIP_IMAGES,wt);let zi=L.isDataArrayTexture||L.isData3DTexture,Jt=se.isDataArrayTexture||se.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Fn=ke.get(L),Gi=ke.get(se),Cn=ke.get(Fn.__renderTarget),Yn=ke.get(Gi.__renderTarget);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let ei=0;ei<ct;ei++){if(zi)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(L).__webglTexture,ne,wt+ei);if(L.isDepthTexture){if(Jt)G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(se).__webglTexture,ne,Ct+ei);G.blitFramebuffer(ht,Ze,Oe,Ke,pt,It,Oe,Ke,G.DEPTH_BUFFER_BIT,G.NEAREST)}else if(Jt)G.copyTexSubImage3D(yt,ne,pt,It,Ct+ei,ht,Ze,Oe,Ke);else G.copyTexSubImage2D(yt,ne,pt,It,Ct+ei,ht,Ze,Oe,Ke)}Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Jt)if(L.isDataTexture||L.isData3DTexture)G.texSubImage3D(yt,ne,pt,It,Ct,Oe,Ke,ct,wn,zt,Zt.data);else if(se.isCompressedArrayTexture)G.compressedTexSubImage3D(yt,ne,pt,It,Ct,Oe,Ke,ct,wn,Zt.data);else G.texSubImage3D(yt,ne,pt,It,Ct,Oe,Ke,ct,wn,zt,Zt);else if(L.isDataTexture)G.texSubImage2D(G.TEXTURE_2D,ne,pt,It,Oe,Ke,wn,zt,Zt.data);else if(L.isCompressedTexture)G.compressedTexSubImage2D(G.TEXTURE_2D,ne,pt,It,Zt.width,Zt.height,wn,Zt.data);else G.texSubImage2D(G.TEXTURE_2D,ne,pt,It,Oe,Ke,wn,zt,Zt);if(G.pixelStorei(G.UNPACK_ROW_LENGTH,Qn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,dn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ti),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Rn),ne===0&&se.generateMipmaps)G.generateMipmap(yt);Pe.unbindTexture()},this.copyTextureToTexture3D=function(L,se,ce=null,he=null,ne=0){if(L.isTexture!==!0)ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,he=arguments[1]||null,L=arguments[2],se=arguments[3],ne=arguments[4]||0;return ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,ce,he,ne)},this.initRenderTarget=function(L){if(ke.get(L).__webglFramebuffer===void 0)O.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)O.setTextureCube(L,0);else if(L.isData3DTexture)O.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)O.setTexture2DArray(L,0);else O.setTexture2D(L,0);Pe.unbindTexture()},this.resetState=function(){ee=0,A=0,z=null,Pe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ht._getUnpackColorSpace()}}class Xa{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new Le(t),this.near=i,this.far=s}clone(){return new Xa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bo extends Gt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Eo{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var On=new H;class As{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)On.fromBufferAttribute(this,i),On.applyMatrix4(t),this.setXYZ(i,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.applyNormalMatrix(t),this.setXYZ(i,On.x,On.y,On.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.transformDirection(t),this.setXYZ(i,On.x,On.y,On.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=pi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=$t(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=$t(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=$t(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=$t(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=$t(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=pi(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=pi(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=pi(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=pi(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=$t(i,this.array),s=$t(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array),a=$t(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new Yt(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new As(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class xr extends jn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ar,jr=new H,lr=new H,cr=new H,hr=new Ie,Qr=new Ie,Ud=new At,va=new H,eo=new H,ba=new H,Lu=new Ie,oc=new Ie,Fu=new Ie;class So extends Gt{constructor(t=new xr){super();if(this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new qt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new Eo(i,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new As(s,3,0,!1)),ar.setAttribute("uv",new As(s,2,3,!1))}this.geometry=ar,this.material=t,this.center=new Ie(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(lr.setFromMatrixScale(this.matrixWorld),Ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)lr.multiplyScalar(-cr.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Ea(va.set(-0.5,-0.5,0),cr,l,lr,o,a),Ea(eo.set(0.5,-0.5,0),cr,l,lr,o,a),Ea(ba.set(0.5,0.5,0),cr,l,lr,o,a),Lu.set(0,0),oc.set(1,0),Fu.set(1,1);let c=t.ray.intersectTriangle(va,eo,ba,!1,jr);if(c===null){if(Ea(eo.set(-0.5,0.5,0),cr,l,lr,o,a),oc.set(0,1),c=t.ray.intersectTriangle(va,ba,eo,!1,jr),c===null)return}let h=t.ray.origin.distanceTo(jr);if(h<t.near||h>t.far)return;i.push({distance:h,point:jr.clone(),uv:ii.getInterpolation(jr,va,eo,ba,Lu,oc,Fu,new Ie),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Ea(t,i,s,o,a,l){if(hr.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)Qr.x=l*hr.x-a*hr.y,Qr.y=a*hr.x+l*hr.y;else Qr.copy(hr);t.copy(i),t.x+=Qr.x,t.y+=Qr.y,t.applyMatrix4(Ud)}var Du=new H,Nu=new Wt,Ou=new Wt,w_=new H,Uu=new At,Sa=new H,ac=new oi,Hu=new At,lc=new Mo;class Fc extends re{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Gn;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new oi;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ac.copy(this.boundingSphere),ac.applyMatrix4(o),t.ray.intersectsSphere(ac)===!1)return;if(Hu.copy(o).invert(),lc.copy(t.ray).applyMatrix4(Hu),this.boundingBox!==null){if(lc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,lc)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Wt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;Nu.fromBufferAttribute(o.attributes.skinIndex,t),Ou.fromBufferAttribute(o.attributes.skinWeight,t),Du.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=Ou.getComponent(a);if(l!==0){let c=Nu.getComponent(a);Uu.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),i.addScaledVector(w_.copy(Du).applyMatrix4(Uu),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Ya extends Gt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Dc extends hn{constructor(t=null,i=1,s=1,o,a,l,c,h,u=1003,d=1003,f,m){super(null,l,c,h,u,d,o,a,f,m);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Bu=new At,T_=new At;class qa{constructor(t=[],i=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new At;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:T_;Bu.multiplyMatrices(c,i[a]),Bu.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new qa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Dc(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new Ya;this.bones.push(l),this.boneInverses.push(new At().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class yr extends Yt{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ur=new At,ku=new At,wa=[],zu=new Gn,A_=new At,to=new re,no=new oi;class Ot extends re{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,A_)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new Gn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ur),zu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new oi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,ur),no.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(no)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,i){let s=this.matrixWorld,o=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(no.copy(this.boundingSphere),no.applyMatrix4(s),t.ray.intersectsSphere(no)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,ur),ku.multiplyMatrices(s,ur),to.matrixWorld=ku,to.raycast(t,wa);for(let l=0,c=wa.length;l<c;l++){let h=wa[l];h.instanceId=a,h.object=this,i.push(h)}wa.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Dc(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Za extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Na=new H,Oa=new H,Gu=new At,io=new Mo,Ta=new oi,cc=new H,Wu=new H;class wo extends Gt{constructor(t=new qt,i=new Za){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)Na.fromBufferAttribute(i,o-1),Oa.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=Na.distanceTo(Oa);t.setAttribute("lineDistance",new Bt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ta.copy(s.boundingSphere),Ta.applyMatrix4(o),Ta.radius+=a,t.ray.intersectsSphere(Ta)===!1)return;Gu.copy(o).invert(),io.copy(t.ray).applyMatrix4(Gu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let p=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let M=p,b=_-1;M<b;M+=u){let y=d.getX(M),x=d.getX(M+1),R=Aa(this,t,io,h,y,x);if(R)i.push(R)}if(this.isLineLoop){let M=d.getX(_-1),b=d.getX(p),y=Aa(this,t,io,h,M,b);if(y)i.push(y)}}else{let p=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let M=p,b=_-1;M<b;M+=u){let y=Aa(this,t,io,h,M,M+1);if(y)i.push(y)}if(this.isLineLoop){let M=Aa(this,t,io,h,_-1,p);if(M)i.push(M)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Aa(t,i,s,o,a,l){let c=t.geometry.attributes.position;if(Na.fromBufferAttribute(c,a),Oa.fromBufferAttribute(c,l),s.distanceSqToSegment(Na,Oa,cc,Wu)>o)return;cc.applyMatrix4(t.matrixWorld);let u=i.ray.origin.distanceTo(cc);if(u<i.near||u>i.far)return;return{distance:u,point:Wu.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Vu=new H,Xu=new H;class Nc extends wo{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)Vu.fromBufferAttribute(i,o),Xu.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Vu.distanceTo(Xu);t.setAttribute("lineDistance",new Bt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oc extends wo{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class Oi extends jn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Yu=new At,gc=new Mo,Ra=new oi,Ca=new H;class Ui extends Gt{constructor(t=new qt,i=new Oi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ra.copy(s.boundingSphere),Ra.applyMatrix4(o),Ra.radius+=a,t.ray.intersectsSphere(Ra)===!1)return;Yu.copy(o).invert(),gc.copy(t.ray).applyMatrix4(Yu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,f=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),p=Math.min(u.count,l.start+l.count);for(let _=m,M=p;_<M;_++){let b=u.getX(_);Ca.fromBufferAttribute(f,b),qu(Ca,b,h,o,t,i,this)}}else{let m=Math.max(0,l.start),p=Math.min(f.count,l.start+l.count);for(let _=m,M=p;_<M;_++)Ca.fromBufferAttribute(f,_),qu(Ca,_,h,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function qu(t,i,s,o,a,l,c){let h=gc.distanceSqToPoint(t);if(h<s){let u=new H;gc.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:i,face:null,faceIndex:null,barycoord:null,object:c})}}class Hi extends hn{constructor(t,i,s,o,a,l,c,h,u){super(t,i,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,p=(l-d)/m;return(o+p)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=i||(l.isVector2?new Ie:new H);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new H,o=[],a=[],l=[],c=new H,h=new At;for(let p=0;p<=t;p++){let _=p/t;o[p]=this.getTangentAt(_,new H)}a[0]=new H,l[0]=new H;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),f=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(f<=u)u=f,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),l[p]=l[p-1].clone(),c.crossVectors(o[p-1],o[p]),c.length()>Number.EPSILON){c.normalize();let _=Math.acos(mn(o[p-1].dot(o[p]),-1,1));a[p].applyMatrix4(h.makeRotationAxis(c,_))}l[p].crossVectors(o[p],a[p])}if(i===!0){let p=Math.acos(mn(a[0].dot(a[t]),-1,1));if(p/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)p=-p;for(let _=1;_<=t;_++)a[_].applyMatrix4(h.makeRotationAxis(o[_],p*_)),l[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ka extends gi{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,i=new Ie){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=h-this.aX,p=u-this.aY;h=m*d-p*f+this.aX,u=m*f+p*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hd extends Ka{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Uc(){let t=0,i=0,s=0,o=0;function a(l,c,h,u){t=l,i=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,f,m){let p=(c-l)/d-(h-l)/(d+f)+(h-c)/f,_=(h-c)/f-(u-c)/(f+m)+(u-h)/m;p*=f,_*=f,a(c,h,p,_)},calc:function(l){let c=l*l,h=c*l;return t+i*l+s*c+o*h}}}var Pa=new H,hc=new Uc,uc=new Uc,dc=new Uc;class $a extends gi{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new H){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else Pa.subVectors(o[0],o[1]).add(o[0]),u=Pa;let f=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else Pa.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=Pa;if(this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?0.5:0.25,_=Math.pow(u.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(m),p),b=Math.pow(m.distanceToSquared(d),p);if(M<0.0001)M=1;if(_<0.0001)_=M;if(b<0.0001)b=M;hc.initNonuniformCatmullRom(u.x,f.x,m.x,d.x,_,M,b),uc.initNonuniformCatmullRom(u.y,f.y,m.y,d.y,_,M,b),dc.initNonuniformCatmullRom(u.z,f.z,m.z,d.z,_,M,b)}else if(this.curveType==="catmullrom")hc.initCatmullRom(u.x,f.x,m.x,d.x,this.tension),uc.initCatmullRom(u.y,f.y,m.y,d.y,this.tension),dc.initCatmullRom(u.z,f.z,m.z,d.z,this.tension);return s.set(hc.calc(h),uc.calc(h),dc.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new H().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zu(t,i,s,o,a){let l=(o-i)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function R_(t,i){let s=1-t;return s*s*i}function C_(t,i){return 2*(1-t)*t*i}function P_(t,i){return t*t*i}function ho(t,i,s,o){return R_(t,i)+C_(t,s)+P_(t,o)}function I_(t,i){let s=1-t;return s*s*s*i}function L_(t,i){let s=1-t;return 3*s*s*t*i}function F_(t,i){return 3*(1-t)*t*t*i}function D_(t,i){return t*t*t*i}function uo(t,i,s,o,a){return I_(t,i)+L_(t,s)+F_(t,o)+D_(t,a)}class Hc extends gi{constructor(t=new Ie,i=new Ie,s=new Ie,o=new Ie){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Ie){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(uo(t,o.x,a.x,l.x,c.x),uo(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends gi{constructor(t=new H,i=new H,s=new H,o=new H){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(uo(t,o.x,a.x,l.x,c.x),uo(t,o.y,a.y,l.y,c.y),uo(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bc extends gi{constructor(t=new Ie,i=new Ie){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Ie){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Ie){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends gi{constructor(t=new H,i=new H){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new H){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new H){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kc extends gi{constructor(t=new Ie,i=new Ie,s=new Ie){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Ie){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ho(t,o.x,a.x,l.x),ho(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zc extends gi{constructor(t=new H,i=new H,s=new H){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ho(t,o.x,a.x,l.x),ho(t,o.y,a.y,l.y),ho(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends gi{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Ie){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],f=o[l>o.length-3?o.length-1:l+2];return s.set(Zu(c,h.x,u.x,d.x,f.x),Zu(c,h.y,u.y,d.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Ie().fromArray(o))}return this}}var Ua=Object.freeze({__proto__:null,ArcCurve:Hd,CatmullRomCurve3:$a,CubicBezierCurve:Hc,CubicBezierCurve3:Bd,EllipseCurve:Ka,LineCurve:Bc,LineCurve3:kd,QuadraticBezierCurve:kc,QuadraticBezierCurve3:zc,SplineCurve:Gc});class zd extends gi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;i.push(d),s=d}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new Ua[o.type]().fromJSON(o))}return this}}class Ha extends zd{constructor(t){super();if(this.type="Path",this.currentPoint=new Ie,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new Bc(this.currentPoint.clone(),new Ie(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new kc(this.currentPoint.clone(),new Ie(t,i),new Ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let c=new Hc(this.currentPoint.clone(),new Ie(t,i),new Ie(s,o),new Ie(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Gc(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,i+h,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,i+d,s,o,a,l,c,h),this}absellipse(t,i,s,o,a,l,c,h){let u=new Ka(t,i,s,o,a,l,c,h);if(this.curves.length>0){let f=u.getPoint(0);if(!f.equals(this.currentPoint))this.lineTo(f.x,f.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class To extends qt{constructor(t=[new Ie(0,-0.5),new Ie(0.5,0),new Ie(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=mn(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/i,f=new H,m=new Ie,p=new H,_=new H,M=new H,b=0,y=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:b=t[x+1].x-t[x].x,y=t[x+1].y-t[x].y,p.x=y*1,p.y=-b,p.z=y*0,M.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(M.x,M.y,M.z);break;default:b=t[x+1].x-t[x].x,y=t[x+1].y-t[x].y,p.x=y*1,p.y=-b,p.z=y*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),h.push(p.x,p.y,p.z),M.copy(_)}for(let x=0;x<=i;x++){let R=s+x*d*o,E=Math.sin(R),w=Math.cos(R);for(let ee=0;ee<=t.length-1;ee++){f.x=t[ee].x*E,f.y=t[ee].y,f.z=t[ee].x*w,l.push(f.x,f.y,f.z),m.x=x/i,m.y=ee/(t.length-1),c.push(m.x,m.y);let A=h[3*ee+0]*E,z=h[3*ee+1],te=h[3*ee+0]*w;u.push(A,z,te)}}for(let x=0;x<i;x++)for(let R=0;R<t.length-1;R++){let E=R+x*t.length,w=E,ee=E+t.length,A=E+t.length+1,z=E+1;a.push(w,ee,z),a.push(A,z,ee)}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2)),this.setAttribute("normal",new Bt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.points,t.segments,t.phiStart,t.phiLength)}}class Mr extends To{constructor(t=1,i=1,s=4,o=8){let a=new Ha;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new Mr(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ao extends qt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],u=new H,d=new Ie;l.push(0,0,0),c.push(0,0,1),h.push(0.5,0.5);for(let f=0,m=3;f<=i;f++,m+=3){let p=s+f/i*o;u.x=t*Math.cos(p),u.y=t*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(l[m]/t+1)/2,d.y=(l[m+1]/t+1)/2,h.push(d.x,d.y)}for(let f=1;f<=i;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends qt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],f=[],m=[],p=[],_=0,M=[],b=s/2,y=0;if(x(),l===!1){if(t>0)R(!0);if(i>0)R(!1)}this.setIndex(d),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(p,2));function x(){let E=new H,w=new H,ee=0,A=(i-t)/s;for(let z=0;z<=a;z++){let te=[],I=z/a,F=I*(i-t)+t;for(let Z=0;Z<=o;Z++){let B=Z/o,de=B*h+c,D=Math.sin(de),ue=Math.cos(de);w.x=F*D,w.y=-I*s+b,w.z=F*ue,f.push(w.x,w.y,w.z),E.set(D,A,ue).normalize(),m.push(E.x,E.y,E.z),p.push(B,1-I),te.push(_++)}M.push(te)}for(let z=0;z<o;z++)for(let te=0;te<a;te++){let I=M[te][z],F=M[te+1][z],Z=M[te+1][z+1],B=M[te][z+1];if(t>0||te!==0)d.push(I,F,B),ee+=3;if(i>0||te!==a-1)d.push(F,Z,B),ee+=3}u.addGroup(y,ee,0),y+=ee}function R(E){let w=_,ee=new Ie,A=new H,z=0,te=E===!0?t:i,I=E===!0?1:-1;for(let Z=1;Z<=o;Z++)f.push(0,b*I,0),m.push(0,I,0),p.push(0.5,0.5),_++;let F=_;for(let Z=0;Z<=o;Z++){let de=Z/o*h+c,D=Math.cos(de),ue=Math.sin(de);A.x=te*ue,A.y=b*I,A.z=te*D,f.push(A.x,A.y,A.z),m.push(0,I,0),ee.x=D*0.5+0.5,ee.y=ue*0.5*I+0.5,p.push(ee.x,ee.y),_++}for(let Z=0;Z<o;Z++){let B=w+Z,de=F+Z;if(E===!0)d.push(de,de+1,B);else d.push(de+1,de,B);z+=3}u.addGroup(y,z,E===!0?1:2),y+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ja extends Qt{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,i,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Ja(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends Ha{constructor(t){super(t);this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new Ha().fromJSON(o))}return this}}var N_={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=Gd(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,f,m,p,_;if(o)l=k_(t,i,l,s);if(t.length>80*s){h=d=t[0],u=f=t[1];for(let M=s;M<a;M+=s){if(m=t[M],p=t[M+1],m<h)h=m;if(p<u)u=p;if(m>d)d=m;if(p>f)f=p}_=Math.max(d-h,f-u),_=_!==0?32767/_:0}return go(l,c,s,h,u,_,0),c}};function Gd(t,i,s,o,a){let l,c;if(a===J_(t,i,s,o)>0)for(l=i;l<s;l+=o)c=Ku(l,t[l],t[l+1],c);else for(l=s-o;l>=i;l-=o)c=Ku(l,t[l],t[l+1],c);if(c&&Qa(c,c.next))_o(c),c=c.next;return c}function Rs(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&(Qa(s,s.next)||rn(s.prev,s,s.next)===0)){if(_o(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function go(t,i,s,o,a,l,c){if(!t)return;if(!c&&l)X_(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?U_(t,o,a,l):O_(t)){i.push(u.i/s|0),i.push(t.i/s|0),i.push(d.i/s|0),_o(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)go(Rs(t),i,s,o,a,l,1);else if(c===1)t=H_(Rs(t),i,s),go(t,i,s,o,a,l,2);else if(c===2)B_(t,i,s,o,a,l);break}}}function O_(t){let i=t.prev,s=t,o=t.next;if(rn(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,p=a>l?a>c?a:c:l>c?l:c,_=h>u?h>d?h:d:u>d?u:d,M=o.next;while(M!==i){if(M.x>=f&&M.x<=p&&M.y>=m&&M.y<=_&&fr(a,h,l,u,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function U_(t,i,s,o){let a=t.prev,l=t,c=t.next;if(rn(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,f=a.y,m=l.y,p=c.y,_=h<u?h<d?h:d:u<d?u:d,M=f<m?f<p?f:p:m<p?m:p,b=h>u?h>d?h:d:u>d?u:d,y=f>m?f>p?f:p:m>p?m:p,x=yc(_,M,i,s,o),R=yc(b,y,i,s,o),{prevZ:E,nextZ:w}=t;while(E&&E.z>=x&&w&&w.z<=R){if(E.x>=_&&E.x<=b&&E.y>=M&&E.y<=y&&E!==a&&E!==c&&fr(h,f,u,m,d,p,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,w.x>=_&&w.x<=b&&w.y>=M&&w.y<=y&&w!==a&&w!==c&&fr(h,f,u,m,d,p,w.x,w.y)&&rn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(E&&E.z>=x){if(E.x>=_&&E.x<=b&&E.y>=M&&E.y<=y&&E!==a&&E!==c&&fr(h,f,u,m,d,p,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(w&&w.z<=R){if(w.x>=_&&w.x<=b&&w.y>=M&&w.y<=y&&w!==a&&w!==c&&fr(h,f,u,m,d,p,w.x,w.y)&&rn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function H_(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!Qa(a,l)&&Wd(a,o,o.next,l)&&yo(a,l)&&yo(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),_o(o),_o(o.next),o=t=l;o=o.next}while(o!==t);return Rs(o)}function B_(t,i,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&Z_(c,h)){let u=Vd(c,h);c=Rs(c,c.next),u=Rs(u,u.next),go(c,i,s,o,a,l,0),go(u,i,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function k_(t,i,s,o){let a=[],l,c,h,u,d;for(l=0,c=i.length;l<c;l++){if(h=i[l]*o,u=l<c-1?i[l+1]*o:t.length,d=Gd(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(q_(d))}a.sort(z_);for(l=0;l<a.length;l++)s=G_(a[l],s);return s}function z_(t,i){return t.x-i.x}function G_(t,i){let s=W_(t,i);if(!s)return i;let o=Vd(s,t);return Rs(o,o.next),Rs(s,s.next)}function W_(t,i){let s=i,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let p=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(p<=l&&p>o){if(o=p,a=s.x<s.next.x?s:s.next,p===l)return a}}s=s.next}while(s!==i);if(!a)return null;let h=a,u=a.x,d=a.y,f=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&fr(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),yo(s,t)&&(m<f||m===f&&(s.x>a.x||s.x===a.x&&V_(a,s))))a=s,f=m}s=s.next}while(s!==h);return a}function V_(t,i){return rn(t.prev,t,i.prev)<0&&rn(i.next,t,t.next)<0}function X_(t,i,s,o){let a=t;do{if(a.z===0)a.z=yc(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Y_(a)}function Y_(t){let i,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(i=0;i<d;i++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function yc(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function q_(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function fr(t,i,s,o,a,l,c,h){return(a-c)*(i-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(i-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function Z_(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!K_(t,i)&&(yo(t,i)&&yo(i,t)&&$_(t,i)&&(rn(t.prev,t,i.prev)||rn(t,i.prev,i))||Qa(t,i)&&rn(t.prev,t,t.next)>0&&rn(i.prev,i,i.next)>0)}function rn(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function Qa(t,i){return t.x===i.x&&t.y===i.y}function Wd(t,i,s,o){let a=La(rn(t,i,s)),l=La(rn(t,i,o)),c=La(rn(s,o,t)),h=La(rn(s,o,i));if(a!==l&&c!==h)return!0;if(a===0&&Ia(t,s,i))return!0;if(l===0&&Ia(t,o,i))return!0;if(c===0&&Ia(s,t,o))return!0;if(h===0&&Ia(s,i,o))return!0;return!1}function Ia(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function La(t){return t>0?1:t<0?-1:0}function K_(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Wd(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function yo(t,i){return rn(t.prev,t,t.next)<0?rn(t,i,t.next)>=0&&rn(t,t.prev,i)>=0:rn(t,i,t.prev)<0||rn(t,t.next,i)<0}function $_(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function Vd(t,i){let s=new _c(t.i,t.x,t.y),o=new _c(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function Ku(t,i,s,o){let a=new _c(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function _o(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function _c(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J_(t,i,s,o){let a=0;for(let l=i,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class fo{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return fo.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];$u(t),Ju(s,t);let l=t.length;i.forEach($u);for(let h=0;h<i.length;h++)o.push(l),l+=i[h].length,Ju(s,i[h]);let c=N_.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function $u(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function Ju(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class el extends qt{constructor(t=new ja([new Ie(0.5,0.5),new Ie(-0.5,0.5),new Ie(-0.5,-0.5),new Ie(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.computeVertexNormals();function l(c){let h=[],u=i.curveSegments!==void 0?i.curveSegments:12,d=i.steps!==void 0?i.steps:1,f=i.depth!==void 0?i.depth:1,m=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:0.2,_=i.bevelSize!==void 0?i.bevelSize:p-0.1,M=i.bevelOffset!==void 0?i.bevelOffset:0,b=i.bevelSegments!==void 0?i.bevelSegments:3,y=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:j_,R,E=!1,w,ee,A,z;if(y)R=y.getSpacedPoints(d),E=!0,m=!1,w=y.computeFrenetFrames(d,!1),ee=new H,A=new H,z=new H;if(!m)b=0,p=0,_=0,M=0;let te=c.extractPoints(u),{shape:I,holes:F}=te;if(!fo.isClockWise(I)){I=I.reverse();for(let we=0,Ne=F.length;we<Ne;we++){let G=F[we];if(fo.isClockWise(G))F[we]=G.reverse()}}let B=fo.triangulateShape(I,F),de=I;for(let we=0,Ne=F.length;we<Ne;we++){let G=F[we];I=I.concat(G)}function D(we,Ne,G){if(!Ne)console.error("THREE.ExtrudeGeometry: vec does not exist");return we.clone().addScaledVector(Ne,G)}let ue=I.length,K=B.length;function ye(we,Ne,G){let st,Fe,ot,Pe=we.x-Ne.x,ft=we.y-Ne.y,ke=G.x-we.x,O=G.y-we.y,T=Pe*Pe+ft*ft,S=Pe*O-ft*ke;if(Math.abs(S)>Number.EPSILON){let C=Math.sqrt(T),J=Math.sqrt(ke*ke+O*O),W=Ne.x-ft/C,j=Ne.y+Pe/C,_e=G.x-O/J,pe=G.y+ke/J,be=((_e-W)*O-(pe-j)*ke)/(Pe*O-ft*ke);st=W+Pe*be-we.x,Fe=j+ft*be-we.y;let at=st*st+Fe*Fe;if(at<=2)return new Ie(st,Fe);else ot=Math.sqrt(at/2)}else{let C=!1;if(Pe>Number.EPSILON){if(ke>Number.EPSILON)C=!0}else if(Pe<-Number.EPSILON){if(ke<-Number.EPSILON)C=!0}else if(Math.sign(ft)===Math.sign(O))C=!0;if(C)st=-ft,Fe=Pe,ot=Math.sqrt(T);else st=Pe,Fe=ft,ot=Math.sqrt(T/2)}return new Ie(st/ot,Fe/ot)}let le=[];for(let we=0,Ne=de.length,G=Ne-1,st=we+1;we<Ne;we++,G++,st++){if(G===Ne)G=0;if(st===Ne)st=0;le[we]=ye(de[we],de[G],de[st])}let Ye=[],We,nt=le.concat();for(let we=0,Ne=F.length;we<Ne;we++){let G=F[we];We=[];for(let st=0,Fe=G.length,ot=Fe-1,Pe=st+1;st<Fe;st++,ot++,Pe++){if(ot===Fe)ot=0;if(Pe===Fe)Pe=0;We[st]=ye(G[st],G[ot],G[Pe])}Ye.push(We),nt=nt.concat(We)}for(let we=0;we<b;we++){let Ne=we/b,G=p*Math.cos(Ne*Math.PI/2),st=_*Math.sin(Ne*Math.PI/2)+M;for(let Fe=0,ot=de.length;Fe<ot;Fe++){let Pe=D(de[Fe],le[Fe],st);Je(Pe.x,Pe.y,-G)}for(let Fe=0,ot=F.length;Fe<ot;Fe++){let Pe=F[Fe];We=Ye[Fe];for(let ft=0,ke=Pe.length;ft<ke;ft++){let O=D(Pe[ft],We[ft],st);Je(O.x,O.y,-G)}}}let _t=_+M;for(let we=0;we<ue;we++){let Ne=m?D(I[we],nt[we],_t):I[we];if(!E)Je(Ne.x,Ne.y,0);else A.copy(w.normals[0]).multiplyScalar(Ne.x),ee.copy(w.binormals[0]).multiplyScalar(Ne.y),z.copy(R[0]).add(A).add(ee),Je(z.x,z.y,z.z)}for(let we=1;we<=d;we++)for(let Ne=0;Ne<ue;Ne++){let G=m?D(I[Ne],nt[Ne],_t):I[Ne];if(!E)Je(G.x,G.y,f/d*we);else A.copy(w.normals[we]).multiplyScalar(G.x),ee.copy(w.binormals[we]).multiplyScalar(G.y),z.copy(R[we]).add(A).add(ee),Je(z.x,z.y,z.z)}for(let we=b-1;we>=0;we--){let Ne=we/b,G=p*Math.cos(Ne*Math.PI/2),st=_*Math.sin(Ne*Math.PI/2)+M;for(let Fe=0,ot=de.length;Fe<ot;Fe++){let Pe=D(de[Fe],le[Fe],st);Je(Pe.x,Pe.y,f+G)}for(let Fe=0,ot=F.length;Fe<ot;Fe++){let Pe=F[Fe];We=Ye[Fe];for(let ft=0,ke=Pe.length;ft<ke;ft++){let O=D(Pe[ft],We[ft],st);if(!E)Je(O.x,O.y,f+G);else Je(O.x,O.y+R[d-1].y,R[d-1].x+G)}}}Me(),Ae();function Me(){let we=o.length/3;if(m){let Ne=0,G=ue*Ne;for(let st=0;st<K;st++){let Fe=B[st];Ue(Fe[2]+G,Fe[1]+G,Fe[0]+G)}Ne=d+b*2,G=ue*Ne;for(let st=0;st<K;st++){let Fe=B[st];Ue(Fe[0]+G,Fe[1]+G,Fe[2]+G)}}else{for(let Ne=0;Ne<K;Ne++){let G=B[Ne];Ue(G[2],G[1],G[0])}for(let Ne=0;Ne<K;Ne++){let G=B[Ne];Ue(G[0]+ue*d,G[1]+ue*d,G[2]+ue*d)}}s.addGroup(we,o.length/3-we,0)}function Ae(){let we=o.length/3,Ne=0;Ge(de,Ne),Ne+=de.length;for(let G=0,st=F.length;G<st;G++){let Fe=F[G];Ge(Fe,Ne),Ne+=Fe.length}s.addGroup(we,o.length/3-we,1)}function Ge(we,Ne){let G=we.length;while(--G>=0){let st=G,Fe=G-1;if(Fe<0)Fe=we.length-1;for(let ot=0,Pe=d+b*2;ot<Pe;ot++){let ft=ue*ot,ke=ue*(ot+1),O=Ne+st+ft,T=Ne+Fe+ft,S=Ne+Fe+ke,C=Ne+st+ke;gt(O,T,S,C)}}}function Je(we,Ne,G){h.push(we),h.push(Ne),h.push(G)}function Ue(we,Ne,G){it(we),it(Ne),it(G);let st=o.length/3,Fe=x.generateTopUV(s,o,st-3,st-2,st-1);et(Fe[0]),et(Fe[1]),et(Fe[2])}function gt(we,Ne,G,st){it(we),it(Ne),it(st),it(Ne),it(G),it(st);let Fe=o.length/3,ot=x.generateSideWallUV(s,o,Fe-6,Fe-3,Fe-2,Fe-1);et(ot[0]),et(ot[1]),et(ot[3]),et(ot[1]),et(ot[2]),et(ot[3])}function it(we){o.push(h[we*3+0]),o.push(h[we*3+1]),o.push(h[we*3+2])}function et(we){a.push(we.x),a.push(we.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return Q_(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=i[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new Ua[o.type]().fromJSON(o);return new el(s,t.options)}}var j_={generateTopUV:function(t,i,s,o,a){let l=i[s*3],c=i[s*3+1],h=i[o*3],u=i[o*3+1],d=i[a*3],f=i[a*3+1];return[new Ie(l,c),new Ie(h,u),new Ie(d,f)]},generateSideWallUV:function(t,i,s,o,a,l){let c=i[s*3],h=i[s*3+1],u=i[s*3+2],d=i[o*3],f=i[o*3+1],m=i[o*3+2],p=i[a*3],_=i[a*3+1],M=i[a*3+2],b=i[l*3],y=i[l*3+1],x=i[l*3+2];if(Math.abs(h-f)<Math.abs(c-d))return[new Ie(c,1-u),new Ie(d,1-m),new Ie(p,1-M),new Ie(b,1-x)];else return[new Ie(h,1-u),new Ie(f,1-m),new Ie(_,1-M),new Ie(y,1-x)]}};function Q_(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class as extends qt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],f=new H,m=new H,p=[],_=[],M=[],b=[];for(let y=0;y<=s;y++){let x=[],R=y/s,E=0;if(y===0&&l===0)E=0.5/i;else if(y===s&&h===Math.PI)E=-0.5/i;for(let w=0;w<=i;w++){let ee=w/i;f.x=-t*Math.cos(o+ee*a)*Math.sin(l+R*c),f.y=t*Math.cos(l+R*c),f.z=t*Math.sin(o+ee*a)*Math.sin(l+R*c),_.push(f.x,f.y,f.z),m.copy(f).normalize(),M.push(m.x,m.y,m.z),b.push(ee+E,1-R),x.push(u++)}d.push(x)}for(let y=0;y<s;y++)for(let x=0;x<i;x++){let R=d[y][x+1],E=d[y][x],w=d[y+1][x],ee=d[y+1][x+1];if(y!==0||l>0)p.push(R,E,ee);if(y!==s-1||h<Math.PI)p.push(E,w,ee)}this.setIndex(p),this.setAttribute("position",new Bt(_,3)),this.setAttribute("normal",new Bt(M,3)),this.setAttribute("uv",new Bt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends qt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new H,f=new H,m=new H;for(let p=0;p<=s;p++)for(let _=0;_<=o;_++){let M=_/o*a,b=p/s*Math.PI*2;f.x=(t+i*Math.cos(b))*Math.cos(M),f.y=(t+i*Math.cos(b))*Math.sin(M),f.z=i*Math.sin(b),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(_/o),u.push(p/s)}for(let p=1;p<=s;p++)for(let _=1;_<=o;_++){let M=(o+1)*p+_-1,b=(o+1)*(p-1)+_-1,y=(o+1)*(p-1)+_,x=(o+1)*p+_;l.push(M,b,x),l.push(b,y,x)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tl extends qt{constructor(t=new zc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new H,h=new H,u=new Ie,d=new H,f=[],m=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(p,2));function M(){for(let R=0;R<i;R++)b(R);b(a===!1?i:0),x(),y()}function b(R){d=t.getPointAt(R/i,d);let E=l.normals[R],w=l.binormals[R];for(let ee=0;ee<=o;ee++){let A=ee/o*Math.PI*2,z=Math.sin(A),te=-Math.cos(A);h.x=te*E.x+z*w.x,h.y=te*E.y+z*w.y,h.z=te*E.z+z*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,f.push(c.x,c.y,c.z)}}function y(){for(let R=1;R<=i;R++)for(let E=1;E<=o;E++){let w=(o+1)*(R-1)+(E-1),ee=(o+1)*R+(E-1),A=(o+1)*R+E,z=(o+1)*(R-1)+E;_.push(w,ee,z),_.push(ee,A,z)}}function x(){for(let R=0;R<=i;R++)for(let E=0;E<=o;E++)u.x=R/i,u.y=E/o,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new tl(new Ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class me extends jn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wn extends me{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Fa(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function ex(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function tx(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function ju(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*i;for(let u=0;u!==i;++u)a[c++]=t[h+u]}return a}function Xd(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)i.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)i.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)i.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class Is{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let c=i[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<i[c])l=c;else s=c+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Yd extends Is{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*i-s;break;case 2402:a=o.length-2,c=i+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-i;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=i}let u=(s-i)*0.5,d=this.valueSize;this._weightPrev=u/(i-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,_=(s-i)/(o-i),M=_*_,b=M*_,y=-m*b+2*m*M-m*_,x=(1+m)*b+(-1.5-2*m)*M+(-0.5+m)*_+1,R=(-1-p)*b+(1.5+p)*M+0.5*_,E=p*b-p*M;for(let w=0;w!==c;++w)a[w]=y*l[d+w]+x*l[u+w]+R*l[h+w]+E*l[f+w];return a}}class qd extends Is{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-i)/(o-i),f=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*f+l[h+m]*d;return a}}class Zd extends Is{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class yi{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(i,this.TimeBufferType),this.values=Fa(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Zd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(ex(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let f=c*s,m=f-s,p=f+s;for(let _=0;_!==s;++_){let M=i[f+_];if(M!==i[m+_]||M!==i[p+_]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let f=c*s,m=l*s;for(let p=0;p!==s;++p)i[m+p]=i[f+p]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)i[h+u]=i[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=2301;class Ls extends yi{constructor(t,i,s){super(t,i,s)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=2300;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Wc extends yi{}Wc.prototype.ValueTypeName="color";class rs extends yi{}rs.prototype.ValueTypeName="number";class Kd extends Is{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-i)/(o-i),u=t*c;for(let d=u+c;u!==d;u+=4)kn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class ls extends yi{InterpolantFactoryMethodLinear(t){return new Kd(this.times,this.values,this.getValueSize(),t)}}ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends yi{constructor(t,i,s){super(t,i,s)}}Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=2300;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class os extends yi{}os.prototype.ValueTypeName="vector";class Vc{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=si(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)i.push(ix(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(yi.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=tx(h);if(h=ju(h,1,d),u=ju(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new rs(".morphTargetInfluences["+i[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let f=d[1],m=o[f];if(!m)o[f]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(f,m,p,_,M){if(p.length!==0){let b=[],y=[];if(Xd(p,b,y,_),b.length!==0)M.push(new f(m,b,y))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let f=0;f<u.length;f++){let m=u[f].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let p={},_;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let M=0;M<m[_].morphTargets.length;M++)p[m[_].morphTargets[M]]=-1;for(let M in p){let b=[],y=[];for(let x=0;x!==m[_].morphTargets.length;++x){let R=m[_];b.push(R.time),y.push(R.morphTarget===M?1:0)}o.push(new rs(".morphTargetInfluence["+M+"]",b,y))}h=p.length*l}else{let p=".bones["+i[f].name+"]";s(os,p+".position",m,"pos",o),s(ls,p+".quaternion",m,"rot",o),s(os,p+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function nx(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Wc;case"quaternion":return ls;case"bool":case"boolean":return Ls;case"string":return Fs}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function ix(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=nx(t.type);if(t.times===void 0){let s=[],o=[];Xd(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var is={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class $d{constructor(t,i,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);if(f!==-1)u.splice(f,2);return this},this.getHandler=function(d){for(let f=0,m=u.length;f<m;f+=2){let p=u[f],_=u[f+1];if(p.global)p.lastIndex=0;if(p.test(d))return _}return null}}}var sx=new $d;class cs{constructor(t){this.manager=t!==void 0?t:sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={};class Jd extends Error{constructor(t,i){super(t);this.response=i}}class nl extends cs{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=is.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(Di[t]!==void 0){Di[t].push({onLoad:i,onProgress:s,onError:o});return}Di[t]=[],Di[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Di[t],f=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),p=m?parseInt(m):0,_=p!==0,M=0,b=new ReadableStream({start(y){x();function x(){f.read().then(({done:R,value:E})=>{if(R)y.close();else{M+=E.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:p});for(let ee=0,A=d.length;ee<A;ee++){let z=d[ee];if(z.onProgress)z.onProgress(w)}y.enqueue(E),x()}},(R)=>{y.error(R)})}}});return new Response(b)}else throw new Jd(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let f=/charset="?([^;"\s]*)"?/i.exec(c),m=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(m);return u.arrayBuffer().then((_)=>p.decode(_))}}}).then((u)=>{is.add(t,u);let d=Di[t];delete Di[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onLoad)p.onLoad(u)}}).catch((u)=>{let d=Di[t];if(d===void 0)throw this.manager.itemError(t),u;delete Di[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onError)p.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class jd extends cs{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=is.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let c=po("img");function h(){if(d(),is.add(t,this),i)i(this);a.manager.itemEnd(t)}function u(f){if(d(),o)o(f);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class Xc extends cs{constructor(t){super(t)}load(t,i,s,o){let a=new hn,l=new jd(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class Ro extends Gt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class Yc extends Ro{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var fc=new At,Qu=new H,ed=new H;class il{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qu),ed.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(ed),i.updateMatrixWorld(),fc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qd extends il{constructor(){super(new gn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=mr*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class qc extends Ro{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Qd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var td=new At,so=new H,pc=new H;class ef extends il{constructor(){super(new gn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();so.setFromMatrixPosition(t.matrixWorld),s.position.copy(so),pc.copy(s.position),pc.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(pc),s.updateMatrixWorld(),o.makeTranslation(-so.x,-so.y,-so.z),td.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}}class Ds extends Ro{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tf extends il{constructor(){super(new vo(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class vr extends Ro{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new tf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ns{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class Zc extends cs{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=is.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(i)i(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(is.add(t,u),i)i(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);is.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});is.add(t,h),a.manager.itemStart(t)}}var Kc="\\[\\]\\.:\\/",rx=new RegExp("["+Kc+"]","g"),$c="[^"+Kc+"]",ox="[^"+Kc.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",$c),lx=/(WCOD+)?/.source.replace("WCOD",ox),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),ux=new RegExp("^"+ax+lx+cx+hx+"$"),dx=["material","materials","bones","map"];class nf{constructor(t,i,s){let o=s||Xt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Xt{constructor(t,i,s){this.path=i,this.parsedPath=s||Xt.parseTrackName(i),this.node=Xt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new Xt(t,i,s);else return new Xt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let i=ux.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(dx.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===i||c.uuid===i)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=Xt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xt.Composite=nf;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Jc(t,i){if(i===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===xo||i===Ga){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===xo)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class ih extends cs{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new uf(i)}),this.register(function(i){return new df(i)}),this.register(function(i){return new vf(i)}),this.register(function(i){return new bf(i)}),this.register(function(i){return new Ef(i)}),this.register(function(i){return new pf(i)}),this.register(function(i){return new mf(i)}),this.register(function(i){return new gf(i)}),this.register(function(i){return new yf(i)}),this.register(function(i){return new hf(i)}),this.register(function(i){return new _f(i)}),this.register(function(i){return new ff(i)}),this.register(function(i){return new Mf(i)}),this.register(function(i){return new xf(i)}),this.register(function(i){return new lf(i)}),this.register(function(i){return new Sf(i)}),this.register(function(i){return new wf(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Ns.extractUrlBase(t);l=Ns.resolveURL(u,this.path)}else l=Ns.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new nl(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){i(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Tf){try{l[Ut.KHR_BINARY_GLTF]=new Af(t)}catch(f){if(o)o(f);return}a=JSON.parse(l[Ut.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Lf(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](u);if(!f.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[f.name]=f,l[f.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let f=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:l[f]=new cf;break;case Ut.KHR_DRACO_MESH_COMPRESSION:l[f]=new Rf(a,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:l[f]=new Cf;break;case Ut.KHR_MESH_QUANTIZATION:l[f]=new Pf;break;default:if(m.indexOf(f)>=0&&c[f]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function px(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class lf{constructor(t){this.parser=t,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new Le(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],Ei);let f=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new vr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ds(d),u.distance=f;break;case"spot":u=new qc(d),u.distance=f,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,Bi(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=i.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(i.cache,c,h)})}}class cf{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(t,i,s){let o=[];t.color=new Le(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],Ei),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Bn))}return Promise.all(o)}}class hf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class uf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Ie(c,c)}}return Promise.all(a)}}class df{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class ff{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class pf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new Le(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;i.sheenColor.setRGB(c[0],c[1],c[2],Ei)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,Bn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class mf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class gf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return i.attenuationColor=new Le().setRGB(c[0],c[1],c[2],Ei),Promise.all(a)}}class yf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class _f{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(i.specularColor=new Le().setRGB(c[0],c[1],c[2],Ei),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,Bn));return Promise.all(a)}}class xf{constructor(t){this.parser=t,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Mf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Wn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class vf{constructor(t){this.parser=t,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class bf{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Ef{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Sf{constructor(t){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:f}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,f,m,o.mode,o.filter).then(function(p){return p.buffer});else return l.ready.then(function(){let p=new ArrayBuffer(d*f);return l.decodeGltfBuffer(new Uint8Array(p),d,f,m,o.mode,o.filter),p})})}else return null}}class wf{constructor(t){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==li.TRIANGLES&&u.mode!==li.TRIANGLE_STRIP&&u.mode!==li.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),f=d.isGroup?d.children:[d],m=u[0].count,p=[];for(let _ of f){let M=new At,b=new H,y=new kn,x=new H(1,1,1),R=new Ot(_.geometry,_.material,m);for(let E=0;E<m;E++){if(h.TRANSLATION)b.fromBufferAttribute(h.TRANSLATION,E);if(h.ROTATION)y.fromBufferAttribute(h.ROTATION,E);if(h.SCALE)x.fromBufferAttribute(h.SCALE,E);R.setMatrixAt(E,M.compose(b,y,x))}for(let E in h)if(E==="_COLOR_0"){let w=h[E];R.instanceColor=new yr(w.array,w.itemSize,w.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE")_.geometry.setAttribute(E,h[E]);Gt.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),p.push(R)}if(d.isGroup)return d.clear(),d.add(...p),d;return p[0]})}}var Tf="glTF",Co=12,sf={JSON:1313821514,BIN:5130562};class Af{constructor(t){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,Co),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Tf)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-Co,a=new DataView(t,Co),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===sf.JSON){let u=new Uint8Array(t,Co+l,c);this.content=s.decode(u)}else if(h===sf.BIN){let u=Co+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Rf{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let f=th[d]||d.toLowerCase();c[f]=l[d]}for(let d in t.attributes){let f=th[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],p=br[m.componentType];u[f]=p.name,h[f]=m.normalized===!0}}return i.getDependency("bufferView",a).then(function(d){return new Promise(function(f,m){o.decodeDracoFile(d,function(p){for(let _ in p.attributes){let M=p.attributes[_],b=h[_];if(b!==void 0)M.normalized=b}f(p)},c,u,Ei,m)})})}}class Cf{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class Pf{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class sh extends Is{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-i,f=(s-i)/d,m=f*f,p=m*f,_=t*u,M=_-u,b=-2*p+3*m,y=p-m,x=1-b,R=y-m+f;for(let E=0;E!==c;E++){let w=l[M+E+c],ee=l[M+E+h]*d,A=l[_+E+c],z=l[_+E]*d;a[E]=x*w+R*ee+b*A+y*z}return a}}var mx=new kn;class If extends sh{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return mx.fromArray(a).normalize().toArray(a),a}}var li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rf={9728:xc,9729:za,9984:ld,9985:hd,9986:cd,9987:Mc},of={33071:od,33648:ad,10497:Cs},jc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gx={CUBICSPLINE:void 0,LINEAR:vc,STEP:ud},Qc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yx(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sd});return t.DefaultMaterial}function Os(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function Bi(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function _x(t,i,s){let o=!1,a=!1,l=!1;for(let d=0,f=i.length;d<f;d++){let m=i[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,f=i.length;d<f;d++){let m=i[d];if(o){let p=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(p)}if(a){let p=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(p)}if(l){let p=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(p)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],p=d[2];if(o)t.morphAttributes.position=f;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=p;return t.morphTargetsRelative=!0,t})}function xx(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Mx(t){let i,s=t.extensions&&t.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+eh(s.attributes);else i=t.indices+":"+eh(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+eh(t.targets[o]);return i}function eh(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function nh(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vx(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var bx=new At;class Lf{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new px,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new Xc(this.options.manager);else this.textureLoader=new Zc(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Os(a,c,o),Bi(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Ns.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=jc[o.type],c=br[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Yt(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=jc[o.type],u=br[o.componentType],d=u.BYTES_PER_ELEMENT,f=d*h,m=o.byteOffset||0,p=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0,M,b;if(p&&p!==f){let y=Math.floor(m/p),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+y+":"+o.count,R=i.cache.get(x);if(!R)M=new u(c,y*p,o.count*p/d),R=new Eo(M,p/d),i.cache.add(x,R);b=new As(R,h,m%p/d,_)}else{if(c===null)M=new u(o.count*h);else M=new u(c,m,o.count*h);b=new Yt(M,h,_)}if(o.sparse!==void 0){let y=jc.SCALAR,x=br[o.sparse.indices.componentType],R=o.sparse.indices.byteOffset||0,E=o.sparse.values.byteOffset||0,w=new x(l[1],R,o.sparse.count*y),ee=new u(l[2],E,o.sparse.count*h);if(c!==null)b=new Yt(b.array.slice(),b.itemSize,b.normalized);b.normalized=!1;for(let A=0,z=w.length;A<z;A++){let te=w[A];if(b.setX(te,ee[A*h]),h>=2)b.setY(te,ee[A*h+1]);if(h>=3)b.setZ(te,ee[A*h+2]);if(h>=4)b.setW(te,ee[A*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=_}return b})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],c=a.images[i],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(i,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=rf[m.magFilter]||za,d.minFilter=rf[m.minFilter]||Mc,d.wrapS=of[m.wrapS]||Cs,d.wrapT=of[m.wrapT]||Cs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==xc&&d.minFilter!==za,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((f)=>f.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(f){u=!0;let m=new Blob([f],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(f){return new Promise(function(m,p){let _=m;if(i.isImageBitmapLoader===!0)_=function(M){let b=new hn(M);b.needsUpdate=!0,m(b)};i.load(Ns.resolveURL(f,a.path),_,void 0,p)})}).then(function(f){if(u===!0)c.revokeObjectURL(h);return Bi(f,l),f.userData.mimeType=l.mimeType||vx(l.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[t]=d,d}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Ut.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Oi,jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Za,jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return me}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[Ut.KHR_MATERIALS_UNLIT]){let f=o[Ut.KHR_MATERIALS_UNLIT];l=f.getMaterialType(),u.push(f.extendParams(c,a,i))}else{let f=a.pbrMetallicRoughness||{};if(c.color=new Le(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let m=f.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],Ei),c.opacity=m[3]}if(f.baseColorTexture!==void 0)u.push(i.assignTexture(c,"map",f.baseColorTexture,Bn));if(c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0)u.push(i.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),u.push(i.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Hn;let d=a.alphaMode||Qc.OPAQUE;if(d===Qc.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===Qc.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==xn){if(u.push(i.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new Ie(1,1),a.normalTexture.scale!==void 0){let f=a.normalTexture.scale;c.normalScale.set(f,f)}}if(a.occlusionTexture!==void 0&&l!==xn){if(u.push(i.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==xn){let f=a.emissiveFactor;c.emissive=new Le().setRGB(f[0],f[1],f[2],Ei)}if(a.emissiveTexture!==void 0&&l!==xn)u.push(i.assignTexture(c,"emissiveMap",a.emissiveTexture,Bn));return Promise.all(u).then(function(){let f=new l(c);if(a.name)f.name=a.name;if(Bi(f,a),i.associations.set(f,{materials:t}),a.extensions)Os(o,f,a);return f})}createUniqueName(t){let i=Xt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,i).then(function(h){return af(h,c,i)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Mx(u),f=o[d];if(f)l.push(f.promise);else{let m;if(u.extensions&&u.extensions[Ut.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=af(new qt,u,i);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?yx(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(i.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],f=[];for(let p=0,_=d.length;p<_;p++){let M=d[p],b=l[p],y,x=u[p];if(b.mode===li.TRIANGLES||b.mode===li.TRIANGLE_STRIP||b.mode===li.TRIANGLE_FAN||b.mode===void 0){if(y=a.isSkinnedMesh===!0?new Fc(M,x):new re(M,x),y.isSkinnedMesh===!0)y.normalizeSkinWeights();if(b.mode===li.TRIANGLE_STRIP)y.geometry=Jc(y.geometry,Ga);else if(b.mode===li.TRIANGLE_FAN)y.geometry=Jc(y.geometry,xo)}else if(b.mode===li.LINES)y=new Nc(M,x);else if(b.mode===li.LINE_STRIP)y=new wo(M,x);else if(b.mode===li.LINE_LOOP)y=new Oc(M,x);else if(b.mode===li.POINTS)y=new Ui(M,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);if(Object.keys(y.geometry.morphAttributes).length>0)xx(y,a);if(y.name=i.createUniqueName(a.name||"mesh_"+t),Bi(y,a),b.extensions)Os(o,y,b);i.assignFinalMaterial(y),f.push(y)}for(let p=0,_=f.length;p<_;p++)i.associations.set(f[p],{meshes:t,primitives:p});if(f.length===1){if(a.extensions)Os(o,f[0],a);return f[0]}let m=new Nt;if(a.extensions)Os(o,m,a);i.associations.set(m,{meshes:t});for(let p=0,_=f.length;p<_;p++)m.add(f[p]);return m})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new gn(fd.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new vo(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return Bi(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];if(f){c.push(f);let m=new At;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[u])}return new qa(c,h)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let f=0,m=o.channels.length;f<m;f++){let p=o.channels[f],_=o.samplers[p.sampler],M=p.target,b=M.node,y=o.parameters!==void 0?o.parameters[_.input]:_.input,x=o.parameters!==void 0?o.parameters[_.output]:_.output;if(M.node===void 0)continue;l.push(this.getDependency("node",b)),c.push(this.getDependency("accessor",y)),h.push(this.getDependency("accessor",x)),u.push(_),d.push(M)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(f){let m=f[0],p=f[1],_=f[2],M=f[3],b=f[4],y=[];for(let x=0,R=m.length;x<R;x++){let E=m[x],w=p[x],ee=_[x],A=M[x],z=b[x];if(E===void 0)continue;if(E.updateMatrix)E.updateMatrix();let te=s._createAnimationTracks(E,w,ee,A,z);if(te)for(let I=0;I<te.length;I++)y.push(te[I])}return new Vc(a,void 0,y)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],f=u[1],m=u[2];if(m!==null)d.traverse(function(p){if(!p.isSkinnedMesh)return;p.bind(m,bx)});for(let p=0,_=f.length;p<_;p++)d.add(f[p]);return d})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new Ya;else if(u.length>1)d=new Nt;else if(u.length===1)d=u[0];else d=new Gt;if(d!==u[0])for(let f=0,m=u.length;f<m;f++)d.add(u[f]);if(a.name)d.userData.name=a.name,d.name=l;if(Bi(d,a),a.extensions)Os(s,d,a);if(a.matrix!==void 0){let f=new At;f.fromArray(a.matrix),d.applyMatrix4(f)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Nt;if(s.name)a.name=o.createUniqueName(s.name);if(Bi(a,s),s.extensions)Os(i,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,f=h.length;d<f;d++)a.add(h[d]);let u=(d)=>{let f=new Map;for(let[m,p]of o.associations)if(m instanceof jn||m instanceof hn)f.set(m,p);return d.traverse((m)=>{let p=o.associations.get(m);if(p!=null)f.set(m,p)}),f};return o.associations=u(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(hs[a.path]===hs.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(hs[a.path]){case hs.weights:u=rs;break;case hs.rotation:u=ls;break;case hs.position:case hs.scale:u=os;break;default:switch(s.itemSize){case 1:u=rs;break;case 2:case 3:default:u=os;break}break}let d=o.interpolation!==void 0?gx[o.interpolation]:vc,f=this._getArrayFromAccessor(s);for(let m=0,p=h.length;m<p;m++){let _=new u(h[m]+"."+hs[a.path],i.array,f,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(_);l.push(_)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=nh(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof ls?If:sh)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ex(t,i,s){let o=i.attributes,a=new Gn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new H(u[0],u[1],u[2]),new H(d[0],d[1],d[2])),h.normalized){let f=nh(br[h.componentType]);a.min.multiplyScalar(f),a.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let h=new H,u=new H;for(let d=0,f=l.length;d<f;d++){let m=l[d];if(m.POSITION!==void 0){let p=s.json.accessors[m.POSITION],{min:_,max:M}=p;if(_!==void 0&&M!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(M[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(M[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(M[2]))),p.normalized){let b=nh(br[p.componentType]);u.multiplyScalar(b)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new oi;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function af(t,i,s){let o=i.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=th[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(i.indices!==void 0&&!t.index){let c=s.getDependency("accessor",i.indices).then(function(h){t.setIndex(h)});a.push(c)}if(Ht.workingColorSpace!==Ei&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`);return Bi(t,i),Ex(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?_x(t,i.targets,s):t})}class rh extends bo{constructor(){super();let t=new He;t.deleteAttribute("uv");let i=new me({side:Ba}),s=new me,o=new Ds(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new re(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new re(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new re(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new re(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new re(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new re(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new re(t,s);f.position.set(-2.193,-0.369,-5.547),f.rotation.set(0,0.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let m=new re(t,Er(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let p=new re(t,Er(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(0.1,2.425,2.751),this.add(p);let _=new re(t,Er(17));_.position.set(14.904,12.198,-1.832),_.scale.set(0.15,4.265,6.331),this.add(_);let M=new re(t,Er(43));M.position.set(-0.462,8.89,14.52),M.scale.set(4.38,5.441,0.088),this.add(M);let b=new re(t,Er(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,0.1),this.add(b);let y=new re(t,Er(100));y.position.set(0,20,0),y.scale.set(1,0.1,1),this.add(y)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function Er(t){let i=new xn;return i.color.setScalar(t),i}var Ff="./cone-nkg3wyn5.glb";var Df="./tyre-ew7dp6ps.glb";var Nf="./barrier-red-sagyc5bd.glb";var Of="./barrier-white-z7a6s81z.glb";var Uf="./fence-d380zts6.glb";var Hf="./light-post-124gww23.glb";var Px=(t)=>new URL(t,import.meta.url).href,sl=["classic","twin","diagonal","retro","split","chevron"],Zf={helmet:"#ffd12e",helmetStripe:"#16161d",suit:"#e10600",gloves:"#f2f0ea",pattern:"stripe"},Bf={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},Ix=new Set;function Vn(t,i,s,o){let l=[],c=[],h=[];t.forEach((m)=>{let p=(m.y0+m.y1)/2,_=Math.max(0.01,(m.y1-m.y0)/2);for(let M=0;M<14;M++){let b=M/14*Math.PI*2,y=Math.cos(b),x=Math.sin(b),R=Math.sign(y)*Math.pow(Math.abs(y),0.72)*m.w,E=p+Math.sign(x)*Math.pow(Math.abs(x),0.8)*_;l.push(m.x,E,R),c.push(m.x*0.45,M/14*2)}});for(let m=0;m<t.length-1;m++)for(let p=0;p<14;p++){let _=(p+1)%14,M=m*14+p,b=m*14+_,y=(m+1)*14+p,x=(m+1)*14+_;h.push(M,y,b,b,y,x)}let u=(m,p)=>{let _=l.length/3;l.push(m.x,(m.y0+m.y1)/2,0),c.push(m.x*0.45,0.5);let M=t.indexOf(m)*14;for(let b=0;b<14;b++){let y=(b+1)%14;if(p)h.push(_,M+y,M+b);else h.push(_,M+b,M+y)}};u(t[0],!0),u(t[t.length-1],!1);let d=new qt;d.setAttribute("position",new Bt(l,3)),d.setAttribute("uv",new Bt(c,2)),d.setIndex(h),d.computeVertexNormals();let f=new re(d,i);return f.castShadow=!o,s.add(f),f}var kf=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],wi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},Lx={"2026":{...wi},"2022":{...wi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...wi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...wi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...wi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...wi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...wi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...wi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...wi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},Xn=new He(1,1,1),Io=new Qt(0.5,0.5,1,10),Us=new as(1,20,14),oh=new un(1,1),zf=new Map,Si=new Map,Gf=new Map;function Mn(t,i){let s=zf.get(t);if(!s)s=i(),zf.set(t,s);return s}function ll(t,i,s,o){let a=Gf.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Hi(l),a.anisotropy=4,a.colorSpace=Bn,Gf.set(t,a)}return a}function Fx(t){return ll(`tyre-${t}`,512,128,(i)=>{i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function Dx(t,i,s){return ll(`roundel-${t}-${i}-${s}`,256,256,(o)=>{o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}function Hs(){let t=ll("brick-seams",256,256,(i)=>{i.fillStyle="#f5f5f5",i.fillRect(0,0,256,256);let s=64,o=128;for(let a=0;a<4;a++){let l=a%2?-o/2:0;for(let c=-1;c<3;c++){let h=l+c*o,u=a*s,d=i.createLinearGradient(0,u,0,u+s);d.addColorStop(0,"rgba(255,255,255,0.20)"),d.addColorStop(0.18,"rgba(255,255,255,0)"),d.addColorStop(0.86,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.13)"),i.fillStyle=d,i.fillRect(h,u,o,s),i.strokeStyle="rgba(0,0,0,0.20)",i.lineWidth=3,i.strokeRect(h+1.5,u+1.5,o-3,s-3),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=1.5,i.beginPath(),i.moveTo(h+3,u+4),i.lineTo(h+o-3,u+4),i.stroke()}}});return t.wrapS=t.wrapT=Cs,t}var Wf=["stripe","split","band","plain"];function Nx(t,i){let s=[...t].reduce((a,l)=>a+l.charCodeAt(0)*7,0),o=["#ffd12e","#f2f0ea","#3671c6","#e10600","#2fbf71","#f47600","#16161d","#9b5de5"];return{helmet:o[s%o.length],helmetStripe:o[(s+3)%o.length],suit:i,gloves:o[(s+5)%o.length],pattern:Wf[s%Wf.length]}}function rl(t,i,s,o=!1,a="",l="2026",c="classic",h=Zf){let u=Lx[l]??wi,d=new Nt,f=new Nt;d.add(f);let m=(O,T=0.3)=>{let S=`p-${O}-${T}-${o}`,C=Si.get(S);if(!C)C=new Wn({color:new Le(O),map:Hs(),bumpMap:Hs(),bumpScale:0.6,roughness:Math.max(0.38,T),metalness:0,clearcoat:o?0:0.35,clearcoatRoughness:0.35,envMapIntensity:o?0.3:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Si.set(S,C);return C},p=(O,T=0.6)=>{let S=`f-${O}-${T}-${o}`,C=Si.get(S);if(!C)C=new me({color:new Le(O),map:Hs(),bumpMap:Hs(),bumpScale:0.6,roughness:Math.min(0.92,T+0.18),metalness:0,envMapIntensity:o?0.3:0.45,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Si.set(S,C);return C},_=m(t),M=m(i,0.36),b=m(s,0.4),y=m(`#${new Le(t).multiplyScalar(0.52).getHexString()}`,0.42),x=p("#141419",0.55),R=m("#1b1b22",0.34),E=p("#2c2c34",0.42),w=p("#c8ccd4",0.22),ee=p("#0a0d14",0.14),A=(O,T,S,C,J,W,j,_e=f,pe=!0)=>{let be=new re(Xn,j);return be.scale.set(O,T,S),be.position.set(C,J,W),be.castShadow=pe&&!o,_e.add(be),be},z=(O,T,S,C,J,W=1,j=1,_e=1)=>{let pe=new re(Us,J);return pe.scale.set(O*W,O*j,O*_e),pe.position.set(T,S,C),pe.castShadow=!o,f.add(pe),pe},te=(O,T,S,C,J=f)=>{let W=new H(...O),j=new H(...T),_e=j.clone().sub(W),pe=_e.length(),be=new re(Io,C);return be.scale.set(S*2,pe,S*2),be.position.copy(W).add(j).multiplyScalar(0.5),be.quaternion.setFromUnitVectors(new H(0,1,0),_e.normalize()),be.castShadow=!o,J.add(be),be},I=(O,T,S=0.1,C=0.028)=>{let J=T[0]-O[0],W=T[2]-O[2],j=Math.hypot(J,W),_e=A(j,C,S,(O[0]+T[0])/2,(O[1]+T[1])/2,(O[2]+T[2])/2,x);return _e.rotation.y=-Math.atan2(W,J),_e.rotation.z=Math.atan2(T[1]-O[1],j),_e},F=(O,T,S,C,J)=>{let W=Mn(O,()=>{let _e=new ja;return T.forEach(([pe,be],at)=>at===0?_e.moveTo(pe,be):_e.lineTo(pe,be)),_e.closePath(),new el(_e,{depth:S,bevelEnabled:!1})}),j=new re(W,C);return j.position.z=J,j.castShadow=!o,f.add(j),j},Z=(O,T,S,C,J,W=0,j=0)=>{if(!a)return;let _e=`rm-${a}-${i}-${t}-${o}`,pe=Si.get(_e);if(!pe)pe=new me({map:Dx(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Si.set(_e,pe);let be=new re(oh,pe);be.scale.set(C,C,1),be.position.set(O,T,S),be.rotation.set(W,J,j),be.renderOrder=2,f.add(be)};if(u.floor!=="none"){let O=u.halfW-0.14,T=F(`floor-${l}`,[[u.frontX+0.35,-0.5],[u.frontX+0.35,0.5],[0.9,O-0.04],[u.rearX-0.1,O],[u.tailX+0.05,O-0.2],[u.tailX+0.05,-(O-0.2)],[u.rearX-0.1,-O],[0.9,-(O-0.04)]],0.045,x,0);if(T.rotation.x=Math.PI/2,T.position.y=0.115,u.floor==="diffuser"||u.floor==="ground"){let S=A(0.58,0.035,0.98,u.tailX+0.3,0.38,0,x);S.rotation.z=0.34;let C=u.floor==="ground"?5:4;for(let J=0;J<C;J++){let W=(J/(C-1)-0.5)*1.05,j=A(0.52,0.2,0.022,u.tailX+0.28,0.24,W*0.88,x,f,!1);j.rotation.z=0.34}for(let J of[-1,1]){let W=A(0.54,0.24,0.03,u.tailX+0.28,0.26,J*0.5,x);W.rotation.z=0.34}}if(u.floor==="ground")for(let S of[-1,1]){let C=A(1.9,0.025,0.17,-0.55,0.16,S*(u.halfW-0.1),R);C.rotation.x=S*0.22;for(let W=0;W<3;W++){let j=A(0.5,0.13,0.02,0.15-W*0.55,0.13,S*(u.halfW-0.16),x,f,!1);j.rotation.y=S*0.1}let J=A(1.9,0.05,0.02,-0.55,0.21,S*(u.halfW-0.02),M,f,!1);J.rotation.x=S*0.22}}let B=u.helmetX;if(u.style==="classic50"){Vn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],_,f,o),Vn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],_,f,o);let O=z(0.24,2.26,0.48,0,x,0.28,0.82,0.95);O.castShadow=!1;let T=new re(Mn("grille-ring",()=>new ai(0.23,0.022,8,28)),w);T.position.set(2.28,0.48,0),T.rotation.y=Math.PI/2,T.scale.set(1,0.84,1),f.add(T),A(0.03,0.34,0.035,2.3,0.48,0,w,f,!1);let S=A(2.1,0.02,0.16,1.05,0.785,0,M,f,!1);S.rotation.z=-0.05;for(let C of[-1,1]){for(let J=0;J<5;J++)A(0.16,0.018,0.02,1.55-J*0.24,0.62,C*0.305,y,f,!1);Z(-1.25,0.58,C*0.285,0.42,C>0?0:Math.PI)}z(0.05,-1.35,0.76,0,w,1,0.5,1),Vn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],M,f,o)}else if(u.style==="cigar60"){Vn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],_,f,o),Vn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],_,f,o);let O=A(1.9,0.02,0.13,1.15,0.71,0,M,f,!1);O.rotation.z=-0.09,z(0.13,2.17,0.45,0,x,0.3,0.62,1.15),A(0.62,0.3,0.42,-0.92,0.66,0,E);for(let T of[-1,1]){let S=A(0.58,0.1,0.13,-0.92,0.82,T*0.16,w);S.rotation.x=T*0.35;for(let C=0;C<4;C++)te([-1.12+C*0.14,0.8,T*0.07],[-1.16+C*0.14,0.95,T*0.1],0.032,w);Z(0.55,0.52,T*0.285,0.4,T>0?0:Math.PI)}}else{let O=u.style==="ground22"||u.style==="active26",T=u.style==="raised90"||u.style==="groove00";if(u.style==="wedge70"||u.style==="turbo80"){Vn([{x:u.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],_,f,o);let C=A(1.7,0.02,0.3,1.62,0.535,0,M,f,!1);C.rotation.z=-0.24,Z(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(u.style==="hybrid14"){Vn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],_,f,o);let C=A(1.85,0.022,0.12,1.62,0.635,0,M,f,!1);C.rotation.z=-0.2,Z(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let C=T?0.42:0.27;Vn([{x:u.noseTip,w:0.085,y0:C-0.07,y1:C+0.07},{x:2.3,w:0.11,y0:C-0.02,y1:C+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],_,f,o);let J=A(1.95,0.024,0.13,1.72,T?0.605:0.585,0,M,f,!1);J.rotation.z=T?-0.16:-0.2;let W=A(1.95,0.02,0.035,1.72,T?0.59:0.57,0.085,y,f,!1);if(W.rotation.z=J.rotation.z,Z(2,T?0.575:0.535,0,0.27,0,-Math.PI/2+J.rotation.z,-Math.PI/2),O){for(let _e of[-1,1]){let pe=A(0.42,0.16,0.02,1.05,0.3,_e*0.3,x,f,!1);pe.rotation.y=_e*0.4;let be=A(0.3,0.12,0.02,0.72,0.28,_e*0.38,x,f,!1);be.rotation.y=_e*-0.3}te([2.05,0.56,0],[2.05,0.72,0],0.012,E),te([2.05,0.72,0],[2.22,0.72,0],0.01,E);let j=A(0.16,0.07,0.02,1.35,0.72,0,R,f,!1);j.rotation.z=0.1}}if(Vn([{x:0.95,w:u.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:u.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:u.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:u.bodyHalf-0.03,y0:0.3,y1:0.86}],_,f,o),u.sidepod!=="none"){let C=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,J=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26;for(let W of[-1,1]){let j=Vn([{x:0.72,w:J-0.06,y0:0.3,y1:0.66},{x:0.25,w:J,y0:0.24,y1:0.72},{x:-0.45,w:J-0.01,y0:0.24,y1:0.74},{x:-1.25,w:J-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],_,f,o);j.position.z=W*C;let _e=A(2.3,0.2,0.02,-0.5,0.36,W*(C+J-0.015),y,f,!1);_e.rotation.z=0.02;let pe=A(1.85,0.075,0.02,-0.38,0.58,W*(C+J-0.005),M,f,!1);pe.rotation.z=-0.035;let be=u.sidepod==="sculpted"?0.36:0.3,at=A(0.1,be,J*1.25,0.74,0.5,W*C,x);if(at.rotation.z=-0.08,A(0.05,0.035,J*1.32,0.76,0.5+be/2,W*C,M,f,!1),A(0.16,0.02,0.03,0.72,0.5,W*C,R,f,!1),u.sidepod==="rad")for(let De=0;De<4;De++)A(0.02,0.02,J*1.2,0.8,0.4+De*0.07,W*C,w,f,!1);let Re=O||u.style==="hybrid14"?5:3;for(let De=0;De<Re;De++){let je=A(0.3,0.016,J*1.05,-0.42-De*0.19,0.735,W*C,x,f,!1);je.rotation.z=0.18}if(u.chimneys){let De=A(0.3,0.22,0.05,-0.85,0.8,W*(C+0.12),R,f,!1);De.rotation.z=0.25;let je=A(0.34,0.025,0.3,-1.35,0.72,W*(C+0.1),b,f,!1);je.rotation.z=0.2}if(Z(-0.15,0.5,W*(C+J+0.02),0.34,W>0?0:Math.PI),u.barge){let De=A(0.55,0.3,0.025,0.95,0.42,W*0.7,x);De.rotation.y=W*0.35;let je=A(0.4,0.22,0.02,0.78,0.38,W*0.6,R,f,!1);je.rotation.y=W*0.5}if(O)A(0.4,0.02,0.22,0.55,0.74,W*(C+0.18),R,f,!1).rotation.set(W*0.15,W*-0.25,0.12)}}if(Vn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:u.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],_,f,o),u.fin)F(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[u.tailX+0.4,0.98],[u.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,M,-0.0175);if(u.gills)for(let C of[-1,1])for(let J=0;J<4;J++){let W=A(0.26,0.018,0.02,-1.05-J*0.24,0.8-J*0.03,C*(0.27-J*0.028),x,f,!1);W.rotation.z=0.3}if(u.airbox==="tall")Vn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],M,f,o),z(0.15,-0.28,1.16,0,x,0.35,1.05,0.95);else if(u.airbox==="small")Vn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],R,f,o),z(0.11,-0.38,0.94,0,x,0.35,0.8,1.1);else if(u.airbox==="modern"){Vn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],R,f,o),z(0.16,-0.3,1,0,x,0.32,0.78,1.05);let C=new re(Mn("airbox-lip",()=>new ai(0.155,0.018,8,26)),M);C.position.set(-0.31,1,0),C.rotation.y=Math.PI/2,C.scale.set(1,0.8,1),f.add(C),A(0.2,0.05,0.3,-0.55,1.19,0,M,f,!1);for(let J of[-1,1])A(0.16,0.07,0.07,-0.48,1.08,J*0.24,M,f,!1),te([-0.7,1.1,J*0.1],[-0.78,1.3,J*0.12],0.008,x)}}let de=A(0.82,0.06,0.44,B+0.08,u.openFace?Math.min(0.8,u.helmetY-0.14):u.helmetY-0.14,0,x);if(de.rotation.z=0.03,A(0.34,0.24,0.44,B-0.4,u.helmetY-0.12,0,R),u.windscreen){let O=A(0.03,0.2,0.42,B+0.52,u.helmetY-0.02,0,ee,f,!1);O.rotation.z=-0.5}if(u.rollbar)te([B-0.42,u.helmetY-0.18,-0.2],[B-0.5,u.helmetY+0.22,0],0.028,w),te([B-0.42,u.helmetY-0.18,0.2],[B-0.5,u.helmetY+0.22,0],0.028,w);let D=new Nt;f.add(D);let ue=u.openFace?p("#e8e2d4",0.8):m(h.suit,0.62),K=m(h.helmet,0.22),ye=m(h.helmetStripe,0.3),le=p(h.gloves,0.75),Ye=(O,T,S,C,J,W=1,j=1,_e=1)=>{let pe=new re(Us,J);return pe.scale.set(O*W,O*j,O*_e),pe.position.set(T,S,C),pe.castShadow=!o,D.add(pe),pe};{let O=new re(Mn("brick-torso",()=>new Qt(0.19,0.26,0.42,4)),ue);O.position.set(B-0.08,u.helmetY-0.32,0),O.rotation.y=Math.PI/4,O.scale.set(1.15,1,1.35),O.castShadow=!o,D.add(O)}let We=[];for(let O of[-1,1]){let T=new re(Xn,ue);T.scale.set(0.2,0.16,0.16),T.position.set(B-0.02,u.helmetY-0.2,O*0.25),T.castShadow=!o,D.add(T);let S=[B+0.16,u.helmetY-0.3,O*0.27];te([B-0.02,u.helmetY-0.22,O*0.24],S,0.052,ue,f);let C=new re(Io,ue);if(C.castShadow=!o,f.add(C),We.push({mesh:C,elbow:new H(...S),side:O}),h.pattern!=="plain"&&!u.openFace)te([B-0.02,u.helmetY-0.18,O*0.25],[S[0],S[1]+0.035,S[2]],0.02,ye,D)}if(!u.openFace){let O=A(0.3,0.16,0.34,B+0.08,u.helmetY-0.26,0,ye,D,!1);O.rotation.z=0.35;for(let T of[-1,1]){let S=A(0.34,0.05,0.07,B+0.02,u.helmetY-0.2,T*0.1,x,D,!1);S.rotation.z=0.5}}let nt=Ye(0.19,B,u.helmetY,0,K,1.12,0.98,0.95);nt.castShadow=!o;{let O=new re(Mn("helmet-stud",()=>new Qt(0.062,0.062,0.045,14)),ye);O.position.set(B-0.02,u.helmetY+0.19,0),O.castShadow=!o,D.add(O)}if(h.pattern==="stripe"||h.pattern==="band"){let O=new re(Mn("helmet-band",()=>new ai(0.185,h.pattern==="band"?0.07:0.042,8,22,Math.PI)),ye);O.position.set(B,u.helmetY,0),O.scale.set(1.12,0.95,1.7),D.add(O)}else if(h.pattern==="split"){let O=Ye(0.188,B,u.helmetY+0.004,0.055,ye,1.12,0.95,0.62);O.castShadow=!1}if(u.openFace){Ye(0.13,B+0.1,u.helmetY-0.04,0,p("#c89878",0.7),0.85,0.9,0.9);let O=A(0.1,0.07,0.26,B+0.15,u.helmetY+0.03,0,ee,D,!1);O.rotation.z=-0.1,A(0.3,0.035,0.34,B-0.02,u.helmetY+0.03,0,x,D,!1)}else{let O=A(0.16,0.09,0.27,B+0.15,u.helmetY+0.03,0,ee,D,!1);O.rotation.z=-0.18;let T=A(0.02,0.025,0.24,B+0.2,u.helmetY+0.085,0,p("#dfe8f2",0.25),D,!1);T.rotation.z=-0.18,A(0.14,0.07,0.2,B+0.14,u.helmetY-0.11,0,K,D,!1)}let _t=u.openFace?0.21:0.205,Me=new H(B+0.42,u.helmetY-0.1,0),Ae=new Nt;Ae.position.copy(Me),Ae.rotation.z=-0.1,f.add(Ae);let Ge=new re(Mn(`steer-${_t}`,()=>new ai(_t,u.openFace?0.017:0.024,10,28)),u.openFace?p("#5a3a22",0.6):x);Ge.rotation.y=Math.PI/2,Ge.scale.set(1,0.84,1),Ge.castShadow=!o,Ae.add(Ge);let Je=[],Ue=null;if(!u.openFace){A(0.035,0.045,_t*1.72,0,-0.01,0,R,Ae,!1),A(0.035,_t*0.95,0.05,0,-_t*0.42,0,R,Ae,!1),A(0.05,0.13,0.21,0.005,0.01,0,R,Ae,!1);let O=document.createElement("canvas");O.width=256,O.height=160;let T=O.getContext("2d"),S=new Hi(O);S.colorSpace=Bn,S.anisotropy=4,Ue={canvas:O,ctx:T,tex:S,key:""};let C=new re(oh,new xn({map:S,toneMapped:!1}));C.scale.set(0.21,0.13,1),C.position.set(-0.022,0.012,0),C.rotation.y=-Math.PI/2,Ae.add(C);for(let W=0;W<10;W++){let j=W<5?"#2fbf71":W<8?"#ffd12e":"#e10600",_e=new me({color:"#1c1c22",emissive:new Le(j),emissiveIntensity:0.06,roughness:0.4}),pe=new re(Us,_e);pe.scale.setScalar(0.0115),pe.position.set(-0.038,0.082,(W-4.5)*0.0195),Ae.add(pe),Je.push(_e)}["#e10600","#ffd12e","#2fbf71","#3671c6","#f47600","#e8e4da"].forEach((W,j)=>{let _e=j%2===0?-1:1,pe=new re(Us,p(W,0.45));pe.scale.set(0.012,0.012,0.016),pe.position.set(-0.024,0.045-Math.floor(j/2)*0.042,_e*0.128),Ae.add(pe)});for(let W of[-1,1]){let j=new re(Io,E);j.scale.set(0.034,0.02,0.034),j.rotation.z=Math.PI/2,j.position.set(-0.02,-0.062,W*0.075),Ae.add(j)}}else A(0.03,0.035,_t*1.8,0,0,0,p("#5a3a22",0.6),Ae,!1),A(0.03,_t*1.5,0.035,0,0,0,p("#5a3a22",0.6),Ae,!1);te([B+0.52,u.helmetY-0.14,0],[B+0.74,u.helmetY-0.26,0],0.028,E);for(let O of[-1,1]){let T=new re(Us,u.openFace?p("#7a5a3a",0.75):le);T.scale.set(0.05,0.06,0.05),T.position.set(-0.015,0.035,O*_t*0.94),T.castShadow=!o,Ae.add(T);let S=new re(Us,ue);S.scale.set(0.034,0.042,0.036),S.position.set(-0.075,0.02,O*_t*0.9),Ae.add(S)}if(u.halo){let O=[new H(-0.52,0.84,-0.32),new H(-0.28,0.99,-0.46),new H(0.22,1.03,-0.48),new H(0.62,0.97,-0.32),new H(0.78,0.9,0),new H(0.62,0.97,0.32),new H(0.22,1.03,0.48),new H(-0.28,0.99,0.46),new H(-0.52,0.84,0.32)],T=new re(Mn("halo",()=>new tl(new $a(O),42,0.024,10)),R);T.castShadow=!o,f.add(T);let S=A(0.38,0.15,0.035,0.86,0.78,0,_);S.rotation.z=-0.62}for(let O of[-1,1]){let T=u.openFace?0.42:0.52;if(te([B+0.62,u.helmetY-0.14,O*(u.bodyHalf-0.02)],[B+0.7,u.helmetY-0.04,O*T],0.014,x),u.mirrors==="round"){let S=z(0.055,B+0.7,u.helmetY-0.02,O*(T+0.02),w,0.45,1,1);S.castShadow=!1}else A(0.055,0.095,0.175,B+0.72,u.helmetY-0.01,O*(T+0.02),_,f,!1),A(0.016,0.078,0.155,B+0.69,u.helmetY-0.01,O*(T+0.02),p("#a9c4d8",0.08),f,!1)}let gt=new Nt;f.add(gt);let it=null;if(u.fw!=="none"){let O=u.noseTip-0.18,T=u.fwW/2,S=u.fw==="small"||u.fw==="simple"?2:u.fw==="standard"?3:4;for(let C=0;C<S;C++){let J=u.fwW-C*0.14,W=A(0.5-C*0.07,0.03,J,O-C*0.1,0.09+C*0.075,0,C===0?R:C===S-1?M:b,gt);W.rotation.z=-0.04+C*0.17}for(let C of[-1,1]){let J=A(0.46,0.025,0.3,O,0.13,C*(T-0.12),R,gt,!1);if(J.rotation.x=C*-0.38,C===1)it=J;gt.add(F(`fw-ep-${l}`,[[O-0.34,0.05],[O+0.3,0.05],[O+0.3,0.28],[O-0.05,0.37],[O-0.34,0.29]],0.03,b,C*T-0.015));for(let W=0;W<3;W++){let j=A(0.3,0.016,0.02,O-0.02,0.16+W*0.07,C*(T+0.012),x,gt,!1);j.rotation.z=0.22}if(S>=3)A(0.26,0.022,0.32,O-0.12,0.36,C*(T-0.18),R,gt,!1).rotation.set(C*0.12,C*-0.2,0.3),A(0.2,0.02,0.16,O+0.05,0.3,C*(T-0.05),M,gt,!1).rotation.set(C*0.3,0,0.15);te([O,0.13,C*0.1],[u.noseTip-0.05,0.28,C*0.05],0.022,x)}}let et;if(u.rw==="none"||u.rw==="lip"){if(u.rw==="lip"){let O=A(0.22,0.025,u.rwW,u.tailX+0.08,u.rwY,0,_);O.rotation.z=0.3}et=new re(Xn,x),et.scale.set(0.001,0.001,0.001),et.visible=!1,f.add(et)}else{let O=u.tailX+0.16;if(u.beam)for(let C=0;C<2;C++){let J=A(0.28-C*0.05,0.032,u.rwW*0.92,O+0.02-C*0.07,0.56+C*0.11,0,R);J.rotation.z=0.3+C*0.12}let T=A(0.42,0.04,u.rwW,O,u.rwY-0.08,0,b);T.rotation.z=0.34,et=new re(Mn(`drs-${u.rwW}`,()=>new He(0.36,0.035,u.rwW)),b),et.position.set(O-0.16,u.rwY+0.04,0),et.rotation.z=0.42,et.castShadow=!o,f.add(et);let S=new re(Xn,M);if(S.scale.set(0.02,0.055,u.rwW),S.position.set(-0.18,0.03,0),et.add(S),!u.drs){let C=new re(Xn,x);C.scale.set(0.001,0.001,0.001),C.visible=!1,f.add(C),et=C}if(te([O+0.24,0.66,0],[O,u.rwY-0.08,0],0.045,x),u.drs)A(0.2,0.12,0.14,O-0.06,u.rwY-0.02,0,x,f,!1);for(let C of[-1,1]){F(`rw-ep-${l}`,[[O+0.3,u.rwY-0.46],[O-0.32,u.rwY-0.38],[O-0.32,u.rwY+0.16],[O+0.08,u.rwY+0.14],[O+0.3,u.rwY-0.12]],0.03,_,C*(u.rwW/2+0.005)-0.015);for(let W=0;W<3;W++){let j=A(0.38,0.018,0.02,O-0.1,u.rwY-0.28+W*0.09,C*(u.rwW/2+0.028),x,f,!1);j.rotation.z=0.25}let J=A(0.5,0.06,0.015,O-0.02,u.rwY+0.08,C*(u.rwW/2+0.025),M,f,!1);if(J.rotation.z=0.06,Z(O-0.02,u.rwY-0.08,C*(u.rwW/2+0.034),0.28,C>0?0:Math.PI),u.rw==="high")te([u.rearX-0.55,0.55,C*0.18],[O-0.05,u.rwY-0.1,C*0.3],0.03,E)}}if(u.exhaust==="side")for(let O of[-1,1])te([1.5,0.5,O*0.3],[-0.6,0.44,O*0.36],0.045,w),te([-0.6,0.44,O*0.36],[-1.7,0.5,O*0.24],0.05,w);else if(u.exhaust==="trumpet")for(let O of[-1,1])te([-0.7,0.6,O*0.24],[-1.8,0.52,O*0.2],0.04,w);else{let O=new re(Mn("exhaust",()=>new Qt(0.055,0.068,0.24,12)),E);if(O.rotation.z=Math.PI/2,O.position.set(u.tailX+0.24,0.62,0),f.add(O),u.exhaust==="modern"||u.exhaust==="turbo")for(let T of[-1,1]){let S=new re(Mn("wastegate",()=>new Qt(0.026,0.03,0.18,8)),w);S.rotation.z=Math.PI/2,S.position.set(u.tailX+0.26,0.56,T*0.11),f.add(S)}if(u.exhaust==="rear"){let T=O.clone();T.position.z=0.14,O.position.z=-0.14,f.add(T)}}let we=new me({color:"#550000",emissive:new Le("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(u.floor!=="none")A(0.06,0.24,0.13,u.tailX+0.02,0.52,0,we,f,!1);else z(0.045,u.tailX+0.06,0.55,0,we,0.6,1,1);let Ne=`tyre-mat-${u.tyre}-${o}`,G=Si.get(Ne);if(!G)G=new me({map:Fx(u.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Si.set(Ne,G);let st=p("#8f96a3",0.3),Fe=[],ot=[],Pe=[],ft=[],ke=[[u.frontX,-1,!0],[u.frontX,1,!0],[u.rearX,-1,!1],[u.rearX,1,!1]];for(let[O,T,S]of ke){let C=S?u.tyreRF:u.tyreRR,J=S?u.tyreWF:u.tyreWR,W=J/2,j=new Nt;j.position.set(O,C,T*(u.halfW-W));let _e=new Nt;j.add(_e);let pe=Mn(`tyre-${C}-${J}`,()=>{let lt=[new Ie(C*0.52,-W),new Ie(C*0.86,-W),new Ie(C*0.985,-W*0.82),new Ie(C,-W*0.45),new Ie(C,W*0.45),new Ie(C*0.985,W*0.82),new Ie(C*0.86,W),new Ie(C*0.52,W)];return new To(lt,40)}),be=new re(pe,G);be.rotation.x=Math.PI/2,be.castShadow=!o,_e.add(be);let at=T*(W+0.004);if(u.rim==="spoke"){let lt=new re(Mn(`rimring-${C}`,()=>new ai(C*0.54,0.028,8,28)),w);lt.position.z=at,_e.add(lt);for(let Pt=0;Pt<12;Pt++){let q=new re(Xn,w);q.scale.set(0.012,C*1.04,0.012),q.position.z=at,q.rotation.z=Pt/12*Math.PI*2,_e.add(q)}let xt=new re(Us,w);xt.scale.set(0.07,0.07,0.05),xt.position.z=at,_e.add(xt)}else{let lt=new re(Mn(`rim-${C}-${J}`,()=>new Qt(C*0.54,C*0.54,J*0.92,28)),u.rim==="cover"?R:st);if(lt.rotation.x=Math.PI/2,_e.add(lt),u.rim==="cover"){let Pt=new re(Mn(`coverring-${C}`,()=>new ai(C*0.4,0.02,8,32)),M);Pt.position.z=at,_e.add(Pt);let q=new re(Xn,M);q.scale.set(0.07,C*0.95,0.02),q.position.z=at,_e.add(q)}else for(let Pt=0;Pt<5;Pt++){let q=new re(Xn,u.rim==="steel"?st:R);q.scale.set(0.07,C*1.02,0.035),q.position.z=at,q.rotation.z=Pt/5*Math.PI*2,_e.add(q)}let xt=new re(Mn("hubnut",()=>new Qt(0.062,0.062,0.06,6)),M);xt.rotation.x=Math.PI/2,xt.position.z=T*(W+0.02),_e.add(xt)}if(u.tyre!=="tread"){let lt=new me({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),xt=new re(Mn(`ring-${C}`,()=>new ai(C*0.8,0.018,8,40)),lt);xt.position.z=T*(W+0.002),_e.add(xt),ft.push(lt)}let Re=new me({color:"#1a0500",emissive:new Le("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),De=new re(Mn("brakedisc",()=>new Qt(0.13,0.13,0.05,16)),Re);if(De.rotation.x=Math.PI/2,De.position.z=T*(W-0.05),j.add(De),Pe.push(Re),u.fw!=="none"){let lt=A(S?0.36:0.28,S?0.36:0.3,0.14,O+0.05,C+0.02,T*(u.halfW-J-0.06),x);lt.rotation.z=-0.06,A(0.2,0.2,0.03,O+0.22,C+0.04,T*(u.halfW-J-0.06),R,f,!1)}if(f.add(j),ot.push(_e),S)Fe.push(j);let je=C,mt=T*(u.halfW-J+0.04),Ve=T*(u.bodyHalf-0.06);if(u.openFace)te([O+0.3,je+0.12,Ve],[O,je+0.14,mt],0.024,E),te([O-0.3,je+0.12,Ve],[O,je+0.14,mt],0.024,E),te([O+0.32,je-0.14,Ve],[O,je-0.12,mt],0.024,E),te([O-0.32,je-0.14,Ve],[O,je-0.12,mt],0.024,E);else I([O+0.34,je+0.15,Ve],[O+0.04,je+0.17,mt]),I([O-0.34,je+0.15,Ve],[O-0.04,je+0.17,mt]),I([O+0.36,je-0.15,Ve],[O+0.04,je-0.13,mt],0.11,0.032),I([O-0.36,je-0.15,Ve],[O-0.04,je-0.13,mt],0.11,0.032),te([O+(S?0.18:-0.2),je+0.42,T*0.24],[O,je+0.18,mt],0.02,E),te([O-0.3,je+0.02,Ve],[O-0.06,je,mt],0.018,E)}if(c!=="classic"){let O=u.style==="classic50"||u.style==="cigar60",T=u.style==="wedge70"||u.style==="turbo80",S=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,C=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26,J=O?0.3:S+C-0.005,W=u.style==="cigar60"?1.15:O?1.7:2.25,j=u.style==="cigar60"?-0.32:O?0.05:-0.48,_e=O?0.36:0.3,pe=O?0.72:0.7,be=u.style==="hybrid14"?1.5:O?1.1:T?1.62:1.68,at=u.style==="classic50"?0.78:u.style==="cigar60"?0.71:T?0.535:u.style==="hybrid14"?0.64:0.6,Re=O?-0.06:T?-0.24:-0.2,De=O?1.7:T?1.6:1.55,je=u.style!=="cigar60",mt=O?-1.35:-1.38,Ve=O?0.72:0.905,lt=O?0.18:0.14,xt=O?0.95:1.3,Pt=(tt,dt,Rt,St,tn,en,an,ci=0,ds=0,fs=0)=>{let ps=A(tt,dt,Rt,St,tn,en,an,f,!1);return ps.rotation.set(ci,ds,fs),ps},q=(tt,dt,Rt,St,tn,en=0,an=0)=>Pt(tt,0.024,dt,be+Rt,at+Rt*Re+en,St,tn,0,an,Re),Ce=(tt,dt,Rt,St,tn,en=0,an=0)=>{if(je)Pt(tt,0.024,dt,mt+Rt,Ve+Rt*lt+en,St,tn,0,an,lt)},xe=(tt,dt,Rt,St,tn)=>{for(let en of[-1,1])Pt(tt,dt,0.028,Rt,St,en*J,tn)},Ee=(tt,dt,Rt,St=0)=>{for(let tn of[-1,1])F(`pat-${tt}`,dt,0.028+St,Rt,tn*J-0.014-St/2)},Xe=j-W/2,ze=j+W/2;if(c==="twin"){let tt=O?0.115:0.07,dt=O?0.095:0.075;q(De,O?0.09:0.07,0,0,_,0.014),Ce(xt,O?0.09:0.07,0,0,_,0.014);for(let Rt of[-1,1])q(De*0.86,dt,-0.06,Rt*tt,M),Ce(xt,dt,0,Rt*tt,M);xe(W,0.055,j,O?0.64:0.66,M),xe(W,0.04,j,O?0.55:0.575,b)}else if(c==="diagonal"){let tt=O?Xe:-1.325,dt=O?ze:0.625;Ee(`diag-main-${l}`,[[tt,pe],[tt+0.45,pe],[dt-0.35,_e],[dt-0.8,_e]],M),Ee(`diag-wing-${l}`,[[dt-0.55,pe],[dt-0.36,pe],[dt,_e+0.1],[dt-0.19,_e+0.1]],b);let Rt=O?0.42:T?0.44:0.16;q(O||T?0.26:0.22,Rt,0.34,0,M,0.02,0.52),q(0.2,Rt*1.08,-0.08,0,b,0.02,0.52),Ce(0.24,O?0.34:0.36,0.05,0,M,0.02,0.52)}else if(c==="retro"){let tt=(_e+pe)/2;xe(W,0.11,j,pe-0.055,M),xe(W,0.07,j,tt+0.015,b),xe(W,0.11,j,_e+0.085,M);let dt=O?[0.4,0.44,0.48]:T?[0.5,0.56,0.62]:[0.2,0.24,0.28];q(0.16,dt[0],0.44,0,M,0.012),q(0.14,dt[1],0.16,0,b,0.012),q(0.16,dt[2],-0.14,0,M,0.012),Ce(0.18,O?0.36:0.4,0.1,0,b,0.012),Ce(0.14,O?0.32:0.36,-0.16,0,M,0.012)}else if(c==="split"){xe(W,O?0.32:0.3,j,O?0.46:0.42,b),xe(W,0.055,j,O?0.655:0.6,M);let tt=O?0.24:T?0.3:0.11,dt=O?0.12:T?0.15:0.057;q(De*0.88,tt,-0.04,-dt,M,0.002),q(De*0.88,tt,-0.04,dt,b,0.002);let Rt=O?0.2:0.2;Ce(xt,Rt,0,-Rt/2,M,0.002),Ce(xt,Rt,0,Rt/2,b,0.002)}else if(c==="chevron"){let tt=(_e+pe)/2,dt=O?Xe:-1.3,Rt=O?ze:0.35;Ee(`chev-main-${l}`,[[dt,pe],[Rt,tt],[dt,_e],[dt,_e+0.14],[dt+0.75,tt],[dt,pe-0.14]],M),Ee(`chev-wing-${l}`,[[dt,pe-0.08],[dt+0.95,tt],[dt,_e+0.08],[dt,_e+0.16],[dt+0.38,tt],[dt,pe-0.16]],b,0.004);let St=O?0.66:T?0.6:0.46,tn=O?0.14:0.09,en=O?0.15:T?0.14:0.075;for(let an of[-1,1])if(Pt(St,0.024,tn,be+0.12,at+0.12*Re+0.01,an*en,M,an*0.3,an*0.52,Re),Pt(St*0.8,0.024,tn*0.8,be-0.34,at-0.34*Re+0.01,an*en*0.9,b,an*0.3,an*0.52,Re),je)Pt(St*0.85,0.024,tn,mt+0.05,Ve+0.05*lt+0.01,an*en*0.95,M,an*0.34,an*0.52,lt)}}if(!o){let O=[],T=(W,j,_e,pe,be,at=0.24)=>{for(let Re=W;Re<=j+0.001;Re+=at)O.push([Re,_e,pe,be])};if(u.floor!=="none")for(let W of[-1,1])T(u.tailX+0.55,u.frontX+0.1,0.155,W*(u.halfW-0.24),s);if(u.sidepod!=="none"){let W=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5;for(let j of[-1,1])T(-1.15,0.35,0.755,j*W,t),T(-1.15,0.35,0.755,j*(W+0.17),i)}if(u.fw!=="none"){let W=u.noseTip-0.18;for(let j=-u.fwW/2+0.16;j<=u.fwW/2-0.15;j+=0.24)O.push([W,0.135,j,s])}if(u.rw!=="none"&&u.rw!=="lip")for(let W=-u.rwW/2+0.13;W<=u.rwW/2-0.12;W+=0.24)O.push([u.tailX+0.02,u.rwY+0.1,W,i]);let S=u.style==="classic50"?0.8:u.style==="cigar60"?0.72:0.66;for(let W=0;W<5;W++){let j=1.05+W*0.26;O.push([j,S-W*0.055,0,i])}let C=new Ot(Mn("brick-stud",()=>new Qt(0.052,0.052,0.038,12)),new me({roughness:0.5,metalness:0}),O.length),J=new Gt;O.forEach(([W,j,_e,pe],be)=>{J.position.set(W,j,_e),J.rotation.set(0,0,0),J.scale.set(1,1,1),J.updateMatrix(),C.setMatrixAt(be,J.matrix),C.setColorAt(be,new Le(pe))}),C.castShadow=!0,f.add(C)}if(!o){let O=ll("blob",128,64,(J)=>{let W=J.createRadialGradient(64,32,4,64,32,62);W.addColorStop(0,"rgba(0,0,0,0.5)"),W.addColorStop(0.72,"rgba(0,0,0,0.28)"),W.addColorStop(1,"rgba(0,0,0,0)"),J.fillStyle=W,J.save(),J.translate(64,32),J.scale(1,0.5),J.translate(-64,-32),J.fillRect(0,-32,128,128),J.restore()}),T="blob-mat",S=Si.get("blob-mat");if(!S)S=new xn({map:O,transparent:!0,depthWrite:!1}),Si.set("blob-mat",S);let C=new re(oh,S);C.scale.set(u.noseTip-u.tailX+0.5,u.halfW*2+0.45,1),C.rotation.x=-Math.PI/2,C.position.set((u.noseTip+u.tailX)/2,0.012,0),C.renderOrder=1,f.add(C)}return{group:d,proc:f,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:Fe,extraFront:Fe,extraSpin:ot,allWheels:[],steering:Ae,forearms:We,wheelR:_t,wheelCentre:Me,driverBody:D,shiftLights:Je,dash:Ue,frontWing:gt,fwFlap:it,drsFlap:et,brakeGlow:Pe,rainLight:we,compoundRings:ft}}function ln(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Hi(o);return l.wrapS=l.wrapT=Cs,l.repeat.set(i,i),l.anisotropy=8,l.colorSpace=Bn,l}function ki(t,i,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],f=0;for(let p=0;p<c;p++){let _=t[p],M=t[(p+1)%c],b=t[(p-1+c)%c],y=M[0]-b[0],x=M[1]-b[1],R=Math.hypot(y,x)||1;y/=R,x/=R;let E=-x,w=y,ee=_[0]+E*o,A=_[1]+w*o,z=s+(l?l[p]??0:0);h.set([ee+E*i,z,A+w*i],p*6),h.set([ee-E*i,z,A-w*i],p*6+3),u.set([f*a,1],p*4),u.set([f*a,0],p*4+2),f+=Math.hypot(M[0]-_[0],M[1]-_[1]);let te=(p+1)%c;d.push(p*2,te*2,p*2+1,p*2+1,te*2,te*2+1)}let m=new qt;return m.setAttribute("position",new Yt(h,3)),m.setAttribute("uv",new Yt(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function us(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let c=l.getContext("2d");c.fillStyle=i,c.fillRect(0,0,l.width,l.height),c.strokeStyle=s,c.lineWidth=Math.max(4,l.height*0.045),c.strokeRect(c.lineWidth,c.lineWidth,l.width-c.lineWidth*2,l.height-c.lineWidth*2),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=l.height*0.54;c.font=`bold ${h}px sans-serif`;while(c.measureText(t).width>l.width*0.88&&h>12)h*=0.9,c.font=`bold ${h}px sans-serif`;c.fillText(t,l.width/2,l.height/2+h*0.04);let u=new Hi(l);return u.colorSpace=Bn,u.anisotropy=8,new re(new un(o,a),new me({map:u,roughness:0.55}))}function Ox(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),c=[],h=0;for(let d=0;d<o;d++){let f=t[d],m=t[(d+1)%o],p=t[(d-1+o)%o],_=m[0]-p[0],M=m[1]-p[1],b=Math.hypot(_,M)||1;_/=b,M/=b;let y=-M,x=_,R=i[d]??0,E=s+Math.min(26,R*1.1);a.set([f[0]+y*s,R-0.04,f[1]+x*s],d*12),a.set([f[0]+y*E,-0.12,f[1]+x*E],d*12+3),a.set([f[0]-y*s,R-0.04,f[1]-x*s],d*12+6),a.set([f[0]-y*E,-0.12,f[1]-x*E],d*12+9);let w=h*0.045;l.set([w,1,w,0,w,1,w,0],d*8),h+=Math.hypot(m[0]-f[0],m[1]-f[1]);let ee=(d+1)%o;c.push(d*4,ee*4,d*4+1,d*4+1,ee*4,ee*4+1),c.push(d*4+2,d*4+3,ee*4+2,d*4+3,ee*4+3,ee*4+2)}let u=new qt;return u.setAttribute("position",new Yt(a,3)),u.setAttribute("uv",new Yt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function Ux(t,i,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,f=(p)=>{let _=(p%l+l)%l,M=t[_],b=t[(_+1)%l],y=t[(_-1+l)%l],x=b[0]-y[0],R=b[1]-y[1],E=Math.hypot(x,R)||1;return x/=E,R/=E,[M[0]-R*s,i[_]??0,M[1]+x*s]};for(let p=0;p<l;p++){let[_,M,b]=f(p);c.push(_,M-0.05,b,_,M+o,b),h.push(d*0.14,0,d*0.14,1);let y=t[p],x=t[(p+1)%l];d+=Math.hypot(x[0]-y[0],x[1]-y[1]);let R=(p+1)%l,E=p<l*0.055||p>l*0.945;if(a&&E)continue;u.push(p*2,R*2,p*2+1,p*2+1,R*2,R*2+1)}let m=new qt;return m.setAttribute("position",new Bt(c,3)),m.setAttribute("uv",new Bt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var Hx=["#2fbf71","#ffd12e","#e10600"];function Vf(t,i,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],f=new Le;for(let p=0;p<c;p++){let _=t[p],M=t[(p+1)%c],b=t[(p-1+c)%c],y=M[0]-b[0],x=M[1]-b[1],R=Math.hypot(y,x)||1;y/=R,x/=R;let E=-x,w=y,ee=i[p]??0,A=_[0]+E*ee,z=_[1]+w*ee,te=(o[p]??0)+0.1,I=s[p]??0,F=l&&I===0?0:a;h.set([A+E*F,te,z+w*F],p*6),h.set([A-E*F,te,z-w*F],p*6+3),f.set(Hx[I]??"#2fbf71"),u.set([f.r,f.g,f.b],p*6),u.set([f.r,f.g,f.b],p*6+3);let Z=(p+1)%c;d.push(p*2,Z*2,p*2+1,p*2+1,Z*2,Z*2+1)}let m=new qt;return m.setAttribute("position",new Yt(h,3)),m.setAttribute("color",new Yt(u,3)),m.setIndex(d),m}var Xf=new kn,Yf=new kn,qf=new kn,Bx=new H(0,1,0),kx=new H(0,0,1),zx=new H(1,0,0);function ol(t,i,s,o){Xf.setFromAxisAngle(Bx,-i),Yf.setFromAxisAngle(kx,s),qf.setFromAxisAngle(zx,o),t.quaternion.copy(Xf).multiply(Yf).multiply(qf)}var Gx={day:{bg:"#7fb2dd",fog:[420,2100],hemi:1.12,sun:2.6,sunColor:"#fff2dd",exposure:1.08},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},on={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},al={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},Sr={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},Po={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},Wx={generic:{...on},"generic-dry":{...on,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...on,...Po,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...on,...Sr,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...on,...Sr,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...on,...al,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...on,...Sr,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...on,...Po,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...on,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...on,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...on,...Po,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...on,...al,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...on,...al,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...on,...al,...Sr,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...on,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...on,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...on,...Sr,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...on,...Po,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...on,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...on,...Sr,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...on,...Po,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...on,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...on,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function Vx(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((c)=>s.includes(c)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let c=0;c<s.length;c++)l=l*31+s.charCodeAt(c)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return Wx[a]}function g1(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,n(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",f=window.matchMedia?.("(pointer: coarse)").matches===!0&&Math.min(window.screen.width,window.screen.height)<=820,m=h.current.batterySaver??f,p=d==="auto"&&f?"medium":d,_=p!=="low"&&(!m||d==="high"),M=p==="high"&&!m&&!f?2048:p==="medium"&&!f?1024:512,b=m||f?p==="high"&&!m?1.25:1:p==="low"?1:p==="medium"?1.25:p==="high"?2:1.6,y=b,x=f||m?y:1.85,R=m?0.4:f?0.65:1,E=new Lc({antialias:p!=="low",powerPreference:m?"low-power":"high-performance"});E.setPixelRatio(Math.min(b,window.devicePixelRatio||1)),E.shadowMap.enabled=_,E.shadowMap.type=M>=2048?id:nd,E.toneMappingExposure=f?1.12:1,E.toneMapping=rd,E.outputColorSpace=Bn,u.appendChild(E.domElement),E.domElement.style.display="block",E.domElement.style.width="100%",E.domElement.style.height="100%",E.domElement.style.touchAction="none";let w=new bo,ee=new mo(E);w.environment=ee.fromScene(new rh,0.04).texture,w.environmentIntensity=0.5;let A=new gn(54,1.6,0.18,4200),z=new Yc(14674175,2764582,1.15);w.add(z);let te=new vr(16773853,2.2);te.castShadow=_,te.shadow.mapSize.set(M,M),te.shadow.radius=2.5,te.shadow.bias=-0.0004,te.shadow.normalBias=0.045;let I=M<=512?62:p==="medium"?78:105;te.shadow.camera.left=-I,te.shadow.camera.right=I,te.shadow.camera.top=I,te.shadow.camera.bottom=-I,te.shadow.camera.far=420,w.add(te),w.add(te.target);let F=new vr(13623540,0.3);F.position.set(-140,170,-110),w.add(F);let Z=new Ds(13624575,0,260,1.4);w.add(Z);let B=Vx(i.name,i.outlineId),de=1234567;for(let g=0;g<i.name.length;g++)de=(de*31+i.name.charCodeAt(g))%2147483648;let D=()=>(de=(de*1103515245+12345)%2147483648,de/2147483648),ue=i.pts,K=ue.length,ye=(g)=>{let v=ue[(g%K+K)%K],P=ue[((g+4)%K+K)%K];return Math.atan2(P[1]-v[1],P[0]-v[0])},le=(g,v)=>{let P=(g%K+K)%K,N=ue[P],U=ye(P);return[N[0]-Math.sin(U)*v,N[1]+Math.cos(U)*v]},Ye=Math.max(1,...i.elevation??[0]),We=Math.max(0.16,Math.min(0.62,16/Ye)),nt=ue.map((g,v)=>(i.elevation?.[v]??0)*We),_t=(g)=>nt[(g%K+K)%K]??0,Me=(g)=>{let v=(g%1+1)%1*K,P=Math.floor(v)%K,N=(P+1)%K,U=v-Math.floor(v);return(nt[P]??0)*(1-U)+(nt[N]??0)*U},Ae=(g)=>{let v=Math.floor((g%1+1)%1*K)%K;return i.grade?.[v]??0},Ge=(g,v)=>{let P=_t(g);if(P<=0.05||v<=12.5)return P;let N=12.5+Math.min(26,P*1.1);if(v>=N)return 0;return P*(1-(v-12.5)/(N-12.5))},Je=(g,v)=>{let P=0,N=1/0;for(let U=0;U<K;U+=3){let X=ue[U],V=(X[0]-g)**2+(X[1]-v)**2;if(V<N)N=V,P=U}return nt[P]??0},Ue=25,gt=new Map;for(let g of ue){let v=`${Math.floor(g[0]/Ue)},${Math.floor(g[1]/Ue)}`,P=gt.get(v)??[];P.push(g),gt.set(v,P)}let it=(g,v,P)=>{let N=P,U=Math.ceil(P/Ue),X=Math.floor(g/Ue),V=Math.floor(v/Ue);for(let Y=X-U;Y<=X+U;Y++)for(let k=V-U;k<=V+U;k++)for(let ie of gt.get(`${Y},${k}`)??[]){let fe=Math.hypot(ie[0]-g,ie[1]-v);if(fe<N)N=fe}return N},et=(g,v,P,N,U,X)=>{let V=ye(g),[Y,k]=le(g,v),ie=Math.cos(V),fe=Math.sin(V),Te=-Math.sin(V),Q=Math.cos(V),ae=v>=0?1:-1;for(let ge=-P;ge<=P+0.01;ge+=4)for(let Se of[N,(N+U)/2,U]){let Qe=Y+ie*ge+Te*ae*Se,$e=k+fe*ge+Q*ae*Se;if(it(Qe,$e,X)<X)return!1}return!0},we=ln((g,v)=>{g.fillStyle=B.grassBase,g.fillRect(0,0,v,v),g.fillStyle="rgba(255,255,240,0.05)",g.fillRect(0,0,v/2,v/2),g.fillRect(v/2,v/2,v/2,v/2),g.fillStyle="rgba(0,0,0,0.05)",g.fillRect(v/2,0,v/2,v/2),g.fillRect(0,v/2,v/2,v/2);let P=v/8;for(let N=0;N<8;N++)for(let U=0;U<8;U++){let X=U*P+P/2,V=N*P+P/2,Y=P*0.3;g.fillStyle="rgba(0,0,0,0.20)",g.beginPath(),g.arc(X,V+Y*0.16,Y,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.13)",g.beginPath(),g.arc(X,V,Y,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.10)",g.beginPath(),g.arc(X-Y*0.25,V-Y*0.3,Y*0.55,0,7),g.fill()}g.strokeStyle="rgba(0,0,0,0.22)",g.lineWidth=3,g.strokeRect(1.5,1.5,v-3,v-3),g.beginPath(),g.moveTo(v/2,0),g.lineTo(v/2,v),g.moveTo(0,v/2),g.lineTo(v,v/2),g.stroke()},150,512),Ne=ln((g,v)=>{g.fillStyle="#3b3e46",g.fillRect(0,0,v,v);let P=6,N=8,U=v/P,X=v/N;for(let V=0;V<N;V++)for(let Y=0;Y<P;Y++){let k=(V*7+Y*3)%3;g.fillStyle=["rgba(255,255,255,0.045)","rgba(0,0,0,0.05)","rgba(255,255,255,0.015)"][k],g.fillRect(Y*U,V*X,U,X),g.strokeStyle="rgba(10,10,14,0.38)",g.lineWidth=3,g.strokeRect(Y*U+1.5,V*X+1.5,U-3,X-3),g.strokeStyle="rgba(255,255,255,0.10)",g.lineWidth=1.5,g.beginPath(),g.moveTo(Y*U+4,V*X+4),g.lineTo((Y+1)*U-4,V*X+4),g.stroke()}for(let V of[0.27,0.66]){let Y=g.createLinearGradient(0,v*V,0,v*(V+0.1));Y.addColorStop(0,"rgba(8,8,10,0)"),Y.addColorStop(0.5,"rgba(8,8,10,0.16)"),Y.addColorStop(1,"rgba(8,8,10,0)"),g.fillStyle=Y,g.fillRect(0,v*V,v,v*0.1)}},1,512),G=ln((g,v)=>{g.fillStyle="#2e6b3e",g.fillRect(0,0,v,v);let P=v*0.125;for(let N of[!0,!1]){let U=N?0:v-P;g.fillStyle="rgba(255,255,255,0.06)",g.fillRect(0,U,v,P/2);for(let X=0;X<8;X++){let V=(X+0.5)*(v/8),Y=U+P/2,k=P*0.3;g.fillStyle="rgba(0,0,0,0.22)",g.beginPath(),g.arc(V,Y+2,k,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.16)",g.beginPath(),g.arc(V,Y,k,0,7),g.fill()}g.fillStyle="rgba(240,238,228,0.95)",g.fillRect(0,N?1:v-5,v,4),g.fillStyle="rgba(8,14,10,0.5)",g.fillRect(0,N?P-3:v-P,v,3),g.fillStyle="rgba(0,0,0,0.28)";for(let X=0;X<4;X++)g.fillRect(X*v/4,U,3,P)}}),st=ln((g,v)=>{for(let P=0;P<4;P++){g.fillStyle=P%2?"#f2efe6":B.kerb,g.fillRect(P*v/4,0,v/4,v),g.fillStyle="rgba(255,255,255,0.14)",g.fillRect(P*v/4,0,v/4,v*0.05),g.fillRect(P*v/4,v*0.95,v/4,v*0.05),g.fillStyle="rgba(20,16,14,0.55)",g.fillRect(P*v/4,0,4,v);for(let N of[!0,!1]){let U=(P+0.5)*(v/4),X=N?v*0.045:v*0.955,V=v*0.026;g.fillStyle="rgba(0,0,0,0.20)",g.beginPath(),g.arc(U,X+2,V,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.22)",g.beginPath(),g.arc(U,X,V,0,7),g.fill()}}}),Fe=ln((g,v)=>{g.fillStyle="#c9b183",g.fillRect(0,0,v,v);let P=v/8;for(let N=0;N<8;N++)for(let U=0;U<8;U++){let X=U*P+P/2,V=N*P+P/2,Y=P*0.3;g.fillStyle="rgba(90,70,40,0.25)",g.beginPath(),g.arc(X,V+2,Y,0,7),g.fill(),g.fillStyle="rgba(255,246,220,0.35)",g.beginPath(),g.arc(X,V,Y,0,7),g.fill()}g.strokeStyle="rgba(90,70,40,0.35)",g.lineWidth=3,g.strokeRect(1.5,1.5,v-3,v-3)}),ot=ue.map((g)=>g[0]),Pe=ue.map((g)=>g[1]),ft=(Math.min(...ot)+Math.max(...ot))/2,ke=(Math.min(...Pe)+Math.max(...Pe))/2,O=Math.max(Math.max(...ot)-Math.min(...ot),Math.max(...Pe)-Math.min(...Pe)),T=(g,v,P)=>{let N=Math.cos(g.ang),U=Math.sin(g.ang),X=v-g.cxr,V=P-g.cyr,Y=Math.abs(X*N+V*U)-g.hw,k=Math.abs(-X*U+V*N)-g.hd;return Math.hypot(Math.max(Y,0),Math.max(k,0))+Math.min(Math.max(Y,k),0)},S=(g,v,P)=>{let N=null,U=-1/0;for(let X of P)for(let V=0;V<24;V++){let Y=V/24*Math.PI*2,k={cxr:ft+Math.cos(Y)*O*X,cyr:ke+Math.sin(Y)*O*X,ang:Y+Math.PI/2,hw:O*g,hd:O*v},ie=1/0;for(let fe of ue){let Te=T(k,fe[0],fe[1]);if(Te<ie)ie=Te;if(ie<20)break}if(ie>=20)return k;if(ie>U)U=ie,N=k}return U>=20?N:null},C=B.water?S(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,J=B.landmark==="hangars"?S(0.62,0.045,[0.72,0.88,1.05]):null,W=(g,v,P=0)=>C!==null&&T(C,g,v)<P,j=(g,v,P=0)=>J!==null&&T(J,g,v)<P,_e=(g,v,P)=>{let N=Math.min(1,Math.max(0,(P-g)/(v-g)));return N*N*(3-2*N)},pe=(g,v)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(v*0.0062)*2.1)*Math.cos(v*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+v*0.017)*Math.cos(v*0.019-g*0.013),be=(g,v,P)=>{let N=Math.hypot(g-ft,v-ke),U=Math.pow(Math.max(0,pe(g,v)),1.5)*B.moundAmp*_e(65,260,P),X=_e(O*B.hillStart,O*(B.hillStart+0.5),N)*(24+pe(g*0.6+900,v*0.6)*52)*B.hillAmp*_e(90,280,P),V=U+X;if(C){let Y=T(C,g,v);if(Y<30)V=Math.min(V,-0.8+_e(-18,14,Y)*2.2)}if(J){let Y=T(J,g,v);if(Y<26)V=Math.min(V,-0.25+_e(-4,24,Y)*2.4)}return V},at=(g,v)=>{let P=1/0;for(let N=0;N<K;N+=3){let U=ue[N],X=(U[0]-g)**2+(U[1]-v)**2;if(X<P)P=X}return Math.sqrt(P)},Re=p==="low"?72:p==="medium"?96:128,De=new un(O*2.6,O*2.6,Re,Re);De.rotateX(-Math.PI/2);{let g=De.attributes.position,v=new Float32Array(g.count*3),P=B.ground,N=new Le(...P.dark),U=new Le(...P.light),X=new Le(...P.dry),V=new Le(...P.hill),Y=new Le(...P.meadow),k=new Le(...P.rock),ie=new Le(...P.dip),fe=new Le;for(let Te=0;Te<g.count;Te++){let Q=ft+g.getX(Te),ae=ke+g.getZ(Te),ge=at(Q,ae),Se=be(Q,ae,ge);g.setY(Te,Se);let Qe=pe(Q*1.7+400,ae*1.7);if(fe.copy(N).lerp(U,Math.min(1,Math.max(0,Qe))),Qe>0.78)fe.lerp(X,(Qe-0.78)*2.2);let $e=pe(Q*0.32-700,ae*0.32+250);if($e>0.72)fe.lerp(Y,Math.min(0.55,($e-0.72)*1.8));if($e<0.3&&Se<1.5)fe.lerp(ie,(0.3-$e)*1.1);if(Se>4)fe.lerp(V,Math.min(0.75,(Se-4)/46));if(Se>26)fe.lerp(k,Math.min(0.5,(Se-26)/60));if(ge<48)fe.lerp(new Le(...P.apron),0.55);v.set([fe.r,fe.g,fe.b],Te*3)}De.setAttribute("color",new Yt(v,3)),De.computeVertexNormals()}let je=new re(De,new me({map:we,bumpMap:we,bumpScale:0.18,roughness:1,vertexColors:!0}));je.position.set(ft,-0.08,ke),je.receiveShadow=!0,w.add(je);{let g=Math.round((p==="low"?120:300)*B.hillTreeMul),v=new Ot(new Qt(0.45,1,1,8),new me({color:"#ffffff",roughness:1}),g),P=new Gt,N=0;for(let U=0;U<g*4&&N<g;U++){let X=D()*Math.PI*2,V=O*(0.84+D()*0.36),Y=ft+Math.cos(X)*V,k=ke+Math.sin(X)*V,ie=at(Y,k);if(ie<120||W(Y,k,12)||j(Y,k,12))continue;let fe=(17+D()*19)*B.treeH;P.position.set(Y,be(Y,k,ie)-0.5+fe/2,k),P.scale.set(6+D()*7,fe,6+D()*7),P.rotation.set(0,D()*Math.PI,0),P.updateMatrix(),v.setMatrixAt(N,P.matrix),v.setColorAt(N,new Le(B.hillTreeCols[N%B.hillTreeCols.length])),N++}v.count=N,w.add(v)}let mt=ln((g,v)=>{g.fillStyle="#c7c0b2",g.fillRect(0,0,v,v);for(let P=0;P<16;P++){g.fillStyle=P%2?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.045)",g.fillRect(0,P*v/16,v,v/32),g.fillStyle="rgba(80,72,60,0.35)",g.fillRect(0,P*v/16,v,2);for(let N=0;N<4;N++){let U=(N+P%2*0.5)*v/4;g.fillRect(U,P*v/16,2,v/16)}}for(let P=0;P<12;P++)for(let N=0;N<8;N++){let U=12+N*30,X=12+P*20;g.fillStyle="#e8e2d4",g.fillRect(U-2,X-2,18,15);let V=D()>0.92;g.fillStyle=V?"#e8c88a":["#5a7086","#4c6276","#667c90","#546a7e"][Math.floor(D()*4)],g.fillRect(U,X,14,11),g.fillStyle="rgba(255,255,255,0.28)",g.fillRect(U,X,14,3),g.fillStyle="rgba(30,40,52,0.5)",g.fillRect(U+6,X,2,11)}g.fillStyle="rgba(70,64,54,0.8)",g.fillRect(0,0,v,8),g.fillStyle="rgba(255,255,255,0.25)",g.fillRect(0,8,v,3)}),Ve=new me({map:mt,roughness:0.92,emissive:new Le("#ffd98a"),emissiveMap:mt,emissiveIntensity:0.01});{let g=Math.round((p==="low"?70:120)*B.skylineMul),v=new Ot(new He(1,1,1),Ve,g),P=new Gt,N=B.skylinePalette,U=0;for(let X=0;X<g*6&&U<g;X++){let V=D()*Math.PI*2,Y=O*(B.skylineR[0]+D()*(B.skylineR[1]-B.skylineR[0])),k=ft+Math.cos(V)*Y,ie=ke+Math.sin(V)*Y,fe=at(k,ie);if(fe<B.skylineMinDist||W(k,ie,20)||j(k,ie,20))continue;let Te=B.skylineH[0]+D()*(B.skylineH[1]-B.skylineH[0]);P.position.set(k,be(k,ie,fe)+Te/2-2,ie),P.scale.set(18+D()*26,Te,18+D()*26),P.rotation.set(0,D()*Math.PI,0),P.updateMatrix(),v.setMatrixAt(U,P.matrix),v.setColorAt(U,new Le(N[U%N.length])),U++}v.count=U,w.add(v)}let lt={top:{value:new Le("#5f93c4")},horizon:{value:new Le("#cfe0ee")}},xt=new re(new as(2600,24,14),new mi({side:Ba,depthWrite:!1,fog:!1,uniforms:lt,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));xt.position.set(ft,0,ke),w.add(xt);let Pt=ln((g,v)=>{g.clearRect(0,0,v,v);for(let P=0;P<16;P++){let N=v*(0.22+D()*0.56),U=v*(0.56+D()*0.1),X=22+D()*40,V=g.createRadialGradient(N,U,2,N,U,X);V.addColorStop(0,"rgba(168,182,198,0.42)"),V.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=V,g.beginPath(),g.arc(N,U,X,0,7),g.fill()}for(let P=0;P<30;P++){let N=v*(0.18+D()*0.64),U=v*(0.34+D()*0.26),X=16+D()*44,V=g.createRadialGradient(N,U-X*0.25,2,N,U,X);V.addColorStop(0,"rgba(255,255,255,0.62)"),V.addColorStop(0.7,"rgba(248,250,252,0.28)"),V.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=V,g.beginPath(),g.arc(N,U,X,0,7),g.fill()}}),q=[new xr({map:Pt,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new xr({map:Pt,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],Ce=new Nt;w.add(Ce);let xe=Math.round((p==="low"?28:p==="medium"?36:56)*(m?0.6:1));for(let g=0;g<xe;g++){let v=g%3===0,P=new So(q[v?1:0]),N=D()*Math.PI*2,U=O*(v?0.55+D()*0.5:0.85+D()*0.85);P.position.set(ft+Math.cos(N)*U,(v?170:250)+D()*210,ke+Math.sin(N)*U);let X=v?200+D()*240:380+D()*460;P.scale.set(X,X*(0.24+D()*0.12),1),Ce.add(P)}let Ee=ln((g,v)=>{g.clearRect(0,0,v,v);let P=g.createRadialGradient(v/2,v/2,2,v/2,v/2,v/2);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(0.14,"rgba(255,246,220,0.95)"),P.addColorStop(0.3,"rgba(255,230,180,0.38)"),P.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=P,g.fillRect(0,0,v,v)}),Xe=new xr({map:Ee,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),ze=new So(Xe);ze.position.set(ft+1250,640,ke+700),ze.scale.set(560,560,1),w.add(ze);let tt=we.clone();tt.repeat.set(1,1),tt.needsUpdate=!0;let dt=new re(Ox(ue,nt,12.5),new me({map:tt,color:B.skirtTint,roughness:1,side:Hn}));dt.receiveShadow=!0,w.add(dt);let Rt=new re(ki(ue,13.6,-0.03,0,0.11,nt),new me({map:Fe,bumpMap:Fe,bumpScale:0.25,roughness:1,color:B.runoffTint}));Rt.receiveShadow=!0,w.add(Rt);let St=new re(ki(ue,11.1,-0.005,0,0.07,nt),new me({map:G,bumpMap:G,bumpScale:0.06,roughness:0.94,color:B.paintedTint}));St.receiveShadow=!0,w.add(St);let tn=new re(ki(ue,8.55,0.012,0,0.22,nt),new me({map:st,bumpMap:st,bumpScale:0.08,roughness:0.85}));tn.receiveShadow=!0,w.add(tn);let en=new me({map:Ne,bumpMap:Ne,bumpScale:0.12,roughness:0.96,metalness:0.02}),an=new re(ki(ue,7.5,0.03,0,0.09,nt),en);an.receiveShadow=!0,w.add(an);let ci=ln((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);for(let P=0;P<2600;P++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][P%3],g.fillRect(D()*v,D()*v,3,2);for(let P=0;P<26;P++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+D()*6;let N=D()*v;g.beginPath(),g.moveTo(N,-6),g.lineTo(N+(D()-0.5)*60,v+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,v,5),g.fillRect(0,v-5,v,5)}),ds=new me({map:ci,roughness:0.82});for(let g of[-7.15,7.15]){let v=new re(ki(ue,0.18,0.055,g,0.05,nt),ds);v.receiveShadow=!0,w.add(v)}let fs=(g,v)=>ln((P,N)=>{P.clearRect(0,0,N,N);for(let U=0;U<v;U++){let X=D()*N,V=D()*N,Y=Math.max(0,1-Math.abs(V/N-0.5)*2);P.globalAlpha=Y*(0.35+D()*0.6),P.fillStyle=g[U%g.length];let k=2+D()*4;P.fillRect(X,V,k,k*0.75)}P.globalAlpha=1}),ps=fs(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),Bs=fs(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),wr=new me({map:ps,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),ms=wr.clone();ms.opacity=0.6;let Lo=new me({map:Bs,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let v=new re(ki(ue,1.15,0.005,g*13.35,0.11,nt),wr);v.renderOrder=1,v.receiveShadow=!0,w.add(v);let P=new re(ki(ue,0.85,0.008,g*11.75,0.09,nt),ms);P.renderOrder=1,P.receiveShadow=!0,w.add(P);let N=new re(ki(ue,0.34,0.052,g*7.92,0.14,nt),Lo);N.renderOrder=1,N.receiveShadow=!0,w.add(N)}let Fo=ln((g,v)=>{g.fillStyle="#ece8dc",g.fillRect(0,0,v,v);for(let P=0;P<4;P++){let N=P*(v/4);g.fillStyle=P===0?"#c8102e":P%2?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.10)",g.fillRect(0,N,v,v/4),g.fillStyle="rgba(40,36,30,0.45)",g.fillRect(0,N,v,3);for(let U=0;U<4;U++){let X=(U+P%2*0.5)*v/4;g.fillRect(X,N,3,v/4)}}g.fillStyle="rgba(255,255,255,0.35)",g.fillRect(0,0,v,5)}),cl=new me({map:Fo,roughness:0.7,metalness:0,side:Hn});for(let g of[-14.3,14.3]){let v=new re(Ux(ue,nt,g,1.02,g<0),cl);v.castShadow=!0,v.receiveShadow=!0,w.add(v)}{let g=ln((Q,ae)=>{Q.fillStyle="#f4f2ec",Q.fillRect(0,0,ae,ae),Q.fillStyle="#23232b",Q.beginPath(),Q.arc(ae*0.14,ae*0.5,ae*0.3,0,7),Q.fill(),Q.fillStyle="#f4f2ec",Q.beginPath(),Q.arc(ae*0.14,ae*0.5,ae*0.19,0,7),Q.fill(),Q.fillStyle="#23232b",Q.fillRect(ae*0.3,ae*0.3,ae*0.58,ae*0.17),Q.fillRect(ae*0.3,ae*0.56,ae*0.4,ae*0.13),Q.fillStyle="rgba(35,35,43,0.55)",Q.fillRect(0,ae*0.88,ae,ae*0.12);for(let ge=0;ge<500;ge++)Q.fillStyle="rgba(80,76,66,0.16)",Q.fillRect(D()*ae,D()*ae,3,2)}),P=Math.max(2,Math.round((p==="low"?30:20)/i.total*K)),N=[],X=Math.max(2,Math.round((p==="low"?18:12)/i.total*K)),V=[],Y=(Q,ae)=>ae<0&&(Q<K*0.06||Q>K*0.94);for(let Q=0;Q<K;Q+=P)for(let ae of[-1,1]){if(Y(Q,ae))continue;let[ge,Se]=le(Q,ae*15.15),Qe=ye(Q),$e=6.5;if(it(ge,Se,16)<14.6)continue;if(it(ge+Math.cos(Qe)*$e,Se+Math.sin(Qe)*$e,16)<14.35)continue;if(it(ge-Math.cos(Qe)*$e,Se-Math.sin(Qe)*$e,16)<14.35)continue;N.push({idx:Q,side:ae,x:ge,y:Se})}for(let Q=0;Q<K;Q+=X)for(let ae of[-1,1]){if(Y(Q,ae))continue;let[ge,Se]=le(Q,ae*15.62);if(it(ge,Se,16)<14.9)continue;V.push({idx:Q,side:ae,x:ge,y:Se})}let k=new Gt,ie=new Ot(new He(13,1.2,0.12),new me({map:g,roughness:0.62}),Math.max(1,N.length)),fe=B.hoardPalette;N.forEach((Q,ae)=>{let ge=Math.max(Ge(Q.idx,15.15),_t(Q.idx)-0.55);k.position.set(Q.x,ge+0.6,Q.y),k.rotation.set(0,-ye(Q.idx),0),k.scale.set(1,1,1),k.updateMatrix(),ie.setMatrixAt(ae,k.matrix),ie.setColorAt(ae,new Le(fe[(ae+(Q.side>0?3:0))%fe.length]))}),ie.count=N.length,ie.castShadow=p!=="low",ie.receiveShadow=!0,w.add(ie);let Te=new Ot(new He(0.13,3.2,0.13),new me({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,V.length));V.forEach((Q,ae)=>{let ge=Math.max(Ge(Q.idx,15.62),_t(Q.idx)-0.6);k.position.set(Q.x,ge+1.5,Q.y),k.rotation.set(0,-ye(Q.idx),0),k.scale.set(1,1,1),k.updateMatrix(),Te.setMatrixAt(ae,k.matrix)}),Te.count=V.length,Te.castShadow=p!=="low",w.add(Te)}let gs=new xn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Tr=new re(Vf(ue,i.lineOffset??[],i.lineZone??[],nt,0.2,!1),gs);Tr.renderOrder=2,w.add(Tr);let L=new xn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),se=new re(Vf(ue,i.lineOffset??[],i.lineZone??[],nt,0.3,!0),L);se.renderOrder=3,w.add(se);let ce=new me({color:"#3a3a44",roughness:0.6}),he=new me({color:"#e8e4da",roughness:0.8}),ne=[];for(let g=-70;g<=70;g+=2)ne.push(le(g,-13.5));let Oe=[...ne,...[...ne].reverse()],Ke=new re(ki(Oe,3.4,_t(0)+0.02,0,0.06),new me({map:Ne,roughness:0.95,color:"#b9b9c2"}));Ke.receiveShadow=!0,w.add(Ke);let ct=ue[0],ht=ye(0),Ze=new Nt,wt=new me({color:"#ddd6c6",map:(()=>{let g=Hs().clone();return g.repeat.set(20,2),g.needsUpdate=!0,g})(),roughness:0.7}),pt=ln((g,v)=>{g.fillStyle="#ddd6c6",g.fillRect(0,0,v,v);for(let P=0;P<4;P++)for(let N=0;N<10;N++){let U=6+N*25,X=8+P*62;g.fillStyle="#f4f0e6",g.fillRect(U-2,X-2,23,54),g.fillStyle=D()>0.88?"#e8c88a":["#5a7a96","#4c6a86","#67849e"][Math.floor(D()*3)],g.fillRect(U,X,19,50),g.fillStyle="rgba(255,255,255,0.35)",g.fillRect(U,X,19,9),g.fillStyle="rgba(30,44,58,0.55)",g.fillRect(U+8,X,3,50),g.fillRect(U,X+24,19,3)}g.fillStyle="rgba(90,82,68,0.6)";for(let P=0;P<=4;P++)g.fillRect(0,P*62+2,v,4)},6),It=88;while(It>44&&!et(0,-9.9,It,0,0,9))It-=8;let Ct=84;while(Ct>40&&!et(0,-31,Ct,-8,8,19))Ct-=8;let Zt=new re(new He(Ct*2,10.5,14),wt);Zt.position.set(0,5.25,-31),Zt.castShadow=!0,Ze.add(Zt),pt.repeat.set(9,1);let wn=new me({map:pt,roughness:0.28,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.15,emissiveMap:pt}),zt=new re(new He(Ct*2,4.6,0.25),wn);zt.position.set(0,7.9,-23.85),Ze.add(zt);let yt=new re(new He(Ct*2+4,0.35,16),new me({color:"#454a55",roughness:0.6,metalness:0.25}));yt.position.set(0,10.75,-31),yt.castShadow=!0,Ze.add(yt);let Qn=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Dt=Ct*2/10;for(let g=0;g<10;g++){let v=-Ct+(g+0.5)*Dt,P=new re(new He(Dt-3,4.9,0.3),new me({color:"#101216",roughness:0.85}));P.position.set(v,2.45,-23.85),Ze.add(P);let N=new re(new He(Dt-3,1.15,0.34),new me({color:Qn[g],roughness:0.5}));N.position.set(v,5.45,-23.85),Ze.add(N);let U=new re(new He(0.14,4.9,0.34),new me({color:"#3c4048",roughness:0.7}));U.position.set(v,2.45,-23.83),Ze.add(U);let X=new re(new He(Dt-4.5,0.32,0.1),new me({color:"#3a2c14",emissive:new Le("#ffc46b"),emissiveIntensity:1.15}));X.position.set(v,4.45,-23.66),Ze.add(X);let V=new re(new He(2.6,1.5,0.24),new me({color:"#23262e",roughness:0.8}));V.position.set(v-Dt*0.22,0.78,-23.68),Ze.add(V);let Y=new re(new He(0.5,2.1,0.24),new me({color:"#0c0c0f",roughness:0.95}));Y.position.set(v+Dt*0.3,1.08,-23.68),Ze.add(Y);let k=new re(new He(0.55,6.1,0.55),new me({color:"#454a55",roughness:0.6,metalness:0.3}));k.position.set(v-Dt/2,3.05,-23.7),Ze.add(k);let ie=new re(new He(Dt-3,0.04,0.28),he);ie.position.set(v,0.07,-16.4),Ze.add(ie)}let dn=Math.min(19,Ct*0.55);while(dn>7&&!et(0,-23.4,dn,0,0,19))dn-=3;let Ti=us("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",dn*2,2.1);Ti.position.set(0,12.15,-23.4),Ze.add(Ti);let Rn=new re(new He(dn*2,2.1,0.16),new me({color:"#101014",roughness:0.6}));Rn.position.set(0,12.15,-23.52),Ze.add(Rn);for(let g of[-dn*0.7,dn*0.7]){let v=new re(new He(0.24,1.6,0.24),ce);v.position.set(g,10.9,-23.5),Ze.add(v)}let zi=new re(new He(Ct*2+4,0.55,0.3),new me({color:"#59606c",roughness:0.55,metalness:0.3}));zi.position.set(0,11.15,-23.15),Ze.add(zi);for(let g=0;g<9;g++){let v=new re(new He(2.6+D()*2.4,1.1+D()*0.7,2+D()*1.6),new me({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));v.position.set(-Ct*0.85+g/8*Ct*1.7,11.45,-33+D()*6),v.castShadow=!0,Ze.add(v)}let Jt=new re(new He(Ct*2,0.09,0.09),new me({color:"#9aa0ac",roughness:0.4,metalness:0.65}));Jt.position.set(0,6.35,-23.45),Ze.add(Jt);let Fn=Ct;while(Fn>30&&!et(0,-20.4,Fn,-3.4,3.4,16.4))Fn-=6;let Gi=ln((g,v)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,v,v);for(let P=0;P<9000;P++){let N=118+Math.floor(D()*44);g.fillStyle=`rgb(${N},${N-3},${N-10})`,g.fillRect(D()*v,D()*v,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,v,3),g.fillRect(0,0,3,v);for(let P=0;P<16;P++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(D()*v,D()*v,12+D()*30,5+D()*10,D()*3,0,7),g.fill()},10),Cn=new re(new He(Fn*2,0.07,6.8),new me({map:Gi,roughness:0.95}));Cn.position.set(0,0.035,-20.4),Cn.receiveShadow=!0,Ze.add(Cn);let Yn=It;while(Yn>30&&!et(0,-13.5,Yn,-3.4,3.4,9.8))Yn-=6;for(let[g,v]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let P=new re(new He(Yn*2,0.045,0.24),new me({color:v,roughness:0.8}));P.position.set(0,0.06,g),Ze.add(P)}let ei=us("60","#f2f0ea","#16161d",1.5,1.5);if(ei.position.set(-It*0.82,2.6,-10.6),ei.rotation.y=-Math.PI/2,Ze.add(ei),et(0,-47,Ct,-5,5,20)){let g=new re(new He(Ct*2,0.06,11),new me({map:Gi,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,Ze.add(g);for(let v=0;v<6;v++){let P=-Ct*0.78+v/5*Ct*1.56,N=new Nt,U=new re(new He(11.5,3.3,2.7),new me({color:Qn[v*2%10],roughness:0.45,metalness:0.15}));U.position.y=2.15,U.castShadow=!0,N.add(U);let X=new re(new He(11.54,0.55,2.74),new me({color:"#f2f0ea",roughness:0.5}));X.position.y=1.15,N.add(X);let V=new re(new He(2.4,2.5,2.5),new me({color:"#22242c",roughness:0.5}));V.position.set(7.1,1.55,0),N.add(V);for(let Y of[-4.2,-2.8,5.6,7.6]){let k=new re(new Qt(0.52,0.52,0.3,14),new me({color:"#101013",roughness:0.95}));k.rotation.x=Math.PI/2,k.position.set(Y,0.52,1.32),N.add(k)}N.position.set(P,0,-48.5),Ze.add(N)}}let ks=new re(new He(It*2,1.05,0.45),new me({color:"#cfccc2",roughness:0.85}));ks.position.set(0,0.52,-9.9),ks.castShadow=!0,Ze.add(ks);let ah=new re(new He(It*2,0.16,0.55),new me({color:"#c8102e",roughness:0.6}));ah.position.set(0,1.12,-9.9),Ze.add(ah);for(let g=0;g<=Math.floor(It/4);g++){let v=new re(new He(0.22,2.5,0.22),ce);v.position.set(-It+g*8,2.2,-9.9),Ze.add(v)}let lh=new re(new He(It*2,1.7,0.05),new me({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Hn}));lh.position.set(0,2.5,-9.9),Ze.add(lh),Ze.position.set(ct[0],_t(0),ct[1]),Ze.rotation.y=-ht,w.add(Ze);let Tn=new Nt,ys=new me({color:"#3a3a44",roughness:0.6}),Ar=new me({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let P of[-0.55,0.55]){let N=new re(new He(0.32,8.6,0.32),Ar);N.position.set(P,4.3,g),N.castShadow=!0,Tn.add(N)}for(let P=0;P<5;P++){let N=new re(new He(1.35,0.14,0.14),Ar);N.position.set(0,1+P*1.7,g),N.rotation.z=P%2?0.7:-0.7,Tn.add(N)}let v=new re(new He(1.8,0.7,1.4),new me({color:"#8f8c82",roughness:0.9}));v.position.set(0,0.35,g),Tn.add(v)}for(let[g,v]of[[8.35,0],[7.35,0]]){let P=new re(new He(0.3,0.3,31.6),Ar);P.position.set(0,g,v),P.castShadow=!0,Tn.add(P)}for(let g=0;g<=12;g++){let v=new re(new He(0.13,1.25,0.13),Ar);v.position.set(0,7.85,-14.4+g*2.4),v.rotation.x=g%2?0.62:-0.62,Tn.add(v)}let Do=document.createElement("canvas");Do.width=1024,Do.height=96;{let g=Do.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let hl=new Hi(Do);hl.colorSpace=Bn,hl.anisotropy=8;let ch=new re(new He(0.18,1.5,16),new me({color:"#101014",roughness:0.55}));ch.position.set(0.32,7.85,0),Tn.add(ch);let hh=new me({map:hl,roughness:0.55}),ul=new re(new un(16,1.5),hh);ul.rotation.y=-Math.PI/2,ul.position.set(0.225,7.85,0),Tn.add(ul);let dl=new re(new un(16,1.5),hh);dl.rotation.y=Math.PI/2,dl.position.set(0.41500000000000004,7.85,0),Tn.add(dl);let uh=new re(new He(0.34,0.85,3.4),new me({color:"#0c0c10",roughness:0.6}));uh.position.set(-0.45,6.55,0),Tn.add(uh);for(let g=0;g<5;g++){let v=new re(new Qt(0.21,0.21,0.1,18),new me({color:"#2a0505",emissive:new Le("#ff1a1a"),emissiveIntensity:0.12}));v.rotation.z=Math.PI/2,v.position.set(-0.66,6.55,-1.28+g*0.64),Tn.add(v)}{let g=document.createElement("canvas");g.width=128,g.height=512;let v=g.getContext("2d");v.fillStyle="#101014",v.fillRect(0,0,128,512),v.fillStyle="#e10600",v.fillRect(0,0,128,64),v.fillRect(0,448,128,64),v.fillStyle="#f2f0ea",v.font="bold 44px sans-serif",v.textAlign="center",v.save(),v.translate(64,256),v.rotate(-Math.PI/2),v.fillText("F1 ANALYSIS",0,15),v.restore();let P=new Hi(g);P.colorSpace=Bn,P.anisotropy=8;let N=new me({map:P,roughness:0.6,side:Hn});for(let ie of[-15.4,15.4]){let fe=new re(new un(1.15,4.6),N);fe.rotation.y=-Math.PI/2,fe.position.set(-0.78,4.35,ie),Tn.add(fe)}let U=document.createElement("canvas");U.width=256,U.height=128;let X=U.getContext("2d");for(let ie=0;ie<6;ie++)for(let fe=0;fe<12;fe++)X.fillStyle=(ie+fe)%2?"#101014":"#f2f0ea",X.fillRect(fe*22,ie*22,22,22);let V=new Hi(U);V.colorSpace=Bn;let Y=new re(new un(3.2,1.6),new me({map:V,roughness:0.65,side:Hn}));Y.rotation.y=-Math.PI/2,Y.position.set(-0.1,9.45,0),Tn.add(Y);let k=new re(new He(0.09,1.9,0.09),Ar);k.position.set(-0.1,9.1,-1.65),Tn.add(k)}for(let g=0;g<10;g++)for(let v=0;v<2;v++){let P=new re(new He(0.75,0.06,1.5),new me({color:(g+v)%2?"#101014":"#f2f0ea",roughness:0.8}));P.position.set(-0.38+v*0.76,0.06,-6.75+g*1.5),Tn.add(P)}Tn.position.set(ct[0],_t(0),ct[1]),Tn.rotation.y=-ht,w.add(Tn);let Kf=new me({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let v=Math.floor(g/2),P=g%2===0?-3.2:3.2,N=18+v*16,U=Math.round((1-N/i.total)*K)%K,[X,V]=le(U,P),Y=new Nt;for(let[k,ie,fe,Te]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let Q=new re(new He(k,0.045,ie),Kf);Q.position.set(fe,0,Te),Y.add(Q)}Y.position.set(X,_t(U)+0.065,V),Y.rotation.y=-ye(U),w.add(Y)}let dh=ln((g,v)=>{let P=["#3671c6","#c8102e","#3671c6","#f2f0ea"],N=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#ff87bc","#64c4ff","#2fbf71"],U=v/14;for(let X=0;X<14;X++){let V=X*U;g.fillStyle=P[X%P.length],g.fillRect(0,V,v,U),g.fillStyle="rgba(0,0,0,0.18)",g.fillRect(0,V+U-4,v,4);for(let Y=6;Y<v;Y+=13){if(Y%128>112)continue;if(D()>0.9)continue;g.fillStyle=N[Math.floor(D()*N.length)],g.fillRect(Y-4,V+U*0.44,8,U*0.5),g.fillStyle="#f2c14e",g.beginPath(),g.arc(Y,V+U*0.3,3.6,0,7),g.fill(),g.fillStyle=N[Math.floor(D()*N.length)],g.fillRect(Y-3.8,V+U*0.3-4,7.6,3)}}for(let X=112;X<v;X+=128){g.fillStyle="#d8d2c4",g.fillRect(X,0,16,v),g.fillStyle="rgba(0,0,0,0.25)";for(let V=0;V<v;V+=18)g.fillRect(X,V,16,3)}},3,512);dh.repeat.set(7,1);let $f=ln((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);let P=v/8;for(let N=0;N<8;N++)for(let U=0;U<8;U++){let X=U*P+P/2,V=N*P+P/2,Y=P*0.3;g.fillStyle="rgba(0,0,0,0.16)",g.beginPath(),g.arc(X,V+2,Y,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.5)",g.beginPath(),g.arc(X,V,Y,0,7),g.fill()}g.strokeStyle="rgba(90,86,76,0.4)",g.lineWidth=3,g.strokeRect(1.5,1.5,v-3,v-3)},6),Rr=[],No=(g,v,P)=>{for(let N of[P,P*0.8,P*0.62])for(let U of[30,35,40,46])for(let X of[0,0.01,-0.01,0.025,-0.025]){let V=Math.floor(g+X*K),Y=v*U;if(!et(V,Y,N/2,-6.5,7,19))continue;let k=new Nt,ie=new me({color:"#d5cfbf",map:(()=>{let ve=Hs().clone();return ve.repeat.set(14,1),ve.needsUpdate=!0,ve})(),roughness:0.75}),fe=new me({map:dh,roughness:0.95});for(let ve=0;ve<5;ve++){let Et=new re(new He(N,1.5,2.7),[ie,ie,fe,ie,ie,fe]);Et.position.set(0,0.95+ve*1.35,-4.5+ve*2.5),Et.castShadow=!0,k.add(Et)}let Te=new re(new He(N,7.8,0.35),ie);Te.position.set(0,3.9,6.6),k.add(Te);let Q=new re(new He(N,1.4,0.3),new me({color:"#c8102e",roughness:0.6}));Q.position.set(0,0.7,-6.1),k.add(Q);let ae=us("F1 ANALYSIS","#101014","#f2f0ea",Math.min(N*0.62,30),1.15);ae.rotation.y=Math.PI,ae.position.set(0,0.72,-6.28),k.add(ae);for(let ve of[-N/2,N/2]){let Et=new re(new He(0.35,7.6,13),ie);Et.position.set(ve,3.8,0.4),k.add(Et);let Mt=new re(new He(2.6,8.6,3.2),new me({color:"#6a6e78",roughness:0.85}));Mt.position.set(ve*0.94,4.3,4.6),Mt.castShadow=!0,k.add(Mt);let vt=new re(new He(0.7,6.8,0.18),new me({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new Le("#ffd98a"),emissiveIntensity:0.22}));vt.position.set(ve*0.94,4.4,2.95),k.add(vt)}let ge=new re(new He(N+3,0.28,13.5),new me({map:$f,roughness:0.5,metalness:0.35}));ge.position.set(0,9.4,0.4),ge.rotation.x=0.045,ge.castShadow=!0,k.add(ge);let Se=new re(new He(N+3,0.55,0.25),new me({color:"#16161d",roughness:0.6}));Se.position.set(0,9.15,-6.3),k.add(Se);let Qe=us("GRANDSTAND","#e10600","#ffffff",Math.min(N*0.5,24),0.95);Qe.rotation.y=Math.PI,Qe.position.set(0,8.35,-6.32),k.add(Qe);for(let ve of[-N/2+2,-N/4,0,N/4,N/2-2]){let Et=new re(new He(0.38,9.4,0.38),ys);Et.position.set(ve,4.7,6.2),k.add(Et);let Mt=new re(new He(0.16,0.16,12.4),ys);Mt.position.set(ve,8.55,0.2),Mt.rotation.x=-0.1,k.add(Mt)}let $e=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let ve=0;ve<6;ve++){let Et=-N/2+3+ve/5*(N-6),Mt=new re(new Qt(0.045,0.045,2.6,6),ys);Mt.position.set(Et,10.7,5.6),k.add(Mt);let vt=new re(new un(1.7,1),new me({color:$e[ve],roughness:0.8,side:Hn}));vt.position.set(Et+0.87,11.45,5.6),vt.rotation.y=0.35,k.add(vt)}let[Tt,oe]=le(V,Y);k.position.set(Tt,Ge(V,30),oe),k.rotation.y=-ye(V)+(Y>0?0:Math.PI),fh.add(k),Rr.push([Tt,oe,N/2+9]);return}},fh=new Nt;w.add(fh),No(0,1,56),No(Math.floor(K*0.3),1,42),No(Math.floor(K*0.55),-1,42),No(Math.floor(K*0.8),1,42);let Oo=pt.clone();Oo.repeat.set(3,1),Oo.needsUpdate=!0;let ph=new me({map:Oo,roughness:0.28,metalness:0.35,emissive:new Le("#ffd98a"),emissiveMap:Oo,emissiveIntensity:0.15});{let g=new me({color:"#454a55",roughness:0.6,metalness:0.25}),v=new me({color:"#6a707c",roughness:0.6,metalness:0.35}),P=new me({color:"#22242c",roughness:0.55}),N=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[U,X,V]of N){let Y=Math.floor(U*K)%K,k=!1;for(let ie of[X,-X]){if(k)break;if(ie<0&&(Y<K*0.1||Y>K*0.9))continue;for(let fe of[36,42,48,55]){let Te=ie*fe,[Q,ae]=le(Y,Te);if(!et(Y,Te,12.5,-6,6,20))continue;if(!Rr.every(([oe,ve,Et])=>Math.hypot(oe-Q,ve-ae)>Et+14))continue;let ge=new Nt,Se=new re(new He(24,7.5,11),[wt,wt,g,wt,wt,ph]);Se.position.y=3.75,Se.castShadow=!0,Se.receiveShadow=!0,ge.add(Se);let Qe=new re(new He(25,0.35,12),g);Qe.position.y=7.68,Qe.castShadow=!0,ge.add(Qe);for(let oe of[-7,0.5,7.5]){let ve=new re(new He(3.2,1.1,2.4),v);ve.position.set(oe,8.4,1.5-Math.abs(oe)*0.12),ve.castShadow=!0,ge.add(ve)}let $e=new re(new He(9,0.25,2.4),P);$e.position.set(0,2.7,-6.6),$e.castShadow=!0,ge.add($e);let Tt=us(V,"#101014","#f2f0ea",11,1.15);Tt.rotation.y=Math.PI,Tt.position.set(0,6.45,-5.62),ge.add(Tt),ge.position.set(Q,Ge(Y,fe),ae),ge.rotation.y=-ye(Y)+(Te>0?0:Math.PI),w.add(ge),k=!0;break}}}}let Cr=p==="low"?0.45:p==="medium"?0.75:1,rt=new Gt,vn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},Uo=null,Pr=(g,v,P)=>Rr.every(([N,U,X])=>Math.hypot(N-g,U-v)>X+P),Ir=(g,v)=>v<0&&(g<K*0.1||g>K*0.9),Ho=(g,v,P,N,U)=>{let X=new H(...g),V=new H(...v),Y=V.clone().sub(X),k=new re(Io,N);return k.scale.set(P*2,Y.length(),P*2),k.position.copy(X).add(V).multiplyScalar(0.5),k.quaternion.setFromUnitVectors(new H(0,1,0),Y.normalize()),k.castShadow=p!=="low",U.add(k),k},Bo=(g,v,P)=>{for(let N of g){let U=Math.floor(N*K)%K;for(let X of[1,-1]){if(Ir(U,X))continue;for(let V of v){let[Y,k]=le(U,X*V);if(it(Y,k,P+21)<P+20)continue;if(W(Y,k,P)||j(Y,k,P))continue;if(!Pr(Y,k,P))continue;return{idx:U,x:Y,y:k,side:X,offAbs:V}}}}return null},Wi=(g,v,P,N)=>Math.max(Ge(g,v),be(P,N,v))-0.15;if(B.water&&C){let g=C,v=ln((k,ie)=>{k.fillStyle="#cfe2e8",k.fillRect(0,0,ie,ie);for(let fe=0;fe<240;fe++){k.strokeStyle=fe%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",k.lineWidth=2;let Te=D()*ie,Q=D()*ie,ae=14+D()*42;k.beginPath(),k.moveTo(Te,Q),k.quadraticCurveTo(Te+ae/2,Q-3-D()*4,Te+ae,Q),k.stroke()}},1,256);v.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),vn.waterTex=v,Uo=new me({map:v,color:B.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new Le(B.water.color),emissiveIntensity:0.06});let P=new re(new un(g.hw*2,g.hd*2),Uo);P.rotation.set(-Math.PI/2,0,0);let N=new Nt;N.add(P),N.position.set(g.cxr,0.1,g.cyr),N.rotation.y=-g.ang,P.receiveShadow=!0,w.add(N);let U=new me({color:"#9a968c",roughness:0.95}),X=new re(new He(g.hw*2,1.1,5),U);X.position.set(0,0.35,g.hd-2.5),X.receiveShadow=!0,N.add(X);let V=new re(new He(g.hw*2,0.24,0.7),new me({color:"#e8e4da",roughness:0.8}));V.position.set(0,0.95,g.hd-0.4),N.add(V);let Y=Math.round(B.water.boats*Cr);if(Y>0){let k=new Nt,ie=new Ot(Xn,new me({color:"#ffffff",roughness:0.55}),Y),fe=new Ot(Xn,new me({color:"#f2f0ea",roughness:0.6}),Y),Te=new Ot(Io,new me({color:"#6a707c",roughness:0.5,metalness:0.4}),Y),Q=new un(1,1);Q.translate(0.5,0.5,0);let ae=new Ot(Q,new me({color:"#f6f2e8",roughness:0.85,side:Hn}),Y),ge=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],Se=Math.cos(g.ang),Qe=Math.sin(g.ang);for(let $e=0;$e<Y;$e++){let Tt=$e<Y*0.7,oe=(D()*2-1)*g.hw*0.92,ve=Tt?g.hd-9-D()*16:(D()*2-1)*g.hd*0.72,Et=g.cxr+oe*Se-ve*Qe,Mt=g.cyr+oe*Qe+ve*Se,vt=6.5+D()*8,jt=Tt?-g.ang+(D()-0.5)*0.25:D()*Math.PI*2;rt.position.set(Et,0.55,Mt),rt.rotation.set(0,jt,0),rt.scale.set(vt,1.15,2.4+D()*0.9),rt.updateMatrix(),ie.setMatrixAt($e,rt.matrix),ie.setColorAt($e,new Le(ge[$e%ge.length])),rt.position.y=1.45,rt.scale.set(vt*0.42,0.95,1.9),rt.updateMatrix(),fe.setMatrixAt($e,rt.matrix);let Kt=6+D()*5;rt.position.y=1+Kt/2,rt.scale.set(0.16,Kt,0.16),rt.updateMatrix(),Te.setMatrixAt($e,rt.matrix),rt.position.y=1.2,rt.scale.set(vt*0.34,Kt*0.82,1),rt.updateMatrix(),ae.setMatrixAt($e,rt.matrix)}k.add(ie,fe,Te,ae),w.add(k),vn.boats=k}}if(B.nearBuildings){let g=B.nearBuildings,v=g.stepM/Cr,P=Math.max(2,Math.round(v/i.total*K)),N=[];for(let U=0;U<K;U+=P)for(let X of[-1,1]){if(Ir(U,X)||D()>0.82)continue;let V=15+D()*15,Y=13+D()*12,k=(g.h[0]+D()*(g.h[1]-g.h[0]))*0.62;for(let ie of[42,50,60,72]){let fe=X*ie,[Te,Q]=le(U,fe);if(!et(U,fe,V/2,-Y/2,Y/2,20))continue;if(W(Te,Q,Math.max(V,Y)/2)||j(Te,Q,Math.max(V,Y)/2))continue;if(!Pr(Te,Q,Math.max(V,Y)/2))continue;N.push({x:Te,y:Q,base:Wi(U,ie,Te,Q),rotY:-ye(U)+(D()-0.5)*0.12,w:V,h:k,d:Y});break}}if(N.length>0){let U=new Ot(Xn,Ve,N.length),X=new Ot(Xn,new me({color:"#7a766c",roughness:0.9}),N.length);N.forEach((V,Y)=>{rt.position.set(V.x,V.base+V.h/2,V.y),rt.rotation.set(0,V.rotY,0),rt.scale.set(V.w,V.h,V.d),rt.updateMatrix(),U.setMatrixAt(Y,rt.matrix),U.setColorAt(Y,new Le(g.palette[Y%g.palette.length])),rt.position.y=V.base+V.h+0.5,rt.scale.set(V.w*0.82,1,V.d*0.82),rt.updateMatrix(),X.setMatrixAt(Y,rt.matrix)});{let Y=new Ot(new Qt(0.55,0.55,0.4,10),new me({color:"#8a8474",roughness:0.7}),N.length*12),k=0;for(let ie of N)for(let fe=0;fe<4;fe++)for(let Te=0;Te<3;Te++){let Q=(fe/3-0.5)*ie.w*0.62,ae=(Te/2-0.5)*ie.d*0.55,ge=Math.cos(ie.rotY),Se=Math.sin(ie.rotY);rt.position.set(ie.x+Q*ge+ae*Se,ie.base+ie.h+1.15,ie.y-Q*Se+ae*ge),rt.rotation.set(0,0,0),rt.scale.set(1,1,1),rt.updateMatrix(),Y.setMatrixAt(k++,rt.matrix)}w.add(Y)}U.castShadow=p!=="low",U.receiveShadow=!0,w.add(U,X)}}if(B.landmark==="ferris"){let g=Bo([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??Bo([0.3,0.55,0.78],[58,70],26);if(g){let v=g.offAbs>=70?25:19,P=v+4.5,N=new Nt,U=new me({color:"#d8dde4",roughness:0.4,metalness:0.55}),X=new me({color:"#c8102e",roughness:0.5});for(let ge of[-3.2,3.2])Ho([-v*0.58,0,ge],[0,P,0],0.42,U,N),Ho([v*0.58,0,ge],[0,P,0],0.42,U,N),Ho([-v*0.4,P*0.42,ge],[v*0.4,P*0.42,ge],0.18,U,N);let V=new re(new He(v*1.5,0.7,11),new me({color:"#8f8c82",roughness:0.95}));V.position.y=0.35,V.receiveShadow=!0,N.add(V);let Y=new re(new He(5,3,4),X);Y.position.set(v*0.62,1.5,5.5),Y.castShadow=p!=="low",N.add(Y);let k=new Nt;k.position.y=P;let ie=new re(new ai(v,0.34,8,48),U);ie.castShadow=p!=="low",k.add(ie);let fe=new re(new ai(v*0.7,0.2,8,40),U);k.add(fe);for(let ge=0;ge<12;ge++){let Se=ge/12*Math.PI*2;Ho([0,0,0],[Math.cos(Se)*v,Math.sin(Se)*v,0],0.13,U,k)}let Te=new re(new Qt(1.5,1.5,7.6,14),X);Te.rotation.x=Math.PI/2,k.add(Te),N.add(k);let Q=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],ae=p==="low"?10:16;for(let ge=0;ge<ae;ge++){let Se=new re(new He(3.1,2.7,3.1),new me({color:Q[ge%Q.length],roughness:0.5,emissive:new Le("#ffd98a"),emissiveIntensity:0.12}));Se.castShadow=p!=="low",N.add(Se),vn.cabins.push({m:Se,ph:ge/ae*Math.PI*2})}N.position.set(g.x,Wi(g.idx,g.offAbs,g.x,g.y),g.y),N.rotation.y=g.side>0?-ye(g.idx):Math.PI-ye(g.idx),w.add(N),vn.ferrisWheel=k,vn.ferrisR=v,vn.ferrisHubY=P}}else if(B.landmark==="hangars"){if(J){let U=J,X=ln((k,ie)=>{k.fillStyle="#3c3c44",k.fillRect(0,0,ie,ie);for(let fe=0;fe<5000;fe++){let Te=48+Math.floor(D()*36);k.fillStyle=`rgb(${Te},${Te},${Te+5})`,k.fillRect(D()*ie,D()*ie,2,2)}k.fillStyle="#e8e4da",k.fillRect(0,6,ie,5),k.fillRect(0,ie-11,ie,5);for(let fe=8;fe<ie;fe+=42)k.fillRect(fe,ie/2-3,24,6);for(let fe=0;fe<6;fe++)k.fillRect(10,18+fe*36,34,14)},1,256);X.repeat.set(Math.max(3,U.hw/60),1);let V=new re(new un(U.hw*2,U.hd*2),new me({map:X,roughness:0.95}));V.rotation.set(-Math.PI/2,0,0);let Y=new Nt;Y.add(V),Y.position.set(U.cxr,0.06,U.cyr),Y.rotation.y=-U.ang,V.receiveShadow=!0,w.add(Y)}let g=new me({color:"#7c828c",roughness:0.75,metalness:0.25}),v=new me({color:"#5d646e",roughness:0.65,metalness:0.35}),P=new me({color:"#3a4048",roughness:0.7,metalness:0.3}),N=0;for(let U of[0.16,0.38,0.6,0.82]){if(N>=3)break;let X=Bo([U],[118,145,175,98],30);if(!X)continue;let V=new Nt,Y=new re(new He(36,7,27),g);Y.position.y=3.5,Y.castShadow=p!=="low",Y.receiveShadow=!0,V.add(Y);let k=new re(new Qt(13.5,13.5,36,16),v);k.rotation.z=Math.PI/2,k.scale.set(1,1,0.52),k.position.y=6.4,k.castShadow=p!=="low",V.add(k);let ie=new re(new He(26,6.4,0.4),P);ie.position.set(0,3.2,-13.6),V.add(ie);for(let fe=-2;fe<=2;fe++){let Te=new re(new He(0.35,6.4,0.5),g);Te.position.set(fe*5.2,3.2,-13.65),V.add(Te)}if(V.position.set(X.x,Wi(X.idx,X.offAbs,X.x,X.y),X.y),V.rotation.y=-ye(X.idx)+(X.side>0?0:Math.PI),w.add(V),N++,N===1){let fe=new Nt,Te=new re(new He(4.2,17,4.2),g);Te.position.y=8.5,Te.castShadow=p!=="low",fe.add(Te);let Q=new re(new He(7.5,3.2,7.5),new me({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.3}));Q.position.y=18.6,fe.add(Q);let ae=new re(new He(8.4,0.5,8.4),v);if(ae.position.y=20.4,fe.add(ae),fe.position.set(X.x+30,Wi(X.idx,X.offAbs,X.x,X.y),X.y+14),it(fe.position.x,fe.position.z,42)>=41&&!W(fe.position.x,fe.position.z,8))w.add(fe)}}}else if(B.landmark==="banking"){let g=Bo([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let v=new Nt,P=new me({color:"#8a877e",roughness:0.95}),N=new me({color:"#6e6b62",roughness:0.95}),U=p==="low"?16:26,X=58,V=new Ot(Xn,P,U),Y=new Ot(Xn,new me({color:"#c8102e",roughness:0.7}),U);for(let k=0;k<U;k++){let ie=-1.05+k/(U-1)*2.1,fe=Math.sin(ie)*58,Te=(Math.cos(ie)-1)*58,Q=5.5+Math.cos(ie*0.8)*1.6;if(rt.position.set(fe,Q,Te),rt.rotation.order="YXZ",rt.rotation.set(0,-ie,0.52),rt.scale.set(121.80000000000001/U+0.6,0.85,13.5),rt.updateMatrix(),V.setMatrixAt(k,rt.matrix),rt.position.set(fe-Math.cos(ie)*5.4,Q+3.1,Te+Math.sin(ie)*5.4),rt.scale.set(121.80000000000001/U+0.6,0.7,0.8),rt.updateMatrix(),Y.setMatrixAt(k,rt.matrix),k%4===0){let ae=new re(new He(1.6,Q,1.6),N);ae.position.set(fe,Q/2-0.4,Te),v.add(ae)}}rt.rotation.order="XYZ",V.castShadow=p!=="low",V.receiveShadow=!0,v.add(V,Y),v.position.set(g.x,Wi(g.idx,g.offAbs,g.x,g.y),g.y),v.rotation.y=-ye(g.idx)+(g.side>0?0:Math.PI),w.add(v)}}else if(B.landmark==="dunes"){let g=Math.round(95*Cr),v=new Ot(new as(1,12,8),new me({color:"#ffffff",roughness:1}),g),P=0;for(let N=0;N<g*9&&P<g;N++){let U=Math.floor(D()*K),X=D()>0.5?1:-1;if(Ir(U,X))continue;let V=34+D()*85,[Y,k]=le(U,X*V),ie=7+D()*11,fe=5+D()*8;if(it(Y,k,40)<16.5+Math.max(ie,fe)*0.8)continue;if(W(Y,k,2)||!Pr(Y,k,ie))continue;let Te=1.6+D()*3.2;rt.position.set(Y,Wi(U,V,Y,k)-Te*0.32,k),rt.rotation.set(0,D()*Math.PI,0),rt.scale.set(ie,Te,fe),rt.updateMatrix(),v.setMatrixAt(P,rt.matrix),v.setColorAt(P,new Le(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][P%4])),P++}v.count=P,v.receiveShadow=!0,w.add(v)}if(B.palms>0){let g=Math.round(B.palms*Cr),v=ln((V,Y)=>{V.clearRect(0,0,Y,Y),V.strokeStyle="#3c7038",V.lineWidth=5,V.beginPath(),V.moveTo(4,Y/2),V.lineTo(Y-4,Y/2),V.stroke(),V.lineWidth=3;for(let k=14;k<Y-6;k+=11){let ie=34*(1-k/(Y*1.5));V.strokeStyle=k%22?"#478544":"#356b34",V.beginPath(),V.moveTo(k,Y/2),V.lineTo(k+16,Y/2-ie),V.stroke(),V.beginPath(),V.moveTo(k,Y/2),V.lineTo(k+16,Y/2+ie),V.stroke()}});v.repeat.set(1,1);let P=new un(4.4,1.5);P.translate(2.2,0,0);let N=new Ot(new Qt(0.16,0.3,1,7),new me({color:"#8a7256",roughness:1}),g),U=new Ot(P,new me({map:v,alphaTest:0.35,side:Hn,roughness:1}),g*7),X=0;for(let V=0;V<g*12&&X<g;V++){let Y=Math.floor(D()*K),k=D()>0.5?1:-1;if(Ir(Y,k))continue;let ie=23+D()*58,[fe,Te]=le(Y,k*ie);if(it(fe,Te,21)<20.5||W(fe,Te,1)||!Pr(fe,Te,3))continue;let Q=6.5+D()*4.5,ae=0.06+D()*0.14,ge=D()*Math.PI*2,Se=Wi(Y,ie,fe,Te);rt.position.set(fe,Se+Q/2,Te),rt.rotation.order="YXZ",rt.rotation.set(0,ge,ae),rt.scale.set(1,Q,1),rt.updateMatrix(),N.setMatrixAt(X,rt.matrix);let Qe=fe-Math.sin(ae)*(Q/2)*Math.cos(ge)*2*0.5,$e=Te+Math.sin(ae)*(Q/2)*Math.sin(ge)*2*0.5,Tt=Se+Math.cos(ae)*Q;for(let oe=0;oe<7;oe++){rt.position.set(Qe,Tt,$e),rt.rotation.set(0,ge+oe/7*Math.PI*2+D()*0.3,-0.38-D()*0.3);let ve=0.85+D()*0.45;rt.scale.set(ve,ve,ve),rt.updateMatrix(),U.setMatrixAt(X*7+oe,rt.matrix)}X++}rt.rotation.order="XYZ",N.count=X,U.count=X*7,N.castShadow=p==="high",w.add(N,U)}if(B.cactus){let g=Math.round(70*Cr),v=new me({color:"#ffffff",roughness:0.9}),P=new Ot(new Mr(0.42,1,3,8),v,g),N=new Ot(new Mr(0.26,1,3,8),v,g*2),U=0;for(let X=0;X<g*12&&U<g;X++){let V=Math.floor(D()*K),Y=D()>0.5?1:-1;if(Ir(V,Y))continue;let k=24+D()*72,[ie,fe]=le(V,Y*k);if(it(ie,fe,21)<20.5||W(ie,fe,1)||!Pr(ie,fe,3))continue;let Te=2.2+D()*2.6,Q=D()*Math.PI*2,ae=Wi(V,k,ie,fe),ge=new Le(["#3e7038","#478544","#356b34","#528c44"][U%4]);rt.position.set(ie,ae+Te/2,fe),rt.rotation.set(0,Q,0),rt.scale.set(1,Te/1.84,1),rt.updateMatrix(),P.setMatrixAt(U,rt.matrix),P.setColorAt(U,ge);for(let Se=0;Se<2;Se++){let Qe=Se===0?1:-1,$e=ie+Math.cos(Q)*Qe*0.72,Tt=fe-Math.sin(Q)*Qe*0.72;rt.position.set($e,ae+Te*(0.52+Se*0.16),Tt),rt.scale.set(1,Te*0.42/1.52,1),rt.updateMatrix(),N.setMatrixAt(U*2+Se,rt.matrix),N.setColorAt(U*2+Se,ge)}U++}P.count=U,N.count=U*2,P.castShadow=p==="high",w.add(P,N)}let Lr=Math.round((p==="low"?170:p==="medium"?300:430)*B.treeDensity),Fr=Hs().clone();Fr.repeat.set(3,2),Fr.needsUpdate=!0;let ko=new Ot(new Qt(0.22,0.32,3,8),new me({color:"#ffffff",map:Fr,roughness:0.8}),Lr),Dr=new Ot(new Qt(1.5,2.35,3.4,10),new me({color:"#ffffff",map:Fr,roughness:0.75}),Lr),Nr=new Ot(new Qt(0.9,1.55,3,10),new me({color:"#ffffff",map:Fr,roughness:0.75}),Lr),zo=new Ot(new Qt(0.38,0.38,0.4,10),new me({color:"#ffffff",roughness:0.7}),Lr),ut=new Gt,zn=0,mh=B.canopy;for(let g=0;g<Lr;g++){let v=0,P=0,N=0,U=!1;for(let Q=0;Q<14&&!U;Q++){N=Math.floor(D()*K);let ae=(D()>0.5?1:-1)*(B.treeOff[0]+8+D()*Math.max(10,B.treeOff[1]-B.treeOff[0]));[v,P]=le(N,ae),U=it(v,P,24)>=23&&!W(v,P,2)&&!j(v,P,2)}if(!U)continue;let X=(0.75+D()*0.8)*B.treeH,V=Ge(N,40),Y=D()>B.pineShare,k=D()*Math.PI;ut.position.set(v,V+1.5*X,P),ut.scale.set(X,X,X),ut.rotation.set(0,k,0),ut.updateMatrix(),ko.setMatrixAt(zn,ut.matrix),ko.setColorAt(zn,new Le(["#7a4a28","#8a5a30","#6b3f22"][zn%3]));let ie=new Le(mh[Math.floor(D()*mh.length)]),fe=Y?1.3:1;ut.position.set(v,V+4.6*X,P),ut.scale.set(X*fe,X*(Y?0.82:1),X*fe),ut.updateMatrix(),Dr.setMatrixAt(zn,ut.matrix),Dr.setColorAt(zn,ie);let Te=V+(Y?6.9:7.7)*X;ut.position.set(v,Te,P),ut.scale.set(X*fe*0.92,X*(Y?0.8:1),X*fe*0.92),ut.updateMatrix(),Nr.setMatrixAt(zn,ut.matrix),Nr.setColorAt(zn,ie.clone().multiplyScalar(1.16)),ut.position.set(v,Te+1.65*X*(Y?0.8:1),P),ut.scale.set(X,X,X),ut.updateMatrix(),zo.setMatrixAt(zn,ut.matrix),zo.setColorAt(zn,ie.clone().multiplyScalar(1.28)),zn++}ko.count=zn,Dr.count=zn,Nr.count=zn,zo.count=zn,Dr.castShadow=p!=="low",Nr.castShadow=p!=="low";let Or=new Nt;Or.add(ko),Or.add(Dr),Or.add(Nr),Or.add(zo),w.add(Or);let gh=new me({color:"#2a2a33",emissive:new Le("#dfeaff"),emissiveIntensity:0}),yh=B.floodCount,ti=[];for(let g=0;g<yh;g++){let v=Math.floor(g/yh*K),P=g%2?1:-1;for(let N of[P,-P]){let U=!1;for(let X of[19.5,23,27]){let[V,Y]=le(v,N*X);if(it(V,Y,18)<17.5)continue;ti.push({idx:v,x:V,y:Y,side:N}),U=!0;break}if(U)break}}let Go=new Ot(new Qt(0.16,0.22,15,6),ys,Math.max(1,ti.length)),fl=new Ot(new He(2.6,1.1,0.35),gh,Math.max(1,ti.length));ti.forEach((g,v)=>{ut.position.set(g.x,Ge(g.idx,20)+B.floodH/2,g.y),ut.scale.set(1,B.floodH/15,1),ut.rotation.set(0,-ye(g.idx),0),ut.updateMatrix(),Go.setMatrixAt(v,ut.matrix),ut.position.y=Ge(g.idx,20)+B.floodH-0.4,ut.scale.set(1,1,1),ut.updateMatrix(),fl.setMatrixAt(v,ut.matrix)}),Go.count=ti.length,fl.count=ti.length,w.add(Go),w.add(fl);let _h=new xn({color:"#bcd8ff",transparent:!0,opacity:0,blending:ka,depthWrite:!1}),Wo=new Ot(new as(2.6,12,8),_h,Math.max(1,ti.length)),xh=new xn({color:"#9fc4ee",transparent:!0,opacity:0,blending:ka,depthWrite:!1,side:Hn}),Vo=new Ot(new Ja(11,1,14,1,!0),xh,Math.max(1,ti.length));ti.forEach((g,v)=>{let P=Ge(g.idx,20);ut.position.set(g.x,P+B.floodH-0.4,g.y),ut.scale.set(1.5,0.62,1.5),ut.rotation.set(0,0,0),ut.updateMatrix(),Wo.setMatrixAt(v,ut.matrix),ut.position.set(g.x,P+B.floodH/2,g.y),ut.scale.set(1,B.floodH,1),ut.updateMatrix(),Vo.setMatrixAt(v,ut.matrix)}),Wo.count=ti.length,Vo.count=ti.length,Wo.renderOrder=5,Vo.renderOrder=4,w.add(Wo),w.add(Vo);let Ur=(g,v,P,N="#16161d",U="#f2f0ea")=>{let X=Math.floor(g*K)%K,V=0,Y=0,k=!1,ie=v;for(let Tt of[v,-v])if([V,Y]=le(X,Tt),it(V,Y,16)>=15){k=!0,ie=Tt;break}if(!k)return;let fe=Math.max(Ge(X,Math.abs(ie)),_t(X)-0.5),Te=ye(X),Q=-Math.cos(Te)-Math.sin(Te)*Math.sign(ie)*-0.35,ae=-Math.sin(Te)+Math.cos(Te)*Math.sign(ie)*-0.35,ge=Math.atan2(Q,ae),Se=new Nt;for(let Tt of[-1.15,1.15]){let oe=new re(new He(0.16,3.6,0.16),ys);oe.position.set(Tt,1.8,-0.14),Se.add(oe)}let Qe=new re(new He(3.5,1.85,0.12),new me({color:"#22242c",roughness:0.6}));Qe.position.set(0,4.35,-0.07),Qe.castShadow=!0,Se.add(Qe);let $e=us(P,N,U,3.4,1.75);$e.position.set(0,4.35,0.01),Se.add($e),Se.position.set(V,fe,Y),Se.rotation.y=ge,w.add(Se)};Ur(0.3333333333333333,15.8,"S2"),Ur(0.6666666666666666,15.8,"S3"),Ur(0.995,15.8,"S1");let Mh=[...i.corners??[]].sort((g,v)=>g.apexKmh-v.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of Mh)for(let[v,P]of[[150,"150"],[100,"100"],[50,"50"]]){let N=Math.round(v/i.total*K);Ur(((g.i-N)%K+K)%K/K,-g.sign*15.8,P,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((v,P)=>{let N=i.drsZone?.[(P-1+K)%K];if(v&&!N&&P-g>K*0.1)g=P,Ur(P/K,15.8,"DRS","#0d3d24","#2fbf71")})}let vh=[];{let g=(Q,ae,ge)=>Rr.every(([Se,Qe,$e])=>Math.hypot(Se-Q,Qe-ae)>$e+ge),v=(Q,ae)=>ae<0&&(Q<K*0.1||Q>K*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([Q,ae],ge)=>{let Se=Math.floor(Q*K)%K;for(let Qe of[ae,-ae]){if(v(Se,Qe))continue;let $e=!1;for(let Tt of[19.5,22.5,26]){let oe=Qe*Tt,[ve,Et]=le(Se,oe);if(!et(Se,oe,2.9,-1.4,1.4,16.8))continue;if(!g(ve,Et,3))continue;let Mt=new Nt,vt=new re(new He(3.1,2.4,2.7),new me({color:"#7a766c",roughness:0.95}));vt.position.y=-0.9,Mt.add(vt);let jt=new re(new He(2.8,2.35,2.4),new me({color:"#e6e1d4",roughness:0.85}));jt.position.y=1.18,jt.castShadow=!0,Mt.add(jt);let Kt=new re(new He(2.5,0.85,0.14),new me({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.18}));Kt.position.set(0,1.62,-1.22),Mt.add(Kt);let fn=new re(new He(3.3,0.22,2.9),new me({color:"#e8641c",roughness:0.65}));fn.position.y=2.48,fn.castShadow=!0,Mt.add(fn);let pn=us(`M${ge+1}`,"#16161d","#f47600",1.1,0.62);pn.rotation.y=Math.PI,pn.position.set(0,0.72,-1.24),Mt.add(pn);let Zn=new re(new Qt(0.04,0.04,3.4,6),ys);Zn.position.set(1.7,1.7,-0.9),Mt.add(Zn);let Vt=new re(new un(1.05,0.65),new me({color:"#f47600",roughness:0.85,side:Hn}));Vt.position.set(2.24,3.05,-0.9),Vt.rotation.y=0.4,Mt.add(Vt),Mt.position.set(ve,Ge(Se,Tt),Et),Mt.rotation.y=-ye(Se)+(oe>0?0:Math.PI),w.add(Mt),$e=!0;break}if($e)break}});let N=ln((Q,ae)=>{Q.fillStyle="#0d1017",Q.fillRect(0,0,ae,ae),Q.fillStyle="#e10600",Q.fillRect(14,14,74,34),Q.fillStyle="#ffffff",Q.font="bold 24px sans-serif",Q.textAlign="center",Q.fillText("LIVE",51,39);let ge=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let Se=0;Se<8;Se++)Q.fillStyle="rgba(255,255,255,0.09)",Q.fillRect(14,64+Se*22,118,17),Q.fillStyle=ge[Se],Q.fillRect(14,64+Se*22,7,17),Q.fillStyle="rgba(255,255,255,0.75)",Q.fillRect(30,70+Se*22,52-Se*4,6);Q.strokeStyle="#f2f0ea",Q.lineWidth=5,Q.beginPath(),Q.moveTo(168,196),Q.bezierCurveTo(160,120,210,66,238,96),Q.bezierCurveTo(262,122,226,150,240,186),Q.bezierCurveTo(248,208,196,216,168,196),Q.stroke(),Q.fillStyle="#e10600",Q.beginPath(),Q.arc(206,84,7,0,7),Q.fill(),Q.fillStyle="rgba(255,255,255,0.85)",Q.font="bold 19px sans-serif",Q.textAlign="left",Q.fillText("F1 ANALYSIS",150,36)});for(let[Q,ae]of[[0.17,1],[0.44,-1],[0.7,1]]){let ge=Math.floor(Q*K)%K;for(let Se of[ae,-ae]){if(v(ge,Se))continue;let Qe=!1;for(let $e of[27,31,36]){let Tt=Se*$e,[oe,ve]=le(ge,Tt);if(!et(ge,Tt,4.8,-0.6,0.6,23))continue;if(!g(oe,ve,4))continue;let Et=new Nt;for(let fn of[-3.4,3.4]){let pn=new re(new He(0.42,8.6,0.42),ys);pn.position.set(fn,2.6,0.5),pn.castShadow=!0,Et.add(pn)}let Mt=new me({map:N,roughness:0.4,emissive:new Le("#ffffff"),emissiveMap:N,emissiveIntensity:0.5});vh.push(Mt);let vt=new me({color:"#16181f",roughness:0.6}),jt=new re(new He(9.4,5.3,0.4),[vt,vt,vt,vt,vt,Mt]);jt.position.y=7.4,jt.castShadow=!0,Et.add(jt);let Kt=us("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);Kt.rotation.y=Math.PI,Kt.position.set(0,4.35,-0.24),Et.add(Kt),Et.position.set(oe,Ge(ge,$e),ve),Et.rotation.y=-ye(ge)+(Tt>0?0:Math.PI),w.add(Et),Qe=!0;break}if(Qe)break}}let X=Math.max(2,Math.round((p==="low"?30:20)/i.total*K)),V=[];for(let Q=0;Q<K;Q+=X)for(let ae of[-1,1]){if(!B.hedge||v(Q,ae)||D()>0.62)continue;let[ge,Se]=le(Q,ae*17.6),Qe=ye(Q);if(it(ge,Se,18)<16.4)continue;if(it(ge+Math.cos(Qe)*7.5,Se+Math.sin(Qe)*7.5,18)<15.9)continue;if(it(ge-Math.cos(Qe)*7.5,Se-Math.sin(Qe)*7.5,18)<15.9)continue;if(!g(ge,Se,-4))continue;V.push({idx:Q,x:ge,y:Se})}let Y=new Ot(new as(1,10,7),new me({color:"#ffffff",roughness:1}),Math.max(1,V.length));V.forEach((Q,ae)=>{ut.position.set(Q.x,Ge(Q.idx,17.6)+0.62,Q.y),ut.rotation.set(0,-ye(Q.idx),0),ut.scale.set(5.4+D()*2.2,0.95+D()*0.4,1.15+D()*0.4),ut.updateMatrix(),Y.setMatrixAt(ae,ut.matrix),Y.setColorAt(ae,new Le(B.hedgeCols[ae%B.hedgeCols.length]))}),Y.count=V.length,Y.castShadow=p!=="low",Y.receiveShadow=!0,w.add(Y);let k=Math.round((p==="low"?85:210)*(B.hedge?1:0.7)),ie=new Ot(new Ao(1,18),new me({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),k),fe=0;for(let Q=0;Q<k*5&&fe<k;Q++){let ae=Math.floor(D()*K),ge=19+D()*52,[Se,Qe]=le(ae,(D()>0.5?1:-1)*ge),$e=3+D()*6,Tt=2.2+D()*4.5;if(it(Se,Qe,30)<15.4+Math.max($e,Tt))continue;if(W(Se,Qe,Math.max($e,Tt))||j(Se,Qe,Math.max($e,Tt)))continue;ut.position.set(Se,Ge(ae,ge)+0.05,Qe),ut.rotation.set(-Math.PI/2,0,D()*Math.PI),ut.scale.set($e,Tt,1),ut.updateMatrix(),ie.setMatrixAt(fe,ut.matrix),ie.setColorAt(fe,new Le(B.patchCols[fe%B.patchCols.length])),fe++}ie.count=fe,ie.renderOrder=1,w.add(ie);let Te=ln((Q,ae)=>{Q.clearRect(0,0,ae,ae);for(let ge=0;ge<110;ge++){let Se=ae*(0.14+D()*0.72),Qe=(D()-0.5)*ae*0.34,$e=ae*(0.06+D()*0.4);Q.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][ge%5],Q.lineWidth=3,Q.beginPath(),Q.moveTo(Se,ae),Q.quadraticCurveTo(Se+Qe*0.3,ae*0.6,Se+Qe,$e),Q.stroke()}for(let ge=0;ge<16;ge++)Q.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][ge%3],Q.beginPath(),Q.arc(ae*(0.16+D()*0.68),ae*(0.18+D()*0.42),3.2,0,7),Q.fill()});Te.repeat.set(1,1);{let Q=Math.round((p==="low"?500:p==="medium"?550:950)*B.tuftMul),ae=new un(1.15,0.62);ae.translate(0,0.31,0);let ge=new me({map:Te,alphaTest:0.42,side:Hn,roughness:1}),Se=new Ot(ae,ge,Q),Qe=new Ot(ae,ge,Q),$e=B.tuftTint,Tt=0;for(let oe=0;oe<Q*6&&Tt<Q;oe++){let ve=Math.floor(D()*K),Et=D()>0.5?1:-1;if(v(ve,Et))continue;let Mt=15.6+D()*20,[vt,jt]=le(ve,Et*Mt);if(it(vt,jt,17)<15.1)continue;if(W(vt,jt,1)||j(vt,jt,1))continue;if(!g(vt,jt,2))continue;let Kt=Math.max(Ge(ve,Mt),be(vt,jt,Mt))-0.04,fn=0.9+D()*0.8,pn=D()*Math.PI,Zn=new Le($e[Math.floor(D()*$e.length)]);for(let[Vt,nn]of[[Se,0],[Qe,Math.PI/2]])ut.position.set(vt,Kt,jt),ut.rotation.set(0,pn+nn,0),ut.scale.set(fn,0.7+D()*0.45,fn),ut.updateMatrix(),Vt.setMatrixAt(Tt,ut.matrix),Vt.setColorAt(Tt,Zn);Tt++}Se.count=Tt,Qe.count=Tt,Se.receiveShadow=!0,Qe.receiveShadow=!0,w.add(Se),w.add(Qe)}{let Q=p==="low"?70:130,ae=new Ot(new Ao(1,20),new me({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),Q),ge=0;for(let Se=0;Se<Q*7&&ge<Q;Se++){let Qe=Math.floor(D()*K),$e=34+D()*72,[Tt,oe]=le(Qe,(D()>0.5?1:-1)*$e),ve=16+D()*19,Et=3+D()*2.4,Mt=it(Tt,oe,90);if(Mt<16+ve/2)continue;if(W(Tt,oe,ve/2)||j(Tt,oe,ve/2))continue;if(!g(Tt,oe,0))continue;let vt=Math.max(Ge(Qe,$e),be(Tt,oe,Mt))-0.02;ut.position.set(Tt,vt+0.05,oe),ut.rotation.set(-Math.PI/2,0,D()*Math.PI),ut.scale.set(ve/2,Et/2,1),ut.updateMatrix(),ae.setMatrixAt(ge,ut.matrix),ae.setColorAt(ge,new Le(B.stripCols[ge%B.stripCols.length])),ge++}ae.count=ge,ae.renderOrder=1,w.add(ae)}}let pl=Math.round((p==="low"?350:p==="medium"?650:1100)*R),Xo=new Float32Array(pl*3);for(let g=0;g<pl;g++)Xo[g*3]=(D()-0.5)*100,Xo[g*3+1]=D()*36,Xo[g*3+2]=(D()-0.5)*100;let ml=new qt;ml.setAttribute("position",new Yt(Xo,3));let Yo=new Ui(ml,new Oi({color:"#bcd2e8",size:0.32,transparent:!0,opacity:0.5}));Yo.visible=!1,w.add(Yo);let Hr=Math.round(260*R),_i=new Float32Array(Hr*3),qo=new Float32Array(Hr*3),Br=new Float32Array(Hr);_i.fill(-999);let gl=new qt;gl.setAttribute("position",new Yt(_i,3));let yl=new Oi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Jf=new Ui(gl,yl);w.add(Jf);let kr=Math.round(160*R),xi=new Float32Array(kr*3),zs=new Float32Array(kr*3),zr=new Float32Array(kr);xi.fill(-999);let _l=new qt;_l.setAttribute("position",new Yt(xi,3));let jf=new Ui(_l,new Oi({color:"#ffb347",size:0.16,transparent:!0,opacity:0.95,depthWrite:!1,blending:ka}));w.add(jf);let xl=0,Qf=(g,v,P,N,U,X)=>{let V=xl;xl=(xl+1)%kr,xi.set([g,v,P],V*3),zs.set([N,U,X],V*3),zr[V]=0.45+Math.random()*0.3},Gr=Math.round(420*R),Mi=new Float32Array(Gr*3),vi=new Float32Array(Gr*3),Wr=new Float32Array(Gr);Mi.fill(-999);let Ml=new qt;Ml.setAttribute("position",new Yt(Mi,3));let ep=new Oi({color:"#d7e6f2",size:2.7,transparent:!0,opacity:0.26,depthWrite:!1}),bh=new Ui(Ml,ep);bh.renderOrder=3,w.add(bh);let vl=0,Eh=(g,v,P,N,U,X)=>{let V=vl;vl=(vl+1)%Gr,Mi.set([g,v,P],V*3),vi.set([N,U,X],V*3),Wr[V]=0.8+Math.random()*0.7},bl=0,Sh=(g,v,P,N,U,X)=>{let V=bl;bl=(bl+1)%Hr,_i.set([g,v,P],V*3),qo.set([N,U,X],V*3),Br[V]=0.9},El=240,Gs=new Ot(new un(2.4,0.42),new xn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),El);Gs.rotation.x=0;let Sl=0,wl=0;for(let g=0;g<El;g++)ut.position.set(0,-10,0),ut.scale.set(1,1,1),ut.rotation.set(-Math.PI/2,0,0),ut.updateMatrix(),Gs.setMatrixAt(g,ut.matrix);w.add(Gs);let kt=rl(h.current.design.body,h.current.design.stripe,h.current.design.wing,!1,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic",h.current.design.driver??Zf);w.add(kt.group);let qn=null,Vi=new Nt,wh=[];for(let g=0;g<8;g++){let v=new re(new Mr(0.26,0.85,3,8),new me({color:g%2?"#23232c":"#c8102e",roughness:0.8}));v.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),v.castShadow=!0,Vi.add(v),wh.push(v);let P=new re(new Qt(0.36,0.36,0.5,14),new me({color:"#0b0b0d",roughness:0.95}));P.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),Vi.add(P)}Vi.visible=!1,w.add(Vi);let Tl=new gn(50,3.8,0.3,900),hi=rl("#2e7fd9","#bfe0ff","#1d4e79",!0,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic");hi.group.visible=!1,w.add(hi.group);let Al=new Map,Rl=!1,Th=[],tp={leafsDark:{color:B.leafDark,map:null},leafsGreen:{color:B.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Ah=(g)=>{let v=g.clone(),P=tp[v.name];if(P?.color)v.color.set(P.color);if(P&&P.map===null)v.map=null;if(P?.emissive)v.emissive.set(P.emissive),v.emissiveIntensity=0,Th.push(v);if(v.name==="net")v.alphaTest=0.3,v.side=Hn,v.depthWrite=!0;return v.roughness=Math.max(v.roughness,0.85),v.metalness=0,v},Ws=(g,v,P=!1)=>{if(v.length===0)return;g.updateMatrixWorld(!0);let N=new Gn().setFromObject(g),U=N.getCenter(new H),X=N.getSize(new H);g.traverse((V)=>{let Y=V;if(!Y.isMesh)return;let k=Y.geometry.clone();k.applyMatrix4(Y.matrixWorld),k.translate(-U.x,-N.min.y,-U.z);let ie=new Ot(k,Ah(Y.material),v.length),fe=new At,Te=new kn,Q=new ri;if(v.forEach((ae,ge)=>{if(Q.set(0,ae.rotY,ae.flat?Math.PI/2:0),Te.setFromEuler(Q),fe.compose(new H(ae.x,ae.y,ae.z),Te,new H(ae.scale[0]/X.x,ae.scale[1]/X.y,ae.scale[2]/X.z)),ie.setMatrixAt(ge,fe),ae.tint)ie.setColorAt(ge,new Le(ae.tint))}),ie.castShadow=P,ie.receiveShadow=!0,ie.instanceMatrix.needsUpdate=!0,ie.instanceColor)ie.instanceColor.needsUpdate=!0;w.add(ie)})},Xx=(g,v,P,N,U,X,V)=>{let Y=new Gn().setFromObject(g),k=Y.getCenter(new H),ie=Y.getSize(new H),fe=g.clone(!0);fe.traverse((Q)=>{let ae=Q;if(!ae.isMesh)return;ae.castShadow=!0,ae.receiveShadow=!0,ae.material=Ah(ae.material)});let Te=new Nt;return fe.position.set(-k.x,-Y.min.y,-k.z),Te.add(fe),Te.scale.set(V[0]/ie.x,V[1]/ie.y,V[2]/ie.z),Te.position.set(P,N,U),Te.rotation.y=X,v.add(Te),Te},Yx=(g,v)=>{if(!Rr.every(([V,Y,k])=>Math.hypot(V-g,Y-v)>k))return!1;let P=g-ct[0],N=v-ct[1],U=P*Math.cos(ht)+N*Math.sin(ht),X=-P*Math.sin(ht)+N*Math.cos(ht);if(Math.abs(U)<92&&X<-17&&X>-42)return!1;return Math.hypot(P,N)>55},np=p==="low",ip=new ih,sp=async(g)=>(await ip.loadAsync(Px(g))).scene;(async()=>{let g=[[Uf,(ie)=>Ws(ie,v)],[Nf,(ie)=>Ws(ie,U.red)],[Of,(ie)=>Ws(ie,U.white)],[Ff,(ie)=>Ws(ie,X)],[Df,(ie)=>Ws(ie,V)],[Hf,(ie)=>{Ws(ie,Y),Go.visible=!1}]],v=[],P=np?14:9,N=Math.max(2,Math.round(P/i.total*K));for(let ie=0;ie<K;ie+=N)for(let fe of[-15.5,15.5]){if(fe<0&&(ie<K*0.045||ie>K*0.955))continue;let[Te,Q]=le(ie,fe),ae=ye(ie),ge=(P+0.4)/2;if(it(Te,Q,16)<14.6)continue;if(it(Te+Math.cos(ae)*ge,Q+Math.sin(ae)*ge,16)<14.2)continue;if(it(Te-Math.cos(ae)*ge,Q-Math.sin(ae)*ge,16)<14.2)continue;v.push({x:Te,y:Ge(ie,15.5),z:Q,rotY:-ye(ie),scale:[P+0.4,3,0.25]})}let U={red:[],white:[]},X=[],V=[];for(let ie of Mh){let fe=-ie.sign,Te=Math.max(1,Math.round(4.2/i.total*K)),Q=0;for(let ae=-9;ae<=9;ae++){let ge=ie.i+ae*Te,[Se,Qe]=le(ge,fe*12.9);if(it(Se,Qe,14)>=11.8)U[Q++%2?"white":"red"].push({x:Se,y:Ge(ge,12.9),z:Qe,rotY:-ye(ge),scale:[4.3,0.55,0.45]})}for(let ae=-1;ae<=1;ae++){let ge=ie.i+ae*Math.max(1,Math.round(7/i.total*K)),[Se,Qe]=le(ge,-fe*9.4);if(it(Se,Qe,12)>=8.6)X.push({x:Se,y:Ge(ge,9.4),z:Qe,rotY:D()*Math.PI,scale:[0.5,0.58,0.5]})}for(let ae=0;ae<5;ae++){let ge=ie.i+(ae-2)*Math.max(1,Math.round(3.2/i.total*K)),[Se,Qe]=le(ge,fe*14.1);if(it(Se,Qe,15)<12.6)continue;for(let $e=0;$e<3;$e++)V.push({x:Se,y:Ge(ge,14.1)+0.21+$e*0.42,z:Qe,rotY:D()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(ae+$e)%3]})}}let Y=ti.map((ie)=>({x:ie.x,y:Ge(ie.idx,20),z:ie.y,rotY:-ye(ie.idx)+(ie.side>0?Math.PI:0),scale:[2.4,B.floodH,1.3]})),k=await Promise.allSettled(g.map(async([ie,fe])=>{let Te=await sp(ie);if(!Rl)fe(Te)}));if(!Rl&&k.some((ie)=>ie.status==="fulfilled"))Cl=""})();let rp=(g,v)=>{let P=Gx[g];w.background=new Le(v&&g==="day"?"#5d6b78":P.bg);let N={day:[B.skyTop,B.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[U,X]=N[g];if(lt.top.value.set(v&&g==="day"?"#54626e":U),lt.horizon.value.set(v&&g==="day"?"#93a1ab":X),g==="day"&&!v)lt.top.value.lerp(new Le("#1f66b0"),0.55),lt.horizon.value.lerp(new Le("#cfe6f5"),0.5);if(q.forEach((Y,k)=>{Y.opacity=(g==="night"?0.1:v?0.85:0.4)*(k===0?1:0.72),Y.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":v?"#8b98a3":"#ffffff")}),g==="sunset")ze.position.set(ft-1650,190,ke+620),ze.scale.set(760,760,1),Xe.color.set("#ff8a3c"),Xe.opacity=v?0.12:0.95;else if(g==="night")ze.position.set(ft+1150,780,ke-900),ze.scale.set(240,240,1),Xe.color.set("#cfe0f4"),Xe.opacity=v?0.08:0.85;else ze.position.set(ft+1250,640,ke+700),ze.scale.set(560,560,1),Xe.color.set("#fff3d0"),Xe.opacity=v?0.1:0.95;let V={day:["#dfe8ff",B.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};z.color.set(v&&g==="day"?"#aebac4":V[g][0]),z.groundColor.set(V[g][1]);for(let Y of vh)Y.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;en.roughness=v?g==="night"?0.16:0.34:g==="night"?0.55:0.96,en.metalness=v?0.42:g==="night"?0.18:0.02,en.color.set(v?"#8d939e":"#ffffff"),w.fog=new Xa(g==="day"&&!v?new Le(B.fogDay):w.background,v?P.fog[0]*0.45:P.fog[0],v?P.fog[1]*0.52:P.fog[1]),z.intensity=P.hemi*(v?0.8:1),te.intensity=P.sun*(v?0.45:1),te.color.set(P.sunColor),E.toneMappingExposure=P.exposure,w.environmentIntensity=g==="day"?v?0.3:0.35:g==="sunset"?0.4:v?0.55:0.45,gh.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:B.floodGlow>1.4?0.35:0)*B.floodGlow;for(let Y of Th)Y.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;if(wn.emissiveIntensity=g==="day"?0.15:0.9,ph.emissiveIntensity=g==="day"?0.15:0.85,Ve.emissiveIntensity=(g==="night"?0.5:g==="sunset"?0.22:0.01)*B.skylineGlow,F.intensity=g==="day"?v?0.15:0.3:g==="sunset"?0.16:0.07,F.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),Z.intensity=(g==="night"?850:g==="sunset"?380:0)*B.floodGlow,_h.opacity=(g==="night"?0.22:g==="sunset"?0.12:0)*Math.min(1.4,B.floodGlow),xh.opacity=(g==="night"?0.03:g==="sunset"?0.016:0)*Math.min(1.4,B.floodGlow),Uo)Uo.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},Cl="",Pl=()=>{let g=u.clientWidth||640,v=u.clientHeight||400;E.setSize(g,v,!1),A.aspect=g/v,A.updateProjectionMatrix()};if(Pl(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return E.render(w,A),E.domElement.toDataURL("image/png")}catch{return null}};let Rh=new ResizeObserver(Pl);Rh.observe(u);let _s=new H(ft,60,ke+80),Pn={x:0,y:0,heading:0,init:!1},Vr=new H(ft,1,ke),Zo=0,Ch=0,Ko=performance.now(),Ph="",Il=0,$o=0,Ll=0,Xr=0,Vs=0,Jo=0,Ih="",Xi=0,Xs=1,jo=1,Qo=0,Lh=(g)=>{Xi=g;let v=[y,Math.max(0.8,y-0.15),Math.max(0.7,y-0.3),Math.max(0.62,y-0.45)];b=Math.min(x,v[g]??y),E.setPixelRatio(Math.min(b,window.devicePixelRatio||1)),Pl();let P=_&&g<2;if(E.shadowMap.enabled!==P)E.shadowMap.enabled=P,te.castShadow=P,w.traverse((N)=>{let U=N.material;if(Array.isArray(U))U.forEach((X)=>{X.needsUpdate=!0});else if(U)U.needsUpdate=!0});Xs=[1,0.75,0.5,0.3][g]??1,jo=g===0?1:g===1?2:0,Ce.visible=g<3,Gs.visible=g<3},op=new H,ap=new H,lp=new H,cp=new Set,Fl=(g)=>{let v=h.current;if(document.hidden||v.paused&&!v.photoMode){Ko=g,Ch=window.setTimeout(()=>{Zo=requestAnimationFrame(Fl)},200);return}Zo=requestAnimationFrame(Fl);let P=v.fpsCap??(m?30:60);if(!v.photoMode&&g-Ko<1000/P-2)return;let N=Math.min(0.05,Math.max(0,(g-Ko)/1000));Ko=g,Jo+=1;let U=v,X=U.timeOfDay??"day",V=`${X}-${U.rain}`;if(V!==Cl)Cl=V,rp(X,U.rain);if(vn.ferrisWheel){vn.ferrisWheel.rotation.z+=N*0.055;let oe=vn.ferrisWheel.rotation.z;for(let ve of vn.cabins){let Et=oe+ve.ph;ve.m.position.set(Math.cos(Et)*vn.ferrisR,vn.ferrisHubY+Math.sin(Et)*vn.ferrisR-1.9,0)}}if(vn.boats)vn.boats.position.y=Math.sin(g/1400)*0.09;if(vn.waterTex)vn.waterTex.offset.x=g/90000%1,vn.waterTex.offset.y=Math.sin(g/7000)*0.01;if(((U.quality??"auto")==="auto"||m||f)&&N>0&&!U.photoMode){if(Il+=N,$o+=1,Ll+=N,Ll>1&&$o>8){let oe=$o/Il,ve=U.fpsCap??(m?30:60),Et=oe<ve*0.62;if(oe<ve*0.82){if(Vs=Et?2:Vs+1,Xr=0,Vs>=2&&Xi<3&&g-Qo>3000)Vs=0,Qo=g,Lh(Xi+1)}else if(oe>ve*0.97&&!f&&!m&&Xi>0){if(Vs=0,Xr+=1,Xr>=6&&g-Qo>6000)Xr=0,Qo=g,Lh(Xi-1)}else Vs=0,Xr=0;Il=0,$o=0,Ll=0}}{let oe=U.racingLineLevel??"full",ve=U.racingLine!==!1;if(Tr.visible=ve&&oe!=="braking",se.visible=ve&&oe==="braking",gs.vertexColors=oe!=="minimal",gs.color.set(oe==="minimal"?"#f2f0ea":"#ffffff"),gs.opacity=oe==="minimal"?0.38:0.78,oe!==Ph)Ph=oe,gs.needsUpdate=!0}let k=s.current;if(k){let oe=Math.hypot(k.vx,k.vy),ve=k.arc!==void 0?Me(k.arc):Je(k.x,k.y),Et=Math.atan(Math.max(-0.12,Math.min(0.12,k.grade??Ae(k.arc??0))));if(!Pn.init||Math.hypot(k.x-Pn.x,k.y-Pn.y)>6)Pn.x=k.x,Pn.y=k.y,Pn.heading=k.heading,Pn.init=!0;else{let Be=1-Math.exp(-N*34);Pn.x+=(k.x+k.vx*0.018-Pn.x)*Be,Pn.y+=(k.y+k.vy*0.018-Pn.y)*Be;let bt=k.heading-Pn.heading;while(bt>Math.PI)bt-=2*Math.PI;while(bt<-Math.PI)bt+=2*Math.PI;Pn.heading+=bt*Be}let{x:Mt,y:vt,heading:jt}=Pn;kt.group.position.set(Mt,ve+0.05,vt),ol(kt.group,jt,Et,-(k.steer??0)*Math.min(0.05,oe*0.0006));for(let Be of kt.frontWheels)Be.rotation.y=-(k.steer??0)*0.42;for(let Be of kt.extraFront)Be.rotation.y=-(k.steer??0)*0.42;for(let Be of kt.allWheels)Be.rotation.y+=oe*N/0.36;kt.glbSpin+=oe*N/0.35;for(let Be of kt.extraSpin)Be.rotation.z=-kt.glbSpin;for(let Be of kt.glbWheels){if(Be.front)Be.wrap.rotation.y=-(k.steer??0)*0.42;Be.node.rotation.x=kt.glbSpin}let Kt=-(k.steer??0)*1.15;kt.steering.rotation.x=Kt;for(let Be of kt.forearms){let sn=Be.side*kt.wheelR*0.94,Nn=new H(kt.wheelCentre.x-0.06,kt.wheelCentre.y+0.035*Math.cos(Kt)-sn*Math.sin(Kt),0.035*Math.sin(Kt)+sn*Math.cos(Kt)),Zi=Nn.clone().sub(Be.elbow),Ri=Math.max(0.05,Zi.length());Be.mesh.scale.set(0.056,Ri,0.056),Be.mesh.position.copy(Be.elbow).add(Nn).multiplyScalar(0.5),Be.mesh.quaternion.setFromUnitVectors(new H(0,1,0),Zi.normalize())}kt.driverBody.visible=U.cameraMode!=="cockpit"||Boolean(U.photoMode);{let Be=U.dashRef?.current,bt=Math.round(oe*3.6),sn=Be?.gear??"N",Nn=Be?.rpm??0,Zi=Be?.redline??13600,Ri=Math.max(0,Math.min(1,Nn/Math.max(1,Zi)));if(kt.shiftLights.forEach((Ki,Ys)=>{let En=Ri>0.52+Ys*0.048;Ki.emissiveIntensity+=((En?2.6:0.06)-Ki.emissiveIntensity)*Math.min(1,N*18)}),kt.dash){let Ki=`${sn}|${bt}|${Math.round(Ri*20)}|${Be?.drs?1:0}`,Ys=!(m||Xi>=1)||Jo%3===0||sn!==Ih;if(Ki!==kt.dash.key&&Ys){Ih=sn,kt.dash.key=Ki;let En=kt.dash.ctx;En.fillStyle="#0a0c12",En.fillRect(0,0,256,160);for(let qs=0;qs<10;qs++)En.fillStyle=Ri>0.52+qs*0.048?qs<5?"#2fbf71":qs<8?"#ffd12e":"#e10600":"#23232c",En.fillRect(14+qs*23.4,10,19,13);if(En.textAlign="center",En.fillStyle="#f2f0ea",En.font="900 84px sans-serif",En.fillText(sn,82,118),En.font="800 44px sans-serif",En.fillText(String(bt),182,96),En.font="700 19px sans-serif",En.fillStyle="#9b978c",En.fillText("km/h",182,122),Be?.drs)En.fillStyle="#2fbf71",En.font="900 24px sans-serif",En.fillText("DRS",182,150);kt.dash.tex.needsUpdate=!0}}}{let Be=Math.max(0,Math.min(100,k.damage??0)),bt=Be/100;if(kt.frontWing.rotation.x=bt*0.16,kt.frontWing.position.y=-bt*0.07,kt.fwFlap)kt.fwFlap.rotation.x=-0.38+(Be>25?Math.sin(g/47)*0.14*bt+bt*0.5:0)}kt.drsFlap.rotation.z=k.drsOpen?0.55:0.08;let fn=U.brakingRef?.current??!1;for(let Be of kt.brakeGlow)Be.emissiveIntensity+=((fn&&oe>12?2.6:0)-Be.emissiveIntensity)*Math.min(1,N*9);kt.rainLight.emissiveIntensity=U.rain?Math.sin(g/130)>0?3:0.2:0;let pn=Bf[k.compound??"medium"]??"#ffd12e",Zn=k.tyreTemp??95;for(let Be of kt.compoundRings)if(Be.color.set(pn),Zn>114)Be.emissive.set("#ff4400"),Be.emissiveIntensity=Math.min(1.6,(Zn-114)*0.08);else if(Zn<82)Be.emissive.set("#2255aa"),Be.emissiveIntensity=Math.min(0.9,(82-Zn)*0.04);else Be.emissiveIntensity=0;let Vt=Math.cos(jt),nn=Math.sin(jt);if((U.throttleRef?.current??!1)&&oe<14||k.offTrack){yl.color.set(k.offTrack?"#a3916b":"#d8d5cc");for(let Be=0;Be<Math.max(1,Math.round(2*Xs));Be++)Sh(k.x-Vt*2+(D()-0.5),ve+0.4,k.y-nn*2+(D()-0.5),-Vt*3+(D()-0.5)*2,1.6+D(),-nn*3+(D()-0.5)*2)}if((k.damage??0)>32&&oe>6){yl.color.set("#5a5a60");let Be=Math.max(1,Math.round(((k.damage??0)>65?3:2)*Xs));for(let bt=0;bt<Be;bt++)Sh(k.x+Vt*2.2+(D()-0.5)*0.5,ve+0.45,k.y+nn*2.2+(D()-0.5)*0.5,-Vt*oe*0.16+(D()-0.5),1.8+D()*1.4,-nn*oe*0.16+(D()-0.5))}if((k.damage??0)>48&&oe>16)for(let Be=0;Be<Math.max(1,Math.round(3*Xs));Be++){let bt=D()>0.35?1:-1;Qf(k.x+Vt*2.55-nn*bt*0.92,ve+0.1,k.y+nn*2.55+Vt*bt*0.92,-Vt*(6+D()*9)+(D()-0.5)*3,1+D()*2.6,-nn*(6+D()*9)+(D()-0.5)*3)}if(U.rain&&oe>14){let Be=Math.max(1,Math.round((oe>45?7:oe>28?5:3)*Xs));for(let bt=0;bt<Be;bt++){let sn=bt%2===0?-0.85:0.85;Eh(k.x-Vt*2.1-nn*sn+(D()-0.5)*0.4,ve+0.35+D()*0.3,k.y-nn*2.1+Vt*sn+(D()-0.5)*0.4,-Vt*oe*(0.3+D()*0.22)+(D()-0.5)*2.4,3.2+D()*oe*0.075,-nn*oe*(0.3+D()*0.22)+(D()-0.5)*2.4)}}if(wl-=N,wl<=0&&oe>16&&(Math.abs(k.steer??0)>0.62||fn)){wl=0.05;for(let Be of[-0.85,0.85]){let bt=Sl;Sl=(Sl+1)%El,ut.position.set(k.x-Vt*1.95-nn*Be,ve+0.075,k.y-nn*1.95+Vt*Be),ut.scale.set(1,1,1),ut.rotation.set(-Math.PI/2,0,k.heading),ut.updateMatrix(),Gs.setMatrixAt(bt,ut.matrix)}Gs.instanceMatrix.needsUpdate=!0}let Kn=k.steer??0,An=U.cameraMode==="tv",Yi=(An?15.5:5.7+oe*0.013)*(U.cameraDistance??1),qi=(An?6.8:1.95+oe*0.005)*(U.cameraHeight??1),ea=An?0:-Kn*Math.min(0.8,oe*0.012),Dn=op.set(Mt+k.vx*0.06-Vt*Yi-nn*ea,ve+qi,vt+k.vy*0.06-nn*Yi+Vt*ea);for(let Be of[1,0.78,0.58,0.4]){let bt=Mt+(Dn.x-Mt)*Be,sn=vt+(Dn.z-vt)*Be;if(it(bt,sn,20)<=13||Be===0.4){Dn.x=bt,Dn.z=sn,Dn.y=ve+qi*(0.55+0.45*Be);break}}Dn.y=Math.max(Dn.y,Je(Dn.x,Dn.z)+qi*0.8);let Yr=An?11:6.5+oe*0.07,Fh=An?0:Kn*Math.min(2.6,oe*0.034),Dh=Mt+Vt*Yr-nn*Fh,Nh=vt+nn*Yr+Vt*Fh,Oh=ap.set(Dh,Je(Dh,Nh)+0.85,Nh);if(_s.distanceTo(Dn)>18||_s.distanceTo(lp.set(Mt,ve,vt))<4.2)_s.copy(Dn),Vr.copy(Oh);_s.lerp(Dn,1-Math.exp(-N*(4.6+oe*0.032))),A.position.copy(_s),A.up.set(0,1,0);let Uh=U.cameraShake??1,hp=U.brakingRef?.current??!1,qr=Uh*(0.004*Math.min(1,oe/60)+(k.offTrack?0.035*Math.min(1,oe/40):0)+(hp&&oe>25?0.01:0));if(qr>0.0015&&!U.photoMode&&!An&&U.cameraMode!=="cockpit")A.position.y+=(Math.sin(g/31)+Math.sin(g/17.3)*0.55)*qr*0.66,A.position.x+=Math.sin(g/47)*qr*0.5,A.position.z+=Math.sin(g/53)*qr*0.4;Vr.lerp(Oh,1-Math.exp(-N*6.2)),A.lookAt(Vr);let Hh=u.clientWidth/Math.max(1,u.clientHeight),Bh=An?44:Hh>1.9?52:Hh>1.35?56:64,kh=U.fovEffect===!1?Bh:Bh+Math.min(6,oe*0.07);if(Math.abs(A.fov-kh)>0.05)A.fov+=(kh-A.fov)*(1-Math.exp(-N*2.2)),A.updateProjectionMatrix();if((U.cameraMode==="cockpit"||U.cameraMode==="nose"||U.cameraMode==="pod")&&!U.photoMode){let Be=u.clientWidth/Math.max(1,u.clientHeight),bt=U.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,lookDist:45,fov:60}:U.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,lookDist:45,fov:56}:{fwd:-0.4,up:1.34,lat:0.03,lookUp:Be>1.9?-1.9:Be>1.35?-1.8:-1.5,lookDist:16,fov:Be>1.9?52:Be>1.35?56:64},sn=qr*(U.cameraMode==="cockpit"?1.5:1);A.position.set(Mt+Vt*bt.fwd-nn*Kn*bt.lat,ve+bt.up+(Math.sin(g/29)+Math.sin(g/16.7)*0.5)*sn*0.7,vt+nn*bt.fwd+Vt*Kn*bt.lat);let Nn=U.cameraMode==="cockpit"?Kn*Math.min(0.045,oe*0.0007)*Uh:0;A.up.set(-nn*Nn,1,Vt*Nn).normalize();let Zi=Mt+Vt*bt.lookDist-nn*Kn*4.2,Ri=vt+nn*bt.lookDist+Vt*Kn*4.2,Ki=U.cameraMode==="cockpit"?ve+bt.up+bt.lookUp:Je(Zi,Ri)+bt.lookUp;A.lookAt(Zi,Ki,Ri),_s.copy(A.position),Vr.set(Zi,Ki,Ri);let Ys=U.fovEffect===!1?bt.fov:bt.fov+Math.min(5,oe*0.06);if(Math.abs(A.fov-Ys)>0.05)A.fov+=(Ys-A.fov)*(1-Math.exp(-N*2.2)),A.updateProjectionMatrix()}if(U.photoMode&&U.photoRef){let Be=U.photoRef.current.orbit,bt=Math.cos(Be.el)*Math.cos(Be.az)*Be.dist,sn=Math.cos(Be.el)*Math.sin(Be.az)*Be.dist,Nn=Math.sin(Be.el)*Be.dist;if(A.position.set(k.x+bt,ve+0.8+Nn,k.y+sn),A.lookAt(k.x,ve+0.8,k.y),_s.copy(A.position),Vr.set(k.x,ve+0.8,k.y),Math.abs(A.fov-55)>0.05)A.fov=55,A.updateProjectionMatrix()}let up=U.pitTimerRef?.current??0;if(Vi.visible=up>0,Vi.visible)Vi.position.set(k.x,ve,k.y),Vi.rotation.y=-k.heading,wh.forEach((Be,bt)=>{Be.position.y=0.85+Math.abs(Math.sin(g/130+bt*1.3))*0.16});let Ai=U.remoteRef?.current;if(Ai&&Date.now()-Ai.ts<4000){if(!qn){let Be=sl[[...Ai.color].reduce((bt,sn,Nn)=>bt+sn.charCodeAt(0)*(Nn+3),0)%sl.length];qn=rl(Ai.color,"#f2f0ea","#16161d",!1,"","2026",Be),w.add(qn.group)}qn.group.visible=!0,qn.group.position.set(Ai.x,Je(Ai.x,Ai.y)+0.05,Ai.y),ol(qn.group,Ai.h,0,0),qn.glbSpin+=N*16;for(let Be of qn.extraSpin)Be.rotation.z=-qn.glbSpin;for(let Be of qn.glbWheels)Be.node.rotation.x=qn.glbSpin}else if(qn)qn.group.visible=!1;if(te.position.set(k.x+(X==="sunset"?-140:90),ve+(X==="sunset"?42:130),k.y+50),te.target.position.set(k.x,ve,k.y),Z.position.set(k.x,ve+26,k.y),Yo.visible=U.rain,U.rain&&(Xi<2||Jo%2===0)){Yo.position.set(k.x,ve,k.y);let Be=ml.attributes.position,bt=N*(Xi>=2?2:1);for(let sn=0;sn<pl;sn++){let Nn=Be.getY(sn)-bt*48;if(Nn<0)Nn=36;Be.setY(sn,Nn)}Be.needsUpdate=!0}}let ie=!1;for(let oe=0;oe<Hr;oe++){if((Br[oe]??0)<=0)continue;if(Br[oe]=(Br[oe]??0)-N,ie=!0,(Br[oe]??0)<=0){_i.set([-999,-999,-999],oe*3);continue}_i[oe*3]=(_i[oe*3]??0)+(qo[oe*3]??0)*N,_i[oe*3+1]=(_i[oe*3+1]??0)+(qo[oe*3+1]??0)*N,_i[oe*3+2]=(_i[oe*3+2]??0)+(qo[oe*3+2]??0)*N}if(ie)gl.attributes.position.needsUpdate=!0;let fe=!1;for(let oe=0;oe<kr;oe++){if((zr[oe]??0)<=0)continue;if(fe=!0,zr[oe]=(zr[oe]??0)-N,(zr[oe]??0)<=0){xi.set([-999,-999,-999],oe*3);continue}zs[oe*3+1]=(zs[oe*3+1]??0)-13*N,xi[oe*3]=(xi[oe*3]??0)+(zs[oe*3]??0)*N,xi[oe*3+1]=Math.max(0.03,(xi[oe*3+1]??0)+(zs[oe*3+1]??0)*N),xi[oe*3+2]=(xi[oe*3+2]??0)+(zs[oe*3+2]??0)*N}if(fe)_l.attributes.position.needsUpdate=!0;let Te=!1;for(let oe=0;oe<Gr;oe++){if((Wr[oe]??0)<=0)continue;if(Te=!0,Wr[oe]=(Wr[oe]??0)-N,(Wr[oe]??0)<=0){Mi.set([-999,-999,-999],oe*3);continue}vi[oe*3+1]=(vi[oe*3+1]??0)-5.5*N,vi[oe*3]=(vi[oe*3]??0)*(1-N*0.9),vi[oe*3+2]=(vi[oe*3+2]??0)*(1-N*0.9),Mi[oe*3]=(Mi[oe*3]??0)+(vi[oe*3]??0)*N,Mi[oe*3+1]=Math.max(0.15,(Mi[oe*3+1]??0)+(vi[oe*3+1]??0)*N),Mi[oe*3+2]=(Mi[oe*3+2]??0)+(vi[oe*3+2]??0)*N}if(Te)Ml.attributes.position.needsUpdate=!0;let Q=U.safetyCarRef?.current,ae=U.showAi?Q?[...o.current,Q]:o.current:[],ge=cp;ge.clear();for(let oe of ae){ge.add(oe.code);let ve=Al.get(oe.code);if(!ve){let bn=oe.safetyCar?"2026":U.design.aiMixedEras?kf[[...oe.code].reduce((An,Yi)=>An+Yi.charCodeAt(0),0)%kf.length]:U.design.era??"2026",Kn=oe.safetyCar?"classic":sl[[...oe.code].reduce((An,Yi,qi)=>An+Yi.charCodeAt(0)*(qi+3),0)%sl.length];if(ve=rl(oe.color,oe.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,oe.safetyCar?"":oe.code,bn,Kn,Nx(oe.code,oe.color)),oe.safetyCar){let An=new re(new He(0.55,0.16,1.15),new me({color:"#16161d",roughness:0.6}));An.position.set(-0.1,1.18,0),ve.group.add(An);let Yi=ve.group;ve.scLightMats=["#ff7a00","#ffd12e"].map((qi,ea)=>{let Dn=new me({color:qi,emissive:new Le(qi),emissiveIntensity:2.4,roughness:0.35}),Yr=new re(new He(0.42,0.2,0.42),Dn);return Yr.position.set(-0.1,1.34,ea===0?-0.3:0.3),Yi.add(Yr),Dn})}Al.set(oe.code,ve),w.add(ve.group)}if(oe.safetyCar&&ve.scLightMats){let bn=Math.sin(g/110)>0;ve.scLightMats[0].emissiveIntensity=bn?3.2:0.25,ve.scLightMats[1].emissiveIntensity=bn?0.25:3.2}let Et=(oe.arc%1+1)%1*K,Mt=Math.floor(Et)%K,vt=(Mt+1)%K,jt=Et-Math.floor(Et),Kt=ue[Mt],fn=ue[vt],pn=Math.atan2(fn[1]-Kt[1],fn[0]-Kt[0]),Zn=-Math.sin(pn),Vt=Math.cos(pn);ve.group.visible=!0,ve.group.position.set(Kt[0]+(fn[0]-Kt[0])*jt+Zn*oe.lane,Me(oe.arc)+0.05,Kt[1]+(fn[1]-Kt[1])*jt+Vt*oe.lane),ol(ve.group,pn,Math.atan(Math.max(-0.12,Math.min(0.12,Ae(oe.arc)))),0),ve.glbSpin+=N*16;for(let bn of ve.extraSpin)bn.rotation.z=-ve.glbSpin;for(let bn of ve.glbWheels)bn.node.rotation.x=ve.glbSpin;if(ve.drsFlap.rotation.z+=((oe.drsOpen?0.55:0.08)-ve.drsFlap.rotation.z)*Math.min(1,N*8),U.rain&&k&&Math.hypot(ve.group.position.x-k.x,ve.group.position.z-k.y)<95){let bn=pn;for(let Kn=0;Kn<Math.max(1,Math.round(3*Xs));Kn++){let An=Kn%2===0?-0.85:0.85;Eh(ve.group.position.x-Math.cos(bn)*2.1+Math.sin(bn)*An,ve.group.position.y+0.4,ve.group.position.z-Math.sin(bn)*2.1-Math.cos(bn)*An,-Math.cos(bn)*13+(D()-0.5)*2.4,3.6+D()*3.4,-Math.sin(bn)*13+(D()-0.5)*2.4)}}let nn=Bf[oe.compound??"medium"]??"#ffd12e";for(let bn of ve.compoundRings)bn.color.set(nn);ve.rainLight.emissiveIntensity=U.rain?Math.sin(g/130+Mt)>0?3:0.2:0}for(let[oe,ve]of Al)if(!ge.has(oe))ve.group.visible=!1;let Se=a.current,Qe=l.current;if(U.showGhost&&Se&&Qe!==null&&Se.samples.length>1){let oe=Qe%Se.best,ve=0,Et=Se.samples.length-1;while(ve<Et){let vt=Math.floor((ve+Et)/2);if((Se.samples[vt]?.t??0)<oe)ve=vt+1;else Et=vt}let Mt=Se.samples[ve];if(Mt){hi.group.visible=!0,hi.group.position.set(Mt.x,Je(Mt.x,Mt.y)+0.05,Mt.y),ol(hi.group,Mt.h,0,0),hi.glbSpin+=N*16;for(let vt of hi.extraSpin)vt.rotation.z=-hi.glbSpin;for(let vt of hi.glbWheels)vt.node.rotation.x=hi.glbSpin}}else hi.group.visible=!1;E.render(w,A);let $e=s.current,Tt=jo>0&&Jo%(m?Math.max(2,jo):jo)===0;if($e&&U.showMirror&&Tt&&!U.photoMode&&u.clientWidth>420){let oe=Math.cos($e.heading),ve=Math.sin($e.heading),Et=$e.arc!==void 0?Me($e.arc):Je($e.x,$e.y);Tl.position.set($e.x+oe*0.4,Et+1.45,$e.y+ve*0.4),Tl.lookAt($e.x-oe*60,Et+0.9,$e.y-ve*60);let{clientWidth:Mt,clientHeight:vt}=u,jt=Math.min(112,Math.floor(Mt*0.13)),Kt=Math.floor(jt/3.8),fn=Math.floor((Mt-jt)/2),pn=vt-Kt-12,Zn=kt.group.visible;kt.group.visible=!1,E.setScissorTest(!0),E.setScissor(fn,pn,jt,Kt),E.setViewport(fn,pn,jt,Kt),E.render(w,Tl),E.setScissorTest(!1),E.setViewport(0,0,Mt,vt),kt.group.visible=Zn}};return Zo=requestAnimationFrame(Fl),()=>{if(Rl=!0,h.current.photoRef)h.current.photoRef.current.capture=null;Ix.clear(),cancelAnimationFrame(Zo),window.clearTimeout(Ch),Rh.disconnect(),E.dispose(),w.traverse((g)=>{if(g instanceof re||g instanceof Ui||g instanceof So){let v=g;v.geometry?.dispose();let P=v.material;if(Array.isArray(P))P.forEach((N)=>N.dispose());else P?.dispose()}}),u.removeChild(E.domElement)}},[i]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{g1 as Drive3D};
