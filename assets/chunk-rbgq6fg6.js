import{i,l,e}from"./main-rf74wakt.js";var Ta=1;var wa=4;var Aa=1000;var ir="srgb";class Dn{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let a=r.indexOf(n);if(a!==-1)r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let r=s.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,t);t.target=null}}}var Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ms=Math.PI/180,Qs=180/Math.PI;function yn(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ae[t&255]+Ae[t>>8&255]+Ae[t>>16&255]+Ae[t>>24&255]+"-"+Ae[n&255]+Ae[n>>8&255]+"-"+Ae[n>>16&15|64]+Ae[n>>24&255]+"-"+Ae[s&63|128]+Ae[s>>8&255]+"-"+Ae[s>>16&255]+Ae[s>>24&255]+Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]).toLowerCase()}function Fe(t,n,s){return Math.max(n,Math.min(s,t))}function mo(t,n){return(t%n+n)%n}function Ss(t,n,s){return(1-s)*t+s*n}function Ke(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function oe(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}class Zt{constructor(t=0,n=0){Zt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,r=t.elements;return this.x=r[0]*n+r[3]*s+r[6],this.y=r[1]*n+r[4]*s+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Fe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),r=Math.sin(n),a=this.x-t.x,o=this.y-t.y;return this.x=a*s-o*r+t.x,this.y=a*r+o*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,n,s,r,a,o,h,c,d){if(Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,r,a,o,h,c,d)}set(t,n,s,r,a,o,h,c,d){let u=this.elements;return u[0]=t,u[1]=r,u[2]=h,u[3]=n,u[4]=a,u[5]=c,u[6]=s,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,r=n.elements,a=this.elements,o=s[0],h=s[3],c=s[6],d=s[1],u=s[4],p=s[7],f=s[2],m=s[5],x=s[8],E=r[0],M=r[3],g=r[6],_=r[1],w=r[4],S=r[7],A=r[2],H=r[5],C=r[8];return a[0]=o*E+h*_+c*A,a[3]=o*M+h*w+c*H,a[6]=o*g+h*S+c*C,a[1]=d*E+u*_+p*A,a[4]=d*M+u*w+p*H,a[7]=d*g+u*S+p*C,a[2]=f*E+m*_+x*A,a[5]=f*M+m*w+x*H,a[8]=f*g+m*S+x*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],d=t[7],u=t[8];return n*o*u-n*h*d-s*a*u+s*h*c+r*a*d-r*o*c}invert(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=u*o-h*d,f=h*c-u*a,m=d*a-o*c,x=n*p+s*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return t[0]=p*E,t[1]=(r*d-u*s)*E,t[2]=(h*s-r*o)*E,t[3]=f*E,t[4]=(u*n-r*c)*E,t[5]=(r*a-h*n)*E,t[6]=m*E,t[7]=(s*c-d*n)*E,t[8]=(o*n-s*a)*E,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,r,a,o,h){let c=Math.cos(a),d=Math.sin(a);return this.set(s*c,s*d,-s*(c*o+d*h)+o+t,-r*d,r*c,-r*(-d*o+c*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(Es.makeScale(t,n)),this}rotate(t){return this.premultiply(Es.makeRotation(-t)),this}translate(t,n){return this.premultiply(Es.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let r=0;r<9;r++)if(n[r]!==s[r])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Es=new Gt;function Ra(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function hs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function go(){let t=hs("canvas");return t.style.display="block",t}var wr={};function Ai(t){if(t in wr)return;wr[t]=!0,console.warn(t)}function _o(t,n,s){return new Promise(function(r,a){function o(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(o,s);break;default:r()}}setTimeout(o,s)})}function xo(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function vo(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var ee={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=an(t.r),t.g=an(t.g),t.b=an(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=ai(t.r),t.g=ai(t.g),t.b=ai(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function an(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ai(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Ar=[0.64,0.33,0.3,0.6,0.15,0.06],Rr=[0.2126,0.7152,0.0722],Cr=[0.3127,0.329],Ir=new Gt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Pr=new Gt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);ee.define({["srgb-linear"]:{primaries:Ar,whitePoint:Cr,transfer:"linear",toXYZ:Ir,fromXYZ:Pr,luminanceCoefficients:Rr,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Ar,whitePoint:Cr,transfer:"srgb",toXYZ:Ir,fromXYZ:Pr,luminanceCoefficients:Rr,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var kn;class Ca{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(kn===void 0)kn=hs("canvas");kn.width=t.width,kn.height=t.height;let s=kn.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=kn}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=hs("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let r=s.getImageData(0,0,t.width,t.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=an(a[o]/255)*255;return s.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(an(n[s]/255)*255);else n[s]=an(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var yo=0;class sr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,h=r.length;o<h;o++)if(r[o].isDataTexture)a.push(bs(r[o].image));else a.push(bs(r[o]))}else a=bs(r);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function bs(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ca.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Mo=0;class Ce extends Dn{constructor(t=Ce.DEFAULT_IMAGE,n=Ce.DEFAULT_MAPPING,s=1001,r=1001,a=1006,o=1008,h=1023,c=1009,d=Ce.DEFAULT_ANISOTROPY,u=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Mo++}),this.uuid=yn(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=300;Ce.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,n=0,s=0,r=1){ce.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,r){return this.x=t,this.y=n,this.z=s,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,r=this.z,a=this.w,o=t.elements;return this.x=o[0]*n+o[4]*s+o[8]*r+o[12]*a,this.y=o[1]*n+o[5]*s+o[9]*r+o[13]*a,this.z=o[2]*n+o[6]*s+o[10]*r+o[14]*a,this.w=o[3]*n+o[7]*s+o[11]*r+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,r,a,o=0.01,h=0.1,c=t.elements,d=c[0],u=c[4],p=c[8],f=c[1],m=c[5],x=c[9],E=c[2],M=c[6],g=c[10];if(Math.abs(u-f)<0.01&&Math.abs(p-E)<0.01&&Math.abs(x-M)<0.01){if(Math.abs(u+f)<0.1&&Math.abs(p+E)<0.1&&Math.abs(x+M)<0.1&&Math.abs(d+m+g-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let w=(d+1)/2,S=(m+1)/2,A=(g+1)/2,H=(u+f)/4,C=(p+E)/4,P=(x+M)/4;if(w>S&&w>A)if(w<0.01)s=0,r=0.707106781,a=0.707106781;else s=Math.sqrt(w),r=H/s,a=C/s;else if(S>A)if(S<0.01)s=0.707106781,r=0,a=0.707106781;else r=Math.sqrt(S),s=H/r,a=P/r;else if(A<0.01)s=0.707106781,r=0.707106781,a=0;else a=Math.sqrt(A),s=C/a,r=P/a;return this.set(s,r,a,n),this}let _=Math.sqrt((M-x)*(M-x)+(p-E)*(p-E)+(f-u)*(f-u));if(Math.abs(_)<0.001)_=1;return this.x=(M-x)/_,this.y=(p-E)/_,this.z=(f-u)/_,this.w=Math.acos((d+m+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ia extends Dn{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new ce(0,0,t,n),this.scissorTest=!1,this.viewport=new ce(0,0,t,n);let r={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new Ce(r,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let o=s.count;for(let h=0;h<o;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,r=t.textures.length;s<r;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new sr(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Ia{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class rr extends Ce{constructor(t=null,n=1,s=1,r=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pa extends Ce{constructor(t=null,n=1,s=1,r=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(t=0,n=0,s=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=r}static slerpFlat(t,n,s,r,a,o,h){let c=s[r+0],d=s[r+1],u=s[r+2],p=s[r+3],f=a[o+0],m=a[o+1],x=a[o+2],E=a[o+3];if(h===0){t[n+0]=c,t[n+1]=d,t[n+2]=u,t[n+3]=p;return}if(h===1){t[n+0]=f,t[n+1]=m,t[n+2]=x,t[n+3]=E;return}if(p!==E||c!==f||d!==m||u!==x){let M=1-h,g=c*f+d*m+u*x+p*E,_=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let A=Math.sqrt(w),H=Math.atan2(A,g*_);M=Math.sin(M*H)/A,h=Math.sin(h*H)/A}let S=h*_;if(c=c*M+f*S,d=d*M+m*S,u=u*M+x*S,p=p*M+E*S,M===1-h){let A=1/Math.sqrt(c*c+d*d+u*u+p*p);c*=A,d*=A,u*=A,p*=A}}t[n]=c,t[n+1]=d,t[n+2]=u,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,r,a,o){let h=s[r],c=s[r+1],d=s[r+2],u=s[r+3],p=a[o],f=a[o+1],m=a[o+2],x=a[o+3];return t[n]=h*x+u*p+c*m-d*f,t[n+1]=c*x+u*f+d*p-h*m,t[n+2]=d*x+u*m+h*f-c*p,t[n+3]=u*x-h*p-c*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,r){return this._x=t,this._y=n,this._z=s,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:r,_z:a,_order:o}=t,{cos:h,sin:c}=Math,d=h(s/2),u=h(r/2),p=h(a/2),f=c(s/2),m=c(r/2),x=c(a/2);switch(o){case"XYZ":this._x=f*u*p+d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p-f*m*x;break;case"YXZ":this._x=f*u*p+d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p+f*m*x;break;case"ZXY":this._x=f*u*p-d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p-f*m*x;break;case"ZYX":this._x=f*u*p-d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p+f*m*x;break;case"YZX":this._x=f*u*p+d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p-f*m*x;break;case"XZY":this._x=f*u*p-d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,r=Math.sin(s);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],r=n[4],a=n[8],o=n[1],h=n[5],c=n[9],d=n[2],u=n[6],p=n[10],f=s+h+p;if(f>0){let m=0.5/Math.sqrt(f+1);this._w=0.25/m,this._x=(u-c)*m,this._y=(a-d)*m,this._z=(o-r)*m}else if(s>h&&s>p){let m=2*Math.sqrt(1+s-h-p);this._w=(u-c)/m,this._x=0.25*m,this._y=(r+o)/m,this._z=(a+d)/m}else if(h>p){let m=2*Math.sqrt(1+h-s-p);this._w=(a-d)/m,this._x=(r+o)/m,this._y=0.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-s-h);this._w=(o-r)/m,this._x=(a+d)/m,this._y=(c+u)/m,this._z=0.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let r=Math.min(1,n/s);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:r,_z:a,_w:o}=t,{_x:h,_y:c,_z:d,_w:u}=n;return this._x=s*u+o*h+r*d-a*c,this._y=r*u+o*c+a*h-s*d,this._z=a*u+o*d+s*c-r*h,this._w=o*u-s*h-r*c-a*d,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,r=this._y,a=this._z,o=this._w,h=o*t._w+s*t._x+r*t._y+a*t._z;if(h<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h;else this.copy(t);if(h>=1)return this._w=o,this._x=s,this._y=r,this._z=a,this;let c=1-h*h;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*s+n*this._x,this._y=m*r+n*this._y,this._z=m*a+n*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,h),p=Math.sin((1-n)*u)/d,f=Math.sin(n*u)/d;return this._w=o*p+this._w*f,this._x=s*p+this._x*f,this._y=r*p+this._y*f,this._z=a*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),r=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,n=0,s=0){F.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Lr.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Lr.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,r=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*r,this.y=a[1]*n+a[4]*s+a[7]*r,this.z=a[2]*n+a[5]*s+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,r=this.z,a=t.elements,o=1/(a[3]*n+a[7]*s+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*r+a[12])*o,this.y=(a[1]*n+a[5]*s+a[9]*r+a[13])*o,this.z=(a[2]*n+a[6]*s+a[10]*r+a[14])*o,this}applyQuaternion(t){let n=this.x,s=this.y,r=this.z,{x:a,y:o,z:h,w:c}=t,d=2*(o*r-h*s),u=2*(h*n-a*r),p=2*(a*s-o*n);return this.x=n+c*d+o*p-h*u,this.y=s+c*u+h*d-a*p,this.z=r+c*p+a*u-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,r=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*r,this.y=a[1]*n+a[5]*s+a[9]*r,this.z=a[2]*n+a[6]*s+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:r,z:a}=t,{x:o,y:h,z:c}=n;return this.x=r*c-a*h,this.y=a*o-s*c,this.z=s*h-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ts.copy(this).projectOnVector(t),this.sub(Ts)}reflect(t){return this.sub(Ts.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(Fe(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,r=this.z-t.z;return n*n+s*s+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let r=Math.sin(n)*t;return this.x=r*Math.sin(s),this.y=Math.cos(n)*t,this.z=r*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ts=new F,Lr=new Un;class Sn{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Ve.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Ve.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=Ve.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,h=a.count;o<h;o++){if(t.isMesh===!0)t.getVertexPosition(o,Ve);else Ve.fromBufferAttribute(a,o);Ve.applyMatrix4(t.matrixWorld),this.expandByPoint(Ve)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Fi.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();Fi.copy(s.boundingBox)}Fi.applyMatrix4(t.matrixWorld),this.union(Fi)}}let r=t.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ve),Ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_i),Oi.subVectors(this.max,_i),Gn.subVectors(t.a,_i),Wn.subVectors(t.b,_i),Vn.subVectors(t.c,_i),fn.subVectors(Wn,Gn),pn.subVectors(Vn,Wn),Tn.subVectors(Gn,Vn);let n=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-Tn.z,Tn.y,fn.z,0,-fn.x,pn.z,0,-pn.x,Tn.z,0,-Tn.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-Tn.y,Tn.x,0];if(!ws(n,Gn,Wn,Vn,Oi))return!1;if(n=[1,0,0,0,1,0,0,0,1],!ws(n,Gn,Wn,Vn,Oi))return!1;return Bi.crossVectors(fn,pn),n=[Bi.x,Bi.y,Bi.z],ws(n,Gn,Wn,Vn,Oi)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ve).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Ve).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var tn=[new F,new F,new F,new F,new F,new F,new F,new F],Ve=new F,Fi=new Sn,Gn=new F,Wn=new F,Vn=new F,fn=new F,pn=new F,Tn=new F,_i=new F,Oi=new F,Bi=new F,wn=new F;function ws(t,n,s,r,a){for(let o=0,h=t.length-3;o<=h;o+=3){wn.fromArray(t,o);let c=a.x*Math.abs(wn.x)+a.y*Math.abs(wn.y)+a.z*Math.abs(wn.z),d=n.dot(wn),u=s.dot(wn),p=r.dot(wn);if(Math.max(-Math.max(d,u,p),Math.min(d,u,p))>c)return!1}return!0}var So=new Sn,xi=new F,As=new F;class Nn{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else So.setFromPoints(t).getCenter(s);let r=0;for(let a=0,o=t.length;a<o;a++)r=Math.max(r,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xi.subVectors(t,this.center);let n=xi.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),r=(s-this.radius)*0.5;this.center.addScaledVector(xi,r/s),this.radius+=r}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else As.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xi.copy(t.center).add(As)),this.expandByPoint(xi.copy(t.center).sub(As));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var en=new F,Rs=new F,zi=new F,mn=new F,Cs=new F,Hi=new F,Is=new F;class ar{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=en.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return en.copy(this.origin).addScaledVector(this.direction,n),en.distanceToSquared(t)}distanceSqToSegment(t,n,s,r){Rs.copy(t).add(n).multiplyScalar(0.5),zi.copy(n).sub(t).normalize(),mn.copy(this.origin).sub(Rs);let a=t.distanceTo(n)*0.5,o=-this.direction.dot(zi),h=mn.dot(this.direction),c=-mn.dot(zi),d=mn.lengthSq(),u=Math.abs(1-o*o),p,f,m,x;if(u>0)if(p=o*c-h,f=o*h-c,x=a*u,p>=0)if(f>=-x)if(f<=x){let E=1/u;p*=E,f*=E,m=p*(p+o*f+2*h)+f*(o*p+f+2*c)+d}else f=a,p=Math.max(0,-(o*f+h)),m=-p*p+f*(f+2*c)+d;else f=-a,p=Math.max(0,-(o*f+h)),m=-p*p+f*(f+2*c)+d;else if(f<=-x)p=Math.max(0,-(-o*a+h)),f=p>0?-a:Math.min(Math.max(-a,-c),a),m=-p*p+f*(f+2*c)+d;else if(f<=x)p=0,f=Math.min(Math.max(-a,-c),a),m=f*(f+2*c)+d;else p=Math.max(0,-(o*a+h)),f=p>0?a:Math.min(Math.max(-a,-c),a),m=-p*p+f*(f+2*c)+d;else f=o>0?-a:a,p=Math.max(0,-(o*f+h)),m=-p*p+f*(f+2*c)+d;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(r)r.copy(Rs).addScaledVector(zi,f);return m}intersectSphere(t,n){en.subVectors(t.center,this.origin);let s=en.dot(this.direction),r=en.dot(en)-s*s,a=t.radius*t.radius;if(r>a)return null;let o=Math.sqrt(a-r),h=s-o,c=s+o;if(c<0)return null;if(h<0)return this.at(c,n);return this.at(h,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,r,a,o,h,c,d=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;if(d>=0)s=(t.min.x-f.x)*d,r=(t.max.x-f.x)*d;else s=(t.max.x-f.x)*d,r=(t.min.x-f.x)*d;if(u>=0)a=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u;else a=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u;if(s>o||a>r)return null;if(a>s||isNaN(s))s=a;if(o<r||isNaN(r))r=o;if(p>=0)h=(t.min.z-f.z)*p,c=(t.max.z-f.z)*p;else h=(t.max.z-f.z)*p,c=(t.min.z-f.z)*p;if(s>c||h>r)return null;if(h>s||s!==s)s=h;if(c<r||r!==r)r=c;if(r<0)return null;return this.at(s>=0?s:r,n)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,n,s,r,a){Cs.subVectors(n,t),Hi.subVectors(s,t),Is.crossVectors(Cs,Hi);let o=this.direction.dot(Is),h;if(o>0){if(r)return null;h=1}else if(o<0)h=-1,o=-o;else return null;mn.subVectors(this.origin,t);let c=h*this.direction.dot(Hi.crossVectors(mn,Hi));if(c<0)return null;let d=h*this.direction.dot(Cs.cross(mn));if(d<0)return null;if(c+d>o)return null;let u=-h*mn.dot(Is);if(u<0)return null;return this.at(u/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,n,s,r,a,o,h,c,d,u,p,f,m,x,E,M){if(he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,r,a,o,h,c,d,u,p,f,m,x,E,M)}set(t,n,s,r,a,o,h,c,d,u,p,f,m,x,E,M){let g=this.elements;return g[0]=t,g[4]=n,g[8]=s,g[12]=r,g[1]=a,g[5]=o,g[9]=h,g[13]=c,g[2]=d,g[6]=u,g[10]=p,g[14]=f,g[3]=m,g[7]=x,g[11]=E,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,r=1/Xn.setFromMatrixColumn(t,0).length(),a=1/Xn.setFromMatrixColumn(t,1).length(),o=1/Xn.setFromMatrixColumn(t,2).length();return n[0]=s[0]*r,n[1]=s[1]*r,n[2]=s[2]*r,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*o,n[9]=s[9]*o,n[10]=s[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:r,z:a}=t,o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=o*u,m=o*p,x=h*u,E=h*p;n[0]=c*u,n[4]=-c*p,n[8]=d,n[1]=m+x*d,n[5]=f-E*d,n[9]=-h*c,n[2]=E-f*d,n[6]=x+m*d,n[10]=o*c}else if(t.order==="YXZ"){let f=c*u,m=c*p,x=d*u,E=d*p;n[0]=f+E*h,n[4]=x*h-m,n[8]=o*d,n[1]=o*p,n[5]=o*u,n[9]=-h,n[2]=m*h-x,n[6]=E+f*h,n[10]=o*c}else if(t.order==="ZXY"){let f=c*u,m=c*p,x=d*u,E=d*p;n[0]=f-E*h,n[4]=-o*p,n[8]=x+m*h,n[1]=m+x*h,n[5]=o*u,n[9]=E-f*h,n[2]=-o*d,n[6]=h,n[10]=o*c}else if(t.order==="ZYX"){let f=o*u,m=o*p,x=h*u,E=h*p;n[0]=c*u,n[4]=x*d-m,n[8]=f*d+E,n[1]=c*p,n[5]=E*d+f,n[9]=m*d-x,n[2]=-d,n[6]=h*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*d,x=h*c,E=h*d;n[0]=c*u,n[4]=E-f*p,n[8]=x*p+m,n[1]=p,n[5]=o*u,n[9]=-h*u,n[2]=-d*u,n[6]=m*p+x,n[10]=f-E*p}else if(t.order==="XZY"){let f=o*c,m=o*d,x=h*c,E=h*d;n[0]=c*u,n[4]=-p,n[8]=d*u,n[1]=f*p+E,n[5]=o*u,n[9]=m*p-x,n[2]=x*p-m,n[6]=h*u,n[10]=E*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eo,t,bo)}lookAt(t,n,s){let r=this.elements;if(Be.subVectors(t,n),Be.lengthSq()===0)Be.z=1;if(Be.normalize(),gn.crossVectors(s,Be),gn.lengthSq()===0){if(Math.abs(s.z)===1)Be.x+=0.0001;else Be.z+=0.0001;Be.normalize(),gn.crossVectors(s,Be)}return gn.normalize(),ki.crossVectors(Be,gn),r[0]=gn.x,r[4]=ki.x,r[8]=Be.x,r[1]=gn.y,r[5]=ki.y,r[9]=Be.y,r[2]=gn.z,r[6]=ki.z,r[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,r=n.elements,a=this.elements,o=s[0],h=s[4],c=s[8],d=s[12],u=s[1],p=s[5],f=s[9],m=s[13],x=s[2],E=s[6],M=s[10],g=s[14],_=s[3],w=s[7],S=s[11],A=s[15],H=r[0],C=r[4],P=r[8],W=r[12],b=r[1],T=r[5],L=r[9],k=r[13],G=r[2],q=r[6],Q=r[10],X=r[14],st=r[3],V=r[7],dt=r[11],ht=r[15];return a[0]=o*H+h*b+c*G+d*st,a[4]=o*C+h*T+c*q+d*V,a[8]=o*P+h*L+c*Q+d*dt,a[12]=o*W+h*k+c*X+d*ht,a[1]=u*H+p*b+f*G+m*st,a[5]=u*C+p*T+f*q+m*V,a[9]=u*P+p*L+f*Q+m*dt,a[13]=u*W+p*k+f*X+m*ht,a[2]=x*H+E*b+M*G+g*st,a[6]=x*C+E*T+M*q+g*V,a[10]=x*P+E*L+M*Q+g*dt,a[14]=x*W+E*k+M*X+g*ht,a[3]=_*H+w*b+S*G+A*st,a[7]=_*C+w*T+S*q+A*V,a[11]=_*P+w*L+S*Q+A*dt,a[15]=_*W+w*k+S*X+A*ht,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],r=t[8],a=t[12],o=t[1],h=t[5],c=t[9],d=t[13],u=t[2],p=t[6],f=t[10],m=t[14],x=t[3],E=t[7],M=t[11],g=t[15];return x*(+a*c*p-r*d*p-a*h*f+s*d*f+r*h*m-s*c*m)+E*(+n*c*m-n*d*f+a*o*f-r*o*m+r*d*u-a*c*u)+M*(+n*d*p-n*h*m-a*o*p+s*o*m+a*h*u-s*d*u)+g*(-r*h*u-n*c*p+n*h*f+r*o*p-s*o*f+s*c*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let r=this.elements;if(t.isVector3)r[12]=t.x,r[13]=t.y,r[14]=t.z;else r[12]=t,r[13]=n,r[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],r=t[2],a=t[3],o=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=t[9],f=t[10],m=t[11],x=t[12],E=t[13],M=t[14],g=t[15],_=p*M*d-E*f*d+E*c*m-h*M*m-p*c*g+h*f*g,w=x*f*d-u*M*d-x*c*m+o*M*m+u*c*g-o*f*g,S=u*E*d-x*p*d+x*h*m-o*E*m-u*h*g+o*p*g,A=x*p*c-u*E*c-x*h*f+o*E*f+u*h*M-o*p*M,H=n*_+s*w+r*S+a*A;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/H;return t[0]=_*C,t[1]=(E*f*a-p*M*a-E*r*m+s*M*m+p*r*g-s*f*g)*C,t[2]=(h*M*a-E*c*a+E*r*d-s*M*d-h*r*g+s*c*g)*C,t[3]=(p*c*a-h*f*a-p*r*d+s*f*d+h*r*m-s*c*m)*C,t[4]=w*C,t[5]=(u*M*a-x*f*a+x*r*m-n*M*m-u*r*g+n*f*g)*C,t[6]=(x*c*a-o*M*a-x*r*d+n*M*d+o*r*g-n*c*g)*C,t[7]=(o*f*a-u*c*a+u*r*d-n*f*d-o*r*m+n*c*m)*C,t[8]=S*C,t[9]=(x*p*a-u*E*a-x*s*m+n*E*m+u*s*g-n*p*g)*C,t[10]=(o*E*a-x*h*a+x*s*d-n*E*d-o*s*g+n*h*g)*C,t[11]=(u*h*a-o*p*a-u*s*d+n*p*d+o*s*m-n*h*m)*C,t[12]=A*C,t[13]=(u*E*r-x*p*r+x*s*f-n*E*f-u*s*M+n*p*M)*C,t[14]=(x*h*r-o*E*r-x*s*c+n*E*c+o*s*M-n*h*M)*C,t[15]=(o*p*r-u*h*r+u*s*c-n*p*c-o*s*f+n*h*f)*C,this}scale(t){let n=this.elements,{x:s,y:r,z:a}=t;return n[0]*=s,n[4]*=r,n[8]*=a,n[1]*=s,n[5]*=r,n[9]*=a,n[2]*=s,n[6]*=r,n[10]*=a,n[3]*=s,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,r))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),r=Math.sin(n),a=1-s,{x:o,y:h,z:c}=t,d=a*o,u=a*h;return this.set(d*o+s,d*h-r*c,d*c+r*h,0,d*h+r*c,u*h+s,u*c-r*o,0,d*c-r*h,u*c+r*o,a*c*c+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,r,a,o){return this.set(1,s,a,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,s){let r=this.elements,{_x:a,_y:o,_z:h,_w:c}=n,d=a+a,u=o+o,p=h+h,f=a*d,m=a*u,x=a*p,E=o*u,M=o*p,g=h*p,_=c*d,w=c*u,S=c*p,{x:A,y:H,z:C}=s;return r[0]=(1-(E+g))*A,r[1]=(m+S)*A,r[2]=(x-w)*A,r[3]=0,r[4]=(m-S)*H,r[5]=(1-(f+g))*H,r[6]=(M+_)*H,r[7]=0,r[8]=(x+w)*C,r[9]=(M-_)*C,r[10]=(1-(f+E))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,s){let r=this.elements,a=Xn.set(r[0],r[1],r[2]).length(),o=Xn.set(r[4],r[5],r[6]).length(),h=Xn.set(r[8],r[9],r[10]).length();if(this.determinant()<0)a=-a;t.x=r[12],t.y=r[13],t.z=r[14],Xe.copy(this);let d=1/a,u=1/o,p=1/h;return Xe.elements[0]*=d,Xe.elements[1]*=d,Xe.elements[2]*=d,Xe.elements[4]*=u,Xe.elements[5]*=u,Xe.elements[6]*=u,Xe.elements[8]*=p,Xe.elements[9]*=p,Xe.elements[10]*=p,n.setFromRotationMatrix(Xe),s.x=a,s.y=o,s.z=h,this}makePerspective(t,n,s,r,a,o,h=2000){let c=this.elements,d=2*a/(n-t),u=2*a/(s-r),p=(n+t)/(n-t),f=(s+r)/(s-r),m,x;if(h===2000)m=-(o+a)/(o-a),x=-2*o*a/(o-a);else if(h===2001)m=-o/(o-a),x=-o*a/(o-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,s,r,a,o,h=2000){let c=this.elements,d=1/(n-t),u=1/(s-r),p=1/(o-a),f=(n+t)*d,m=(s+r)*u,x,E;if(h===2000)x=(o+a)*p,E=-2*p;else if(h===2001)x=a*p,E=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=E,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let r=0;r<16;r++)if(n[r]!==s[r])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var Xn=new F,Xe=new he,Eo=new F(0,0,0),bo=new F(1,1,1),gn=new F,ki=new F,Be=new F,Dr=new he,Ur=new Un;class Qe{constructor(t=0,n=0,s=0,r=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,r=this._order){return this._x=t,this._y=n,this._z=s,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let r=t.elements,a=r[0],o=r[4],h=r[8],c=r[1],d=r[5],u=r[9],p=r[2],f=r[6],m=r[10];switch(n){case"XYZ":if(this._y=Math.asin(Fe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,a);else this._x=Math.atan2(f,d),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(h,m),this._z=Math.atan2(c,d);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,d);else this._y=0,this._z=Math.atan2(c,a);break;case"ZYX":if(this._y=Math.asin(-Fe(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(f,m),this._z=Math.atan2(c,a);else this._x=0,this._z=Math.atan2(-o,d);break;case"YZX":if(this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-u,d),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(h,m);break;case"XZY":if(this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(f,d),this._y=Math.atan2(h,a);else this._x=Math.atan2(-u,m),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return Dr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dr,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ur.setFromEuler(this),this.setFromQuaternion(Ur,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class or{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var To=0,Nr=new F,qn=new Un,nn=new he,Gi=new F,vi=new F,wo=new F,Ao=new Un,Fr=new F(1,0,0),Or=new F(0,1,0),Br=new F(0,0,1),zr={type:"added"},Ro={type:"removed"},Yn={type:"childadded",child:null},Ps={type:"childremoved",child:null};class _e extends Dn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();let t=new F,n=new Qe,s=new Un,r=new F(1,1,1);function a(){s.setFromEuler(n,!1)}function o(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new he},normalMatrix:{value:new Gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return qn.setFromAxisAngle(t,n),this.quaternion.multiply(qn),this}rotateOnWorldAxis(t,n){return qn.setFromAxisAngle(t,n),this.quaternion.premultiply(qn),this}rotateX(t){return this.rotateOnAxis(Fr,t)}rotateY(t){return this.rotateOnAxis(Or,t)}rotateZ(t){return this.rotateOnAxis(Br,t)}translateOnAxis(t,n){return Nr.copy(t).applyQuaternion(this.quaternion),this.position.add(Nr.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Fr,t)}translateY(t){return this.translateOnAxis(Or,t)}translateZ(t){return this.translateOnAxis(Br,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)Gi.copy(t);else Gi.set(t,n,s);let r=this.parent;if(this.updateWorldMatrix(!0,!1),vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)nn.lookAt(vi,Gi,this.up);else nn.lookAt(Gi,vi,this.up);if(this.quaternion.setFromRotationMatrix(nn),r)nn.extractRotation(r.matrixWorld),qn.setFromRotationMatrix(nn),this.quaternion.premultiply(qn.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zr),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(Ro),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld);return t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zr),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,r=this.children.length;s<r;s++){let o=this.children[s].getObjectByProperty(t,n);if(o!==void 0)return o}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,t,wo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,Ao,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let r={};if(r.uuid=this.uuid,r.type=this.type,this.name!=="")r.name=this.name;if(this.castShadow===!0)r.castShadow=!0;if(this.receiveShadow===!0)r.receiveShadow=!0;if(this.visible===!1)r.visible=!1;if(this.frustumCulled===!1)r.frustumCulled=!1;if(this.renderOrder!==0)r.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)r.userData=this.userData;if(r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1)r.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)r.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((h)=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)r.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius};if(this.boundingBox!==null)r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}}function a(h,c){if(h[c.uuid]===void 0)h[c.uuid]=c.toJSON(t);return c.uuid}if(this.isScene){if(this.background){if(this.background.isColor)r.background=this.background.toJSON();else if(this.background.isTexture)r.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)r.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let c=h.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let p=c[d];a(t.shapes,p)}else a(t.shapes,c)}}if(this.isSkinnedMesh){if(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let c=0,d=this.material.length;c<d;c++)h.push(a(t.materials,this.material[c]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let c=this.animations[h];r.animations.push(a(t.animations,c))}}if(n){let h=o(t.geometries),c=o(t.materials),d=o(t.textures),u=o(t.images),p=o(t.shapes),f=o(t.skeletons),m=o(t.animations),x=o(t.nodes);if(h.length>0)s.geometries=h;if(c.length>0)s.materials=c;if(d.length>0)s.textures=d;if(u.length>0)s.images=u;if(p.length>0)s.shapes=p;if(f.length>0)s.skeletons=f;if(m.length>0)s.animations=m;if(x.length>0)s.nodes=x}return s.object=r,s;function o(h){let c=[];for(let d in h){let u=h[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let r=t.children[s];this.add(r.clone())}return this}}_e.DEFAULT_UP=new F(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new F,sn=new F,Ls=new F,rn=new F,Zn=new F,Jn=new F,Hr=new F,Ds=new F,Us=new F,Ns=new F,Fs=new ce,Os=new ce,Bs=new ce;class We{constructor(t=new F,n=new F,s=new F){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,r){r.subVectors(s,n),qe.subVectors(t,n),r.cross(qe);let a=r.lengthSq();if(a>0)return r.multiplyScalar(1/Math.sqrt(a));return r.set(0,0,0)}static getBarycoord(t,n,s,r,a){qe.subVectors(r,n),sn.subVectors(s,n),Ls.subVectors(t,n);let o=qe.dot(qe),h=qe.dot(sn),c=qe.dot(Ls),d=sn.dot(sn),u=sn.dot(Ls),p=o*d-h*h;if(p===0)return a.set(0,0,0),null;let f=1/p,m=(d*c-h*u)*f,x=(o*u-h*c)*f;return a.set(1-m-x,x,m)}static containsPoint(t,n,s,r){if(this.getBarycoord(t,n,s,r,rn)===null)return!1;return rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,n,s,r,a,o,h,c){if(this.getBarycoord(t,n,s,r,rn)===null){if(c.x=0,c.y=0,"z"in c)c.z=0;if("w"in c)c.w=0;return null}return c.setScalar(0),c.addScaledVector(a,rn.x),c.addScaledVector(o,rn.y),c.addScaledVector(h,rn.z),c}static getInterpolatedAttribute(t,n,s,r,a,o){return Fs.setScalar(0),Os.setScalar(0),Bs.setScalar(0),Fs.fromBufferAttribute(t,n),Os.fromBufferAttribute(t,s),Bs.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Fs,a.x),o.addScaledVector(Os,a.y),o.addScaledVector(Bs,a.z),o}static isFrontFacing(t,n,s,r){return qe.subVectors(s,n),sn.subVectors(t,n),qe.cross(sn).dot(r)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,r){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,s,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),qe.cross(sn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return We.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return We.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,r,a){return We.getInterpolation(t,this.a,this.b,this.c,n,s,r,a)}containsPoint(t){return We.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return We.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,r=this.b,a=this.c,o,h;Zn.subVectors(r,s),Jn.subVectors(a,s),Ds.subVectors(t,s);let c=Zn.dot(Ds),d=Jn.dot(Ds);if(c<=0&&d<=0)return n.copy(s);Us.subVectors(t,r);let u=Zn.dot(Us),p=Jn.dot(Us);if(u>=0&&p<=u)return n.copy(r);let f=c*p-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),n.copy(s).addScaledVector(Zn,o);Ns.subVectors(t,a);let m=Zn.dot(Ns),x=Jn.dot(Ns);if(x>=0&&m<=x)return n.copy(a);let E=m*d-c*x;if(E<=0&&d>=0&&x<=0)return h=d/(d-x),n.copy(s).addScaledVector(Jn,h);let M=u*x-m*p;if(M<=0&&p-u>=0&&m-x>=0)return Hr.subVectors(a,r),h=(p-u)/(p-u+(m-x)),n.copy(r).addScaledVector(Hr,h);let g=1/(M+E+f);return o=E*g,h=f*g,n.copy(s).addScaledVector(Zn,o).addScaledVector(Jn,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var La={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function zs(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class zt{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let r=t;if(r&&r.isColor)this.copy(r);else if(typeof r==="number")this.setHex(r);else if(typeof r==="string")this.setStyle(r)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,n),this}setRGB(t,n,s,r=ee.workingColorSpace){return this.r=t,this.g=n,this.b=s,ee.toWorkingColorSpace(this,r),this}setHSL(t,n,s,r=ee.workingColorSpace){if(t=mo(t,1),n=Fe(n,0,1),s=Fe(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,o=2*s-a;this.r=zs(o,a,t+0.3333333333333333),this.g=zs(o,a,t),this.b=zs(o,a,t-0.3333333333333333)}return ee.toWorkingColorSpace(this,r),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=r[1],h=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(o===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=La[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ee.fromWorkingColorSpace(Re.copy(this),t),Math.round(Fe(Re.r*255,0,255))*65536+Math.round(Fe(Re.g*255,0,255))*256+Math.round(Fe(Re.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ee.workingColorSpace){ee.fromWorkingColorSpace(Re.copy(this),n);let{r:s,g:r,b:a}=Re,o=Math.max(s,r,a),h=Math.min(s,r,a),c,d,u=(h+o)/2;if(h===o)c=0,d=0;else{let p=o-h;switch(d=u<=0.5?p/(o+h):p/(2-o-h),o){case s:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-s)/p+2;break;case a:c=(s-r)/p+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,n=ee.workingColorSpace){return ee.fromWorkingColorSpace(Re.copy(this),n),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t="srgb"){ee.fromWorkingColorSpace(Re.copy(this),t);let{r:n,g:s,b:r}=Re;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${r.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(r*255)})`}offsetHSL(t,n,s){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+n,_n.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(_n),t.getHSL(Wi);let s=Ss(_n.h,Wi.h,n),r=Ss(_n.s,Wi.s,n),a=Ss(_n.l,Wi.l,n);return this.setHSL(s,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,r=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*r,this.g=a[1]*n+a[4]*s+a[7]*r,this.b=a[2]*n+a[5]*s+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Re=new zt;zt.NAMES=La;var Co=0;class En extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=yn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(r&&r.isColor)r.set(s);else if(r&&r.isVector3&&(s&&s.isVector3))r.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function r(a){let o=[];for(let h in a){let c=a[h];delete c.metadata,o.push(c)}return o}if(n){let a=r(t.textures),o=r(t.images);if(a.length>0)s.textures=a;if(o.length>0)s.images=o}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let r=n.length;s=Array(r);for(let a=0;a!==r;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ii extends En{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var ye=new F,Vi=new Zt;class Te{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=n.array[s+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Vi.fromBufferAttribute(this,n),Vi.applyMatrix3(t),this.setXY(n,Vi.x,Vi.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)ye.fromBufferAttribute(this,n),ye.applyMatrix3(t),this.setXYZ(n,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)ye.fromBufferAttribute(this,n),ye.applyMatrix4(t),this.setXYZ(n,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)ye.fromBufferAttribute(this,n),ye.applyNormalMatrix(t),this.setXYZ(n,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)ye.fromBufferAttribute(this,n),ye.transformDirection(t),this.setXYZ(n,ye.x,ye.y,ye.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=Ke(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=oe(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Ke(n,this.array);return n}setX(t,n){if(this.normalized)n=oe(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Ke(n,this.array);return n}setY(t,n){if(this.normalized)n=oe(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Ke(n,this.array);return n}setZ(t,n){if(this.normalized)n=oe(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Ke(n,this.array);return n}setW(t,n){if(this.normalized)n=oe(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=oe(n,this.array),s=oe(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,r){if(t*=this.itemSize,this.normalized)n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=r,this}setXYZW(t,n,s,r,a){if(t*=this.itemSize,this.normalized)n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array),a=oe(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class lr extends Te{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class cr extends Te{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class we extends Te{constructor(t,n,s){super(new Float32Array(t),n,s)}}var Io=0,Ge=new he,Hs=new _e,$n=new F,ze=new Sn,yi=new Sn,be=new F;class Ie extends Dn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Io++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Ra(t))?cr:lr)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new Gt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let r=this.attributes.tangent;if(r!==void 0)r.transformDirection(t),r.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,n,s){return Ge.makeTranslation(t,n,s),this.applyMatrix4(Ge),this}scale(t,n,s){return Ge.makeScale(t,n,s),this.applyMatrix4(Ge),this}lookAt(t){return Hs.lookAt(t),Hs.updateMatrix(),this.applyMatrix4(Hs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(s,3))}else{for(let s=0,r=n.count;s<r;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Sn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){let a=n[s];if(ze.setFromBufferAttribute(a),this.morphTargetsRelative)be.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(be);else this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Nn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let s=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){let h=n[a];if(yi.setFromBufferAttribute(h),this.morphTargetsRelative)be.addVectors(ze.min,yi.min),ze.expandByPoint(be),be.addVectors(ze.max,yi.max),ze.expandByPoint(be);else ze.expandByPoint(yi.min),ze.expandByPoint(yi.max)}ze.getCenter(s);let r=0;for(let a=0,o=t.count;a<o;a++)be.fromBufferAttribute(t,a),r=Math.max(r,s.distanceToSquared(be));if(n)for(let a=0,o=n.length;a<o;a++){let h=n[a],c=this.morphTargetsRelative;for(let d=0,u=h.count;d<u;d++){if(be.fromBufferAttribute(h,d),c)$n.fromBufferAttribute(t,d),be.add($n);r=Math.max(r,s.distanceToSquared(be))}}if(this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:r,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Te(new Float32Array(4*s.count),4));let o=this.getAttribute("tangent"),h=[],c=[];for(let P=0;P<s.count;P++)h[P]=new F,c[P]=new F;let d=new F,u=new F,p=new F,f=new Zt,m=new Zt,x=new Zt,E=new F,M=new F;function g(P,W,b){d.fromBufferAttribute(s,P),u.fromBufferAttribute(s,W),p.fromBufferAttribute(s,b),f.fromBufferAttribute(a,P),m.fromBufferAttribute(a,W),x.fromBufferAttribute(a,b),u.sub(d),p.sub(d),m.sub(f),x.sub(f);let T=1/(m.x*x.y-x.x*m.y);if(!isFinite(T))return;E.copy(u).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(T),M.copy(p).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(T),h[P].add(E),h[W].add(E),h[b].add(E),c[P].add(M),c[W].add(M),c[b].add(M)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let P=0,W=_.length;P<W;++P){let b=_[P],{start:T,count:L}=b;for(let k=T,G=T+L;k<G;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new F,S=new F,A=new F,H=new F;function C(P){A.fromBufferAttribute(r,P),H.copy(A);let W=h[P];w.copy(W),w.sub(A.multiplyScalar(A.dot(W))).normalize(),S.crossVectors(H,W);let T=S.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,T)}for(let P=0,W=_.length;P<W;++P){let b=_[P],{start:T,count:L}=b;for(let k=T,G=T+L;k<G;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Te(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let f=0,m=s.count;f<m;f++)s.setXYZ(f,0,0,0);let r=new F,a=new F,o=new F,h=new F,c=new F,d=new F,u=new F,p=new F;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),E=t.getX(f+1),M=t.getX(f+2);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,E),o.fromBufferAttribute(n,M),u.subVectors(o,a),p.subVectors(r,a),u.cross(p),h.fromBufferAttribute(s,x),c.fromBufferAttribute(s,E),d.fromBufferAttribute(s,M),h.add(u),c.add(u),d.add(u),s.setXYZ(x,h.x,h.y,h.z),s.setXYZ(E,c.x,c.y,c.z),s.setXYZ(M,d.x,d.y,d.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,a),p.subVectors(r,a),u.cross(p),s.setXYZ(f+0,u.x,u.y,u.z),s.setXYZ(f+1,u.x,u.y,u.z),s.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)be.fromBufferAttribute(t,n),be.normalize(),t.setXYZ(n,be.x,be.y,be.z)}toNonIndexed(){function t(h,c){let{array:d,itemSize:u,normalized:p}=h,f=new d.constructor(c.length*u),m=0,x=0;for(let E=0,M=c.length;E<M;E++){if(h.isInterleavedBufferAttribute)m=c[E]*h.data.stride+h.offset;else m=c[E]*u;for(let g=0;g<u;g++)f[x++]=d[m++]}return new Te(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Ie,s=this.index.array,r=this.attributes;for(let h in r){let c=r[h],d=t(c,s);n.setAttribute(h,d)}let a=this.morphAttributes;for(let h in a){let c=[],d=a[h];for(let u=0,p=d.length;u<p;u++){let f=d[u],m=t(f,s);c.push(m)}n.morphAttributes[h]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let c=this.parameters;for(let d in c)if(c[d]!==void 0)t[d]=c[d];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let c in s){let d=s[c];t.data.attributes[c]=d.toJSON(t.data)}let r={},a=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let p=0,f=d.length;p<f;p++){let m=d[p];u.push(m.toJSON(t.data))}if(u.length>0)r[c]=u,a=!0}if(a)t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;if(o.length>0)t.data.groups=JSON.parse(JSON.stringify(o));let h=this.boundingSphere;if(h!==null)t.data.boundingSphere={center:h.center.toArray(),radius:h.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let r=t.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(n))}let a=t.morphAttributes;for(let d in a){let u=[],p=a[d];for(let f=0,m=p.length;f<m;f++)u.push(p[f].clone(n));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,u=o.length;d<u;d++){let p=o[d];this.addGroup(p.start,p.count,p.materialIndex)}let h=t.boundingBox;if(h!==null)this.boundingBox=h.clone();let c=t.boundingSphere;if(c!==null)this.boundingSphere=c.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var kr=new he,An=new ar,Xi=new Nn,Gr=new F,qi=new F,Yi=new F,Zi=new F,ks=new F,Ji=new F,Wr=new F,$i=new F;class Wt extends _e{constructor(t=new Ie,n=new Ii){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,n){let s=this.geometry,r=s.attributes.position,a=s.morphAttributes.position,o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(a&&h){Ji.set(0,0,0);for(let c=0,d=a.length;c<d;c++){let u=h[c],p=a[c];if(u===0)continue;if(ks.fromBufferAttribute(p,t),o)Ji.addScaledVector(ks,u);else Ji.addScaledVector(ks.sub(n),u)}n.add(Ji)}return n}raycast(t,n){let s=this.geometry,r=this.material,a=this.matrixWorld;if(r===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Xi.copy(s.boundingSphere),Xi.applyMatrix4(a),An.copy(t.ray).recast(t.near),Xi.containsPoint(An.origin)===!1){if(An.intersectSphere(Xi,Gr)===null)return;if(An.origin.distanceToSquared(Gr)>(t.far-t.near)**2)return}if(kr.copy(a).invert(),An.copy(t.ray).applyMatrix4(kr),s.boundingBox!==null){if(An.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,An)}_computeIntersections(t,n,s){let r,a=this.geometry,o=this.material,h=a.index,c=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,{groups:f,drawRange:m}=a;if(h!==null)if(Array.isArray(o))for(let x=0,E=f.length;x<E;x++){let M=f[x],g=o[M.materialIndex],_=Math.max(M.start,m.start),w=Math.min(h.count,Math.min(M.start+M.count,m.start+m.count));for(let S=_,A=w;S<A;S+=3){let H=h.getX(S),C=h.getX(S+1),P=h.getX(S+2);if(r=Ki(this,g,t,s,d,u,p,H,C,P),r)r.faceIndex=Math.floor(S/3),r.face.materialIndex=M.materialIndex,n.push(r)}}else{let x=Math.max(0,m.start),E=Math.min(h.count,m.start+m.count);for(let M=x,g=E;M<g;M+=3){let _=h.getX(M),w=h.getX(M+1),S=h.getX(M+2);if(r=Ki(this,o,t,s,d,u,p,_,w,S),r)r.faceIndex=Math.floor(M/3),n.push(r)}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,E=f.length;x<E;x++){let M=f[x],g=o[M.materialIndex],_=Math.max(M.start,m.start),w=Math.min(c.count,Math.min(M.start+M.count,m.start+m.count));for(let S=_,A=w;S<A;S+=3){let H=S,C=S+1,P=S+2;if(r=Ki(this,g,t,s,d,u,p,H,C,P),r)r.faceIndex=Math.floor(S/3),r.face.materialIndex=M.materialIndex,n.push(r)}}else{let x=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let M=x,g=E;M<g;M+=3){let _=M,w=M+1,S=M+2;if(r=Ki(this,o,t,s,d,u,p,_,w,S),r)r.faceIndex=Math.floor(M/3),n.push(r)}}}}function Po(t,n,s,r,a,o,h,c){let d;if(n.side===1)d=r.intersectTriangle(h,o,a,!0,c);else d=r.intersectTriangle(a,o,h,n.side===0,c);if(d===null)return null;$i.copy(c),$i.applyMatrix4(t.matrixWorld);let u=s.ray.origin.distanceTo($i);if(u<s.near||u>s.far)return null;return{distance:u,point:$i.clone(),object:t}}function Ki(t,n,s,r,a,o,h,c,d,u){t.getVertexPosition(c,qi),t.getVertexPosition(d,Yi),t.getVertexPosition(u,Zi);let p=Po(t,n,s,r,qi,Yi,Zi,Wr);if(p){let f=new F;if(We.getBarycoord(Wr,qi,Yi,Zi,f),a)p.uv=We.getInterpolatedAttribute(a,c,d,u,f,new Zt);if(o)p.uv1=We.getInterpolatedAttribute(o,c,d,u,f,new Zt);if(h){if(p.normal=We.getInterpolatedAttribute(h,c,d,u,f,new F),p.normal.dot(r.direction)>0)p.normal.multiplyScalar(-1)}let m={a:c,b:d,c:u,normal:new F,materialIndex:0};We.getNormal(qi,Yi,Zi,m.normal),p.face=m,p.barycoord=f}return p}class xe extends Ie{constructor(t=1,n=1,s=1,r=1,a=1,o=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:r,heightSegments:a,depthSegments:o};let h=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let c=[],d=[],u=[],p=[],f=0,m=0;x("z","y","x",-1,-1,s,n,t,o,a,0),x("z","y","x",1,-1,s,n,-t,o,a,1),x("x","z","y",1,1,t,s,n,r,o,2),x("x","z","y",1,-1,t,s,-n,r,o,3),x("x","y","z",1,-1,t,n,s,r,a,4),x("x","y","z",-1,-1,t,n,-s,r,a,5),this.setIndex(c),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2));function x(E,M,g,_,w,S,A,H,C,P,W){let b=S/C,T=A/P,L=S/2,k=A/2,G=H/2,q=C+1,Q=P+1,X=0,st=0,V=new F;for(let dt=0;dt<Q;dt++){let ht=dt*T-k;for(let Nt=0;Nt<q;Nt++){let qt=Nt*b-L;V[E]=qt*_,V[M]=ht*w,V[g]=G,d.push(V.x,V.y,V.z),V[E]=0,V[M]=0,V[g]=H>0?1:-1,u.push(V.x,V.y,V.z),p.push(Nt/C),p.push(1-dt/P),X+=1}}for(let dt=0;dt<P;dt++)for(let ht=0;ht<C;ht++){let Nt=f+ht+q*dt,qt=f+ht+q*(dt+1),K=f+(ht+1)+q*(dt+1),lt=f+(ht+1)+q*dt;c.push(Nt,qt,lt),c.push(qt,K,lt),st+=6}h.addGroup(m,st,W),m+=st,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function oi(t){let n={};for(let s in t){n[s]={};for(let r in t[s]){let a=t[s][r];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][r]=null;else n[s][r]=a.clone();else if(Array.isArray(a))n[s][r]=a.slice();else n[s][r]=a}}return n}function Ue(t){let n={};for(let s=0;s<t.length;s++){let r=oi(t[s]);for(let a in r)n[a]=r[a]}return n}function Lo(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function Da(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return ee.workingColorSpace}var Do={clone:oi,merge:Ue},Uo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,No=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends En{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uo,this.fragmentShader=No,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=Lo(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;if(o&&o.isTexture)n.uniforms[r]={type:"t",value:o.toJSON(t).uuid};else if(o&&o.isColor)n.uniforms[r]={type:"c",value:o.getHex()};else if(o&&o.isVector2)n.uniforms[r]={type:"v2",value:o.toArray()};else if(o&&o.isVector3)n.uniforms[r]={type:"v3",value:o.toArray()};else if(o&&o.isVector4)n.uniforms[r]={type:"v4",value:o.toArray()};else if(o&&o.isMatrix3)n.uniforms[r]={type:"m3",value:o.toArray()};else if(o&&o.isMatrix4)n.uniforms[r]={type:"m4",value:o.toArray()};else n.uniforms[r]={value:o}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let r in this.extensions)if(this.extensions[r]===!0)s[r]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class hr extends _e{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var xn=new F,Vr=new Zt,Xr=new Zt;class Ne extends hr{constructor(t=50,n=1,s=0.1,r=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Ms*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){xn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,n){return this.getViewBounds(t,Vr,Xr),n.subVectors(Xr,Vr)}setViewOffset(t,n,s,r,a,o){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ms*0.5*this.fov)/this.zoom,s=2*n,r=this.aspect*s,a=-0.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:c,fullHeight:d}=o;a+=o.offsetX*r/c,n-=o.offsetY*s/d,r*=o.width/c,s*=o.height/d}let h=this.filmOffset;if(h!==0)a+=t*h/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+r,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var Kn=-90,Qn=1;class Ua extends _e{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ne(Kn,Qn,t,n);r.layers=this.layers,this.add(r);let a=new Ne(Kn,Qn,t,n);a.layers=this.layers,this.add(a);let o=new Ne(Kn,Qn,t,n);o.layers=this.layers,this.add(o);let h=new Ne(Kn,Qn,t,n);h.layers=this.layers,this.add(h);let c=new Ne(Kn,Qn,t,n);c.layers=this.layers,this.add(c);let d=new Ne(Kn,Qn,t,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,r,a,o,h,c]=n;for(let d of n)this.remove(d);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of n)this.add(d),d.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:r}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,o,h,c,d,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,r),t.render(n,a),t.setRenderTarget(s,1,r),t.render(n,o),t.setRenderTarget(s,2,r),t.render(n,h),t.setRenderTarget(s,3,r),t.render(n,c),t.setRenderTarget(s,4,r),t.render(n,d),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,r),t.render(n,u),t.setRenderTarget(p,f,m),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class ur extends Ce{constructor(t,n,s,r,a,o,h,c,d,u){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,r,a,o,h,c,d,u);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Na extends Mn{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},r=[s,s,s,s,s,s];this.texture=new ur(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xe(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:oi(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new Wt(r,a),h=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new Ua(1,10,this).update(t,o),n.minFilter=h,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,s,r){let a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,s,r);t.setRenderTarget(a)}}var Gs=new F,Fo=new F,Oo=new Gt;class vn{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,r){return this.normal.set(t,n,s),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let r=Gs.subVectors(s,n).cross(Fo.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta(Gs),r=this.normal.dot(s);if(r===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/r;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||Oo.getNormalMatrix(t),r=this.coplanarPoint(Gs).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Rn=new Nn,Qi=new F;class ds{constructor(t=new vn,n=new vn,s=new vn,r=new vn,a=new vn,o=new vn){this.planes=[t,n,s,r,a,o]}set(t,n,s,r,a,o){let h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(s),h[3].copy(r),h[4].copy(a),h[5].copy(o),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],c=r[3],d=r[4],u=r[5],p=r[6],f=r[7],m=r[8],x=r[9],E=r[10],M=r[11],g=r[12],_=r[13],w=r[14],S=r[15];if(s[0].setComponents(c-a,f-d,M-m,S-g).normalize(),s[1].setComponents(c+a,f+d,M+m,S+g).normalize(),s[2].setComponents(c+o,f+u,M+x,S+_).normalize(),s[3].setComponents(c-o,f-u,M-x,S-_).normalize(),s[4].setComponents(c-h,f-p,M-E,S-w).normalize(),n===2000)s[5].setComponents(c+h,f+p,M+E,S+w).normalize();else if(n===2001)s[5].setComponents(h,p,E,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Rn.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){return Rn.center.set(0,0,0),Rn.radius=0.7071067811865476,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){let n=this.planes,s=t.center,r=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let r=n[s];if(Qi.x=r.normal.x>0?t.max.x:t.min.x,Qi.y=r.normal.y>0?t.max.y:t.min.y,Qi.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Qi)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fa(){let t=null,n=!1,s=null,r=null;function a(o,h){s(o,h),r=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;r=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(o){s=o},setContext:function(o){t=o}}}function Bo(t){let n=new WeakMap;function s(c,d){let{array:u,usage:p}=c,f=u.byteLength,m=t.createBuffer();t.bindBuffer(d,m),t.bufferData(d,u,p),c.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,d,u){let{array:p,updateRanges:f}=d;if(t.bindBuffer(u,c),f.length===0)t.bufferSubData(u,0,p);else{f.sort((x,E)=>x.start-E.start);let m=0;for(let x=1;x<f.length;x++){let E=f[m],M=f[x];if(M.start<=E.start+E.count+1)E.count=Math.max(E.count,M.start+M.count-E.start);else++m,f[m]=M}f.length=m+1;for(let x=0,E=f.length;x<E;x++){let M=f[x];t.bufferSubData(u,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(c){if(c.isInterleavedBufferAttribute)c=c.data;return n.get(c)}function o(c){if(c.isInterleavedBufferAttribute)c=c.data;let d=n.get(c);if(d)t.deleteBuffer(d.buffer),n.delete(c)}function h(c,d){if(c.isInterleavedBufferAttribute)c=c.data;if(c.isGLBufferAttribute){let p=n.get(c);if(!p||p.version<c.version)n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=n.get(c);if(u===void 0)n.set(c,s(c,d));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,d),u.version=c.version}}return{get:a,remove:o,update:h}}class Fn extends Ie{constructor(t=1,n=1,s=1,r=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:r};let a=t/2,o=n/2,h=Math.floor(s),c=Math.floor(r),d=h+1,u=c+1,p=t/h,f=n/c,m=[],x=[],E=[],M=[];for(let g=0;g<u;g++){let _=g*f-o;for(let w=0;w<d;w++){let S=w*p-a;x.push(S,-_,0),E.push(0,0,1),M.push(w/h),M.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<h;_++){let w=_+d*g,S=_+d*(g+1),A=_+1+d*(g+1),H=_+1+d*g;m.push(w,S,H),m.push(S,A,H)}this.setIndex(m),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(E,3)),this.setAttribute("uv",new we(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}var zo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ho=`#ifdef USE_ALPHAHASH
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
#endif`,ko=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Go=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xo=`#ifdef USE_AOMAP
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
#endif`,qo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yo=`#ifdef USE_BATCHING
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
#endif`,Zo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$o=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ko=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qo=`#ifdef USE_IRIDESCENCE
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
#endif`,jo=`#ifdef USE_BUMPMAP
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
#endif`,tl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,el=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,il=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,al=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ol=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ll=`#define PI 3.141592653589793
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
} // validated`,cl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hl=`vec3 transformedNormal = objectNormal;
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
#endif`,ul=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ml="gl_FragColor = linearToOutputTexel( gl_FragColor );",gl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_l=`#ifdef USE_ENVMAP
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
#endif`,xl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vl=`#ifdef USE_ENVMAP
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
#endif`,yl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ml=`#ifdef USE_ENVMAP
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
#endif`,Sl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,El=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wl=`#ifdef USE_GRADIENTMAP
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
}`,Al=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Il=`uniform bool receiveShadow;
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
#endif`,Pl=`#ifdef USE_ENVMAP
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
#endif`,Ll=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ul=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fl=`PhysicalMaterial material;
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
#endif`,Ol=`struct PhysicalMaterial {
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
}`,Bl=`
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
#endif`;var zl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ql=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zl=`#if defined( USE_POINTS_UV )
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
#endif`,Jl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$l=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ql=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tc=`#ifdef USE_MORPHTARGETS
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
#endif`,ec=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ic=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ac=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oc=`#ifdef USE_NORMALMAP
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
#endif`,lc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_c=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ec=`float getShadowMask() {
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
}`,bc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tc=`#ifdef USE_SKINNING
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
#endif`,wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ac=`#ifdef USE_SKINNING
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
#endif`,Rc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ic=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lc=`#ifdef USE_TRANSMISSION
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
#endif`,Dc=`#ifdef USE_TRANSMISSION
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
#endif`,Uc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zc=`uniform sampler2D t2D;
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
}`,Hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vc=`#include <common>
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
}`,Xc=`#if DEPTH_PACKING == 3200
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
}`,qc=`#define DISTANCE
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
}`,Yc=`#define DISTANCE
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
}`,Zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$c=`uniform float scale;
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
}`,Kc=`uniform vec3 diffuse;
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
}`,Qc=`#include <common>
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
}`,jc=`uniform vec3 diffuse;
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
}`,th=`#define LAMBERT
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
}`,eh=`#define LAMBERT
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
}`,nh=`#define MATCAP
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
}`,ih=`#define MATCAP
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
}`,sh=`#define NORMAL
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
}`,rh=`#define NORMAL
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
}`,ah=`#define PHONG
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
}`,oh=`#define PHONG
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
}`,lh=`#define STANDARD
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
}`,ch=`#define STANDARD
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
}`,hh=`#define TOON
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
}`,uh=`#define TOON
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
}`,dh=`uniform float size;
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
}`,fh=`uniform vec3 diffuse;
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
}`,ph=`#include <common>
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
}`,mh=`uniform vec3 color;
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
}`,gh=`uniform float rotation;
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
}`,_h=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:zo,alphahash_pars_fragment:Ho,alphamap_fragment:ko,alphamap_pars_fragment:Go,alphatest_fragment:Wo,alphatest_pars_fragment:Vo,aomap_fragment:Xo,aomap_pars_fragment:qo,batching_pars_vertex:Yo,batching_vertex:Zo,begin_vertex:Jo,beginnormal_vertex:$o,bsdfs:Ko,iridescence_fragment:Qo,bumpmap_pars_fragment:jo,clipping_planes_fragment:tl,clipping_planes_pars_fragment:el,clipping_planes_pars_vertex:nl,clipping_planes_vertex:il,color_fragment:sl,color_pars_fragment:rl,color_pars_vertex:al,color_vertex:ol,common:ll,cube_uv_reflection_fragment:cl,defaultnormal_vertex:hl,displacementmap_pars_vertex:ul,displacementmap_vertex:dl,emissivemap_fragment:fl,emissivemap_pars_fragment:pl,colorspace_fragment:ml,colorspace_pars_fragment:gl,envmap_fragment:_l,envmap_common_pars_fragment:xl,envmap_pars_fragment:vl,envmap_pars_vertex:yl,envmap_physical_pars_fragment:Pl,envmap_vertex:Ml,fog_vertex:Sl,fog_pars_vertex:El,fog_fragment:bl,fog_pars_fragment:Tl,gradientmap_pars_fragment:wl,lightmap_pars_fragment:Al,lights_lambert_fragment:Rl,lights_lambert_pars_fragment:Cl,lights_pars_begin:Il,lights_toon_fragment:Ll,lights_toon_pars_fragment:Dl,lights_phong_fragment:Ul,lights_phong_pars_fragment:Nl,lights_physical_fragment:Fl,lights_physical_pars_fragment:Ol,lights_fragment_begin:Bl,lights_fragment_maps:zl,lights_fragment_end:Hl,logdepthbuf_fragment:kl,logdepthbuf_pars_fragment:Gl,logdepthbuf_pars_vertex:Wl,logdepthbuf_vertex:Vl,map_fragment:Xl,map_pars_fragment:ql,map_particle_fragment:Yl,map_particle_pars_fragment:Zl,metalnessmap_fragment:Jl,metalnessmap_pars_fragment:$l,morphinstance_vertex:Kl,morphcolor_vertex:Ql,morphnormal_vertex:jl,morphtarget_pars_vertex:tc,morphtarget_vertex:ec,normal_fragment_begin:nc,normal_fragment_maps:ic,normal_pars_fragment:sc,normal_pars_vertex:rc,normal_vertex:ac,normalmap_pars_fragment:oc,clearcoat_normal_fragment_begin:lc,clearcoat_normal_fragment_maps:cc,clearcoat_pars_fragment:hc,iridescence_pars_fragment:uc,opaque_fragment:dc,packing:fc,premultiplied_alpha_fragment:pc,project_vertex:mc,dithering_fragment:gc,dithering_pars_fragment:_c,roughnessmap_fragment:xc,roughnessmap_pars_fragment:vc,shadowmap_pars_fragment:yc,shadowmap_pars_vertex:Mc,shadowmap_vertex:Sc,shadowmask_pars_fragment:Ec,skinbase_vertex:bc,skinning_pars_vertex:Tc,skinning_vertex:wc,skinnormal_vertex:Ac,specularmap_fragment:Rc,specularmap_pars_fragment:Cc,tonemapping_fragment:Ic,tonemapping_pars_fragment:Pc,transmission_fragment:Lc,transmission_pars_fragment:Dc,uv_pars_fragment:Uc,uv_pars_vertex:Nc,uv_vertex:Fc,worldpos_vertex:Oc,background_vert:Bc,background_frag:zc,backgroundCube_vert:Hc,backgroundCube_frag:kc,cube_vert:Gc,cube_frag:Wc,depth_vert:Vc,depth_frag:Xc,distanceRGBA_vert:qc,distanceRGBA_frag:Yc,equirect_vert:Zc,equirect_frag:Jc,linedashed_vert:$c,linedashed_frag:Kc,meshbasic_vert:Qc,meshbasic_frag:jc,meshlambert_vert:th,meshlambert_frag:eh,meshmatcap_vert:nh,meshmatcap_frag:ih,meshnormal_vert:sh,meshnormal_frag:rh,meshphong_vert:ah,meshphong_frag:oh,meshphysical_vert:lh,meshphysical_frag:ch,meshtoon_vert:hh,meshtoon_frag:uh,points_vert:dh,points_frag:fh,shadow_vert:ph,shadow_frag:mh,sprite_vert:gh,sprite_frag:_h},mt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Zt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},$e={basic:{uniforms:Ue([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ue([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ue([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ue([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ue([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ue([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ue([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ue([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ue([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ue([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ue([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ue([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ue([mt.lights,mt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};$e.physical={uniforms:Ue([$e.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ji={r:0,b:0,g:0},Cn=new Qe,xh=new he;function vh(t,n,s,r,a,o,h){let c=new zt(0),d=o===!0?0:1,u,p,f=null,m=0,x=null;function E(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture)S=(w.backgroundBlurriness>0?s:n).get(S);return S}function M(w){let S=!1,A=E(w);if(A===null)_(c,d);else if(A&&A.isColor)_(A,1),S=!0;let H=t.xr.getEnvironmentBlendMode();if(H==="additive")r.buffers.color.setClear(0,0,0,1,h);else if(H==="alpha-blend")r.buffers.color.setClear(0,0,0,0,h);if(t.autoClear||S)r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(w,S){let A=E(S);if(A&&(A.isCubeTexture||A.mapping===306)){if(p===void 0)p=new Wt(new xe(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:oi($e.backgroundCube.uniforms),vertexShader:$e.backgroundCube.vertexShader,fragmentShader:$e.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(H,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Cn.copy(S.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)Cn.y*=-1,Cn.z*=-1;if(p.material.uniforms.envMap.value=A,p.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(xh.makeRotationFromEuler(Cn)),p.material.toneMapped=ee.getTransfer(A.colorSpace)!=="srgb",f!==A||m!==A.version||x!==t.toneMapping)p.material.needsUpdate=!0,f=A,m=A.version,x=t.toneMapping;p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)}else if(A&&A.isTexture){if(u===void 0)u=new Wt(new Fn(2,2),new on({name:"BackgroundMaterial",uniforms:oi($e.background.uniforms),vertexShader:$e.background.vertexShader,fragmentShader:$e.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u);if(u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=ee.getTransfer(A.colorSpace)!=="srgb",A.matrixAutoUpdate===!0)A.updateMatrix();if(u.material.uniforms.uvTransform.value.copy(A.matrix),f!==A||m!==A.version||x!==t.toneMapping)u.material.needsUpdate=!0,f=A,m=A.version,x=t.toneMapping;u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)}}function _(w,S){w.getRGB(ji,Da(t)),r.buffers.color.setClear(ji.r,ji.g,ji.b,S,h)}return{getClearColor:function(){return c},setClearColor:function(w,S=1){c.set(w),d=S,_(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,_(c,d)},render:M,addToRenderList:g}}function yh(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=m(null),o=a,h=!1;function c(T,L,k,G,q){let Q=!1,X=f(G,k,L);if(o!==X)o=X,u(o.object);if(Q=x(T,G,k,q),Q)E(T,G,k,q);if(q!==null)n.update(q,t.ELEMENT_ARRAY_BUFFER);if(Q||h){if(h=!1,A(T,L,k,G),q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(q).buffer)}}function d(){return t.createVertexArray()}function u(T){return t.bindVertexArray(T)}function p(T){return t.deleteVertexArray(T)}function f(T,L,k){let G=k.wireframe===!0,q=r[T.id];if(q===void 0)q={},r[T.id]=q;let Q=q[L.id];if(Q===void 0)Q={},q[L.id]=Q;let X=Q[G];if(X===void 0)X=m(d()),Q[G]=X;return X}function m(T){let L=[],k=[],G=[];for(let q=0;q<s;q++)L[q]=0,k[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:G,object:T,attributes:{},index:null}}function x(T,L,k,G){let q=o.attributes,Q=L.attributes,X=0,st=k.getAttributes();for(let V in st)if(st[V].location>=0){let ht=q[V],Nt=Q[V];if(Nt===void 0){if(V==="instanceMatrix"&&T.instanceMatrix)Nt=T.instanceMatrix;if(V==="instanceColor"&&T.instanceColor)Nt=T.instanceColor}if(ht===void 0)return!0;if(ht.attribute!==Nt)return!0;if(Nt&&ht.data!==Nt.data)return!0;X++}if(o.attributesNum!==X)return!0;if(o.index!==G)return!0;return!1}function E(T,L,k,G){let q={},Q=L.attributes,X=0,st=k.getAttributes();for(let V in st)if(st[V].location>=0){let ht=Q[V];if(ht===void 0){if(V==="instanceMatrix"&&T.instanceMatrix)ht=T.instanceMatrix;if(V==="instanceColor"&&T.instanceColor)ht=T.instanceColor}let Nt={};if(Nt.attribute=ht,ht&&ht.data)Nt.data=ht.data;q[V]=Nt,X++}o.attributes=q,o.attributesNum=X,o.index=G}function M(){let T=o.newAttributes;for(let L=0,k=T.length;L<k;L++)T[L]=0}function g(T){_(T,0)}function _(T,L){let k=o.newAttributes,G=o.enabledAttributes,q=o.attributeDivisors;if(k[T]=1,G[T]===0)t.enableVertexAttribArray(T),G[T]=1;if(q[T]!==L)t.vertexAttribDivisor(T,L),q[T]=L}function w(){let T=o.newAttributes,L=o.enabledAttributes;for(let k=0,G=L.length;k<G;k++)if(L[k]!==T[k])t.disableVertexAttribArray(k),L[k]=0}function S(T,L,k,G,q,Q,X){if(X===!0)t.vertexAttribIPointer(T,L,k,q,Q);else t.vertexAttribPointer(T,L,k,G,q,Q)}function A(T,L,k,G){M();let q=G.attributes,Q=k.getAttributes(),X=L.defaultAttributeValues;for(let st in Q){let V=Q[st];if(V.location>=0){let dt=q[st];if(dt===void 0){if(st==="instanceMatrix"&&T.instanceMatrix)dt=T.instanceMatrix;if(st==="instanceColor"&&T.instanceColor)dt=T.instanceColor}if(dt!==void 0){let ht=dt.normalized,Nt=dt.itemSize,qt=n.get(dt);if(qt===void 0)continue;let{buffer:K,type:lt,bytesPerElement:Tt}=qt,Pt=lt===t.INT||lt===t.UNSIGNED_INT||dt.gpuType===1013;if(dt.isInterleavedBufferAttribute){let pt=dt.data,Dt=pt.stride,se=dt.offset;if(pt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<V.locationSize;Jt++)_(V.location+Jt,pt.meshPerAttribute);if(T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0)G._maxInstanceCount=pt.meshPerAttribute*pt.count}else for(let Jt=0;Jt<V.locationSize;Jt++)g(V.location+Jt);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Jt=0;Jt<V.locationSize;Jt++)S(V.location+Jt,Nt/V.locationSize,lt,ht,Dt*Tt,(se+Nt/V.locationSize*Jt)*Tt,Pt)}else{if(dt.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)_(V.location+pt,dt.meshPerAttribute);if(T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0)G._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt);t.bindBuffer(t.ARRAY_BUFFER,K);for(let pt=0;pt<V.locationSize;pt++)S(V.location+pt,Nt/V.locationSize,lt,ht,Nt*Tt,Nt/V.locationSize*pt*Tt,Pt)}}else if(X!==void 0){let ht=X[st];if(ht!==void 0)switch(ht.length){case 2:t.vertexAttrib2fv(V.location,ht);break;case 3:t.vertexAttrib3fv(V.location,ht);break;case 4:t.vertexAttrib4fv(V.location,ht);break;default:t.vertexAttrib1fv(V.location,ht)}}}}w()}function H(){W();for(let T in r){let L=r[T];for(let k in L){let G=L[k];for(let q in G)p(G[q].object),delete G[q];delete L[k]}delete r[T]}}function C(T){if(r[T.id]===void 0)return;let L=r[T.id];for(let k in L){let G=L[k];for(let q in G)p(G[q].object),delete G[q];delete L[k]}delete r[T.id]}function P(T){for(let L in r){let k=r[L];if(k[T.id]===void 0)continue;let G=k[T.id];for(let q in G)p(G[q].object),delete G[q];delete k[T.id]}}function W(){if(b(),h=!0,o===a)return;o=a,u(o.object)}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:W,resetDefaultState:b,dispose:H,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:w}}function Mh(t,n,s){let r;function a(u){r=u}function o(u,p){t.drawArrays(r,u,p),s.update(p,r,1)}function h(u,p,f){if(f===0)return;t.drawArraysInstanced(r,u,p,f),s.update(p,r,f)}function c(u,p,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,u,0,p,0,f);let x=0;for(let E=0;E<f;E++)x+=p[E];s.update(x,r,1)}function d(u,p,f,m){if(f===0)return;let x=n.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<u.length;E++)h(u[E],p[E],m[E]);else{x.multiDrawArraysInstancedWEBGL(r,u,0,p,0,m,0,f);let E=0;for(let M=0;M<f;M++)E+=p[M]*m[M];s.update(E,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Sh(t,n,s,r){let a;function o(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let P=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function h(P){if(P!==1023&&r.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function c(P){let W=P===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(P!==1009&&r.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!W)return!1;return!0}function d(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let u=s.precision!==void 0?s.precision:"highp",p=d(u);if(p!==u)console.warn("THREE.WebGLRenderer:",u,"not supported, using",p,"instead."),u=p;let f=s.logarithmicDepthBuffer===!0,m=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),A=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:h,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:A,vertexTextures:H,maxSamples:C}}function Eh(t){let n=this,s=null,r=0,a=!1,o=!1,h=new vn,c=new Gt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let x=f.length!==0||m||r!==0||a;return a=m,r=f.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,m){s=p(f,m,0)},this.setState=function(f,m,x){let{clippingPlanes:E,clipIntersection:M,clipShadows:g}=f,_=t.get(f);if(!a||E===null||E.length===0||o&&!g)if(o)p(null);else u();else{let w=o?0:r,S=w*4,A=_.clippingState||null;d.value=A,A=p(E,m,S,x);for(let H=0;H!==S;++H)A[H]=s[H];_.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function u(){if(d.value!==s)d.value=s,d.needsUpdate=r>0;n.numPlanes=r,n.numIntersection=0}function p(f,m,x,E){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=d.value,E!==!0||g===null){let _=x+M*4,w=m.matrixWorldInverse;if(c.getNormalMatrix(w),g===null||g.length<_)g=new Float32Array(_);for(let S=0,A=x;S!==M;++S,A+=4)h.copy(f[S]).applyMatrix4(w,c),h.normal.toArray(g,A),g[A+3]=h.constant}d.value=g,d.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,g}}function bh(t){let n=new WeakMap;function s(h,c){if(c===303)h.mapping=301;else if(c===304)h.mapping=302;return h}function r(h){if(h&&h.isTexture){let c=h.mapping;if(c===303||c===304)if(n.has(h)){let d=n.get(h).texture;return s(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let u=new Na(d.height);return u.fromEquirectangularTexture(t,h),n.set(h,u),h.addEventListener("dispose",a),s(u.texture,h.mapping)}else return null}}return h}function a(h){let c=h.target;c.removeEventListener("dispose",a);let d=n.get(c);if(d!==void 0)n.delete(c),d.dispose()}function o(){n=new WeakMap}return{get:r,dispose:o}}class dr extends hr{constructor(t=-1,n=1,s=1,r=-1,a=0.1,o=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,r,a,o){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=s-t,o=s+t,h=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,o=a+d*this.view.width,h-=u*this.view.offsetY,c=h-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,h,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var ri=4,qr=[0.125,0.215,0.35,0.446,0.526,0.582],Ln=20,Ws=new dr,Yr=new zt,Vs=null,Xs=0,qs=0,Ys=!1,Pn=(1+Math.sqrt(5))/2,jn=1/Pn,Zr=[new F(-Pn,jn,0),new F(Pn,jn,0),new F(-jn,0,Pn),new F(jn,0,Pn),new F(0,Pn,-jn),new F(0,Pn,jn),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class js{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,r=100){Vs=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,r,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Kr(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=$r(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vs,Xs,qs),this._renderer.xr.enabled=Ys,t.scissorTest=!1,ts(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Vs=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},r=Jr(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Jr(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Th(a)),this._blurMaterial=wh(a,t,n)}return r}_compileMaterial(t){let n=new Wt(this._lodPlanes[0],t);this._renderer.compile(n,Ws)}_sceneToCubeUV(t,n,s,r){let h=new Ne(90,1,n,s),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:p,toneMapping:f}=u;u.getClearColor(Yr),u.toneMapping=0,u.autoClear=!1;let m=new Ii({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new Wt(new xe,m),E=!1,M=t.background;if(M){if(M.isColor)m.color.copy(M),t.background=null,E=!0}else m.color.copy(Yr),E=!0;for(let g=0;g<6;g++){let _=g%3;if(_===0)h.up.set(0,c[g],0),h.lookAt(d[g],0,0);else if(_===1)h.up.set(0,0,c[g]),h.lookAt(0,d[g],0);else h.up.set(0,c[g],0),h.lookAt(0,0,d[g]);let w=this._cubeSize;if(ts(r,_*w,g>2?w:0,w,w),u.setRenderTarget(r),E)u.render(x,h);u.render(t,h)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=M}_textureToCubeUV(t,n){let s=this._renderer,r=t.mapping===301||t.mapping===302;if(r){if(this._cubemapMaterial===null)this._cubemapMaterial=Kr();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=$r();let a=r?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;let c=this._cubeSize;ts(n,0,0,3*c,2*c),s.setRenderTarget(n),s.render(o,Ws)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=Zr[(r-a-1)%Zr.length];this._blur(t,a-1,a,o,h)}n.autoClear=s}_blur(t,n,s,r,a){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,s,r,"latitudinal",a),this._halfBlur(o,t,s,s,r,"longitudinal",a)}_halfBlur(t,n,s,r,a,o,h){let c=this._renderer,d=this._blurMaterial;if(o!=="latitudinal"&&o!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Wt(this._lodPlanes[r],d),f=d.uniforms,m=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Ln-1),E=a/x,M=isFinite(a)?1+Math.floor(u*E):Ln;if(M>Ln)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ln}`);let g=[],_=0;for(let C=0;C<Ln;++C){let P=C/E,W=Math.exp(-P*P/2);if(g.push(W),C===0)_+=W;else if(C<M)_+=2*W}for(let C=0;C<g.length;C++)g[C]=g[C]/_;if(f.envMap.value=t.texture,f.samples.value=M,f.weights.value=g,f.latitudinal.value=o==="latitudinal",h)f.poleAxis.value=h;let{_lodMax:w}=this;f.dTheta.value=x,f.mipInt.value=w-s;let S=this._sizeLods[r],A=3*S*(r>w-ri?r-w+ri:0),H=4*(this._cubeSize-S);ts(n,A,H,3*S,2*S),c.setRenderTarget(n),c.render(p,Ws)}}function Th(t){let n=[],s=[],r=[],a=t,o=t-ri+1+qr.length;for(let h=0;h<o;h++){let c=Math.pow(2,a);s.push(c);let d=1/c;if(h>t-ri)d=qr[h-t+ri-1];else if(h===0)d=0;r.push(d);let u=1/(c-2),p=-u,f=1+u,m=[p,p,f,p,f,f,p,p,f,f,p,f],x=6,E=6,M=3,g=2,_=1,w=new Float32Array(M*E*x),S=new Float32Array(g*E*x),A=new Float32Array(_*E*x);for(let C=0;C<x;C++){let P=C%3*2/3-1,W=C>2?0:-1,b=[P,W,0,P+0.6666666666666666,W,0,P+0.6666666666666666,W+1,0,P,W,0,P+0.6666666666666666,W+1,0,P,W+1,0];w.set(b,M*E*C),S.set(m,g*E*C);let T=[C,C,C,C,C,C];A.set(T,_*E*C)}let H=new Ie;if(H.setAttribute("position",new Te(w,M)),H.setAttribute("uv",new Te(S,g)),H.setAttribute("faceIndex",new Te(A,_)),n.push(H),a>ri)a--}return{lodPlanes:n,sizeLods:s,sigmas:r}}function Jr(t,n,s){let r=new Mn(t,n,s);return r.texture.mapping=306,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ts(t,n,s,r,a){t.viewport.set(n,s,r,a),t.scissor.set(n,s,r,a)}function wh(t,n,s){let r=new Float32Array(Ln),a=new F(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:fr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $r(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kr(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fr(){return`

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
	`}function Ah(t){let n=new WeakMap,s=null;function r(c){if(c&&c.isTexture){let d=c.mapping,u=d===303||d===304,p=d===301||d===302;if(u||p){let f=n.get(c),m=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m){if(s===null)s=new js(t);return f=u?s.fromEquirectangular(c,f):s.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),f.texture}else if(f!==void 0)return f.texture;else{let x=c.image;if(u&&x&&x.height>0||p&&x&&a(x)){if(s===null)s=new js(t);return f=u?s.fromEquirectangular(c):s.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),c.addEventListener("dispose",o),f.texture}else return null}}}return c}function a(c){let d=0,u=6;for(let p=0;p<u;p++)if(c[p]!==void 0)d++;return d===u}function o(c){let d=c.target;d.removeEventListener("dispose",o);let u=n.get(d);if(u!==void 0)n.delete(d),u.dispose()}function h(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:r,dispose:h}}function Rh(t){let n={};function s(r){if(n[r]!==void 0)return n[r];let a;switch(r){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(r)}return n[r]=a,a}return{has:function(r){return s(r)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(r){let a=s(r);if(a===null)Ai("THREE.WebGLRenderer: "+r+" extension not supported.");return a}}}function Ch(t,n,s,r){let a={},o=new WeakMap;function h(f){let m=f.target;if(m.index!==null)n.remove(m.index);for(let E in m.attributes)n.remove(m.attributes[E]);for(let E in m.morphAttributes){let M=m.morphAttributes[E];for(let g=0,_=M.length;g<_;g++)n.remove(M[g])}m.removeEventListener("dispose",h),delete a[m.id];let x=o.get(m);if(x)n.remove(x),o.delete(m);if(r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;s.memory.geometries--}function c(f,m){if(a[m.id]===!0)return m;return m.addEventListener("dispose",h),a[m.id]=!0,s.memory.geometries++,m}function d(f){let m=f.attributes;for(let E in m)n.update(m[E],t.ARRAY_BUFFER);let x=f.morphAttributes;for(let E in x){let M=x[E];for(let g=0,_=M.length;g<_;g++)n.update(M[g],t.ARRAY_BUFFER)}}function u(f){let m=[],x=f.index,E=f.attributes.position,M=0;if(x!==null){let w=x.array;M=x.version;for(let S=0,A=w.length;S<A;S+=3){let H=w[S+0],C=w[S+1],P=w[S+2];m.push(H,C,C,P,P,H)}}else if(E!==void 0){let w=E.array;M=E.version;for(let S=0,A=w.length/3-1;S<A;S+=3){let H=S+0,C=S+1,P=S+2;m.push(H,C,C,P,P,H)}}else return;let g=new((Ra(m))?cr:lr)(m,1);g.version=M;let _=o.get(f);if(_)n.remove(_);o.set(f,g)}function p(f){let m=o.get(f);if(m){let x=f.index;if(x!==null){if(m.version<x.version)u(f)}}else u(f);return o.get(f)}return{get:c,update:d,getWireframeAttribute:p}}function Ih(t,n,s){let r;function a(m){r=m}let o,h;function c(m){o=m.type,h=m.bytesPerElement}function d(m,x){t.drawElements(r,x,o,m*h),s.update(x,r,1)}function u(m,x,E){if(E===0)return;t.drawElementsInstanced(r,x,o,m*h,E),s.update(x,r,E)}function p(m,x,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,o,m,0,E);let g=0;for(let _=0;_<E;_++)g+=x[_];s.update(g,r,1)}function f(m,x,E,M){if(E===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<m.length;_++)u(m[_]/h,x[_],M[_]);else{g.multiDrawElementsInstancedWEBGL(r,x,0,o,m,0,M,0,E);let _=0;for(let w=0;w<E;w++)_+=x[w]*M[w];s.update(_,r,1)}}this.setMode=a,this.setIndex=c,this.render=d,this.renderInstances=u,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function Ph(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,h,c){switch(s.calls++,h){case t.TRIANGLES:s.triangles+=c*(o/3);break;case t.LINES:s.lines+=c*(o/2);break;case t.LINE_STRIP:s.lines+=c*(o-1);break;case t.LINE_LOOP:s.lines+=c*o;break;case t.POINTS:s.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:r}}function Lh(t,n,s){let r=new WeakMap,a=new ce;function o(h,c,d){let u=h.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=p!==void 0?p.length:0,m=r.get(c);if(m===void 0||m.count!==f){let b=function(){P.dispose(),r.delete(c),c.removeEventListener("dispose",b)};if(m!==void 0)m.texture.dispose();let x=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],S=0;if(x===!0)S=1;if(E===!0)S=2;if(M===!0)S=3;let A=c.attributes.position.count*S,H=1;if(A>n.maxTextureSize)H=Math.ceil(A/n.maxTextureSize),A=n.maxTextureSize;let C=new Float32Array(A*H*4*f),P=new rr(C,A,H,f);P.type=1015,P.needsUpdate=!0;let W=S*4;for(let T=0;T<f;T++){let L=g[T],k=_[T],G=w[T],q=A*H*4*T;for(let Q=0;Q<L.count;Q++){let X=Q*W;if(x===!0)a.fromBufferAttribute(L,Q),C[q+X+0]=a.x,C[q+X+1]=a.y,C[q+X+2]=a.z,C[q+X+3]=0;if(E===!0)a.fromBufferAttribute(k,Q),C[q+X+4]=a.x,C[q+X+5]=a.y,C[q+X+6]=a.z,C[q+X+7]=0;if(M===!0)a.fromBufferAttribute(G,Q),C[q+X+8]=a.x,C[q+X+9]=a.y,C[q+X+10]=a.z,C[q+X+11]=G.itemSize===4?a.w:1}}m={count:f,texture:P,size:new Zt(A,H)},r.set(c,m),c.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)d.getUniforms().setValue(t,"morphTexture",h.morphTexture,s);else{let x=0;for(let M=0;M<u.length;M++)x+=u[M];let E=c.morphTargetsRelative?1:1-x;d.getUniforms().setValue(t,"morphTargetBaseInfluence",E),d.getUniforms().setValue(t,"morphTargetInfluences",u)}d.getUniforms().setValue(t,"morphTargetsTexture",m.texture,s),d.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:o}}function Dh(t,n,s,r){let a=new WeakMap;function o(d){let u=r.render.frame,p=d.geometry,f=n.get(d,p);if(a.get(f)!==u)n.update(f),a.set(f,u);if(d.isInstancedMesh){if(d.hasEventListener("dispose",c)===!1)d.addEventListener("dispose",c);if(a.get(d)!==u){if(s.update(d.instanceMatrix,t.ARRAY_BUFFER),d.instanceColor!==null)s.update(d.instanceColor,t.ARRAY_BUFFER);a.set(d,u)}}if(d.isSkinnedMesh){let m=d.skeleton;if(a.get(m)!==u)m.update(),a.set(m,u)}return f}function h(){a=new WeakMap}function c(d){let u=d.target;if(u.removeEventListener("dispose",c),s.remove(u.instanceMatrix),u.instanceColor!==null)s.remove(u.instanceColor)}return{update:o,dispose:h}}class pr extends Ce{constructor(t,n,s,r,a,o,h,c,d,u=1026){if(u!==1026&&u!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&u===1026)s=1014;if(s===void 0&&u===1027)s=1020;super(null,r,a,o,h,c,u,s,d);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=h!==void 0?h:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var Oa=new Ce,Qr=new pr(1,1),Ba=new rr,za=new Pa,Ha=new ur,jr=[],ta=[],ea=new Float32Array(16),na=new Float32Array(9),ia=new Float32Array(4);function li(t,n,s){let r=t[0];if(r<=0||r>0)return t;let a=n*s,o=jr[a];if(o===void 0)o=new Float32Array(a),jr[a]=o;if(n!==0){r.toArray(o,0);for(let h=1,c=0;h!==n;++h)c+=s,t[h].toArray(o,c)}return o}function Se(t,n){if(t.length!==n.length)return!1;for(let s=0,r=t.length;s<r;s++)if(t[s]!==n[s])return!1;return!0}function Ee(t,n){for(let s=0,r=n.length;s<r;s++)t[s]=n[s]}function fs(t,n){let s=ta[n];if(s===void 0)s=new Int32Array(n),ta[n]=s;for(let r=0;r!==n;++r)s[r]=t.allocateTextureUnit();return s}function Uh(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function Nh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Se(s,n))return;t.uniform2fv(this.addr,n),Ee(s,n)}}function Fh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if(Se(s,n))return;t.uniform3fv(this.addr,n),Ee(s,n)}}function Oh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Se(s,n))return;t.uniform4fv(this.addr,n),Ee(s,n)}}function Bh(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(Se(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),Ee(s,n)}else{if(Se(s,r))return;ia.set(r),t.uniformMatrix2fv(this.addr,!1,ia),Ee(s,r)}}function zh(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(Se(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),Ee(s,n)}else{if(Se(s,r))return;na.set(r),t.uniformMatrix3fv(this.addr,!1,na),Ee(s,r)}}function Hh(t,n){let s=this.cache,r=n.elements;if(r===void 0){if(Se(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),Ee(s,n)}else{if(Se(s,r))return;ea.set(r),t.uniformMatrix4fv(this.addr,!1,ea),Ee(s,r)}}function kh(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function Gh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Se(s,n))return;t.uniform2iv(this.addr,n),Ee(s,n)}}function Wh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Se(s,n))return;t.uniform3iv(this.addr,n),Ee(s,n)}}function Vh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Se(s,n))return;t.uniform4iv(this.addr,n),Ee(s,n)}}function Xh(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function qh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Se(s,n))return;t.uniform2uiv(this.addr,n),Ee(s,n)}}function Yh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Se(s,n))return;t.uniform3uiv(this.addr,n),Ee(s,n)}}function Zh(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Se(s,n))return;t.uniform4uiv(this.addr,n),Ee(s,n)}}function Jh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;let o;if(this.type===t.SAMPLER_2D_SHADOW)Qr.compareFunction=515,o=Qr;else o=Oa;s.setTexture2D(n||o,a)}function $h(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTexture3D(n||za,a)}function Kh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTextureCube(n||Ha,a)}function Qh(t,n,s){let r=this.cache,a=s.allocateTextureUnit();if(r[0]!==a)t.uniform1i(this.addr,a),r[0]=a;s.setTexture2DArray(n||Ba,a)}function jh(t){switch(t){case 5126:return Uh;case 35664:return Nh;case 35665:return Fh;case 35666:return Oh;case 35674:return Bh;case 35675:return zh;case 35676:return Hh;case 5124:case 35670:return kh;case 35667:case 35671:return Gh;case 35668:case 35672:return Wh;case 35669:case 35673:return Vh;case 5125:return Xh;case 36294:return qh;case 36295:return Yh;case 36296:return Zh;case 35678:case 36198:case 36298:case 36306:case 35682:return Jh;case 35679:case 36299:case 36307:return $h;case 35680:case 36300:case 36308:case 36293:return Kh;case 36289:case 36303:case 36311:case 36292:return Qh}}function tu(t,n){t.uniform1fv(this.addr,n)}function eu(t,n){let s=li(n,this.size,2);t.uniform2fv(this.addr,s)}function nu(t,n){let s=li(n,this.size,3);t.uniform3fv(this.addr,s)}function iu(t,n){let s=li(n,this.size,4);t.uniform4fv(this.addr,s)}function su(t,n){let s=li(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function ru(t,n){let s=li(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function au(t,n){let s=li(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function ou(t,n){t.uniform1iv(this.addr,n)}function lu(t,n){t.uniform2iv(this.addr,n)}function cu(t,n){t.uniform3iv(this.addr,n)}function hu(t,n){t.uniform4iv(this.addr,n)}function uu(t,n){t.uniform1uiv(this.addr,n)}function du(t,n){t.uniform2uiv(this.addr,n)}function fu(t,n){t.uniform3uiv(this.addr,n)}function pu(t,n){t.uniform4uiv(this.addr,n)}function mu(t,n,s){let r=this.cache,a=n.length,o=fs(s,a);if(!Se(r,o))t.uniform1iv(this.addr,o),Ee(r,o);for(let h=0;h!==a;++h)s.setTexture2D(n[h]||Oa,o[h])}function gu(t,n,s){let r=this.cache,a=n.length,o=fs(s,a);if(!Se(r,o))t.uniform1iv(this.addr,o),Ee(r,o);for(let h=0;h!==a;++h)s.setTexture3D(n[h]||za,o[h])}function _u(t,n,s){let r=this.cache,a=n.length,o=fs(s,a);if(!Se(r,o))t.uniform1iv(this.addr,o),Ee(r,o);for(let h=0;h!==a;++h)s.setTextureCube(n[h]||Ha,o[h])}function xu(t,n,s){let r=this.cache,a=n.length,o=fs(s,a);if(!Se(r,o))t.uniform1iv(this.addr,o),Ee(r,o);for(let h=0;h!==a;++h)s.setTexture2DArray(n[h]||Ba,o[h])}function vu(t){switch(t){case 5126:return tu;case 35664:return eu;case 35665:return nu;case 35666:return iu;case 35674:return su;case 35675:return ru;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return lu;case 35668:case 35672:return cu;case 35669:case 35673:return hu;case 5125:return uu;case 36294:return du;case 36295:return fu;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return mu;case 35679:case 36299:case 36307:return gu;case 35680:case 36300:case 36308:case 36293:return _u;case 36289:case 36303:case 36311:case 36292:return xu}}class ka{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=jh(n.type)}}class Ga{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=vu(n.type)}}class Wa{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let h=r[a];h.setValue(t,n[h.id],s)}}}var Zs=/(\w+)(\])?(\[|\.)?/g;function sa(t,n){t.seq.push(n),t.map[n.id]=n}function yu(t,n,s){let r=t.name,a=r.length;Zs.lastIndex=0;while(!0){let o=Zs.exec(r),h=Zs.lastIndex,c=o[1],d=o[2]==="]",u=o[3];if(d)c=c|0;if(u===void 0||u==="["&&h+2===a){sa(s,u===void 0?new ka(c,t,n):new Ga(c,t,n));break}else{let f=s.map[c];if(f===void 0)f=new Wa(c),sa(s,f);s=f}}}class Ci{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(n,r),o=t.getUniformLocation(n,a.name);yu(a,o,this)}}setValue(t,n,s,r){let a=this.map[n];if(a!==void 0)a.setValue(t,s,r)}setOptional(t,n,s){let r=n[s];if(r!==void 0)this.setValue(t,s,r)}static upload(t,n,s,r){for(let a=0,o=n.length;a!==o;++a){let h=n[a],c=s[h.id];if(c.needsUpdate!==!1)h.setValue(t,c.value,r)}}static seqWithValue(t,n){let s=[];for(let r=0,a=t.length;r!==a;++r){let o=t[r];if(o.id in n)s.push(o)}return s}}function ra(t,n,s){let r=t.createShader(n);return t.shaderSource(r,s),t.compileShader(r),r}var Mu=37297,Su=0;function Eu(t,n){let s=t.split(`
`),r=[],a=Math.max(n-6,0),o=Math.min(n+6,s.length);for(let h=a;h<o;h++){let c=h+1;r.push(`${c===n?">":" "} ${c}: ${s[h]}`)}return r.join(`
`)}var aa=new Gt;function bu(t){ee._getMatrix(aa,ee.workingColorSpace,t);let n=`mat3( ${aa.elements.map((s)=>s.toFixed(4))} )`;switch(ee.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function oa(t,n,s){let r=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(r&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let h=parseInt(o[1]);return s.toUpperCase()+`

`+a+`

`+Eu(t.getShaderSource(n),h)}else return a}function Tu(t,n){let s=bu(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function wu(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var es=new F;function Au(){ee.getLuminanceCoefficients(es);let t=es.x.toFixed(4),n=es.y.toFixed(4),s=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ru(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function Cu(t){let n=[];for(let s in t){let r=t[s];if(r===!1)continue;n.push("#define "+s+" "+r)}return n.join(`
`)}function Iu(t,n){let s={},r=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let o=t.getActiveAttrib(n,a),h=o.name,c=1;if(o.type===t.FLOAT_MAT2)c=2;if(o.type===t.FLOAT_MAT3)c=3;if(o.type===t.FLOAT_MAT4)c=4;s[h]={type:o.type,location:t.getAttribLocation(n,h),locationSize:c}}return s}function Ri(t){return t!==""}function la(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ca(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function tr(t){return t.replace(Pu,Du)}var Lu=new Map;function Du(t,n){let s=Xt[n];if(s===void 0){let r=Lu.get(n);if(r!==void 0)s=Xt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,r);else throw Error("Can not resolve #include <"+n+">")}return tr(s)}var Uu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ha(t){return t.replace(Uu,Nu)}function Nu(t,n,s,r){let a="";for(let o=parseInt(n);o<parseInt(s);o++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function ua(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function Fu(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function Ou(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Bu(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function zu(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function Hu(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,r=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:r,maxMip:s}}function ku(t,n,s,r){let a=t.getContext(),{defines:o,vertexShader:h,fragmentShader:c}=s,d=Fu(s),u=Ou(s),p=Bu(s),f=zu(s),m=Hu(s),x=Ru(s),E=Cu(o),M=a.createProgram(),g,_,w=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(Ri).join(`
`),g.length>0)g+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(Ri).join(`
`),_.length>0)_+=`
`}else g=[ua(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),_=[ua(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+u:"",s.envMap?"#define "+p:"",s.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?Xt.tonemapping_pars_fragment:"",s.toneMapping!==0?wu("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Tu("linearToOutputTexel",s.outputColorSpace),Au(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(Ri).join(`
`);if(h=tr(h),h=la(h,s),h=ca(h,s),c=tr(c),c=la(c,s),c=ca(c,s),h=ha(h),c=ha(c),s.isRawShaderMaterial!==!0)w=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let S=w+g+h,A=w+_+c,H=ra(a,a.VERTEX_SHADER,S),C=ra(a,a.FRAGMENT_SHADER,A);if(a.attachShader(M,H),a.attachShader(M,C),s.index0AttributeName!==void 0)a.bindAttribLocation(M,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(M,0,"position");a.linkProgram(M);function P(L){if(t.debug.checkShaderErrors){let k=a.getProgramInfoLog(M).trim(),G=a.getShaderInfoLog(H).trim(),q=a.getShaderInfoLog(C).trim(),Q=!0,X=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(Q=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,M,H,C);else{let st=oa(a,H,"vertex"),V=oa(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+st+`
`+V)}else if(k!=="")console.warn("THREE.WebGLProgram: Program Info Log:",k);else if(G===""||q==="")X=!1;if(X)L.diagnostics={runnable:Q,programLog:k,vertexShader:{log:G,prefix:g},fragmentShader:{log:q,prefix:_}}}a.deleteShader(H),a.deleteShader(C),W=new Ci(a,M),b=Iu(a,M)}let W;this.getUniforms=function(){if(W===void 0)P(this);return W};let b;this.getAttributes=function(){if(b===void 0)P(this);return b};let T=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=a.getProgramParameter(M,Mu);return T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Su++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=H,this.fragmentShader=C,this}var Gu=0;class Va{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,r=this._getShaderStage(n),a=this._getShaderStage(s),o=this._getShaderCacheForMaterial(t);if(o.has(r)===!1)o.add(r),r.usedTimes++;if(o.has(a)===!1)o.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new Xa(t),n.set(t,s);return s}}class Xa{constructor(t){this.id=Gu++,this.code=t,this.usedTimes=0}}function Wu(t,n,s,r,a,o,h){let c=new or,d=new Va,u=new Set,p=[],{logarithmicDepthBuffer:f,vertexTextures:m,precision:x}=a,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){if(u.add(b),b===0)return"uv";return`uv${b}`}function g(b,T,L,k,G){let q=k.fog,Q=G.geometry,X=b.isMeshStandardMaterial?k.environment:null,st=(b.isMeshStandardMaterial?s:n).get(b.envMap||X),V=!!st&&st.mapping===306?st.image.height:null,dt=E[b.type];if(b.precision!==null){if(x=a.getMaxPrecision(b.precision),x!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead.")}let ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Nt=ht!==void 0?ht.length:0,qt=0;if(Q.morphAttributes.position!==void 0)qt=1;if(Q.morphAttributes.normal!==void 0)qt=2;if(Q.morphAttributes.color!==void 0)qt=3;let K,lt,Tt,Pt;if(dt){let ne=$e[dt];K=ne.vertexShader,lt=ne.fragmentShader}else K=b.vertexShader,lt=b.fragmentShader,d.update(b),Tt=d.getVertexShaderID(b),Pt=d.getFragmentShaderID(b);let pt=t.getRenderTarget(),Dt=t.state.buffers.depth.getReversed(),se=G.isInstancedMesh===!0,Jt=G.isBatchedMesh===!0,Vt=!!b.map,me=!!b.matcap,N=!!st,Me=!!b.aoMap,re=!!b.lightMap,jt=!!b.bumpMap,bt=!!b.normalMap,de=!!b.displacementMap,Rt=!!b.emissiveMap,Mt=!!b.metalnessMap,R=!!b.roughnessMap,v=b.anisotropy>0,z=b.clearcoat>0,tt=b.dispersion>0,et=b.iridescence>0,Z=b.sheen>0,Ct=b.transmission>0,ft=v&&!!b.anisotropyMap,St=z&&!!b.clearcoatMap,Ot=z&&!!b.clearcoatNormalMap,ot=z&&!!b.clearcoatRoughnessMap,yt=et&&!!b.iridescenceMap,Ft=et&&!!b.iridescenceThicknessMap,Ut=Z&&!!b.sheenColorMap,Et=Z&&!!b.sheenRoughnessMap,Bt=!!b.specularMap,Ht=!!b.specularColorMap,fe=!!b.specularIntensityMap,U=Ct&&!!b.transmissionMap,at=Ct&&!!b.thicknessMap,J=!!b.gradientMap,j=!!b.alphaMap,_t=b.alphaTest>0,gt=!!b.alphaHash,Lt=!!b.extensions,ae=0;if(b.toneMapped){if(pt===null||pt.isXRRenderTarget===!0)ae=t.toneMapping}let ge={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:lt,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:Pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:Jt,batchingColor:Jt&&G._colorsTexture!==null,instancing:se,instancingColor:se&&G.instanceColor!==null,instancingMorph:se&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:pt===null?t.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:"srgb-linear",alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:me,envMap:N,envMapMode:N&&st.mapping,envMapCubeUVHeight:V,aoMap:Me,lightMap:re,bumpMap:jt,normalMap:bt,displacementMap:m&&de,emissiveMap:Rt,normalMapObjectSpace:bt&&b.normalMapType===1,normalMapTangentSpace:bt&&b.normalMapType===0,metalnessMap:Mt,roughnessMap:R,anisotropy:v,anisotropyMap:ft,clearcoat:z,clearcoatMap:St,clearcoatNormalMap:Ot,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:et,iridescenceMap:yt,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:Et,specularMap:Bt,specularColorMap:Ht,specularIntensityMap:fe,transmission:Ct,transmissionMap:U,thicknessMap:at,gradientMap:J,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:_t,alphaHash:gt,combine:b.combine,mapUv:Vt&&M(b.map.channel),aoMapUv:Me&&M(b.aoMap.channel),lightMapUv:re&&M(b.lightMap.channel),bumpMapUv:jt&&M(b.bumpMap.channel),normalMapUv:bt&&M(b.normalMap.channel),displacementMapUv:de&&M(b.displacementMap.channel),emissiveMapUv:Rt&&M(b.emissiveMap.channel),metalnessMapUv:Mt&&M(b.metalnessMap.channel),roughnessMapUv:R&&M(b.roughnessMap.channel),anisotropyMapUv:ft&&M(b.anisotropyMap.channel),clearcoatMapUv:St&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&M(b.sheenRoughnessMap.channel),specularMapUv:Bt&&M(b.specularMap.channel),specularColorMapUv:Ht&&M(b.specularColorMap.channel),specularIntensityMapUv:fe&&M(b.specularIntensityMap.channel),transmissionMapUv:U&&M(b.transmissionMap.channel),thicknessMapUv:at&&M(b.thicknessMap.channel),alphaMapUv:j&&M(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(bt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Q.attributes.uv&&(Vt||j),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:G.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:qt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||Jt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ge.vertexUv1s=u.has(1),ge.vertexUv2s=u.has(2),ge.vertexUv3s=u.has(3),u.clear(),ge}function _(b){let T=[];if(b.shaderID)T.push(b.shaderID);else T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let L in b.defines)T.push(L),T.push(b.defines[L]);if(b.isRawShaderMaterial===!1)w(T,b),S(T,b),T.push(t.outputColorSpace);return T.push(b.customProgramCacheKey),T.join()}function w(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function S(b,T){if(c.disableAll(),T.supportsVertexTextures)c.enable(0);if(T.instancing)c.enable(1);if(T.instancingColor)c.enable(2);if(T.instancingMorph)c.enable(3);if(T.matcap)c.enable(4);if(T.envMap)c.enable(5);if(T.normalMapObjectSpace)c.enable(6);if(T.normalMapTangentSpace)c.enable(7);if(T.clearcoat)c.enable(8);if(T.iridescence)c.enable(9);if(T.alphaTest)c.enable(10);if(T.vertexColors)c.enable(11);if(T.vertexAlphas)c.enable(12);if(T.vertexUv1s)c.enable(13);if(T.vertexUv2s)c.enable(14);if(T.vertexUv3s)c.enable(15);if(T.vertexTangents)c.enable(16);if(T.anisotropy)c.enable(17);if(T.alphaHash)c.enable(18);if(T.batching)c.enable(19);if(T.dispersion)c.enable(20);if(T.batchingColor)c.enable(21);if(b.push(c.mask),c.disableAll(),T.fog)c.enable(0);if(T.useFog)c.enable(1);if(T.flatShading)c.enable(2);if(T.logarithmicDepthBuffer)c.enable(3);if(T.reverseDepthBuffer)c.enable(4);if(T.skinning)c.enable(5);if(T.morphTargets)c.enable(6);if(T.morphNormals)c.enable(7);if(T.morphColors)c.enable(8);if(T.premultipliedAlpha)c.enable(9);if(T.shadowMapEnabled)c.enable(10);if(T.doubleSided)c.enable(11);if(T.flipSided)c.enable(12);if(T.useDepthPacking)c.enable(13);if(T.dithering)c.enable(14);if(T.transmission)c.enable(15);if(T.sheen)c.enable(16);if(T.opaque)c.enable(17);if(T.pointsUvs)c.enable(18);if(T.decodeVideoTexture)c.enable(19);if(T.decodeVideoTextureEmissive)c.enable(20);if(T.alphaToCoverage)c.enable(21);b.push(c.mask)}function A(b){let T=E[b.type],L;if(T){let k=$e[T];L=Do.clone(k.uniforms)}else L=b.uniforms;return L}function H(b,T){let L;for(let k=0,G=p.length;k<G;k++){let q=p[k];if(q.cacheKey===T){L=q,++L.usedTimes;break}}if(L===void 0)L=new ku(t,T,b,o),p.push(L);return L}function C(b){if(--b.usedTimes===0){let T=p.indexOf(b);p[T]=p[p.length-1],p.pop(),b.destroy()}}function P(b){d.remove(b)}function W(){d.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:A,acquireProgram:H,releaseProgram:C,releaseShaderCache:P,programs:p,dispose:W}}function Vu(){let t=new WeakMap;function n(h){return t.has(h)}function s(h){let c=t.get(h);if(c===void 0)c={},t.set(h,c);return c}function r(h){t.delete(h)}function a(h,c,d){t.get(h)[c]=d}function o(){t=new WeakMap}return{has:n,get:s,remove:r,update:a,dispose:o}}function Xu(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function da(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function fa(){let t=[],n=0,s=[],r=[],a=[];function o(){n=0,s.length=0,r.length=0,a.length=0}function h(f,m,x,E,M,g){let _=t[n];if(_===void 0)_={id:f.id,object:f,geometry:m,material:x,groupOrder:E,renderOrder:f.renderOrder,z:M,group:g},t[n]=_;else _.id=f.id,_.object=f,_.geometry=m,_.material=x,_.groupOrder=E,_.renderOrder=f.renderOrder,_.z=M,_.group=g;return n++,_}function c(f,m,x,E,M,g){let _=h(f,m,x,E,M,g);if(x.transmission>0)r.push(_);else if(x.transparent===!0)a.push(_);else s.push(_)}function d(f,m,x,E,M,g){let _=h(f,m,x,E,M,g);if(x.transmission>0)r.unshift(_);else if(x.transparent===!0)a.unshift(_);else s.unshift(_)}function u(f,m){if(s.length>1)s.sort(f||Xu);if(r.length>1)r.sort(m||da);if(a.length>1)a.sort(m||da)}function p(){for(let f=n,m=t.length;f<m;f++){let x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:r,transparent:a,init:o,push:c,unshift:d,finish:p,sort:u}}function qu(){let t=new WeakMap;function n(r,a){let o=t.get(r),h;if(o===void 0)h=new fa,t.set(r,[h]);else if(a>=o.length)h=new fa,o.push(h);else h=o[a];return h}function s(){t=new WeakMap}return{get:n,dispose:s}}function Yu(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new F,color:new zt};break;case"SpotLight":s={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":s={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":s={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return t[n.id]=s,s}}}function Zu(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var Ju=0;function $u(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function Ku(t){let n=new Yu,s=Zu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new F);let a=new F,o=new he,h=new he;function c(u){let p=0,f=0,m=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let x=0,E=0,M=0,g=0,_=0,w=0,S=0,A=0,H=0,C=0,P=0;u.sort($u);for(let b=0,T=u.length;b<T;b++){let L=u[b],{color:k,intensity:G,distance:q}=L,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=k.r*G,f+=k.g*G,m+=k.b*G;else if(L.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(L.sh.coefficients[X],G);P++}else if(L.isDirectionalLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,V=s.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,r.directionalShadow[x]=V,r.directionalShadowMap[x]=Q,r.directionalShadowMatrix[x]=L.shadow.matrix,w++}r.directional[x]=X,x++}else if(L.isSpotLight){let X=n.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,r.spot[M]=X;let st=L.shadow;if(L.map){if(r.spotLightMap[H]=L.map,H++,st.updateMatrices(L),L.castShadow)C++}if(r.spotLightMatrix[M]=st.matrix,L.castShadow){let V=s.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,r.spotShadow[M]=V,r.spotShadowMap[M]=Q,A++}M++}else if(L.isRectAreaLight){let X=n.get(L);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(L.width*0.5,0,0),X.halfHeight.set(0,L.height*0.5,0),r.rectArea[g]=X,g++}else if(L.isPointLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let st=L.shadow,V=s.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,V.shadowCameraNear=st.camera.near,V.shadowCameraFar=st.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=Q,r.pointShadowMatrix[E]=L.shadow.matrix,S++}r.point[E]=X,E++}else if(L.isHemisphereLight){let X=n.get(L);X.skyColor.copy(L.color).multiplyScalar(G),X.groundColor.copy(L.groundColor).multiplyScalar(G),r.hemi[_]=X,_++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)r.rectAreaLTC1=mt.LTC_FLOAT_1,r.rectAreaLTC2=mt.LTC_FLOAT_2;else r.rectAreaLTC1=mt.LTC_HALF_1,r.rectAreaLTC2=mt.LTC_HALF_2;r.ambient[0]=p,r.ambient[1]=f,r.ambient[2]=m;let W=r.hash;if(W.directionalLength!==x||W.pointLength!==E||W.spotLength!==M||W.rectAreaLength!==g||W.hemiLength!==_||W.numDirectionalShadows!==w||W.numPointShadows!==S||W.numSpotShadows!==A||W.numSpotMaps!==H||W.numLightProbes!==P)r.directional.length=x,r.spot.length=M,r.rectArea.length=g,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=A+H-C,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=P,W.directionalLength=x,W.pointLength=E,W.spotLength=M,W.rectAreaLength=g,W.hemiLength=_,W.numDirectionalShadows=w,W.numPointShadows=S,W.numSpotShadows=A,W.numSpotMaps=H,W.numLightProbes=P,r.version=Ju++}function d(u,p){let f=0,m=0,x=0,E=0,M=0,g=p.matrixWorldInverse;for(let _=0,w=u.length;_<w;_++){let S=u[_];if(S.isDirectionalLight){let A=r.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(g),f++}else if(S.isSpotLight){let A=r.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let A=r.rectArea[E];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),h.identity(),o.copy(S.matrixWorld),o.premultiply(g),h.extractRotation(o),A.halfWidth.set(S.width*0.5,0,0),A.halfHeight.set(0,S.height*0.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),E++}else if(S.isPointLight){let A=r.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=r.hemi[M];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),M++}}}return{setup:c,setupView:d,state:r}}function pa(t){let n=new Ku(t),s=[],r=[];function a(p){u.camera=p,s.length=0,r.length=0}function o(p){s.push(p)}function h(p){r.push(p)}function c(){n.setup(s)}function d(p){n.setupView(s,p)}let u={lightsArray:s,shadowsArray:r,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:h}}function Qu(t){let n=new WeakMap;function s(a,o=0){let h=n.get(a),c;if(h===void 0)c=new pa(t),n.set(a,[c]);else if(o>=h.length)c=new pa(t),h.push(c);else c=h[o];return c}function r(){n=new WeakMap}return{get:s,dispose:r}}class qa extends En{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ya extends En{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,td=`uniform sampler2D shadow_pass;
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
}`;function ed(t,n,s){let r=new ds,a=new Zt,o=new Zt,h=new ce,c=new qa({depthPacking:3201}),d=new Ya,u={},p=s.maxTextureSize,f={[0]:1,[1]:0,[2]:2},m=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:ju,fragmentShader:td}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let E=new Ie;E.setAttribute("position",new Te(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new Wt(E,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(C,P,W){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(C.length===0)return;let b=t.getRenderTarget(),T=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),k=t.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=_!==3&&this.type===3,q=_===3&&this.type!==3;for(let Q=0,X=C.length;Q<X;Q++){let st=C[Q],V=st.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let dt=V.getFrameExtents();if(a.multiply(dt),o.copy(V.mapSize),a.x>p||a.y>p){if(a.x>p)o.x=Math.floor(p/dt.x),a.x=o.x*dt.x,V.mapSize.x=o.x;if(a.y>p)o.y=Math.floor(p/dt.y),a.y=o.y*dt.y,V.mapSize.y=o.y}if(V.map===null||G===!0||q===!0){let Nt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(V.map!==null)V.map.dispose();V.map=new Mn(a.x,a.y,Nt),V.map.texture.name=st.name+".shadowMap",V.camera.updateProjectionMatrix()}t.setRenderTarget(V.map),t.clear();let ht=V.getViewportCount();for(let Nt=0;Nt<ht;Nt++){let qt=V.getViewport(Nt);h.set(o.x*qt.x,o.y*qt.y,o.x*qt.z,o.y*qt.w),k.viewport(h),V.updateMatrices(st,Nt),r=V.getFrustum(),A(P,W,V.camera,st,this.type)}if(V.isPointLightShadow!==!0&&this.type===3)w(V,W);V.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(b,T,L)};function w(C,P){let W=n.update(M);if(m.defines.VSM_SAMPLES!==C.blurSamples)m.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new Mn(a.x,a.y);m.uniforms.shadow_pass.value=C.map.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,W,m,M,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value=C.mapSize,x.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,W,x,M,null)}function S(C,P,W,b){let T=null,L=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)T=L;else if(T=W.isPointLight===!0?d:c,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let k=T.uuid,G=P.uuid,q=u[k];if(q===void 0)q={},u[k]=q;let Q=q[G];if(Q===void 0)Q=T.clone(),q[G]=Q,P.addEventListener("dispose",H);T=Q}if(T.visible=P.visible,T.wireframe=P.wireframe,b===3)T.side=P.shadowSide!==null?P.shadowSide:P.side;else T.side=P.shadowSide!==null?P.shadowSide:f[P.side];if(T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,W.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=t.properties.get(T);k.light=W}return T}function A(C,P,W,b,T){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&T===3)&&(!C.frustumCulled||r.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let G=n.update(C),q=C.material;if(Array.isArray(q)){let Q=G.groups;for(let X=0,st=Q.length;X<st;X++){let V=Q[X],dt=q[V.materialIndex];if(dt&&dt.visible){let ht=S(C,dt,b,T);C.onBeforeShadow(t,C,P,W,G,ht,V),t.renderBufferDirect(W,null,G,ht,C,V),C.onAfterShadow(t,C,P,W,G,ht,V)}}}else if(q.visible){let Q=S(C,q,b,T);C.onBeforeShadow(t,C,P,W,G,Q,null),t.renderBufferDirect(W,null,G,Q,C,null),C.onAfterShadow(t,C,P,W,G,Q,null)}}}let k=C.children;for(let G=0,q=k.length;G<q;G++)A(k[G],P,W,b,T)}function H(C){C.target.removeEventListener("dispose",H);for(let W in u){let b=u[W],T=C.target.uuid;if(T in b)b[T].dispose(),delete b[T]}}}var nd={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function id(t,n){function s(){let U=!1,at=new ce,J=null,j=new ce(0,0,0,0);return{setMask:function(_t){if(J!==_t&&!U)t.colorMask(_t,_t,_t,_t),J=_t},setLocked:function(_t){U=_t},setClear:function(_t,gt,Lt,ae,ge){if(ge===!0)_t*=ae,gt*=ae,Lt*=ae;if(at.set(_t,gt,Lt,ae),j.equals(at)===!1)t.clearColor(_t,gt,Lt,ae),j.copy(at)},reset:function(){U=!1,J=null,j.set(-1,0,0,0)}}}function r(){let U=!1,at=!1,J=null,j=null,_t=null;return{setReversed:function(gt){if(at!==gt){let Lt=n.get("EXT_clip_control");if(at)Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT);else Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let ae=_t;_t=null,this.setClear(ae)}at=gt},getReversed:function(){return at},setTest:function(gt){if(gt)pt(t.DEPTH_TEST);else Dt(t.DEPTH_TEST)},setMask:function(gt){if(J!==gt&&!U)t.depthMask(gt),J=gt},setFunc:function(gt){if(at)gt=nd[gt];if(j!==gt){switch(gt){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}j=gt}},setLocked:function(gt){U=gt},setClear:function(gt){if(_t!==gt){if(at)gt=1-gt;t.clearDepth(gt),_t=gt}},reset:function(){U=!1,J=null,j=null,_t=null,at=!1}}}function a(){let U=!1,at=null,J=null,j=null,_t=null,gt=null,Lt=null,ae=null,ge=null;return{setTest:function(ne){if(!U)if(ne)pt(t.STENCIL_TEST);else Dt(t.STENCIL_TEST)},setMask:function(ne){if(at!==ne&&!U)t.stencilMask(ne),at=ne},setFunc:function(ne,He,Pe){if(J!==ne||j!==He||_t!==Pe)t.stencilFunc(ne,He,Pe),J=ne,j=He,_t=Pe},setOp:function(ne,He,Pe){if(gt!==ne||Lt!==He||ae!==Pe)t.stencilOp(ne,He,Pe),gt=ne,Lt=He,ae=Pe},setLocked:function(ne){U=ne},setClear:function(ne){if(ge!==ne)t.clearStencil(ne),ge=ne},reset:function(){U=!1,at=null,J=null,j=null,_t=null,gt=null,Lt=null,ae=null,ge=null}}}let o=new s,h=new r,c=new a,d=new WeakMap,u=new WeakMap,p={},f={},m=new WeakMap,x=[],E=null,M=!1,g=null,_=null,w=null,S=null,A=null,H=null,C=null,P=new zt(0,0,0),W=0,b=!1,T=null,L=null,k=null,G=null,q=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,V=t.getParameter(t.VERSION);if(V.indexOf("WebGL")!==-1)st=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=st>=1;else if(V.indexOf("OpenGL ES")!==-1)st=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=st>=2;let dt=null,ht={},Nt=t.getParameter(t.SCISSOR_BOX),qt=t.getParameter(t.VIEWPORT),K=new ce().fromArray(Nt),lt=new ce().fromArray(qt);function Tt(U,at,J,j){let _t=new Uint8Array(4),gt=t.createTexture();t.bindTexture(U,gt),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Lt=0;Lt<J;Lt++)if(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)t.texImage3D(at,0,t.RGBA,1,1,j,0,t.RGBA,t.UNSIGNED_BYTE,_t);else t.texImage2D(at+Lt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,_t);return gt}let Pt={};Pt[t.TEXTURE_2D]=Tt(t.TEXTURE_2D,t.TEXTURE_2D,1),Pt[t.TEXTURE_CUBE_MAP]=Tt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[t.TEXTURE_2D_ARRAY]=Tt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Pt[t.TEXTURE_3D]=Tt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),pt(t.DEPTH_TEST),h.setFunc(3),jt(!1),bt(1),pt(t.CULL_FACE),Me(0);function pt(U){if(p[U]!==!0)t.enable(U),p[U]=!0}function Dt(U){if(p[U]!==!1)t.disable(U),p[U]=!1}function se(U,at){if(f[U]!==at){if(t.bindFramebuffer(U,at),f[U]=at,U===t.DRAW_FRAMEBUFFER)f[t.FRAMEBUFFER]=at;if(U===t.FRAMEBUFFER)f[t.DRAW_FRAMEBUFFER]=at;return!0}return!1}function Jt(U,at){let J=x,j=!1;if(U){if(J=m.get(at),J===void 0)J=[],m.set(at,J);let _t=U.textures;if(J.length!==_t.length||J[0]!==t.COLOR_ATTACHMENT0){for(let gt=0,Lt=_t.length;gt<Lt;gt++)J[gt]=t.COLOR_ATTACHMENT0+gt;J.length=_t.length,j=!0}}else if(J[0]!==t.BACK)J[0]=t.BACK,j=!0;if(j)t.drawBuffers(J)}function Vt(U){if(E!==U)return t.useProgram(U),E=U,!0;return!1}let me={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};me[103]=t.MIN,me[104]=t.MAX;let N={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(U,at,J,j,_t,gt,Lt,ae,ge,ne){if(U===0){if(M===!0)Dt(t.BLEND),M=!1;return}if(M===!1)pt(t.BLEND),M=!0;if(U!==5){if(U!==g||ne!==b){if(_!==100||A!==100)t.blendEquation(t.FUNC_ADD),_=100,A=100;if(ne)switch(U){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,H=null,C=null,P.set(0,0,0),W=0,g=U,b=ne}return}if(_t=_t||at,gt=gt||J,Lt=Lt||j,at!==_||_t!==A)t.blendEquationSeparate(me[at],me[_t]),_=at,A=_t;if(J!==w||j!==S||gt!==H||Lt!==C)t.blendFuncSeparate(N[J],N[j],N[gt],N[Lt]),w=J,S=j,H=gt,C=Lt;if(ae.equals(P)===!1||ge!==W)t.blendColor(ae.r,ae.g,ae.b,ge),P.copy(ae),W=ge;g=U,b=!1}function re(U,at){U.side===2?Dt(t.CULL_FACE):pt(t.CULL_FACE);let J=U.side===1;if(at)J=!J;jt(J),U.blending===1&&U.transparent===!1?Me(0):Me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),h.setFunc(U.depthFunc),h.setTest(U.depthTest),h.setMask(U.depthWrite),o.setMask(U.colorWrite);let j=U.stencilWrite;if(c.setTest(j),j)c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass);Rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(t.SAMPLE_ALPHA_TO_COVERAGE):Dt(t.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){if(T!==U){if(U)t.frontFace(t.CW);else t.frontFace(t.CCW);T=U}}function bt(U){if(U!==0){if(pt(t.CULL_FACE),U!==L)if(U===1)t.cullFace(t.BACK);else if(U===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Dt(t.CULL_FACE);L=U}function de(U){if(U!==k){if(X)t.lineWidth(U);k=U}}function Rt(U,at,J){if(U){if(pt(t.POLYGON_OFFSET_FILL),G!==at||q!==J)t.polygonOffset(at,J),G=at,q=J}else Dt(t.POLYGON_OFFSET_FILL)}function Mt(U){if(U)pt(t.SCISSOR_TEST);else Dt(t.SCISSOR_TEST)}function R(U){if(U===void 0)U=t.TEXTURE0+Q-1;if(dt!==U)t.activeTexture(U),dt=U}function v(U,at,J){if(J===void 0)if(dt===null)J=t.TEXTURE0+Q-1;else J=dt;let j=ht[J];if(j===void 0)j={type:void 0,texture:void 0},ht[J]=j;if(j.type!==U||j.texture!==at){if(dt!==J)t.activeTexture(J),dt=J;t.bindTexture(U,at||Pt[U]),j.type=U,j.texture=at}}function z(){let U=ht[dt];if(U!==void 0&&U.type!==void 0)t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0}function tt(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){if(K.equals(U)===!1)t.scissor(U.x,U.y,U.z,U.w),K.copy(U)}function Et(U){if(lt.equals(U)===!1)t.viewport(U.x,U.y,U.z,U.w),lt.copy(U)}function Bt(U,at){let J=u.get(at);if(J===void 0)J=new WeakMap,u.set(at,J);let j=J.get(U);if(j===void 0)j=t.getUniformBlockIndex(at,U.name),J.set(U,j)}function Ht(U,at){let j=u.get(at).get(U);if(d.get(at)!==j)t.uniformBlockBinding(at,j,U.__bindingPointIndex),d.set(at,j)}function fe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),h.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},dt=null,ht={},f={},m=new WeakMap,x=[],E=null,M=!1,g=null,_=null,w=null,S=null,A=null,H=null,C=null,P=new zt(0,0,0),W=0,b=!1,T=null,L=null,k=null,G=null,q=null,K.set(0,0,t.canvas.width,t.canvas.height),lt.set(0,0,t.canvas.width,t.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:pt,disable:Dt,bindFramebuffer:se,drawBuffers:Jt,useProgram:Vt,setBlending:Me,setMaterial:re,setFlipSided:jt,setCullFace:bt,setLineWidth:de,setPolygonOffset:Rt,setScissorTest:Mt,activeTexture:R,bindTexture:v,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:et,texImage2D:yt,texImage3D:Ft,updateUBOMapping:Bt,uniformBlockBinding:Ht,texStorage2D:Ot,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Ut,viewport:Et,reset:fe}}function ma(t,n,s,r){let a=sd(r);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function sd(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function rd(t,n,s,r,a,o,h){let c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Zt,p=new WeakMap,f,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function E(R,v){return x?new OffscreenCanvas(R,v):hs("canvas")}function M(R,v,z){let tt=1,et=Mt(R);if(et.width>z||et.height>z)tt=z/Math.max(et.width,et.height);if(tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(tt*et.width),Ct=Math.floor(tt*et.height);if(f===void 0)f=E(Z,Ct);let ft=v?E(Z,Ct):f;return ft.width=Z,ft.height=Ct,ft.getContext("2d").drawImage(R,0,0,Z,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Ct+")."),ft}else{if("data"in R)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return R}return R}function g(R){return R.generateMipmaps}function _(R){t.generateMipmap(R)}function w(R){if(R.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function S(R,v,z,tt,et=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=v;if(v===t.RED){if(z===t.FLOAT)Z=t.R32F;if(z===t.HALF_FLOAT)Z=t.R16F;if(z===t.UNSIGNED_BYTE)Z=t.R8}if(v===t.RED_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.R8UI;if(z===t.UNSIGNED_SHORT)Z=t.R16UI;if(z===t.UNSIGNED_INT)Z=t.R32UI;if(z===t.BYTE)Z=t.R8I;if(z===t.SHORT)Z=t.R16I;if(z===t.INT)Z=t.R32I}if(v===t.RG){if(z===t.FLOAT)Z=t.RG32F;if(z===t.HALF_FLOAT)Z=t.RG16F;if(z===t.UNSIGNED_BYTE)Z=t.RG8}if(v===t.RG_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RG8UI;if(z===t.UNSIGNED_SHORT)Z=t.RG16UI;if(z===t.UNSIGNED_INT)Z=t.RG32UI;if(z===t.BYTE)Z=t.RG8I;if(z===t.SHORT)Z=t.RG16I;if(z===t.INT)Z=t.RG32I}if(v===t.RGB_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(z===t.UNSIGNED_INT)Z=t.RGB32UI;if(z===t.BYTE)Z=t.RGB8I;if(z===t.SHORT)Z=t.RGB16I;if(z===t.INT)Z=t.RGB32I}if(v===t.RGBA_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(z===t.UNSIGNED_INT)Z=t.RGBA32UI;if(z===t.BYTE)Z=t.RGBA8I;if(z===t.SHORT)Z=t.RGBA16I;if(z===t.INT)Z=t.RGBA32I}if(v===t.RGB){if(z===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5}if(v===t.RGBA){let Ct=et?"linear":ee.getTransfer(tt);if(z===t.FLOAT)Z=t.RGBA32F;if(z===t.HALF_FLOAT)Z=t.RGBA16F;if(z===t.UNSIGNED_BYTE)Z=Ct==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(z===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(z===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)n.get("EXT_color_buffer_float");return Z}function A(R,v){let z;if(R){if(v===null||v===1014||v===1020)z=t.DEPTH24_STENCIL8;else if(v===1015)z=t.DEPTH32F_STENCIL8;else if(v===1012)z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===1014||v===1020)z=t.DEPTH_COMPONENT24;else if(v===1015)z=t.DEPTH_COMPONENT32F;else if(v===1012)z=t.DEPTH_COMPONENT16;return z}function H(R,v){if(g(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006)return Math.log2(Math.max(v.width,v.height))+1;else if(R.mipmaps!==void 0&&R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return v.mipmaps.length;else return 1}function C(R){let v=R.target;if(v.removeEventListener("dispose",C),W(v),v.isVideoTexture)p.delete(v)}function P(R){let v=R.target;v.removeEventListener("dispose",P),T(v)}function W(R){let v=r.get(R);if(v.__webglInit===void 0)return;let z=R.source,tt=m.get(z);if(tt){let et=tt[v.__cacheKey];if(et.usedTimes--,et.usedTimes===0)b(R);if(Object.keys(tt).length===0)m.delete(z)}r.remove(R)}function b(R){let v=r.get(R);t.deleteTexture(v.__webglTexture);let z=R.source,tt=m.get(z);delete tt[v.__cacheKey],h.memory.textures--}function T(R){let v=r.get(R);if(R.depthTexture)R.depthTexture.dispose(),r.remove(R.depthTexture);if(R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let et=0;et<v.__webglFramebuffer[tt].length;et++)t.deleteFramebuffer(v.__webglFramebuffer[tt][et]);else t.deleteFramebuffer(v.__webglFramebuffer[tt]);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)t.deleteFramebuffer(v.__webglFramebuffer[tt]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)t.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)if(v.__webglColorRenderbuffer[tt])t.deleteRenderbuffer(v.__webglColorRenderbuffer[tt])}if(v.__webglDepthRenderbuffer)t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=R.textures;for(let tt=0,et=z.length;tt<et;tt++){let Z=r.get(z[tt]);if(Z.__webglTexture)t.deleteTexture(Z.__webglTexture),h.memory.textures--;r.remove(z[tt])}r.remove(R)}let L=0;function k(){L=0}function G(){let R=L;if(R>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures);return L+=1,R}function q(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Q(R,v){let z=r.get(R);if(R.isVideoTexture)de(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,R,v);return}}s.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+v)}function X(R,v){let z=r.get(R);if(R.version>0&&z.__version!==R.version){lt(z,R,v);return}s.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+v)}function st(R,v){let z=r.get(R);if(R.version>0&&z.__version!==R.version){lt(z,R,v);return}s.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+v)}function V(R,v){let z=r.get(R);if(R.version>0&&z.__version!==R.version){Tt(z,R,v);return}s.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+v)}let dt={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},ht={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Nt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function qt(R,v){if(v.type===1015&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===1006||v.magFilter===1007||v.magFilter===1005||v.magFilter===1008||v.minFilter===1006||v.minFilter===1007||v.minFilter===1005||v.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(R,t.TEXTURE_WRAP_S,dt[v.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,dt[v.wrapT]),R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texParameteri(R,t.TEXTURE_WRAP_R,dt[v.wrapR]);if(t.texParameteri(R,t.TEXTURE_MAG_FILTER,ht[v.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,ht[v.minFilter]),v.compareFunction)t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003)return;if(v.minFilter!==1005&&v.minFilter!==1008)return;if(v.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let z=n.get("EXT_texture_filter_anisotropic");t.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function K(R,v){let z=!1;if(R.__webglInit===void 0)R.__webglInit=!0,v.addEventListener("dispose",C);let tt=v.source,et=m.get(tt);if(et===void 0)et={},m.set(tt,et);let Z=q(v);if(Z!==R.__cacheKey){if(et[Z]===void 0)et[Z]={texture:t.createTexture(),usedTimes:0},h.memory.textures++,z=!0;et[Z].usedTimes++;let Ct=et[R.__cacheKey];if(Ct!==void 0){if(et[R.__cacheKey].usedTimes--,Ct.usedTimes===0)b(v)}R.__cacheKey=Z,R.__webglTexture=et[Z].texture}return z}function lt(R,v,z){let tt=t.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)tt=t.TEXTURE_2D_ARRAY;if(v.isData3DTexture)tt=t.TEXTURE_3D;let et=K(R,v),Z=v.source;s.bindTexture(tt,R.__webglTexture,t.TEXTURE0+z);let Ct=r.get(Z);if(Z.version!==Ct.__version||et===!0){s.activeTexture(t.TEXTURE0+z);let ft=ee.getPrimaries(ee.workingColorSpace),St=v.colorSpace===""?null:ee.getPrimaries(v.colorSpace),Ot=v.colorSpace===""||ft===St?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ot=M(v.image,!1,a.maxTextureSize);ot=Rt(v,ot);let yt=o.convert(v.format,v.colorSpace),Ft=o.convert(v.type),Ut=S(v.internalFormat,yt,Ft,v.colorSpace,v.isVideoTexture);qt(tt,v);let Et,Bt=v.mipmaps,Ht=v.isVideoTexture!==!0,fe=Ct.__version===void 0||et===!0,U=Z.dataReady,at=H(v,ot);if(v.isDepthTexture){if(Ut=A(v.format===1027,v.type),fe)if(Ht)s.texStorage2D(t.TEXTURE_2D,1,Ut,ot.width,ot.height);else s.texImage2D(t.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Ft,null)}else if(v.isDataTexture)if(Bt.length>0){if(Ht&&fe)s.texStorage2D(t.TEXTURE_2D,at,Ut,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)if(Et=Bt[J],Ht){if(U)s.texSubImage2D(t.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Ft,Et.data)}else s.texImage2D(t.TEXTURE_2D,J,Ut,Et.width,Et.height,0,yt,Ft,Et.data);v.generateMipmaps=!1}else if(Ht){if(fe)s.texStorage2D(t.TEXTURE_2D,at,Ut,ot.width,ot.height);if(U)s.texSubImage2D(t.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Ft,ot.data)}else s.texImage2D(t.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Ft,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(Ht&&fe)s.texStorage3D(t.TEXTURE_2D_ARRAY,at,Ut,Bt[0].width,Bt[0].height,ot.depth);for(let J=0,j=Bt.length;J<j;J++)if(Et=Bt[J],v.format!==1023)if(yt!==null)if(Ht){if(U)if(v.layerUpdates.size>0){let _t=ma(Et.width,Et.height,v.format,v.type);for(let gt of v.layerUpdates){let Lt=Et.data.subarray(gt*_t/Et.data.BYTES_PER_ELEMENT,(gt+1)*_t/Et.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,gt,Et.width,Et.height,1,yt,Lt)}v.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,yt,Et.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,Ut,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ht){if(U)s.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,yt,Ft,Et.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,J,Ut,Et.width,Et.height,ot.depth,0,yt,Ft,Et.data)}else{if(Ht&&fe)s.texStorage2D(t.TEXTURE_2D,at,Ut,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)if(Et=Bt[J],v.format!==1023)if(yt!==null)if(Ht){if(U)s.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Et.data)}else s.compressedTexImage2D(t.TEXTURE_2D,J,Ut,Et.width,Et.height,0,Et.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ht){if(U)s.texSubImage2D(t.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Ft,Et.data)}else s.texImage2D(t.TEXTURE_2D,J,Ut,Et.width,Et.height,0,yt,Ft,Et.data)}else if(v.isDataArrayTexture)if(Ht){if(fe)s.texStorage3D(t.TEXTURE_2D_ARRAY,at,Ut,ot.width,ot.height,ot.depth);if(U)if(v.layerUpdates.size>0){let J=ma(ot.width,ot.height,v.format,v.type);for(let j of v.layerUpdates){let _t=ot.data.subarray(j*J/ot.data.BYTES_PER_ELEMENT,(j+1)*J/ot.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,yt,Ft,_t)}v.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ft,ot.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,yt,Ft,ot.data);else if(v.isData3DTexture)if(Ht){if(fe)s.texStorage3D(t.TEXTURE_3D,at,Ut,ot.width,ot.height,ot.depth);if(U)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ft,ot.data)}else s.texImage3D(t.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,yt,Ft,ot.data);else if(v.isFramebufferTexture){if(fe)if(Ht)s.texStorage2D(t.TEXTURE_2D,at,Ut,ot.width,ot.height);else{let J=ot.width,j=ot.height;for(let _t=0;_t<at;_t++)s.texImage2D(t.TEXTURE_2D,_t,Ut,J,j,0,yt,Ft,null),J>>=1,j>>=1}}else if(Bt.length>0){if(Ht&&fe){let J=Mt(Bt[0]);s.texStorage2D(t.TEXTURE_2D,at,Ut,J.width,J.height)}for(let J=0,j=Bt.length;J<j;J++)if(Et=Bt[J],Ht){if(U)s.texSubImage2D(t.TEXTURE_2D,J,0,0,yt,Ft,Et)}else s.texImage2D(t.TEXTURE_2D,J,Ut,yt,Ft,Et);v.generateMipmaps=!1}else if(Ht){if(fe){let J=Mt(ot);s.texStorage2D(t.TEXTURE_2D,at,Ut,J.width,J.height)}if(U)s.texSubImage2D(t.TEXTURE_2D,0,0,0,yt,Ft,ot)}else s.texImage2D(t.TEXTURE_2D,0,Ut,yt,Ft,ot);if(g(v))_(tt);if(Ct.__version=Z.version,v.onUpdate)v.onUpdate(v)}R.__version=v.version}function Tt(R,v,z){if(v.image.length!==6)return;let tt=K(R,v),et=v.source;s.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+z);let Z=r.get(et);if(et.version!==Z.__version||tt===!0){s.activeTexture(t.TEXTURE0+z);let Ct=ee.getPrimaries(ee.workingColorSpace),ft=v.colorSpace===""?null:ee.getPrimaries(v.colorSpace),St=v.colorSpace===""||Ct===ft?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ot=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let j=0;j<6;j++){if(!Ot&&!ot)yt[j]=M(v.image[j],!0,a.maxCubemapSize);else yt[j]=ot?v.image[j].image:v.image[j];yt[j]=Rt(v,yt[j])}let Ft=yt[0],Ut=o.convert(v.format,v.colorSpace),Et=o.convert(v.type),Bt=S(v.internalFormat,Ut,Et,v.colorSpace),Ht=v.isVideoTexture!==!0,fe=Z.__version===void 0||tt===!0,U=et.dataReady,at=H(v,Ft);qt(t.TEXTURE_CUBE_MAP,v);let J;if(Ot){if(Ht&&fe)s.texStorage2D(t.TEXTURE_CUBE_MAP,at,Bt,Ft.width,Ft.height);for(let j=0;j<6;j++){J=yt[j].mipmaps;for(let _t=0;_t<J.length;_t++){let gt=J[_t];if(v.format!==1023)if(Ut!==null)if(Ht){if(U)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Ut,gt.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Bt,gt.width,gt.height,0,gt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ht){if(U)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Ut,Et,gt.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Bt,gt.width,gt.height,0,Ut,Et,gt.data)}}}else{if(J=v.mipmaps,Ht&&fe){if(J.length>0)at++;let j=Mt(yt[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,at,Bt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){if(Ht){if(U)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,yt[j].width,yt[j].height,Ut,Et,yt[j].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,yt[j].width,yt[j].height,0,Ut,Et,yt[j].data);for(let _t=0;_t<J.length;_t++){let Lt=J[_t].image[j].image;if(Ht){if(U)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Lt.width,Lt.height,Ut,Et,Lt.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Bt,Lt.width,Lt.height,0,Ut,Et,Lt.data)}}else{if(Ht){if(U)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,Et,yt[j])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,Ut,Et,yt[j]);for(let _t=0;_t<J.length;_t++){let gt=J[_t];if(Ht){if(U)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Ut,Et,gt.image[j])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Bt,Ut,Et,gt.image[j])}}}if(g(v))_(t.TEXTURE_CUBE_MAP);if(Z.__version=et.version,v.onUpdate)v.onUpdate(v)}R.__version=v.version}function Pt(R,v,z,tt,et,Z){let Ct=o.convert(z.format,z.colorSpace),ft=o.convert(z.type),St=S(z.internalFormat,Ct,ft,z.colorSpace),Ot=r.get(v),ot=r.get(z);if(ot.__renderTarget=v,!Ot.__hasExternalTextures){let yt=Math.max(1,v.width>>Z),Ft=Math.max(1,v.height>>Z);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)s.texImage3D(et,Z,St,yt,Ft,v.depth,0,Ct,ft,null);else s.texImage2D(et,Z,St,yt,Ft,0,Ct,ft,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,R),bt(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,tt,et,ot.__webglTexture,0,jt(v));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,tt,et,ot.__webglTexture,Z);s.bindFramebuffer(t.FRAMEBUFFER,null)}function pt(R,v,z){if(t.bindRenderbuffer(t.RENDERBUFFER,R),v.depthBuffer){let tt=v.depthTexture,et=tt&&tt.isDepthTexture?tt.type:null,Z=A(v.stencilBuffer,et),Ct=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ft=jt(v);if(bt(v))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft,Z,v.width,v.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,ft,Z,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,Z,v.width,v.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ct,t.RENDERBUFFER,R)}else{let tt=v.textures;for(let et=0;et<tt.length;et++){let Z=tt[et],Ct=o.convert(Z.format,Z.colorSpace),ft=o.convert(Z.type),St=S(Z.internalFormat,Ct,ft,Z.colorSpace),Ot=jt(v);if(z&&bt(v)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ot,St,v.width,v.height);else if(bt(v))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ot,St,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,St,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Dt(R,v){if(v&&v.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=r.get(v.depthTexture);if(tt.__renderTarget=v,!tt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0;Q(v.depthTexture,0);let et=tt.__webglTexture,Z=jt(v);if(v.depthTexture.format===1026)if(bt(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,et,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,et,0);else if(v.depthTexture.format===1027)if(bt(v))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,et,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,et,0);else throw Error("Unknown depthTexture format")}function se(R){let v=r.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(tt){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",et)};tt.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=tt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw Error("target.depthTexture not supported in Cube render targets");Dt(v.__webglFramebuffer,R)}else if(z){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(s.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=t.createRenderbuffer(),pt(v.__webglDepthbuffer[tt],R,!1);else{let et=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[tt];t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,Z)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),pt(v.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,et),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,et)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function Jt(R,v,z){let tt=r.get(R);if(v!==void 0)Pt(tt.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(z!==void 0)se(R)}function Vt(R){let v=R.texture,z=r.get(R),tt=r.get(v);R.addEventListener("dispose",P);let et=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(!Ct){if(tt.__webglTexture===void 0)tt.__webglTexture=t.createTexture();tt.__version=v.version,h.memory.textures++}if(Z){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let St=0;St<v.mipmaps.length;St++)z.__webglFramebuffer[ft][St]=t.createFramebuffer()}else z.__webglFramebuffer[ft]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<v.mipmaps.length;ft++)z.__webglFramebuffer[ft]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(Ct)for(let ft=0,St=et.length;ft<St;ft++){let Ot=r.get(et[ft]);if(Ot.__webglTexture===void 0)Ot.__webglTexture=t.createTexture(),h.memory.textures++}if(R.samples>0&&bt(R)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let St=et[ft];z.__webglColorRenderbuffer[ft]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);let Ot=o.convert(St.format,St.colorSpace),ot=o.convert(St.type),yt=S(St.internalFormat,Ot,ot,St.colorSpace,R.isXRRenderTarget===!0),Ft=jt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ft,yt,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ft,t.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer)z.__webglDepthRenderbuffer=t.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,R,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){s.bindTexture(t.TEXTURE_CUBE_MAP,tt.__webglTexture),qt(t.TEXTURE_CUBE_MAP,v);for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)Pt(z.__webglFramebuffer[ft][St],R,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ft,St);else Pt(z.__webglFramebuffer[ft],R,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);if(g(v))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Ct){for(let ft=0,St=et.length;ft<St;ft++){let Ot=et[ft],ot=r.get(Ot);if(s.bindTexture(t.TEXTURE_2D,ot.__webglTexture),qt(t.TEXTURE_2D,Ot),Pt(z.__webglFramebuffer,R,Ot,t.COLOR_ATTACHMENT0+ft,t.TEXTURE_2D,0),g(Ot))_(t.TEXTURE_2D)}s.unbindTexture()}else{let ft=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)ft=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(ft,tt.__webglTexture),qt(ft,v),v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)Pt(z.__webglFramebuffer[St],R,v,t.COLOR_ATTACHMENT0,ft,St);else Pt(z.__webglFramebuffer,R,v,t.COLOR_ATTACHMENT0,ft,0);if(g(v))_(ft);s.unbindTexture()}if(R.depthBuffer)se(R)}function me(R){let v=R.textures;for(let z=0,tt=v.length;z<tt;z++){let et=v[z];if(g(et)){let Z=w(R),Ct=r.get(et).__webglTexture;s.bindTexture(Z,Ct),_(Z),s.unbindTexture()}}}let N=[],Me=[];function re(R){if(R.samples>0){if(bt(R)===!1){let{textures:v,width:z,height:tt}=R,et=t.COLOR_BUFFER_BIT,Z=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ct=r.get(R),ft=v.length>1;if(ft)for(let St=0;St<v.length;St++)s.bindFramebuffer(t.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<v.length;St++){if(R.resolveDepthBuffer){if(R.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(ft){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let Ot=r.get(v[St]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ot,0)}if(t.blitFramebuffer(0,0,z,tt,0,0,z,tt,et,t.NEAREST),d===!0){if(N.length=0,Me.length=0,N.push(t.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1)N.push(Z),Me.push(Z),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Me);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,N)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<v.length;St++){s.bindFramebuffer(t.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);let Ot=r.get(v[St]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.TEXTURE_2D,Ot,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&d){let v=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function jt(R){return Math.min(a.maxSamples,R.samples)}function bt(R){let v=r.get(R);return R.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function de(R){let v=h.render.frame;if(p.get(R)!==v)p.set(R,v),R.update()}function Rt(R,v){let{colorSpace:z,format:tt,type:et}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return v;if(z!=="srgb-linear"&&z!=="")if(ee.getTransfer(z)==="srgb"){if(tt!==1023||et!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",z);return v}function Mt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)u.width=R.displayWidth,u.height=R.displayHeight;else u.width=R.width,u.height=R.height;return u}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=V,this.rebindTextures=Jt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=bt}function ad(t,n){function s(r,a=""){let o,h=ee.getTransfer(a);if(r===1009)return t.UNSIGNED_BYTE;if(r===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===1012)return t.UNSIGNED_SHORT;if(r===1013)return t.INT;if(r===1014)return t.UNSIGNED_INT;if(r===1015)return t.FLOAT;if(r===1016)return t.HALF_FLOAT;if(r===1021)return t.ALPHA;if(r===1022)return t.RGB;if(r===1023)return t.RGBA;if(r===1024)return t.LUMINANCE;if(r===1025)return t.LUMINANCE_ALPHA;if(r===1026)return t.DEPTH_COMPONENT;if(r===1027)return t.DEPTH_STENCIL;if(r===1028)return t.RED;if(r===1029)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===1031)return t.RG_INTEGER;if(r===1033)return t.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(h==="srgb")if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===33776)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===33776)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===35840)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(r===36196||r===37492)return h==="srgb"?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===37496)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(r===37808)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return h==="srgb"?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(r===36492)return h==="srgb"?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(r===36492)return o.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(r===1020)return t.UNSIGNED_INT_24_8;return t[r]!==void 0?t[r]:null}return{convert:s}}class Za extends Ne{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Ye extends _e{constructor(){super();this.isGroup=!0,this.type="Group"}}var od={type:"move"};class cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let r=null,a=null,o=null,h=this._targetRay,c=this._grip,d=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(let E of t.hand.values()){let M=n.getJointPose(E,s),g=this._getHandJoint(d,E);if(M!==null)g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius;g.visible=M!==null}let u=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],f=u.position.distanceTo(p.position),m=0.02,x=0.005;if(d.inputState.pinching&&f>m+x)d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!d.inputState.pinching&&f<=m-x)d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(c!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity);else c.hasLinearVelocity=!1;if(a.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity);else c.hasAngularVelocity=!1}}if(h!==null){if(r=n.getPose(t.targetRaySpace,s),r===null&&a!==null)r=a;if(r!==null){if(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity);else h.hasLinearVelocity=!1;if(r.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity);else h.hasAngularVelocity=!1;this.dispatchEvent(od)}}}if(h!==null)h.visible=r!==null;if(c!==null)c.visible=a!==null;if(d!==null)d.visible=o!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new Ye;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cd=`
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

}`;class Ja{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let r=new Ce,a=t.properties.get(r);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=r}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new on({vertexShader:ld,fragmentShader:cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Wt(new Fn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $a extends Dn{constructor(t,n){super();let s=this,r=null,a=1,o=null,h="local-floor",c=1,d=null,u=null,p=null,f=null,m=null,x=null,E=new Ja,M=n.getContextAttributes(),g=null,_=null,w=[],S=[],A=new Zt,H=null,C=new Ne;C.viewport=new ce;let P=new Ne;P.viewport=new ce;let W=[C,P],b=new Za,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=w[K];if(lt===void 0)lt=new cs,w[K]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=w[K];if(lt===void 0)lt=new cs,w[K]=lt;return lt.getGripSpace()},this.getHand=function(K){let lt=w[K];if(lt===void 0)lt=new cs,w[K]=lt;return lt.getHandSpace()};function k(K){let lt=S.indexOf(K.inputSource);if(lt===-1)return;let Tt=w[lt];if(Tt!==void 0)Tt.update(K.inputSource,K.frame,d||o),Tt.dispatchEvent({type:K.type,data:K.inputSource})}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",q);for(let K=0;K<w.length;K++){let lt=S[K];if(lt===null)continue;S[K]=null,w[K].disconnect(lt)}T=null,L=null,E.reset(),t.setRenderTarget(g),m=null,f=null,p=null,r=null,_=null,qt.stop(),s.isPresenting=!1,t.setPixelRatio(H),t.setSize(A.width,A.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(a=K,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(h=K,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(K){d=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0)await n.makeXRCompatible();if(H=t.getPixelRatio(),t.getSize(A),r.renderState.layers===void 0){let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,n,lt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Mn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let lt=null,Tt=null,Pt=null;if(M.depth)Pt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,lt=M.stencil?1027:1026,Tt=M.stencil?1020:1014;let pt={colorFormat:n.RGBA8,depthFormat:Pt,scaleFactor:a};p=new XRWebGLBinding(r,n),f=p.createProjectionLayer(pt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Mn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new pr(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await r.requestReferenceSpace(h),qt.setContext(r),qt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function q(K){for(let lt=0;lt<K.removed.length;lt++){let Tt=K.removed[lt],Pt=S.indexOf(Tt);if(Pt>=0)S[Pt]=null,w[Pt].disconnect(Tt)}for(let lt=0;lt<K.added.length;lt++){let Tt=K.added[lt],Pt=S.indexOf(Tt);if(Pt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=S.length){S.push(Tt),Pt=Dt;break}else if(S[Dt]===null){S[Dt]=Tt,Pt=Dt;break}if(Pt===-1)break}let pt=w[Pt];if(pt)pt.connect(Tt)}}let Q=new F,X=new F;function st(K,lt,Tt){Q.setFromMatrixPosition(lt.matrixWorld),X.setFromMatrixPosition(Tt.matrixWorld);let Pt=Q.distanceTo(X),pt=lt.projectionMatrix.elements,Dt=Tt.projectionMatrix.elements,se=pt[14]/(pt[10]-1),Jt=pt[14]/(pt[10]+1),Vt=(pt[9]+1)/pt[5],me=(pt[9]-1)/pt[5],N=(pt[8]-1)/pt[0],Me=(Dt[8]+1)/Dt[0],re=se*N,jt=se*Me,bt=Pt/(-N+Me),de=bt*-N;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(de),K.translateZ(bt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),pt[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Rt=se+bt,Mt=Jt+bt,R=re-de,v=jt+(Pt-de),z=Vt*Jt/Mt*Rt,tt=me*Jt/Mt*Rt;K.projectionMatrix.makePerspective(R,v,z,tt,Rt,Mt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function V(K,lt){if(lt===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let{near:lt,far:Tt}=K;if(E.texture!==null){if(E.depthNear>0)lt=E.depthNear;if(E.depthFar>0)Tt=E.depthFar}if(b.near=P.near=C.near=lt,b.far=P.far=C.far=Tt,T!==b.near||L!==b.far)r.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,L=b.far;C.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,b.layers.mask=C.layers.mask|P.layers.mask;let Pt=K.parent,pt=b.cameras;V(b,Pt);for(let Dt=0;Dt<pt.length;Dt++)V(pt[Dt],Pt);if(pt.length===2)st(b,C,P);else b.projectionMatrix.copy(C.projectionMatrix);dt(K,b,Pt)};function dt(K,lt,Tt){if(Tt===null)K.matrix.copy(lt.matrixWorld);else K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Qs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(f===null&&m===null)return;return c},this.setFoveation=function(K){if(c=K,f!==null)f.fixedFoveation=K;if(m!==null&&m.fixedFoveation!==void 0)m.fixedFoveation=K},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)};let ht=null;function Nt(K,lt){if(u=lt.getViewerPose(d||o),x=lt,u!==null){let Tt=u.views;if(m!==null)t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_);let Pt=!1;if(Tt.length!==b.cameras.length)b.cameras.length=0,Pt=!0;for(let Dt=0;Dt<Tt.length;Dt++){let se=Tt[Dt],Jt=null;if(m!==null)Jt=m.getViewport(se);else{let me=p.getViewSubImage(f,se);if(Jt=me.viewport,Dt===0)t.setRenderTargetTextures(_,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(_)}let Vt=W[Dt];if(Vt===void 0)Vt=new Ne,Vt.layers.enable(Dt),Vt.viewport=new ce,W[Dt]=Vt;if(Vt.matrix.fromArray(se.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(se.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Dt===0)b.matrix.copy(Vt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(Pt===!0)b.cameras.push(Vt)}let pt=r.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let Dt=p.getDepthInformation(Tt[0]);if(Dt&&Dt.isValid&&Dt.texture)E.init(t,Dt,r.renderState)}}for(let Tt=0;Tt<w.length;Tt++){let Pt=S[Tt],pt=w[Tt];if(Pt!==null&&pt!==void 0)pt.update(Pt,lt,d||o)}if(ht)ht(K,lt);if(lt.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:lt});x=null}let qt=new Fa;qt.setAnimationLoop(Nt),this.setAnimationLoop=function(K){ht=K},this.dispose=function(){}}}var In=new Qe,hd=new he;function ud(t,n){function s(g,_){if(g.matrixAutoUpdate===!0)g.updateMatrix();_.value.copy(g.matrix)}function r(g,_){if(_.color.getRGB(g.fogColor.value,Da(t)),_.isFog)g.fogNear.value=_.near,g.fogFar.value=_.far;else if(_.isFogExp2)g.fogDensity.value=_.density}function a(g,_,w,S,A){if(_.isMeshBasicMaterial)o(g,_);else if(_.isMeshLambertMaterial)o(g,_);else if(_.isMeshToonMaterial)o(g,_),f(g,_);else if(_.isMeshPhongMaterial)o(g,_),p(g,_);else if(_.isMeshStandardMaterial){if(o(g,_),m(g,_),_.isMeshPhysicalMaterial)x(g,_,A)}else if(_.isMeshMatcapMaterial)o(g,_),E(g,_);else if(_.isMeshDepthMaterial)o(g,_);else if(_.isMeshDistanceMaterial)o(g,_),M(g,_);else if(_.isMeshNormalMaterial)o(g,_);else if(_.isLineBasicMaterial){if(h(g,_),_.isLineDashedMaterial)c(g,_)}else if(_.isPointsMaterial)d(g,_,w,S);else if(_.isSpriteMaterial)u(g,_);else if(_.isShadowMaterial)g.color.value.copy(_.color),g.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function o(g,_){if(g.opacity.value=_.opacity,_.color)g.diffuse.value.copy(_.color);if(_.emissive)g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.bumpMap){if(g.bumpMap.value=_.bumpMap,s(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===1)g.bumpScale.value*=-1}if(_.normalMap){if(g.normalMap.value=_.normalMap,s(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===1)g.normalScale.value.negate()}if(_.displacementMap)g.displacementMap.value=_.displacementMap,s(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias;if(_.emissiveMap)g.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,g.emissiveMapTransform);if(_.specularMap)g.specularMap.value=_.specularMap,s(_.specularMap,g.specularMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest;let w=n.get(_),{envMap:S,envMapRotation:A}=w;if(S){if(g.envMap.value=S,In.copy(A),In.x*=-1,In.y*=-1,In.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)In.y*=-1,In.z*=-1;g.envMapRotation.value.setFromMatrix4(hd.makeRotationFromEuler(In)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio}if(_.lightMap)g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,g.lightMapTransform);if(_.aoMap)g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,g.aoMapTransform)}function h(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map)g.map.value=_.map,s(_.map,g.mapTransform)}function c(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function d(g,_,w,S){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=S*0.5,_.map)g.map.value=_.map,s(_.map,g.uvTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function u(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function p(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,0.0001)}function f(g,_){if(_.gradientMap)g.gradientMap.value=_.gradientMap}function m(g,_){if(g.metalness.value=_.metalness,_.metalnessMap)g.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=_.roughness,_.roughnessMap)g.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,g.roughnessMapTransform);if(_.envMap)g.envMapIntensity.value=_.envMapIntensity}function x(g,_,w){if(g.ior.value=_.ior,_.sheen>0){if(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)g.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,g.sheenColorMapTransform);if(_.sheenRoughnessMap)g.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)g.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,g.clearcoatMapTransform);if(_.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(g.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)g.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)g.dispersion.value=_.dispersion;if(_.iridescence>0){if(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)g.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,g.iridescenceMapTransform);if(_.iridescenceThicknessMap)g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(_.transmission>0){if(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap)g.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=_.thickness,_.thicknessMap)g.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)g.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap)g.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,g.specularColorMapTransform);if(_.specularIntensityMap)g.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,g.specularIntensityMapTransform)}function E(g,_){if(_.matcap)g.matcap.value=_.matcap}function M(g,_){let w=n.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function dd(t,n,s,r){let a={},o={},h=[],c=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function d(w,S){let A=S.program;r.uniformBlockBinding(w,A)}function u(w,S){let A=a[w.id];if(A===void 0)E(w),A=p(w),a[w.id]=A,w.addEventListener("dispose",g);let H=S.program;r.updateUBOMapping(w,H);let C=n.render.frame;if(o[w.id]!==C)m(w),o[w.id]=C}function p(w){let S=f();w.__bindingPointIndex=S;let A=t.createBuffer(),{__size:H,usage:C}=w;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,H,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,A),A}function f(){for(let w=0;w<c;w++)if(h.indexOf(w)===-1)return h.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){let S=a[w.id],{uniforms:A,__cache:H}=w;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let C=0,P=A.length;C<P;C++){let W=Array.isArray(A[C])?A[C]:[A[C]];for(let b=0,T=W.length;b<T;b++){let L=W[b];if(x(L,C,b,H)===!0){let k=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],q=0;for(let Q=0;Q<G.length;Q++){let X=G[Q],st=M(X);if(typeof X==="number"||typeof X==="boolean")L.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,k+q,L.__data);else if(X.isMatrix3)L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0;else X.toArray(L.__data,q),q+=st.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,k,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(w,S,A,H){let C=w.value,P=S+"_"+A;if(H[P]===void 0){if(typeof C==="number"||typeof C==="boolean")H[P]=C;else H[P]=C.clone();return!0}else{let W=H[P];if(typeof C==="number"||typeof C==="boolean"){if(W!==C)return H[P]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function E(w){let S=w.uniforms,A=0,H=16;for(let P=0,W=S.length;P<W;P++){let b=Array.isArray(S[P])?S[P]:[S[P]];for(let T=0,L=b.length;T<L;T++){let k=b[T],G=Array.isArray(k.value)?k.value:[k.value];for(let q=0,Q=G.length;q<Q;q++){let X=G[q],st=M(X),V=A%H,dt=V%st.boundary,ht=V+dt;if(A+=dt,ht!==0&&H-ht<st.storage)A+=H-ht;k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,A+=st.storage}}}let C=A%H;if(C>0)A+=H-C;return w.__size=A,w.__cache={},this}function M(w){let S={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")S.boundary=4,S.storage=4;else if(w.isVector2)S.boundary=8,S.storage=8;else if(w.isVector3||w.isColor)S.boundary=16,S.storage=12;else if(w.isVector4)S.boundary=16,S.storage=16;else if(w.isMatrix3)S.boundary=48,S.storage=48;else if(w.isMatrix4)S.boundary=64,S.storage=64;else if(w.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w);return S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let A=h.indexOf(S.__bindingPointIndex);h.splice(A,1),t.deleteBuffer(a[S.id]),delete a[S.id],delete o[S.id]}function _(){for(let w in a)t.deleteBuffer(a[w]);h=[],a={},o={}}return{bind:d,update:u,dispose:_}}class mr{constructor(t={}){let{canvas:n=go(),context:s=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:h=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=s.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),E=new Int32Array(4),M=null,g=null,_=[],w=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let S=this,A=!1,H=0,C=0,P=null,W=-1,b=null,T=new ce,L=new ce,k=null,G=new zt(0),q=0,{width:Q,height:X}=n,st=1,V=null,dt=null,ht=new ce(0,0,Q,X),Nt=new ce(0,0,Q,X),qt=!1,K=new ds,lt=!1,Tt=!1,Pt=new he,pt=new he,Dt=new F,se=new ce,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function me(){return P===null?st:1}let N=s;function Me(y,I){return n.getContext(y,I)}try{let y={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",J,!1),n.addEventListener("webglcontextrestored",j,!1),n.addEventListener("webglcontextcreationerror",_t,!1),N===null){if(N=Me("webgl2",y),N===null)if(Me("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let re,jt,bt,de,Rt,Mt,R,v,z,tt,et,Z,Ct,ft,St,Ot,ot,yt,Ft,Ut,Et,Bt,Ht,fe;function U(){if(re=new Rh(N),re.init(),Bt=new ad(N,re),jt=new Sh(N,re,t,Bt),bt=new id(N,re),jt.reverseDepthBuffer&&f)bt.buffers.depth.setReversed(!0);de=new Ph(N),Rt=new Vu,Mt=new rd(N,re,bt,Rt,jt,Bt,de),R=new bh(S),v=new Ah(S),z=new Bo(N),Ht=new yh(N,z),tt=new Ch(N,z,de,Ht),et=new Dh(N,tt,z,de),Ft=new Lh(N,jt,Mt),Ot=new Eh(Rt),Z=new Wu(S,R,v,re,jt,Ht,Ot),Ct=new ud(S,Rt),ft=new qu,St=new Qu(re),yt=new vh(S,R,v,bt,et,m,c),ot=new ed(S,et,jt),fe=new dd(N,de,jt,bt),Ut=new Mh(N,re,de),Et=new Ih(N,re,de),de.programs=Z.programs,S.capabilities=jt,S.extensions=re,S.properties=Rt,S.renderLists=ft,S.shadowMap=ot,S.state=bt,S.info=de}U();let at=new $a(S,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(y){if(y===void 0)return;st=y,this.setSize(Q,X,!1)},this.getSize=function(y){return y.set(Q,X)},this.setSize=function(y,I,O=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Q=y,X=I,n.width=Math.floor(y*st),n.height=Math.floor(I*st),O===!0)n.style.width=y+"px",n.style.height=I+"px";this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Q*st,X*st).floor()},this.setDrawingBufferSize=function(y,I,O){Q=y,X=I,st=O,n.width=Math.floor(y*O),n.height=Math.floor(I*O),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(ht)},this.setViewport=function(y,I,O,B){if(y.isVector4)ht.set(y.x,y.y,y.z,y.w);else ht.set(y,I,O,B);bt.viewport(T.copy(ht).multiplyScalar(st).round())},this.getScissor=function(y){return y.copy(Nt)},this.setScissor=function(y,I,O,B){if(y.isVector4)Nt.set(y.x,y.y,y.z,y.w);else Nt.set(y,I,O,B);bt.scissor(L.copy(Nt).multiplyScalar(st).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(y){bt.setScissorTest(qt=y)},this.setOpaqueSort=function(y){V=y},this.setTransparentSort=function(y){dt=y},this.getClearColor=function(y){return y.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(y=!0,I=!0,O=!0){let B=0;if(y){let D=!1;if(P!==null){let rt=P.texture.format;D=rt===1033||rt===1031||rt===1029}if(D){let rt=P.texture.type,xt=rt===1009||rt===1014||rt===1012||rt===1020||rt===1017||rt===1018,nt=yt.getClearColor(),ut=yt.getClearAlpha(),{r:It,g:At,b:vt}=nt;if(xt)x[0]=It,x[1]=At,x[2]=vt,x[3]=ut,N.clearBufferuiv(N.COLOR,0,x);else E[0]=It,E[1]=At,E[2]=vt,E[3]=ut,N.clearBufferiv(N.COLOR,0,E)}else B|=N.COLOR_BUFFER_BIT}if(I)B|=N.DEPTH_BUFFER_BIT;if(O)B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",J,!1),n.removeEventListener("webglcontextrestored",j,!1),n.removeEventListener("webglcontextcreationerror",_t,!1),ft.dispose(),St.dispose(),Rt.dispose(),R.dispose(),v.dispose(),et.dispose(),Ht.dispose(),fe.dispose(),Z.dispose(),at.dispose(),at.removeEventListener("sessionstart",Pe),at.removeEventListener("sessionend",di),Ze.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=de.autoReset,I=ot.enabled,O=ot.autoUpdate,B=ot.needsUpdate,D=ot.type;U(),de.autoReset=y,ot.enabled=I,ot.autoUpdate=O,ot.needsUpdate=B,ot.type=D}function _t(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function gt(y){let I=y.target;I.removeEventListener("dispose",gt),Lt(I)}function Lt(y){ae(y),Rt.remove(y)}function ae(y){let I=Rt.get(y).programs;if(I!==void 0){if(I.forEach(function(O){Z.releaseProgram(O)}),y.isShaderMaterial)Z.releaseShaderCache(y)}}this.renderBufferDirect=function(y,I,O,B,D,rt){if(I===null)I=Jt;let xt=D.isMesh&&D.matrixWorld.determinant()<0,nt=it(y,I,O,B,D);bt.setMaterial(B,xt);let ut=O.index,It=1;if(B.wireframe===!0){if(ut=tt.getWireframeAttribute(O),ut===void 0)return;It=2}let At=O.drawRange,vt=O.attributes.position,$t=At.start*It,Kt=(At.start+At.count)*It;if(rt!==null)$t=Math.max($t,rt.start*It),Kt=Math.min(Kt,(rt.start+rt.count)*It);if(ut!==null)$t=Math.max($t,0),Kt=Math.min(Kt,ut.count);else if(vt!==void 0&&vt!==null)$t=Math.max($t,0),Kt=Math.min(Kt,vt.count);let ie=Kt-$t;if(ie<0||ie===1/0)return;Ht.setup(D,B,nt,O,ut);let ve,Qt=Ut;if(ut!==null)ve=z.get(ut),Qt=Et,Qt.setIndex(ve);if(D.isMesh)if(B.wireframe===!0)bt.setLineWidth(B.wireframeLinewidth*me()),Qt.setMode(N.LINES);else Qt.setMode(N.TRIANGLES);else if(D.isLine){let wt=B.linewidth;if(wt===void 0)wt=1;if(bt.setLineWidth(wt*me()),D.isLineSegments)Qt.setMode(N.LINES);else if(D.isLineLoop)Qt.setMode(N.LINE_LOOP);else Qt.setMode(N.LINE_STRIP)}else if(D.isPoints)Qt.setMode(N.POINTS);else if(D.isSprite)Qt.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Qt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(!re.get("WEBGL_multi_draw")){let{_multiDrawStarts:wt,_multiDrawCounts:te,_multiDrawCount:Yt}=D,Le=ut?z.get(ut).bytesPerElement:1,Hn=Rt.get(B).currentProgram.getUniforms();for(let Oe=0;Oe<Yt;Oe++)Hn.setValue(N,"_gl_DrawID",Oe),Qt.render(wt[Oe]/Le,te[Oe])}else Qt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)Qt.renderInstances($t,ie,D.count);else if(O.isInstancedBufferGeometry){let wt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,te=Math.min(O.instanceCount,wt);Qt.renderInstances($t,ie,te)}else Qt.render($t,ie)};function ge(y,I,O){if(y.transparent===!0&&y.side===2&&y.forceSinglePass===!1)y.side=1,y.needsUpdate=!0,hn(y,I,O),y.side=0,y.needsUpdate=!0,hn(y,I,O),y.side=2;else hn(y,I,O)}this.compile=function(y,I,O=null){if(O===null)O=y;if(g=St.get(O),g.init(I),w.push(g),O.traverseVisible(function(D){if(D.isLight&&D.layers.test(I.layers)){if(g.pushLight(D),D.castShadow)g.pushShadow(D)}}),y!==O)y.traverseVisible(function(D){if(D.isLight&&D.layers.test(I.layers)){if(g.pushLight(D),D.castShadow)g.pushShadow(D)}});g.setupLights();let B=new Set;return y.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let rt=D.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){let nt=rt[xt];ge(nt,O,D),B.add(nt)}else ge(rt,O,D),B.add(rt)}),w.pop(),g=null,B},this.compileAsync=function(y,I,O=null){let B=this.compile(y,I,O);return new Promise((D)=>{function rt(){if(B.forEach(function(xt){if(Rt.get(xt).currentProgram.isReady())B.delete(xt)}),B.size===0){D(y);return}setTimeout(rt,10)}if(re.get("KHR_parallel_shader_compile")!==null)rt();else setTimeout(rt,10)})};let ne=null;function He(y){if(ne)ne(y)}function Pe(){Ze.stop()}function di(){Ze.start()}let Ze=new Fa;if(Ze.setAnimationLoop(He),typeof self<"u")Ze.setContext(self);this.setAnimationLoop=function(y){ne=y,at.setAnimationLoop(y),y===null?Ze.stop():Ze.start()},at.addEventListener("sessionstart",Pe),at.addEventListener("sessionend",di),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(at.enabled===!0&&at.isPresenting===!0){if(at.cameraAutoUpdate===!0)at.updateCamera(I);I=at.getCamera()}if(y.isScene===!0)y.onBeforeRender(S,y,I,P);if(g=St.get(y,w.length),g.init(I),w.push(g),pt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(pt),Tt=this.localClippingEnabled,lt=Ot.init(this.clippingPlanes,Tt),M=ft.get(y,_.length),M.init(),_.push(M),at.enabled===!0&&at.isPresenting===!0){let rt=S.xr.getDepthSensingMesh();if(rt!==null)Bn(rt,I,-1/0,S.sortObjects)}if(Bn(y,I,0,S.sortObjects),M.finish(),S.sortObjects===!0)M.sort(V,dt);if(Vt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Vt)yt.addToRenderList(M,y);if(this.info.render.frame++,lt===!0)Ot.beginShadows();let O=g.state.shadowsArray;if(ot.render(O,y,I),lt===!0)Ot.endShadows();if(this.info.autoReset===!0)this.info.reset();let B=M.opaque,D=M.transmissive;if(g.setupLights(),I.isArrayCamera){let rt=I.cameras;if(D.length>0)for(let xt=0,nt=rt.length;xt<nt;xt++){let ut=rt[xt];fi(B,D,y,ut)}if(Vt)yt.render(y);for(let xt=0,nt=rt.length;xt<nt;xt++){let ut=rt[xt];zn(M,y,ut,ut.viewport)}}else{if(D.length>0)fi(B,D,y,I);if(Vt)yt.render(y);zn(M,y,I)}if(P!==null)Mt.updateMultisampleRenderTarget(P),Mt.updateRenderTargetMipmap(P);if(y.isScene===!0)y.onAfterRender(S,y,I);if(Ht.resetDefaultState(),W=-1,b=null,w.pop(),w.length>0){if(g=w[w.length-1],lt===!0)Ot.setGlobalState(S.clippingPlanes,g.state.camera)}else g=null;if(_.pop(),_.length>0)M=_[_.length-1];else M=null};function Bn(y,I,O,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(I)}else if(y.isLight){if(g.pushLight(y),y.castShadow)g.pushShadow(y)}else if(y.isSprite){if(!y.frustumCulled||K.intersectsSprite(y)){if(B)se.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pt);let xt=et.update(y),nt=y.material;if(nt.visible)M.push(y,xt,nt,O,se.z,null)}}else if(y.isMesh||y.isLine||y.isPoints){if(!y.frustumCulled||K.intersectsObject(y)){let xt=et.update(y),nt=y.material;if(B){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();se.copy(y.boundingSphere.center)}else{if(xt.boundingSphere===null)xt.computeBoundingSphere();se.copy(xt.boundingSphere.center)}se.applyMatrix4(y.matrixWorld).applyMatrix4(pt)}if(Array.isArray(nt)){let ut=xt.groups;for(let It=0,At=ut.length;It<At;It++){let vt=ut[It],$t=nt[vt.materialIndex];if($t&&$t.visible)M.push(y,xt,$t,O,se.z,vt)}}else if(nt.visible)M.push(y,xt,nt,O,se.z,null)}}}let rt=y.children;for(let xt=0,nt=rt.length;xt<nt;xt++)Bn(rt[xt],I,O,B)}function zn(y,I,O,B){let{opaque:D,transmissive:rt,transparent:xt}=y;if(g.setupLightsView(O),lt===!0)Ot.setGlobalState(S.clippingPlanes,O);if(B)bt.viewport(T.copy(B));if(D.length>0)cn(D,I,O);if(rt.length>0)cn(rt,I,O);if(xt.length>0)cn(xt,I,O);bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function fi(y,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[B.id]===void 0)g.state.transmissionRenderTarget[B.id]=new Mn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace});let rt=g.state.transmissionRenderTarget[B.id],xt=B.viewport||T;rt.setSize(xt.z,xt.w);let nt=S.getRenderTarget();if(S.setRenderTarget(rt),S.getClearColor(G),q=S.getClearAlpha(),q<1)S.setClearColor(16777215,0.5);if(S.clear(),Vt)yt.render(O);let ut=S.toneMapping;S.toneMapping=0;let It=B.viewport;if(B.viewport!==void 0)B.viewport=void 0;if(g.setupLightsView(B),lt===!0)Ot.setGlobalState(S.clippingPlanes,B);if(cn(y,O,B),Mt.updateMultisampleRenderTarget(rt),Mt.updateRenderTargetMipmap(rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let vt=0,$t=I.length;vt<$t;vt++){let Kt=I[vt],{object:ie,geometry:ve,material:Qt,group:wt}=Kt;if(Qt.side===2&&ie.layers.test(B.layers)){let te=Qt.side;Qt.side=1,Qt.needsUpdate=!0,bn(ie,O,B,ve,Qt,wt),Qt.side=te,Qt.needsUpdate=!0,At=!0}}if(At===!0)Mt.updateMultisampleRenderTarget(rt),Mt.updateRenderTargetMipmap(rt)}if(S.setRenderTarget(nt),S.setClearColor(G,q),It!==void 0)B.viewport=It;S.toneMapping=ut}function cn(y,I,O){let B=I.isScene===!0?I.overrideMaterial:null;for(let D=0,rt=y.length;D<rt;D++){let xt=y[D],{object:nt,geometry:ut}=xt,It=B===null?xt.material:B,At=xt.group;if(nt.layers.test(O.layers))bn(nt,I,O,ut,It,At)}}function bn(y,I,O,B,D,rt){if(y.onBeforeRender(S,I,O,B,D,rt),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),D.onBeforeRender(S,I,O,B,y,rt),D.transparent===!0&&D.side===2&&D.forceSinglePass===!1)D.side=1,D.needsUpdate=!0,S.renderBufferDirect(O,I,B,D,y,rt),D.side=0,D.needsUpdate=!0,S.renderBufferDirect(O,I,B,D,y,rt),D.side=2;else S.renderBufferDirect(O,I,B,D,y,rt);y.onAfterRender(S,I,O,B,D,rt)}function hn(y,I,O){if(I.isScene!==!0)I=Jt;let B=Rt.get(y),D=g.state.lights,rt=g.state.shadowsArray,xt=D.state.version,nt=Z.getParameters(y,D.state,rt,I,O),ut=Z.getProgramCacheKey(nt),It=B.programs;if(B.environment=y.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(y.isMeshStandardMaterial?v:R).get(y.envMap||B.environment),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,It===void 0)y.addEventListener("dispose",gt),It=new Map,B.programs=It;let At=It.get(ut);if(At!==void 0){if(B.currentProgram===At&&B.lightsStateVersion===xt)return Y(y,nt),At}else nt.uniforms=Z.getUniforms(y),y.onBeforeCompile(nt,S),At=Z.acquireProgram(nt,ut),It.set(ut,At),B.uniforms=nt.uniforms;let vt=B.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)vt.clippingPlanes=Ot.uniform;if(Y(y,nt),B.needsLights=kt(y),B.lightsStateVersion=xt,B.needsLights)vt.ambientLightColor.value=D.state.ambient,vt.lightProbe.value=D.state.probe,vt.directionalLights.value=D.state.directional,vt.directionalLightShadows.value=D.state.directionalShadow,vt.spotLights.value=D.state.spot,vt.spotLightShadows.value=D.state.spotShadow,vt.rectAreaLights.value=D.state.rectArea,vt.ltc_1.value=D.state.rectAreaLTC1,vt.ltc_2.value=D.state.rectAreaLTC2,vt.pointLights.value=D.state.point,vt.pointLightShadows.value=D.state.pointShadow,vt.hemisphereLights.value=D.state.hemi,vt.directionalShadowMap.value=D.state.directionalShadowMap,vt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,vt.spotShadowMap.value=D.state.spotShadowMap,vt.spotLightMatrix.value=D.state.spotLightMatrix,vt.spotLightMap.value=D.state.spotLightMap,vt.pointShadowMap.value=D.state.pointShadowMap,vt.pointShadowMatrix.value=D.state.pointShadowMatrix;return B.currentProgram=At,B.uniformsList=null,At}function pi(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Ci.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Y(y,I){let O=Rt.get(y);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function it(y,I,O,B,D){if(I.isScene!==!0)I=Jt;Mt.resetTextureUnits();let rt=I.fog,xt=B.isMeshStandardMaterial?I.environment:null,nt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",ut=(B.isMeshStandardMaterial?v:R).get(B.envMap||xt),It=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,At=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),vt=!!O.morphAttributes.position,$t=!!O.morphAttributes.normal,Kt=!!O.morphAttributes.color,ie=0;if(B.toneMapped){if(P===null||P.isXRRenderTarget===!0)ie=S.toneMapping}let ve=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Qt=ve!==void 0?ve.length:0,wt=Rt.get(B),te=g.state.lights;if(lt===!0){if(Tt===!0||y!==b){let ke=y===b&&B.id===W;Ot.setState(B,y,ke)}}let Yt=!1;if(B.version===wt.__version){if(wt.needsLights&&wt.lightsStateVersion!==te.state.version)Yt=!0;else if(wt.outputColorSpace!==nt)Yt=!0;else if(D.isBatchedMesh&&wt.batching===!1)Yt=!0;else if(!D.isBatchedMesh&&wt.batching===!0)Yt=!0;else if(D.isBatchedMesh&&wt.batchingColor===!0&&D.colorTexture===null)Yt=!0;else if(D.isBatchedMesh&&wt.batchingColor===!1&&D.colorTexture!==null)Yt=!0;else if(D.isInstancedMesh&&wt.instancing===!1)Yt=!0;else if(!D.isInstancedMesh&&wt.instancing===!0)Yt=!0;else if(D.isSkinnedMesh&&wt.skinning===!1)Yt=!0;else if(!D.isSkinnedMesh&&wt.skinning===!0)Yt=!0;else if(D.isInstancedMesh&&wt.instancingColor===!0&&D.instanceColor===null)Yt=!0;else if(D.isInstancedMesh&&wt.instancingColor===!1&&D.instanceColor!==null)Yt=!0;else if(D.isInstancedMesh&&wt.instancingMorph===!0&&D.morphTexture===null)Yt=!0;else if(D.isInstancedMesh&&wt.instancingMorph===!1&&D.morphTexture!==null)Yt=!0;else if(wt.envMap!==ut)Yt=!0;else if(B.fog===!0&&wt.fog!==rt)Yt=!0;else if(wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Ot.numPlanes||wt.numIntersection!==Ot.numIntersection))Yt=!0;else if(wt.vertexAlphas!==It)Yt=!0;else if(wt.vertexTangents!==At)Yt=!0;else if(wt.morphTargets!==vt)Yt=!0;else if(wt.morphNormals!==$t)Yt=!0;else if(wt.morphColors!==Kt)Yt=!0;else if(wt.toneMapping!==ie)Yt=!0;else if(wt.morphTargetsCount!==Qt)Yt=!0}else Yt=!0,wt.__version=B.version;let Le=wt.currentProgram;if(Yt===!0)Le=hn(B,I,D);let Hn=!1,Oe=!1,mi=!1,pe=Le.getUniforms(),Je=wt.uniforms;if(bt.useProgram(Le.program))Hn=!0,Oe=!0,mi=!0;if(B.id!==W)W=B.id,Oe=!0;if(Hn||b!==y){if(bt.buffers.depth.getReversed())Pt.copy(y.projectionMatrix),xo(Pt),vo(Pt),pe.setValue(N,"projectionMatrix",Pt);else pe.setValue(N,"projectionMatrix",y.projectionMatrix);pe.setValue(N,"viewMatrix",y.matrixWorldInverse);let un=pe.map.cameraPosition;if(un!==void 0)un.setValue(N,Dt.setFromMatrixPosition(y.matrixWorld));if(jt.logarithmicDepthBuffer)pe.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)pe.setValue(N,"isOrthographic",y.isOrthographicCamera===!0);if(b!==y)b=y,Oe=!0,mi=!0}if(D.isSkinnedMesh){pe.setOptional(N,D,"bindMatrix"),pe.setOptional(N,D,"bindMatrixInverse");let ke=D.skeleton;if(ke){if(ke.boneTexture===null)ke.computeBoneTexture();pe.setValue(N,"boneTexture",ke.boneTexture,Mt)}}if(D.isBatchedMesh){if(pe.setOptional(N,D,"batchingTexture"),pe.setValue(N,"batchingTexture",D._matricesTexture,Mt),pe.setOptional(N,D,"batchingIdTexture"),pe.setValue(N,"batchingIdTexture",D._indirectTexture,Mt),pe.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null)pe.setValue(N,"batchingColorTexture",D._colorsTexture,Mt)}let gi=O.morphAttributes;if(gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)Ft.update(D,O,Le);if(Oe||wt.receiveShadow!==D.receiveShadow)wt.receiveShadow=D.receiveShadow,pe.setValue(N,"receiveShadow",D.receiveShadow);if(B.isMeshGouraudMaterial&&B.envMap!==null)Je.envMap.value=ut,Je.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1;if(B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null)Je.envMapIntensity.value=I.environmentIntensity;if(Oe){if(pe.setValue(N,"toneMappingExposure",S.toneMappingExposure),wt.needsLights)ct(Je,mi);if(rt&&B.fog===!0)Ct.refreshFogUniforms(Je,rt);Ct.refreshMaterialUniforms(Je,B,st,X,g.state.transmissionRenderTarget[y.id]),Ci.upload(N,pi(wt),Je,Mt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0)Ci.upload(N,pi(wt),Je,Mt),B.uniformsNeedUpdate=!1;if(B.isSpriteMaterial)pe.setValue(N,"center",D.center);if(pe.setValue(N,"modelViewMatrix",D.modelViewMatrix),pe.setValue(N,"normalMatrix",D.normalMatrix),pe.setValue(N,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let ke=B.uniformsGroups;for(let un=0,dn=ke.length;un<dn;un++){let Tr=ke[un];fe.update(Tr,Le),fe.bind(Tr,Le)}}return Le}function ct(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function kt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}if(this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,I,O){Rt.get(y.texture).__webglTexture=I,Rt.get(y.depthTexture).__webglTexture=O;let B=Rt.get(y);if(B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,!B.__autoAllocateDepthBuffer){if(re.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(y,I){let O=Rt.get(y);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,O=0){P=y,H=I,C=O;let B=!0,D=null,rt=!1,xt=!1;if(y){let ut=Rt.get(y);if(ut.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),B=!1;else if(ut.__webglFramebuffer===void 0)Mt.setupRenderTarget(y);else if(ut.__hasExternalTextures)Mt.rebindTextures(y,Rt.get(y.texture).__webglTexture,Rt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let vt=y.depthTexture;if(ut.__boundDepthTexture!==vt){if(vt!==null&&Rt.has(vt)&&(y.width!==vt.image.width||y.height!==vt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(y)}}let It=y.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)xt=!0;let At=Rt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(At[I]))D=At[I][O];else D=At[I];rt=!0}else if(y.samples>0&&Mt.useMultisampledRTT(y)===!1)D=Rt.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(At))D=At[O];else D=At;T.copy(y.viewport),L.copy(y.scissor),k=y.scissorTest}else T.copy(ht).multiplyScalar(st).floor(),L.copy(Nt).multiplyScalar(st).floor(),k=qt;if(bt.bindFramebuffer(N.FRAMEBUFFER,D)&&B)bt.drawBuffers(y,D);if(bt.viewport(T),bt.scissor(L),bt.setScissorTest(k),rt){let ut=Rt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ut.__webglTexture,O)}else if(xt){let ut=Rt.get(y.texture),It=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,O||0,It)}W=-1},this.readRenderTargetPixels=function(y,I,O,B,D,rt,xt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Rt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0)nt=nt[xt];if(nt){bt.bindFramebuffer(N.FRAMEBUFFER,nt);try{let ut=y.texture,{format:It,type:At}=ut;if(!jt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=y.width-B&&(O>=0&&O<=y.height-D))N.readPixels(I,O,B,D,Bt.convert(It),Bt.convert(At),rt)}finally{let ut=P!==null?Rt.get(P).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(y,I,O,B,D,rt,xt){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Rt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0)nt=nt[xt];if(nt){let ut=y.texture,{format:It,type:At}=ut;if(!jt.textureFormatReadable(It))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(At))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-B&&(O>=0&&O<=y.height-D)){bt.bindFramebuffer(N.FRAMEBUFFER,nt);let vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,rt.byteLength,N.STREAM_READ),N.readPixels(I,O,B,D,Bt.convert(It),Bt.convert(At),0);let $t=P!==null?Rt.get(P).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,$t);let Kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _o(N,Kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,rt),N.deleteBuffer(vt),N.deleteSync(Kt),rt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,O=0){if(y.isTexture!==!0)Ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1];let B=Math.pow(2,-O),D=Math.floor(y.image.width*B),rt=Math.floor(y.image.height*B),xt=I!==null?I.x:0,nt=I!==null?I.y:0;Mt.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,xt,nt,D,rt),bt.unbindTexture()},this.copyTextureToTexture=function(y,I,O=null,B=null,D=0){if(y.isTexture!==!0)Ai("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,y=arguments[1],I=arguments[2],D=arguments[3]||0,O=null;let rt,xt,nt,ut,It,At,vt,$t,Kt,ie=y.isCompressedTexture?y.mipmaps[D]:y.image;if(O!==null)rt=O.max.x-O.min.x,xt=O.max.y-O.min.y,nt=O.isBox3?O.max.z-O.min.z:1,ut=O.min.x,It=O.min.y,At=O.isBox3?O.min.z:0;else rt=ie.width,xt=ie.height,nt=ie.depth||1,ut=0,It=0,At=0;if(B!==null)vt=B.x,$t=B.y,Kt=B.z;else vt=0,$t=0,Kt=0;let ve=Bt.convert(I.format),Qt=Bt.convert(I.type),wt;if(I.isData3DTexture)Mt.setTexture3D(I,0),wt=N.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Mt.setTexture2DArray(I,0),wt=N.TEXTURE_2D_ARRAY;else Mt.setTexture2D(I,0),wt=N.TEXTURE_2D;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let te=N.getParameter(N.UNPACK_ROW_LENGTH),Yt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Le=N.getParameter(N.UNPACK_SKIP_PIXELS),Hn=N.getParameter(N.UNPACK_SKIP_ROWS),Oe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ie.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ut),N.pixelStorei(N.UNPACK_SKIP_ROWS,It),N.pixelStorei(N.UNPACK_SKIP_IMAGES,At);let mi=y.isDataArrayTexture||y.isData3DTexture,pe=I.isDataArrayTexture||I.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Je=Rt.get(y),gi=Rt.get(I),ke=Rt.get(Je.__renderTarget),un=Rt.get(gi.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,ke.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let dn=0;dn<nt;dn++){if(mi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(y).__webglTexture,D,At+dn);if(y.isDepthTexture){if(pe)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,D,Kt+dn);N.blitFramebuffer(ut,It,rt,xt,vt,$t,rt,xt,N.DEPTH_BUFFER_BIT,N.NEAREST)}else if(pe)N.copyTexSubImage3D(wt,D,vt,$t,Kt+dn,ut,It,rt,xt);else N.copyTexSubImage2D(wt,D,vt,$t,Kt+dn,ut,It,rt,xt)}bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(pe)if(y.isDataTexture||y.isData3DTexture)N.texSubImage3D(wt,D,vt,$t,Kt,rt,xt,nt,ve,Qt,ie.data);else if(I.isCompressedArrayTexture)N.compressedTexSubImage3D(wt,D,vt,$t,Kt,rt,xt,nt,ve,ie.data);else N.texSubImage3D(wt,D,vt,$t,Kt,rt,xt,nt,ve,Qt,ie);else if(y.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,D,vt,$t,rt,xt,ve,Qt,ie.data);else if(y.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,D,vt,$t,ie.width,ie.height,ve,ie.data);else N.texSubImage2D(N.TEXTURE_2D,D,vt,$t,rt,xt,ve,Qt,ie);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,te),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe),D===0&&I.generateMipmaps)N.generateMipmap(wt);bt.unbindTexture()},this.copyTextureToTexture3D=function(y,I,O=null,B=null,D=0){if(y.isTexture!==!0)Ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,y=arguments[2],I=arguments[3],D=arguments[4]||0;return Ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,I,O,B,D)},this.initRenderTarget=function(y){if(Rt.get(y).__webglFramebuffer===void 0)Mt.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)Mt.setTextureCube(y,0);else if(y.isData3DTexture)Mt.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)Mt.setTexture2DArray(y,0);else Mt.setTexture2D(y,0);bt.unbindTexture()},this.resetState=function(){H=0,C=0,P=null,bt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),n.unpackColorSpace=ee._getUnpackColorSpace()}}class ps{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new zt(t),this.near=n,this.far=s}clone(){return new ps(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class gr extends _e{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ka{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,s){t*=this.stride,s*=n.stride;for(let r=0,a=this.stride;r<a;r++)this.array[t+r]=n.array[s+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=yn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=yn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var De=new F;class us{constructor(t,n,s,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=s,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,s=this.data.count;n<s;n++)De.fromBufferAttribute(this,n),De.applyMatrix4(t),this.setXYZ(n,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)De.fromBufferAttribute(this,n),De.applyNormalMatrix(t),this.setXYZ(n,De.x,De.y,De.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)De.fromBufferAttribute(this,n),De.transformDirection(t),this.setXYZ(n,De.x,De.y,De.z);return this}getComponent(t,n){let s=this.array[t*this.data.stride+this.offset+n];if(this.normalized)s=Ke(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=oe(s,this.array);return this.data.array[t*this.data.stride+this.offset+n]=s,this}setX(t,n){if(this.normalized)n=oe(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=oe(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=oe(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=oe(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=Ke(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=Ke(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=Ke(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=Ke(n,this.array);return n}setXY(t,n,s){if(t=t*this.data.stride+this.offset,this.normalized)n=oe(n,this.array),s=oe(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this}setXYZ(t,n,s,r){if(t=t*this.data.stride+this.offset,this.normalized)n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=r,this}setXYZW(t,n,s,r,a){if(t=t*this.data.stride+this.offset,this.normalized)n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array),a=oe(a,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=r,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let r=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return new Te(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new us(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let r=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class ms extends En{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ti,Mi=new F,ei=new F,ni=new F,ii=new Zt,Si=new Zt,Qa=new he,ns=new F,Ei=new F,is=new F,ga=new Zt,Js=new Zt,_a=new Zt;class gs extends _e{constructor(t=new ms){super();if(this.isSprite=!0,this.type="Sprite",ti===void 0){ti=new Ie;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new Ka(n,5);ti.setIndex([0,1,2,0,2,3]),ti.setAttribute("position",new us(s,3,0,!1)),ti.setAttribute("uv",new us(s,2,3,!1))}this.geometry=ti,this.material=t,this.center=new Zt(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ei.setFromMatrixScale(this.matrixWorld),Qa.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ei.multiplyScalar(-ni.z);let s=this.material.rotation,r,a;if(s!==0)a=Math.cos(s),r=Math.sin(s);let o=this.center;ss(ns.set(-0.5,-0.5,0),ni,o,ei,r,a),ss(Ei.set(0.5,-0.5,0),ni,o,ei,r,a),ss(is.set(0.5,0.5,0),ni,o,ei,r,a),ga.set(0,0),Js.set(1,0),_a.set(1,1);let h=t.ray.intersectTriangle(ns,Ei,is,!1,Mi);if(h===null){if(ss(Ei.set(-0.5,0.5,0),ni,o,ei,r,a),Js.set(0,1),h=t.ray.intersectTriangle(ns,is,Ei,!1,Mi),h===null)return}let c=t.ray.origin.distanceTo(Mi);if(c<t.near||c>t.far)return;n.push({distance:c,point:Mi.clone(),uv:We.getInterpolation(Mi,ns,Ei,is,ga,Js,_a,new Zt),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function ss(t,n,s,r,a,o){if(ii.subVectors(t,s).addScalar(0.5).multiply(r),a!==void 0)Si.x=o*ii.x-a*ii.y,Si.y=a*ii.x+o*ii.y;else Si.copy(ii);t.copy(n),t.x+=Si.x,t.y+=Si.y,t.applyMatrix4(Qa)}class ja extends Ce{constructor(t=null,n=1,s=1,r,a,o,h,c,d=1003,u=1003,p,f){super(null,o,h,c,d,u,r,a,p,f);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er extends Te{constructor(t,n,s,r=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var si=new he,xa=new he,rs=[],va=new Sn,fd=new he,bi=new Wt,Ti=new Nn;class On extends Wt{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<s;r++)this.setMatrixAt(r,fd)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new Sn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,si),va.copy(t.boundingBox).applyMatrix4(si),this.boundingBox.union(va)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Nn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,si),Ti.copy(t.boundingSphere).applyMatrix4(si),this.boundingSphere.union(Ti)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=s.length+1,o=t*a+1;for(let h=0;h<s.length;h++)s[h]=r[o+h]}raycast(t,n){let s=this.matrixWorld,r=this.count;if(bi.geometry=this.geometry,bi.material=this.material,bi.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ti.copy(this.boundingSphere),Ti.applyMatrix4(s),t.ray.intersectsSphere(Ti)===!1)return;for(let a=0;a<r;a++){this.getMatrixAt(a,si),xa.multiplyMatrices(s,si),bi.matrixWorld=xa,bi.raycast(t,rs);for(let o=0,h=rs.length;o<h;o++){let c=rs[o];c.instanceId=a,c.object=this,n.push(c)}rs.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,r=s.length+1;if(this.morphTexture===null)this.morphTexture=new ja(new Float32Array(r*this.count),r,this.count,1028,1015);let a=this.morphTexture.source.data.data,o=0;for(let d=0;d<s.length;d++)o+=s[d];let h=this.geometry.morphTargetsRelative?1:1-o,c=r*t;a[c]=h,a.set(s,c+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Pi extends En{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ya=new he,nr=new ar,as=new Nn,os=new F;class Li extends _e{constructor(t=new Ie,n=new Pi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,o=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(as.copy(s.boundingSphere),as.applyMatrix4(r),as.radius+=a,t.ray.intersectsSphere(as)===!1)return;ya.copy(r).invert(),nr.copy(t.ray).applyMatrix4(ya);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,d=s.index,p=s.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,E=m;x<E;x++){let M=d.getX(x);os.fromBufferAttribute(p,M),Ma(os,M,c,r,t,n,this)}}else{let f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let x=f,E=m;x<E;x++)os.fromBufferAttribute(p,x),Ma(os,x,c,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Ma(t,n,s,r,a,o,h){let c=nr.distanceSqToPoint(t);if(c<s){let d=new F;nr.closestPointToPoint(t,d),d.applyMatrix4(r);let u=a.ray.origin.distanceTo(d);if(u<a.near||u>a.far)return;o.push({distance:u,distanceToRay:Math.sqrt(c),point:d,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class _s extends Ce{constructor(t,n,s,r,a,o,h,c,d){super(t,n,s,r,a,o,h,c,d);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln extends Ie{constructor(t=1,n=1,s=1,r=32,a=1,o=!1,h=0,c=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:h,thetaLength:c};let d=this;r=Math.floor(r),a=Math.floor(a);let u=[],p=[],f=[],m=[],x=0,E=[],M=s/2,g=0;if(_(),o===!1){if(t>0)w(!0);if(n>0)w(!1)}this.setIndex(u),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(m,2));function _(){let S=new F,A=new F,H=0,C=(n-t)/s;for(let P=0;P<=a;P++){let W=[],b=P/a,T=b*(n-t)+t;for(let L=0;L<=r;L++){let k=L/r,G=k*c+h,q=Math.sin(G),Q=Math.cos(G);A.x=T*q,A.y=-b*s+M,A.z=T*Q,p.push(A.x,A.y,A.z),S.set(q,C,Q).normalize(),f.push(S.x,S.y,S.z),m.push(k,1-b),W.push(x++)}E.push(W)}for(let P=0;P<r;P++)for(let W=0;W<a;W++){let b=E[W][P],T=E[W+1][P],L=E[W+1][P+1],k=E[W][P+1];if(t>0||W!==0)u.push(b,T,k),H+=3;if(n>0||W!==a-1)u.push(T,L,k),H+=3}d.addGroup(g,H,0),g+=H}function w(S){let A=x,H=new Zt,C=new F,P=0,W=S===!0?t:n,b=S===!0?1:-1;for(let L=1;L<=r;L++)p.push(0,M*b,0),f.push(0,b,0),m.push(0.5,0.5),x++;let T=x;for(let L=0;L<=r;L++){let G=L/r*c+h,q=Math.cos(G),Q=Math.sin(G);C.x=W*Q,C.y=M*b,C.z=W*q,p.push(C.x,C.y,C.z),f.push(0,b,0),H.x=q*0.5+0.5,H.y=Q*0.5*b+0.5,m.push(H.x,H.y),x++}for(let L=0;L<r;L++){let k=A+L,G=T+L;if(S===!0)u.push(G,G+1,k);else u.push(G+1,G,k);P+=3}d.addGroup(g,P,S===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xs extends ln{constructor(t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(0,t,n,s,r,a,o,h);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h}}static fromJSON(t){return new xs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vs extends Ie{constructor(t=1,n=32,s=16,r=0,a=Math.PI*2,o=0,h=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:r,phiLength:a,thetaStart:o,thetaLength:h},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let c=Math.min(o+h,Math.PI),d=0,u=[],p=new F,f=new F,m=[],x=[],E=[],M=[];for(let g=0;g<=s;g++){let _=[],w=g/s,S=0;if(g===0&&o===0)S=0.5/n;else if(g===s&&c===Math.PI)S=-0.5/n;for(let A=0;A<=n;A++){let H=A/n;p.x=-t*Math.cos(r+H*a)*Math.sin(o+w*h),p.y=t*Math.cos(o+w*h),p.z=t*Math.sin(r+H*a)*Math.sin(o+w*h),x.push(p.x,p.y,p.z),f.copy(p).normalize(),E.push(f.x,f.y,f.z),M.push(H+S,1-w),_.push(d++)}u.push(_)}for(let g=0;g<s;g++)for(let _=0;_<n;_++){let w=u[g][_+1],S=u[g][_],A=u[g+1][_],H=u[g+1][_+1];if(g!==0||o>0)m.push(w,S,H);if(g!==s-1||c<Math.PI)m.push(S,A,H)}this.setIndex(m),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(E,3)),this.setAttribute("uv",new we(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ci extends Ie{constructor(t=1,n=0.4,s=12,r=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:r,arc:a},s=Math.floor(s),r=Math.floor(r);let o=[],h=[],c=[],d=[],u=new F,p=new F,f=new F;for(let m=0;m<=s;m++)for(let x=0;x<=r;x++){let E=x/r*a,M=m/s*Math.PI*2;p.x=(t+n*Math.cos(M))*Math.cos(E),p.y=(t+n*Math.cos(M))*Math.sin(E),p.z=n*Math.sin(M),h.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),f.subVectors(p,u).normalize(),c.push(f.x,f.y,f.z),d.push(x/r),d.push(m/s)}for(let m=1;m<=s;m++)for(let x=1;x<=r;x++){let E=(r+1)*m+x-1,M=(r+1)*(m-1)+x-1,g=(r+1)*(m-1)+x,_=(r+1)*m+x;o.push(E,M,_),o.push(M,g,_)}this.setIndex(o),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ue extends En{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function ls(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function pd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class Di{constructor(t,n,s,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,r=n[s],a=n[s-1];n:{t:{let o;e:{i:if(!(t<r)){for(let h=s+2;;){if(r===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(a=r,r=n[++s],t<r)break t}o=n.length;break e}if(!(t>=a)){let h=n[1];if(t<h)s=2,a=h;for(let c=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===c)break;if(r=a,a=n[--s-1],t>=a)break t}o=s,s=0;break e}break n}while(s<o){let h=s+o>>>1;if(t<n[h])o=h;else s=h+1}if(r=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,r)}return this.interpolate_(s,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,r=this.valueSize,a=t*r;for(let o=0;o!==r;++o)n[o]=s[a+o];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class to extends Di{constructor(t,n,s,r){super(t,n,s,r);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let r=this.parameterPositions,a=t-2,o=t+1,h=r[a],c=r[o];if(h===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,h=2*n-s;break;case 2402:a=r.length-2,h=n+r[a]-r[a+1];break;default:a=t,h=s}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:o=t,c=2*s-n;break;case 2402:o=1,c=s+r[1]-r[0];break;default:o=t-1,c=n}let d=(s-n)*0.5,u=this.valueSize;this._weightPrev=d/(n-h),this._weightNext=d/(c-s),this._offsetPrev=a*u,this._offsetNext=o*u}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(s-n)/(r-n),E=x*x,M=E*x,g=-f*M+2*f*E-f*x,_=(1+f)*M+(-1.5-2*f)*E+(-0.5+f)*x+1,w=(-1-m)*M+(1.5+m)*E+0.5*x,S=m*M-m*E;for(let A=0;A!==h;++A)a[A]=g*o[u+A]+_*o[d+A]+w*o[c+A]+S*o[p+A];return a}}class eo extends Di{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=(s-n)/(r-n),p=1-u;for(let f=0;f!==h;++f)a[f]=o[d+f]*p+o[c+f]*u;return a}}class no extends Di{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class je{constructor(t,n,s,r){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(n,this.TimeBufferType),this.values=ls(s,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let r=t.getInterpolation();if(r!==t.DefaultInterpolation)s.interpolation=r}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,r=n.length;s!==r;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,r=n.length;s!==r;++s)n[s]*=t}return this}trim(t,n){let s=this.times,r=s.length,a=0,o=r-1;while(a!==r&&s[a]<t)++a;while(o!==-1&&s[o]>n)--o;if(++o,a!==0||o!==r){if(a>=o)o=Math.max(o,1),a=o-1;let h=this.getValueSize();this.times=s.slice(a,o),this.values=this.values.slice(a*h,o*h)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,r=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let o=null;for(let h=0;h!==a;h++){let c=s[h];if(typeof c==="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,c,o),t=!1;break}o=c}if(r!==void 0){if(pd(r))for(let h=0,c=r.length;h!==c;++h){let d=r[h];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),r=this.getInterpolation()===2302,a=t.length-1,o=1;for(let h=1;h<a;++h){let c=!1,d=t[h],u=t[h+1];if(d!==u&&(h!==1||d!==t[0]))if(!r){let p=h*s,f=p-s,m=p+s;for(let x=0;x!==s;++x){let E=n[p+x];if(E!==n[f+x]||E!==n[m+x]){c=!0;break}}}else c=!0;if(c){if(h!==o){t[o]=t[h];let p=h*s,f=o*s;for(let m=0;m!==s;++m)n[f+m]=n[p+m]}++o}}if(a>0){t[o]=t[a];for(let h=a*s,c=o*s,d=0;d!==s;++d)n[c+d]=n[h+d];++o}if(o!==t.length)this.times=t.slice(0,o),this.values=n.slice(0,o*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),r=new this.constructor(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}}je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=2301;class hi extends je{constructor(t,n,s){super(t,n,s)}}hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=2300;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;class io extends je{}io.prototype.ValueTypeName="color";class so extends je{}so.prototype.ValueTypeName="number";class ro extends Di{constructor(t,n,s,r){super(t,n,s,r)}interpolate_(t,n,s,r){let a=this.resultBuffer,o=this.sampleValues,h=this.valueSize,c=(s-n)/(r-n),d=t*h;for(let u=d+h;d!==u;d+=4)Un.slerpFlat(a,0,o,d-h,o,d,c);return a}}class _r extends je{InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}}_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;class ui extends je{constructor(t,n,s){super(t,n,s)}}ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=2300;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;class ao extends je{}ao.prototype.ValueTypeName="vector";class oo{constructor(t,n,s){let r=this,a=!1,o=0,h=0,c=void 0,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(u){if(h++,a===!1){if(r.onStart!==void 0)r.onStart(u,o,h)}a=!0},this.itemEnd=function(u){if(o++,r.onProgress!==void 0)r.onProgress(u,o,h);if(o===h){if(a=!1,r.onLoad!==void 0)r.onLoad()}},this.itemError=function(u){if(r.onError!==void 0)r.onError(u)},this.resolveURL=function(u){if(c)return c(u);return u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return d.push(u,p),this},this.removeHandler=function(u){let p=d.indexOf(u);if(p!==-1)d.splice(p,2);return this},this.getHandler=function(u){for(let p=0,f=d.length;p<f;p+=2){let m=d[p],x=d[p+1];if(m.global)m.lastIndex=0;if(m.test(u))return x}return null}}}var md=new oo;class lo{constructor(t){this.manager=t!==void 0?t:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(r,a){s.load(t,r,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}lo.DEFAULT_MATERIAL_NAME="__DEFAULT";class ys extends _e{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class xr extends ys{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var $s=new he,Sa=new F,Ea=new F;class vr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;Sa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sa),Ea.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Ea),n.updateMatrixWorld(),$s.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($s),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply($s)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ba=new he,wi=new F,Ks=new F;class co extends vr{constructor(){super(new Ne(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,n=0){let s=this.camera,r=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();wi.setFromMatrixPosition(t.matrixWorld),s.position.copy(wi),Ks.copy(s.position),Ks.add(this._cubeDirections[n]),s.up.copy(this._cubeUps[n]),s.lookAt(Ks),s.updateMatrixWorld(),r.makeTranslation(-wi.x,-wi.y,-wi.z),ba.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba)}}class yr extends ys{constructor(t,n,s=0,r=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=r,this.shadow=new co}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ho extends vr{constructor(){super(new dr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Mr extends ys{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new ho}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Sr="\\[\\]\\.:\\/",gd=new RegExp("["+Sr+"]","g"),Er="[^"+Sr+"]",_d="[^"+Sr.replace("\\.","")+"]",xd=/((?:WC+[\/:])*)/.source.replace("WC",Er),vd=/(WCOD+)?/.source.replace("WCOD",_d),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Er),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Er),Sd=new RegExp("^"+xd+vd+yd+Md+"$"),Ed=["material","materials","bones","map"];class uo{constructor(t,n,s){let r=s||le.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,r=this._bindings[s];if(r!==void 0)r.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=s.length;r!==a;++r)s[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class le{constructor(t,n,s){this.path=n,this.parsedPath=s||le.parseTrackName(n),this.node=le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new le(t,n,s);else return new le.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gd,"")}static parseTrackName(t){let n=Sd.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=s.nodeName&&s.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=s.nodeName.substring(r+1);if(Ed.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,r),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let o=0;o<a.length;o++){let h=a[o];if(h.name===n||h.uuid===n)return h;let c=s(h.children);if(c)return c}return null},r=s(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)t[n++]=s[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let r=0,a=s.length;r!==a;++r)s[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:r,propertyIndex:a}=n;if(!t)t=le.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let d=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===d){d=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[r];if(o===void 0){let d=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let h=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)h=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)h=this.Versioning.MatrixWorldNeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else if(o.fromArray!==void 0&&o.toArray!==void 0)c=this.BindingType.HasFromToArray,this.resolvedProperty=o;else if(Array.isArray(o))c=this.BindingType.EntireArray,this.resolvedProperty=o;else this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=uo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wd=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var fo={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"};function br(t,n,s,r=!1){let a=new Ye,o=(k,G=0.45)=>new ue({color:new zt(k),roughness:G,metalness:0.18,transparent:r,opacity:r?0.35:1,depthWrite:!r}),h=o("#17171d",0.72),c=o("#0b0b0d",0.95),d=o(t,0.32),u=o(n,0.4),p=o(s,0.5),f=(k,G,q,Q,X,st,V,dt=a)=>{let ht=new Wt(new xe(k,G,q),V);return ht.position.set(Q,X,st),ht.castShadow=!r,dt.add(ht),ht};f(4.7,0.1,1.62,-0.3,0.13,0,h),f(0.7,0.28,1.3,-2.55,0.28,0,h),f(2.6,0.44,0.56,-1.15,0.52,0,d),f(1.8,0.34,0.15,-1.55,0.86,0,u),f(0.55,0.3,0.42,-0.35,0.92,0,h),f(1.6,0.4,0.52,0.5,0.42,-0.56,d),f(1.6,0.4,0.52,0.5,0.42,0.56,d),f(0.5,0.22,0.06,0.95,0.55,-0.84,h),f(0.5,0.22,0.06,0.95,0.55,0.84,h),f(1.15,0.36,0.64,0.42,0.54,0,h);let m=new Wt(new vs(0.22,18,14),u);m.position.set(0.38,0.82,0),m.castShadow=!r,a.add(m),f(0.3,0.1,0.34,0.52,0.84,0,h);let x=new Wt(new ci(0.52,0.055,10,24,Math.PI*1.25),h);x.position.set(0.42,0.86,0),x.rotation.set(Math.PI/2,0,Math.PI*0.87),x.castShadow=!r,a.add(x);let E=f(0.5,0.07,0.07,0.82,0.78,0,h);E.rotation.z=-0.35;let M=new Wt(new ci(0.17,0.028,8,20),h);M.position.set(0.78,0.72,0),M.rotation.y=Math.PI/2,a.add(M),f(0.06,0.06,0.3,0.78,0.72,0,u),f(0.08,0.09,0.2,0.86,0.78,-0.52,d),f(0.08,0.09,0.2,0.86,0.78,0.52,d);let g=f(1.95,0.2,0.3,1.78,0.36,0,d);g.rotation.z=-0.06,f(1.7,0.05,0.12,1.85,0.47,0,u),f(0.48,0.07,2.02,2.64,0.13,0,p),f(0.16,0.1,2.02,2.46,0.21,0,u),f(0.4,0.24,0.05,2.6,0.24,-1,p),f(0.4,0.24,0.05,2.6,0.24,1,p),f(0.52,0.08,1.06,-2.64,1,0,p);let _=f(0.34,0.06,1.06,-2.78,1.1,0,u);f(0.14,0.55,0.08,-2.52,0.68,0,h),f(0.55,0.42,0.05,-2.72,0.92,-0.54,p),f(0.55,0.42,0.05,-2.72,0.92,0.54,p);let w=new ue({color:"#550000",emissive:new zt("#ff0000"),emissiveIntensity:0});f(0.08,0.22,0.12,-2.92,0.55,0,w);let S=new ln(0.36,0.36,0.44,22),A=new ln(0.2,0.2,0.46,14),H=new ci(0.3,0.028,8,22),C=new ln(0.15,0.15,0.47,14),P=[],W=[],b=[],T=[],L=[[1.72,-0.84,!0],[1.72,0.84,!0],[-1.95,-0.86,!1],[-1.95,0.86,!1]];for(let[k,G,q]of L){let Q=new Ye;Q.position.set(k,0.36,G);let X=new Wt(S,c);X.rotation.x=Math.PI/2,X.castShadow=!r,Q.add(X),W.push(X);let st=new Wt(A,o("#3a3a44",0.35));st.rotation.x=Math.PI/2,Q.add(st);let V=new ue({color:"#ffd12e",roughness:0.6,transparent:r,opacity:r?0.35:1}),dt=new Wt(H,V);dt.position.z=G>0?0.23:-0.23,Q.add(dt),T.push(V);let ht=new ue({color:"#1a0500",emissive:new zt("#ff4400"),emissiveIntensity:0}),Nt=new Wt(C,ht);if(Nt.rotation.x=Math.PI/2,Q.add(Nt),b.push(ht),a.add(Q),q)P.push(Q)}return{group:a,frontWheels:P,allWheels:W,steering:M,drsFlap:_,brakeGlow:b,rainLight:w,compoundRings:T}}function Ui(t,n=1){let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");t(r,256);let a=new _s(s);return a.wrapS=a.wrapT=Aa,a.repeat.set(n,n),a.anisotropy=4,a.colorSpace=ir,a}function Ni(t,n,s,r=0,a=0.08){let o=t.length,h=new Float32Array(o*2*3),c=new Float32Array(o*2*2),d=[],u=0;for(let f=0;f<o;f++){let m=t[f],x=t[(f+1)%o],E=t[(f-1+o)%o],M=x[0]-E[0],g=x[1]-E[1],_=Math.hypot(M,g)||1;M/=_,g/=_;let w=-g,S=M,A=m[0]+w*r,H=m[1]+S*r;h.set([A+w*n,s,H+S*n],f*6),h.set([A-w*n,s,H-S*n],f*6+3),c.set([u*a,1],f*4),c.set([u*a,0],f*4+2),u+=Math.hypot(x[0]-m[0],x[1]-m[1]);let C=(f+1)%o;d.push(f*2,C*2,f*2+1,f*2+1,C*2,C*2+1)}let p=new Ie;return p.setAttribute("position",new Te(h,3)),p.setAttribute("uv",new Te(c,2)),p.setIndex(d),p.computeVertexNormals(),p}function po(t,n="#16161d",s="#f2f0ea"){let r=document.createElement("canvas");r.width=256,r.height=128;let a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,256,128),a.strokeStyle=s,a.lineWidth=6,a.strokeRect(4,4,248,120),a.fillStyle=s,a.font="bold 64px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,68);let o=new _s(r);o.colorSpace=ir;let h=new gs(new ms({map:o,transparent:!0}));return h.scale.set(7,3.5,1),h}var Td={day:{bg:"#8fb6d9",fog:[320,1700],hemi:1.15,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function Rd(t){let{geom:n,carRef:s,aiRef:r,ghostRef:a,lapClockRef:o}=t,h=l(null),c=l(t);return c.current=t,i(()=>{let d=h.current;if(!d)return;let u=c.current.quality??"auto",p=u==="low"?1:u==="medium"?1.5:2,f=new mr({antialias:u!=="low",powerPreference:"high-performance"});f.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),f.shadowMap.enabled=u!=="low",f.shadowMap.type=Ta,f.toneMapping=wa,d.appendChild(f.domElement),f.domElement.style.display="block",f.domElement.style.width="100%",f.domElement.style.height="100%",f.domElement.style.touchAction="none";let m=new gr,x=new Ne(62,1.6,0.5,4200),E=new xr(14674175,2764582,1.15);m.add(E);let M=new Mr(16773853,2.2);M.castShadow=u!=="low",M.shadow.mapSize.set(1024,1024),M.shadow.camera.left=-75,M.shadow.camera.right=75,M.shadow.camera.top=75,M.shadow.camera.bottom=-75,M.shadow.camera.far=420,m.add(M),m.add(M.target);let g=new yr(13624575,0,260,1.4);m.add(g);let _=1234567,w=()=>(_=(_*1103515245+12345)%2147483648,_/2147483648),S=n.pts,A=S.length,H=(Y)=>{let it=S[(Y%A+A)%A],ct=S[((Y+4)%A+A)%A];return Math.atan2(ct[1]-it[1],ct[0]-it[0])},C=(Y,it)=>{let ct=(Y%A+A)%A,kt=S[ct],y=H(ct);return[kt[0]-Math.sin(y)*it,kt[1]+Math.cos(y)*it]},P=Ui((Y,it)=>{Y.fillStyle="#2c4426",Y.fillRect(0,0,it,it);for(let ct=0;ct<2600;ct++)Y.fillStyle=["#33512c","#243a20","#3c5c33","#2a4024"][ct%4],Y.fillRect(w()*it,w()*it,3,6)},90),W=Ui((Y,it)=>{Y.fillStyle="#2b2b31",Y.fillRect(0,0,it,it);for(let ct=0;ct<3200;ct++){let kt=34+Math.floor(w()*26);Y.fillStyle=`rgb(${kt},${kt},${kt+5})`,Y.fillRect(w()*it,w()*it,2,2)}Y.fillStyle="rgba(0,0,0,0.18)",Y.fillRect(0,it*0.28,it,it*0.1),Y.fillRect(0,it*0.62,it,it*0.1)}),b=Ui((Y,it)=>{for(let ct=0;ct<4;ct++)Y.fillStyle=ct%2?"#e8e4da":"#c8102e",Y.fillRect(ct*it/4,0,it/4,it)}),T=Ui((Y,it)=>{Y.fillStyle="#8a7a5c",Y.fillRect(0,0,it,it);for(let ct=0;ct<2200;ct++)Y.fillStyle=["#97855f","#7c6c4e","#a3916b"][ct%3],Y.fillRect(w()*it,w()*it,3,3)}),L=S.map((Y)=>Y[0]),k=S.map((Y)=>Y[1]),G=(Math.min(...L)+Math.max(...L))/2,q=(Math.min(...k)+Math.max(...k))/2,Q=Math.max(Math.max(...L)-Math.min(...L),Math.max(...k)-Math.min(...k)),X=new Wt(new Fn(Q*2.6,Q*2.6),new ue({map:P,roughness:1}));X.rotation.x=-Math.PI/2,X.position.set(G,-0.08,q),X.receiveShadow=!0,m.add(X);let st=new Wt(Ni(S,12.5,-0.02,0,0.05),new ue({map:T,roughness:1}));st.receiveShadow=!0,m.add(st);let V=new Wt(Ni(S,8.7,0,0,0.22),new ue({map:b,roughness:0.9}));V.receiveShadow=!0,m.add(V);let dt=new Wt(Ni(S,7.5,0.03,0,0.045),new ue({map:W,roughness:0.96}));dt.receiveShadow=!0,m.add(dt);for(let Y of[-7.15,7.15]){let it=new Wt(Ni(S,0.18,0.055,Y,0.05),new ue({color:"#e8e4da",roughness:0.8}));m.add(it)}let ht=[];for(let Y=-70;Y<=70;Y+=2)ht.push(C(Y,-13.5));let Nt=[...ht,...[...ht].reverse()],qt=new Wt(Ni(Nt,3.4,0.02,0,0.06),new ue({map:W,roughness:0.95,color:"#b9b9c2"}));qt.receiveShadow=!0,m.add(qt);let K=S[0],lt=H(0),Tt=new Ye,Pt=new ue({color:"#23232c",roughness:0.7}),pt=new ue({color:"#10141c",emissive:new zt("#ffd98a"),emissiveIntensity:0.25}),Dt=new Wt(new xe(150,13,16),Pt);Dt.position.set(0,6.5,-26),Dt.castShadow=!0,Tt.add(Dt);for(let Y=0;Y<18;Y++){let it=new Wt(new xe(5.4,3.2,0.3),pt);it.position.set(-68+Y*8,8.6,-17.8),Tt.add(it);let ct=new Wt(new xe(5.8,4.6,0.3),new ue({color:["#c8102e","#3671c6","#f47600","#27a79c"][Y%4],roughness:0.6}));ct.position.set(-68+Y*8,2.3,-17.8),Tt.add(ct)}let se=new Wt(new xe(160,1,0.5),new ue({color:"#d8d5cc",roughness:0.85}));se.position.set(0,0.5,-9.6),Tt.add(se);let Jt=po("PIT","#16161d","#ffd12e");Jt.position.set(-55,5,-12),Tt.add(Jt),Tt.position.set(K[0],0,K[1]),Tt.rotation.y=-lt,m.add(Tt);let Vt=new Ye,me=new ue({color:"#3a3a44",roughness:0.6});for(let Y of[-9.5,9.5]){let it=new Wt(new xe(0.5,7.5,0.5),me);it.position.set(0,3.75,Y),it.castShadow=!0,Vt.add(it)}let N=new Wt(new xe(0.7,1.2,19.5),new ue({color:"#e10600",roughness:0.5}));N.position.set(0,7.2,0),Vt.add(N);for(let Y=0;Y<10;Y++)for(let it=0;it<2;it++){let ct=new Wt(new xe(0.75,0.06,1.5),new ue({color:(Y+it)%2?"#101014":"#f2f0ea",roughness:0.8}));ct.position.set(-0.38+it*0.76,0.06,-6.75+Y*1.5),Vt.add(ct)}Vt.position.set(K[0],0,K[1]),Vt.rotation.y=-lt,m.add(Vt);let Me=new ue({color:"#f2f0ea",roughness:0.8});for(let Y=0;Y<20;Y++){let it=Math.floor(Y/2),ct=Y%2===0?-3.2:3.2,kt=18+it*16,y=Math.round((1-kt/n.total)*A)%A,[I,O]=C(y,ct),B=new Wt(new xe(6.2,0.05,2.6),Me);B.position.set(I,0.06,O),B.rotation.y=-H(y),m.add(B);let D=new Wt(new xe(5.6,0.055,2),new ue({color:"#2b2b31",roughness:0.95}));D.position.set(I,0.065,O),D.rotation.y=-H(y),m.add(D)}let re=Ui((Y,it)=>{Y.fillStyle="#2a2a33",Y.fillRect(0,0,it,it);for(let ct=0;ct<1800;ct++)Y.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][ct%5],Y.fillRect(w()*it,w()*it,3,4)},3),jt=(Y,it,ct=70)=>{let kt=new Ye;for(let B=0;B<5;B++){let D=new Wt(new xe(ct,1.6,3.2),new ue({map:re,roughness:0.95}));D.position.set(0,1+B*1.55,B*3.1),D.castShadow=!0,kt.add(D)}let y=new Wt(new xe(ct+4,0.35,19),new ue({color:"#16161d",roughness:0.6}));y.position.set(0,11.5,7),y.rotation.x=0.1,kt.add(y);for(let B of[-ct/2+2,0,ct/2-2]){let D=new Wt(new xe(0.4,11.5,0.4),me);D.position.set(B,5.7,14.5),kt.add(D)}let[I,O]=C(Y,it);kt.position.set(I,0,O),kt.rotation.y=-H(Y)+(it>0?Math.PI:0),m.add(kt)};jt(0,30,90),jt(Math.floor(A*0.3),28),jt(Math.floor(A*0.55),-28),jt(Math.floor(A*0.8),28);let bt=u==="low"?120:320,de=new On(new ln(0.22,0.32,2.6,6),new ue({color:"#4a3626",roughness:1}),bt),Rt=new On(new xs(2.3,7.5,8),new ue({color:"#2e4a2c",roughness:1}),bt),Mt=new _e;for(let Y=0;Y<bt;Y++){let it=Math.floor(w()*A),ct=(w()>0.5?1:-1)*(24+w()*110),[kt,y]=C(it,ct),I=0.8+w()*1.2;Mt.position.set(kt,1.3*I,y),Mt.scale.set(I,I,I),Mt.rotation.y=w()*Math.PI,Mt.updateMatrix(),de.setMatrixAt(Y,Mt.matrix),Mt.position.y=6*I,Mt.updateMatrix(),Rt.setMatrixAt(Y,Mt.matrix)}Rt.castShadow=u==="high",m.add(de),m.add(Rt);let R=new ue({color:"#2a2a33",emissive:new zt("#dfeaff"),emissiveIntensity:0}),v=28,z=new On(new ln(0.16,0.22,17,6),me,v),tt=new On(new xe(2.6,1.1,0.35),R,v);for(let Y=0;Y<v;Y++){let it=Math.floor(Y/v*A),[ct,kt]=C(it,Y%2?17:-17);Mt.position.set(ct,8.5,kt),Mt.scale.set(1,1,1),Mt.rotation.set(0,-H(it),0),Mt.updateMatrix(),z.setMatrixAt(Y,Mt.matrix),Mt.position.y=17.3,Mt.updateMatrix(),tt.setMatrixAt(Y,Mt.matrix)}m.add(z),m.add(tt);let et=(Y,it,ct,kt="#16161d",y="#f2f0ea")=>{let I=Math.floor(Y*A)%A,[O,B]=C(I,it),D=new Wt(new xe(0.18,3.4,0.18),me);D.position.set(O,1.7,B),m.add(D);let rt=po(ct,kt,y);rt.position.set(O,4.6,B),m.add(rt)};et(0.3333333333333333,12,"S2"),et(0.6666666666666666,12,"S3"),et(0.995,12,"S1");let Z=[];for(let Y=0;Y<A;Y+=6){let it=H(Y-10),ct=H(Y+10),kt=Math.abs(ct-it);if(kt>Math.PI)kt=2*Math.PI-kt;Z.push({i:Y,turn:kt})}Z.sort((Y,it)=>it.turn-Y.turn);let Ct=[];for(let Y of Z){if(Ct.length>=5)break;if(Ct.some((it)=>Math.abs(it-Y.i)<A*0.08))continue;Ct.push(Y.i);for(let[it,ct]of[[150,"150"],[100,"100"],[50,"50"]]){let kt=Math.round(it/n.total*A);et(((Y.i-kt)%A+A)%A/A,11,ct,"#f2f0ea","#16161d")}}if(n.drsZone){let Y=-9999;n.drsZone.forEach((it,ct)=>{let kt=n.drsZone?.[(ct-1+A)%A];if(it&&!kt&&ct-Y>A*0.1)Y=ct,et(ct/A,11.5,"DRS","#0d3d24","#2fbf71")})}let ft=u==="low"?350:1100,St=new Float32Array(ft*3);for(let Y=0;Y<ft;Y++)St[Y*3]=(w()-0.5)*100,St[Y*3+1]=w()*36,St[Y*3+2]=(w()-0.5)*100;let Ot=new Ie;Ot.setAttribute("position",new Te(St,3));let ot=new Li(Ot,new Pi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));ot.visible=!1,m.add(ot);let yt=260,Ft=new Float32Array(yt*3),Ut=new Float32Array(yt*3),Et=new Float32Array(yt);Ft.fill(-999);let Bt=new Ie;Bt.setAttribute("position",new Te(Ft,3));let Ht=new Pi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),fe=new Li(Bt,Ht);m.add(fe);let U=0,at=(Y,it,ct,kt,y,I)=>{let O=U;U=(U+1)%yt,Ft.set([Y,it,ct],O*3),Ut.set([kt,y,I],O*3),Et[O]=0.9},J=240,j=new On(new Fn(2.4,0.42),new Ii({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),J);j.rotation.x=0;let _t=0,gt=0;for(let Y=0;Y<J;Y++)Mt.position.set(0,-10,0),Mt.scale.set(1,1,1),Mt.rotation.set(-Math.PI/2,0,0),Mt.updateMatrix(),j.setMatrixAt(Y,Mt.matrix);m.add(j);let Lt=br(c.current.design.body,c.current.design.stripe,c.current.design.wing);m.add(Lt.group);let ae=br("#f2f0ea","#9b978c","#55555f",!0);ae.group.visible=!1,m.add(ae.group);let ge=new Map,ne=(Y,it)=>{let ct=Td[Y];m.background=new zt(it&&Y==="day"?"#5d6b78":ct.bg),m.fog=new ps(m.background,ct.fog[0],ct.fog[1]),E.intensity=ct.hemi*(it?0.8:1),M.intensity=ct.sun*(it?0.45:1),M.color.set(ct.sunColor),f.toneMappingExposure=ct.exposure,R.emissiveIntensity=Y==="night"?2.4:Y==="sunset"?1.1:0,pt.emissiveIntensity=Y==="day"?0.15:0.9,g.intensity=Y==="night"?900:Y==="sunset"?350:0},He="",Pe=()=>{let Y=d.clientWidth||640,it=d.clientHeight||400;f.setSize(Y,it,!1),x.aspect=Y/it,x.updateProjectionMatrix()};Pe();let di=new ResizeObserver(Pe);di.observe(d);let Ze=new F(G,60,q+80),Bn=new F(G,1,q),zn=0,fi=performance.now(),cn=0,bn=0,hn=0,pi=(Y)=>{zn=requestAnimationFrame(pi);let it=Math.min(0.05,Math.max(0,(Y-fi)/1000));fi=Y;let ct=c.current,kt=ct.timeOfDay??"day",y=`${kt}-${ct.rain}`;if(y!==He)He=y,ne(kt,ct.rain);if((ct.quality??"auto")==="auto"&&it>0){if(cn+=it,bn+=1,hn+=it,hn>2.5&&bn>20){let nt=bn/cn;if(nt<34&&p>1){if(p=Math.max(1,p-0.5),f.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),Pe(),p<=1.25)f.shadowMap.enabled=!1,M.castShadow=!1}else if(nt>57&&p<2)p=Math.min(2,p+0.5),f.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),Pe();cn=0,bn=0,hn=0}}let I=s.current;if(I){let nt=Math.hypot(I.vx,I.vy);Lt.group.position.set(I.x,0.05,I.y),Lt.group.rotation.y=-I.heading,Lt.group.rotation.z=-(I.steer??0)*Math.min(0.05,nt*0.0006);for(let te of Lt.frontWheels)te.rotation.y=-(I.steer??0)*0.42;for(let te of Lt.allWheels)te.rotation.y+=nt*it/0.36;Lt.steering.rotation.x=-(I.steer??0)*1.9,Lt.drsFlap.rotation.z=I.drsOpen?0.55:0.08;let ut=ct.brakingRef?.current??!1;for(let te of Lt.brakeGlow)te.emissiveIntensity+=((ut&&nt>12?2.6:0)-te.emissiveIntensity)*Math.min(1,it*9);Lt.rainLight.emissiveIntensity=ct.rain?Math.sin(Y/130)>0?3:0.2:0;let It=fo[I.compound??"medium"]??"#ffd12e";for(let te of Lt.compoundRings)te.color.set(It);let At=Math.cos(I.heading),vt=Math.sin(I.heading);if((ct.throttleRef?.current??!1)&&nt<14||I.offTrack){Ht.color.set(I.offTrack?"#a3916b":"#d8d5cc");for(let te=0;te<2;te++)at(I.x-At*2+(w()-0.5),0.4,I.y-vt*2+(w()-0.5),-At*3+(w()-0.5)*2,1.6+w(),-vt*3+(w()-0.5)*2)}else if(ct.rain&&nt>18){Ht.color.set("#bcd2e8");for(let te=0;te<3;te++)at(I.x-At*2.4+(w()-0.5)*1.4,0.5,I.y-vt*2.4+(w()-0.5)*1.4,-At*nt*0.22,2.4+w()*2,-vt*nt*0.22)}if(gt-=it,gt<=0&&nt>16&&(Math.abs(I.steer??0)>0.62||ut)){gt=0.05;for(let te of[-0.85,0.85]){let Yt=_t;_t=(_t+1)%J,Mt.position.set(I.x-At*1.95-vt*te,0.075,I.y-vt*1.95+At*te),Mt.scale.set(1,1,1),Mt.rotation.set(-Math.PI/2,0,I.heading),Mt.updateMatrix(),j.setMatrixAt(Yt,Mt.matrix)}j.instanceMatrix.needsUpdate=!0}let Kt=12+nt*0.1,ie=3.8+nt*0.024,ve=new F(I.x-At*Kt,ie,I.y-vt*Kt);Ze.lerp(ve,1-Math.exp(-it*4.4)),x.position.copy(Ze);let Qt=10+nt*0.32;Bn.lerp(new F(I.x+At*Qt,1.1,I.y+vt*Qt),1-Math.exp(-it*5.5)),x.lookAt(Bn);let wt=62+Math.min(13,nt*0.14);if(Math.abs(x.fov-wt)>0.05)x.fov+=(wt-x.fov)*Math.min(1,it*3),x.updateProjectionMatrix();if(M.position.set(I.x+(kt==="sunset"?-140:90),kt==="sunset"?42:130,I.y+50),M.target.position.set(I.x,0,I.y),g.position.set(I.x,26,I.y),ot.visible=ct.rain,ct.rain){ot.position.set(I.x,0,I.y);let te=Ot.attributes.position;for(let Yt=0;Yt<ft;Yt++){let Le=te.getY(Yt)-it*48;if(Le<0)Le=36;te.setY(Yt,Le)}te.needsUpdate=!0}}let O=!1;for(let nt=0;nt<yt;nt++){if((Et[nt]??0)<=0)continue;if(Et[nt]=(Et[nt]??0)-it,O=!0,(Et[nt]??0)<=0){Ft.set([-999,-999,-999],nt*3);continue}Ft[nt*3]=(Ft[nt*3]??0)+(Ut[nt*3]??0)*it,Ft[nt*3+1]=(Ft[nt*3+1]??0)+(Ut[nt*3+1]??0)*it,Ft[nt*3+2]=(Ft[nt*3+2]??0)+(Ut[nt*3+2]??0)*it}if(O)Bt.attributes.position.needsUpdate=!0;let B=ct.showAi?r.current:[],D=new Set;for(let nt of B){D.add(nt.code);let ut=ge.get(nt.code);if(!ut)ut=br(nt.color,"#f2f0ea","#16161d"),ge.set(nt.code,ut),m.add(ut.group);let It=(nt.arc%1+1)%1*A,At=Math.floor(It)%A,vt=(At+1)%A,$t=It-Math.floor(It),Kt=S[At],ie=S[vt],ve=Math.atan2(ie[1]-Kt[1],ie[0]-Kt[0]),Qt=-Math.sin(ve),wt=Math.cos(ve);ut.group.visible=!0,ut.group.position.set(Kt[0]+(ie[0]-Kt[0])*$t+Qt*nt.lane,0.05,Kt[1]+(ie[1]-Kt[1])*$t+wt*nt.lane),ut.group.rotation.y=-ve;let te=fo[nt.compound??"medium"]??"#ffd12e";for(let Yt of ut.compoundRings)Yt.color.set(te);ut.rainLight.emissiveIntensity=ct.rain?Math.sin(Y/130+At)>0?3:0.2:0}for(let[nt,ut]of ge)if(!D.has(nt))ut.group.visible=!1;let rt=a.current,xt=o.current;if(ct.showGhost&&rt&&xt!==null&&rt.samples.length>1){let nt=xt%rt.best,ut=0,It=rt.samples.length-1;while(ut<It){let vt=Math.floor((ut+It)/2);if((rt.samples[vt]?.t??0)<nt)ut=vt+1;else It=vt}let At=rt.samples[ut];if(At)ae.group.visible=!0,ae.group.position.set(At.x,0.05,At.y),ae.group.rotation.y=-At.h}else ae.group.visible=!1;f.render(m,x)};return zn=requestAnimationFrame(pi),()=>{cancelAnimationFrame(zn),di.disconnect(),f.dispose(),m.traverse((Y)=>{if(Y instanceof Wt||Y instanceof Li||Y instanceof gs){let it=Y;it.geometry?.dispose();let ct=it.material;if(Array.isArray(ct))ct.forEach((kt)=>kt.dispose());else ct?.dispose()}}),d.removeChild(f.domElement)}},[n]),e("div",{ref:h,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{Rd as Drive3D};
