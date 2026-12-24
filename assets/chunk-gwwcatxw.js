import{l,i,e}from"./main-yr6wj8ne.js";var Jr=1;var $r=4;class Mn{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let a=r.indexOf(n);if(a!==-1)r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let r=s.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,t);t.target=null}}}var ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vi=Math.PI/180,vs=180/Math.PI;function ri(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ge[t&255]+ge[t>>8&255]+ge[t>>16&255]+ge[t>>24&255]+"-"+ge[n&255]+ge[n>>8&255]+"-"+ge[n>>16&15|64]+ge[n>>24&255]+"-"+ge[s&63|128]+ge[s>>8&255]+"-"+ge[s>>16&255]+ge[s>>24&255]+ge[r&255]+ge[r>>8&255]+ge[r>>16&255]+ge[r>>24&255]).toLowerCase()}function be(t,n,s){return Math.max(n,Math.min(s,t))}function Oa(t,n){return(t%n+n)%n}function Xi(t,n,s){return(1-s)*t+s*n}function Jn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Se(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}class Jt{constructor(t=0,n=0){Jt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,r=t.elements;return this.x=r[0]*n+r[3]*s+r[6],this.y=r[1]*n+r[4]*s+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),r=Math.sin(n),a=this.x-t.x,o=this.y-t.y;return this.x=a*s-o*r+t.x,this.y=a*r+o*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,n,s,r,a,o,h,c,u){if(Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,r,a,o,h,c,u)}set(t,n,s,r,a,o,h,c,u){let d=this.elements;return d[0]=t,d[1]=r,d[2]=h,d[3]=n,d[4]=a,d[5]=c,d[6]=s,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,r=n.elements,a=this.elements,o=s[0],h=s[3],c=s[6],u=s[1],d=s[4],p=s[7],f=s[2],g=s[5],x=s[8],b=r[0],M=r[3],m=r[6],_=r[1],A=r[4],E=r[7],C=r[2],H=r[5],R=r[8];return a[0]=o*b+h*_+c*C,a[3]=o*M+h*A+c*H,a[6]=o*m+h*E+c*R,a[1]=u*b+d*_+p*C,a[4]=u*M+d*A+p*H,a[7]=u*m+d*E+p*R,a[2]=f*b+g*_+x*C,a[5]=f*M+g*A+x*H,a[8]=f*m+g*E+x*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],u=t[7],d=t[8];return n*o*d-n*h*u-s*a*d+s*h*c+r*a*u-r*o*c}invert(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],u=t[7],d=t[8],p=d*o-h*u,f=h*c-d*a,g=u*a-o*c,x=n*p+s*f+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=p*b,t[1]=(r*u-d*s)*b,t[2]=(h*s-r*o)*b,t[3]=f*b,t[4]=(d*n-r*c)*b,t[5]=(r*a-h*n)*b,t[6]=g*b,t[7]=(s*c-u*n)*b,t[8]=(o*n-s*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,r,a,o,h){let c=Math.cos(a),u=Math.sin(a);return this.set(s*c,s*u,-s*(c*o+u*h)+o+t,-r*u,r*c,-r*(-u*o+c*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(qi.makeScale(t,n)),this}rotate(t){return this.premultiply(qi.makeRotation(-t)),this}translate(t,n){return this.premultiply(qi.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let r=0;r<9;r++)if(n[r]!==s[r])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var qi=new Ot;function Kr(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function Ni(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ba(){let t=Ni("canvas");return t.style.display="block",t}var js={};function ni(t){if(t in js)return;js[t]=!0,console.warn(t)}function za(t,n,s){return new Promise(function(r,a){function o(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(o,s);break;default:r()}}setTimeout(o,s)})}function ka(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function Ha(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var qt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=Ke(t.r),t.g=Ke(t.g),t.b=Ke(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=Hn(t.r),t.g=Hn(t.g),t.b=Hn(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ke(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Hn(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var tr=[0.64,0.33,0.3,0.6,0.15,0.06],er=[0.2126,0.7152,0.0722],nr=[0.3127,0.329],ir=new Ot().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),sr=new Ot().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);qt.define({["srgb-linear"]:{primaries:tr,whitePoint:nr,transfer:"linear",toXYZ:ir,fromXYZ:sr,luminanceCoefficients:er,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:tr,whitePoint:nr,transfer:"srgb",toXYZ:ir,fromXYZ:sr,luminanceCoefficients:er,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var wn;class Qr{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(wn===void 0)wn=Ni("canvas");wn.width=t.width,wn.height=t.height;let s=wn.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=wn}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ni("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let r=s.getImageData(0,0,t.width,t.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=Ke(a[o]/255)*255;return s.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(Ke(n[s]/255)*255);else n[s]=Ke(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Ga=0;class Es{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,h=r.length;o<h;o++)if(r[o].isDataTexture)a.push(Yi(r[o].image));else a.push(Yi(r[o]))}else a=Yi(r);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function Yi(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Qr.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Wa=0;class ve extends Mn{constructor(t=ve.DEFAULT_IMAGE,n=ve.DEFAULT_MAPPING,s=1001,r=1001,a=1006,o=1008,h=1023,c=1009,u=ve.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Wa++}),this.uuid=ri(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=h,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ve.DEFAULT_IMAGE=null;ve.DEFAULT_MAPPING=300;ve.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,n=0,s=0,r=1){oe.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,r){return this.x=t,this.y=n,this.z=s,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,r=this.z,a=this.w,o=t.elements;return this.x=o[0]*n+o[4]*s+o[8]*r+o[12]*a,this.y=o[1]*n+o[5]*s+o[9]*r+o[13]*a,this.z=o[2]*n+o[6]*s+o[10]*r+o[14]*a,this.w=o[3]*n+o[7]*s+o[11]*r+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,r,a,o=0.01,h=0.1,c=t.elements,u=c[0],d=c[4],p=c[8],f=c[1],g=c[5],x=c[9],b=c[2],M=c[6],m=c[10];if(Math.abs(d-f)<0.01&&Math.abs(p-b)<0.01&&Math.abs(x-M)<0.01){if(Math.abs(d+f)<0.1&&Math.abs(p+b)<0.1&&Math.abs(x+M)<0.1&&Math.abs(u+g+m-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(u+1)/2,E=(g+1)/2,C=(m+1)/2,H=(d+f)/4,R=(p+b)/4,I=(x+M)/4;if(A>E&&A>C)if(A<0.01)s=0,r=0.707106781,a=0.707106781;else s=Math.sqrt(A),r=H/s,a=R/s;else if(E>C)if(E<0.01)s=0.707106781,r=0,a=0.707106781;else r=Math.sqrt(E),s=H/r,a=I/r;else if(C<0.01)s=0.707106781,r=0.707106781,a=0;else a=Math.sqrt(C),s=R/a,r=I/a;return this.set(s,r,a,n),this}let _=Math.sqrt((M-x)*(M-x)+(p-b)*(p-b)+(f-d)*(f-d));if(Math.abs(_)<0.001)_=1;return this.x=(M-x)/_,this.y=(p-b)/_,this.z=(f-d)/_,this.w=Math.acos((u+g+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jr extends Mn{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new oe(0,0,t,n),this.scissorTest=!1,this.viewport=new oe(0,0,t,n);let r={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new ve(r,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let o=s.count;for(let h=0;h<o;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,r=t.textures.length;s<r;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new Es(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends jr{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class Ts extends ve{constructor(t=null,n=1,s=1,r=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ta extends ve{constructor(t=null,n=1,s=1,r=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=0,n=0,s=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=r}static slerpFlat(t,n,s,r,a,o,h){let c=s[r+0],u=s[r+1],d=s[r+2],p=s[r+3],f=a[o+0],g=a[o+1],x=a[o+2],b=a[o+3];if(h===0){t[n+0]=c,t[n+1]=u,t[n+2]=d,t[n+3]=p;return}if(h===1){t[n+0]=f,t[n+1]=g,t[n+2]=x,t[n+3]=b;return}if(p!==b||c!==f||u!==g||d!==x){let M=1-h,m=c*f+u*g+d*x+p*b,_=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let C=Math.sqrt(A),H=Math.atan2(C,m*_);M=Math.sin(M*H)/C,h=Math.sin(h*H)/C}let E=h*_;if(c=c*M+f*E,u=u*M+g*E,d=d*M+x*E,p=p*M+b*E,M===1-h){let C=1/Math.sqrt(c*c+u*u+d*d+p*p);c*=C,u*=C,d*=C,p*=C}}t[n]=c,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,r,a,o){let h=s[r],c=s[r+1],u=s[r+2],d=s[r+3],p=a[o],f=a[o+1],g=a[o+2],x=a[o+3];return t[n]=h*x+d*p+c*g-u*f,t[n+1]=c*x+d*f+u*p-h*g,t[n+2]=u*x+d*g+h*f-c*p,t[n+3]=d*x-h*p-c*f-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,r){return this._x=t,this._y=n,this._z=s,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:r,_z:a,_order:o}=t,{cos:h,sin:c}=Math,u=h(s/2),d=h(r/2),p=h(a/2),f=c(s/2),g=c(r/2),x=c(a/2);switch(o){case"XYZ":this._x=f*d*p+u*g*x,this._y=u*g*p-f*d*x,this._z=u*d*x+f*g*p,this._w=u*d*p-f*g*x;break;case"YXZ":this._x=f*d*p+u*g*x,this._y=u*g*p-f*d*x,this._z=u*d*x-f*g*p,this._w=u*d*p+f*g*x;break;case"ZXY":this._x=f*d*p-u*g*x,this._y=u*g*p+f*d*x,this._z=u*d*x+f*g*p,this._w=u*d*p-f*g*x;break;case"ZYX":this._x=f*d*p-u*g*x,this._y=u*g*p+f*d*x,this._z=u*d*x-f*g*p,this._w=u*d*p+f*g*x;break;case"YZX":this._x=f*d*p+u*g*x,this._y=u*g*p+f*d*x,this._z=u*d*x-f*g*p,this._w=u*d*p-f*g*x;break;case"XZY":this._x=f*d*p-u*g*x,this._y=u*g*p-f*d*x,this._z=u*d*x+f*g*p,this._w=u*d*p+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,r=Math.sin(s);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],r=n[4],a=n[8],o=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10],f=s+h+p;if(f>0){let g=0.5/Math.sqrt(f+1);this._w=0.25/g,this._x=(d-c)*g,this._y=(a-u)*g,this._z=(o-r)*g}else if(s>h&&s>p){let g=2*Math.sqrt(1+s-h-p);this._w=(d-c)/g,this._x=0.25*g,this._y=(r+o)/g,this._z=(a+u)/g}else if(h>p){let g=2*Math.sqrt(1+h-s-p);this._w=(a-u)/g,this._x=(r+o)/g,this._y=0.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+p-s-h);this._w=(o-r)/g,this._x=(a+u)/g,this._y=(c+d)/g,this._z=0.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let r=Math.min(1,n/s);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:r,_z:a,_w:o}=t,{_x:h,_y:c,_z:u,_w:d}=n;return this._x=s*d+o*h+r*u-a*c,this._y=r*d+o*c+a*h-s*u,this._z=a*d+o*u+s*c-r*h,this._w=o*d-s*h-r*c-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,r=this._y,a=this._z,o=this._w,h=o*t._w+s*t._x+r*t._y+a*t._z;if(h<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h;else this.copy(t);if(h>=1)return this._w=o,this._x=s,this._y=r,this._z=a,this;let c=1-h*h;if(c<=Number.EPSILON){let g=1-n;return this._w=g*o+n*this._w,this._x=g*s+n*this._x,this._y=g*r+n*this._y,this._z=g*a+n*this._z,this.normalize(),this}let u=Math.sqrt(c),d=Math.atan2(u,h),p=Math.sin((1-n)*d)/u,f=Math.sin(n*d)/u;return this._w=o*p+this._w*f,this._x=s*p+this._x*f,this._y=r*p+this._y*f,this._z=a*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),r=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,n=0,s=0){O.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(rr.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(rr.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,r=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*r,this.y=a[1]*n+a[4]*s+a[7]*r,this.z=a[2]*n+a[5]*s+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,r=this.z,a=t.elements,o=1/(a[3]*n+a[7]*s+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*r+a[12])*o,this.y=(a[1]*n+a[5]*s+a[9]*r+a[13])*o,this.z=(a[2]*n+a[6]*s+a[10]*r+a[14])*o,this}applyQuaternion(t){let n=this.x,s=this.y,r=this.z,{x:a,y:o,z:h,w:c}=t,u=2*(o*r-h*s),d=2*(h*n-a*r),p=2*(a*s-o*n);return this.x=n+c*u+o*p-h*d,this.y=s+c*d+h*u-a*p,this.z=r+c*p+a*d-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,r=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*r,this.y=a[1]*n+a[5]*s+a[9]*r,this.z=a[2]*n+a[6]*s+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:r,z:a}=t,{x:o,y:h,z:c}=n;return this.x=r*c-a*h,this.y=a*o-s*c,this.z=s*h-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Zi.copy(this).projectOnVector(t),this.sub(Zi)}reflect(t){return this.sub(Zi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,r=this.z-t.z;return n*n+s*s+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let r=Math.sin(n)*t;return this.x=r*Math.sin(s),this.y=Math.cos(n)*t,this.z=r*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Zi=new O,rr=new Sn;class un{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(De.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(De.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=De.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,h=a.count;o<h;o++){if(t.isMesh===!0)t.getVertexPosition(o,De);else De.fromBufferAttribute(a,o);De.applyMatrix4(t.matrixWorld),this.expandByPoint(De)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();hi.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();hi.copy(s.boundingBox)}hi.applyMatrix4(t.matrixWorld),this.union(hi)}}let r=t.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,De),De.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($n),ui.subVectors(this.max,$n),An.subVectors(t.a,$n),Rn.subVectors(t.b,$n),Cn.subVectors(t.c,$n),en.subVectors(Rn,An),nn.subVectors(Cn,Rn),fn.subVectors(An,Cn);let n=[0,-en.z,en.y,0,-nn.z,nn.y,0,-fn.z,fn.y,en.z,0,-en.x,nn.z,0,-nn.x,fn.z,0,-fn.x,-en.y,en.x,0,-nn.y,nn.x,0,-fn.y,fn.x,0];if(!Ji(n,An,Rn,Cn,ui))return!1;if(n=[1,0,0,0,1,0,0,0,1],!Ji(n,An,Rn,Cn,ui))return!1;return di.crossVectors(en,nn),n=[di.x,di.y,di.z],Ji(n,An,Rn,Cn,ui)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,De).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(De).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qe),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var qe=[new O,new O,new O,new O,new O,new O,new O,new O],De=new O,hi=new un,An=new O,Rn=new O,Cn=new O,en=new O,nn=new O,fn=new O,$n=new O,ui=new O,di=new O,pn=new O;function Ji(t,n,s,r,a){for(let o=0,h=t.length-3;o<=h;o+=3){pn.fromArray(t,o);let c=a.x*Math.abs(pn.x)+a.y*Math.abs(pn.y)+a.z*Math.abs(pn.z),u=n.dot(pn),d=s.dot(pn),p=r.dot(pn);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>c)return!1}return!0}var Va=new un,Kn=new O,$i=new O;class bn{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else Va.setFromPoints(t).getCenter(s);let r=0;for(let a=0,o=t.length;a<o;a++)r=Math.max(r,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kn.subVectors(t,this.center);let n=Kn.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),r=(s-this.radius)*0.5;this.center.addScaledVector(Kn,r/s),this.radius+=r}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else $i.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kn.copy(t.center).add($i)),this.expandByPoint(Kn.copy(t.center).sub($i));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Ye=new O,Ki=new O,fi=new O,sn=new O,Qi=new O,pi=new O,ji=new O;class ws{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ye)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ye.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return Ye.copy(this.origin).addScaledVector(this.direction,n),Ye.distanceToSquared(t)}distanceSqToSegment(t,n,s,r){Ki.copy(t).add(n).multiplyScalar(0.5),fi.copy(n).sub(t).normalize(),sn.copy(this.origin).sub(Ki);let a=t.distanceTo(n)*0.5,o=-this.direction.dot(fi),h=sn.dot(this.direction),c=-sn.dot(fi),u=sn.lengthSq(),d=Math.abs(1-o*o),p,f,g,x;if(d>0)if(p=o*c-h,f=o*h-c,x=a*d,p>=0)if(f>=-x)if(f<=x){let b=1/d;p*=b,f*=b,g=p*(p+o*f+2*h)+f*(o*p+f+2*c)+u}else f=a,p=Math.max(0,-(o*f+h)),g=-p*p+f*(f+2*c)+u;else f=-a,p=Math.max(0,-(o*f+h)),g=-p*p+f*(f+2*c)+u;else if(f<=-x)p=Math.max(0,-(-o*a+h)),f=p>0?-a:Math.min(Math.max(-a,-c),a),g=-p*p+f*(f+2*c)+u;else if(f<=x)p=0,f=Math.min(Math.max(-a,-c),a),g=f*(f+2*c)+u;else p=Math.max(0,-(o*a+h)),f=p>0?a:Math.min(Math.max(-a,-c),a),g=-p*p+f*(f+2*c)+u;else f=o>0?-a:a,p=Math.max(0,-(o*f+h)),g=-p*p+f*(f+2*c)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(r)r.copy(Ki).addScaledVector(fi,f);return g}intersectSphere(t,n){Ye.subVectors(t.center,this.origin);let s=Ye.dot(this.direction),r=Ye.dot(Ye)-s*s,a=t.radius*t.radius;if(r>a)return null;let o=Math.sqrt(a-r),h=s-o,c=s+o;if(c<0)return null;if(h<0)return this.at(c,n);return this.at(h,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,r,a,o,h,c,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;if(u>=0)s=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u;else s=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u;if(d>=0)a=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d;else a=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d;if(s>o||a>r)return null;if(a>s||isNaN(s))s=a;if(o<r||isNaN(r))r=o;if(p>=0)h=(t.min.z-f.z)*p,c=(t.max.z-f.z)*p;else h=(t.max.z-f.z)*p,c=(t.min.z-f.z)*p;if(s>c||h>r)return null;if(h>s||s!==s)s=h;if(c<r||r!==r)r=c;if(r<0)return null;return this.at(s>=0?s:r,n)}intersectsBox(t){return this.intersectBox(t,Ye)!==null}intersectTriangle(t,n,s,r,a){Qi.subVectors(n,t),pi.subVectors(s,t),ji.crossVectors(Qi,pi);let o=this.direction.dot(ji),h;if(o>0){if(r)return null;h=1}else if(o<0)h=-1,o=-o;else return null;sn.subVectors(this.origin,t);let c=h*this.direction.dot(pi.crossVectors(sn,pi));if(c<0)return null;let u=h*this.direction.dot(Qi.cross(sn));if(u<0)return null;if(c+u>o)return null;let d=-h*sn.dot(ji);if(d<0)return null;return this.at(d/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,n,s,r,a,o,h,c,u,d,p,f,g,x,b,M){if(ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,r,a,o,h,c,u,d,p,f,g,x,b,M)}set(t,n,s,r,a,o,h,c,u,d,p,f,g,x,b,M){let m=this.elements;return m[0]=t,m[4]=n,m[8]=s,m[12]=r,m[1]=a,m[5]=o,m[9]=h,m[13]=c,m[2]=u,m[6]=d,m[10]=p,m[14]=f,m[3]=g,m[7]=x,m[11]=b,m[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,r=1/In.setFromMatrixColumn(t,0).length(),a=1/In.setFromMatrixColumn(t,1).length(),o=1/In.setFromMatrixColumn(t,2).length();return n[0]=s[0]*r,n[1]=s[1]*r,n[2]=s[2]*r,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*o,n[9]=s[9]*o,n[10]=s[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:r,z:a}=t,o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=o*d,g=o*p,x=h*d,b=h*p;n[0]=c*d,n[4]=-c*p,n[8]=u,n[1]=g+x*u,n[5]=f-b*u,n[9]=-h*c,n[2]=b-f*u,n[6]=x+g*u,n[10]=o*c}else if(t.order==="YXZ"){let f=c*d,g=c*p,x=u*d,b=u*p;n[0]=f+b*h,n[4]=x*h-g,n[8]=o*u,n[1]=o*p,n[5]=o*d,n[9]=-h,n[2]=g*h-x,n[6]=b+f*h,n[10]=o*c}else if(t.order==="ZXY"){let f=c*d,g=c*p,x=u*d,b=u*p;n[0]=f-b*h,n[4]=-o*p,n[8]=x+g*h,n[1]=g+x*h,n[5]=o*d,n[9]=b-f*h,n[2]=-o*u,n[6]=h,n[10]=o*c}else if(t.order==="ZYX"){let f=o*d,g=o*p,x=h*d,b=h*p;n[0]=c*d,n[4]=x*u-g,n[8]=f*u+b,n[1]=c*p,n[5]=b*u+f,n[9]=g*u-x,n[2]=-u,n[6]=h*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*u,x=h*c,b=h*u;n[0]=c*d,n[4]=b-f*p,n[8]=x*p+g,n[1]=p,n[5]=o*d,n[9]=-h*d,n[2]=-u*d,n[6]=g*p+x,n[10]=f-b*p}else if(t.order==="XZY"){let f=o*c,g=o*u,x=h*c,b=h*u;n[0]=c*d,n[4]=-p,n[8]=u*d,n[1]=f*p+b,n[5]=o*d,n[9]=g*p-x,n[2]=x*p-g,n[6]=h*d,n[10]=b*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xa,t,qa)}lookAt(t,n,s){let r=this.elements;if(Ae.subVectors(t,n),Ae.lengthSq()===0)Ae.z=1;if(Ae.normalize(),rn.crossVectors(s,Ae),rn.lengthSq()===0){if(Math.abs(s.z)===1)Ae.x+=0.0001;else Ae.z+=0.0001;Ae.normalize(),rn.crossVectors(s,Ae)}return rn.normalize(),mi.crossVectors(Ae,rn),r[0]=rn.x,r[4]=mi.x,r[8]=Ae.x,r[1]=rn.y,r[5]=mi.y,r[9]=Ae.y,r[2]=rn.z,r[6]=mi.z,r[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,r=n.elements,a=this.elements,o=s[0],h=s[4],c=s[8],u=s[12],d=s[1],p=s[5],f=s[9],g=s[13],x=s[2],b=s[6],M=s[10],m=s[14],_=s[3],A=s[7],E=s[11],C=s[15],H=r[0],R=r[4],I=r[8],G=r[12],S=r[1],T=r[5],P=r[9],B=r[13],X=r[2],q=r[6],tt=r[10],Z=r[14],et=r[3],W=r[7],lt=r[11],dt=r[15];return a[0]=o*H+h*S+c*X+u*et,a[4]=o*R+h*T+c*q+u*W,a[8]=o*I+h*P+c*tt+u*lt,a[12]=o*G+h*B+c*Z+u*dt,a[1]=d*H+p*S+f*X+g*et,a[5]=d*R+p*T+f*q+g*W,a[9]=d*I+p*P+f*tt+g*lt,a[13]=d*G+p*B+f*Z+g*dt,a[2]=x*H+b*S+M*X+m*et,a[6]=x*R+b*T+M*q+m*W,a[10]=x*I+b*P+M*tt+m*lt,a[14]=x*G+b*B+M*Z+m*dt,a[3]=_*H+A*S+E*X+C*et,a[7]=_*R+A*T+E*q+C*W,a[11]=_*I+A*P+E*tt+C*lt,a[15]=_*G+A*B+E*Z+C*dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],r=t[8],a=t[12],o=t[1],h=t[5],c=t[9],u=t[13],d=t[2],p=t[6],f=t[10],g=t[14],x=t[3],b=t[7],M=t[11],m=t[15];return x*(+a*c*p-r*u*p-a*h*f+s*u*f+r*h*g-s*c*g)+b*(+n*c*g-n*u*f+a*o*f-r*o*g+r*u*d-a*c*d)+M*(+n*u*p-n*h*g-a*o*p+s*o*g+a*h*d-s*u*d)+m*(-r*h*d-n*c*p+n*h*f+r*o*p-s*o*f+s*c*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let r=this.elements;if(t.isVector3)r[12]=t.x,r[13]=t.y,r[14]=t.z;else r[12]=t,r[13]=n,r[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],u=t[7],d=t[8],p=t[9],f=t[10],g=t[11],x=t[12],b=t[13],M=t[14],m=t[15],_=p*M*u-b*f*u+b*c*g-h*M*g-p*c*m+h*f*m,A=x*f*u-d*M*u-x*c*g+o*M*g+d*c*m-o*f*m,E=d*b*u-x*p*u+x*h*g-o*b*g-d*h*m+o*p*m,C=x*p*c-d*b*c-x*h*f+o*b*f+d*h*M-o*p*M,H=n*_+s*A+r*E+a*C;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/H;return t[0]=_*R,t[1]=(b*f*a-p*M*a-b*r*g+s*M*g+p*r*m-s*f*m)*R,t[2]=(h*M*a-b*c*a+b*r*u-s*M*u-h*r*m+s*c*m)*R,t[3]=(p*c*a-h*f*a-p*r*u+s*f*u+h*r*g-s*c*g)*R,t[4]=A*R,t[5]=(d*M*a-x*f*a+x*r*g-n*M*g-d*r*m+n*f*m)*R,t[6]=(x*c*a-o*M*a-x*r*u+n*M*u+o*r*m-n*c*m)*R,t[7]=(o*f*a-d*c*a+d*r*u-n*f*u-o*r*g+n*c*g)*R,t[8]=E*R,t[9]=(x*p*a-d*b*a-x*s*g+n*b*g+d*s*m-n*p*m)*R,t[10]=(o*b*a-x*h*a+x*s*u-n*b*u-o*s*m+n*h*m)*R,t[11]=(d*h*a-o*p*a-d*s*u+n*p*u+o*s*g-n*h*g)*R,t[12]=C*R,t[13]=(d*b*r-x*p*r+x*s*f-n*b*f-d*s*M+n*p*M)*R,t[14]=(x*h*r-o*b*r-x*s*c+n*b*c+o*s*M-n*h*M)*R,t[15]=(o*p*r-d*h*r+d*s*c-n*p*c-o*s*f+n*h*f)*R,this}scale(t){let n=this.elements,{x:s,y:r,z:a}=t;return n[0]*=s,n[4]*=r,n[8]*=a,n[1]*=s,n[5]*=r,n[9]*=a,n[2]*=s,n[6]*=r,n[10]*=a,n[3]*=s,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,r))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),r=Math.sin(n),a=1-s,{x:o,y:h,z:c}=t,u=a*o,d=a*h;return this.set(u*o+s,u*h-r*c,u*c+r*h,0,u*h+r*c,d*h+s,d*c-r*o,0,u*c-r*h,d*c+r*o,a*c*c+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,r,a,o){return this.set(1,s,a,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,s){let r=this.elements,{_x:a,_y:o,_z:h,_w:c}=n,u=a+a,d=o+o,p=h+h,f=a*u,g=a*d,x=a*p,b=o*d,M=o*p,m=h*p,_=c*u,A=c*d,E=c*p,{x:C,y:H,z:R}=s;return r[0]=(1-(b+m))*C,r[1]=(g+E)*C,r[2]=(x-A)*C,r[3]=0,r[4]=(g-E)*H,r[5]=(1-(f+m))*H,r[6]=(M+_)*H,r[7]=0,r[8]=(x+A)*R,r[9]=(M-_)*R,r[10]=(1-(f+b))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,s){let r=this.elements,a=In.set(r[0],r[1],r[2]).length(),o=In.set(r[4],r[5],r[6]).length(),h=In.set(r[8],r[9],r[10]).length();if(this.determinant()<0)a=-a;t.x=r[12],t.y=r[13],t.z=r[14],Ue.copy(this);let u=1/a,d=1/o,p=1/h;return Ue.elements[0]*=u,Ue.elements[1]*=u,Ue.elements[2]*=u,Ue.elements[4]*=d,Ue.elements[5]*=d,Ue.elements[6]*=d,Ue.elements[8]*=p,Ue.elements[9]*=p,Ue.elements[10]*=p,n.setFromRotationMatrix(Ue),s.x=a,s.y=o,s.z=h,this}makePerspective(t,n,s,r,a,o,h=2000){let c=this.elements,u=2*a/(n-t),d=2*a/(s-r),p=(n+t)/(n-t),f=(s+r)/(s-r),g,x;if(h===2000)g=-(o+a)/(o-a),x=-2*o*a/(o-a);else if(h===2001)g=-o/(o-a),x=-o*a/(o-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,s,r,a,o,h=2000){let c=this.elements,u=1/(n-t),d=1/(s-r),p=1/(o-a),f=(n+t)*u,g=(s+r)*d,x,b;if(h===2000)x=(o+a)*p,b=-2*p;else if(h===2001)x=a*p,b=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=b,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let r=0;r<16;r++)if(n[r]!==s[r])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var In=new O,Ue=new ee,Xa=new O(0,0,0),qa=new O(1,1,1),rn=new O,mi=new O,Ae=new O,ar=new ee,or=new Sn;class ke{constructor(t=0,n=0,s=0,r=ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,r=this._order){return this._x=t,this._y=n,this._z=s,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let r=t.elements,a=r[0],o=r[4],h=r[8],c=r[1],u=r[5],d=r[9],p=r[2],f=r[6],g=r[10];switch(n){case"XYZ":if(this._y=Math.asin(be(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,a);else this._x=Math.atan2(f,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(h,g),this._z=Math.atan2(c,u);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(be(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,u);else this._y=0,this._z=Math.atan2(c,a);break;case"ZYX":if(this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(f,g),this._z=Math.atan2(c,a);else this._x=0,this._z=Math.atan2(-o,u);break;case"YZX":if(this._z=Math.asin(be(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(h,g);break;case"XZY":if(this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(f,u),this._y=Math.atan2(h,a);else this._x=Math.atan2(-d,g),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return ar.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ar,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return or.setFromEuler(this),this.setFromQuaternion(or,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ke.DEFAULT_ORDER="XYZ";class As{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Ya=0,lr=new O,Pn=new Sn,Ze=new ee,gi=new O,Qn=new O,Za=new O,Ja=new Sn,cr=new O(1,0,0),hr=new O(0,1,0),ur=new O(0,0,1),dr={type:"added"},$a={type:"removed"},Ln={type:"childadded",child:null},ts={type:"childremoved",child:null};class ue extends Mn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ya++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();let t=new O,n=new ke,s=new Sn,r=new O(1,1,1);function a(){s.setFromEuler(n,!1)}function o(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ot}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Pn.setFromAxisAngle(t,n),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(t,n){return Pn.setFromAxisAngle(t,n),this.quaternion.premultiply(Pn),this}rotateX(t){return this.rotateOnAxis(cr,t)}rotateY(t){return this.rotateOnAxis(hr,t)}rotateZ(t){return this.rotateOnAxis(ur,t)}translateOnAxis(t,n){return lr.copy(t).applyQuaternion(this.quaternion),this.position.add(lr.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(cr,t)}translateY(t){return this.translateOnAxis(hr,t)}translateZ(t){return this.translateOnAxis(ur,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ze.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)gi.copy(t);else gi.set(t,n,s);let r=this.parent;if(this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ze.lookAt(Qn,gi,this.up);else Ze.lookAt(gi,Qn,this.up);if(this.quaternion.setFromRotationMatrix(Ze),r)Ze.extractRotation(r.matrixWorld),Pn.setFromRotationMatrix(Ze),this.quaternion.premultiply(Pn.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dr),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent($a),ts.child=t,this.dispatchEvent(ts),ts.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ze.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ze.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ze),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dr),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,r=this.children.length;s<r;s++){let o=this.children[s].getObjectByProperty(t,n);if(o!==void 0)return o}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,t,Za),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,Ja,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let r={};if(r.uuid=this.uuid,r.type=this.type,this.name!=="")r.name=this.name;if(this.castShadow===!0)r.castShadow=!0;if(this.receiveShadow===!0)r.receiveShadow=!0;if(this.visible===!1)r.visible=!1;if(this.frustumCulled===!1)r.frustumCulled=!1;if(this.renderOrder!==0)r.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)r.userData=this.userData;if(r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1)r.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)r.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((h)=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)r.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius};if(this.boundingBox!==null)r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}}function a(h,c){if(h[c.uuid]===void 0)h[c.uuid]=c.toJSON(t);return c.uuid}if(this.isScene){if(this.background){if(this.background.isColor)r.background=this.background.toJSON();else if(this.background.isTexture)r.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)r.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let c=h.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let p=c[u];a(t.shapes,p)}else a(t.shapes,c)}}if(this.isSkinnedMesh){if(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let c=0,u=this.material.length;c<u;c++)h.push(a(t.materials,this.material[c]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let c=this.animations[h];r.animations.push(a(t.animations,c))}}if(n){let h=o(t.geometries),c=o(t.materials),u=o(t.textures),d=o(t.images),p=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);if(h.length>0)s.geometries=h;if(c.length>0)s.materials=c;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(p.length>0)s.shapes=p;if(f.length>0)s.skeletons=f;if(g.length>0)s.animations=g;if(x.length>0)s.nodes=x}return s.object=r,s;function o(h){let c=[];for(let u in h){let d=h[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let r=t.children[s];this.add(r.clone())}return this}}ue.DEFAULT_UP=new O(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=new O,Je=new O,es=new O,$e=new O,Dn=new O,Un=new O,fr=new O,ns=new O,is=new O,ss=new O,rs=new oe,as=new oe,os=new oe;class Fe{constructor(t=new O,n=new O,s=new O){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,r){r.subVectors(s,n),Ne.subVectors(t,n),r.cross(Ne);let a=r.lengthSq();if(a>0)return r.multiplyScalar(1/Math.sqrt(a));return r.set(0,0,0)}static getBarycoord(t,n,s,r,a){Ne.subVectors(r,n),Je.subVectors(s,n),es.subVectors(t,n);let o=Ne.dot(Ne),h=Ne.dot(Je),c=Ne.dot(es),u=Je.dot(Je),d=Je.dot(es),p=o*u-h*h;if(p===0)return a.set(0,0,0),null;let f=1/p,g=(u*c-h*d)*f,x=(o*d-h*c)*f;return a.set(1-g-x,x,g)}static containsPoint(t,n,s,r){if(this.getBarycoord(t,n,s,r,$e)===null)return!1;return $e.x>=0&&$e.y>=0&&$e.x+$e.y<=1}static getInterpolation(t,n,s,r,a,o,h,c){if(this.getBarycoord(t,n,s,r,$e)===null){if(c.x=0,c.y=0,"z"in c)c.z=0;if("w"in c)c.w=0;return null}return c.setScalar(0),c.addScaledVector(a,$e.x),c.addScaledVector(o,$e.y),c.addScaledVector(h,$e.z),c}static getInterpolatedAttribute(t,n,s,r,a,o){return rs.setScalar(0),as.setScalar(0),os.setScalar(0),rs.fromBufferAttribute(t,n),as.fromBufferAttribute(t,s),os.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(rs,a.x),o.addScaledVector(as,a.y),o.addScaledVector(os,a.z),o}static isFrontFacing(t,n,s,r){return Ne.subVectors(s,n),Je.subVectors(t,n),Ne.cross(Je).dot(r)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,r){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,s,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ne.subVectors(this.c,this.b),Je.subVectors(this.a,this.b),Ne.cross(Je).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Fe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Fe.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,r,a){return Fe.getInterpolation(t,this.a,this.b,this.c,n,s,r,a)}containsPoint(t){return Fe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,r=this.b,a=this.c,o,h;Dn.subVectors(r,s),Un.subVectors(a,s),ns.subVectors(t,s);let c=Dn.dot(ns),u=Un.dot(ns);if(c<=0&&u<=0)return n.copy(s);is.subVectors(t,r);let d=Dn.dot(is),p=Un.dot(is);if(d>=0&&p<=d)return n.copy(r);let f=c*p-d*u;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),n.copy(s).addScaledVector(Dn,o);ss.subVectors(t,a);let g=Dn.dot(ss),x=Un.dot(ss);if(x>=0&&g<=x)return n.copy(a);let b=g*u-c*x;if(b<=0&&u>=0&&x<=0)return h=u/(u-x),n.copy(s).addScaledVector(Un,h);let M=d*x-g*p;if(M<=0&&p-d>=0&&g-x>=0)return fr.subVectors(a,r),h=(p-d)/(p-d+(g-x)),n.copy(r).addScaledVector(fr,h);let m=1/(M+b+f);return o=b*m,h=f*m,n.copy(s).addScaledVector(Dn,o).addScaledVector(Un,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var ea={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},_i={h:0,s:0,l:0};function ls(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class Vt{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let r=t;if(r&&r.isColor)this.copy(r);else if(typeof r==="number")this.setHex(r);else if(typeof r==="string")this.setStyle(r)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,n),this}setRGB(t,n,s,r=qt.workingColorSpace){return this.r=t,this.g=n,this.b=s,qt.toWorkingColorSpace(this,r),this}setHSL(t,n,s,r=qt.workingColorSpace){if(t=Oa(t,1),n=be(n,0,1),s=be(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,o=2*s-a;this.r=ls(o,a,t+0.3333333333333333),this.g=ls(o,a,t),this.b=ls(o,a,t-0.3333333333333333)}return qt.toWorkingColorSpace(this,r),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=r[1],h=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(o===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=ea[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ke(t.r),this.g=Ke(t.g),this.b=Ke(t.b),this}copyLinearToSRGB(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return qt.fromWorkingColorSpace(_e.copy(this),t),Math.round(be(_e.r*255,0,255))*65536+Math.round(be(_e.g*255,0,255))*256+Math.round(be(_e.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=qt.workingColorSpace){qt.fromWorkingColorSpace(_e.copy(this),n);let{r:s,g:r,b:a}=_e,o=Math.max(s,r,a),h=Math.min(s,r,a),c,u,d=(h+o)/2;if(h===o)c=0,u=0;else{let p=o-h;switch(u=d<=0.5?p/(o+h):p/(2-o-h),o){case s:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-s)/p+2;break;case a:c=(s-r)/p+4;break}c/=6}return t.h=c,t.s=u,t.l=d,t}getRGB(t,n=qt.workingColorSpace){return qt.fromWorkingColorSpace(_e.copy(this),n),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t="srgb"){qt.fromWorkingColorSpace(_e.copy(this),t);let{r:n,g:s,b:r}=_e;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${r.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(r*255)})`}offsetHSL(t,n,s){return this.getHSL(an),this.setHSL(an.h+t,an.s+n,an.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(an),t.getHSL(_i);let s=Xi(an.h,_i.h,n),r=Xi(an.s,_i.s,n),a=Xi(an.l,_i.l,n);return this.setHSL(s,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,r=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*r,this.g=a[1]*n+a[4]*s+a[7]*r,this.b=a[2]*n+a[5]*s+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _e=new Vt;Vt.NAMES=ea;var Ka=0;class En extends Mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ka++}),this.uuid=ri(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(r&&r.isColor)r.set(s);else if(r&&r.isVector3&&(s&&s.isVector3))r.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function r(a){let o=[];for(let h in a){let c=a[h];delete c.metadata,o.push(c)}return o}if(n){let a=r(t.textures),o=r(t.images);if(a.length>0)s.textures=a;if(o.length>0)s.images=o}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let r=n.length;s=Array(r);for(let a=0;a!==r;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rs extends En{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var he=new O,xi=new Jt;class ye{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=n.array[s+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)xi.fromBufferAttribute(this,n),xi.applyMatrix3(t),this.setXY(n,xi.x,xi.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)he.fromBufferAttribute(this,n),he.applyMatrix3(t),this.setXYZ(n,he.x,he.y,he.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)he.fromBufferAttribute(this,n),he.applyMatrix4(t),this.setXYZ(n,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)he.fromBufferAttribute(this,n),he.applyNormalMatrix(t),this.setXYZ(n,he.x,he.y,he.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)he.fromBufferAttribute(this,n),he.transformDirection(t),this.setXYZ(n,he.x,he.y,he.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=Jn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=Se(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Jn(n,this.array);return n}setX(t,n){if(this.normalized)n=Se(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Jn(n,this.array);return n}setY(t,n){if(this.normalized)n=Se(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Jn(n,this.array);return n}setZ(t,n){if(this.normalized)n=Se(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Jn(n,this.array);return n}setW(t,n){if(this.normalized)n=Se(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=Se(n,this.array),s=Se(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,r){if(t*=this.itemSize,this.normalized)n=Se(n,this.array),s=Se(s,this.array),r=Se(r,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=r,this}setXYZW(t,n,s,r,a){if(t*=this.itemSize,this.normalized)n=Se(n,this.array),s=Se(s,this.array),r=Se(r,this.array),a=Se(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Cs extends ye{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class Is extends ye{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class Te extends ye{constructor(t,n,s){super(new Float32Array(t),n,s)}}var Qa=0,Pe=new ee,cs=new ue,Nn=new O,Re=new un,jn=new un,pe=new O;class Ce extends Mn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qa++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Kr(t))?Is:Cs)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new Ot().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let r=this.attributes.tangent;if(r!==void 0)r.transformDirection(t),r.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,n,s){return Pe.makeTranslation(t,n,s),this.applyMatrix4(Pe),this}scale(t,n,s){return Pe.makeScale(t,n,s),this.applyMatrix4(Pe),this}lookAt(t){return cs.lookAt(t),cs.updateMatrix(),this.applyMatrix4(cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(s,3))}else{for(let s=0,r=n.count;s<r;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new un;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){let a=n[s];if(Re.setFromBufferAttribute(a),this.morphTargetsRelative)pe.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(pe);else this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new bn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let s=this.boundingSphere.center;if(Re.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){let h=n[a];if(jn.setFromBufferAttribute(h),this.morphTargetsRelative)pe.addVectors(Re.min,jn.min),Re.expandByPoint(pe),pe.addVectors(Re.max,jn.max),Re.expandByPoint(pe);else Re.expandByPoint(jn.min),Re.expandByPoint(jn.max)}Re.getCenter(s);let r=0;for(let a=0,o=t.count;a<o;a++)pe.fromBufferAttribute(t,a),r=Math.max(r,s.distanceToSquared(pe));if(n)for(let a=0,o=n.length;a<o;a++){let h=n[a],c=this.morphTargetsRelative;for(let u=0,d=h.count;u<d;u++){if(pe.fromBufferAttribute(h,u),c)Nn.fromBufferAttribute(t,u),pe.add(Nn);r=Math.max(r,s.distanceToSquared(pe))}}if(this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:r,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new ye(new Float32Array(4*s.count),4));let o=this.getAttribute("tangent"),h=[],c=[];for(let I=0;I<s.count;I++)h[I]=new O,c[I]=new O;let u=new O,d=new O,p=new O,f=new Jt,g=new Jt,x=new Jt,b=new O,M=new O;function m(I,G,S){u.fromBufferAttribute(s,I),d.fromBufferAttribute(s,G),p.fromBufferAttribute(s,S),f.fromBufferAttribute(a,I),g.fromBufferAttribute(a,G),x.fromBufferAttribute(a,S),d.sub(u),p.sub(u),g.sub(f),x.sub(f);let T=1/(g.x*x.y-x.x*g.y);if(!isFinite(T))return;b.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(T),M.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(T),h[I].add(b),h[G].add(b),h[S].add(b),c[I].add(M),c[G].add(M),c[S].add(M)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let I=0,G=_.length;I<G;++I){let S=_[I],{start:T,count:P}=S;for(let B=T,X=T+P;B<X;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new O,E=new O,C=new O,H=new O;function R(I){C.fromBufferAttribute(r,I),H.copy(C);let G=h[I];A.copy(G),A.sub(C.multiplyScalar(C.dot(G))).normalize(),E.crossVectors(H,G);let T=E.dot(c[I])<0?-1:1;o.setXYZW(I,A.x,A.y,A.z,T)}for(let I=0,G=_.length;I<G;++I){let S=_[I],{start:T,count:P}=S;for(let B=T,X=T+P;B<X;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ye(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let f=0,g=s.count;f<g;f++)s.setXYZ(f,0,0,0);let r=new O,a=new O,o=new O,h=new O,c=new O,u=new O,d=new O,p=new O;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),b=t.getX(f+1),M=t.getX(f+2);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,b),o.fromBufferAttribute(n,M),d.subVectors(o,a),p.subVectors(r,a),d.cross(p),h.fromBufferAttribute(s,x),c.fromBufferAttribute(s,b),u.fromBufferAttribute(s,M),h.add(d),c.add(d),u.add(d),s.setXYZ(x,h.x,h.y,h.z),s.setXYZ(b,c.x,c.y,c.z),s.setXYZ(M,u.x,u.y,u.z)}else for(let f=0,g=n.count;f<g;f+=3)r.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),d.subVectors(o,a),p.subVectors(r,a),d.cross(p),s.setXYZ(f+0,d.x,d.y,d.z),s.setXYZ(f+1,d.x,d.y,d.z),s.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)pe.fromBufferAttribute(t,n),pe.normalize(),t.setXYZ(n,pe.x,pe.y,pe.z)}toNonIndexed(){function t(h,c){let{array:u,itemSize:d,normalized:p}=h,f=new u.constructor(c.length*d),g=0,x=0;for(let b=0,M=c.length;b<M;b++){if(h.isInterleavedBufferAttribute)g=c[b]*h.data.stride+h.offset;else g=c[b]*d;for(let m=0;m<d;m++)f[x++]=u[g++]}return new ye(f,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Ce,s=this.index.array,r=this.attributes;for(let h in r){let c=r[h],u=t(c,s);n.setAttribute(h,u)}let a=this.morphAttributes;for(let h in a){let c=[],u=a[h];for(let d=0,p=u.length;d<p;d++){let f=u[d],g=t(f,s);c.push(g)}n.morphAttributes[h]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let c=this.parameters;for(let u in c)if(c[u]!==void 0)t[u]=c[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let c in s){let u=s[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},a=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],d=[];for(let p=0,f=u.length;p<f;p++){let g=u[p];d.push(g.toJSON(t.data))}if(d.length>0)r[c]=d,a=!0}if(a)t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;if(o.length>0)t.data.groups=JSON.parse(JSON.stringify(o));let h=this.boundingSphere;if(h!==null)t.data.boundingSphere={center:h.center.toArray(),radius:h.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let r=t.attributes;for(let u in r){let d=r[u];this.setAttribute(u,d.clone(n))}let a=t.morphAttributes;for(let u in a){let d=[],p=a[u];for(let f=0,g=p.length;f<g;f++)d.push(p[f].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,d=o.length;u<d;u++){let p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}let h=t.boundingBox;if(h!==null)this.boundingBox=h.clone();let c=t.boundingSphere;if(c!==null)this.boundingSphere=c.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var pr=new ee,mn=new ws,vi=new bn,mr=new O,yi=new O,Mi=new O,Si=new O,hs=new O,bi=new O,gr=new O,Ei=new O;class re extends ue{constructor(t=new Ce,n=new Rs){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,n){let s=this.geometry,r=s.attributes.position,a=s.morphAttributes.position,o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(a&&h){bi.set(0,0,0);for(let c=0,u=a.length;c<u;c++){let d=h[c],p=a[c];if(d===0)continue;if(hs.fromBufferAttribute(p,t),o)bi.addScaledVector(hs,d);else bi.addScaledVector(hs.sub(n),d)}n.add(bi)}return n}raycast(t,n){let s=this.geometry,r=this.material,a=this.matrixWorld;if(r===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(vi.copy(s.boundingSphere),vi.applyMatrix4(a),mn.copy(t.ray).recast(t.near),vi.containsPoint(mn.origin)===!1){if(mn.intersectSphere(vi,mr)===null)return;if(mn.origin.distanceToSquared(mr)>(t.far-t.near)**2)return}if(pr.copy(a).invert(),mn.copy(t.ray).applyMatrix4(pr),s.boundingBox!==null){if(mn.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,mn)}_computeIntersections(t,n,s){let r,a=this.geometry,o=this.material,h=a.index,c=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,{groups:f,drawRange:g}=a;if(h!==null)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){let M=f[x],m=o[M.materialIndex],_=Math.max(M.start,g.start),A=Math.min(h.count,Math.min(M.start+M.count,g.start+g.count));for(let E=_,C=A;E<C;E+=3){let H=h.getX(E),R=h.getX(E+1),I=h.getX(E+2);if(r=Ti(this,m,t,s,u,d,p,H,R,I),r)r.faceIndex=Math.floor(E/3),r.face.materialIndex=M.materialIndex,n.push(r)}}else{let x=Math.max(0,g.start),b=Math.min(h.count,g.start+g.count);for(let M=x,m=b;M<m;M+=3){let _=h.getX(M),A=h.getX(M+1),E=h.getX(M+2);if(r=Ti(this,o,t,s,u,d,p,_,A,E),r)r.faceIndex=Math.floor(M/3),n.push(r)}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){let M=f[x],m=o[M.materialIndex],_=Math.max(M.start,g.start),A=Math.min(c.count,Math.min(M.start+M.count,g.start+g.count));for(let E=_,C=A;E<C;E+=3){let H=E,R=E+1,I=E+2;if(r=Ti(this,m,t,s,u,d,p,H,R,I),r)r.faceIndex=Math.floor(E/3),r.face.materialIndex=M.materialIndex,n.push(r)}}else{let x=Math.max(0,g.start),b=Math.min(c.count,g.start+g.count);for(let M=x,m=b;M<m;M+=3){let _=M,A=M+1,E=M+2;if(r=Ti(this,o,t,s,u,d,p,_,A,E),r)r.faceIndex=Math.floor(M/3),n.push(r)}}}}function ja(t,n,s,r,a,o,h,c){let u;if(n.side===1)u=r.intersectTriangle(h,o,a,!0,c);else u=r.intersectTriangle(a,o,h,n.side===0,c);if(u===null)return null;Ei.copy(c),Ei.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(Ei);if(d<s.near||d>s.far)return null;return{distance:d,point:Ei.clone(),object:t}}function Ti(t,n,s,r,a,o,h,c,u,d){t.getVertexPosition(c,yi),t.getVertexPosition(u,Mi),t.getVertexPosition(d,Si);let p=ja(t,n,s,r,yi,Mi,Si,gr);if(p){let f=new O;if(Fe.getBarycoord(gr,yi,Mi,Si,f),a)p.uv=Fe.getInterpolatedAttribute(a,c,u,d,f,new Jt);if(o)p.uv1=Fe.getInterpolatedAttribute(o,c,u,d,f,new Jt);if(h){if(p.normal=Fe.getInterpolatedAttribute(h,c,u,d,f,new O),p.normal.dot(r.direction)>0)p.normal.multiplyScalar(-1)}let g={a:c,b:u,c:d,normal:new O,materialIndex:0};Fe.getNormal(yi,Mi,Si,g.normal),p.face=g,p.barycoord=f}return p}class He extends Ce{constructor(t=1,n=1,s=1,r=1,a=1,o=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:r,heightSegments:a,depthSegments:o};let h=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let c=[],u=[],d=[],p=[],f=0,g=0;x("z","y","x",-1,-1,s,n,t,o,a,0),x("z","y","x",1,-1,s,n,-t,o,a,1),x("x","z","y",1,1,t,s,n,r,o,2),x("x","z","y",1,-1,t,s,-n,r,o,3),x("x","y","z",1,-1,t,n,s,r,a,4),x("x","y","z",-1,-1,t,n,-s,r,a,5),this.setIndex(c),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2));function x(b,M,m,_,A,E,C,H,R,I,G){let S=E/R,T=C/I,P=E/2,B=C/2,X=H/2,q=R+1,tt=I+1,Z=0,et=0,W=new O;for(let lt=0;lt<tt;lt++){let dt=lt*T-B;for(let At=0;At<q;At++){let Bt=At*S-P;W[b]=Bt*_,W[M]=dt*A,W[m]=X,u.push(W.x,W.y,W.z),W[b]=0,W[M]=0,W[m]=H>0?1:-1,d.push(W.x,W.y,W.z),p.push(At/R),p.push(1-lt/I),Z+=1}}for(let lt=0;lt<I;lt++)for(let dt=0;dt<R;dt++){let At=f+dt+q*lt,Bt=f+dt+q*(lt+1),J=f+(dt+1)+q*(lt+1),nt=f+(dt+1)+q*lt;c.push(At,Bt,nt),c.push(Bt,J,nt),et+=6}h.addGroup(g,et,G),g+=et,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gn(t){let n={};for(let s in t){n[s]={};for(let r in t[s]){let a=t[s][r];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][r]=null;else n[s][r]=a.clone();else if(Array.isArray(a))n[s][r]=a.slice();else n[s][r]=a}}return n}function xe(t){let n={};for(let s=0;s<t.length;s++){let r=Gn(t[s]);for(let a in r)n[a]=r[a]}return n}function to(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function na(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return qt.workingColorSpace}var eo={clone:Gn,merge:xe},no=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends En{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=no,this.fragmentShader=io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gn(t.uniforms),this.uniformsGroups=to(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;if(o&&o.isTexture)n.uniforms[r]={type:"t",value:o.toJSON(t).uuid};else if(o&&o.isColor)n.uniforms[r]={type:"c",value:o.getHex()};else if(o&&o.isVector2)n.uniforms[r]={type:"v2",value:o.toArray()};else if(o&&o.isVector3)n.uniforms[r]={type:"v3",value:o.toArray()};else if(o&&o.isVector4)n.uniforms[r]={type:"v4",value:o.toArray()};else if(o&&o.isMatrix3)n.uniforms[r]={type:"m3",value:o.toArray()};else if(o&&o.isMatrix4)n.uniforms[r]={type:"m4",value:o.toArray()};else n.uniforms[r]={value:o}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let r in this.extensions)if(this.extensions[r]===!0)s[r]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class Ps extends ue{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var on=new O,_r=new Jt,xr=new Jt;class Ee extends Ps{constructor(t=50,n=1,s=0.1,r=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vi*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Vi*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){on.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(on.x,on.y).multiplyScalar(-t/on.z),on.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(on.x,on.y).multiplyScalar(-t/on.z)}getViewSize(t,n){return this.getViewBounds(t,_r,xr),n.subVectors(xr,_r)}setViewOffset(t,n,s,r,a,o){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Vi*0.5*this.fov)/this.zoom,s=2*n,r=this.aspect*s,a=-0.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:c,fullHeight:u}=o;a+=o.offsetX*r/c,n-=o.offsetY*s/u,r*=o.width/c,s*=o.height/u}let h=this.filmOffset;if(h!==0)a+=t*h/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+r,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var Fn=-90,On=1;class ia extends ue{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ee(Fn,On,t,n);r.layers=this.layers,this.add(r);let a=new Ee(Fn,On,t,n);a.layers=this.layers,this.add(a);let o=new Ee(Fn,On,t,n);o.layers=this.layers,this.add(o);let h=new Ee(Fn,On,t,n);h.layers=this.layers,this.add(h);let c=new Ee(Fn,On,t,n);c.layers=this.layers,this.add(c);let u=new Ee(Fn,On,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,r,a,o,h,c]=n;for(let u of n)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:r}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,o,h,c,u,d]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,r),t.render(n,a),t.setRenderTarget(s,1,r),t.render(n,o),t.setRenderTarget(s,2,r),t.render(n,h),t.setRenderTarget(s,3,r),t.render(n,c),t.setRenderTarget(s,4,r),t.render(n,u),s.texture.generateMipmaps=b,t.setRenderTarget(s,5,r),t.render(n,d),t.setRenderTarget(p,f,g),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class Ls extends ve{constructor(t,n,s,r,a,o,h,c,u,d){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,r,a,o,h,c,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sa extends hn{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},r=[s,s,s,s,s,s];this.texture=new Ls(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new He(5,5,5),a=new Qe({name:"CubemapFromEquirect",uniforms:Gn(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new re(r,a),h=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new ia(1,10,this).update(t,o),n.minFilter=h,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,s,r){let a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,s,r);t.setRenderTarget(a)}}var us=new O,so=new O,ro=new Ot;class ln{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,r){return this.normal.set(t,n,s),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let r=us.subVectors(s,n).cross(so.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta(us),r=this.normal.dot(s);if(r===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/r;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||ro.getNormalMatrix(t),r=this.coplanarPoint(us).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var gn=new bn,wi=new O;class Fi{constructor(t=new ln,n=new ln,s=new ln,r=new ln,a=new ln,o=new ln){this.planes=[t,n,s,r,a,o]}set(t,n,s,r,a,o){let h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(s),h[3].copy(r),h[4].copy(a),h[5].copy(o),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],c=r[3],u=r[4],d=r[5],p=r[6],f=r[7],g=r[8],x=r[9],b=r[10],M=r[11],m=r[12],_=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,M-g,E-m).normalize(),s[1].setComponents(c+a,f+u,M+g,E+m).normalize(),s[2].setComponents(c+o,f+d,M+x,E+_).normalize(),s[3].setComponents(c-o,f-d,M-x,E-_).normalize(),s[4].setComponents(c-h,f-p,M-b,E-A).normalize(),n===2000)s[5].setComponents(c+h,f+p,M+b,E+A).normalize();else if(n===2001)s[5].setComponents(h,p,b,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();gn.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gn)}intersectsSprite(t){return gn.center.set(0,0,0),gn.radius=0.7071067811865476,gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(gn)}intersectsSphere(t){let n=this.planes,s=t.center,r=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let r=n[s];if(wi.x=r.normal.x>0?t.max.x:t.min.x,wi.y=r.normal.y>0?t.max.y:t.min.y,wi.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(wi)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ra(){let t=null,n=!1,s=null,r=null;function a(o,h){s(o,h),r=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;r=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(o){s=o},setContext:function(o){t=o}}}function ao(t){let n=new WeakMap;function s(c,u){let{array:d,usage:p}=c,f=d.byteLength,g=t.createBuffer();t.bindBuffer(u,g),t.bufferData(u,d,p),c.onUploadCallback();let x;if(d instanceof Float32Array)x=t.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=t.SHORT;else if(d instanceof Uint32Array)x=t.UNSIGNED_INT;else if(d instanceof Int32Array)x=t.INT;else if(d instanceof Int8Array)x=t.BYTE;else if(d instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,d){let{array:p,updateRanges:f}=u;if(t.bindBuffer(d,c),f.length===0)t.bufferSubData(d,0,p);else{f.sort((x,b)=>x.start-b.start);let g=0;for(let x=1;x<f.length;x++){let b=f[g],M=f[x];if(M.start<=b.start+b.count+1)b.count=Math.max(b.count,M.start+M.count-b.start);else++g,f[g]=M}f.length=g+1;for(let x=0,b=f.length;x<b;x++){let M=f[x];t.bufferSubData(d,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(c){if(c.isInterleavedBufferAttribute)c=c.data;return n.get(c)}function o(c){if(c.isInterleavedBufferAttribute)c=c.data;let u=n.get(c);if(u)t.deleteBuffer(u.buffer),n.delete(c)}function h(c,u){if(c.isInterleavedBufferAttribute)c=c.data;if(c.isGLBufferAttribute){let p=n.get(c);if(!p||p.version<c.version)n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=n.get(c);if(d===void 0)n.set(c,s(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:h}}class Wn extends Ce{constructor(t=1,n=1,s=1,r=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:r};let a=t/2,o=n/2,h=Math.floor(s),c=Math.floor(r),u=h+1,d=c+1,p=t/h,f=n/c,g=[],x=[],b=[],M=[];for(let m=0;m<d;m++){let _=m*f-o;for(let A=0;A<u;A++){let E=A*p-a;x.push(E,-_,0),b.push(0,0,1),M.push(A/h),M.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<h;_++){let A=_+u*m,E=_+u*(m+1),C=_+1+u*(m+1),H=_+1+u*m;g.push(A,E,H),g.push(E,C,H)}this.setIndex(g),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}var oo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lo=`#ifdef USE_ALPHAHASH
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
#endif`,co=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ho=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,po=`#ifdef USE_AOMAP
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
#endif`,mo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,go=`#ifdef USE_BATCHING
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
#endif`,_o=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mo=`#ifdef USE_IRIDESCENCE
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
#endif`,So=`#ifdef USE_BUMPMAP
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
#endif`,bo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,To=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ro=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Co=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Io=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Po=`#define PI 3.141592653589793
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
} // validated`,Lo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Do=`vec3 transformedNormal = objectNormal;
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
#endif`,Uo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,No=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bo="gl_FragColor = linearToOutputTexel( gl_FragColor );",zo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ko=`#ifdef USE_ENVMAP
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
#endif`,Ho=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Go=`#ifdef USE_ENVMAP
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
#endif`,Wo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vo=`#ifdef USE_ENVMAP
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
#endif`,Xo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jo=`#ifdef USE_GRADIENTMAP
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
}`,$o=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ko=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jo=`uniform bool receiveShadow;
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
#endif`,tl=`#ifdef USE_ENVMAP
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
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,il=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rl=`PhysicalMaterial material;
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
#endif`,al=`struct PhysicalMaterial {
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
}`,ol=`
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
#endif`;var ll=`#if defined( RE_IndirectDiffuse )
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
#endif`,cl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ul=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ml=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_l=`#if defined( USE_POINTS_UV )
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
#endif`,xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ml=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bl=`#ifdef USE_MORPHTARGETS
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
#endif`,El=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Il=`#ifdef USE_NORMALMAP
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
#endif`,Pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ll=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ul=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ol=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ql=`float getShadowMask() {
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
}`,Yl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zl=`#ifdef USE_SKINNING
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
#endif`,Jl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$l=`#ifdef USE_SKINNING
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
#endif`,Kl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ql=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ec=`#ifdef USE_TRANSMISSION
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
#endif`,nc=`#ifdef USE_TRANSMISSION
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
#endif`,ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ac=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lc=`uniform sampler2D t2D;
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
}`,cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fc=`#include <common>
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
}`,pc=`#if DEPTH_PACKING == 3200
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
}`,mc=`#define DISTANCE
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
}`,gc=`#define DISTANCE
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
}`,_c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vc=`uniform float scale;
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
}`,yc=`uniform vec3 diffuse;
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
}`,Mc=`#include <common>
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
}`,Sc=`uniform vec3 diffuse;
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
}`,bc=`#define LAMBERT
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
}`,Ec=`#define LAMBERT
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
}`,Tc=`#define MATCAP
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
}`,wc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Rc=`#define NORMAL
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
}`,Cc=`#define PHONG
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
}`,Ic=`#define PHONG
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
}`,Pc=`#define STANDARD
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
}`,Lc=`#define STANDARD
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
}`,Dc=`#define TOON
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
}`,Uc=`#define TOON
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
}`,Nc=`uniform float size;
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
}`,Fc=`uniform vec3 diffuse;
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
}`,Oc=`#include <common>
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
}`,Bc=`uniform vec3 color;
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
}`,zc=`uniform float rotation;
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
}`,kc=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:oo,alphahash_pars_fragment:lo,alphamap_fragment:co,alphamap_pars_fragment:ho,alphatest_fragment:uo,alphatest_pars_fragment:fo,aomap_fragment:po,aomap_pars_fragment:mo,batching_pars_vertex:go,batching_vertex:_o,begin_vertex:xo,beginnormal_vertex:vo,bsdfs:yo,iridescence_fragment:Mo,bumpmap_pars_fragment:So,clipping_planes_fragment:bo,clipping_planes_pars_fragment:Eo,clipping_planes_pars_vertex:To,clipping_planes_vertex:wo,color_fragment:Ao,color_pars_fragment:Ro,color_pars_vertex:Co,color_vertex:Io,common:Po,cube_uv_reflection_fragment:Lo,defaultnormal_vertex:Do,displacementmap_pars_vertex:Uo,displacementmap_vertex:No,emissivemap_fragment:Fo,emissivemap_pars_fragment:Oo,colorspace_fragment:Bo,colorspace_pars_fragment:zo,envmap_fragment:ko,envmap_common_pars_fragment:Ho,envmap_pars_fragment:Go,envmap_pars_vertex:Wo,envmap_physical_pars_fragment:tl,envmap_vertex:Vo,fog_vertex:Xo,fog_pars_vertex:qo,fog_fragment:Yo,fog_pars_fragment:Zo,gradientmap_pars_fragment:Jo,lightmap_pars_fragment:$o,lights_lambert_fragment:Ko,lights_lambert_pars_fragment:Qo,lights_pars_begin:jo,lights_toon_fragment:el,lights_toon_pars_fragment:nl,lights_phong_fragment:il,lights_phong_pars_fragment:sl,lights_physical_fragment:rl,lights_physical_pars_fragment:al,lights_fragment_begin:ol,lights_fragment_maps:ll,lights_fragment_end:cl,logdepthbuf_fragment:hl,logdepthbuf_pars_fragment:ul,logdepthbuf_pars_vertex:dl,logdepthbuf_vertex:fl,map_fragment:pl,map_pars_fragment:ml,map_particle_fragment:gl,map_particle_pars_fragment:_l,metalnessmap_fragment:xl,metalnessmap_pars_fragment:vl,morphinstance_vertex:yl,morphcolor_vertex:Ml,morphnormal_vertex:Sl,morphtarget_pars_vertex:bl,morphtarget_vertex:El,normal_fragment_begin:Tl,normal_fragment_maps:wl,normal_pars_fragment:Al,normal_pars_vertex:Rl,normal_vertex:Cl,normalmap_pars_fragment:Il,clearcoat_normal_fragment_begin:Pl,clearcoat_normal_fragment_maps:Ll,clearcoat_pars_fragment:Dl,iridescence_pars_fragment:Ul,opaque_fragment:Nl,packing:Fl,premultiplied_alpha_fragment:Ol,project_vertex:Bl,dithering_fragment:zl,dithering_pars_fragment:kl,roughnessmap_fragment:Hl,roughnessmap_pars_fragment:Gl,shadowmap_pars_fragment:Wl,shadowmap_pars_vertex:Vl,shadowmap_vertex:Xl,shadowmask_pars_fragment:ql,skinbase_vertex:Yl,skinning_pars_vertex:Zl,skinning_vertex:Jl,skinnormal_vertex:$l,specularmap_fragment:Kl,specularmap_pars_fragment:Ql,tonemapping_fragment:jl,tonemapping_pars_fragment:tc,transmission_fragment:ec,transmission_pars_fragment:nc,uv_pars_fragment:ic,uv_pars_vertex:sc,uv_vertex:rc,worldpos_vertex:ac,background_vert:oc,background_frag:lc,backgroundCube_vert:cc,backgroundCube_frag:hc,cube_vert:uc,cube_frag:dc,depth_vert:fc,depth_frag:pc,distanceRGBA_vert:mc,distanceRGBA_frag:gc,equirect_vert:_c,equirect_frag:xc,linedashed_vert:vc,linedashed_frag:yc,meshbasic_vert:Mc,meshbasic_frag:Sc,meshlambert_vert:bc,meshlambert_frag:Ec,meshmatcap_vert:Tc,meshmatcap_frag:wc,meshnormal_vert:Ac,meshnormal_frag:Rc,meshphong_vert:Cc,meshphong_frag:Ic,meshphysical_vert:Pc,meshphysical_frag:Lc,meshtoon_vert:Dc,meshtoon_frag:Uc,points_vert:Nc,points_frag:Fc,shadow_vert:Oc,shadow_frag:Bc,sprite_vert:zc,sprite_frag:kc},ht={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Jt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ze={basic:{uniforms:xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:xe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:xe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:xe([ht.points,ht.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:xe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:xe([ht.common,ht.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:xe([ht.sprite,ht.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:xe([ht.common,ht.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:xe([ht.lights,ht.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ze.physical={uniforms:xe([ze.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ai={r:0,b:0,g:0},_n=new ke,Hc=new ee;function Gc(t,n,s,r,a,o,h){let c=new Vt(0),u=o===!0?0:1,d,p,f=null,g=0,x=null;function b(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture)E=(A.backgroundBlurriness>0?s:n).get(E);return E}function M(A){let E=!1,C=b(A);if(C===null)_(c,u);else if(C&&C.isColor)_(C,1),E=!0;let H=t.xr.getEnvironmentBlendMode();if(H==="additive")r.buffers.color.setClear(0,0,0,1,h);else if(H==="alpha-blend")r.buffers.color.setClear(0,0,0,0,h);if(t.autoClear||E)r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function m(A,E){let C=b(E);if(C&&(C.isCubeTexture||C.mapping===306)){if(p===void 0)p=new re(new He(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Gn(ze.backgroundCube.uniforms),vertexShader:ze.backgroundCube.vertexShader,fragmentShader:ze.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(H,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(_n.copy(E.backgroundRotation),_n.x*=-1,_n.y*=-1,_n.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)_n.y*=-1,_n.z*=-1;if(p.material.uniforms.envMap.value=C,p.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Hc.makeRotationFromEuler(_n)),p.material.toneMapped=qt.getTransfer(C.colorSpace)!=="srgb",f!==C||g!==C.version||x!==t.toneMapping)p.material.needsUpdate=!0,f=C,g=C.version,x=t.toneMapping;p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)}else if(C&&C.isTexture){if(d===void 0)d=new re(new Wn(2,2),new Qe({name:"BackgroundMaterial",uniforms:Gn(ze.background.uniforms),vertexShader:ze.background.vertexShader,fragmentShader:ze.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=C,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=qt.getTransfer(C.colorSpace)!=="srgb",C.matrixAutoUpdate===!0)C.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(C.matrix),f!==C||g!==C.version||x!==t.toneMapping)d.material.needsUpdate=!0,f=C,g=C.version,x=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function _(A,E){A.getRGB(Ai,na(t)),r.buffers.color.setClear(Ai.r,Ai.g,Ai.b,E,h)}return{getClearColor:function(){return c},setClearColor:function(A,E=1){c.set(A),u=E,_(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,_(c,u)},render:M,addToRenderList:m}}function Wc(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=g(null),o=a,h=!1;function c(T,P,B,X,q){let tt=!1,Z=f(X,B,P);if(o!==Z)o=Z,d(o.object);if(tt=x(T,X,B,q),tt)b(T,X,B,q);if(q!==null)n.update(q,t.ELEMENT_ARRAY_BUFFER);if(tt||h){if(h=!1,C(T,P,B,X),q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(q).buffer)}}function u(){return t.createVertexArray()}function d(T){return t.bindVertexArray(T)}function p(T){return t.deleteVertexArray(T)}function f(T,P,B){let X=B.wireframe===!0,q=r[T.id];if(q===void 0)q={},r[T.id]=q;let tt=q[P.id];if(tt===void 0)tt={},q[P.id]=tt;let Z=tt[X];if(Z===void 0)Z=g(u()),tt[X]=Z;return Z}function g(T){let P=[],B=[],X=[];for(let q=0;q<s;q++)P[q]=0,B[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:X,object:T,attributes:{},index:null}}function x(T,P,B,X){let q=o.attributes,tt=P.attributes,Z=0,et=B.getAttributes();for(let W in et)if(et[W].location>=0){let dt=q[W],At=tt[W];if(At===void 0){if(W==="instanceMatrix"&&T.instanceMatrix)At=T.instanceMatrix;if(W==="instanceColor"&&T.instanceColor)At=T.instanceColor}if(dt===void 0)return!0;if(dt.attribute!==At)return!0;if(At&&dt.data!==At.data)return!0;Z++}if(o.attributesNum!==Z)return!0;if(o.index!==X)return!0;return!1}function b(T,P,B,X){let q={},tt=P.attributes,Z=0,et=B.getAttributes();for(let W in et)if(et[W].location>=0){let dt=tt[W];if(dt===void 0){if(W==="instanceMatrix"&&T.instanceMatrix)dt=T.instanceMatrix;if(W==="instanceColor"&&T.instanceColor)dt=T.instanceColor}let At={};if(At.attribute=dt,dt&&dt.data)At.data=dt.data;q[W]=At,Z++}o.attributes=q,o.attributesNum=Z,o.index=X}function M(){let T=o.newAttributes;for(let P=0,B=T.length;P<B;P++)T[P]=0}function m(T){_(T,0)}function _(T,P){let B=o.newAttributes,X=o.enabledAttributes,q=o.attributeDivisors;if(B[T]=1,X[T]===0)t.enableVertexAttribArray(T),X[T]=1;if(q[T]!==P)t.vertexAttribDivisor(T,P),q[T]=P}function A(){let T=o.newAttributes,P=o.enabledAttributes;for(let B=0,X=P.length;B<X;B++)if(P[B]!==T[B])t.disableVertexAttribArray(B),P[B]=0}function E(T,P,B,X,q,tt,Z){if(Z===!0)t.vertexAttribIPointer(T,P,B,q,tt);else t.vertexAttribPointer(T,P,B,X,q,tt)}function C(T,P,B,X){M();let q=X.attributes,tt=B.getAttributes(),Z=P.defaultAttributeValues;for(let et in tt){let W=tt[et];if(W.location>=0){let lt=q[et];if(lt===void 0){if(et==="instanceMatrix"&&T.instanceMatrix)lt=T.instanceMatrix;if(et==="instanceColor"&&T.instanceColor)lt=T.instanceColor}if(lt!==void 0){let dt=lt.normalized,At=lt.itemSize,Bt=n.get(lt);if(Bt===void 0)continue;let{buffer:J,type:nt,bytesPerElement:St}=Bt,wt=nt===t.INT||nt===t.UNSIGNED_INT||lt.gpuType===1013;if(lt.isInterleavedBufferAttribute){let ot=lt.data,Rt=ot.stride,Zt=lt.offset;if(ot.isInstancedInterleavedBuffer){for(let Gt=0;Gt<W.locationSize;Gt++)_(W.location+Gt,ot.meshPerAttribute);if(T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=ot.meshPerAttribute*ot.count}else for(let Gt=0;Gt<W.locationSize;Gt++)m(W.location+Gt);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Gt=0;Gt<W.locationSize;Gt++)E(W.location+Gt,At/W.locationSize,nt,dt,Rt*St,(Zt+At/W.locationSize*Gt)*St,wt)}else{if(lt.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)_(W.location+ot,lt.meshPerAttribute);if(T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=lt.meshPerAttribute*lt.count}else for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot);t.bindBuffer(t.ARRAY_BUFFER,J);for(let ot=0;ot<W.locationSize;ot++)E(W.location+ot,At/W.locationSize,nt,dt,At*St,At/W.locationSize*ot*St,wt)}}else if(Z!==void 0){let dt=Z[et];if(dt!==void 0)switch(dt.length){case 2:t.vertexAttrib2fv(W.location,dt);break;case 3:t.vertexAttrib3fv(W.location,dt);break;case 4:t.vertexAttrib4fv(W.location,dt);break;default:t.vertexAttrib1fv(W.location,dt)}}}}A()}function H(){G();for(let T in r){let P=r[T];for(let B in P){let X=P[B];for(let q in X)p(X[q].object),delete X[q];delete P[B]}delete r[T]}}function R(T){if(r[T.id]===void 0)return;let P=r[T.id];for(let B in P){let X=P[B];for(let q in X)p(X[q].object),delete X[q];delete P[B]}delete r[T.id]}function I(T){for(let P in r){let B=r[P];if(B[T.id]===void 0)continue;let X=B[T.id];for(let q in X)p(X[q].object),delete X[q];delete B[T.id]}}function G(){if(S(),h=!0,o===a)return;o=a,d(o.object)}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:G,resetDefaultState:S,dispose:H,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:m,disableUnusedAttributes:A}}function Vc(t,n,s){let r;function a(d){r=d}function o(d,p){t.drawArrays(r,d,p),s.update(p,r,1)}function h(d,p,f){if(f===0)return;t.drawArraysInstanced(r,d,p,f),s.update(p,r,f)}function c(d,p,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,p,0,f);let x=0;for(let b=0;b<f;b++)x+=p[b];s.update(x,r,1)}function u(d,p,f,g){if(f===0)return;let x=n.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<d.length;b++)h(d[b],p[b],g[b]);else{x.multiDrawArraysInstancedWEBGL(r,d,0,p,0,g,0,f);let b=0;for(let M=0;M<f;M++)b+=p[M]*g[M];s.update(b,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Xc(t,n,s,r){let a;function o(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let I=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function h(I){if(I!==1023&&r.convert(I)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function c(I){let G=I===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(I!==1009&&r.convert(I)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==1015&&!G)return!1;return!0}function u(I){if(I==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",p=u(d);if(p!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p;let f=s.logarithmicDepthBuffer===!0,g=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),C=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),H=b>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:h,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:x,maxVertexTextures:b,maxTextureSize:M,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:C,vertexTextures:H,maxSamples:R}}function qc(t){let n=this,s=null,r=0,a=!1,o=!1,h=new ln,c=new Ot,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let x=f.length!==0||g||r!==0||a;return a=g,r=f.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,g){s=p(f,g,0)},this.setState=function(f,g,x){let{clippingPlanes:b,clipIntersection:M,clipShadows:m}=f,_=t.get(f);if(!a||b===null||b.length===0||o&&!m)if(o)p(null);else d();else{let A=o?0:r,E=A*4,C=_.clippingState||null;u.value=C,C=p(b,g,E,x);for(let H=0;H!==E;++H)C[H]=s[H];_.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=r>0;n.numPlanes=r,n.numIntersection=0}function p(f,g,x,b){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=u.value,b!==!0||m===null){let _=x+M*4,A=g.matrixWorldInverse;if(c.getNormalMatrix(A),m===null||m.length<_)m=new Float32Array(_);for(let E=0,C=x;E!==M;++E,C+=4)h.copy(f[E]).applyMatrix4(A,c),h.normal.toArray(m,C),m[C+3]=h.constant}u.value=m,u.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,m}}function Yc(t){let n=new WeakMap;function s(h,c){if(c===303)h.mapping=301;else if(c===304)h.mapping=302;return h}function r(h){if(h&&h.isTexture){let c=h.mapping;if(c===303||c===304)if(n.has(h)){let u=n.get(h).texture;return s(u,h.mapping)}else{let u=h.image;if(u&&u.height>0){let d=new sa(u.height);return d.fromEquirectangularTexture(t,h),n.set(h,d),h.addEventListener("dispose",a),s(d.texture,h.mapping)}else return null}}return h}function a(h){let c=h.target;c.removeEventListener("dispose",a);let u=n.get(c);if(u!==void 0)n.delete(c),u.dispose()}function o(){n=new WeakMap}return{get:r,dispose:o}}class Ds extends Ps{constructor(t=-1,n=1,s=1,r=-1,a=0.1,o=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,r,a,o){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=s-t,o=s+t,h=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,o=a+u*this.view.width,h-=d*this.view.offsetY,c=h-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,h,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var kn=4,vr=[0.125,0.215,0.35,0.446,0.526,0.582],yn=20,ds=new Ds,yr=new Vt,fs=null,ps=0,ms=0,gs=!1,vn=(1+Math.sqrt(5))/2,Bn=1/vn,Mr=[new O(-vn,Bn,0),new O(vn,Bn,0),new O(-Bn,0,vn),new O(Bn,0,vn),new O(0,vn,-Bn),new O(0,vn,Bn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class ys{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,r=100){fs=this._renderer.getRenderTarget(),ps=this._renderer.getActiveCubeFace(),ms=this._renderer.getActiveMipmapLevel(),gs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,r,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Er(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=br(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fs,ps,ms),this._renderer.xr.enabled=gs,t.scissorTest=!1,Ri(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);fs=this._renderer.getRenderTarget(),ps=this._renderer.getActiveCubeFace(),ms=this._renderer.getActiveMipmapLevel(),gs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},r=Sr(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Sr(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zc(a)),this._blurMaterial=Jc(a,t,n)}return r}_compileMaterial(t){let n=new re(this._lodPlanes[0],t);this._renderer.compile(n,ds)}_sceneToCubeUV(t,n,s,r){let h=new Ee(90,1,n,s),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:p,toneMapping:f}=d;d.getClearColor(yr),d.toneMapping=0,d.autoClear=!1;let g=new Rs({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new re(new He,g),b=!1,M=t.background;if(M){if(M.isColor)g.color.copy(M),t.background=null,b=!0}else g.color.copy(yr),b=!0;for(let m=0;m<6;m++){let _=m%3;if(_===0)h.up.set(0,c[m],0),h.lookAt(u[m],0,0);else if(_===1)h.up.set(0,0,c[m]),h.lookAt(0,u[m],0);else h.up.set(0,c[m],0),h.lookAt(0,0,u[m]);let A=this._cubeSize;if(Ri(r,_*A,m>2?A:0,A,A),d.setRenderTarget(r),b)d.render(x,h);d.render(t,h)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=M}_textureToCubeUV(t,n){let s=this._renderer,r=t.mapping===301||t.mapping===302;if(r){if(this._cubemapMaterial===null)this._cubemapMaterial=Er();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=br();let a=r?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;let c=this._cubeSize;Ri(n,0,0,3*c,2*c),s.setRenderTarget(n),s.render(o,ds)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=Mr[(r-a-1)%Mr.length];this._blur(t,a-1,a,o,h)}n.autoClear=s}_blur(t,n,s,r,a){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,s,r,"latitudinal",a),this._halfBlur(o,t,s,s,r,"longitudinal",a)}_halfBlur(t,n,s,r,a,o,h){let c=this._renderer,u=this._blurMaterial;if(o!=="latitudinal"&&o!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new re(this._lodPlanes[r],u),f=u.uniforms,g=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*yn-1),b=a/x,M=isFinite(a)?1+Math.floor(d*b):yn;if(M>yn)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${yn}`);let m=[],_=0;for(let R=0;R<yn;++R){let I=R/b,G=Math.exp(-I*I/2);if(m.push(G),R===0)_+=G;else if(R<M)_+=2*G}for(let R=0;R<m.length;R++)m[R]=m[R]/_;if(f.envMap.value=t.texture,f.samples.value=M,f.weights.value=m,f.latitudinal.value=o==="latitudinal",h)f.poleAxis.value=h;let{_lodMax:A}=this;f.dTheta.value=x,f.mipInt.value=A-s;let E=this._sizeLods[r],C=3*E*(r>A-kn?r-A+kn:0),H=4*(this._cubeSize-E);Ri(n,C,H,3*E,2*E),c.setRenderTarget(n),c.render(p,ds)}}function Zc(t){let n=[],s=[],r=[],a=t,o=t-kn+1+vr.length;for(let h=0;h<o;h++){let c=Math.pow(2,a);s.push(c);let u=1/c;if(h>t-kn)u=vr[h-t+kn-1];else if(h===0)u=0;r.push(u);let d=1/(c-2),p=-d,f=1+d,g=[p,p,f,p,f,f,p,p,f,f,p,f],x=6,b=6,M=3,m=2,_=1,A=new Float32Array(M*b*x),E=new Float32Array(m*b*x),C=new Float32Array(_*b*x);for(let R=0;R<x;R++){let I=R%3*2/3-1,G=R>2?0:-1,S=[I,G,0,I+0.6666666666666666,G,0,I+0.6666666666666666,G+1,0,I,G,0,I+0.6666666666666666,G+1,0,I,G+1,0];A.set(S,M*b*R),E.set(g,m*b*R);let T=[R,R,R,R,R,R];C.set(T,_*b*R)}let H=new Ce;if(H.setAttribute("position",new ye(A,M)),H.setAttribute("uv",new ye(E,m)),H.setAttribute("faceIndex",new ye(C,_)),n.push(H),a>kn)a--}return{lodPlanes:n,sizeLods:s,sigmas:r}}function Sr(t,n,s){let r=new hn(t,n,s);return r.texture.mapping=306,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ri(t,n,s,r,a){t.viewport.set(n,s,r,a),t.scissor.set(n,s,r,a)}function Jc(t,n,s){let r=new Float32Array(yn),a=new O(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Us(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function br(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Us(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Er(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Us(){return`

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
	`}function $c(t){let n=new WeakMap,s=null;function r(c){if(c&&c.isTexture){let u=c.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let f=n.get(c),g=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g){if(s===null)s=new ys(t);return f=d?s.fromEquirectangular(c,f):s.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),f.texture}else if(f!==void 0)return f.texture;else{let x=c.image;if(d&&x&&x.height>0||p&&x&&a(x)){if(s===null)s=new ys(t);return f=d?s.fromEquirectangular(c):s.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),c.addEventListener("dispose",o),f.texture}else return null}}}return c}function a(c){let u=0,d=6;for(let p=0;p<d;p++)if(c[p]!==void 0)u++;return u===d}function o(c){let u=c.target;u.removeEventListener("dispose",o);let d=n.get(u);if(d!==void 0)n.delete(u),d.dispose()}function h(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:r,dispose:h}}function Kc(t){let n={};function s(r){if(n[r]!==void 0)return n[r];let a;switch(r){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(r)}return n[r]=a,a}return{has:function(r){return s(r)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(r){let a=s(r);if(a===null)ni("THREE.WebGLRenderer: "+r+" extension not supported.");return a}}}function Qc(t,n,s,r){let a={},o=new WeakMap;function h(f){let g=f.target;if(g.index!==null)n.remove(g.index);for(let b in g.attributes)n.remove(g.attributes[b]);for(let b in g.morphAttributes){let M=g.morphAttributes[b];for(let m=0,_=M.length;m<_;m++)n.remove(M[m])}g.removeEventListener("dispose",h),delete a[g.id];let x=o.get(g);if(x)n.remove(x),o.delete(g);if(r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;s.memory.geometries--}function c(f,g){if(a[g.id]===!0)return g;return g.addEventListener("dispose",h),a[g.id]=!0,s.memory.geometries++,g}function u(f){let g=f.attributes;for(let b in g)n.update(g[b],t.ARRAY_BUFFER);let x=f.morphAttributes;for(let b in x){let M=x[b];for(let m=0,_=M.length;m<_;m++)n.update(M[m],t.ARRAY_BUFFER)}}function d(f){let g=[],x=f.index,b=f.attributes.position,M=0;if(x!==null){let A=x.array;M=x.version;for(let E=0,C=A.length;E<C;E+=3){let H=A[E+0],R=A[E+1],I=A[E+2];g.push(H,R,R,I,I,H)}}else if(b!==void 0){let A=b.array;M=b.version;for(let E=0,C=A.length/3-1;E<C;E+=3){let H=E+0,R=E+1,I=E+2;g.push(H,R,R,I,I,H)}}else return;let m=new((Kr(g))?Is:Cs)(g,1);m.version=M;let _=o.get(f);if(_)n.remove(_);o.set(f,m)}function p(f){let g=o.get(f);if(g){let x=f.index;if(x!==null){if(g.version<x.version)d(f)}}else d(f);return o.get(f)}return{get:c,update:u,getWireframeAttribute:p}}function jc(t,n,s){let r;function a(g){r=g}let o,h;function c(g){o=g.type,h=g.bytesPerElement}function u(g,x){t.drawElements(r,x,o,g*h),s.update(x,r,1)}function d(g,x,b){if(b===0)return;t.drawElementsInstanced(r,x,o,g*h,b),s.update(x,r,b)}function p(g,x,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,o,g,0,b);let m=0;for(let _=0;_<b;_++)m+=x[_];s.update(m,r,1)}function f(g,x,b,M){if(b===0)return;let m=n.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<g.length;_++)d(g[_]/h,x[_],M[_]);else{m.multiDrawElementsInstancedWEBGL(r,x,0,o,g,0,M,0,b);let _=0;for(let A=0;A<b;A++)_+=x[A]*M[A];s.update(_,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function th(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,h,c){switch(s.calls++,h){case t.TRIANGLES:s.triangles+=c*(o/3);break;case t.LINES:s.lines+=c*(o/2);break;case t.LINE_STRIP:s.lines+=c*(o-1);break;case t.LINE_LOOP:s.lines+=c*o;break;case t.POINTS:s.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:r}}function eh(t,n,s){let r=new WeakMap,a=new oe;function o(h,c,u){let d=h.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=p!==void 0?p.length:0,g=r.get(c);if(g===void 0||g.count!==f){let S=function(){I.dispose(),r.delete(c),c.removeEventListener("dispose",S)};if(g!==void 0)g.texture.dispose();let x=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],A=c.morphAttributes.color||[],E=0;if(x===!0)E=1;if(b===!0)E=2;if(M===!0)E=3;let C=c.attributes.position.count*E,H=1;if(C>n.maxTextureSize)H=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize;let R=new Float32Array(C*H*4*f),I=new Ts(R,C,H,f);I.type=1015,I.needsUpdate=!0;let G=E*4;for(let T=0;T<f;T++){let P=m[T],B=_[T],X=A[T],q=C*H*4*T;for(let tt=0;tt<P.count;tt++){let Z=tt*G;if(x===!0)a.fromBufferAttribute(P,tt),R[q+Z+0]=a.x,R[q+Z+1]=a.y,R[q+Z+2]=a.z,R[q+Z+3]=0;if(b===!0)a.fromBufferAttribute(B,tt),R[q+Z+4]=a.x,R[q+Z+5]=a.y,R[q+Z+6]=a.z,R[q+Z+7]=0;if(M===!0)a.fromBufferAttribute(X,tt),R[q+Z+8]=a.x,R[q+Z+9]=a.y,R[q+Z+10]=a.z,R[q+Z+11]=X.itemSize===4?a.w:1}}g={count:f,texture:I,size:new Jt(C,H)},r.set(c,g),c.addEventListener("dispose",S)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",h.morphTexture,s);else{let x=0;for(let M=0;M<d.length;M++)x+=d[M];let b=c.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",b),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",g.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",g.size)}return{update:o}}function nh(t,n,s,r){let a=new WeakMap;function o(u){let d=r.render.frame,p=u.geometry,f=n.get(u,p);if(a.get(f)!==d)n.update(f),a.set(f,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",c)===!1)u.addEventListener("dispose",c);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let g=u.skeleton;if(a.get(g)!==d)g.update(),a.set(g,d)}return f}function h(){a=new WeakMap}function c(u){let d=u.target;if(d.removeEventListener("dispose",c),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:o,dispose:h}}class Ns extends ve{constructor(t,n,s,r,a,o,h,c,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,r,a,o,h,c,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=h!==void 0?h:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var aa=new ve,Tr=new Ns(1,1),oa=new Ts,la=new ta,ca=new Ls,wr=[],Ar=[],Rr=new Float32Array(16),Cr=new Float32Array(9),Ir=new Float32Array(4);function Vn(t,n,s){let r=t[0];if(r<=0||r>0)return t;let a=n*s,o=wr[a];if(o===void 0)o=new Float32Array(a),wr[a]=o;if(n!==0){r.toArray(o,0);for(let h=1,c=0;h!==n;++h)c+=s,t[h].toArray(o,c)}return o}function de(t,n){if(t.length!==n.length)return!1;for(let s=0,r=t.length;s<r;s++)if(t[s]!==n[s])return!1;return!0}function fe(t,n){for(let s=0,r=n.length;s<r;s++)t[s]=n[s]}function Oi(t,n){let s=Ar[n];if(s===void 0)s=new Int32Array(n),Ar[n]=s;for(let r=0;r!==n;++r)s[r]=t.allocateTextureUnit();return s}function ih(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function sh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(de(s,n))return;t.uniform2fv(this.addr,n),fe(s,n)}}function rh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if(de(s,n))return;t.uniform3fv(this.addr,n),fe(s,n)}}function ah(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(de(s,n))return;t.uniform4fv(this.addr,n),fe(s,n)}}function oh(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(de(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),fe(s,n)}else{if(de(s,r))return;Ir.set(r),t.uniformMatrix2fv(this.addr,!1,Ir),fe(s,r)}}function lh(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(de(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),fe(s,n)}else{if(de(s,r))return;Cr.set(r),t.uniformMatrix3fv(this.addr,!1,Cr),fe(s,r)}}function ch(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(de(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),fe(s,n)}else{if(de(s,r))return;Rr.set(r),t.uniformMatrix4fv(this.addr,!1,Rr),fe(s,r)}}function hh(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function uh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(de(s,n))return;t.uniform2iv(this.addr,n),fe(s,n)}}function dh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(de(s,n))return;t.uniform3iv(this.addr,n),fe(s,n)}}function fh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(de(s,n))return;t.uniform4iv(this.addr,n),fe(s,n)}}function ph(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function mh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(de(s,n))return;t.uniform2uiv(this.addr,n),fe(s,n)}}function gh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(de(s,n))return;t.uniform3uiv(this.addr,n),fe(s,n)}}function _h(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(de(s,n))return;t.uniform4uiv(this.addr,n),fe(s,n)}}function xh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;let o;if(this.type===t.SAMPLER_2D_SHADOW)Tr.compareFunction=515,o=Tr;else o=aa;s.setTexture2D(n||o,a)}function vh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTexture3D(n||la,a)}function yh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTextureCube(n||ca,a)}function Mh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTexture2DArray(n||oa,a)}function Sh(t){switch(t){case 5126:return ih;case 35664:return sh;case 35665:return rh;case 35666:return ah;case 35674:return oh;case 35675:return lh;case 35676:return ch;case 5124:case 35670:return hh;case 35667:case 35671:return uh;case 35668:case 35672:return dh;case 35669:case 35673:return fh;case 5125:return ph;case 36294:return mh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return xh;case 35679:case 36299:case 36307:return vh;case 35680:case 36300:case 36308:case 36293:return yh;case 36289:case 36303:case 36311:case 36292:return Mh}}function bh(t,n){t.uniform1fv(this.addr,n)}function Eh(t,n){let s=Vn(n,this.size,2);t.uniform2fv(this.addr,s)}function Th(t,n){let s=Vn(n,this.size,3);t.uniform3fv(this.addr,s)}function wh(t,n){let s=Vn(n,this.size,4);t.uniform4fv(this.addr,s)}function Ah(t,n){let s=Vn(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function Rh(t,n){let s=Vn(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Ch(t,n){let s=Vn(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Ih(t,n){t.uniform1iv(this.addr,n)}function Ph(t,n){t.uniform2iv(this.addr,n)}function Lh(t,n){t.uniform3iv(this.addr,n)}function Dh(t,n){t.uniform4iv(this.addr,n)}function Uh(t,n){t.uniform1uiv(this.addr,n)}function Nh(t,n){t.uniform2uiv(this.addr,n)}function Fh(t,n){t.uniform3uiv(this.addr,n)}function Oh(t,n){t.uniform4uiv(this.addr,n)}function Bh(t,n,s){let r=this.cache,a=n.length,o=Oi(s,a);if(!de(r,o))t.uniform1iv(this.addr,o),fe(r,o);for(let h=0;h!==a;++h)s.setTexture2D(n[h]||aa,o[h])}function zh(t,n,s){let r=this.cache,a=n.length,o=Oi(s,a);if(!de(r,o))t.uniform1iv(this.addr,o),fe(r,o);for(let h=0;h!==a;++h)s.setTexture3D(n[h]||la,o[h])}function kh(t,n,s){let r=this.cache,a=n.length,o=Oi(s,a);if(!de(r,o))t.uniform1iv(this.addr,o),fe(r,o);for(let h=0;h!==a;++h)s.setTextureCube(n[h]||ca,o[h])}function Hh(t,n,s){let r=this.cache,a=n.length,o=Oi(s,a);if(!de(r,o))t.uniform1iv(this.addr,o),fe(r,o);for(let h=0;h!==a;++h)s.setTexture2DArray(n[h]||oa,o[h])}function Gh(t){switch(t){case 5126:return bh;case 35664:return Eh;case 35665:return Th;case 35666:return wh;case 35674:return Ah;case 35675:return Rh;case 35676:return Ch;case 5124:case 35670:return Ih;case 35667:case 35671:return Ph;case 35668:case 35672:return Lh;case 35669:case 35673:return Dh;case 5125:return Uh;case 36294:return Nh;case 36295:return Fh;case 36296:return Oh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return zh;case 35680:case 36300:case 36308:case 36293:return kh;case 36289:case 36303:case 36311:case 36292:return Hh}}class ha{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=Sh(n.type)}}class ua{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Gh(n.type)}}class da{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let h=r[a];h.setValue(t,n[h.id],s)}}}var _s=/(\w+)(\])?(\[|\.)?/g;function Pr(t,n){t.seq.push(n),t.map[n.id]=n}function Wh(t,n,s){let r=t.name,a=r.length;_s.lastIndex=0;while(!0){let o=_s.exec(r),h=_s.lastIndex,c=o[1],u=o[2]==="]",d=o[3];if(u)c=c|0;if(d===void 0||d==="["&&h+2===a){Pr(s,d===void 0?new ha(c,t,n):new ua(c,t,n));break}else{let f=s.map[c];if(f===void 0)f=new da(c),Pr(s,f);s=f}}}class si{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(n,r),o=t.getUniformLocation(n,a.name);Wh(a,o,this)}}setValue(t,n,s,r){let a=this.map[n];if(a!==void 0)a.setValue(t,s,r)}setOptional(t,n,s){let r=n[s];if(r!==void 0)this.setValue(t,s,r)}static upload(t,n,s,r){for(let a=0,o=n.length;a!==o;++a){let h=n[a],c=s[h.id];if(c.needsUpdate!==!1)h.setValue(t,c.value,r)}}static seqWithValue(t,n){let s=[];for(let r=0,a=t.length;r!==a;++r){let o=t[r];if(o.id in n)s.push(o)}return s}}function Lr(t,n,s){let r=t.createShader(n);return t.shaderSource(r,s),t.compileShader(r),r}var Vh=37297,Xh=0;function qh(t,n){let s=t.split(`
`),r=[],a=Math.max(n-6,0),o=Math.min(n+6,s.length);for(let h=a;h<o;h++){let c=h+1;r.push(`${c===n?">":" "} ${c}: ${s[h]}`)}return r.join(`
`)}var Dr=new Ot;function Yh(t){qt._getMatrix(Dr,qt.workingColorSpace,t);let n=`mat3( ${Dr.elements.map((s)=>s.toFixed(4))} )`;switch(qt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function Ur(t,n,s){let r=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(r&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let h=parseInt(o[1]);return s.toUpperCase()+`

`+a+`

`+qh(t.getShaderSource(n),h)}else return a}function Zh(t,n){let s=Yh(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Jh(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Ci=new O;function $h(){qt.getLuminanceCoefficients(Ci);let t=Ci.x.toFixed(4),n=Ci.y.toFixed(4),s=Ci.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Kh(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ii).join(`
`)}function Qh(t){let n=[];for(let s in t){let r=t[s];if(r===!1)continue;n.push("#define "+s+" "+r)}return n.join(`
`)}function jh(t,n){let s={},r=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let o=t.getActiveAttrib(n,a),h=o.name,c=1;if(o.type===t.FLOAT_MAT2)c=2;if(o.type===t.FLOAT_MAT3)c=3;if(o.type===t.FLOAT_MAT4)c=4;s[h]={type:o.type,location:t.getAttribLocation(n,h),locationSize:c}}return s}function ii(t){return t!==""}function Nr(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Fr(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var tu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ms(t){return t.replace(tu,nu)}var eu=new Map;function nu(t,n){let s=kt[n];if(s===void 0){let r=eu.get(n);if(r!==void 0)s=kt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,r);else throw Error("Can not resolve #include <"+n+">")}return Ms(s)}var iu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Or(t){return t.replace(iu,su)}function su(t,n,s,r){let a="";for(let o=parseInt(n);o<parseInt(s);o++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Br(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function ru(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function au(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function ou(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function lu(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function cu(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,r=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:r,maxMip:s}}function hu(t,n,s,r){let a=t.getContext(),{defines:o,vertexShader:h,fragmentShader:c}=s,u=ru(s),d=au(s),p=ou(s),f=lu(s),g=cu(s),x=Kh(s),b=Qh(o),M=a.createProgram(),m,_,A=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(m=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,b].filter(ii).join(`
`),m.length>0)m+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,b].filter(ii).join(`
`),_.length>0)_+=`
`}else m=[Br(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,b,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ii).join(`
`),_=[Br(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,b,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+p:"",s.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?kt.tonemapping_pars_fragment:"",s.toneMapping!==0?Jh("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Zh("linearToOutputTexel",s.outputColorSpace),$h(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(ii).join(`
`);if(h=Ms(h),h=Nr(h,s),h=Fr(h,s),c=Ms(c),c=Nr(c,s),c=Fr(c,s),h=Or(h),c=Or(c),s.isRawShaderMaterial!==!0)A=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let E=A+m+h,C=A+_+c,H=Lr(a,a.VERTEX_SHADER,E),R=Lr(a,a.FRAGMENT_SHADER,C);if(a.attachShader(M,H),a.attachShader(M,R),s.index0AttributeName!==void 0)a.bindAttribLocation(M,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(M,0,"position");a.linkProgram(M);function I(P){if(t.debug.checkShaderErrors){let B=a.getProgramInfoLog(M).trim(),X=a.getShaderInfoLog(H).trim(),q=a.getShaderInfoLog(R).trim(),tt=!0,Z=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(tt=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,M,H,R);else{let et=Ur(a,H,"vertex"),W=Ur(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+et+`
`+W)}else if(B!=="")console.warn("THREE.WebGLProgram: Program Info Log:",B);else if(X===""||q==="")Z=!1;if(Z)P.diagnostics={runnable:tt,programLog:B,vertexShader:{log:X,prefix:m},fragmentShader:{log:q,prefix:_}}}a.deleteShader(H),a.deleteShader(R),G=new si(a,M),S=jh(a,M)}let G;this.getUniforms=function(){if(G===void 0)I(this);return G};let S;this.getAttributes=function(){if(S===void 0)I(this);return S};let T=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=a.getProgramParameter(M,Vh);return T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Xh++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=H,this.fragmentShader=R,this}var uu=0;class fa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,r=this._getShaderStage(n),a=this._getShaderStage(s),o=this._getShaderCacheForMaterial(t);if(o.has(r)===!1)o.add(r),r.usedTimes++;if(o.has(a)===!1)o.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new pa(t),n.set(t,s);return s}}class pa{constructor(t){this.id=uu++,this.code=t,this.usedTimes=0}}function du(t,n,s,r,a,o,h){let c=new As,u=new fa,d=new Set,p=[],{logarithmicDepthBuffer:f,vertexTextures:g,precision:x}=a,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){if(d.add(S),S===0)return"uv";return`uv${S}`}function m(S,T,P,B,X){let q=B.fog,tt=X.geometry,Z=S.isMeshStandardMaterial?B.environment:null,et=(S.isMeshStandardMaterial?s:n).get(S.envMap||Z),W=!!et&&et.mapping===306?et.image.height:null,lt=b[S.type];if(S.precision!==null){if(x=a.getMaxPrecision(S.precision),x!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead.")}let dt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,At=dt!==void 0?dt.length:0,Bt=0;if(tt.morphAttributes.position!==void 0)Bt=1;if(tt.morphAttributes.normal!==void 0)Bt=2;if(tt.morphAttributes.color!==void 0)Bt=3;let J,nt,St,wt;if(lt){let $t=ze[lt];J=$t.vertexShader,nt=$t.fragmentShader}else J=S.vertexShader,nt=S.fragmentShader,u.update(S),St=u.getVertexShaderID(S),wt=u.getFragmentShaderID(S);let ot=t.getRenderTarget(),Rt=t.state.buffers.depth.getReversed(),Zt=X.isInstancedMesh===!0,Gt=X.isBatchedMesh===!0,Xt=!!S.map,le=!!S.matcap,D=!!et,ce=!!S.aoMap,Tt=!!S.lightMap,Dt=!!S.bumpMap,ut=!!S.normalMap,Ct=!!S.displacementMap,bt=!!S.emissiveMap,Pt=!!S.metalnessMap,w=!!S.roughnessMap,v=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,Q=S.iridescence>0,V=S.sheen>0,xt=S.transmission>0,at=v&&!!S.anisotropyMap,ct=F&&!!S.clearcoatMap,It=F&&!!S.clearcoatNormalMap,it=F&&!!S.clearcoatRoughnessMap,gt=Q&&!!S.iridescenceMap,Ht=Q&&!!S.iridescenceThicknessMap,Lt=V&&!!S.sheenColorMap,_t=V&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,Wt=!!S.specularColorMap,se=!!S.specularIntensityMap,L=xt&&!!S.transmissionMap,st=xt&&!!S.thicknessMap,K=!!S.gradientMap,j=!!S.alphaMap,mt=S.alphaTest>0,ft=!!S.alphaHash,zt=!!S.extensions,ae=0;if(S.toneMapped){if(ot===null||ot.isXRRenderTarget===!0)ae=t.toneMapping}let me={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:nt,defines:S.defines,customVertexShaderID:St,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:Gt,batchingColor:Gt&&X._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&X.instanceColor!==null,instancingMorph:Zt&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ot===null?t.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:"srgb-linear",alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:le,envMap:D,envMapMode:D&&et.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:Tt,bumpMap:Dt,normalMap:ut,displacementMap:g&&Ct,emissiveMap:bt,normalMapObjectSpace:ut&&S.normalMapType===1,normalMapTangentSpace:ut&&S.normalMapType===0,metalnessMap:Pt,roughnessMap:w,anisotropy:v,anisotropyMap:at,clearcoat:F,clearcoatMap:ct,clearcoatNormalMap:It,clearcoatRoughnessMap:it,dispersion:Y,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:Ht,sheen:V,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:Nt,specularColorMap:Wt,specularIntensityMap:se,transmission:xt,transmissionMap:L,thicknessMap:st,gradientMap:K,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:mt,alphaHash:ft,combine:S.combine,mapUv:Xt&&M(S.map.channel),aoMapUv:ce&&M(S.aoMap.channel),lightMapUv:Tt&&M(S.lightMap.channel),bumpMapUv:Dt&&M(S.bumpMap.channel),normalMapUv:ut&&M(S.normalMap.channel),displacementMapUv:Ct&&M(S.displacementMap.channel),emissiveMapUv:bt&&M(S.emissiveMap.channel),metalnessMapUv:Pt&&M(S.metalnessMap.channel),roughnessMapUv:w&&M(S.roughnessMap.channel),anisotropyMapUv:at&&M(S.anisotropyMap.channel),clearcoatMapUv:ct&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:It&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&M(S.sheenRoughnessMap.channel),specularMapUv:Nt&&M(S.specularMap.channel),specularColorMapUv:Wt&&M(S.specularColorMap.channel),specularIntensityMapUv:se&&M(S.specularIntensityMap.channel),transmissionMapUv:L&&M(S.transmissionMap.channel),thicknessMapUv:st&&M(S.thicknessMap.channel),alphaMapUv:j&&M(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(ut||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!tt.attributes.uv&&(Xt||j),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Rt,skinning:X.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Bt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&qt.getTransfer(S.map.colorSpace)==="srgb",decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&qt.getTransfer(S.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Gt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=d.has(1),me.vertexUv2s=d.has(2),me.vertexUv3s=d.has(3),d.clear(),me}function _(S){let T=[];if(S.shaderID)T.push(S.shaderID);else T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let P in S.defines)T.push(P),T.push(S.defines[P]);if(S.isRawShaderMaterial===!1)A(T,S),E(T,S),T.push(t.outputColorSpace);return T.push(S.customProgramCacheKey),T.join()}function A(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function E(S,T){if(c.disableAll(),T.supportsVertexTextures)c.enable(0);if(T.instancing)c.enable(1);if(T.instancingColor)c.enable(2);if(T.instancingMorph)c.enable(3);if(T.matcap)c.enable(4);if(T.envMap)c.enable(5);if(T.normalMapObjectSpace)c.enable(6);if(T.normalMapTangentSpace)c.enable(7);if(T.clearcoat)c.enable(8);if(T.iridescence)c.enable(9);if(T.alphaTest)c.enable(10);if(T.vertexColors)c.enable(11);if(T.vertexAlphas)c.enable(12);if(T.vertexUv1s)c.enable(13);if(T.vertexUv2s)c.enable(14);if(T.vertexUv3s)c.enable(15);if(T.vertexTangents)c.enable(16);if(T.anisotropy)c.enable(17);if(T.alphaHash)c.enable(18);if(T.batching)c.enable(19);if(T.dispersion)c.enable(20);if(T.batchingColor)c.enable(21);if(S.push(c.mask),c.disableAll(),T.fog)c.enable(0);if(T.useFog)c.enable(1);if(T.flatShading)c.enable(2);if(T.logarithmicDepthBuffer)c.enable(3);if(T.reverseDepthBuffer)c.enable(4);if(T.skinning)c.enable(5);if(T.morphTargets)c.enable(6);if(T.morphNormals)c.enable(7);if(T.morphColors)c.enable(8);if(T.premultipliedAlpha)c.enable(9);if(T.shadowMapEnabled)c.enable(10);if(T.doubleSided)c.enable(11);if(T.flipSided)c.enable(12);if(T.useDepthPacking)c.enable(13);if(T.dithering)c.enable(14);if(T.transmission)c.enable(15);if(T.sheen)c.enable(16);if(T.opaque)c.enable(17);if(T.pointsUvs)c.enable(18);if(T.decodeVideoTexture)c.enable(19);if(T.decodeVideoTextureEmissive)c.enable(20);if(T.alphaToCoverage)c.enable(21);S.push(c.mask)}function C(S){let T=b[S.type],P;if(T){let B=ze[T];P=eo.clone(B.uniforms)}else P=S.uniforms;return P}function H(S,T){let P;for(let B=0,X=p.length;B<X;B++){let q=p[B];if(q.cacheKey===T){P=q,++P.usedTimes;break}}if(P===void 0)P=new hu(t,T,S,o),p.push(P);return P}function R(S){if(--S.usedTimes===0){let T=p.indexOf(S);p[T]=p[p.length-1],p.pop(),S.destroy()}}function I(S){u.remove(S)}function G(){u.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:C,acquireProgram:H,releaseProgram:R,releaseShaderCache:I,programs:p,dispose:G}}function fu(){let t=new WeakMap;function n(h){return t.has(h)}function s(h){let c=t.get(h);if(c===void 0)c={},t.set(h,c);return c}function r(h){t.delete(h)}function a(h,c,u){t.get(h)[c]=u}function o(){t=new WeakMap}return{has:n,get:s,remove:r,update:a,dispose:o}}function pu(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function zr(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function kr(){let t=[],n=0,s=[],r=[],a=[];function o(){n=0,s.length=0,r.length=0,a.length=0}function h(f,g,x,b,M,m){let _=t[n];if(_===void 0)_={id:f.id,object:f,geometry:g,material:x,groupOrder:b,renderOrder:f.renderOrder,z:M,group:m},t[n]=_;else _.id=f.id,_.object=f,_.geometry=g,_.material=x,_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=M,_.group=m;return n++,_}function c(f,g,x,b,M,m){let _=h(f,g,x,b,M,m);if(x.transmission>0)r.push(_);else if(x.transparent===!0)a.push(_);else s.push(_)}function u(f,g,x,b,M,m){let _=h(f,g,x,b,M,m);if(x.transmission>0)r.unshift(_);else if(x.transparent===!0)a.unshift(_);else s.unshift(_)}function d(f,g){if(s.length>1)s.sort(f||pu);if(r.length>1)r.sort(g||zr);if(a.length>1)a.sort(g||zr)}function p(){for(let f=n,g=t.length;f<g;f++){let x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:r,transparent:a,init:o,push:c,unshift:u,finish:p,sort:d}}function mu(){let t=new WeakMap;function n(r,a){let o=t.get(r),h;if(o===void 0)h=new kr,t.set(r,[h]);else if(a>=o.length)h=new kr,o.push(h);else h=o[a];return h}function s(){t=new WeakMap}return{get:n,dispose:s}}function gu(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new O,color:new Vt};break;case"SpotLight":s={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":s={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":s={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return t[n.id]=s,s}}}function _u(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var xu=0;function vu(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function yu(t){let n=new gu,s=_u(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new O);let a=new O,o=new ee,h=new ee;function c(d){let p=0,f=0,g=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let x=0,b=0,M=0,m=0,_=0,A=0,E=0,C=0,H=0,R=0,I=0;d.sort(vu);for(let S=0,T=d.length;S<T;S++){let P=d[S],{color:B,intensity:X,distance:q}=P,tt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)p+=B.r*X,f+=B.g*X,g+=B.b*X;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(P.sh.coefficients[Z],X);I++}else if(P.isDirectionalLight){let Z=n.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,W=s.get(P);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,r.directionalShadow[x]=W,r.directionalShadowMap[x]=tt,r.directionalShadowMatrix[x]=P.shadow.matrix,A++}r.directional[x]=Z,x++}else if(P.isSpotLight){let Z=n.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(B).multiplyScalar(X),Z.distance=q,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,r.spot[M]=Z;let et=P.shadow;if(P.map){if(r.spotLightMap[H]=P.map,H++,et.updateMatrices(P),P.castShadow)R++}if(r.spotLightMatrix[M]=et.matrix,P.castShadow){let W=s.get(P);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,r.spotShadow[M]=W,r.spotShadowMap[M]=tt,C++}M++}else if(P.isRectAreaLight){let Z=n.get(P);Z.color.copy(B).multiplyScalar(X),Z.halfWidth.set(P.width*0.5,0,0),Z.halfHeight.set(0,P.height*0.5,0),r.rectArea[m]=Z,m++}else if(P.isPointLight){let Z=n.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let et=P.shadow,W=s.get(P);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,r.pointShadow[b]=W,r.pointShadowMap[b]=tt,r.pointShadowMatrix[b]=P.shadow.matrix,E++}r.point[b]=Z,b++}else if(P.isHemisphereLight){let Z=n.get(P);Z.skyColor.copy(P.color).multiplyScalar(X),Z.groundColor.copy(P.groundColor).multiplyScalar(X),r.hemi[_]=Z,_++}}if(m>0)if(t.has("OES_texture_float_linear")===!0)r.rectAreaLTC1=ht.LTC_FLOAT_1,r.rectAreaLTC2=ht.LTC_FLOAT_2;else r.rectAreaLTC1=ht.LTC_HALF_1,r.rectAreaLTC2=ht.LTC_HALF_2;r.ambient[0]=p,r.ambient[1]=f,r.ambient[2]=g;let G=r.hash;if(G.directionalLength!==x||G.pointLength!==b||G.spotLength!==M||G.rectAreaLength!==m||G.hemiLength!==_||G.numDirectionalShadows!==A||G.numPointShadows!==E||G.numSpotShadows!==C||G.numSpotMaps!==H||G.numLightProbes!==I)r.directional.length=x,r.spot.length=M,r.rectArea.length=m,r.point.length=b,r.hemi.length=_,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.pointShadow.length=E,r.pointShadowMap.length=E,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=A,r.pointShadowMatrix.length=E,r.spotLightMatrix.length=C+H-R,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=I,G.directionalLength=x,G.pointLength=b,G.spotLength=M,G.rectAreaLength=m,G.hemiLength=_,G.numDirectionalShadows=A,G.numPointShadows=E,G.numSpotShadows=C,G.numSpotMaps=H,G.numLightProbes=I,r.version=xu++}function u(d,p){let f=0,g=0,x=0,b=0,M=0,m=p.matrixWorldInverse;for(let _=0,A=d.length;_<A;_++){let E=d[_];if(E.isDirectionalLight){let C=r.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(m),f++}else if(E.isSpotLight){let C=r.spot[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(m),x++}else if(E.isRectAreaLight){let C=r.rectArea[b];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),h.identity(),o.copy(E.matrixWorld),o.premultiply(m),h.extractRotation(o),C.halfWidth.set(E.width*0.5,0,0),C.halfHeight.set(0,E.height*0.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),b++}else if(E.isPointLight){let C=r.point[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let C=r.hemi[M];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),M++}}}return{setup:c,setupView:u,state:r}}function Hr(t){let n=new yu(t),s=[],r=[];function a(p){d.camera=p,s.length=0,r.length=0}function o(p){s.push(p)}function h(p){r.push(p)}function c(){n.setup(s)}function u(p){n.setupView(s,p)}let d={lightsArray:s,shadowsArray:r,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:h}}function Mu(t){let n=new WeakMap;function s(a,o=0){let h=n.get(a),c;if(h===void 0)c=new Hr(t),n.set(a,[c]);else if(o>=h.length)c=new Hr(t),h.push(c);else c=h[o];return c}function r(){n=new WeakMap}return{get:s,dispose:r}}class ma extends En{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ga extends En{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Su=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bu=`uniform sampler2D shadow_pass;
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
}`;function Eu(t,n,s){let r=new Fi,a=new Jt,o=new Jt,h=new oe,c=new ma({depthPacking:3201}),u=new ga,d={},p=s.maxTextureSize,f={[0]:1,[1]:0,[2]:2},g=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Su,fragmentShader:bu}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let b=new Ce;b.setAttribute("position",new ye(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new re(b,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(R,I,G){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(R.length===0)return;let S=t.getRenderTarget(),T=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),B=t.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=_!==3&&this.type===3,q=_===3&&this.type!==3;for(let tt=0,Z=R.length;tt<Z;tt++){let et=R[tt],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let lt=W.getFrameExtents();if(a.multiply(lt),o.copy(W.mapSize),a.x>p||a.y>p){if(a.x>p)o.x=Math.floor(p/lt.x),a.x=o.x*lt.x,W.mapSize.x=o.x;if(a.y>p)o.y=Math.floor(p/lt.y),a.y=o.y*lt.y,W.mapSize.y=o.y}if(W.map===null||X===!0||q===!0){let At=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(W.map!==null)W.map.dispose();W.map=new hn(a.x,a.y,At),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}t.setRenderTarget(W.map),t.clear();let dt=W.getViewportCount();for(let At=0;At<dt;At++){let Bt=W.getViewport(At);h.set(o.x*Bt.x,o.y*Bt.y,o.x*Bt.z,o.y*Bt.w),B.viewport(h),W.updateMatrices(et,At),r=W.getFrustum(),C(I,G,W.camera,et,this.type)}if(W.isPointLightShadow!==!0&&this.type===3)A(W,G);W.needsUpdate=!1}_=this.type,m.needsUpdate=!1,t.setRenderTarget(S,T,P)};function A(R,I){let G=n.update(M);if(g.defines.VSM_SAMPLES!==R.blurSamples)g.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new hn(a.x,a.y);g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(I,null,G,g,M,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(I,null,G,x,M,null)}function E(R,I,G,S){let T=null,P=G.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)T=P;else if(T=G.isPointLight===!0?u:c,t.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let B=T.uuid,X=I.uuid,q=d[B];if(q===void 0)q={},d[B]=q;let tt=q[X];if(tt===void 0)tt=T.clone(),q[X]=tt,I.addEventListener("dispose",H);T=tt}if(T.visible=I.visible,T.wireframe=I.wireframe,S===3)T.side=I.shadowSide!==null?I.shadowSide:I.side;else T.side=I.shadowSide!==null?I.shadowSide:f[I.side];if(T.alphaMap=I.alphaMap,T.alphaTest=I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,G.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=t.properties.get(T);B.light=G}return T}function C(R,I,G,S,T){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&T===3)&&(!R.frustumCulled||r.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld);let X=n.update(R),q=R.material;if(Array.isArray(q)){let tt=X.groups;for(let Z=0,et=tt.length;Z<et;Z++){let W=tt[Z],lt=q[W.materialIndex];if(lt&&lt.visible){let dt=E(R,lt,S,T);R.onBeforeShadow(t,R,I,G,X,dt,W),t.renderBufferDirect(G,null,X,dt,R,W),R.onAfterShadow(t,R,I,G,X,dt,W)}}}else if(q.visible){let tt=E(R,q,S,T);R.onBeforeShadow(t,R,I,G,X,tt,null),t.renderBufferDirect(G,null,X,tt,R,null),R.onAfterShadow(t,R,I,G,X,tt,null)}}}let B=R.children;for(let X=0,q=B.length;X<q;X++)C(B[X],I,G,S,T)}function H(R){R.target.removeEventListener("dispose",H);for(let G in d){let S=d[G],T=R.target.uuid;if(T in S)S[T].dispose(),delete S[T]}}}var Tu={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function wu(t,n){function s(){let L=!1,st=new oe,K=null,j=new oe(0,0,0,0);return{setMask:function(mt){if(K!==mt&&!L)t.colorMask(mt,mt,mt,mt),K=mt},setLocked:function(mt){L=mt},setClear:function(mt,ft,zt,ae,me){if(me===!0)mt*=ae,ft*=ae,zt*=ae;if(st.set(mt,ft,zt,ae),j.equals(st)===!1)t.clearColor(mt,ft,zt,ae),j.copy(st)},reset:function(){L=!1,K=null,j.set(-1,0,0,0)}}}function r(){let L=!1,st=!1,K=null,j=null,mt=null;return{setReversed:function(ft){if(st!==ft){let zt=n.get("EXT_clip_control");if(st)zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT);else zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let ae=mt;mt=null,this.setClear(ae)}st=ft},getReversed:function(){return st},setTest:function(ft){if(ft)ot(t.DEPTH_TEST);else Rt(t.DEPTH_TEST)},setMask:function(ft){if(K!==ft&&!L)t.depthMask(ft),K=ft},setFunc:function(ft){if(st)ft=Tu[ft];if(j!==ft){switch(ft){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}j=ft}},setLocked:function(ft){L=ft},setClear:function(ft){if(mt!==ft){if(st)ft=1-ft;t.clearDepth(ft),mt=ft}},reset:function(){L=!1,K=null,j=null,mt=null,st=!1}}}function a(){let L=!1,st=null,K=null,j=null,mt=null,ft=null,zt=null,ae=null,me=null;return{setTest:function($t){if(!L)if($t)ot(t.STENCIL_TEST);else Rt(t.STENCIL_TEST)},setMask:function($t){if(st!==$t&&!L)t.stencilMask($t),st=$t},setFunc:function($t,Ve,Oe){if(K!==$t||j!==Ve||mt!==Oe)t.stencilFunc($t,Ve,Oe),K=$t,j=Ve,mt=Oe},setOp:function($t,Ve,Oe){if(ft!==$t||zt!==Ve||ae!==Oe)t.stencilOp($t,Ve,Oe),ft=$t,zt=Ve,ae=Oe},setLocked:function($t){L=$t},setClear:function($t){if(me!==$t)t.clearStencil($t),me=$t},reset:function(){L=!1,st=null,K=null,j=null,mt=null,ft=null,zt=null,ae=null,me=null}}}let o=new s,h=new r,c=new a,u=new WeakMap,d=new WeakMap,p={},f={},g=new WeakMap,x=[],b=null,M=!1,m=null,_=null,A=null,E=null,C=null,H=null,R=null,I=new Vt(0,0,0),G=0,S=!1,T=null,P=null,B=null,X=null,q=null,tt=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,et=0,W=t.getParameter(t.VERSION);if(W.indexOf("WebGL")!==-1)et=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=et>=1;else if(W.indexOf("OpenGL ES")!==-1)et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=et>=2;let lt=null,dt={},At=t.getParameter(t.SCISSOR_BOX),Bt=t.getParameter(t.VIEWPORT),J=new oe().fromArray(At),nt=new oe().fromArray(Bt);function St(L,st,K,j){let mt=new Uint8Array(4),ft=t.createTexture();t.bindTexture(L,ft),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let zt=0;zt<K;zt++)if(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)t.texImage3D(st,0,t.RGBA,1,1,j,0,t.RGBA,t.UNSIGNED_BYTE,mt);else t.texImage2D(st+zt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,mt);return ft}let wt={};wt[t.TEXTURE_2D]=St(t.TEXTURE_2D,t.TEXTURE_2D,1),wt[t.TEXTURE_CUBE_MAP]=St(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[t.TEXTURE_2D_ARRAY]=St(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),wt[t.TEXTURE_3D]=St(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),ot(t.DEPTH_TEST),h.setFunc(3),Dt(!1),ut(1),ot(t.CULL_FACE),ce(0);function ot(L){if(p[L]!==!0)t.enable(L),p[L]=!0}function Rt(L){if(p[L]!==!1)t.disable(L),p[L]=!1}function Zt(L,st){if(f[L]!==st){if(t.bindFramebuffer(L,st),f[L]=st,L===t.DRAW_FRAMEBUFFER)f[t.FRAMEBUFFER]=st;if(L===t.FRAMEBUFFER)f[t.DRAW_FRAMEBUFFER]=st;return!0}return!1}function Gt(L,st){let K=x,j=!1;if(L){if(K=g.get(st),K===void 0)K=[],g.set(st,K);let mt=L.textures;if(K.length!==mt.length||K[0]!==t.COLOR_ATTACHMENT0){for(let ft=0,zt=mt.length;ft<zt;ft++)K[ft]=t.COLOR_ATTACHMENT0+ft;K.length=mt.length,j=!0}}else if(K[0]!==t.BACK)K[0]=t.BACK,j=!0;if(j)t.drawBuffers(K)}function Xt(L){if(b!==L)return t.useProgram(L),b=L,!0;return!1}let le={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};le[103]=t.MIN,le[104]=t.MAX;let D={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function ce(L,st,K,j,mt,ft,zt,ae,me,$t){if(L===0){if(M===!0)Rt(t.BLEND),M=!1;return}if(M===!1)ot(t.BLEND),M=!0;if(L!==5){if(L!==m||$t!==S){if(_!==100||C!==100)t.blendEquation(t.FUNC_ADD),_=100,C=100;if($t)switch(L){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}A=null,E=null,H=null,R=null,I.set(0,0,0),G=0,m=L,S=$t}return}if(mt=mt||st,ft=ft||K,zt=zt||j,st!==_||mt!==C)t.blendEquationSeparate(le[st],le[mt]),_=st,C=mt;if(K!==A||j!==E||ft!==H||zt!==R)t.blendFuncSeparate(D[K],D[j],D[ft],D[zt]),A=K,E=j,H=ft,R=zt;if(ae.equals(I)===!1||me!==G)t.blendColor(ae.r,ae.g,ae.b,me),I.copy(ae),G=me;m=L,S=!1}function Tt(L,st){L.side===2?Rt(t.CULL_FACE):ot(t.CULL_FACE);let K=L.side===1;if(st)K=!K;Dt(K),L.blending===1&&L.transparent===!1?ce(0):ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),h.setFunc(L.depthFunc),h.setTest(L.depthTest),h.setMask(L.depthWrite),o.setMask(L.colorWrite);let j=L.stencilWrite;if(c.setTest(j),j)c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(t.SAMPLE_ALPHA_TO_COVERAGE):Rt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){if(T!==L){if(L)t.frontFace(t.CW);else t.frontFace(t.CCW);T=L}}function ut(L){if(L!==0){if(ot(t.CULL_FACE),L!==P)if(L===1)t.cullFace(t.BACK);else if(L===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Rt(t.CULL_FACE);P=L}function Ct(L){if(L!==B){if(Z)t.lineWidth(L);B=L}}function bt(L,st,K){if(L){if(ot(t.POLYGON_OFFSET_FILL),X!==st||q!==K)t.polygonOffset(st,K),X=st,q=K}else Rt(t.POLYGON_OFFSET_FILL)}function Pt(L){if(L)ot(t.SCISSOR_TEST);else Rt(t.SCISSOR_TEST)}function w(L){if(L===void 0)L=t.TEXTURE0+tt-1;if(lt!==L)t.activeTexture(L),lt=L}function v(L,st,K){if(K===void 0)if(lt===null)K=t.TEXTURE0+tt-1;else K=lt;let j=dt[K];if(j===void 0)j={type:void 0,texture:void 0},dt[K]=j;if(j.type!==L||j.texture!==st){if(lt!==K)t.activeTexture(K),lt=K;t.bindTexture(L,st||wt[L]),j.type=L,j.texture=st}}function F(){let L=dt[lt];if(L!==void 0&&L.type!==void 0)t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function Y(){try{t.compressedTexImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{t.compressedTexImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{t.texSubImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{t.texSubImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{t.texStorage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{t.texStorage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{t.texImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ht(){try{t.texImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){if(J.equals(L)===!1)t.scissor(L.x,L.y,L.z,L.w),J.copy(L)}function _t(L){if(nt.equals(L)===!1)t.viewport(L.x,L.y,L.z,L.w),nt.copy(L)}function Nt(L,st){let K=d.get(st);if(K===void 0)K=new WeakMap,d.set(st,K);let j=K.get(L);if(j===void 0)j=t.getUniformBlockIndex(st,L.name),K.set(L,j)}function Wt(L,st){let j=d.get(st).get(L);if(u.get(st)!==j)t.uniformBlockBinding(st,j,L.__bindingPointIndex),u.set(st,j)}function se(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),h.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},lt=null,dt={},f={},g=new WeakMap,x=[],b=null,M=!1,m=null,_=null,A=null,E=null,C=null,H=null,R=null,I=new Vt(0,0,0),G=0,S=!1,T=null,P=null,B=null,X=null,q=null,J.set(0,0,t.canvas.width,t.canvas.height),nt.set(0,0,t.canvas.width,t.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:ot,disable:Rt,bindFramebuffer:Zt,drawBuffers:Gt,useProgram:Xt,setBlending:ce,setMaterial:Tt,setFlipSided:Dt,setCullFace:ut,setLineWidth:Ct,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:w,bindTexture:v,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:gt,texImage3D:Ht,updateUBOMapping:Nt,uniformBlockBinding:Wt,texStorage2D:It,texStorage3D:it,texSubImage2D:V,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:ct,scissor:Lt,viewport:_t,reset:se}}function Gr(t,n,s,r){let a=Au(r);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function Au(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function Ru(t,n,s,r,a,o,h){let c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Jt,p=new WeakMap,f,g=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function b(w,v){return x?new OffscreenCanvas(w,v):Ni("canvas")}function M(w,v,F){let Y=1,Q=Pt(w);if(Q.width>F||Q.height>F)Y=F/Math.max(Q.width,Q.height);if(Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let V=Math.floor(Y*Q.width),xt=Math.floor(Y*Q.height);if(f===void 0)f=b(V,xt);let at=v?b(V,xt):f;return at.width=V,at.height=xt,at.getContext("2d").drawImage(w,0,0,V,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+V+"x"+xt+")."),at}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return w}return w}function m(w){return w.generateMipmaps}function _(w){t.generateMipmap(w)}function A(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(w,v,F,Y,Q=!1){if(w!==null){if(t[w]!==void 0)return t[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let V=v;if(v===t.RED){if(F===t.FLOAT)V=t.R32F;if(F===t.HALF_FLOAT)V=t.R16F;if(F===t.UNSIGNED_BYTE)V=t.R8}if(v===t.RED_INTEGER){if(F===t.UNSIGNED_BYTE)V=t.R8UI;if(F===t.UNSIGNED_SHORT)V=t.R16UI;if(F===t.UNSIGNED_INT)V=t.R32UI;if(F===t.BYTE)V=t.R8I;if(F===t.SHORT)V=t.R16I;if(F===t.INT)V=t.R32I}if(v===t.RG){if(F===t.FLOAT)V=t.RG32F;if(F===t.HALF_FLOAT)V=t.RG16F;if(F===t.UNSIGNED_BYTE)V=t.RG8}if(v===t.RG_INTEGER){if(F===t.UNSIGNED_BYTE)V=t.RG8UI;if(F===t.UNSIGNED_SHORT)V=t.RG16UI;if(F===t.UNSIGNED_INT)V=t.RG32UI;if(F===t.BYTE)V=t.RG8I;if(F===t.SHORT)V=t.RG16I;if(F===t.INT)V=t.RG32I}if(v===t.RGB_INTEGER){if(F===t.UNSIGNED_BYTE)V=t.RGB8UI;if(F===t.UNSIGNED_SHORT)V=t.RGB16UI;if(F===t.UNSIGNED_INT)V=t.RGB32UI;if(F===t.BYTE)V=t.RGB8I;if(F===t.SHORT)V=t.RGB16I;if(F===t.INT)V=t.RGB32I}if(v===t.RGBA_INTEGER){if(F===t.UNSIGNED_BYTE)V=t.RGBA8UI;if(F===t.UNSIGNED_SHORT)V=t.RGBA16UI;if(F===t.UNSIGNED_INT)V=t.RGBA32UI;if(F===t.BYTE)V=t.RGBA8I;if(F===t.SHORT)V=t.RGBA16I;if(F===t.INT)V=t.RGBA32I}if(v===t.RGB){if(F===t.UNSIGNED_INT_5_9_9_9_REV)V=t.RGB9_E5}if(v===t.RGBA){let xt=Q?"linear":qt.getTransfer(Y);if(F===t.FLOAT)V=t.RGBA32F;if(F===t.HALF_FLOAT)V=t.RGBA16F;if(F===t.UNSIGNED_BYTE)V=xt==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(F===t.UNSIGNED_SHORT_4_4_4_4)V=t.RGBA4;if(F===t.UNSIGNED_SHORT_5_5_5_1)V=t.RGB5_A1}if(V===t.R16F||V===t.R32F||V===t.RG16F||V===t.RG32F||V===t.RGBA16F||V===t.RGBA32F)n.get("EXT_color_buffer_float");return V}function C(w,v){let F;if(w){if(v===null||v===1014||v===1020)F=t.DEPTH24_STENCIL8;else if(v===1015)F=t.DEPTH32F_STENCIL8;else if(v===1012)F=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===1014||v===1020)F=t.DEPTH_COMPONENT24;else if(v===1015)F=t.DEPTH_COMPONENT32F;else if(v===1012)F=t.DEPTH_COMPONENT16;return F}function H(w,v){if(m(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006)return Math.log2(Math.max(v.width,v.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return v.mipmaps.length;else return 1}function R(w){let v=w.target;if(v.removeEventListener("dispose",R),G(v),v.isVideoTexture)p.delete(v)}function I(w){let v=w.target;v.removeEventListener("dispose",I),T(v)}function G(w){let v=r.get(w);if(v.__webglInit===void 0)return;let F=w.source,Y=g.get(F);if(Y){let Q=Y[v.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)S(w);if(Object.keys(Y).length===0)g.delete(F)}r.remove(w)}function S(w){let v=r.get(w);t.deleteTexture(v.__webglTexture);let F=w.source,Y=g.get(F);delete Y[v.__cacheKey],h.memory.textures--}function T(w){let v=r.get(w);if(w.depthTexture)w.depthTexture.dispose(),r.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)t.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else t.deleteFramebuffer(v.__webglFramebuffer[Y]);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)t.deleteFramebuffer(v.__webglFramebuffer[Y]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)t.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)if(v.__webglColorRenderbuffer[Y])t.deleteRenderbuffer(v.__webglColorRenderbuffer[Y])}if(v.__webglDepthRenderbuffer)t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=w.textures;for(let Y=0,Q=F.length;Y<Q;Y++){let V=r.get(F[Y]);if(V.__webglTexture)t.deleteTexture(V.__webglTexture),h.memory.textures--;r.remove(F[Y])}r.remove(w)}let P=0;function B(){P=0}function X(){let w=P;if(w>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+a.maxTextures);return P+=1,w}function q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function tt(w,v){let F=r.get(w);if(w.isVideoTexture)Ct(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(F,w,v);return}}s.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+v)}function Z(w,v){let F=r.get(w);if(w.version>0&&F.__version!==w.version){nt(F,w,v);return}s.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+v)}function et(w,v){let F=r.get(w);if(w.version>0&&F.__version!==w.version){nt(F,w,v);return}s.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+v)}function W(w,v){let F=r.get(w);if(w.version>0&&F.__version!==w.version){St(F,w,v);return}s.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+v)}let lt={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},dt={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},At={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function Bt(w,v){if(v.type===1015&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===1006||v.magFilter===1007||v.magFilter===1005||v.magFilter===1008||v.minFilter===1006||v.minFilter===1007||v.minFilter===1005||v.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(w,t.TEXTURE_WRAP_S,lt[v.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,lt[v.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,lt[v.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,dt[v.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,At[v.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003)return;if(v.minFilter!==1005&&v.minFilter!==1008)return;if(v.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let F=n.get("EXT_texture_filter_anisotropic");t.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function J(w,v){let F=!1;if(w.__webglInit===void 0)w.__webglInit=!0,v.addEventListener("dispose",R);let Y=v.source,Q=g.get(Y);if(Q===void 0)Q={},g.set(Y,Q);let V=q(v);if(V!==w.__cacheKey){if(Q[V]===void 0)Q[V]={texture:t.createTexture(),usedTimes:0},h.memory.textures++,F=!0;Q[V].usedTimes++;let xt=Q[w.__cacheKey];if(xt!==void 0){if(Q[w.__cacheKey].usedTimes--,xt.usedTimes===0)S(v)}w.__cacheKey=V,w.__webglTexture=Q[V].texture}return F}function nt(w,v,F){let Y=t.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)Y=t.TEXTURE_2D_ARRAY;if(v.isData3DTexture)Y=t.TEXTURE_3D;let Q=J(w,v),V=v.source;s.bindTexture(Y,w.__webglTexture,t.TEXTURE0+F);let xt=r.get(V);if(V.version!==xt.__version||Q===!0){s.activeTexture(t.TEXTURE0+F);let at=qt.getPrimaries(qt.workingColorSpace),ct=v.colorSpace===""?null:qt.getPrimaries(v.colorSpace),It=v.colorSpace===""||at===ct?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let it=M(v.image,!1,a.maxTextureSize);it=bt(v,it);let gt=o.convert(v.format,v.colorSpace),Ht=o.convert(v.type),Lt=E(v.internalFormat,gt,Ht,v.colorSpace,v.isVideoTexture);Bt(Y,v);let _t,Nt=v.mipmaps,Wt=v.isVideoTexture!==!0,se=xt.__version===void 0||Q===!0,L=V.dataReady,st=H(v,it);if(v.isDepthTexture){if(Lt=C(v.format===1027,v.type),se)if(Wt)s.texStorage2D(t.TEXTURE_2D,1,Lt,it.width,it.height);else s.texImage2D(t.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Ht,null)}else if(v.isDataTexture)if(Nt.length>0){if(Wt&&se)s.texStorage2D(t.TEXTURE_2D,st,Lt,Nt[0].width,Nt[0].height);for(let K=0,j=Nt.length;K<j;K++)if(_t=Nt[K],Wt){if(L)s.texSubImage2D(t.TEXTURE_2D,K,0,0,_t.width,_t.height,gt,Ht,_t.data)}else s.texImage2D(t.TEXTURE_2D,K,Lt,_t.width,_t.height,0,gt,Ht,_t.data);v.generateMipmaps=!1}else if(Wt){if(se)s.texStorage2D(t.TEXTURE_2D,st,Lt,it.width,it.height);if(L)s.texSubImage2D(t.TEXTURE_2D,0,0,0,it.width,it.height,gt,Ht,it.data)}else s.texImage2D(t.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Ht,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(Wt&&se)s.texStorage3D(t.TEXTURE_2D_ARRAY,st,Lt,Nt[0].width,Nt[0].height,it.depth);for(let K=0,j=Nt.length;K<j;K++)if(_t=Nt[K],v.format!==1023)if(gt!==null)if(Wt){if(L)if(v.layerUpdates.size>0){let mt=Gr(_t.width,_t.height,v.format,v.type);for(let ft of v.layerUpdates){let zt=_t.data.subarray(ft*mt/_t.data.BYTES_PER_ELEMENT,(ft+1)*mt/_t.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,ft,_t.width,_t.height,1,gt,zt)}v.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,Lt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Wt){if(L)s.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,it.depth,gt,Ht,_t.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,K,Lt,_t.width,_t.height,it.depth,0,gt,Ht,_t.data)}else{if(Wt&&se)s.texStorage2D(t.TEXTURE_2D,st,Lt,Nt[0].width,Nt[0].height);for(let K=0,j=Nt.length;K<j;K++)if(_t=Nt[K],v.format!==1023)if(gt!==null)if(Wt){if(L)s.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,_t.width,_t.height,gt,_t.data)}else s.compressedTexImage2D(t.TEXTURE_2D,K,Lt,_t.width,_t.height,0,_t.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Wt){if(L)s.texSubImage2D(t.TEXTURE_2D,K,0,0,_t.width,_t.height,gt,Ht,_t.data)}else s.texImage2D(t.TEXTURE_2D,K,Lt,_t.width,_t.height,0,gt,Ht,_t.data)}else if(v.isDataArrayTexture)if(Wt){if(se)s.texStorage3D(t.TEXTURE_2D_ARRAY,st,Lt,it.width,it.height,it.depth);if(L)if(v.layerUpdates.size>0){let K=Gr(it.width,it.height,v.format,v.type);for(let j of v.layerUpdates){let mt=it.data.subarray(j*K/it.data.BYTES_PER_ELEMENT,(j+1)*K/it.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,gt,Ht,mt)}v.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Ht,it.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,Lt,it.width,it.height,it.depth,0,gt,Ht,it.data);else if(v.isData3DTexture)if(Wt){if(se)s.texStorage3D(t.TEXTURE_3D,st,Lt,it.width,it.height,it.depth);if(L)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Ht,it.data)}else s.texImage3D(t.TEXTURE_3D,0,Lt,it.width,it.height,it.depth,0,gt,Ht,it.data);else if(v.isFramebufferTexture){if(se)if(Wt)s.texStorage2D(t.TEXTURE_2D,st,Lt,it.width,it.height);else{let K=it.width,j=it.height;for(let mt=0;mt<st;mt++)s.texImage2D(t.TEXTURE_2D,mt,Lt,K,j,0,gt,Ht,null),K>>=1,j>>=1}}else if(Nt.length>0){if(Wt&&se){let K=Pt(Nt[0]);s.texStorage2D(t.TEXTURE_2D,st,Lt,K.width,K.height)}for(let K=0,j=Nt.length;K<j;K++)if(_t=Nt[K],Wt){if(L)s.texSubImage2D(t.TEXTURE_2D,K,0,0,gt,Ht,_t)}else s.texImage2D(t.TEXTURE_2D,K,Lt,gt,Ht,_t);v.generateMipmaps=!1}else if(Wt){if(se){let K=Pt(it);s.texStorage2D(t.TEXTURE_2D,st,Lt,K.width,K.height)}if(L)s.texSubImage2D(t.TEXTURE_2D,0,0,0,gt,Ht,it)}else s.texImage2D(t.TEXTURE_2D,0,Lt,gt,Ht,it);if(m(v))_(Y);if(xt.__version=V.version,v.onUpdate)v.onUpdate(v)}w.__version=v.version}function St(w,v,F){if(v.image.length!==6)return;let Y=J(w,v),Q=v.source;s.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+F);let V=r.get(Q);if(Q.version!==V.__version||Y===!0){s.activeTexture(t.TEXTURE0+F);let xt=qt.getPrimaries(qt.workingColorSpace),at=v.colorSpace===""?null:qt.getPrimaries(v.colorSpace),ct=v.colorSpace===""||xt===at?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let It=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let j=0;j<6;j++){if(!It&&!it)gt[j]=M(v.image[j],!0,a.maxCubemapSize);else gt[j]=it?v.image[j].image:v.image[j];gt[j]=bt(v,gt[j])}let Ht=gt[0],Lt=o.convert(v.format,v.colorSpace),_t=o.convert(v.type),Nt=E(v.internalFormat,Lt,_t,v.colorSpace),Wt=v.isVideoTexture!==!0,se=V.__version===void 0||Y===!0,L=Q.dataReady,st=H(v,Ht);Bt(t.TEXTURE_CUBE_MAP,v);let K;if(It){if(Wt&&se)s.texStorage2D(t.TEXTURE_CUBE_MAP,st,Nt,Ht.width,Ht.height);for(let j=0;j<6;j++){K=gt[j].mipmaps;for(let mt=0;mt<K.length;mt++){let ft=K[mt];if(v.format!==1023)if(Lt!==null)if(Wt){if(L)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,ft.width,ft.height,Lt,ft.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Nt,ft.width,ft.height,0,ft.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Wt){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,ft.width,ft.height,Lt,_t,ft.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Nt,ft.width,ft.height,0,Lt,_t,ft.data)}}}else{if(K=v.mipmaps,Wt&&se){if(K.length>0)st++;let j=Pt(gt[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,st,Nt,j.width,j.height)}for(let j=0;j<6;j++)if(it){if(Wt){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt[j].width,gt[j].height,Lt,_t,gt[j].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Nt,gt[j].width,gt[j].height,0,Lt,_t,gt[j].data);for(let mt=0;mt<K.length;mt++){let zt=K[mt].image[j].image;if(Wt){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,zt.width,zt.height,Lt,_t,zt.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Nt,zt.width,zt.height,0,Lt,_t,zt.data)}}else{if(Wt){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt,_t,gt[j])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Nt,Lt,_t,gt[j]);for(let mt=0;mt<K.length;mt++){let ft=K[mt];if(Wt){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,Lt,_t,ft.image[j])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Nt,Lt,_t,ft.image[j])}}}if(m(v))_(t.TEXTURE_CUBE_MAP);if(V.__version=Q.version,v.onUpdate)v.onUpdate(v)}w.__version=v.version}function wt(w,v,F,Y,Q,V){let xt=o.convert(F.format,F.colorSpace),at=o.convert(F.type),ct=E(F.internalFormat,xt,at,F.colorSpace),It=r.get(v),it=r.get(F);if(it.__renderTarget=v,!It.__hasExternalTextures){let gt=Math.max(1,v.width>>V),Ht=Math.max(1,v.height>>V);if(Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY)s.texImage3D(Q,V,ct,gt,Ht,v.depth,0,xt,at,null);else s.texImage2D(Q,V,ct,gt,Ht,0,xt,at,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,w),ut(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,Q,it.__webglTexture,0,Dt(v));else if(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,Y,Q,it.__webglTexture,V);s.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(w,v,F){if(t.bindRenderbuffer(t.RENDERBUFFER,w),v.depthBuffer){let Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,V=C(v.stencilBuffer,Q),xt=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=Dt(v);if(ut(v))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,at,V,v.width,v.height);else if(F)t.renderbufferStorageMultisample(t.RENDERBUFFER,at,V,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,V,v.width,v.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,w)}else{let Y=v.textures;for(let Q=0;Q<Y.length;Q++){let V=Y[Q],xt=o.convert(V.format,V.colorSpace),at=o.convert(V.type),ct=E(V.internalFormat,xt,at,V.colorSpace),It=Dt(v);if(F&&ut(v)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,It,ct,v.width,v.height);else if(ut(v))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,It,ct,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,ct,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Rt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=r.get(v.depthTexture);if(Y.__renderTarget=v,!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0;tt(v.depthTexture,0);let Q=Y.__webglTexture,V=Dt(v);if(v.depthTexture.format===1026)if(ut(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0);else if(v.depthTexture.format===1027)if(ut(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0);else throw Error("Unknown depthTexture format")}function Zt(w){let v=r.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(Y){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw Error("target.depthTexture not supported in Cube render targets");Rt(v.__webglFramebuffer,w)}else if(F){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(s.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=t.createRenderbuffer(),ot(v.__webglDepthbuffer[Y],w,!1);else{let Q=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,V=v.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,V),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,V)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),ot(v.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,Q)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(w,v,F){let Y=r.get(w);if(v!==void 0)wt(Y.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(F!==void 0)Zt(w)}function Xt(w){let v=w.texture,F=r.get(w),Y=r.get(v);w.addEventListener("dispose",I);let Q=w.textures,V=w.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(!xt){if(Y.__webglTexture===void 0)Y.__webglTexture=t.createTexture();Y.__version=v.version,h.memory.textures++}if(V){F.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[at]=[];for(let ct=0;ct<v.mipmaps.length;ct++)F.__webglFramebuffer[at][ct]=t.createFramebuffer()}else F.__webglFramebuffer[at]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)F.__webglFramebuffer[at]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(xt)for(let at=0,ct=Q.length;at<ct;at++){let It=r.get(Q[at]);if(It.__webglTexture===void 0)It.__webglTexture=t.createTexture(),h.memory.textures++}if(w.samples>0&&ut(w)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){let ct=Q[at];F.__webglColorRenderbuffer[at]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[at]);let It=o.convert(ct.format,ct.colorSpace),it=o.convert(ct.type),gt=E(ct.internalFormat,It,it,ct.colorSpace,w.isXRRenderTarget===!0),Ht=Dt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ht,gt,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,F.__webglColorRenderbuffer[at])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)F.__webglDepthRenderbuffer=t.createRenderbuffer(),ot(F.__webglDepthRenderbuffer,w,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(V){s.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(t.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)wt(F.__webglFramebuffer[at][ct],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else wt(F.__webglFramebuffer[at],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);if(m(v))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(xt){for(let at=0,ct=Q.length;at<ct;at++){let It=Q[at],it=r.get(It);if(s.bindTexture(t.TEXTURE_2D,it.__webglTexture),Bt(t.TEXTURE_2D,It),wt(F.__webglFramebuffer,w,It,t.COLOR_ATTACHMENT0+at,t.TEXTURE_2D,0),m(It))_(t.TEXTURE_2D)}s.unbindTexture()}else{let at=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)at=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(at,Y.__webglTexture),Bt(at,v),v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)wt(F.__webglFramebuffer[ct],w,v,t.COLOR_ATTACHMENT0,at,ct);else wt(F.__webglFramebuffer,w,v,t.COLOR_ATTACHMENT0,at,0);if(m(v))_(at);s.unbindTexture()}if(w.depthBuffer)Zt(w)}function le(w){let v=w.textures;for(let F=0,Y=v.length;F<Y;F++){let Q=v[F];if(m(Q)){let V=A(w),xt=r.get(Q).__webglTexture;s.bindTexture(V,xt),_(V),s.unbindTexture()}}}let D=[],ce=[];function Tt(w){if(w.samples>0){if(ut(w)===!1){let{textures:v,width:F,height:Y}=w,Q=t.COLOR_BUFFER_BIT,V=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=r.get(w),at=v.length>1;if(at)for(let ct=0;ct<v.length;ct++)s.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(w.resolveDepthBuffer){if(w.depthBuffer)Q|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)Q|=t.STENCIL_BUFFER_BIT}if(at){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[ct]);let It=r.get(v[ct]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,It,0)}if(t.blitFramebuffer(0,0,F,Y,0,0,F,Y,Q,t.NEAREST),u===!0){if(D.length=0,ce.length=0,D.push(t.COLOR_ATTACHMENT0+ct),w.depthBuffer&&w.resolveDepthBuffer===!1)D.push(V),ce.push(V),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ce);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,D)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),at)for(let ct=0;ct<v.length;ct++){s.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,xt.__webglColorRenderbuffer[ct]);let It=r.get(v[ct]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,It,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&u){let v=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Dt(w){return Math.min(a.maxSamples,w.samples)}function ut(w){let v=r.get(w);return w.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(w){let v=h.render.frame;if(p.get(w)!==v)p.set(w,v),w.update()}function bt(w,v){let{colorSpace:F,format:Y,type:Q}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return v;if(F!=="srgb-linear"&&F!=="")if(qt.getTransfer(F)==="srgb"){if(Y!==1023||Q!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",F);return v}function Pt(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)d.width=w.naturalWidth||w.width,d.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)d.width=w.displayWidth,d.height=w.displayHeight;else d.width=w.width,d.height=w.height;return d}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.setTexture2D=tt,this.setTexture2DArray=Z,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=Gt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ut}function Cu(t,n){function s(r,a=""){let o,h=qt.getTransfer(a);if(r===1009)return t.UNSIGNED_BYTE;if(r===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===1012)return t.UNSIGNED_SHORT;if(r===1013)return t.INT;if(r===1014)return t.UNSIGNED_INT;if(r===1015)return t.FLOAT;if(r===1016)return t.HALF_FLOAT;if(r===1021)return t.ALPHA;if(r===1022)return t.RGB;if(r===1023)return t.RGBA;if(r===1024)return t.LUMINANCE;if(r===1025)return t.LUMINANCE_ALPHA;if(r===1026)return t.DEPTH_COMPONENT;if(r===1027)return t.DEPTH_STENCIL;if(r===1028)return t.RED;if(r===1029)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===1031)return t.RG_INTEGER;if(r===1033)return t.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(h==="srgb")if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===33776)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===33776)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===35840)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(r===36196||r===37492)return h==="srgb"?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===37496)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(r===37808)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(r===36492)return h==="srgb"?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(r===36492)return o.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(r===1020)return t.UNSIGNED_INT_24_8;return t[r]!==void 0?t[r]:null}return{convert:s}}class _a extends Ee{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class cn extends ue{constructor(){super();this.isGroup=!0,this.type="Group"}}var Iu={type:"move"};class Ui{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let r=null,a=null,o=null,h=this._targetRay,c=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let b of t.hand.values()){let M=n.getJointPose(b,s),m=this._getHandJoint(u,b);if(M!==null)m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius;m.visible=M!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=d.position.distanceTo(p.position),g=0.02,x=0.005;if(u.inputState.pinching&&f>g+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&f<=g-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(c!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity);else c.hasLinearVelocity=!1;if(a.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity);else c.hasAngularVelocity=!1}}if(h!==null){if(r=n.getPose(t.targetRaySpace,s),r===null&&a!==null)r=a;if(r!==null){if(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity);else h.hasLinearVelocity=!1;if(r.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity);else h.hasAngularVelocity=!1;this.dispatchEvent(Iu)}}}if(h!==null)h.visible=r!==null;if(c!==null)c.visible=a!==null;if(u!==null)u.visible=o!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new cn;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var Pu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lu=`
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

}`;class xa{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let r=new ve,a=t.properties.get(r);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=r}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new Qe({vertexShader:Pu,fragmentShader:Lu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new re(new Wn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class va extends Mn{constructor(t,n){super();let s=this,r=null,a=1,o=null,h="local-floor",c=1,u=null,d=null,p=null,f=null,g=null,x=null,b=new xa,M=n.getContextAttributes(),m=null,_=null,A=[],E=[],C=new Jt,H=null,R=new Ee;R.viewport=new oe;let I=new Ee;I.viewport=new oe;let G=[R,I],S=new _a,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=A[J];if(nt===void 0)nt=new Ui,A[J]=nt;return nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=A[J];if(nt===void 0)nt=new Ui,A[J]=nt;return nt.getGripSpace()},this.getHand=function(J){let nt=A[J];if(nt===void 0)nt=new Ui,A[J]=nt;return nt.getHandSpace()};function B(J){let nt=E.indexOf(J.inputSource);if(nt===-1)return;let St=A[nt];if(St!==void 0)St.update(J.inputSource,J.frame,u||o),St.dispatchEvent({type:J.type,data:J.inputSource})}function X(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",q);for(let J=0;J<A.length;J++){let nt=E[J];if(nt===null)continue;E[J]=null,A[J].disconnect(nt)}T=null,P=null,b.reset(),t.setRenderTarget(m),g=null,f=null,p=null,r=null,_=null,Bt.stop(),s.isPresenting=!1,t.setPixelRatio(H),t.setSize(C.width,C.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(a=J,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(h=J,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",X),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0)await n.makeXRCompatible();if(H=t.getPixelRatio(),t.getSize(C),r.renderState.layers===void 0){let nt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,n,nt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new hn(g.framebufferWidth,g.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let nt=null,St=null,wt=null;if(M.depth)wt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,nt=M.stencil?1027:1026,St=M.stencil?1020:1014;let ot={colorFormat:n.RGBA8,depthFormat:wt,scaleFactor:a};p=new XRWebGLBinding(r,n),f=p.createProjectionLayer(ot),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new hn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Ns(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(h),Bt.setContext(r),Bt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function q(J){for(let nt=0;nt<J.removed.length;nt++){let St=J.removed[nt],wt=E.indexOf(St);if(wt>=0)E[wt]=null,A[wt].disconnect(St)}for(let nt=0;nt<J.added.length;nt++){let St=J.added[nt],wt=E.indexOf(St);if(wt===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=E.length){E.push(St),wt=Rt;break}else if(E[Rt]===null){E[Rt]=St,wt=Rt;break}if(wt===-1)break}let ot=A[wt];if(ot)ot.connect(St)}}let tt=new O,Z=new O;function et(J,nt,St){tt.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(St.matrixWorld);let wt=tt.distanceTo(Z),ot=nt.projectionMatrix.elements,Rt=St.projectionMatrix.elements,Zt=ot[14]/(ot[10]-1),Gt=ot[14]/(ot[10]+1),Xt=(ot[9]+1)/ot[5],le=(ot[9]-1)/ot[5],D=(ot[8]-1)/ot[0],ce=(Rt[8]+1)/Rt[0],Tt=Zt*D,Dt=Zt*ce,ut=wt/(-D+ce),Ct=ut*-D;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ct),J.translateZ(ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ot[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let bt=Zt+ut,Pt=Gt+ut,w=Tt-Ct,v=Dt+(wt-Ct),F=Xt*Gt/Pt*bt,Y=le*Gt/Pt*bt;J.projectionMatrix.makePerspective(w,v,F,Y,bt,Pt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function W(J,nt){if(nt===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let{near:nt,far:St}=J;if(b.texture!==null){if(b.depthNear>0)nt=b.depthNear;if(b.depthFar>0)St=b.depthFar}if(S.near=I.near=R.near=nt,S.far=I.far=R.far=St,T!==S.near||P!==S.far)r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,P=S.far;R.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,S.layers.mask=R.layers.mask|I.layers.mask;let wt=J.parent,ot=S.cameras;W(S,wt);for(let Rt=0;Rt<ot.length;Rt++)W(ot[Rt],wt);if(ot.length===2)et(S,R,I);else S.projectionMatrix.copy(R.projectionMatrix);lt(J,S,wt)};function lt(J,nt,St){if(St===null)J.matrix.copy(nt.matrixWorld);else J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=vs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return S},this.getFoveation=function(){if(f===null&&g===null)return;return c},this.setFoveation=function(J){if(c=J,f!==null)f.fixedFoveation=J;if(g!==null&&g.fixedFoveation!==void 0)g.fixedFoveation=J},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let dt=null;function At(J,nt){if(d=nt.getViewerPose(u||o),x=nt,d!==null){let St=d.views;if(g!==null)t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_);let wt=!1;if(St.length!==S.cameras.length)S.cameras.length=0,wt=!0;for(let Rt=0;Rt<St.length;Rt++){let Zt=St[Rt],Gt=null;if(g!==null)Gt=g.getViewport(Zt);else{let le=p.getViewSubImage(f,Zt);if(Gt=le.viewport,Rt===0)t.setRenderTargetTextures(_,le.colorTexture,f.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(_)}let Xt=G[Rt];if(Xt===void 0)Xt=new Ee,Xt.layers.enable(Rt),Xt.viewport=new oe,G[Rt]=Xt;if(Xt.matrix.fromArray(Zt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Zt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Rt===0)S.matrix.copy(Xt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale);if(wt===!0)S.cameras.push(Xt)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let Rt=p.getDepthInformation(St[0]);if(Rt&&Rt.isValid&&Rt.texture)b.init(t,Rt,r.renderState)}}for(let St=0;St<A.length;St++){let wt=E[St],ot=A[St];if(wt!==null&&ot!==void 0)ot.update(wt,nt,u||o)}if(dt)dt(J,nt);if(nt.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:nt});x=null}let Bt=new ra;Bt.setAnimationLoop(At),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}}var xn=new ke,Du=new ee;function Uu(t,n){function s(m,_){if(m.matrixAutoUpdate===!0)m.updateMatrix();_.value.copy(m.matrix)}function r(m,_){if(_.color.getRGB(m.fogColor.value,na(t)),_.isFog)m.fogNear.value=_.near,m.fogFar.value=_.far;else if(_.isFogExp2)m.fogDensity.value=_.density}function a(m,_,A,E,C){if(_.isMeshBasicMaterial)o(m,_);else if(_.isMeshLambertMaterial)o(m,_);else if(_.isMeshToonMaterial)o(m,_),f(m,_);else if(_.isMeshPhongMaterial)o(m,_),p(m,_);else if(_.isMeshStandardMaterial){if(o(m,_),g(m,_),_.isMeshPhysicalMaterial)x(m,_,C)}else if(_.isMeshMatcapMaterial)o(m,_),b(m,_);else if(_.isMeshDepthMaterial)o(m,_);else if(_.isMeshDistanceMaterial)o(m,_),M(m,_);else if(_.isMeshNormalMaterial)o(m,_);else if(_.isLineBasicMaterial){if(h(m,_),_.isLineDashedMaterial)c(m,_)}else if(_.isPointsMaterial)u(m,_,A,E);else if(_.isSpriteMaterial)d(m,_);else if(_.isShadowMaterial)m.color.value.copy(_.color),m.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function o(m,_){if(m.opacity.value=_.opacity,_.color)m.diffuse.value.copy(_.color);if(_.emissive)m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)m.map.value=_.map,s(_.map,m.mapTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,s(_.alphaMap,m.alphaMapTransform);if(_.bumpMap){if(m.bumpMap.value=_.bumpMap,s(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===1)m.bumpScale.value*=-1}if(_.normalMap){if(m.normalMap.value=_.normalMap,s(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===1)m.normalScale.value.negate()}if(_.displacementMap)m.displacementMap.value=_.displacementMap,s(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias;if(_.emissiveMap)m.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,m.emissiveMapTransform);if(_.specularMap)m.specularMap.value=_.specularMap,s(_.specularMap,m.specularMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest;let A=n.get(_),{envMap:E,envMapRotation:C}=A;if(E){if(m.envMap.value=E,xn.copy(C),xn.x*=-1,xn.y*=-1,xn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)xn.y*=-1,xn.z*=-1;m.envMapRotation.value.setFromMatrix4(Du.makeRotationFromEuler(xn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio}if(_.lightMap)m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,m.lightMapTransform);if(_.aoMap)m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,m.aoMapTransform)}function h(m,_){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map)m.map.value=_.map,s(_.map,m.mapTransform)}function c(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function u(m,_,A,E){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*A,m.scale.value=E*0.5,_.map)m.map.value=_.map,s(_.map,m.uvTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,s(_.alphaMap,m.alphaMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest}function d(m,_){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map)m.map.value=_.map,s(_.map,m.mapTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,s(_.alphaMap,m.alphaMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest}function p(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,0.0001)}function f(m,_){if(_.gradientMap)m.gradientMap.value=_.gradientMap}function g(m,_){if(m.metalness.value=_.metalness,_.metalnessMap)m.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=_.roughness,_.roughnessMap)m.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,m.roughnessMapTransform);if(_.envMap)m.envMapIntensity.value=_.envMapIntensity}function x(m,_,A){if(m.ior.value=_.ior,_.sheen>0){if(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)m.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,m.sheenColorMapTransform);if(_.sheenRoughnessMap)m.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)m.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,m.clearcoatMapTransform);if(_.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(m.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)m.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)m.dispersion.value=_.dispersion;if(_.iridescence>0){if(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)m.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,m.iridescenceMapTransform);if(_.iridescenceThicknessMap)m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(_.transmission>0){if(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap)m.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=_.thickness,_.thicknessMap)m.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)m.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap)m.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,m.specularColorMapTransform);if(_.specularIntensityMap)m.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,m.specularIntensityMapTransform)}function b(m,_){if(_.matcap)m.matcap.value=_.matcap}function M(m,_){let A=n.get(_).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Nu(t,n,s,r){let a={},o={},h=[],c=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,E){let C=E.program;r.uniformBlockBinding(A,C)}function d(A,E){let C=a[A.id];if(C===void 0)b(A),C=p(A),a[A.id]=C,A.addEventListener("dispose",m);let H=E.program;r.updateUBOMapping(A,H);let R=n.render.frame;if(o[A.id]!==R)g(A),o[A.id]=R}function p(A){let E=f();A.__bindingPointIndex=E;let C=t.createBuffer(),{__size:H,usage:R}=A;return t.bindBuffer(t.UNIFORM_BUFFER,C),t.bufferData(t.UNIFORM_BUFFER,H,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,C),C}function f(){for(let A=0;A<c;A++)if(h.indexOf(A)===-1)return h.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let E=a[A.id],{uniforms:C,__cache:H}=A;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let R=0,I=C.length;R<I;R++){let G=Array.isArray(C[R])?C[R]:[C[R]];for(let S=0,T=G.length;S<T;S++){let P=G[S];if(x(P,R,S,H)===!0){let B=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],q=0;for(let tt=0;tt<X.length;tt++){let Z=X[tt],et=M(Z);if(typeof Z==="number"||typeof Z==="boolean")P.__data[0]=Z,t.bufferSubData(t.UNIFORM_BUFFER,B+q,P.__data);else if(Z.isMatrix3)P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0;else Z.toArray(P.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,B,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(A,E,C,H){let R=A.value,I=E+"_"+C;if(H[I]===void 0){if(typeof R==="number"||typeof R==="boolean")H[I]=R;else H[I]=R.clone();return!0}else{let G=H[I];if(typeof R==="number"||typeof R==="boolean"){if(G!==R)return H[I]=R,!0}else if(G.equals(R)===!1)return G.copy(R),!0}return!1}function b(A){let E=A.uniforms,C=0,H=16;for(let I=0,G=E.length;I<G;I++){let S=Array.isArray(E[I])?E[I]:[E[I]];for(let T=0,P=S.length;T<P;T++){let B=S[T],X=Array.isArray(B.value)?B.value:[B.value];for(let q=0,tt=X.length;q<tt;q++){let Z=X[q],et=M(Z),W=C%H,lt=W%et.boundary,dt=W+lt;if(C+=lt,dt!==0&&H-dt<et.storage)C+=H-dt;B.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=C,C+=et.storage}}}let R=C%H;if(R>0)C+=H-R;return A.__size=C,A.__cache={},this}function M(A){let E={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")E.boundary=4,E.storage=4;else if(A.isVector2)E.boundary=8,E.storage=8;else if(A.isVector3||A.isColor)E.boundary=16,E.storage=12;else if(A.isVector4)E.boundary=16,E.storage=16;else if(A.isMatrix3)E.boundary=48,E.storage=48;else if(A.isMatrix4)E.boundary=64,E.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return E}function m(A){let E=A.target;E.removeEventListener("dispose",m);let C=h.indexOf(E.__bindingPointIndex);h.splice(C,1),t.deleteBuffer(a[E.id]),delete a[E.id],delete o[E.id]}function _(){for(let A in a)t.deleteBuffer(a[A]);h=[],a={},o={}}return{bind:u,update:d,dispose:_}}class Fs{constructor(t={}){let{canvas:n=Ba(),context:s=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:h=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=s.getContextAttributes().alpha}else g=o;let x=new Uint32Array(4),b=new Int32Array(4),M=null,m=null,_=[],A=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let E=this,C=!1,H=0,R=0,I=null,G=-1,S=null,T=new oe,P=new oe,B=null,X=new Vt(0),q=0,{width:tt,height:Z}=n,et=1,W=null,lt=null,dt=new oe(0,0,tt,Z),At=new oe(0,0,tt,Z),Bt=!1,J=new Fi,nt=!1,St=!1,wt=new ee,ot=new ee,Rt=new O,Zt=new oe,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function le(){return I===null?et:1}let D=s;function ce(y,N){return n.getContext(y,N)}try{let y={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",j,!1),n.addEventListener("webglcontextcreationerror",mt,!1),D===null){if(D=ce("webgl2",y),D===null)if(ce("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Tt,Dt,ut,Ct,bt,Pt,w,v,F,Y,Q,V,xt,at,ct,It,it,gt,Ht,Lt,_t,Nt,Wt,se;function L(){if(Tt=new Kc(D),Tt.init(),Nt=new Cu(D,Tt),Dt=new Xc(D,Tt,t,Nt),ut=new wu(D,Tt),Dt.reverseDepthBuffer&&f)ut.buffers.depth.setReversed(!0);Ct=new th(D),bt=new fu,Pt=new Ru(D,Tt,ut,bt,Dt,Nt,Ct),w=new Yc(E),v=new $c(E),F=new ao(D),Wt=new Wc(D,F),Y=new Qc(D,F,Ct,Wt),Q=new nh(D,Y,F,Ct),Ht=new eh(D,Dt,Pt),It=new qc(bt),V=new du(E,w,v,Tt,Dt,Wt,It),xt=new Uu(E,bt),at=new mu,ct=new Mu(Tt),gt=new Gc(E,w,v,ut,Q,g,c),it=new Eu(E,Q,Dt),se=new Nu(D,Ct,Dt,ut),Lt=new Vc(D,Tt,Ct),_t=new jc(D,Tt,Ct),Ct.programs=V.programs,E.capabilities=Dt,E.extensions=Tt,E.properties=bt,E.renderLists=at,E.shadowMap=it,E.state=ut,E.info=Ct}L();let st=new va(E,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=Tt.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=Tt.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(y){if(y===void 0)return;et=y,this.setSize(tt,Z,!1)},this.getSize=function(y){return y.set(tt,Z)},this.setSize=function(y,N,z=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(tt=y,Z=N,n.width=Math.floor(y*et),n.height=Math.floor(N*et),z===!0)n.style.width=y+"px",n.style.height=N+"px";this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(tt*et,Z*et).floor()},this.setDrawingBufferSize=function(y,N,z){tt=y,Z=N,et=z,n.width=Math.floor(y*z),n.height=Math.floor(N*z),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(dt)},this.setViewport=function(y,N,z,k){if(y.isVector4)dt.set(y.x,y.y,y.z,y.w);else dt.set(y,N,z,k);ut.viewport(T.copy(dt).multiplyScalar(et).round())},this.getScissor=function(y){return y.copy(At)},this.setScissor=function(y,N,z,k){if(y.isVector4)At.set(y.x,y.y,y.z,y.w);else At.set(y,N,z,k);ut.scissor(P.copy(At).multiplyScalar(et).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(y){ut.setScissorTest(Bt=y)},this.setOpaqueSort=function(y){W=y},this.setTransparentSort=function(y){lt=y},this.getClearColor=function(y){return y.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(y=!0,N=!0,z=!0){let k=0;if(y){let U=!1;if(I!==null){let rt=I.texture.format;U=rt===1033||rt===1031||rt===1029}if(U){let rt=I.texture.type,pt=rt===1009||rt===1014||rt===1012||rt===1020||rt===1017||rt===1018,vt=gt.getClearColor(),yt=gt.getClearAlpha(),{r:Ut,g:Ft,b:Mt}=vt;if(pt)x[0]=Ut,x[1]=Ft,x[2]=Mt,x[3]=yt,D.clearBufferuiv(D.COLOR,0,x);else b[0]=Ut,b[1]=Ft,b[2]=Mt,b[3]=yt,D.clearBufferiv(D.COLOR,0,b)}else k|=D.COLOR_BUFFER_BIT}if(N)k|=D.DEPTH_BUFFER_BIT;if(z)k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",j,!1),n.removeEventListener("webglcontextcreationerror",mt,!1),at.dispose(),ct.dispose(),bt.dispose(),w.dispose(),v.dispose(),Q.dispose(),Wt.dispose(),se.dispose(),V.dispose(),st.dispose(),st.removeEventListener("sessionstart",Oe),st.removeEventListener("sessionend",qs),dn.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=Ct.autoReset,N=it.enabled,z=it.autoUpdate,k=it.needsUpdate,U=it.type;L(),Ct.autoReset=y,it.enabled=N,it.autoUpdate=z,it.needsUpdate=k,it.type=U}function mt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ft(y){let N=y.target;N.removeEventListener("dispose",ft),zt(N)}function zt(y){ae(y),bt.remove(y)}function ae(y){let N=bt.get(y).programs;if(N!==void 0){if(N.forEach(function(z){V.releaseProgram(z)}),y.isShaderMaterial)V.releaseShaderCache(y)}}this.renderBufferDirect=function(y,N,z,k,U,rt){if(N===null)N=Gt;let pt=U.isMesh&&U.matrixWorld.determinant()<0,vt=Ua(y,N,z,k,U);ut.setMaterial(k,pt);let yt=z.index,Ut=1;if(k.wireframe===!0){if(yt=Y.getWireframeAttribute(z),yt===void 0)return;Ut=2}let Ft=z.drawRange,Mt=z.attributes.position,Yt=Ft.start*Ut,te=(Ft.start+Ft.count)*Ut;if(rt!==null)Yt=Math.max(Yt,rt.start*Ut),te=Math.min(te,(rt.start+rt.count)*Ut);if(yt!==null)Yt=Math.max(Yt,0),te=Math.min(te,yt.count);else if(Mt!==void 0&&Mt!==null)Yt=Math.max(Yt,0),te=Math.min(te,Mt.count);let ne=te-Yt;if(ne<0||ne===1/0)return;Wt.setup(U,k,vt,z,yt);let Me,Kt=Lt;if(yt!==null)Me=F.get(yt),Kt=_t,Kt.setIndex(Me);if(U.isMesh)if(k.wireframe===!0)ut.setLineWidth(k.wireframeLinewidth*le()),Kt.setMode(D.LINES);else Kt.setMode(D.TRIANGLES);else if(U.isLine){let Et=k.linewidth;if(Et===void 0)Et=1;if(ut.setLineWidth(Et*le()),U.isLineSegments)Kt.setMode(D.LINES);else if(U.isLineLoop)Kt.setMode(D.LINE_LOOP);else Kt.setMode(D.LINE_STRIP)}else if(U.isPoints)Kt.setMode(D.POINTS);else if(U.isSprite)Kt.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Kt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(!Tt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Et,_multiDrawCounts:Xe,_multiDrawCount:Qt}=U,Le=yt?F.get(yt).bytesPerElement:1,Tn=bt.get(k).currentProgram.getUniforms();for(let we=0;we<Qt;we++)Tn.setValue(D,"_gl_DrawID",we),Kt.render(Et[we]/Le,Xe[we])}else Kt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)Kt.renderInstances(Yt,ne,U.count);else if(z.isInstancedBufferGeometry){let Et=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Xe=Math.min(z.instanceCount,Et);Kt.renderInstances(Yt,ne,Xe)}else Kt.render(Yt,ne)};function me(y,N,z){if(y.transparent===!0&&y.side===2&&y.forceSinglePass===!1)y.side=1,y.needsUpdate=!0,ci(y,N,z),y.side=0,y.needsUpdate=!0,ci(y,N,z),y.side=2;else ci(y,N,z)}this.compile=function(y,N,z=null){if(z===null)z=y;if(m=ct.get(z),m.init(N),A.push(m),z.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(m.pushLight(U),U.castShadow)m.pushShadow(U)}}),y!==z)y.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(m.pushLight(U),U.castShadow)m.pushShadow(U)}});m.setupLights();let k=new Set;return y.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let rt=U.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let vt=rt[pt];me(vt,z,U),k.add(vt)}else me(rt,z,U),k.add(rt)}),A.pop(),m=null,k},this.compileAsync=function(y,N,z=null){let k=this.compile(y,N,z);return new Promise((U)=>{function rt(){if(k.forEach(function(pt){if(bt.get(pt).currentProgram.isReady())k.delete(pt)}),k.size===0){U(y);return}setTimeout(rt,10)}if(Tt.get("KHR_parallel_shader_compile")!==null)rt();else setTimeout(rt,10)})};let $t=null;function Ve(y){if($t)$t(y)}function Oe(){dn.stop()}function qs(){dn.start()}let dn=new ra;if(dn.setAnimationLoop(Ve),typeof self<"u")dn.setContext(self);this.setAnimationLoop=function(y){$t=y,st.setAnimationLoop(y),y===null?dn.stop():dn.start()},st.addEventListener("sessionstart",Oe),st.addEventListener("sessionend",qs),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(st.enabled===!0&&st.isPresenting===!0){if(st.cameraAutoUpdate===!0)st.updateCamera(N);N=st.getCamera()}if(y.isScene===!0)y.onBeforeRender(E,y,N,I);if(m=ct.get(y,A.length),m.init(N),A.push(m),ot.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(ot),St=this.localClippingEnabled,nt=It.init(this.clippingPlanes,St),M=at.get(y,_.length),M.init(),_.push(M),st.enabled===!0&&st.isPresenting===!0){let rt=E.xr.getDepthSensingMesh();if(rt!==null)Wi(rt,N,-1/0,E.sortObjects)}if(Wi(y,N,0,E.sortObjects),M.finish(),E.sortObjects===!0)M.sort(W,lt);if(Xt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Xt)gt.addToRenderList(M,y);if(this.info.render.frame++,nt===!0)It.beginShadows();let z=m.state.shadowsArray;if(it.render(z,y,N),nt===!0)It.endShadows();if(this.info.autoReset===!0)this.info.reset();let k=M.opaque,U=M.transmissive;if(m.setupLights(),N.isArrayCamera){let rt=N.cameras;if(U.length>0)for(let pt=0,vt=rt.length;pt<vt;pt++){let yt=rt[pt];Zs(k,U,y,yt)}if(Xt)gt.render(y);for(let pt=0,vt=rt.length;pt<vt;pt++){let yt=rt[pt];Ys(M,y,yt,yt.viewport)}}else{if(U.length>0)Zs(k,U,y,N);if(Xt)gt.render(y);Ys(M,y,N)}if(I!==null)Pt.updateMultisampleRenderTarget(I),Pt.updateRenderTargetMipmap(I);if(y.isScene===!0)y.onAfterRender(E,y,N);if(Wt.resetDefaultState(),G=-1,S=null,A.pop(),A.length>0){if(m=A[A.length-1],nt===!0)It.setGlobalState(E.clippingPlanes,m.state.camera)}else m=null;if(_.pop(),_.length>0)M=_[_.length-1];else M=null};function Wi(y,N,z,k){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(N)}else if(y.isLight){if(m.pushLight(y),y.castShadow)m.pushShadow(y)}else if(y.isSprite){if(!y.frustumCulled||J.intersectsSprite(y)){if(k)Zt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ot);let pt=Q.update(y),vt=y.material;if(vt.visible)M.push(y,pt,vt,z,Zt.z,null)}}else if(y.isMesh||y.isLine||y.isPoints){if(!y.frustumCulled||J.intersectsObject(y)){let pt=Q.update(y),vt=y.material;if(k){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Zt.copy(y.boundingSphere.center)}else{if(pt.boundingSphere===null)pt.computeBoundingSphere();Zt.copy(pt.boundingSphere.center)}Zt.applyMatrix4(y.matrixWorld).applyMatrix4(ot)}if(Array.isArray(vt)){let yt=pt.groups;for(let Ut=0,Ft=yt.length;Ut<Ft;Ut++){let Mt=yt[Ut],Yt=vt[Mt.materialIndex];if(Yt&&Yt.visible)M.push(y,pt,Yt,z,Zt.z,Mt)}}else if(vt.visible)M.push(y,pt,vt,z,Zt.z,null)}}}let rt=y.children;for(let pt=0,vt=rt.length;pt<vt;pt++)Wi(rt[pt],N,z,k)}function Ys(y,N,z,k){let{opaque:U,transmissive:rt,transparent:pt}=y;if(m.setupLightsView(z),nt===!0)It.setGlobalState(E.clippingPlanes,z);if(k)ut.viewport(T.copy(k));if(U.length>0)li(U,N,z);if(rt.length>0)li(rt,N,z);if(pt.length>0)li(pt,N,z);ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Zs(y,N,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[k.id]===void 0)m.state.transmissionRenderTarget[k.id]=new hn(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace});let rt=m.state.transmissionRenderTarget[k.id],pt=k.viewport||T;rt.setSize(pt.z,pt.w);let vt=E.getRenderTarget();if(E.setRenderTarget(rt),E.getClearColor(X),q=E.getClearAlpha(),q<1)E.setClearColor(16777215,0.5);if(E.clear(),Xt)gt.render(z);let yt=E.toneMapping;E.toneMapping=0;let Ut=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(m.setupLightsView(k),nt===!0)It.setGlobalState(E.clippingPlanes,k);if(li(y,z,k),Pt.updateMultisampleRenderTarget(rt),Pt.updateRenderTargetMipmap(rt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Mt=0,Yt=N.length;Mt<Yt;Mt++){let te=N[Mt],{object:ne,geometry:Me,material:Kt,group:Et}=te;if(Kt.side===2&&ne.layers.test(k.layers)){let Xe=Kt.side;Kt.side=1,Kt.needsUpdate=!0,Js(ne,z,k,Me,Kt,Et),Kt.side=Xe,Kt.needsUpdate=!0,Ft=!0}}if(Ft===!0)Pt.updateMultisampleRenderTarget(rt),Pt.updateRenderTargetMipmap(rt)}if(E.setRenderTarget(vt),E.setClearColor(X,q),Ut!==void 0)k.viewport=Ut;E.toneMapping=yt}function li(y,N,z){let k=N.isScene===!0?N.overrideMaterial:null;for(let U=0,rt=y.length;U<rt;U++){let pt=y[U],{object:vt,geometry:yt}=pt,Ut=k===null?pt.material:k,Ft=pt.group;if(vt.layers.test(z.layers))Js(vt,N,z,yt,Ut,Ft)}}function Js(y,N,z,k,U,rt){if(y.onBeforeRender(E,N,z,k,U,rt),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),U.onBeforeRender(E,N,z,k,y,rt),U.transparent===!0&&U.side===2&&U.forceSinglePass===!1)U.side=1,U.needsUpdate=!0,E.renderBufferDirect(z,N,k,U,y,rt),U.side=0,U.needsUpdate=!0,E.renderBufferDirect(z,N,k,U,y,rt),U.side=2;else E.renderBufferDirect(z,N,k,U,y,rt);y.onAfterRender(E,N,z,k,U,rt)}function ci(y,N,z){if(N.isScene!==!0)N=Gt;let k=bt.get(y),U=m.state.lights,rt=m.state.shadowsArray,pt=U.state.version,vt=V.getParameters(y,U.state,rt,N,z),yt=V.getProgramCacheKey(vt),Ut=k.programs;if(k.environment=y.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(y.isMeshStandardMaterial?v:w).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ut===void 0)y.addEventListener("dispose",ft),Ut=new Map,k.programs=Ut;let Ft=Ut.get(yt);if(Ft!==void 0){if(k.currentProgram===Ft&&k.lightsStateVersion===pt)return Ks(y,vt),Ft}else vt.uniforms=V.getUniforms(y),y.onBeforeCompile(vt,E),Ft=V.acquireProgram(vt,yt),Ut.set(yt,Ft),k.uniforms=vt.uniforms;let Mt=k.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)Mt.clippingPlanes=It.uniform;if(Ks(y,vt),k.needsLights=Fa(y),k.lightsStateVersion=pt,k.needsLights)Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix;return k.currentProgram=Ft,k.uniformsList=null,Ft}function $s(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=si.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Ks(y,N){let z=bt.get(y);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Ua(y,N,z,k,U){if(N.isScene!==!0)N=Gt;Pt.resetTextureUnits();let rt=N.fog,pt=k.isMeshStandardMaterial?N.environment:null,vt=I===null?E.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:"srgb-linear",yt=(k.isMeshStandardMaterial?v:w).get(k.envMap||pt),Ut=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Mt=!!z.morphAttributes.position,Yt=!!z.morphAttributes.normal,te=!!z.morphAttributes.color,ne=0;if(k.toneMapped){if(I===null||I.isXRRenderTarget===!0)ne=E.toneMapping}let Me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Kt=Me!==void 0?Me.length:0,Et=bt.get(k),Xe=m.state.lights;if(nt===!0){if(St===!0||y!==S){let Ie=y===S&&k.id===G;It.setState(k,y,Ie)}}let Qt=!1;if(k.version===Et.__version){if(Et.needsLights&&Et.lightsStateVersion!==Xe.state.version)Qt=!0;else if(Et.outputColorSpace!==vt)Qt=!0;else if(U.isBatchedMesh&&Et.batching===!1)Qt=!0;else if(!U.isBatchedMesh&&Et.batching===!0)Qt=!0;else if(U.isBatchedMesh&&Et.batchingColor===!0&&U.colorTexture===null)Qt=!0;else if(U.isBatchedMesh&&Et.batchingColor===!1&&U.colorTexture!==null)Qt=!0;else if(U.isInstancedMesh&&Et.instancing===!1)Qt=!0;else if(!U.isInstancedMesh&&Et.instancing===!0)Qt=!0;else if(U.isSkinnedMesh&&Et.skinning===!1)Qt=!0;else if(!U.isSkinnedMesh&&Et.skinning===!0)Qt=!0;else if(U.isInstancedMesh&&Et.instancingColor===!0&&U.instanceColor===null)Qt=!0;else if(U.isInstancedMesh&&Et.instancingColor===!1&&U.instanceColor!==null)Qt=!0;else if(U.isInstancedMesh&&Et.instancingMorph===!0&&U.morphTexture===null)Qt=!0;else if(U.isInstancedMesh&&Et.instancingMorph===!1&&U.morphTexture!==null)Qt=!0;else if(Et.envMap!==yt)Qt=!0;else if(k.fog===!0&&Et.fog!==rt)Qt=!0;else if(Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==It.numPlanes||Et.numIntersection!==It.numIntersection))Qt=!0;else if(Et.vertexAlphas!==Ut)Qt=!0;else if(Et.vertexTangents!==Ft)Qt=!0;else if(Et.morphTargets!==Mt)Qt=!0;else if(Et.morphNormals!==Yt)Qt=!0;else if(Et.morphColors!==te)Qt=!0;else if(Et.toneMapping!==ne)Qt=!0;else if(Et.morphTargetsCount!==Kt)Qt=!0}else Qt=!0,Et.__version=k.version;let Le=Et.currentProgram;if(Qt===!0)Le=ci(k,N,U);let Tn=!1,we=!1,Yn=!1,ie=Le.getUniforms(),Be=Et.uniforms;if(ut.useProgram(Le.program))Tn=!0,we=!0,Yn=!0;if(k.id!==G)G=k.id,we=!0;if(Tn||S!==y){if(ut.buffers.depth.getReversed())wt.copy(y.projectionMatrix),ka(wt),Ha(wt),ie.setValue(D,"projectionMatrix",wt);else ie.setValue(D,"projectionMatrix",y.projectionMatrix);ie.setValue(D,"viewMatrix",y.matrixWorldInverse);let je=ie.map.cameraPosition;if(je!==void 0)je.setValue(D,Rt.setFromMatrixPosition(y.matrixWorld));if(Dt.logarithmicDepthBuffer)ie.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)ie.setValue(D,"isOrthographic",y.isOrthographicCamera===!0);if(S!==y)S=y,we=!0,Yn=!0}if(U.isSkinnedMesh){ie.setOptional(D,U,"bindMatrix"),ie.setOptional(D,U,"bindMatrixInverse");let Ie=U.skeleton;if(Ie){if(Ie.boneTexture===null)Ie.computeBoneTexture();ie.setValue(D,"boneTexture",Ie.boneTexture,Pt)}}if(U.isBatchedMesh){if(ie.setOptional(D,U,"batchingTexture"),ie.setValue(D,"batchingTexture",U._matricesTexture,Pt),ie.setOptional(D,U,"batchingIdTexture"),ie.setValue(D,"batchingIdTexture",U._indirectTexture,Pt),ie.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null)ie.setValue(D,"batchingColorTexture",U._colorsTexture,Pt)}let Zn=z.morphAttributes;if(Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)Ht.update(U,z,Le);if(we||Et.receiveShadow!==U.receiveShadow)Et.receiveShadow=U.receiveShadow,ie.setValue(D,"receiveShadow",U.receiveShadow);if(k.isMeshGouraudMaterial&&k.envMap!==null)Be.envMap.value=yt,Be.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1;if(k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null)Be.envMapIntensity.value=N.environmentIntensity;if(we){if(ie.setValue(D,"toneMappingExposure",E.toneMappingExposure),Et.needsLights)Na(Be,Yn);if(rt&&k.fog===!0)xt.refreshFogUniforms(Be,rt);xt.refreshMaterialUniforms(Be,k,et,Z,m.state.transmissionRenderTarget[y.id]),si.upload(D,$s(Et),Be,Pt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)si.upload(D,$s(Et),Be,Pt),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)ie.setValue(D,"center",U.center);if(ie.setValue(D,"modelViewMatrix",U.modelViewMatrix),ie.setValue(D,"normalMatrix",U.normalMatrix),ie.setValue(D,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ie=k.uniformsGroups;for(let je=0,tn=Ie.length;je<tn;je++){let Qs=Ie[je];se.update(Qs,Le),se.bind(Qs,Le)}}return Le}function Na(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Fa(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}if(this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(y,N,z){bt.get(y.texture).__webglTexture=N,bt.get(y.depthTexture).__webglTexture=z;let k=bt.get(y);if(k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,!k.__autoAllocateDepthBuffer){if(Tt.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(y,N){let z=bt.get(y);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,z=0){I=y,H=N,R=z;let k=!0,U=null,rt=!1,pt=!1;if(y){let yt=bt.get(y);if(yt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(yt.__webglFramebuffer===void 0)Pt.setupRenderTarget(y);else if(yt.__hasExternalTextures)Pt.rebindTextures(y,bt.get(y.texture).__webglTexture,bt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Mt=y.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&bt.has(Mt)&&(y.width!==Mt.image.width||y.height!==Mt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(y)}}let Ut=y.texture;if(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)pt=!0;let Ft=bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Ft[N]))U=Ft[N][z];else U=Ft[N];rt=!0}else if(y.samples>0&&Pt.useMultisampledRTT(y)===!1)U=bt.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Ft))U=Ft[z];else U=Ft;T.copy(y.viewport),P.copy(y.scissor),B=y.scissorTest}else T.copy(dt).multiplyScalar(et).floor(),P.copy(At).multiplyScalar(et).floor(),B=Bt;if(ut.bindFramebuffer(D.FRAMEBUFFER,U)&&k)ut.drawBuffers(y,U);if(ut.viewport(T),ut.scissor(P),ut.setScissorTest(B),rt){let yt=bt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,z)}else if(pt){let yt=bt.get(y.texture),Ut=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,z||0,Ut)}G=-1},this.readRenderTargetPixels=function(y,N,z,k,U,rt,pt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0)vt=vt[pt];if(vt){ut.bindFramebuffer(D.FRAMEBUFFER,vt);try{let yt=y.texture,{format:Ut,type:Ft}=yt;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=y.width-k&&(z>=0&&z<=y.height-U))D.readPixels(N,z,k,U,Nt.convert(Ut),Nt.convert(Ft),rt)}finally{let yt=I!==null?bt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(y,N,z,k,U,rt,pt){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0)vt=vt[pt];if(vt){let yt=y.texture,{format:Ut,type:Ft}=yt;if(!Dt.textureFormatReadable(Ut))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ft))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-k&&(z>=0&&z<=y.height-U)){ut.bindFramebuffer(D.FRAMEBUFFER,vt);let Mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),D.readPixels(N,z,k,U,Nt.convert(Ut),Nt.convert(Ft),0);let Yt=I!==null?bt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Yt);let te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await za(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(Mt),D.deleteSync(te),rt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,z=0){if(y.isTexture!==!0)ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1];let k=Math.pow(2,-z),U=Math.floor(y.image.width*k),rt=Math.floor(y.image.height*k),pt=N!==null?N.x:0,vt=N!==null?N.y:0;Pt.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,pt,vt,U,rt),ut.unbindTexture()},this.copyTextureToTexture=function(y,N,z=null,k=null,U=0){if(y.isTexture!==!0)ni("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,y=arguments[1],N=arguments[2],U=arguments[3]||0,z=null;let rt,pt,vt,yt,Ut,Ft,Mt,Yt,te,ne=y.isCompressedTexture?y.mipmaps[U]:y.image;if(z!==null)rt=z.max.x-z.min.x,pt=z.max.y-z.min.y,vt=z.isBox3?z.max.z-z.min.z:1,yt=z.min.x,Ut=z.min.y,Ft=z.isBox3?z.min.z:0;else rt=ne.width,pt=ne.height,vt=ne.depth||1,yt=0,Ut=0,Ft=0;if(k!==null)Mt=k.x,Yt=k.y,te=k.z;else Mt=0,Yt=0,te=0;let Me=Nt.convert(N.format),Kt=Nt.convert(N.type),Et;if(N.isData3DTexture)Pt.setTexture3D(N,0),Et=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Pt.setTexture2DArray(N,0),Et=D.TEXTURE_2D_ARRAY;else Pt.setTexture2D(N,0),Et=D.TEXTURE_2D;D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Xe=D.getParameter(D.UNPACK_ROW_LENGTH),Qt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Le=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),we=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);let Yn=y.isDataArrayTexture||y.isData3DTexture,ie=N.isDataArrayTexture||N.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Be=bt.get(y),Zn=bt.get(N),Ie=bt.get(Be.__renderTarget),je=bt.get(Zn.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Ie.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let tn=0;tn<vt;tn++){if(Yn)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(y).__webglTexture,U,Ft+tn);if(y.isDepthTexture){if(ie)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,U,te+tn);D.blitFramebuffer(yt,Ut,rt,pt,Mt,Yt,rt,pt,D.DEPTH_BUFFER_BIT,D.NEAREST)}else if(ie)D.copyTexSubImage3D(Et,U,Mt,Yt,te+tn,yt,Ut,rt,pt);else D.copyTexSubImage2D(Et,U,Mt,Yt,te+tn,yt,Ut,rt,pt)}ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ie)if(y.isDataTexture||y.isData3DTexture)D.texSubImage3D(Et,U,Mt,Yt,te,rt,pt,vt,Me,Kt,ne.data);else if(N.isCompressedArrayTexture)D.compressedTexSubImage3D(Et,U,Mt,Yt,te,rt,pt,vt,Me,ne.data);else D.texSubImage3D(Et,U,Mt,Yt,te,rt,pt,vt,Me,Kt,ne);else if(y.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,U,Mt,Yt,rt,pt,Me,Kt,ne.data);else if(y.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,U,Mt,Yt,ne.width,ne.height,Me,ne.data);else D.texSubImage2D(D.TEXTURE_2D,U,Mt,Yt,rt,pt,Me,Kt,ne);if(D.pixelStorei(D.UNPACK_ROW_LENGTH,Xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Le),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,we),U===0&&N.generateMipmaps)D.generateMipmap(Et);ut.unbindTexture()},this.copyTextureToTexture3D=function(y,N,z=null,k=null,U=0){if(y.isTexture!==!0)ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,y=arguments[2],N=arguments[3],U=arguments[4]||0;return ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,z,k,U)},this.initRenderTarget=function(y){if(bt.get(y).__webglFramebuffer===void 0)Pt.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)Pt.setTextureCube(y,0);else if(y.isData3DTexture)Pt.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)Pt.setTexture2DArray(y,0);else Pt.setTexture2D(y,0);ut.unbindTexture()},this.resetState=function(){H=0,R=0,I=null,ut.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),n.unpackColorSpace=qt._getUnpackColorSpace()}}class Bi{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=n,this.far=s}clone(){return new Bi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Os extends ue{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class ya extends ve{constructor(t=null,n=1,s=1,r,a,o,h,c,u=1003,d=1003,p,f){super(null,o,h,c,u,d,r,a,p,f);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss extends ye{constructor(t,n,s,r=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var zn=new ee,Wr=new ee,Ii=[],Vr=new un,Fu=new ee,ti=new re,ei=new bn;class Bs extends re{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<s;r++)this.setMatrixAt(r,Fu)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new un;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,zn),Vr.copy(t.boundingBox).applyMatrix4(zn),this.boundingBox.union(Vr)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new bn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,zn),ei.copy(t.boundingSphere).applyMatrix4(zn),this.boundingSphere.union(ei)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=s.length+1,o=t*a+1;for(let h=0;h<s.length;h++)s[h]=r[o+h]}raycast(t,n){let s=this.matrixWorld,r=this.count;if(ti.geometry=this.geometry,ti.material=this.material,ti.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ei.copy(this.boundingSphere),ei.applyMatrix4(s),t.ray.intersectsSphere(ei)===!1)return;for(let a=0;a<r;a++){this.getMatrixAt(a,zn),Wr.multiplyMatrices(s,zn),ti.matrixWorld=Wr,ti.raycast(t,Ii);for(let o=0,h=Ii.length;o<h;o++){let c=Ii[o];c.instanceId=a,c.object=this,n.push(c)}Ii.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,r=s.length+1;if(this.morphTexture===null)this.morphTexture=new ya(new Float32Array(r*this.count),r,this.count,1028,1015);let a=this.morphTexture.source.data.data,o=0;for(let u=0;u<s.length;u++)o+=s[u];let h=this.geometry.morphTargetsRelative?1:1-o,c=r*t;a[c]=h,a.set(s,c+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class zi extends En{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Xr=new ee,bs=new ws,Pi=new bn,Li=new O;class ki extends ue{constructor(t=new Ce,n=new zi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,o=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Pi.copy(s.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=a,t.ray.intersectsSphere(Pi)===!1)return;Xr.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Xr);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,u=s.index,p=s.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,b=g;x<b;x++){let M=u.getX(x);Li.fromBufferAttribute(p,M),qr(Li,M,c,r,t,n,this)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,b=g;x<b;x++)Li.fromBufferAttribute(p,x),qr(Li,x,c,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function qr(t,n,s,r,a,o,h){let c=bs.distanceSqToPoint(t);if(c<s){let u=new O;bs.closestPointToPoint(t,u),u.applyMatrix4(r);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;o.push({distance:d,distanceToRay:Math.sqrt(c),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class ai extends Ce{constructor(t=1,n=1,s=1,r=32,a=1,o=!1,h=0,c=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:h,thetaLength:c};let u=this;r=Math.floor(r),a=Math.floor(a);let d=[],p=[],f=[],g=[],x=0,b=[],M=s/2,m=0;if(_(),o===!1){if(t>0)A(!0);if(n>0)A(!1)}this.setIndex(d),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(g,2));function _(){let E=new O,C=new O,H=0,R=(n-t)/s;for(let I=0;I<=a;I++){let G=[],S=I/a,T=S*(n-t)+t;for(let P=0;P<=r;P++){let B=P/r,X=B*c+h,q=Math.sin(X),tt=Math.cos(X);C.x=T*q,C.y=-S*s+M,C.z=T*tt,p.push(C.x,C.y,C.z),E.set(q,R,tt).normalize(),f.push(E.x,E.y,E.z),g.push(B,1-S),G.push(x++)}b.push(G)}for(let I=0;I<r;I++)for(let G=0;G<a;G++){let S=b[G][I],T=b[G+1][I],P=b[G+1][I+1],B=b[G][I+1];if(t>0||G!==0)d.push(S,T,B),H+=3;if(n>0||G!==a-1)d.push(T,P,B),H+=3}u.addGroup(m,H,0),m+=H}function A(E){let C=x,H=new Jt,R=new O,I=0,G=E===!0?t:n,S=E===!0?1:-1;for(let P=1;P<=r;P++)p.push(0,M*S,0),f.push(0,S,0),g.push(0.5,0.5),x++;let T=x;for(let P=0;P<=r;P++){let X=P/r*c+h,q=Math.cos(X),tt=Math.sin(X);R.x=G*tt,R.y=M*S,R.z=G*q,p.push(R.x,R.y,R.z),f.push(0,S,0),H.x=q*0.5+0.5,H.y=tt*0.5*S+0.5,g.push(H.x,H.y),x++}for(let P=0;P<r;P++){let B=C+P,X=T+P;if(E===!0)d.push(X,X+1,B);else d.push(X+1,X,B);I+=3}u.addGroup(m,I,E===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hi extends ai{constructor(t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(0,t,n,s,r,a,o,h);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h}}static fromJSON(t){return new Hi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gi extends Ce{constructor(t=1,n=32,s=16,r=0,a=Math.PI*2,o=0,h=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:r,phiLength:a,thetaStart:o,thetaLength:h},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let c=Math.min(o+h,Math.PI),u=0,d=[],p=new O,f=new O,g=[],x=[],b=[],M=[];for(let m=0;m<=s;m++){let _=[],A=m/s,E=0;if(m===0&&o===0)E=0.5/n;else if(m===s&&c===Math.PI)E=-0.5/n;for(let C=0;C<=n;C++){let H=C/n;p.x=-t*Math.cos(r+H*a)*Math.sin(o+A*h),p.y=t*Math.cos(o+A*h),p.z=t*Math.sin(r+H*a)*Math.sin(o+A*h),x.push(p.x,p.y,p.z),f.copy(p).normalize(),b.push(f.x,f.y,f.z),M.push(H+E,1-A),_.push(u++)}d.push(_)}for(let m=0;m<s;m++)for(let _=0;_<n;_++){let A=d[m][_+1],E=d[m][_],C=d[m+1][_],H=d[m+1][_+1];if(m!==0||o>0)g.push(A,E,H);if(m!==s-1||c<Math.PI)g.push(E,C,H)}this.setIndex(g),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ge extends En{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Di(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function Ou(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class oi{constructor(t,n,s,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,r=n[s],a=n[s-1];n:{t:{let o;e:{i:if(!(t<r)){for(let h=s+2;;){if(r===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(a=r,r=n[++s],t<r)break t}o=n.length;break e}if(!(t>=a)){let h=n[1];if(t<h)s=2,a=h;for(let c=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===c)break;if(r=a,a=n[--s-1],t>=a)break t}o=s,s=0;break e}break n}while(s<o){let h=s+o>>>1;if(t<n[h])o=h;else s=h+1}if(r=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,r)}return this.interpolate_(s,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r;for(let o=0;o!==r;++o)n[o]=s[a+o];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ma extends oi{constructor(t,n,s,r){super(t,n,s,r);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let r=this.parameterPositions,a=t-2,o=t+1,h=r[a],c=r[o];if(h===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,h=2*n-s;break;case 2402:a=r.length-2,h=n+r[a]-r[a+1];break;default:a=t,h=s}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:o=t,c=2*s-n;break;case 2402:o=1,c=s+r[1]-r[0];break;default:o=t-1,c=n}let u=(s-n)*0.5,d=this.valueSize;this._weightPrev=u/(n-h),this._weightNext=u/(c-s),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=t*h,u=c-h,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(s-n)/(r-n),b=x*x,M=b*x,m=-f*M+2*f*b-f*x,_=(1+f)*M+(-1.5-2*f)*b+(-0.5+f)*x+1,A=(-1-g)*M+(1.5+g)*b+0.5*x,E=g*M-g*b;for(let C=0;C!==h;++C)a[C]=m*o[d+C]+_*o[u+C]+A*o[c+C]+E*o[p+C];return a}}class Sa extends oi{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=t*h,u=c-h,d=(s-n)/(r-n),p=1-d;for(let f=0;f!==h;++f)a[f]=o[u+f]*p+o[c+f]*d;return a}}class ba extends oi{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class We{constructor(t,n,s,r){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(n,this.TimeBufferType),this.values=Di(s,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let r=t.getInterpolation();if(r!==t.DefaultInterpolation)s.interpolation=r}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,r=n.length;s!==r;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,r=n.length;s!==r;++s)n[s]*=t}return this}trim(t,n){let s=this.times,r=s.length,a=0,o=r-1;while(a!==r&&s[a]<t)++a;while(o!==-1&&s[o]>n)--o;if(++o,a!==0||o!==r){if(a>=o)o=Math.max(o,1),a=o-1;let h=this.getValueSize();this.times=s.slice(a,o),this.values=this.values.slice(a*h,o*h)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,r=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let o=null;for(let h=0;h!==a;h++){let c=s[h];if(typeof c==="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,c,o),t=!1;break}o=c}if(r!==void 0){if(Ou(r))for(let h=0,c=r.length;h!==c;++h){let u=r[h];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),r=this.getInterpolation()===2302,a=t.length-1,o=1;for(let h=1;h<a;++h){let c=!1,u=t[h],d=t[h+1];if(u!==d&&(h!==1||u!==t[0]))if(!r){let p=h*s,f=p-s,g=p+s;for(let x=0;x!==s;++x){let b=n[p+x];if(b!==n[f+x]||b!==n[g+x]){c=!0;break}}}else c=!0;if(c){if(h!==o){t[o]=t[h];let p=h*s,f=o*s;for(let g=0;g!==s;++g)n[f+g]=n[p+g]}++o}}if(a>0){t[o]=t[a];for(let h=a*s,c=o*s,u=0;u!==s;++u)n[c+u]=n[h+u];++o}if(o!==t.length)this.times=t.slice(0,o),this.values=n.slice(0,o*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),r=new this.constructor(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}}We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=2301;class Xn extends We{constructor(t,n,s){super(t,n,s)}}Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=2300;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;class Ea extends We{}Ea.prototype.ValueTypeName="color";class Ta extends We{}Ta.prototype.ValueTypeName="number";class wa extends oi{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=(s-n)/(r-n),u=t*h;for(let d=u+h;u!==d;u+=4)Sn.slerpFlat(a,0,o,u-h,o,u,c);return a}}class zs extends We{InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}}zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;class qn extends We{constructor(t,n,s){super(t,n,s)}}qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=2300;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;class Aa extends We{}Aa.prototype.ValueTypeName="vector";class Ra{constructor(t,n,s){let r=this,a=!1,o=0,h=0,c=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(d){if(h++,a===!1){if(r.onStart!==void 0)r.onStart(d,o,h)}a=!0},this.itemEnd=function(d){if(o++,r.onProgress!==void 0)r.onProgress(d,o,h);if(o===h){if(a=!1,r.onLoad!==void 0)r.onLoad()}},this.itemError=function(d){if(r.onError!==void 0)r.onError(d)},this.resolveURL=function(d){if(c)return c(d);return d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(d){for(let p=0,f=u.length;p<f;p+=2){let g=u[p],x=u[p+1];if(g.global)g.lastIndex=0;if(g.test(d))return x}return null}}}var Bu=new Ra;class Ca{constructor(t){this.manager=t!==void 0?t:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(r,a){s.load(t,r,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";class ks extends ue{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Hs extends ks{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var xs=new ee,Yr=new O,Zr=new O;class Ia{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;Yr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yr),Zr.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Zr),n.updateMatrixWorld(),xs.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xs),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(xs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pa extends Ia{constructor(){super(new Ds(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Gs extends ks{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new Pa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Ws="\\[\\]\\.:\\/",zu=new RegExp("["+Ws+"]","g"),Vs="[^"+Ws+"]",ku="[^"+Ws.replace("\\.","")+"]",Hu=/((?:WC+[\/:])*)/.source.replace("WC",Vs),Gu=/(WCOD+)?/.source.replace("WCOD",ku),Wu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vs),Vu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vs),Xu=new RegExp("^"+Hu+Gu+Wu+Vu+"$"),qu=["material","materials","bones","map"];class La{constructor(t,n,s){let r=s||jt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,r=this._bindings[s];if(r!==void 0)r.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=s.length;r!==a;++r)s[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class jt{constructor(t,n,s){this.path=n,this.parsedPath=s||jt.parseTrackName(n),this.node=jt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new jt(t,n,s);else return new jt.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(t){let n=Xu.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=s.nodeName&&s.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=s.nodeName.substring(r+1);if(qu.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,r),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let o=0;o<a.length;o++){let h=a[o];if(h.name===n||h.uuid===n)return h;let c=s(h.children);if(c)return c}return null},r=s(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)t[n++]=s[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:r,propertyIndex:a}=n;if(!t)t=jt.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let h=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)h=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)h=this.Versioning.MatrixWorldNeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else if(o.fromArray!==void 0&&o.toArray!==void 0)c=this.BindingType.HasFromToArray,this.resolvedProperty=o;else if(Array.isArray(o))c=this.BindingType.EntireArray,this.resolvedProperty=o;else this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jt.Composite=La;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zu=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Xs(t,n,s,r=!1){let a=new cn,o=(m,_=0.45)=>new Ge({color:new Vt(m),roughness:_,metalness:0.15,transparent:r,opacity:r?0.35:1,depthWrite:!r}),h=o("#1a1a20",0.7),c=o("#0c0c0e",0.9),u=o(t,0.35),d=o(n,0.4),p=o(s,0.5),f=(m,_,A,E,C,H,R)=>{let I=new re(new He(m,_,A),R);return I.position.set(E,C,H),I.castShadow=!r,a.add(I),I};f(4.6,0.12,1.5,-0.3,0.14,0,h),f(2.6,0.42,0.55,-1.15,0.5,0,u),f(1.7,0.3,0.16,-1.5,0.82,0,d),f(1.5,0.38,0.5,0.55,0.42,-0.55,u),f(1.5,0.38,0.5,0.55,0.42,0.55,u),f(1.1,0.34,0.62,0.45,0.52,0,h);let g=new re(new Gi(0.21,16,12),d);g.position.set(0.42,0.78,0),a.add(g);let x=f(1.9,0.2,0.3,1.75,0.34,0,u);x.rotation.z=-0.06,f(0.45,0.07,2,2.62,0.13,0,p),f(0.16,0.09,2,2.45,0.2,0,d),f(0.5,0.08,1.05,-2.62,0.98,0,p),f(0.14,0.5,0.08,-2.5,0.66,0,h),f(0.08,0.34,1.05,-2.82,0.82,0,d);let b=new ai(0.36,0.36,0.42,20),M=[[1.72,-0.82],[1.72,0.82],[-1.95,-0.85],[-1.95,0.85]];for(let[m,_]of M){let A=new re(b,c);A.rotation.x=Math.PI/2,A.position.set(m,0.36,_),A.castShadow=!r,a.add(A)}return a}function Da(t,n,s){let r=t.length,a=new Float32Array(r*2*3),o=[];for(let c=0;c<r;c++){let u=t[c],d=t[(c+1)%r],p=t[(c-1+r)%r],f=d[0]-p[0],g=d[1]-p[1],x=Math.hypot(f,g)||1;f/=x,g/=x;let b=-g,M=f;a.set([u[0]+b*n,s,u[1]+M*n],c*6),a.set([u[0]-b*n,s,u[1]-M*n],c*6+3);let m=(c+1)%r;o.push(c*2,m*2,c*2+1,c*2+1,m*2,m*2+1)}let h=new Ce;return h.setAttribute("position",new ye(a,3)),h.setIndex(o),h.computeVertexNormals(),h}function $u({geom:t,carRef:n,aiRef:s,ghostRef:r,lapClockRef:a,design:o,rain:h,showAi:c,showGhost:u}){let d=i(null),p=i({design:o,rain:h,showAi:c,showGhost:u});return p.current={design:o,rain:h,showAi:c,showGhost:u},l(()=>{let f=d.current;if(!f)return;let g=new Fs({antialias:!0});g.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),g.shadowMap.enabled=!0,g.shadowMap.type=Jr,g.toneMapping=$r,g.toneMappingExposure=1.05,f.appendChild(g.domElement),g.domElement.style.display="block",g.domElement.style.width="100%",g.domElement.style.height="100%",g.domElement.style.touchAction="none";let x=new Os;x.background=new Vt("#10141c"),x.fog=new Bi("#10141c",260,1400);let b=new Ee(62,1.6,0.5,4000),M=new Hs(14674175,2764582,1.25);x.add(M);let m=new Gs(16773853,2.1);m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.camera.left=-70,m.shadow.camera.right=70,m.shadow.camera.top=70,m.shadow.camera.bottom=-70,m.shadow.camera.far=400,x.add(m),x.add(m.target);let _=t.pts.map((Tt)=>Tt[0]),A=t.pts.map((Tt)=>Tt[1]),E=(Math.min(..._)+Math.max(..._))/2,C=(Math.min(...A)+Math.max(...A))/2,H=Math.max(Math.max(..._)-Math.min(..._),Math.max(...A)-Math.min(...A)),R=new re(new Wn(H*2.4,H*2.4),new Ge({color:"#232b22",roughness:1}));R.rotation.x=-Math.PI/2,R.position.set(E,-0.05,C),R.receiveShadow=!0,x.add(R);let I=new re(Da(t.pts,8.6,0),new Ge({color:"#8f1d16",roughness:0.9}));I.receiveShadow=!0,x.add(I);let G=new re(Da(t.pts,7.5,0.03),new Ge({color:"#2b2b31",roughness:0.95}));G.receiveShadow=!0,x.add(G);let S=t.pts[0],T=t.pts[4],P=Math.atan2(T[1]-S[1],T[0]-S[0]),B=new cn,X=new Ge({color:"#3a3a44",roughness:0.6});for(let Tt of[-9.5,9.5]){let Dt=new re(new He(0.5,7,0.5),X);Dt.position.set(0,3.5,Tt),B.add(Dt)}let q=new re(new He(0.6,1.1,19.5),new Ge({color:"#e10600",roughness:0.5}));q.position.set(0,6.8,0),B.add(q);let tt=new re(new He(0.8,0.06,15),new Ge({color:"#f2f0ea",roughness:0.8}));tt.position.set(0,0.06,0),B.add(tt),B.position.set(S[0],0,S[1]),B.rotation.y=-P,x.add(B);let Z=new Hi(2.2,7,7),et=new Ge({color:"#2e4a2c",roughness:1}),W=new Bs(Z,et,220),lt=new ue,dt=42,At=()=>(dt=(dt*1103515245+12345)%2147483648,dt/2147483648);for(let Tt=0;Tt<220;Tt++){let Dt=t.pts[Math.floor(At()*t.pts.length)],ut=At()*Math.PI*2,Ct=26+At()*90;lt.position.set(Dt[0]+Math.cos(ut)*Ct,3.2,Dt[1]+Math.sin(ut)*Ct);let bt=0.8+At()*1.1;lt.scale.set(bt,bt,bt),lt.rotation.y=At()*Math.PI,lt.updateMatrix(),W.setMatrixAt(Tt,lt.matrix)}x.add(W);let Bt=900,J=new Float32Array(Bt*3);for(let Tt=0;Tt<Bt;Tt++)J[Tt*3]=(At()-0.5)*90,J[Tt*3+1]=At()*34,J[Tt*3+2]=(At()-0.5)*90;let nt=new Ce;nt.setAttribute("position",new ye(J,3));let St=new ki(nt,new zi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));St.visible=!1,x.add(St);let wt=Xs(p.current.design.body,p.current.design.stripe,p.current.design.wing);x.add(wt);let ot=Xs("#f2f0ea","#9b978c","#55555f",!0);ot.visible=!1,x.add(ot);let Rt=new Map,Zt=()=>{let Tt=f.clientWidth||640,Dt=f.clientHeight||400;g.setSize(Tt,Dt,!1),b.aspect=Tt/Dt,b.updateProjectionMatrix()};Zt();let Gt=new ResizeObserver(Zt);Gt.observe(f);let Xt=new O(E,60,C+80),le=0,D=performance.now(),ce=(Tt)=>{le=requestAnimationFrame(ce);let Dt=Math.min(0.05,Math.max(0,(Tt-D)/1000));D=Tt;let ut=p.current,Ct=n.current;if(Ct){wt.position.set(Ct.x,0.05,Ct.y),wt.rotation.y=-Ct.heading;let F=Math.hypot(Ct.vx,Ct.vy),Y=12.5+F*0.09,Q=3.9+F*0.022,V=new O(Ct.x-Math.cos(Ct.heading)*Y,Q,Ct.y-Math.sin(Ct.heading)*Y);if(Xt.lerp(V,1-Math.exp(-Dt*4.2)),b.position.copy(Xt),b.lookAt(Ct.x+Math.cos(Ct.heading)*11,1.1,Ct.y+Math.sin(Ct.heading)*11),m.position.set(Ct.x+90,130,Ct.y+50),m.target.position.set(Ct.x,0,Ct.y),St.visible=ut.rain,ut.rain){St.position.set(Ct.x,0,Ct.y);let xt=nt.attributes.position;for(let at=0;at<Bt;at++){let ct=xt.getY(at)-Dt*46;if(ct<0)ct=34;xt.setY(at,ct)}xt.needsUpdate=!0}}let bt=ut.showAi?s.current:[],Pt=new Set;for(let F of bt){Pt.add(F.code);let Y=Rt.get(F.code);if(!Y)Y=Xs(F.color,"#f2f0ea","#16161d"),Rt.set(F.code,Y),x.add(Y);let Q=F.arc*t.pts.length,V=Math.floor(Q)%t.pts.length,xt=(V+1)%t.pts.length,at=Q-Math.floor(Q),ct=t.pts[V],It=t.pts[xt],it=Math.atan2(It[1]-ct[1],It[0]-ct[0]),gt=-Math.sin(it),Ht=Math.cos(it);Y.visible=!0,Y.position.set(ct[0]+(It[0]-ct[0])*at+gt*F.lane,0.05,ct[1]+(It[1]-ct[1])*at+Ht*F.lane),Y.rotation.y=-it}for(let[F,Y]of Rt)if(!Pt.has(F))Y.visible=!1;let w=r.current,v=a.current;if(ut.showGhost&&w&&v!==null&&w.samples.length>1){let F=v%w.best,Y=0,Q=w.samples.length-1;while(Y<Q){let xt=Math.floor((Y+Q)/2);if((w.samples[xt]?.t??0)<F)Y=xt+1;else Q=xt}let V=w.samples[Y];if(V)ot.visible=!0,ot.position.set(V.x,0.05,V.y),ot.rotation.y=-V.h}else ot.visible=!1;g.render(x,b)};return le=requestAnimationFrame(ce),()=>{cancelAnimationFrame(le),Gt.disconnect(),g.dispose(),x.traverse((Tt)=>{if(Tt instanceof re||Tt instanceof ki){Tt.geometry.dispose();let Dt=Tt.material;if(Array.isArray(Dt))Dt.forEach((ut)=>ut.dispose());else Dt.dispose()}}),f.removeChild(g.domElement)}},[t]),e("div",{ref:d,className:"h-full w-full","aria-label":`3D drive view — ${t.name}`,role:"img"})}export{$u as Drive3D};
