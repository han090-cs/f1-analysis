import{i,n,e}from"./main-m08m1cth.js";var Ga=1;var Wa=4;var Va=1000;var fr="srgb";class Dn{addEventListener(t,s){if(this._listeners===void 0)this._listeners={};let r=this._listeners;if(r[t]===void 0)r[t]=[];if(r[t].indexOf(s)===-1)r[t].push(s)}hasEventListener(t,s){if(this._listeners===void 0)return!1;let r=this._listeners;return r[t]!==void 0&&r[t].indexOf(s)!==-1}removeEventListener(t,s){if(this._listeners===void 0)return;let a=this._listeners[t];if(a!==void 0){let o=a.indexOf(s);if(o!==-1)a.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let r=this._listeners[t.type];if(r!==void 0){t.target=this;let a=r.slice(0);for(let o=0,l=a.length;o<l;o++)a[o].call(this,t);t.target=null}}}var Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rs=Math.PI/180,lr=180/Math.PI;function vn(){let t=Math.random()*4294967295|0,s=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ie[t&255]+Ie[t>>8&255]+Ie[t>>16&255]+Ie[t>>24&255]+"-"+Ie[s&255]+Ie[s>>8&255]+"-"+Ie[s>>16&15|64]+Ie[s>>24&255]+"-"+Ie[r&63|128]+Ie[r>>8&255]+"-"+Ie[r>>16&255]+Ie[r>>24&255]+Ie[a&255]+Ie[a>>8&255]+Ie[a>>16&255]+Ie[a>>24&255]).toLowerCase()}function Ae(t,s,r){return Math.max(s,Math.min(r,t))}function zo(t,s){return(t%s+s)%s}function Cs(t,s,r){return(1-r)*t+r*s}function Je(t,s){switch(s.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function ae(t,s){switch(s.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}class Mt{constructor(t=0,s=0){Mt.prototype.isVector2=!0,this.x=t,this.y=s}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,s){return this.x=t,this.y=s,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let s=this.x,r=this.y,a=t.elements;return this.x=a[0]*s+a[3]*r+a[6],this.y=a[1]*s+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,s){return this.x=Math.max(t.x,Math.min(s.x,this.x)),this.y=Math.max(t.y,Math.min(s.y,this.y)),this}clampScalar(t,s){return this.x=Math.max(t,Math.min(s,this.x)),this.y=Math.max(t,Math.min(s,this.y)),this}clampLength(t,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(s,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;let r=this.dot(t)/s;return Math.acos(Ae(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let s=this.x-t.x,r=this.y-t.y;return s*s+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this}lerpVectors(t,s,r){return this.x=t.x+(s.x-t.x)*r,this.y=t.y+(s.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this}rotateAround(t,s){let r=Math.cos(s),a=Math.sin(s),o=this.x-t.x,l=this.y-t.y;return this.x=o*r-l*a+t.x,this.y=o*a+l*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,s,r,a,o,l,c,h,u){if(Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,s,r,a,o,l,c,h,u)}set(t,s,r,a,o,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=a,d[2]=c,d[3]=s,d[4]=o,d[5]=h,d[6]=r,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let s=this.elements,r=t.elements;return s[0]=r[0],s[1]=r[1],s[2]=r[2],s[3]=r[3],s[4]=r[4],s[5]=r[5],s[6]=r[6],s[7]=r[7],s[8]=r[8],this}extractBasis(t,s,r){return t.setFromMatrix3Column(this,0),s.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let s=t.elements;return this.set(s[0],s[4],s[8],s[1],s[5],s[9],s[2],s[6],s[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,s){let r=t.elements,a=s.elements,o=this.elements,l=r[0],c=r[3],h=r[6],u=r[1],d=r[4],m=r[7],f=r[2],p=r[5],v=r[8],S=a[0],M=a[3],_=a[6],x=a[1],A=a[4],E=a[7],R=a[2],z=a[5],I=a[8];return o[0]=l*S+c*x+h*R,o[3]=l*M+c*A+h*z,o[6]=l*_+c*E+h*I,o[1]=u*S+d*x+m*R,o[4]=u*M+d*A+m*z,o[7]=u*_+d*E+m*I,o[2]=f*S+p*x+v*R,o[5]=f*M+p*A+v*z,o[8]=f*_+p*E+v*I,this}multiplyScalar(t){let s=this.elements;return s[0]*=t,s[3]*=t,s[6]*=t,s[1]*=t,s[4]*=t,s[7]*=t,s[2]*=t,s[5]*=t,s[8]*=t,this}determinant(){let t=this.elements,s=t[0],r=t[1],a=t[2],o=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return s*l*d-s*c*u-r*o*d+r*c*h+a*o*u-a*l*h}invert(){let t=this.elements,s=t[0],r=t[1],a=t[2],o=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],m=d*l-c*u,f=c*h-d*o,p=u*o-l*h,v=s*m+r*f+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=m*S,t[1]=(a*u-d*r)*S,t[2]=(c*r-a*l)*S,t[3]=f*S,t[4]=(d*s-a*h)*S,t[5]=(a*o-c*s)*S,t[6]=p*S,t[7]=(r*h-u*s)*S,t[8]=(l*s-r*o)*S,this}transpose(){let t,s=this.elements;return t=s[1],s[1]=s[3],s[3]=t,t=s[2],s[2]=s[6],s[6]=t,t=s[5],s[5]=s[7],s[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let s=this.elements;return t[0]=s[0],t[1]=s[3],t[2]=s[6],t[3]=s[1],t[4]=s[4],t[5]=s[7],t[6]=s[2],t[7]=s[5],t[8]=s[8],this}setUvTransform(t,s,r,a,o,l,c){let h=Math.cos(o),u=Math.sin(o);return this.set(r*h,r*u,-r*(h*l+u*c)+l+t,-a*u,a*h,-a*(-u*l+h*c)+c+s,0,0,1),this}scale(t,s){return this.premultiply(Is.makeScale(t,s)),this}rotate(t){return this.premultiply(Is.makeRotation(-t)),this}translate(t,s){return this.premultiply(Is.makeTranslation(t,s)),this}makeTranslation(t,s){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,s,0,0,1);return this}makeRotation(t){let s=Math.cos(t),r=Math.sin(t);return this.set(s,-r,0,r,s,0,0,0,1),this}makeScale(t,s){return this.set(t,0,0,0,s,0,0,0,1),this}equals(t){let s=this.elements,r=t.elements;for(let a=0;a<9;a++)if(s[a]!==r[a])return!1;return!0}fromArray(t,s=0){for(let r=0;r<9;r++)this.elements[r]=t[r+s];return this}toArray(t=[],s=0){let r=this.elements;return t[s]=r[0],t[s+1]=r[1],t[s+2]=r[2],t[s+3]=r[3],t[s+4]=r[4],t[s+5]=r[5],t[s+6]=r[6],t[s+7]=r[7],t[s+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Is=new Wt;function Xa(t){for(let s=t.length-1;s>=0;--s)if(t[s]>=65535)return!0;return!1}function ps(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ho(){let t=ps("canvas");return t.style.display="block",t}var kr={};function Ai(t){if(t in kr)return;kr[t]=!0,console.warn(t)}function ko(t,s,r){return new Promise(function(a,o){function l(){switch(t.clientWaitSync(s,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(l,r);break;default:a()}}setTimeout(l,r)})}function Go(t){let s=t.elements;s[2]=0.5*s[2]+0.5*s[3],s[6]=0.5*s[6]+0.5*s[7],s[10]=0.5*s[10]+0.5*s[11],s[14]=0.5*s[14]+0.5*s[15]}function Wo(t){let s=t.elements;if(s[11]===-1)s[10]=-s[10]-1,s[14]=-s[14];else s[10]=-s[10],s[14]=-s[14]+1}var ee={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,s,r){if(this.enabled===!1||s===r||!s||!r)return t;if(this.spaces[s].transfer==="srgb")t.r=on(t.r),t.g=on(t.g),t.b=on(t.b);if(this.spaces[s].primaries!==this.spaces[r].primaries)t.applyMatrix3(this.spaces[s].toXYZ),t.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")t.r=oi(t.r),t.g=oi(t.g),t.b=oi(t.b);return t},fromWorkingColorSpace:function(t,s){return this.convert(t,this.workingColorSpace,s)},toWorkingColorSpace:function(t,s){return this.convert(t,s,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,s=this.workingColorSpace){return t.fromArray(this.spaces[s].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,s,r){return t.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function on(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function oi(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Gr=[0.64,0.33,0.3,0.6,0.15,0.06],Wr=[0.2126,0.7152,0.0722],Vr=[0.3127,0.329],Xr=new Wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qr=new Wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);ee.define({["srgb-linear"]:{primaries:Gr,whitePoint:Vr,transfer:"linear",toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:Wr,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Gr,whitePoint:Vr,transfer:"srgb",toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:Wr,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Gn;class qa{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{if(Gn===void 0)Gn=ps("canvas");Gn.width=t.width,Gn.height=t.height;let r=Gn.getContext("2d");if(t instanceof ImageData)r.putImageData(t,0,0);else r.drawImage(t,0,0,t.width,t.height);s=Gn}if(s.width>2048||s.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),s.toDataURL("image/jpeg",0.6);else return s.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let s=ps("canvas");s.width=t.width,s.height=t.height;let r=s.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let a=r.getImageData(0,0,t.width,t.height),o=a.data;for(let l=0;l<o.length;l++)o[l]=on(o[l]/255)*255;return r.putImageData(a,0,0),s}else if(t.data){let s=t.data.slice(0);for(let r=0;r<s.length;r++)if(s instanceof Uint8Array||s instanceof Uint8ClampedArray)s[r]=Math.floor(on(s[r]/255)*255);else s[r]=on(s[r]);return{data:s,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Vo=0;class pr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vo++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let s=t===void 0||typeof t==="string";if(!s&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let l=0,c=a.length;l<c;l++)if(a[l].isDataTexture)o.push(Ps(a[l].image));else o.push(Ps(a[l]))}else o=Ps(a);r.url=o}if(!s)t.images[this.uuid]=r;return r}}function Ps(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return qa.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Xo=0;class De extends Dn{constructor(t=De.DEFAULT_IMAGE,s=De.DEFAULT_MAPPING,r=1001,a=1001,o=1006,l=1008,c=1023,h=1009,u=De.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Xo++}),this.uuid=vn(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=s,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let s=t===void 0||typeof t==="string";if(!s&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)r.userData=this.userData;if(!s)t.textures[this.uuid]=r;return r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=300;De.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,s=0,r=0,a=1){le.prototype.isVector4=!0,this.x=t,this.y=s,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,s,r,a){return this.x=t,this.y=s,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;case 3:this.w=s;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this.w=t.w+s.w,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this.w+=t.w*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this.w=t.w-s.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let s=this.x,r=this.y,a=this.z,o=this.w,l=t.elements;return this.x=l[0]*s+l[4]*r+l[8]*a+l[12]*o,this.y=l[1]*s+l[5]*r+l[9]*a+l[13]*o,this.z=l[2]*s+l[6]*r+l[10]*a+l[14]*o,this.w=l[3]*s+l[7]*r+l[11]*a+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let s=Math.sqrt(1-t.w*t.w);if(s<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/s,this.y=t.y/s,this.z=t.z/s;return this}setAxisAngleFromRotationMatrix(t){let s,r,a,o,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],m=h[8],f=h[1],p=h[5],v=h[9],S=h[2],M=h[6],_=h[10];if(Math.abs(d-f)<0.01&&Math.abs(m-S)<0.01&&Math.abs(v-M)<0.01){if(Math.abs(d+f)<0.1&&Math.abs(m+S)<0.1&&Math.abs(v+M)<0.1&&Math.abs(u+p+_-3)<0.1)return this.set(1,0,0,0),this;s=Math.PI;let A=(u+1)/2,E=(p+1)/2,R=(_+1)/2,z=(d+f)/4,I=(m+S)/4,L=(v+M)/4;if(A>E&&A>R)if(A<0.01)r=0,a=0.707106781,o=0.707106781;else r=Math.sqrt(A),a=z/r,o=I/r;else if(E>R)if(E<0.01)r=0.707106781,a=0,o=0.707106781;else a=Math.sqrt(E),r=z/a,o=L/a;else if(R<0.01)r=0.707106781,a=0.707106781,o=0;else o=Math.sqrt(R),r=I/o,a=L/o;return this.set(r,a,o,s),this}let x=Math.sqrt((M-v)*(M-v)+(m-S)*(m-S)+(f-d)*(f-d));if(Math.abs(x)<0.001)x=1;return this.x=(M-v)/x,this.y=(m-S)/x,this.z=(f-d)/x,this.w=Math.acos((u+p+_-1)/2),this}setFromMatrixPosition(t){let s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this.w=s[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,s){return this.x=Math.max(t.x,Math.min(s.x,this.x)),this.y=Math.max(t.y,Math.min(s.y,this.y)),this.z=Math.max(t.z,Math.min(s.z,this.z)),this.w=Math.max(t.w,Math.min(s.w,this.w)),this}clampScalar(t,s){return this.x=Math.max(t,Math.min(s,this.x)),this.y=Math.max(t,Math.min(s,this.y)),this.z=Math.max(t,Math.min(s,this.z)),this.w=Math.max(t,Math.min(s,this.w)),this}clampLength(t,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(s,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this.w+=(t.w-this.w)*s,this}lerpVectors(t,s,r){return this.x=t.x+(s.x-t.x)*r,this.y=t.y+(s.y-t.y)*r,this.z=t.z+(s.z-t.z)*r,this.w=t.w+(s.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this.w=t[s+3],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t[s+3]=this.w,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this.w=t.getW(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ya extends Dn{constructor(t=1,s=1,r={}){super();this.isRenderTarget=!0,this.width=t,this.height=s,this.depth=1,this.scissor=new le(0,0,t,s),this.scissorTest=!1,this.viewport=new le(0,0,t,s);let a={width:t,height:s,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);let o=new De(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);o.flipY=!1,o.generateMipmaps=r.generateMipmaps,o.internalFormat=r.internalFormat,this.textures=[];let l=r.count;for(let c=0;c<l;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,s,r=1){if(this.width!==t||this.height!==s||this.depth!==r){this.width=t,this.height=s,this.depth=r;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=t,this.textures[a].image.height=s,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,t,s),this.scissor.set(0,0,t,s)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,a=t.textures.length;r<a;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;let s=Object.assign({},t.texture.image);if(this.texture.source=new pr(s),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Ya{constructor(t=1,s=1,r={}){super(t,s,r);this.isWebGLRenderTarget=!0}}class mr extends De{constructor(t=null,s=1,r=1,a=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:s,height:r,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Za extends De{constructor(t=null,s=1,r=1,a=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:s,height:r,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(t=0,s=0,r=0,a=1){this.isQuaternion=!0,this._x=t,this._y=s,this._z=r,this._w=a}static slerpFlat(t,s,r,a,o,l,c){let h=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3],f=o[l+0],p=o[l+1],v=o[l+2],S=o[l+3];if(c===0){t[s+0]=h,t[s+1]=u,t[s+2]=d,t[s+3]=m;return}if(c===1){t[s+0]=f,t[s+1]=p,t[s+2]=v,t[s+3]=S;return}if(m!==S||h!==f||u!==p||d!==v){let M=1-c,_=h*f+u*p+d*v+m*S,x=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let R=Math.sqrt(A),z=Math.atan2(R,_*x);M=Math.sin(M*z)/R,c=Math.sin(c*z)/R}let E=c*x;if(h=h*M+f*E,u=u*M+p*E,d=d*M+v*E,m=m*M+S*E,M===1-c){let R=1/Math.sqrt(h*h+u*u+d*d+m*m);h*=R,u*=R,d*=R,m*=R}}t[s]=h,t[s+1]=u,t[s+2]=d,t[s+3]=m}static multiplyQuaternionsFlat(t,s,r,a,o,l){let c=r[a],h=r[a+1],u=r[a+2],d=r[a+3],m=o[l],f=o[l+1],p=o[l+2],v=o[l+3];return t[s]=c*v+d*m+h*p-u*f,t[s+1]=h*v+d*f+u*m-c*p,t[s+2]=u*v+d*p+c*f-h*m,t[s+3]=d*v-c*m-h*f-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,s,r,a){return this._x=t,this._y=s,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,s=!0){let{_x:r,_y:a,_z:o,_order:l}=t,{cos:c,sin:h}=Math,u=c(r/2),d=c(a/2),m=c(o/2),f=h(r/2),p=h(a/2),v=h(o/2);switch(l){case"XYZ":this._x=f*d*m+u*p*v,this._y=u*p*m-f*d*v,this._z=u*d*v+f*p*m,this._w=u*d*m-f*p*v;break;case"YXZ":this._x=f*d*m+u*p*v,this._y=u*p*m-f*d*v,this._z=u*d*v-f*p*m,this._w=u*d*m+f*p*v;break;case"ZXY":this._x=f*d*m-u*p*v,this._y=u*p*m+f*d*v,this._z=u*d*v+f*p*m,this._w=u*d*m-f*p*v;break;case"ZYX":this._x=f*d*m-u*p*v,this._y=u*p*m+f*d*v,this._z=u*d*v-f*p*m,this._w=u*d*m+f*p*v;break;case"YZX":this._x=f*d*m+u*p*v,this._y=u*p*m+f*d*v,this._z=u*d*v-f*p*m,this._w=u*d*m-f*p*v;break;case"XZY":this._x=f*d*m-u*p*v,this._y=u*p*m-f*d*v,this._z=u*d*v+f*p*m,this._w=u*d*m+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(s===!0)this._onChangeCallback();return this}setFromAxisAngle(t,s){let r=s/2,a=Math.sin(r);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10],f=r+c+m;if(f>0){let p=0.5/Math.sqrt(f+1);this._w=0.25/p,this._x=(d-h)*p,this._y=(o-u)*p,this._z=(l-a)*p}else if(r>c&&r>m){let p=2*Math.sqrt(1+r-c-m);this._w=(d-h)/p,this._x=0.25*p,this._y=(a+l)/p,this._z=(o+u)/p}else if(c>m){let p=2*Math.sqrt(1+c-r-m);this._w=(o-u)/p,this._x=(a+l)/p,this._y=0.25*p,this._z=(h+d)/p}else{let p=2*Math.sqrt(1+m-r-c);this._w=(l-a)/p,this._x=(o+u)/p,this._y=(h+d)/p,this._z=0.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,s){let r=t.dot(s)+1;if(r<Number.EPSILON)if(r=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=r;else this._x=0,this._y=-t.z,this._z=t.y,this._w=r;else this._x=t.y*s.z-t.z*s.y,this._y=t.z*s.x-t.x*s.z,this._z=t.x*s.y-t.y*s.x,this._w=r;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,s){let r=this.angleTo(t);if(r===0)return this;let a=Math.min(1,s/r);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,s){let{_x:r,_y:a,_z:o,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=s;return this._x=r*d+l*c+a*u-o*h,this._y=a*d+l*h+o*c-r*u,this._z=o*d+l*u+r*h-a*c,this._w=l*d-r*c-a*h-o*u,this._onChangeCallback(),this}slerp(t,s){if(s===0)return this;if(s===1)return this.copy(t);let r=this._x,a=this._y,o=this._z,l=this._w,c=l*t._w+r*t._x+a*t._y+o*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=r,this._y=a,this._z=o,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-s;return this._w=p*l+s*this._w,this._x=p*r+s*this._x,this._y=p*a+s*this._y,this._z=p*o+s*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),m=Math.sin((1-s)*d)/u,f=Math.sin(s*d)/u;return this._w=l*m+this._w*f,this._x=r*m+this._x*f,this._y=a*m+this._y*f,this._z=o*m+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,s,r){return this.copy(t).slerp(s,r)}random(){let t=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),o=Math.sqrt(r);return this.set(a*Math.sin(t),a*Math.cos(t),o*Math.sin(s),o*Math.cos(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,s=0){return this._x=t[s],this._y=t[s+1],this._z=t[s+2],this._w=t[s+3],this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._w,t}fromBufferAttribute(t,s){return this._x=t.getX(s),this._y=t.getY(s),this._z=t.getZ(s),this._w=t.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,s=0,r=0){D.prototype.isVector3=!0,this.x=t,this.y=s,this.z=r}set(t,s,r){if(r===void 0)r=this.z;return this.x=t,this.y=s,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,s){return this.x=t.x*s.x,this.y=t.y*s.y,this.z=t.z*s.z,this}applyEuler(t){return this.applyQuaternion(Yr.setFromEuler(t))}applyAxisAngle(t,s){return this.applyQuaternion(Yr.setFromAxisAngle(t,s))}applyMatrix3(t){let s=this.x,r=this.y,a=this.z,o=t.elements;return this.x=o[0]*s+o[3]*r+o[6]*a,this.y=o[1]*s+o[4]*r+o[7]*a,this.z=o[2]*s+o[5]*r+o[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let s=this.x,r=this.y,a=this.z,o=t.elements,l=1/(o[3]*s+o[7]*r+o[11]*a+o[15]);return this.x=(o[0]*s+o[4]*r+o[8]*a+o[12])*l,this.y=(o[1]*s+o[5]*r+o[9]*a+o[13])*l,this.z=(o[2]*s+o[6]*r+o[10]*a+o[14])*l,this}applyQuaternion(t){let s=this.x,r=this.y,a=this.z,{x:o,y:l,z:c,w:h}=t,u=2*(l*a-c*r),d=2*(c*s-o*a),m=2*(o*r-l*s);return this.x=s+h*u+l*m-c*d,this.y=r+h*d+c*u-o*m,this.z=a+h*m+o*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let s=this.x,r=this.y,a=this.z,o=t.elements;return this.x=o[0]*s+o[4]*r+o[8]*a,this.y=o[1]*s+o[5]*r+o[9]*a,this.z=o[2]*s+o[6]*r+o[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,s){return this.x=Math.max(t.x,Math.min(s.x,this.x)),this.y=Math.max(t.y,Math.min(s.y,this.y)),this.z=Math.max(t.z,Math.min(s.z,this.z)),this}clampScalar(t,s){return this.x=Math.max(t,Math.min(s,this.x)),this.y=Math.max(t,Math.min(s,this.y)),this.z=Math.max(t,Math.min(s,this.z)),this}clampLength(t,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(s,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this}lerpVectors(t,s,r){return this.x=t.x+(s.x-t.x)*r,this.y=t.y+(s.y-t.y)*r,this.z=t.z+(s.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,s){let{x:r,y:a,z:o}=t,{x:l,y:c,z:h}=s;return this.x=a*h-o*c,this.y=o*l-r*h,this.z=r*c-a*l,this}projectOnVector(t){let s=t.lengthSq();if(s===0)return this.set(0,0,0);let r=t.dot(this)/s;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ls.copy(this).projectOnVector(t),this.sub(Ls)}reflect(t){return this.sub(Ls.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;let r=this.dot(t)/s;return Math.acos(Ae(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let s=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return s*s+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,s,r){let a=Math.sin(s)*t;return this.x=a*Math.sin(r),this.y=Math.cos(s)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,s,r){return this.x=t*Math.sin(s),this.y=r,this.z=t*Math.cos(s),this}setFromMatrixPosition(t){let s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(t){let s=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=s,this.y=r,this.z=a,this}setFromMatrixColumn(t,s){return this.fromArray(t.elements,s*4)}setFromMatrix3Column(t,s){return this.fromArray(t.elements,s*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,s=Math.random()*2-1,r=Math.sqrt(1-s*s);return this.x=r*Math.cos(t),this.y=s,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ls=new D,Yr=new Un;class Mn{constructor(t=new D(1/0,1/0,1/0),s=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=s}set(t,s){return this.min.copy(t),this.max.copy(s),this}setFromArray(t){this.makeEmpty();for(let s=0,r=t.length;s<r;s+=3)this.expandByPoint(Ve.fromArray(t,s));return this}setFromBufferAttribute(t){this.makeEmpty();for(let s=0,r=t.count;s<r;s++)this.expandByPoint(Ve.fromBufferAttribute(t,s));return this}setFromPoints(t){this.makeEmpty();for(let s=0,r=t.length;s<r;s++)this.expandByPoint(t[s]);return this}setFromCenterAndSize(t,s){let r=Ve.copy(s).multiplyScalar(0.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,s=!1){return this.makeEmpty(),this.expandByObject(t,s)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,s=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let o=r.getAttribute("position");if(s===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=o.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,Ve);else Ve.fromBufferAttribute(o,l);Ve.applyMatrix4(t.matrixWorld),this.expandByPoint(Ve)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();zi.copy(t.boundingBox)}else{if(r.boundingBox===null)r.computeBoundingBox();zi.copy(r.boundingBox)}zi.applyMatrix4(t.matrixWorld),this.union(zi)}}let a=t.children;for(let o=0,l=a.length;o<l;o++)this.expandByObject(a[o],s);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,s){return s.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ve),Ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let s,r;if(t.normal.x>0)s=t.normal.x*this.min.x,r=t.normal.x*this.max.x;else s=t.normal.x*this.max.x,r=t.normal.x*this.min.x;if(t.normal.y>0)s+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y;else s+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y;if(t.normal.z>0)s+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z;else s+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z;return s<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_i),Hi.subVectors(this.max,_i),Wn.subVectors(t.a,_i),Vn.subVectors(t.b,_i),Xn.subVectors(t.c,_i),dn.subVectors(Vn,Wn),fn.subVectors(Xn,Vn),Tn.subVectors(Wn,Xn);let s=[0,-dn.z,dn.y,0,-fn.z,fn.y,0,-Tn.z,Tn.y,dn.z,0,-dn.x,fn.z,0,-fn.x,Tn.z,0,-Tn.x,-dn.y,dn.x,0,-fn.y,fn.x,0,-Tn.y,Tn.x,0];if(!Ds(s,Wn,Vn,Xn,Hi))return!1;if(s=[1,0,0,0,1,0,0,0,1],!Ds(s,Wn,Vn,Xn,Hi))return!1;return ki.crossVectors(dn,fn),s=[ki.x,ki.y,ki.z],Ds(s,Wn,Vn,Xn,Hi)}clampPoint(t,s){return s.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ve).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Ve).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var en=[new D,new D,new D,new D,new D,new D,new D,new D],Ve=new D,zi=new Mn,Wn=new D,Vn=new D,Xn=new D,dn=new D,fn=new D,Tn=new D,_i=new D,Hi=new D,ki=new D,wn=new D;function Ds(t,s,r,a,o){for(let l=0,c=t.length-3;l<=c;l+=3){wn.fromArray(t,l);let h=o.x*Math.abs(wn.x)+o.y*Math.abs(wn.y)+o.z*Math.abs(wn.z),u=s.dot(wn),d=r.dot(wn),m=a.dot(wn);if(Math.max(-Math.max(u,d,m),Math.min(u,d,m))>h)return!1}return!0}var qo=new Mn,xi=new D,Us=new D;class Nn{constructor(t=new D,s=-1){this.isSphere=!0,this.center=t,this.radius=s}set(t,s){return this.center.copy(t),this.radius=s,this}setFromPoints(t,s){let r=this.center;if(s!==void 0)r.copy(s);else qo.setFromPoints(t).getCenter(r);let a=0;for(let o=0,l=t.length;o<l;o++)a=Math.max(a,r.distanceToSquared(t[o]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let s=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=s*s}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,s){let r=this.center.distanceToSquared(t);if(s.copy(t),r>this.radius*this.radius)s.sub(this.center).normalize(),s.multiplyScalar(this.radius).add(this.center);return s}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xi.subVectors(t,this.center);let s=xi.lengthSq();if(s>this.radius*this.radius){let r=Math.sqrt(s),a=(r-this.radius)*0.5;this.center.addScaledVector(xi,a/r),this.radius+=a}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Us.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xi.copy(t.center).add(Us)),this.expandByPoint(xi.copy(t.center).sub(Us));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var nn=new D,Ns=new D,Gi=new D,pn=new D,Fs=new D,Wi=new D,Os=new D;class gr{constructor(t=new D,s=new D(0,0,-1)){this.origin=t,this.direction=s}set(t,s){return this.origin.copy(t),this.direction.copy(s),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,s){return s.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,s){s.subVectors(t,this.origin);let r=s.dot(this.direction);if(r<0)return s.copy(this.origin);return s.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let s=nn.subVectors(t,this.origin).dot(this.direction);if(s<0)return this.origin.distanceToSquared(t);return nn.copy(this.origin).addScaledVector(this.direction,s),nn.distanceToSquared(t)}distanceSqToSegment(t,s,r,a){Ns.copy(t).add(s).multiplyScalar(0.5),Gi.copy(s).sub(t).normalize(),pn.copy(this.origin).sub(Ns);let o=t.distanceTo(s)*0.5,l=-this.direction.dot(Gi),c=pn.dot(this.direction),h=-pn.dot(Gi),u=pn.lengthSq(),d=Math.abs(1-l*l),m,f,p,v;if(d>0)if(m=l*h-c,f=l*c-h,v=o*d,m>=0)if(f>=-v)if(f<=v){let S=1/d;m*=S,f*=S,p=m*(m+l*f+2*c)+f*(l*m+f+2*h)+u}else f=o,m=Math.max(0,-(l*f+c)),p=-m*m+f*(f+2*h)+u;else f=-o,m=Math.max(0,-(l*f+c)),p=-m*m+f*(f+2*h)+u;else if(f<=-v)m=Math.max(0,-(-l*o+c)),f=m>0?-o:Math.min(Math.max(-o,-h),o),p=-m*m+f*(f+2*h)+u;else if(f<=v)m=0,f=Math.min(Math.max(-o,-h),o),p=f*(f+2*h)+u;else m=Math.max(0,-(l*o+c)),f=m>0?o:Math.min(Math.max(-o,-h),o),p=-m*m+f*(f+2*h)+u;else f=l>0?-o:o,m=Math.max(0,-(l*f+c)),p=-m*m+f*(f+2*h)+u;if(r)r.copy(this.origin).addScaledVector(this.direction,m);if(a)a.copy(Ns).addScaledVector(Gi,f);return p}intersectSphere(t,s){nn.subVectors(t.center,this.origin);let r=nn.dot(this.direction),a=nn.dot(nn)-r*r,o=t.radius*t.radius;if(a>o)return null;let l=Math.sqrt(o-a),c=r-l,h=r+l;if(h<0)return null;if(c<0)return this.at(h,s);return this.at(c,s)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let s=t.normal.dot(this.direction);if(s===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let r=-(this.origin.dot(t.normal)+t.constant)/s;return r>=0?r:null}intersectPlane(t,s){let r=this.distanceToPlane(t);if(r===null)return null;return this.at(r,s)}intersectsPlane(t){let s=t.distanceToPoint(this.origin);if(s===0)return!0;if(t.normal.dot(this.direction)*s<0)return!0;return!1}intersectBox(t,s){let r,a,o,l,c,h,u=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;if(u>=0)r=(t.min.x-f.x)*u,a=(t.max.x-f.x)*u;else r=(t.max.x-f.x)*u,a=(t.min.x-f.x)*u;if(d>=0)o=(t.min.y-f.y)*d,l=(t.max.y-f.y)*d;else o=(t.max.y-f.y)*d,l=(t.min.y-f.y)*d;if(r>l||o>a)return null;if(o>r||isNaN(r))r=o;if(l<a||isNaN(a))a=l;if(m>=0)c=(t.min.z-f.z)*m,h=(t.max.z-f.z)*m;else c=(t.max.z-f.z)*m,h=(t.min.z-f.z)*m;if(r>h||c>a)return null;if(c>r||r!==r)r=c;if(h<a||a!==a)a=h;if(a<0)return null;return this.at(r>=0?r:a,s)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,s,r,a,o){Fs.subVectors(s,t),Wi.subVectors(r,t),Os.crossVectors(Fs,Wi);let l=this.direction.dot(Os),c;if(l>0){if(a)return null;c=1}else if(l<0)c=-1,l=-l;else return null;pn.subVectors(this.origin,t);let h=c*this.direction.dot(Wi.crossVectors(pn,Wi));if(h<0)return null;let u=c*this.direction.dot(Fs.cross(pn));if(u<0)return null;if(h+u>l)return null;let d=-c*pn.dot(Os);if(d<0)return null;return this.at(d/l,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,s,r,a,o,l,c,h,u,d,m,f,p,v,S,M){if(re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,s,r,a,o,l,c,h,u,d,m,f,p,v,S,M)}set(t,s,r,a,o,l,c,h,u,d,m,f,p,v,S,M){let _=this.elements;return _[0]=t,_[4]=s,_[8]=r,_[12]=a,_[1]=o,_[5]=l,_[9]=c,_[13]=h,_[2]=u,_[6]=d,_[10]=m,_[14]=f,_[3]=p,_[7]=v,_[11]=S,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){let s=this.elements,r=t.elements;return s[0]=r[0],s[1]=r[1],s[2]=r[2],s[3]=r[3],s[4]=r[4],s[5]=r[5],s[6]=r[6],s[7]=r[7],s[8]=r[8],s[9]=r[9],s[10]=r[10],s[11]=r[11],s[12]=r[12],s[13]=r[13],s[14]=r[14],s[15]=r[15],this}copyPosition(t){let s=this.elements,r=t.elements;return s[12]=r[12],s[13]=r[13],s[14]=r[14],this}setFromMatrix3(t){let s=t.elements;return this.set(s[0],s[3],s[6],0,s[1],s[4],s[7],0,s[2],s[5],s[8],0,0,0,0,1),this}extractBasis(t,s,r){return t.setFromMatrixColumn(this,0),s.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,s,r){return this.set(t.x,s.x,r.x,0,t.y,s.y,r.y,0,t.z,s.z,r.z,0,0,0,0,1),this}extractRotation(t){let s=this.elements,r=t.elements,a=1/qn.setFromMatrixColumn(t,0).length(),o=1/qn.setFromMatrixColumn(t,1).length(),l=1/qn.setFromMatrixColumn(t,2).length();return s[0]=r[0]*a,s[1]=r[1]*a,s[2]=r[2]*a,s[3]=0,s[4]=r[4]*o,s[5]=r[5]*o,s[6]=r[6]*o,s[7]=0,s[8]=r[8]*l,s[9]=r[9]*l,s[10]=r[10]*l,s[11]=0,s[12]=0,s[13]=0,s[14]=0,s[15]=1,this}makeRotationFromEuler(t){let s=this.elements,{x:r,y:a,z:o}=t,l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a),d=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let f=l*d,p=l*m,v=c*d,S=c*m;s[0]=h*d,s[4]=-h*m,s[8]=u,s[1]=p+v*u,s[5]=f-S*u,s[9]=-c*h,s[2]=S-f*u,s[6]=v+p*u,s[10]=l*h}else if(t.order==="YXZ"){let f=h*d,p=h*m,v=u*d,S=u*m;s[0]=f+S*c,s[4]=v*c-p,s[8]=l*u,s[1]=l*m,s[5]=l*d,s[9]=-c,s[2]=p*c-v,s[6]=S+f*c,s[10]=l*h}else if(t.order==="ZXY"){let f=h*d,p=h*m,v=u*d,S=u*m;s[0]=f-S*c,s[4]=-l*m,s[8]=v+p*c,s[1]=p+v*c,s[5]=l*d,s[9]=S-f*c,s[2]=-l*u,s[6]=c,s[10]=l*h}else if(t.order==="ZYX"){let f=l*d,p=l*m,v=c*d,S=c*m;s[0]=h*d,s[4]=v*u-p,s[8]=f*u+S,s[1]=h*m,s[5]=S*u+f,s[9]=p*u-v,s[2]=-u,s[6]=c*h,s[10]=l*h}else if(t.order==="YZX"){let f=l*h,p=l*u,v=c*h,S=c*u;s[0]=h*d,s[4]=S-f*m,s[8]=v*m+p,s[1]=m,s[5]=l*d,s[9]=-c*d,s[2]=-u*d,s[6]=p*m+v,s[10]=f-S*m}else if(t.order==="XZY"){let f=l*h,p=l*u,v=c*h,S=c*u;s[0]=h*d,s[4]=-m,s[8]=u*d,s[1]=f*m+S,s[5]=l*d,s[9]=p*m-v,s[2]=v*m-p,s[6]=c*d,s[10]=S*m+f}return s[3]=0,s[7]=0,s[11]=0,s[12]=0,s[13]=0,s[14]=0,s[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yo,t,Zo)}lookAt(t,s,r){let a=this.elements;if(Be.subVectors(t,s),Be.lengthSq()===0)Be.z=1;if(Be.normalize(),mn.crossVectors(r,Be),mn.lengthSq()===0){if(Math.abs(r.z)===1)Be.x+=0.0001;else Be.z+=0.0001;Be.normalize(),mn.crossVectors(r,Be)}return mn.normalize(),Vi.crossVectors(Be,mn),a[0]=mn.x,a[4]=Vi.x,a[8]=Be.x,a[1]=mn.y,a[5]=Vi.y,a[9]=Be.y,a[2]=mn.z,a[6]=Vi.z,a[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,s){let r=t.elements,a=s.elements,o=this.elements,l=r[0],c=r[4],h=r[8],u=r[12],d=r[1],m=r[5],f=r[9],p=r[13],v=r[2],S=r[6],M=r[10],_=r[14],x=r[3],A=r[7],E=r[11],R=r[15],z=a[0],I=a[4],L=a[8],W=a[12],b=a[1],T=a[5],U=a[9],k=a[13],V=a[2],Y=a[6],Q=a[10],q=a[14],nt=a[3],X=a[7],ct=a[11],lt=a[15];return o[0]=l*z+c*b+h*V+u*nt,o[4]=l*I+c*T+h*Y+u*X,o[8]=l*L+c*U+h*Q+u*ct,o[12]=l*W+c*k+h*q+u*lt,o[1]=d*z+m*b+f*V+p*nt,o[5]=d*I+m*T+f*Y+p*X,o[9]=d*L+m*U+f*Q+p*ct,o[13]=d*W+m*k+f*q+p*lt,o[2]=v*z+S*b+M*V+_*nt,o[6]=v*I+S*T+M*Y+_*X,o[10]=v*L+S*U+M*Q+_*ct,o[14]=v*W+S*k+M*q+_*lt,o[3]=x*z+A*b+E*V+R*nt,o[7]=x*I+A*T+E*Y+R*X,o[11]=x*L+A*U+E*Q+R*ct,o[15]=x*W+A*k+E*q+R*lt,this}multiplyScalar(t){let s=this.elements;return s[0]*=t,s[4]*=t,s[8]*=t,s[12]*=t,s[1]*=t,s[5]*=t,s[9]*=t,s[13]*=t,s[2]*=t,s[6]*=t,s[10]*=t,s[14]*=t,s[3]*=t,s[7]*=t,s[11]*=t,s[15]*=t,this}determinant(){let t=this.elements,s=t[0],r=t[4],a=t[8],o=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],m=t[6],f=t[10],p=t[14],v=t[3],S=t[7],M=t[11],_=t[15];return v*(+o*h*m-a*u*m-o*c*f+r*u*f+a*c*p-r*h*p)+S*(+s*h*p-s*u*f+o*l*f-a*l*p+a*u*d-o*h*d)+M*(+s*u*m-s*c*p-o*l*m+r*l*p+o*c*d-r*u*d)+_*(-a*c*d-s*h*m+s*c*f+a*l*m-r*l*f+r*h*d)}transpose(){let t=this.elements,s;return s=t[1],t[1]=t[4],t[4]=s,s=t[2],t[2]=t[8],t[8]=s,s=t[6],t[6]=t[9],t[9]=s,s=t[3],t[3]=t[12],t[12]=s,s=t[7],t[7]=t[13],t[13]=s,s=t[11],t[11]=t[14],t[14]=s,this}setPosition(t,s,r){let a=this.elements;if(t.isVector3)a[12]=t.x,a[13]=t.y,a[14]=t.z;else a[12]=t,a[13]=s,a[14]=r;return this}invert(){let t=this.elements,s=t[0],r=t[1],a=t[2],o=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],m=t[9],f=t[10],p=t[11],v=t[12],S=t[13],M=t[14],_=t[15],x=m*M*u-S*f*u+S*h*p-c*M*p-m*h*_+c*f*_,A=v*f*u-d*M*u-v*h*p+l*M*p+d*h*_-l*f*_,E=d*S*u-v*m*u+v*c*p-l*S*p-d*c*_+l*m*_,R=v*m*h-d*S*h-v*c*f+l*S*f+d*c*M-l*m*M,z=s*x+r*A+a*E+o*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/z;return t[0]=x*I,t[1]=(S*f*o-m*M*o-S*a*p+r*M*p+m*a*_-r*f*_)*I,t[2]=(c*M*o-S*h*o+S*a*u-r*M*u-c*a*_+r*h*_)*I,t[3]=(m*h*o-c*f*o-m*a*u+r*f*u+c*a*p-r*h*p)*I,t[4]=A*I,t[5]=(d*M*o-v*f*o+v*a*p-s*M*p-d*a*_+s*f*_)*I,t[6]=(v*h*o-l*M*o-v*a*u+s*M*u+l*a*_-s*h*_)*I,t[7]=(l*f*o-d*h*o+d*a*u-s*f*u-l*a*p+s*h*p)*I,t[8]=E*I,t[9]=(v*m*o-d*S*o-v*r*p+s*S*p+d*r*_-s*m*_)*I,t[10]=(l*S*o-v*c*o+v*r*u-s*S*u-l*r*_+s*c*_)*I,t[11]=(d*c*o-l*m*o-d*r*u+s*m*u+l*r*p-s*c*p)*I,t[12]=R*I,t[13]=(d*S*a-v*m*a+v*r*f-s*S*f-d*r*M+s*m*M)*I,t[14]=(v*c*a-l*S*a-v*r*h+s*S*h+l*r*M-s*c*M)*I,t[15]=(l*m*a-d*c*a+d*r*h-s*m*h-l*r*f+s*c*f)*I,this}scale(t){let s=this.elements,{x:r,y:a,z:o}=t;return s[0]*=r,s[4]*=a,s[8]*=o,s[1]*=r,s[5]*=a,s[9]*=o,s[2]*=r,s[6]*=a,s[10]*=o,s[3]*=r,s[7]*=a,s[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,s=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(s,r,a))}makeTranslation(t,s,r){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,s,0,0,1,r,0,0,0,1);return this}makeRotationX(t){let s=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,s,-r,0,0,r,s,0,0,0,0,1),this}makeRotationY(t){let s=Math.cos(t),r=Math.sin(t);return this.set(s,0,r,0,0,1,0,0,-r,0,s,0,0,0,0,1),this}makeRotationZ(t){let s=Math.cos(t),r=Math.sin(t);return this.set(s,-r,0,0,r,s,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,s){let r=Math.cos(s),a=Math.sin(s),o=1-r,{x:l,y:c,z:h}=t,u=o*l,d=o*c;return this.set(u*l+r,u*c-a*h,u*h+a*c,0,u*c+a*h,d*c+r,d*h-a*l,0,u*h-a*c,d*h+a*l,o*h*h+r,0,0,0,0,1),this}makeScale(t,s,r){return this.set(t,0,0,0,0,s,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,s,r,a,o,l){return this.set(1,r,o,0,t,1,l,0,s,a,1,0,0,0,0,1),this}compose(t,s,r){let a=this.elements,{_x:o,_y:l,_z:c,_w:h}=s,u=o+o,d=l+l,m=c+c,f=o*u,p=o*d,v=o*m,S=l*d,M=l*m,_=c*m,x=h*u,A=h*d,E=h*m,{x:R,y:z,z:I}=r;return a[0]=(1-(S+_))*R,a[1]=(p+E)*R,a[2]=(v-A)*R,a[3]=0,a[4]=(p-E)*z,a[5]=(1-(f+_))*z,a[6]=(M+x)*z,a[7]=0,a[8]=(v+A)*I,a[9]=(M-x)*I,a[10]=(1-(f+S))*I,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,s,r){let a=this.elements,o=qn.set(a[0],a[1],a[2]).length(),l=qn.set(a[4],a[5],a[6]).length(),c=qn.set(a[8],a[9],a[10]).length();if(this.determinant()<0)o=-o;t.x=a[12],t.y=a[13],t.z=a[14],Xe.copy(this);let u=1/o,d=1/l,m=1/c;return Xe.elements[0]*=u,Xe.elements[1]*=u,Xe.elements[2]*=u,Xe.elements[4]*=d,Xe.elements[5]*=d,Xe.elements[6]*=d,Xe.elements[8]*=m,Xe.elements[9]*=m,Xe.elements[10]*=m,s.setFromRotationMatrix(Xe),r.x=o,r.y=l,r.z=c,this}makePerspective(t,s,r,a,o,l,c=2000){let h=this.elements,u=2*o/(s-t),d=2*o/(r-a),m=(s+t)/(s-t),f=(r+a)/(r-a),p,v;if(c===2000)p=-(l+o)/(l-o),v=-2*l*o/(l-o);else if(c===2001)p=-l/(l-o),v=-l*o/(l-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,s,r,a,o,l,c=2000){let h=this.elements,u=1/(s-t),d=1/(r-a),m=1/(l-o),f=(s+t)*u,p=(r+a)*d,v,S;if(c===2000)v=(l+o)*m,S=-2*m;else if(c===2001)v=o*m,S=-1*m;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=S,h[14]=-v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let s=this.elements,r=t.elements;for(let a=0;a<16;a++)if(s[a]!==r[a])return!1;return!0}fromArray(t,s=0){for(let r=0;r<16;r++)this.elements[r]=t[r+s];return this}toArray(t=[],s=0){let r=this.elements;return t[s]=r[0],t[s+1]=r[1],t[s+2]=r[2],t[s+3]=r[3],t[s+4]=r[4],t[s+5]=r[5],t[s+6]=r[6],t[s+7]=r[7],t[s+8]=r[8],t[s+9]=r[9],t[s+10]=r[10],t[s+11]=r[11],t[s+12]=r[12],t[s+13]=r[13],t[s+14]=r[14],t[s+15]=r[15],t}}var qn=new D,Xe=new re,Yo=new D(0,0,0),Zo=new D(1,1,1),mn=new D,Vi=new D,Be=new D,Zr=new re,Jr=new Un;class $e{constructor(t=0,s=0,r=0,a=$e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=s,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,s,r,a=this._order){return this._x=t,this._y=s,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,s=this._order,r=!0){let a=t.elements,o=a[0],l=a[4],c=a[8],h=a[1],u=a[5],d=a[9],m=a[2],f=a[6],p=a[10];switch(s){case"XYZ":if(this._y=Math.asin(Ae(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,p),this._z=Math.atan2(-l,o);else this._x=Math.atan2(f,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ae(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,p),this._z=Math.atan2(h,u);else this._y=Math.atan2(-m,o),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-m,p),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,o);break;case"ZYX":if(this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<0.9999999)this._x=Math.atan2(f,p),this._z=Math.atan2(h,o);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(Ae(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-m,o);else this._x=0,this._y=Math.atan2(c,p);break;case"XZY":if(this._z=Math.asin(-Ae(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(f,u),this._y=Math.atan2(c,o);else this._x=Math.atan2(-d,p),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+s)}if(this._order=s,r===!0)this._onChangeCallback();return this}setFromQuaternion(t,s,r){return Zr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zr,s,r)}setFromVector3(t,s=this._order){return this.set(t.x,t.y,t.z,s)}reorder(t){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$e.DEFAULT_ORDER="XYZ";class _r{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Jo=0,$r=new D,Yn=new Un,sn=new re,Xi=new D,vi=new D,$o=new D,Ko=new Un,Kr=new D(1,0,0),Qr=new D(0,1,0),jr=new D(0,0,1),ta={type:"added"},Qo={type:"removed"},Zn={type:"childadded",child:null},Bs={type:"childremoved",child:null};class me extends Dn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jo++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();let t=new D,s=new $e,r=new Un,a=new D(1,1,1);function o(){r.setFromEuler(s,!1)}function l(){s.setFromQuaternion(r,void 0,!1)}s._onChange(o),r._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:s},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new re},normalMatrix:{value:new Wt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,s){this.quaternion.setFromAxisAngle(t,s)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,s){return Yn.setFromAxisAngle(t,s),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(t,s){return Yn.setFromAxisAngle(t,s),this.quaternion.premultiply(Yn),this}rotateX(t){return this.rotateOnAxis(Kr,t)}rotateY(t){return this.rotateOnAxis(Qr,t)}rotateZ(t){return this.rotateOnAxis(jr,t)}translateOnAxis(t,s){return $r.copy(t).applyQuaternion(this.quaternion),this.position.add($r.multiplyScalar(s)),this}translateX(t){return this.translateOnAxis(Kr,t)}translateY(t){return this.translateOnAxis(Qr,t)}translateZ(t){return this.translateOnAxis(jr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,s,r){if(t.isVector3)Xi.copy(t);else Xi.set(t,s,r);let a=this.parent;if(this.updateWorldMatrix(!0,!1),vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)sn.lookAt(vi,Xi,this.up);else sn.lookAt(Xi,vi,this.up);if(this.quaternion.setFromRotationMatrix(sn),a)sn.extractRotation(a.matrixWorld),Yn.setFromRotationMatrix(sn),this.quaternion.premultiply(Yn.invert())}add(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.add(arguments[s]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ta),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let s=this.children.indexOf(t);if(s!==-1)t.parent=null,this.children.splice(s,1),t.dispatchEvent(Qo),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld);return t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ta),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,s){if(this[t]===s)return this;for(let r=0,a=this.children.length;r<a;r++){let l=this.children[r].getObjectByProperty(t,s);if(l!==void 0)return l}return}getObjectsByProperty(t,s,r=[]){if(this[t]===s)r.push(this);let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].getObjectsByProperty(t,s,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,t,$o),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,Ko,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let s=this.matrixWorld.elements;return t.set(s[8],s[9],s[10]).normalize()}raycast(){}traverse(t){t(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].traverseVisible(t)}traverseAncestors(t){let s=this.parent;if(s!==null)t(s),s.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateMatrixWorld(t)}updateWorldMatrix(t,s){let r=this.parent;if(t===!0&&r!==null)r.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(s===!0){let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateWorldMatrix(!1,!0)}}toJSON(t){let s=t===void 0||typeof t==="string",r={};if(s)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let a={};if(a.uuid=this.uuid,a.type=this.type,this.name!=="")a.name=this.name;if(this.castShadow===!0)a.castShadow=!0;if(this.receiveShadow===!0)a.receiveShadow=!0;if(this.visible===!1)a.visible=!1;if(this.frustumCulled===!1)a.frustumCulled=!1;if(this.renderOrder!==0)a.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)a.userData=this.userData;if(a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1)a.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)a.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)a.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius};if(this.boundingBox!==null)a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}}function o(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)a.background=this.background.toJSON();else if(this.background.isTexture)a.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)a.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let m=h[u];o(t.shapes,m)}else o(t.shapes,h)}}if(this.isSkinnedMesh){if(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)o(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(o(t.materials,this.material[h]));a.material=c}else a.material=o(t.materials,this.material);if(this.children.length>0){a.children=[];for(let c=0;c<this.children.length;c++)a.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];a.animations.push(o(t.animations,h))}}if(s){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),m=l(t.shapes),f=l(t.skeletons),p=l(t.animations),v=l(t.nodes);if(c.length>0)r.geometries=c;if(h.length>0)r.materials=h;if(u.length>0)r.textures=u;if(d.length>0)r.images=d;if(m.length>0)r.shapes=m;if(f.length>0)r.skeletons=f;if(p.length>0)r.animations=p;if(v.length>0)r.nodes=v}return r.object=a,r;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,s=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),s===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}}me.DEFAULT_UP=new D(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new D,rn=new D,zs=new D,an=new D,Jn=new D,$n=new D,ea=new D,Hs=new D,ks=new D,Gs=new D,Ws=new le,Vs=new le,Xs=new le;class ke{constructor(t=new D,s=new D,r=new D){this.a=t,this.b=s,this.c=r}static getNormal(t,s,r,a){a.subVectors(r,s),qe.subVectors(t,s),a.cross(qe);let o=a.lengthSq();if(o>0)return a.multiplyScalar(1/Math.sqrt(o));return a.set(0,0,0)}static getBarycoord(t,s,r,a,o){qe.subVectors(a,s),rn.subVectors(r,s),zs.subVectors(t,s);let l=qe.dot(qe),c=qe.dot(rn),h=qe.dot(zs),u=rn.dot(rn),d=rn.dot(zs),m=l*u-c*c;if(m===0)return o.set(0,0,0),null;let f=1/m,p=(u*h-c*d)*f,v=(l*d-c*h)*f;return o.set(1-p-v,v,p)}static containsPoint(t,s,r,a){if(this.getBarycoord(t,s,r,a,an)===null)return!1;return an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,s,r,a,o,l,c,h){if(this.getBarycoord(t,s,r,a,an)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(o,an.x),h.addScaledVector(l,an.y),h.addScaledVector(c,an.z),h}static getInterpolatedAttribute(t,s,r,a,o,l){return Ws.setScalar(0),Vs.setScalar(0),Xs.setScalar(0),Ws.fromBufferAttribute(t,s),Vs.fromBufferAttribute(t,r),Xs.fromBufferAttribute(t,a),l.setScalar(0),l.addScaledVector(Ws,o.x),l.addScaledVector(Vs,o.y),l.addScaledVector(Xs,o.z),l}static isFrontFacing(t,s,r,a){return qe.subVectors(r,s),rn.subVectors(t,s),qe.cross(rn).dot(a)<0?!0:!1}set(t,s,r){return this.a.copy(t),this.b.copy(s),this.c.copy(r),this}setFromPointsAndIndices(t,s,r,a){return this.a.copy(t[s]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,s,r,a){return this.a.fromBufferAttribute(t,s),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),qe.cross(rn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,s){return ke.getBarycoord(t,this.a,this.b,this.c,s)}getInterpolation(t,s,r,a,o){return ke.getInterpolation(t,this.a,this.b,this.c,s,r,a,o)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,s){let r=this.a,a=this.b,o=this.c,l,c;Jn.subVectors(a,r),$n.subVectors(o,r),Hs.subVectors(t,r);let h=Jn.dot(Hs),u=$n.dot(Hs);if(h<=0&&u<=0)return s.copy(r);ks.subVectors(t,a);let d=Jn.dot(ks),m=$n.dot(ks);if(d>=0&&m<=d)return s.copy(a);let f=h*m-d*u;if(f<=0&&h>=0&&d<=0)return l=h/(h-d),s.copy(r).addScaledVector(Jn,l);Gs.subVectors(t,o);let p=Jn.dot(Gs),v=$n.dot(Gs);if(v>=0&&p<=v)return s.copy(o);let S=p*u-h*v;if(S<=0&&u>=0&&v<=0)return c=u/(u-v),s.copy(r).addScaledVector($n,c);let M=d*v-p*m;if(M<=0&&m-d>=0&&p-v>=0)return ea.subVectors(o,a),c=(m-d)/(m-d+(p-v)),s.copy(a).addScaledVector(ea,c);let _=1/(M+S+f);return l=S*_,c=f*_,s.copy(r).addScaledVector(Jn,l).addScaledVector($n,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function qs(t,s,r){if(r<0)r+=1;if(r>1)r-=1;if(r<0.16666666666666666)return t+(s-t)*6*r;if(r<0.5)return s;if(r<0.6666666666666666)return t+(s-t)*6*(0.6666666666666666-r);return t}class Ht{constructor(t,s,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,s,r)}set(t,s,r){if(s===void 0&&r===void 0){let a=t;if(a&&a.isColor)this.copy(a);else if(typeof a==="number")this.setHex(a);else if(typeof a==="string")this.setStyle(a)}else this.setRGB(t,s,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,s="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,s),this}setRGB(t,s,r,a=ee.workingColorSpace){return this.r=t,this.g=s,this.b=r,ee.toWorkingColorSpace(this,a),this}setHSL(t,s,r,a=ee.workingColorSpace){if(t=zo(t,1),s=Ae(s,0,1),r=Ae(r,0,1),s===0)this.r=this.g=this.b=r;else{let o=r<=0.5?r*(1+s):r+s-r*s,l=2*r-o;this.r=qs(l,o,t+0.3333333333333333),this.g=qs(l,o,t),this.b=qs(l,o,t-0.3333333333333333)}return ee.toWorkingColorSpace(this,a),this}setStyle(t,s="srgb"){function r(o){if(o===void 0)return;if(parseFloat(o)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=a[1],c=a[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,s);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,s);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,s);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=a[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,s);else if(l===6)return this.setHex(parseInt(o,16),s);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,s);return this}setColorName(t,s="srgb"){let r=Ja[t.toLowerCase()];if(r!==void 0)this.setHex(r,s);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ee.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ae(Pe.r*255,0,255))*65536+Math.round(Ae(Pe.g*255,0,255))*256+Math.round(Ae(Pe.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,s=ee.workingColorSpace){ee.fromWorkingColorSpace(Pe.copy(this),s);let{r,g:a,b:o}=Pe,l=Math.max(r,a,o),c=Math.min(r,a,o),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let m=l-c;switch(u=d<=0.5?m/(l+c):m/(2-l-c),l){case r:h=(a-o)/m+(a<o?6:0);break;case a:h=(o-r)/m+2;break;case o:h=(r-a)/m+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,s=ee.workingColorSpace){return ee.fromWorkingColorSpace(Pe.copy(this),s),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t="srgb"){ee.fromWorkingColorSpace(Pe.copy(this),t);let{r:s,g:r,b:a}=Pe;if(t!=="srgb")return`color(${t} ${s.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`;return`rgb(${Math.round(s*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(t,s,r){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+s,gn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,s){return this.r=t.r+s.r,this.g=t.g+s.g,this.b=t.b+s.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,s){return this.r+=(t.r-this.r)*s,this.g+=(t.g-this.g)*s,this.b+=(t.b-this.b)*s,this}lerpColors(t,s,r){return this.r=t.r+(s.r-t.r)*r,this.g=t.g+(s.g-t.g)*r,this.b=t.b+(s.b-t.b)*r,this}lerpHSL(t,s){this.getHSL(gn),t.getHSL(qi);let r=Cs(gn.h,qi.h,s),a=Cs(gn.s,qi.s,s),o=Cs(gn.l,qi.l,s);return this.setHSL(r,a,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let s=this.r,r=this.g,a=this.b,o=t.elements;return this.r=o[0]*s+o[3]*r+o[6]*a,this.g=o[1]*s+o[4]*r+o[7]*a,this.b=o[2]*s+o[5]*r+o[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,s=0){return this.r=t[s],this.g=t[s+1],this.b=t[s+2],this}toArray(t=[],s=0){return t[s]=this.r,t[s+1]=this.g,t[s+2]=this.b,t}fromBufferAttribute(t,s){return this.r=t.getX(s),this.g=t.getY(s),this.b=t.getZ(s),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Pe=new Ht;Ht.NAMES=Ja;var jo=0;class Sn extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:jo++}),this.uuid=vn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let s in t){let r=t[s];if(r===void 0){console.warn(`THREE.Material: parameter '${s}' has value of undefined.`);continue}let a=this[s];if(a===void 0){console.warn(`THREE.Material: '${s}' is not a property of THREE.${this.type}.`);continue}if(a&&a.isColor)a.set(r);else if(a&&a.isVector3&&(r&&r.isVector3))a.copy(r);else this[s]=r}}toJSON(t){let s=t===void 0||typeof t==="string";if(s)t={textures:{},images:{}};let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(r.uuid=this.uuid,r.type=this.type,this.name!=="")r.name=this.name;if(this.color&&this.color.isColor)r.color=this.color.getHex();if(this.roughness!==void 0)r.roughness=this.roughness;if(this.metalness!==void 0)r.metalness=this.metalness;if(this.sheen!==void 0)r.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)r.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)r.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)r.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)r.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)r.specular=this.specular.getHex();if(this.specularIntensity!==void 0)r.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)r.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)r.shininess=this.shininess;if(this.clearcoat!==void 0)r.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)r.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)r.dispersion=this.dispersion;if(this.iridescence!==void 0)r.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)r.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)r.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)r.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)r.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)r.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)r.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)r.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)r.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)r.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)r.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)r.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)r.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)r.combine=this.combine}if(this.envMapRotation!==void 0)r.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)r.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)r.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)r.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)r.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)r.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)r.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)r.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)r.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)r.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)r.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)r.size=this.size;if(this.shadowSide!==null)r.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)r.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)r.blending=this.blending;if(this.side!==0)r.side=this.side;if(this.vertexColors===!0)r.vertexColors=!0;if(this.opacity<1)r.opacity=this.opacity;if(this.transparent===!0)r.transparent=!0;if(this.blendSrc!==204)r.blendSrc=this.blendSrc;if(this.blendDst!==205)r.blendDst=this.blendDst;if(this.blendEquation!==100)r.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)r.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)r.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)r.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)r.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)r.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)r.depthFunc=this.depthFunc;if(this.depthTest===!1)r.depthTest=this.depthTest;if(this.depthWrite===!1)r.depthWrite=this.depthWrite;if(this.colorWrite===!1)r.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)r.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)r.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)r.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)r.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)r.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)r.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)r.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)r.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)r.rotation=this.rotation;if(this.polygonOffset===!0)r.polygonOffset=!0;if(this.polygonOffsetFactor!==0)r.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)r.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)r.linewidth=this.linewidth;if(this.dashSize!==void 0)r.dashSize=this.dashSize;if(this.gapSize!==void 0)r.gapSize=this.gapSize;if(this.scale!==void 0)r.scale=this.scale;if(this.dithering===!0)r.dithering=!0;if(this.alphaTest>0)r.alphaTest=this.alphaTest;if(this.alphaHash===!0)r.alphaHash=!0;if(this.alphaToCoverage===!0)r.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)r.premultipliedAlpha=!0;if(this.forceSinglePass===!0)r.forceSinglePass=!0;if(this.wireframe===!0)r.wireframe=!0;if(this.wireframeLinewidth>1)r.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")r.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")r.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)r.flatShading=!0;if(this.visible===!1)r.visible=!1;if(this.toneMapped===!1)r.toneMapped=!1;if(this.fog===!1)r.fog=!1;if(Object.keys(this.userData).length>0)r.userData=this.userData;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}if(s){let o=a(t.textures),l=a(t.images);if(o.length>0)r.textures=o;if(l.length>0)r.images=l}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let s=t.clippingPlanes,r=null;if(s!==null){let a=s.length;r=Array(a);for(let o=0;o!==a;++o)r[o]=s[o].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Li extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var _e=new D,Yi=new Mt;class be{constructor(t,s,r=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=s,this.count=t!==void 0?t.length/s:0,this.normalized=r,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,s){this.updateRanges.push({start:t,count:s})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,s,r){t*=this.itemSize,r*=s.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[t+a]=s.array[r+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let s=0,r=this.count;s<r;s++)Yi.fromBufferAttribute(this,s),Yi.applyMatrix3(t),this.setXY(s,Yi.x,Yi.y);else if(this.itemSize===3)for(let s=0,r=this.count;s<r;s++)_e.fromBufferAttribute(this,s),_e.applyMatrix3(t),this.setXYZ(s,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let s=0,r=this.count;s<r;s++)_e.fromBufferAttribute(this,s),_e.applyMatrix4(t),this.setXYZ(s,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let s=0,r=this.count;s<r;s++)_e.fromBufferAttribute(this,s),_e.applyNormalMatrix(t),this.setXYZ(s,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let s=0,r=this.count;s<r;s++)_e.fromBufferAttribute(this,s),_e.transformDirection(t),this.setXYZ(s,_e.x,_e.y,_e.z);return this}set(t,s=0){return this.array.set(t,s),this}getComponent(t,s){let r=this.array[t*this.itemSize+s];if(this.normalized)r=Je(r,this.array);return r}setComponent(t,s,r){if(this.normalized)r=ae(r,this.array);return this.array[t*this.itemSize+s]=r,this}getX(t){let s=this.array[t*this.itemSize];if(this.normalized)s=Je(s,this.array);return s}setX(t,s){if(this.normalized)s=ae(s,this.array);return this.array[t*this.itemSize]=s,this}getY(t){let s=this.array[t*this.itemSize+1];if(this.normalized)s=Je(s,this.array);return s}setY(t,s){if(this.normalized)s=ae(s,this.array);return this.array[t*this.itemSize+1]=s,this}getZ(t){let s=this.array[t*this.itemSize+2];if(this.normalized)s=Je(s,this.array);return s}setZ(t,s){if(this.normalized)s=ae(s,this.array);return this.array[t*this.itemSize+2]=s,this}getW(t){let s=this.array[t*this.itemSize+3];if(this.normalized)s=Je(s,this.array);return s}setW(t,s){if(this.normalized)s=ae(s,this.array);return this.array[t*this.itemSize+3]=s,this}setXY(t,s,r){if(t*=this.itemSize,this.normalized)s=ae(s,this.array),r=ae(r,this.array);return this.array[t+0]=s,this.array[t+1]=r,this}setXYZ(t,s,r,a){if(t*=this.itemSize,this.normalized)s=ae(s,this.array),r=ae(r,this.array),a=ae(a,this.array);return this.array[t+0]=s,this.array[t+1]=r,this.array[t+2]=a,this}setXYZW(t,s,r,a,o){if(t*=this.itemSize,this.normalized)s=ae(s,this.array),r=ae(r,this.array),a=ae(a,this.array),o=ae(o,this.array);return this.array[t+0]=s,this.array[t+1]=r,this.array[t+2]=a,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class xr extends be{constructor(t,s,r){super(new Uint16Array(t),s,r)}}class vr extends be{constructor(t,s,r){super(new Uint32Array(t),s,r)}}class xe extends be{constructor(t,s,r){super(new Float32Array(t),s,r)}}var tl=0,He=new re,Ys=new me,Kn=new D,ze=new Mn,yi=new Mn,Ee=new D;class Re extends Dn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Xa(t))?vr:xr)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,s){return this.attributes[t]=s,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,s,r=0){this.groups.push({start:t,count:s,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,s){this.drawRange.start=t,this.drawRange.count=s}applyMatrix4(t){let s=this.attributes.position;if(s!==void 0)s.applyMatrix4(t),s.needsUpdate=!0;let r=this.attributes.normal;if(r!==void 0){let o=new Wt().getNormalMatrix(t);r.applyNormalMatrix(o),r.needsUpdate=!0}let a=this.attributes.tangent;if(a!==void 0)a.transformDirection(t),a.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,s,r){return He.makeTranslation(t,s,r),this.applyMatrix4(He),this}scale(t,s,r){return He.makeScale(t,s,r),this.applyMatrix4(He),this}lookAt(t){return Ys.lookAt(t),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){let s=this.getAttribute("position");if(s===void 0){let r=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r.push(l.x,l.y,l.z||0)}this.setAttribute("position",new xe(r,3))}else{for(let r=0,a=s.count;r<a;r++){let o=t[r];s.setXYZ(r,o.x,o.y,o.z||0)}if(t.length>s.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");s.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Mn;let t=this.attributes.position,s=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),s)for(let r=0,a=s.length;r<a;r++){let o=s[r];if(ze.setFromBufferAttribute(o),this.morphTargetsRelative)Ee.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Ee);else this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Nn;let t=this.attributes.position,s=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let r=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),s)for(let o=0,l=s.length;o<l;o++){let c=s[o];if(yi.setFromBufferAttribute(c),this.morphTargetsRelative)Ee.addVectors(ze.min,yi.min),ze.expandByPoint(Ee),Ee.addVectors(ze.max,yi.max),ze.expandByPoint(Ee);else ze.expandByPoint(yi.min),ze.expandByPoint(yi.max)}ze.getCenter(r);let a=0;for(let o=0,l=t.count;o<l;o++)Ee.fromBufferAttribute(t,o),a=Math.max(a,r.distanceToSquared(Ee));if(s)for(let o=0,l=s.length;o<l;o++){let c=s[o],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(Ee.fromBufferAttribute(c,u),h)Kn.fromBufferAttribute(t,u),Ee.add(Kn);a=Math.max(a,r.distanceToSquared(Ee))}}if(this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,s=this.attributes;if(t===null||s.position===void 0||s.normal===void 0||s.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:r,normal:a,uv:o}=s;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new be(new Float32Array(4*r.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let L=0;L<r.count;L++)c[L]=new D,h[L]=new D;let u=new D,d=new D,m=new D,f=new Mt,p=new Mt,v=new Mt,S=new D,M=new D;function _(L,W,b){u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,W),m.fromBufferAttribute(r,b),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,W),v.fromBufferAttribute(o,b),d.sub(u),m.sub(u),p.sub(f),v.sub(f);let T=1/(p.x*v.y-v.x*p.y);if(!isFinite(T))return;S.copy(d).multiplyScalar(v.y).addScaledVector(m,-p.y).multiplyScalar(T),M.copy(m).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(T),c[L].add(S),c[W].add(S),c[b].add(S),h[L].add(M),h[W].add(M),h[b].add(M)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let L=0,W=x.length;L<W;++L){let b=x[L],{start:T,count:U}=b;for(let k=T,V=T+U;k<V;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new D,E=new D,R=new D,z=new D;function I(L){R.fromBufferAttribute(a,L),z.copy(R);let W=c[L];A.copy(W),A.sub(R.multiplyScalar(R.dot(W))).normalize(),E.crossVectors(z,W);let T=E.dot(h[L])<0?-1:1;l.setXYZW(L,A.x,A.y,A.z,T)}for(let L=0,W=x.length;L<W;++L){let b=x[L],{start:T,count:U}=b;for(let k=T,V=T+U;k<V;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,s=this.getAttribute("position");if(s!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new be(new Float32Array(s.count*3),3),this.setAttribute("normal",r);else for(let f=0,p=r.count;f<p;f++)r.setXYZ(f,0,0,0);let a=new D,o=new D,l=new D,c=new D,h=new D,u=new D,d=new D,m=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),S=t.getX(f+1),M=t.getX(f+2);a.fromBufferAttribute(s,v),o.fromBufferAttribute(s,S),l.fromBufferAttribute(s,M),d.subVectors(l,o),m.subVectors(a,o),d.cross(m),c.fromBufferAttribute(r,v),h.fromBufferAttribute(r,S),u.fromBufferAttribute(r,M),c.add(d),h.add(d),u.add(d),r.setXYZ(v,c.x,c.y,c.z),r.setXYZ(S,h.x,h.y,h.z),r.setXYZ(M,u.x,u.y,u.z)}else for(let f=0,p=s.count;f<p;f+=3)a.fromBufferAttribute(s,f+0),o.fromBufferAttribute(s,f+1),l.fromBufferAttribute(s,f+2),d.subVectors(l,o),m.subVectors(a,o),d.cross(m),r.setXYZ(f+0,d.x,d.y,d.z),r.setXYZ(f+1,d.x,d.y,d.z),r.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let s=0,r=t.count;s<r;s++)Ee.fromBufferAttribute(t,s),Ee.normalize(),t.setXYZ(s,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:m}=c,f=new u.constructor(h.length*d),p=0,v=0;for(let S=0,M=h.length;S<M;S++){if(c.isInterleavedBufferAttribute)p=h[S]*c.data.stride+c.offset;else p=h[S]*d;for(let _=0;_<d;_++)f[v++]=u[p++]}return new be(f,d,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let s=new Re,r=this.index.array,a=this.attributes;for(let c in a){let h=a[c],u=t(h,r);s.setAttribute(c,u)}let o=this.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,m=u.length;d<m;d++){let f=u[d],p=t(f,r);h.push(p)}s.morphAttributes[c]=h}s.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];s.addGroup(u.start,u.count,u.materialIndex)}return s}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let s=this.index;if(s!==null)t.data.index={type:s.array.constructor.name,array:Array.prototype.slice.call(s.array)};let r=this.attributes;for(let h in r){let u=r[h];t.data.attributes[h]=u.toJSON(t.data)}let a={},o=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let m=0,f=u.length;m<f;m++){let p=u[m];d.push(p.toJSON(t.data))}if(d.length>0)a[h]=d,o=!0}if(o)t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let s={};this.name=t.name;let r=t.index;if(r!==null)this.setIndex(r.clone(s));let a=t.attributes;for(let u in a){let d=a[u];this.setAttribute(u,d.clone(s))}let o=t.morphAttributes;for(let u in o){let d=[],m=o[u];for(let f=0,p=m.length;f<p;f++)d.push(m[f].clone(s));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let m=l[u];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var na=new re,An=new gr,Zi=new Nn,ia=new D,Ji=new D,$i=new D,Ki=new D,Zs=new D,Qi=new D,sa=new D,ji=new D;class kt extends me{constructor(t=new Re,s=new Li){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=s,this.updateMorphTargets()}copy(t,s){if(super.copy(t,s),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let s=this.geometry.morphAttributes,r=Object.keys(s);if(r.length>0){let a=s[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=a.length;o<l;o++){let c=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,s){let r=this.geometry,a=r.attributes.position,o=r.morphAttributes.position,l=r.morphTargetsRelative;s.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(o&&c){Qi.set(0,0,0);for(let h=0,u=o.length;h<u;h++){let d=c[h],m=o[h];if(d===0)continue;if(Zs.fromBufferAttribute(m,t),l)Qi.addScaledVector(Zs,d);else Qi.addScaledVector(Zs.sub(s),d)}s.add(Qi)}return s}raycast(t,s){let r=this.geometry,a=this.material,o=this.matrixWorld;if(a===void 0)return;if(r.boundingSphere===null)r.computeBoundingSphere();if(Zi.copy(r.boundingSphere),Zi.applyMatrix4(o),An.copy(t.ray).recast(t.near),Zi.containsPoint(An.origin)===!1){if(An.intersectSphere(Zi,ia)===null)return;if(An.origin.distanceToSquared(ia)>(t.far-t.near)**2)return}if(na.copy(o).invert(),An.copy(t.ray).applyMatrix4(na),r.boundingBox!==null){if(An.intersectsBox(r.boundingBox)===!1)return}this._computeIntersections(t,s,An)}_computeIntersections(t,s,r){let a,o=this.geometry,l=this.material,c=o.index,h=o.attributes.position,u=o.attributes.uv,d=o.attributes.uv1,m=o.attributes.normal,{groups:f,drawRange:p}=o;if(c!==null)if(Array.isArray(l))for(let v=0,S=f.length;v<S;v++){let M=f[v],_=l[M.materialIndex],x=Math.max(M.start,p.start),A=Math.min(c.count,Math.min(M.start+M.count,p.start+p.count));for(let E=x,R=A;E<R;E+=3){let z=c.getX(E),I=c.getX(E+1),L=c.getX(E+2);if(a=ts(this,_,t,r,u,d,m,z,I,L),a)a.faceIndex=Math.floor(E/3),a.face.materialIndex=M.materialIndex,s.push(a)}}else{let v=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let M=v,_=S;M<_;M+=3){let x=c.getX(M),A=c.getX(M+1),E=c.getX(M+2);if(a=ts(this,l,t,r,u,d,m,x,A,E),a)a.faceIndex=Math.floor(M/3),s.push(a)}}else if(h!==void 0)if(Array.isArray(l))for(let v=0,S=f.length;v<S;v++){let M=f[v],_=l[M.materialIndex],x=Math.max(M.start,p.start),A=Math.min(h.count,Math.min(M.start+M.count,p.start+p.count));for(let E=x,R=A;E<R;E+=3){let z=E,I=E+1,L=E+2;if(a=ts(this,_,t,r,u,d,m,z,I,L),a)a.faceIndex=Math.floor(E/3),a.face.materialIndex=M.materialIndex,s.push(a)}}else{let v=Math.max(0,p.start),S=Math.min(h.count,p.start+p.count);for(let M=v,_=S;M<_;M+=3){let x=M,A=M+1,E=M+2;if(a=ts(this,l,t,r,u,d,m,x,A,E),a)a.faceIndex=Math.floor(M/3),s.push(a)}}}}function el(t,s,r,a,o,l,c,h){let u;if(s.side===1)u=a.intersectTriangle(c,l,o,!0,h);else u=a.intersectTriangle(o,l,c,s.side===0,h);if(u===null)return null;ji.copy(h),ji.applyMatrix4(t.matrixWorld);let d=r.ray.origin.distanceTo(ji);if(d<r.near||d>r.far)return null;return{distance:d,point:ji.clone(),object:t}}function ts(t,s,r,a,o,l,c,h,u,d){t.getVertexPosition(h,Ji),t.getVertexPosition(u,$i),t.getVertexPosition(d,Ki);let m=el(t,s,r,a,Ji,$i,Ki,sa);if(m){let f=new D;if(ke.getBarycoord(sa,Ji,$i,Ki,f),o)m.uv=ke.getInterpolatedAttribute(o,h,u,d,f,new Mt);if(l)m.uv1=ke.getInterpolatedAttribute(l,h,u,d,f,new Mt);if(c){if(m.normal=ke.getInterpolatedAttribute(c,h,u,d,f,new D),m.normal.dot(a.direction)>0)m.normal.multiplyScalar(-1)}let p={a:h,b:u,c:d,normal:new D,materialIndex:0};ke.getNormal(Ji,$i,Ki,p.normal),m.face=p,m.barycoord=f}return m}class ge extends Re{constructor(t=1,s=1,r=1,a=1,o=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:s,depth:r,widthSegments:a,heightSegments:o,depthSegments:l};let c=this;a=Math.floor(a),o=Math.floor(o),l=Math.floor(l);let h=[],u=[],d=[],m=[],f=0,p=0;v("z","y","x",-1,-1,r,s,t,l,o,0),v("z","y","x",1,-1,r,s,-t,l,o,1),v("x","z","y",1,1,t,r,s,a,l,2),v("x","z","y",1,-1,t,r,-s,a,l,3),v("x","y","z",1,-1,t,s,r,a,o,4),v("x","y","z",-1,-1,t,s,-r,a,o,5),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(m,2));function v(S,M,_,x,A,E,R,z,I,L,W){let b=E/I,T=R/L,U=E/2,k=R/2,V=z/2,Y=I+1,Q=L+1,q=0,nt=0,X=new D;for(let ct=0;ct<Q;ct++){let lt=ct*T-k;for(let Ut=0;Ut<Y;Ut++){let Yt=Ut*b-U;X[S]=Yt*x,X[M]=lt*A,X[_]=V,u.push(X.x,X.y,X.z),X[S]=0,X[M]=0,X[_]=z>0?1:-1,d.push(X.x,X.y,X.z),m.push(Ut/I),m.push(1-ct/L),q+=1}}for(let ct=0;ct<L;ct++)for(let lt=0;lt<I;lt++){let Ut=f+lt+Y*ct,Yt=f+lt+Y*(ct+1),K=f+(lt+1)+Y*(ct+1),rt=f+(lt+1)+Y*ct;h.push(Ut,Yt,rt),h.push(Yt,K,rt),nt+=6}c.addGroup(p,nt,W),p+=nt,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function li(t){let s={};for(let r in t){s[r]={};for(let a in t[r]){let o=t[r][a];if(o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion))if(o.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),s[r][a]=null;else s[r][a]=o.clone();else if(Array.isArray(o))s[r][a]=o.slice();else s[r][a]=o}}return s}function Ne(t){let s={};for(let r=0;r<t.length;r++){let a=li(t[r]);for(let o in a)s[o]=a[o]}return s}function nl(t){let s=[];for(let r=0;r<t.length;r++)s.push(t[r].clone());return s}function $a(t){let s=t.getRenderTarget();if(s===null)return t.outputColorSpace;if(s.isXRRenderTarget===!0)return s.texture.colorSpace;return ee.workingColorSpace}var il={clone:li,merge:Ne},sl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sl,this.fragmentShader=rl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=nl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let s=super.toJSON(t);s.glslVersion=this.glslVersion,s.uniforms={};for(let a in this.uniforms){let l=this.uniforms[a].value;if(l&&l.isTexture)s.uniforms[a]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)s.uniforms[a]={type:"c",value:l.getHex()};else if(l&&l.isVector2)s.uniforms[a]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)s.uniforms[a]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)s.uniforms[a]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)s.uniforms[a]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)s.uniforms[a]={type:"m4",value:l.toArray()};else s.uniforms[a]={value:l}}if(Object.keys(this.defines).length>0)s.defines=this.defines;s.vertexShader=this.vertexShader,s.fragmentShader=this.fragmentShader,s.lights=this.lights,s.clipping=this.clipping;let r={};for(let a in this.extensions)if(this.extensions[a]===!0)r[a]=!0;if(Object.keys(r).length>0)s.extensions=r;return s}}class yr extends me{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=2000}copy(t,s){return super.copy(t,s),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,s){super.updateWorldMatrix(t,s),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var _n=new D,ra=new Mt,aa=new Mt;class Le extends yr{constructor(t=50,s=1,r=0.1,a=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=s,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,s){return super.copy(t,s),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let s=0.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(s),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Rs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,s,r){_n.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),r.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,s){return this.getViewBounds(t,ra,aa),s.subVectors(aa,ra)}setViewOffset(t,s,r,a,o,l){if(this.aspect=t/s,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=s,this.view.offsetX=r,this.view.offsetY=a,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,s=t*Math.tan(Rs*0.5*this.fov)/this.zoom,r=2*s,a=this.aspect*r,o=-0.5*a,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;o+=l.offsetX*a/h,s-=l.offsetY*r/u,a*=l.width/h,r*=l.height/u}let c=this.filmOffset;if(c!==0)o+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(o,o+a,s,s-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let s=super.toJSON(t);if(s.object.fov=this.fov,s.object.zoom=this.zoom,s.object.near=this.near,s.object.far=this.far,s.object.focus=this.focus,s.object.aspect=this.aspect,this.view!==null)s.object.view=Object.assign({},this.view);return s.object.filmGauge=this.filmGauge,s.object.filmOffset=this.filmOffset,s}}var Qn=-90,jn=1;class Ka extends me{constructor(t,s,r){super();this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Le(Qn,jn,t,s);a.layers=this.layers,this.add(a);let o=new Le(Qn,jn,t,s);o.layers=this.layers,this.add(o);let l=new Le(Qn,jn,t,s);l.layers=this.layers,this.add(l);let c=new Le(Qn,jn,t,s);c.layers=this.layers,this.add(c);let h=new Le(Qn,jn,t,s);h.layers=this.layers,this.add(h);let u=new Le(Qn,jn,t,s);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,s=this.children.concat(),[r,a,o,l,c,h]=s;for(let u of s)this.remove(u);if(t===2000)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of s)this.add(u),u.updateMatrixWorld()}update(t,s){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:a}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[o,l,c,h,u,d]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,a),t.render(s,o),t.setRenderTarget(r,1,a),t.render(s,l),t.setRenderTarget(r,2,a),t.render(s,c),t.setRenderTarget(r,3,a),t.render(s,h),t.setRenderTarget(r,4,a),t.render(s,u),r.texture.generateMipmaps=S,t.setRenderTarget(r,5,a),t.render(s,d),t.setRenderTarget(m,f,p),t.xr.enabled=v,r.texture.needsPMREMUpdate=!0}}class Mr extends De{constructor(t,s,r,a,o,l,c,h,u,d){t=t!==void 0?t:[],s=s!==void 0?s:301;super(t,s,r,a,o,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qa extends yn{constructor(t=1,s={}){super(t,t,s);this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},a=[r,r,r,r,r,r];this.texture=new Mr(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=s.generateMipmaps!==void 0?s.generateMipmaps:!1,this.texture.minFilter=s.minFilter!==void 0?s.minFilter:1006}fromEquirectangularTexture(t,s){this.texture.type=s.type,this.texture.colorSpace=s.colorSpace,this.texture.generateMipmaps=s.generateMipmaps,this.texture.minFilter=s.minFilter,this.texture.magFilter=s.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ge(5,5,5),o=new ln({name:"CubemapFromEquirect",uniforms:li(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=s;let l=new kt(a,o),c=s.minFilter;if(s.minFilter===1008)s.minFilter=1006;return new Ka(1,10,this).update(t,l),s.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,s,r,a){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(s,r,a);t.setRenderTarget(o)}}var Js=new D,al=new D,ol=new Wt;class xn{constructor(t=new D(1,0,0),s=0){this.isPlane=!0,this.normal=t,this.constant=s}set(t,s){return this.normal.copy(t),this.constant=s,this}setComponents(t,s,r,a){return this.normal.set(t,s,r),this.constant=a,this}setFromNormalAndCoplanarPoint(t,s){return this.normal.copy(t),this.constant=-s.dot(this.normal),this}setFromCoplanarPoints(t,s,r){let a=Js.subVectors(r,s).cross(al.subVectors(t,s)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,s){return s.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,s){let r=t.delta(Js),a=this.normal.dot(r);if(a===0){if(this.distanceToPoint(t.start)===0)return s.copy(t.start);return null}let o=-(t.start.dot(this.normal)+this.constant)/a;if(o<0||o>1)return null;return s.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let s=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return s<0&&r>0||r<0&&s>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,s){let r=s||ol.getNormalMatrix(t),a=this.coplanarPoint(Js).applyMatrix4(t),o=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Rn=new Nn,es=new D;class gs{constructor(t=new xn,s=new xn,r=new xn,a=new xn,o=new xn,l=new xn){this.planes=[t,s,r,a,o,l]}set(t,s,r,a,o,l){let c=this.planes;return c[0].copy(t),c[1].copy(s),c[2].copy(r),c[3].copy(a),c[4].copy(o),c[5].copy(l),this}copy(t){let s=this.planes;for(let r=0;r<6;r++)s[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,s=2000){let r=this.planes,a=t.elements,o=a[0],l=a[1],c=a[2],h=a[3],u=a[4],d=a[5],m=a[6],f=a[7],p=a[8],v=a[9],S=a[10],M=a[11],_=a[12],x=a[13],A=a[14],E=a[15];if(r[0].setComponents(h-o,f-u,M-p,E-_).normalize(),r[1].setComponents(h+o,f+u,M+p,E+_).normalize(),r[2].setComponents(h+l,f+d,M+v,E+x).normalize(),r[3].setComponents(h-l,f-d,M-v,E-x).normalize(),r[4].setComponents(h-c,f-m,M-S,E-A).normalize(),s===2000)r[5].setComponents(h+c,f+m,M+S,E+A).normalize();else if(s===2001)r[5].setComponents(c,m,S,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+s);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let s=t.geometry;if(s.boundingSphere===null)s.computeBoundingSphere();Rn.copy(s.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){return Rn.center.set(0,0,0),Rn.radius=0.7071067811865476,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){let s=this.planes,r=t.center,a=-t.radius;for(let o=0;o<6;o++)if(s[o].distanceToPoint(r)<a)return!1;return!0}intersectsBox(t){let s=this.planes;for(let r=0;r<6;r++){let a=s[r];if(es.x=a.normal.x>0?t.max.x:t.min.x,es.y=a.normal.y>0?t.max.y:t.min.y,es.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(es)<0)return!1}return!0}containsPoint(t){let s=this.planes;for(let r=0;r<6;r++)if(s[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ja(){let t=null,s=!1,r=null,a=null;function o(l,c){r(l,c),a=t.requestAnimationFrame(o)}return{start:function(){if(s===!0)return;if(r===null)return;a=t.requestAnimationFrame(o),s=!0},stop:function(){t.cancelAnimationFrame(a),s=!1},setAnimationLoop:function(l){r=l},setContext:function(l){t=l}}}function ll(t){let s=new WeakMap;function r(h,u){let{array:d,usage:m}=h,f=d.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,d,m),h.onUploadCallback();let v;if(d instanceof Float32Array)v=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)v=t.HALF_FLOAT;else v=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=t.SHORT;else if(d instanceof Uint32Array)v=t.UNSIGNED_INT;else if(d instanceof Int32Array)v=t.INT;else if(d instanceof Int8Array)v=t.BYTE;else if(d instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:f}}function a(h,u,d){let{array:m,updateRanges:f}=u;if(t.bindBuffer(d,h),f.length===0)t.bufferSubData(d,0,m);else{f.sort((v,S)=>v.start-S.start);let p=0;for(let v=1;v<f.length;v++){let S=f[p],M=f[v];if(M.start<=S.start+S.count+1)S.count=Math.max(S.count,M.start+M.count-S.start);else++p,f[p]=M}f.length=p+1;for(let v=0,S=f.length;v<S;v++){let M=f[v];t.bufferSubData(d,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(h){if(h.isInterleavedBufferAttribute)h=h.data;return s.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=s.get(h);if(u)t.deleteBuffer(u.buffer),s.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let m=s.get(h);if(!m||m.version<h.version)s.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=s.get(h);if(d===void 0)s.set(h,r(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,h,u),d.version=h.version}}return{get:o,remove:l,update:c}}class Fn extends Re{constructor(t=1,s=1,r=1,a=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:s,widthSegments:r,heightSegments:a};let o=t/2,l=s/2,c=Math.floor(r),h=Math.floor(a),u=c+1,d=h+1,m=t/c,f=s/h,p=[],v=[],S=[],M=[];for(let _=0;_<d;_++){let x=_*f-l;for(let A=0;A<u;A++){let E=A*m-o;v.push(E,-x,0),S.push(0,0,1),M.push(A/c),M.push(1-_/h)}}for(let _=0;_<h;_++)for(let x=0;x<c;x++){let A=x+u*_,E=x+u*(_+1),R=x+1+u*(_+1),z=x+1+u*_;p.push(A,E,z),p.push(E,R,z)}this.setIndex(p),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}var cl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hl=`#ifdef USE_ALPHAHASH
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
#endif`,ul=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ml=`#ifdef USE_AOMAP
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
#endif`,gl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_l=`#ifdef USE_BATCHING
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
#endif`,xl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ml=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sl=`#ifdef USE_IRIDESCENCE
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
#endif`,El=`#ifdef USE_BUMPMAP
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
#endif`,bl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Al=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Il=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ll=`#define PI 3.141592653589793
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
} // validated`,Dl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ul=`vec3 transformedNormal = objectNormal;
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
#endif`,Nl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ol=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kl=`#ifdef USE_ENVMAP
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
#endif`,Gl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wl=`#ifdef USE_ENVMAP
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
#endif`,Vl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xl=`#ifdef USE_ENVMAP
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
#endif`,ql=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$l=`#ifdef USE_GRADIENTMAP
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
}`,Kl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ql=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tc=`uniform bool receiveShadow;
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
#endif`,ec=`#ifdef USE_ENVMAP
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
#endif`,nc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ic=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ac=`PhysicalMaterial material;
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
#endif`,oc=`struct PhysicalMaterial {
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
}`,lc=`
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
#endif`;var cc=`#if defined( RE_IndirectDiffuse )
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
#endif`,hc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_c=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xc=`#if defined( USE_POINTS_UV )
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
#endif`,vc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ec=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bc=`#ifdef USE_MORPHTARGETS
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
#endif`,Tc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ac=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ic=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pc=`#ifdef USE_NORMALMAP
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
#endif`,Lc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yc=`float getShadowMask() {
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
}`,Zc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jc=`#ifdef USE_SKINNING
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
#endif`,$c=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kc=`#ifdef USE_SKINNING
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
#endif`,Qc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,th=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nh=`#ifdef USE_TRANSMISSION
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
#endif`,ih=`#ifdef USE_TRANSMISSION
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ah=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ch=`uniform sampler2D t2D;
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
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ph=`#include <common>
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
}`,mh=`#if DEPTH_PACKING == 3200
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
}`,gh=`#define DISTANCE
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
}`,_h=`#define DISTANCE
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
}`,xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yh=`uniform float scale;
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
}`,Mh=`uniform vec3 diffuse;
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
}`,Sh=`#include <common>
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
}`,Eh=`uniform vec3 diffuse;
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
}`,bh=`#define LAMBERT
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
}`,Th=`#define LAMBERT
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
}`,wh=`#define MATCAP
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
}`,Ah=`#define MATCAP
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
}`,Rh=`#define NORMAL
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
}`,Ch=`#define NORMAL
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
}`,Ih=`#define PHONG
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
}`,Ph=`#define PHONG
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
}`,Lh=`#define STANDARD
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
}`,Dh=`#define STANDARD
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
}`,Uh=`#define TOON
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
}`,Nh=`#define TOON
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
}`,Fh=`uniform float size;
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
}`,Oh=`uniform vec3 diffuse;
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
}`,Bh=`#include <common>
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
}`,zh=`uniform vec3 color;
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
}`,Hh=`uniform float rotation;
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
}`,kh=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:cl,alphahash_pars_fragment:hl,alphamap_fragment:ul,alphamap_pars_fragment:dl,alphatest_fragment:fl,alphatest_pars_fragment:pl,aomap_fragment:ml,aomap_pars_fragment:gl,batching_pars_vertex:_l,batching_vertex:xl,begin_vertex:vl,beginnormal_vertex:yl,bsdfs:Ml,iridescence_fragment:Sl,bumpmap_pars_fragment:El,clipping_planes_fragment:bl,clipping_planes_pars_fragment:Tl,clipping_planes_pars_vertex:wl,clipping_planes_vertex:Al,color_fragment:Rl,color_pars_fragment:Cl,color_pars_vertex:Il,color_vertex:Pl,common:Ll,cube_uv_reflection_fragment:Dl,defaultnormal_vertex:Ul,displacementmap_pars_vertex:Nl,displacementmap_vertex:Fl,emissivemap_fragment:Ol,emissivemap_pars_fragment:Bl,colorspace_fragment:zl,colorspace_pars_fragment:Hl,envmap_fragment:kl,envmap_common_pars_fragment:Gl,envmap_pars_fragment:Wl,envmap_pars_vertex:Vl,envmap_physical_pars_fragment:ec,envmap_vertex:Xl,fog_vertex:ql,fog_pars_vertex:Yl,fog_fragment:Zl,fog_pars_fragment:Jl,gradientmap_pars_fragment:$l,lightmap_pars_fragment:Kl,lights_lambert_fragment:Ql,lights_lambert_pars_fragment:jl,lights_pars_begin:tc,lights_toon_fragment:nc,lights_toon_pars_fragment:ic,lights_phong_fragment:sc,lights_phong_pars_fragment:rc,lights_physical_fragment:ac,lights_physical_pars_fragment:oc,lights_fragment_begin:lc,lights_fragment_maps:cc,lights_fragment_end:hc,logdepthbuf_fragment:uc,logdepthbuf_pars_fragment:dc,logdepthbuf_pars_vertex:fc,logdepthbuf_vertex:pc,map_fragment:mc,map_pars_fragment:gc,map_particle_fragment:_c,map_particle_pars_fragment:xc,metalnessmap_fragment:vc,metalnessmap_pars_fragment:yc,morphinstance_vertex:Mc,morphcolor_vertex:Sc,morphnormal_vertex:Ec,morphtarget_pars_vertex:bc,morphtarget_vertex:Tc,normal_fragment_begin:wc,normal_fragment_maps:Ac,normal_pars_fragment:Rc,normal_pars_vertex:Cc,normal_vertex:Ic,normalmap_pars_fragment:Pc,clearcoat_normal_fragment_begin:Lc,clearcoat_normal_fragment_maps:Dc,clearcoat_pars_fragment:Uc,iridescence_pars_fragment:Nc,opaque_fragment:Fc,packing:Oc,premultiplied_alpha_fragment:Bc,project_vertex:zc,dithering_fragment:Hc,dithering_pars_fragment:kc,roughnessmap_fragment:Gc,roughnessmap_pars_fragment:Wc,shadowmap_pars_fragment:Vc,shadowmap_pars_vertex:Xc,shadowmap_vertex:qc,shadowmask_pars_fragment:Yc,skinbase_vertex:Zc,skinning_pars_vertex:Jc,skinning_vertex:$c,skinnormal_vertex:Kc,specularmap_fragment:Qc,specularmap_pars_fragment:jc,tonemapping_fragment:th,tonemapping_pars_fragment:eh,transmission_fragment:nh,transmission_pars_fragment:ih,uv_pars_fragment:sh,uv_pars_vertex:rh,uv_vertex:ah,worldpos_vertex:oh,background_vert:lh,background_frag:ch,backgroundCube_vert:hh,backgroundCube_frag:uh,cube_vert:dh,cube_frag:fh,depth_vert:ph,depth_frag:mh,distanceRGBA_vert:gh,distanceRGBA_frag:_h,equirect_vert:xh,equirect_frag:vh,linedashed_vert:yh,linedashed_frag:Mh,meshbasic_vert:Sh,meshbasic_frag:Eh,meshlambert_vert:bh,meshlambert_frag:Th,meshmatcap_vert:wh,meshmatcap_frag:Ah,meshnormal_vert:Rh,meshnormal_frag:Ch,meshphong_vert:Ih,meshphong_frag:Ph,meshphysical_vert:Lh,meshphysical_frag:Dh,meshtoon_vert:Uh,meshtoon_frag:Nh,points_vert:Fh,points_frag:Oh,shadow_vert:Bh,shadow_frag:zh,sprite_vert:Hh,sprite_frag:kh},ft={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Mt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ze={basic:{uniforms:Ne([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([ft.lights,ft.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ze.physical={uniforms:Ne([Ze.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ns={r:0,b:0,g:0},Cn=new $e,Gh=new re;function Wh(t,s,r,a,o,l,c){let h=new Ht(0),u=l===!0?0:1,d,m,f=null,p=0,v=null;function S(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture)E=(A.backgroundBlurriness>0?r:s).get(E);return E}function M(A){let E=!1,R=S(A);if(R===null)x(h,u);else if(R&&R.isColor)x(R,1),E=!0;let z=t.xr.getEnvironmentBlendMode();if(z==="additive")a.buffers.color.setClear(0,0,0,1,c);else if(z==="alpha-blend")a.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||E)a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function _(A,E){let R=S(E);if(R&&(R.isCubeTexture||R.mapping===306)){if(m===void 0)m=new kt(new ge(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:li(Ze.backgroundCube.uniforms),vertexShader:Ze.backgroundCube.vertexShader,fragmentShader:Ze.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m);if(Cn.copy(E.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)Cn.y*=-1,Cn.z*=-1;if(m.material.uniforms.envMap.value=R,m.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Gh.makeRotationFromEuler(Cn)),m.material.toneMapped=ee.getTransfer(R.colorSpace)!=="srgb",f!==R||p!==R.version||v!==t.toneMapping)m.material.needsUpdate=!0,f=R,p=R.version,v=t.toneMapping;m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)}else if(R&&R.isTexture){if(d===void 0)d=new kt(new Fn(2,2),new ln({name:"BackgroundMaterial",uniforms:li(Ze.background.uniforms),vertexShader:Ze.background.vertexShader,fragmentShader:Ze.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d);if(d.material.uniforms.t2D.value=R,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=ee.getTransfer(R.colorSpace)!=="srgb",R.matrixAutoUpdate===!0)R.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(R.matrix),f!==R||p!==R.version||v!==t.toneMapping)d.material.needsUpdate=!0,f=R,p=R.version,v=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function x(A,E){A.getRGB(ns,$a(t)),a.buffers.color.setClear(ns.r,ns.g,ns.b,E,c)}return{getClearColor:function(){return h},setClearColor:function(A,E=1){h.set(A),u=E,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,x(h,u)},render:M,addToRenderList:_}}function Vh(t,s){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),a={},o=p(null),l=o,c=!1;function h(T,U,k,V,Y){let Q=!1,q=f(V,k,U);if(l!==q)l=q,d(l.object);if(Q=v(T,V,k,Y),Q)S(T,V,k,Y);if(Y!==null)s.update(Y,t.ELEMENT_ARRAY_BUFFER);if(Q||c){if(c=!1,R(T,U,k,V),Y!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,s.get(Y).buffer)}}function u(){return t.createVertexArray()}function d(T){return t.bindVertexArray(T)}function m(T){return t.deleteVertexArray(T)}function f(T,U,k){let V=k.wireframe===!0,Y=a[T.id];if(Y===void 0)Y={},a[T.id]=Y;let Q=Y[U.id];if(Q===void 0)Q={},Y[U.id]=Q;let q=Q[V];if(q===void 0)q=p(u()),Q[V]=q;return q}function p(T){let U=[],k=[],V=[];for(let Y=0;Y<r;Y++)U[Y]=0,k[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:V,object:T,attributes:{},index:null}}function v(T,U,k,V){let Y=l.attributes,Q=U.attributes,q=0,nt=k.getAttributes();for(let X in nt)if(nt[X].location>=0){let lt=Y[X],Ut=Q[X];if(Ut===void 0){if(X==="instanceMatrix"&&T.instanceMatrix)Ut=T.instanceMatrix;if(X==="instanceColor"&&T.instanceColor)Ut=T.instanceColor}if(lt===void 0)return!0;if(lt.attribute!==Ut)return!0;if(Ut&&lt.data!==Ut.data)return!0;q++}if(l.attributesNum!==q)return!0;if(l.index!==V)return!0;return!1}function S(T,U,k,V){let Y={},Q=U.attributes,q=0,nt=k.getAttributes();for(let X in nt)if(nt[X].location>=0){let lt=Q[X];if(lt===void 0){if(X==="instanceMatrix"&&T.instanceMatrix)lt=T.instanceMatrix;if(X==="instanceColor"&&T.instanceColor)lt=T.instanceColor}let Ut={};if(Ut.attribute=lt,lt&&lt.data)Ut.data=lt.data;Y[X]=Ut,q++}l.attributes=Y,l.attributesNum=q,l.index=V}function M(){let T=l.newAttributes;for(let U=0,k=T.length;U<k;U++)T[U]=0}function _(T){x(T,0)}function x(T,U){let k=l.newAttributes,V=l.enabledAttributes,Y=l.attributeDivisors;if(k[T]=1,V[T]===0)t.enableVertexAttribArray(T),V[T]=1;if(Y[T]!==U)t.vertexAttribDivisor(T,U),Y[T]=U}function A(){let T=l.newAttributes,U=l.enabledAttributes;for(let k=0,V=U.length;k<V;k++)if(U[k]!==T[k])t.disableVertexAttribArray(k),U[k]=0}function E(T,U,k,V,Y,Q,q){if(q===!0)t.vertexAttribIPointer(T,U,k,Y,Q);else t.vertexAttribPointer(T,U,k,V,Y,Q)}function R(T,U,k,V){M();let Y=V.attributes,Q=k.getAttributes(),q=U.defaultAttributeValues;for(let nt in Q){let X=Q[nt];if(X.location>=0){let ct=Y[nt];if(ct===void 0){if(nt==="instanceMatrix"&&T.instanceMatrix)ct=T.instanceMatrix;if(nt==="instanceColor"&&T.instanceColor)ct=T.instanceColor}if(ct!==void 0){let lt=ct.normalized,Ut=ct.itemSize,Yt=s.get(ct);if(Yt===void 0)continue;let{buffer:K,type:rt,bytesPerElement:Tt}=Yt,Ct=rt===t.INT||rt===t.UNSIGNED_INT||ct.gpuType===1013;if(ct.isInterleavedBufferAttribute){let ut=ct.data,Lt=ut.stride,ne=ct.offset;if(ut.isInstancedInterleavedBuffer){for(let Jt=0;Jt<X.locationSize;Jt++)x(X.location+Jt,ut.meshPerAttribute);if(T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=ut.meshPerAttribute*ut.count}else for(let Jt=0;Jt<X.locationSize;Jt++)_(X.location+Jt);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Jt=0;Jt<X.locationSize;Jt++)E(X.location+Jt,Ut/X.locationSize,rt,lt,Lt*Tt,(ne+Ut/X.locationSize*Jt)*Tt,Ct)}else{if(ct.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)x(X.location+ut,ct.meshPerAttribute);if(T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=ct.meshPerAttribute*ct.count}else for(let ut=0;ut<X.locationSize;ut++)_(X.location+ut);t.bindBuffer(t.ARRAY_BUFFER,K);for(let ut=0;ut<X.locationSize;ut++)E(X.location+ut,Ut/X.locationSize,rt,lt,Ut*Tt,Ut/X.locationSize*ut*Tt,Ct)}}else if(q!==void 0){let lt=q[nt];if(lt!==void 0)switch(lt.length){case 2:t.vertexAttrib2fv(X.location,lt);break;case 3:t.vertexAttrib3fv(X.location,lt);break;case 4:t.vertexAttrib4fv(X.location,lt);break;default:t.vertexAttrib1fv(X.location,lt)}}}}A()}function z(){W();for(let T in a){let U=a[T];for(let k in U){let V=U[k];for(let Y in V)m(V[Y].object),delete V[Y];delete U[k]}delete a[T]}}function I(T){if(a[T.id]===void 0)return;let U=a[T.id];for(let k in U){let V=U[k];for(let Y in V)m(V[Y].object),delete V[Y];delete U[k]}delete a[T.id]}function L(T){for(let U in a){let k=a[U];if(k[T.id]===void 0)continue;let V=k[T.id];for(let Y in V)m(V[Y].object),delete V[Y];delete k[T.id]}}function W(){if(b(),c=!0,l===o)return;l=o,d(l.object)}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:W,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:_,disableUnusedAttributes:A}}function Xh(t,s,r){let a;function o(d){a=d}function l(d,m){t.drawArrays(a,d,m),r.update(m,a,1)}function c(d,m,f){if(f===0)return;t.drawArraysInstanced(a,d,m,f),r.update(m,a,f)}function h(d,m,f){if(f===0)return;s.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,m,0,f);let v=0;for(let S=0;S<f;S++)v+=m[S];r.update(v,a,1)}function u(d,m,f,p){if(f===0)return;let v=s.get("WEBGL_multi_draw");if(v===null)for(let S=0;S<d.length;S++)c(d[S],m[S],p[S]);else{v.multiDrawArraysInstancedWEBGL(a,d,0,m,0,p,0,f);let S=0;for(let M=0;M<f;M++)S+=m[M]*p[M];r.update(S,a,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qh(t,s,r,a){let o;function l(){if(o!==void 0)return o;if(s.has("EXT_texture_filter_anisotropic")===!0){let L=s.get("EXT_texture_filter_anisotropic");o=t.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(L){if(L!==1023&&a.convert(L)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(L){let W=L===1016&&(s.has("EXT_color_buffer_half_float")||s.has("EXT_color_buffer_float"));if(L!==1009&&a.convert(L)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==1015&&!W)return!1;return!0}function u(L){if(L==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=r.precision!==void 0?r.precision:"highp",m=u(d);if(m!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m;let f=r.logarithmicDepthBuffer===!0,p=r.reverseDepthBuffer===!0&&s.has("EXT_clip_control"),v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),R=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),z=S>0,I=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:v,maxVertexTextures:S,maxTextureSize:M,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:R,vertexTextures:z,maxSamples:I}}function Yh(t){let s=this,r=null,a=0,o=!1,l=!1,c=new xn,h=new Wt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let v=f.length!==0||p||a!==0||o;return o=p,a=f.length,v},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(f,p){r=m(f,p,0)},this.setState=function(f,p,v){let{clippingPlanes:S,clipIntersection:M,clipShadows:_}=f,x=t.get(f);if(!o||S===null||S.length===0||l&&!_)if(l)m(null);else d();else{let A=l?0:a,E=A*4,R=x.clippingState||null;u.value=R,R=m(S,p,E,v);for(let z=0;z!==E;++z)R[z]=r[z];x.clippingState=R,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==r)u.value=r,u.needsUpdate=a>0;s.numPlanes=a,s.numIntersection=0}function m(f,p,v,S){let M=f!==null?f.length:0,_=null;if(M!==0){if(_=u.value,S!==!0||_===null){let x=v+M*4,A=p.matrixWorldInverse;if(h.getNormalMatrix(A),_===null||_.length<x)_=new Float32Array(x);for(let E=0,R=v;E!==M;++E,R+=4)c.copy(f[E]).applyMatrix4(A,h),c.normal.toArray(_,R),_[R+3]=c.constant}u.value=_,u.needsUpdate=!0}return s.numPlanes=M,s.numIntersection=0,_}}function Zh(t){let s=new WeakMap;function r(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function a(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(s.has(c)){let u=s.get(c).texture;return r(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Qa(u.height);return d.fromEquirectangularTexture(t,c),s.set(c,d),c.addEventListener("dispose",o),r(d.texture,c.mapping)}else return null}}return c}function o(c){let h=c.target;h.removeEventListener("dispose",o);let u=s.get(h);if(u!==void 0)s.delete(h),u.dispose()}function l(){s=new WeakMap}return{get:a,dispose:l}}class Sr extends yr{constructor(t=-1,s=1,r=1,a=-1,o=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=s,this.top=r,this.bottom=a,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,s){return super.copy(t,s),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,s,r,a,o,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=s,this.view.offsetX=r,this.view.offsetY=a,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),s=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,o=r-t,l=r+t,c=a+s,h=a-s;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,l=o+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let s=super.toJSON(t);if(s.object.zoom=this.zoom,s.object.left=this.left,s.object.right=this.right,s.object.top=this.top,s.object.bottom=this.bottom,s.object.near=this.near,s.object.far=this.far,this.view!==null)s.object.view=Object.assign({},this.view);return s}}var ai=4,oa=[0.125,0.215,0.35,0.446,0.526,0.582],Ln=20,$s=new Sr,la=new Ht,Ks=null,Qs=0,js=0,tr=!1,Pn=(1+Math.sqrt(5))/2,ti=1/Pn,ca=[new D(-Pn,ti,0),new D(Pn,ti,0),new D(-ti,0,Pn),new D(ti,0,Pn),new D(0,Pn,-ti),new D(0,Pn,ti),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class cr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,s=0,r=0.1,a=100){Ks=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,r,a,o),s>0)this._blur(o,0,0,s);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,s=null){return this._fromTexture(t,s)}fromCubemap(t,s=null){return this._fromTexture(t,s)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=da(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ua(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ks,Qs,js),this._renderer.xr.enabled=tr,t.scissorTest=!1,is(t,0,0,t.width,t.height)}_fromTexture(t,s){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Ks=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=s||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),s=4*this._cubeSize,r={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},a=ha(t,s,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==s){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ha(t,s,r);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jh(o)),this._blurMaterial=$h(o,t,s)}return a}_compileMaterial(t){let s=new kt(this._lodPlanes[0],t);this._renderer.compile(s,$s)}_sceneToCubeUV(t,s,r,a){let c=new Le(90,1,s,r),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:m,toneMapping:f}=d;d.getClearColor(la),d.toneMapping=0,d.autoClear=!1;let p=new Li({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),v=new kt(new ge,p),S=!1,M=t.background;if(M){if(M.isColor)p.color.copy(M),t.background=null,S=!0}else p.color.copy(la),S=!0;for(let _=0;_<6;_++){let x=_%3;if(x===0)c.up.set(0,h[_],0),c.lookAt(u[_],0,0);else if(x===1)c.up.set(0,0,h[_]),c.lookAt(0,u[_],0);else c.up.set(0,h[_],0),c.lookAt(0,0,u[_]);let A=this._cubeSize;if(is(a,x*A,_>2?A:0,A,A),d.setRenderTarget(a),S)d.render(v,c);d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=m,t.background=M}_textureToCubeUV(t,s){let r=this._renderer,a=t.mapping===301||t.mapping===302;if(a){if(this._cubemapMaterial===null)this._cubemapMaterial=da();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=ua();let o=a?this._cubemapMaterial:this._equirectMaterial,l=new kt(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let h=this._cubeSize;is(s,0,0,3*h,2*h),r.setRenderTarget(s),r.render(l,$s)}_applyPMREM(t){let s=this._renderer,r=s.autoClear;s.autoClear=!1;let a=this._lodPlanes.length;for(let o=1;o<a;o++){let l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=ca[(a-o-1)%ca.length];this._blur(t,o-1,o,l,c)}s.autoClear=r}_blur(t,s,r,a,o){let l=this._pingPongRenderTarget;this._halfBlur(t,l,s,r,a,"latitudinal",o),this._halfBlur(l,t,r,r,a,"longitudinal",o)}_halfBlur(t,s,r,a,o,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,m=new kt(this._lodPlanes[a],u),f=u.uniforms,p=this._sizeLods[r]-1,v=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Ln-1),S=o/v,M=isFinite(o)?1+Math.floor(d*S):Ln;if(M>Ln)console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ln}`);let _=[],x=0;for(let I=0;I<Ln;++I){let L=I/S,W=Math.exp(-L*L/2);if(_.push(W),I===0)x+=W;else if(I<M)x+=2*W}for(let I=0;I<_.length;I++)_[I]=_[I]/x;if(f.envMap.value=t.texture,f.samples.value=M,f.weights.value=_,f.latitudinal.value=l==="latitudinal",c)f.poleAxis.value=c;let{_lodMax:A}=this;f.dTheta.value=v,f.mipInt.value=A-r;let E=this._sizeLods[a],R=3*E*(a>A-ai?a-A+ai:0),z=4*(this._cubeSize-E);is(s,R,z,3*E,2*E),h.setRenderTarget(s),h.render(m,$s)}}function Jh(t){let s=[],r=[],a=[],o=t,l=t-ai+1+oa.length;for(let c=0;c<l;c++){let h=Math.pow(2,o);r.push(h);let u=1/h;if(c>t-ai)u=oa[c-t+ai-1];else if(c===0)u=0;a.push(u);let d=1/(h-2),m=-d,f=1+d,p=[m,m,f,m,f,f,m,m,f,f,m,f],v=6,S=6,M=3,_=2,x=1,A=new Float32Array(M*S*v),E=new Float32Array(_*S*v),R=new Float32Array(x*S*v);for(let I=0;I<v;I++){let L=I%3*2/3-1,W=I>2?0:-1,b=[L,W,0,L+0.6666666666666666,W,0,L+0.6666666666666666,W+1,0,L,W,0,L+0.6666666666666666,W+1,0,L,W+1,0];A.set(b,M*S*I),E.set(p,_*S*I);let T=[I,I,I,I,I,I];R.set(T,x*S*I)}let z=new Re;if(z.setAttribute("position",new be(A,M)),z.setAttribute("uv",new be(E,_)),z.setAttribute("faceIndex",new be(R,x)),s.push(z),o>ai)o--}return{lodPlanes:s,sizeLods:r,sigmas:a}}function ha(t,s,r){let a=new yn(t,s,r);return a.texture.mapping=306,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function is(t,s,r,a,o){t.viewport.set(s,r,a,o),t.scissor.set(s,r,a,o)}function $h(t,s,r){let a=new Float32Array(Ln),o=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Er(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ua(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function da(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Er(){return`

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
	`}function Kh(t){let s=new WeakMap,r=null;function a(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,m=u===301||u===302;if(d||m){let f=s.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(r===null)r=new cr(t);return f=d?r.fromEquirectangular(h,f):r.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,s.set(h,f),f.texture}else if(f!==void 0)return f.texture;else{let v=h.image;if(d&&v&&v.height>0||m&&v&&o(v)){if(r===null)r=new cr(t);return f=d?r.fromEquirectangular(h):r.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,s.set(h,f),h.addEventListener("dispose",l),f.texture}else return null}}}return h}function o(h){let u=0,d=6;for(let m=0;m<d;m++)if(h[m]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=s.get(u);if(d!==void 0)s.delete(u),d.dispose()}function c(){if(s=new WeakMap,r!==null)r.dispose(),r=null}return{get:a,dispose:c}}function Qh(t){let s={};function r(a){if(s[a]!==void 0)return s[a];let o;switch(a){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(a)}return s[a]=o,o}return{has:function(a){return r(a)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(a){let o=r(a);if(o===null)Ai("THREE.WebGLRenderer: "+a+" extension not supported.");return o}}}function jh(t,s,r,a){let o={},l=new WeakMap;function c(f){let p=f.target;if(p.index!==null)s.remove(p.index);for(let S in p.attributes)s.remove(p.attributes[S]);for(let S in p.morphAttributes){let M=p.morphAttributes[S];for(let _=0,x=M.length;_<x;_++)s.remove(M[_])}p.removeEventListener("dispose",c),delete o[p.id];let v=l.get(p);if(v)s.remove(v),l.delete(p);if(a.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;r.memory.geometries--}function h(f,p){if(o[p.id]===!0)return p;return p.addEventListener("dispose",c),o[p.id]=!0,r.memory.geometries++,p}function u(f){let p=f.attributes;for(let S in p)s.update(p[S],t.ARRAY_BUFFER);let v=f.morphAttributes;for(let S in v){let M=v[S];for(let _=0,x=M.length;_<x;_++)s.update(M[_],t.ARRAY_BUFFER)}}function d(f){let p=[],v=f.index,S=f.attributes.position,M=0;if(v!==null){let A=v.array;M=v.version;for(let E=0,R=A.length;E<R;E+=3){let z=A[E+0],I=A[E+1],L=A[E+2];p.push(z,I,I,L,L,z)}}else if(S!==void 0){let A=S.array;M=S.version;for(let E=0,R=A.length/3-1;E<R;E+=3){let z=E+0,I=E+1,L=E+2;p.push(z,I,I,L,L,z)}}else return;let _=new((Xa(p))?vr:xr)(p,1);_.version=M;let x=l.get(f);if(x)s.remove(x);l.set(f,_)}function m(f){let p=l.get(f);if(p){let v=f.index;if(v!==null){if(p.version<v.version)d(f)}}else d(f);return l.get(f)}return{get:h,update:u,getWireframeAttribute:m}}function tu(t,s,r){let a;function o(p){a=p}let l,c;function h(p){l=p.type,c=p.bytesPerElement}function u(p,v){t.drawElements(a,v,l,p*c),r.update(v,a,1)}function d(p,v,S){if(S===0)return;t.drawElementsInstanced(a,v,l,p*c,S),r.update(v,a,S)}function m(p,v,S){if(S===0)return;s.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,l,p,0,S);let _=0;for(let x=0;x<S;x++)_+=v[x];r.update(_,a,1)}function f(p,v,S,M){if(S===0)return;let _=s.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<p.length;x++)d(p[x]/c,v[x],M[x]);else{_.multiDrawElementsInstancedWEBGL(a,v,0,l,p,0,M,0,S);let x=0;for(let A=0;A<S;A++)x+=v[A]*M[A];r.update(x,a,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=f}function eu(t){let s={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,c,h){switch(r.calls++,c){case t.TRIANGLES:r.triangles+=h*(l/3);break;case t.LINES:r.lines+=h*(l/2);break;case t.LINE_STRIP:r.lines+=h*(l-1);break;case t.LINE_LOOP:r.lines+=h*l;break;case t.POINTS:r.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:s,render:r,programs:null,autoReset:!0,reset:o,update:a}}function nu(t,s,r){let a=new WeakMap,o=new le;function l(c,h,u){let d=c.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=m!==void 0?m.length:0,p=a.get(h);if(p===void 0||p.count!==f){let b=function(){L.dispose(),a.delete(h),h.removeEventListener("dispose",b)};if(p!==void 0)p.texture.dispose();let v=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],E=0;if(v===!0)E=1;if(S===!0)E=2;if(M===!0)E=3;let R=h.attributes.position.count*E,z=1;if(R>s.maxTextureSize)z=Math.ceil(R/s.maxTextureSize),R=s.maxTextureSize;let I=new Float32Array(R*z*4*f),L=new mr(I,R,z,f);L.type=1015,L.needsUpdate=!0;let W=E*4;for(let T=0;T<f;T++){let U=_[T],k=x[T],V=A[T],Y=R*z*4*T;for(let Q=0;Q<U.count;Q++){let q=Q*W;if(v===!0)o.fromBufferAttribute(U,Q),I[Y+q+0]=o.x,I[Y+q+1]=o.y,I[Y+q+2]=o.z,I[Y+q+3]=0;if(S===!0)o.fromBufferAttribute(k,Q),I[Y+q+4]=o.x,I[Y+q+5]=o.y,I[Y+q+6]=o.z,I[Y+q+7]=0;if(M===!0)o.fromBufferAttribute(V,Q),I[Y+q+8]=o.x,I[Y+q+9]=o.y,I[Y+q+10]=o.z,I[Y+q+11]=V.itemSize===4?o.w:1}}p={count:f,texture:L,size:new Mt(R,z)},a.set(h,p),h.addEventListener("dispose",b)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,r);else{let v=0;for(let M=0;M<d.length;M++)v+=d[M];let S=h.morphTargetsRelative?1:1-v;u.getUniforms().setValue(t,"morphTargetBaseInfluence",S),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",p.texture,r),u.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:l}}function iu(t,s,r,a){let o=new WeakMap;function l(u){let d=a.render.frame,m=u.geometry,f=s.get(u,m);if(o.get(f)!==d)s.update(f),o.set(f,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(o.get(u)!==d){if(r.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)r.update(u.instanceColor,t.ARRAY_BUFFER);o.set(u,d)}}if(u.isSkinnedMesh){let p=u.skeleton;if(o.get(p)!==d)p.update(),o.set(p,d)}return f}function c(){o=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),r.remove(d.instanceMatrix),d.instanceColor!==null)r.remove(d.instanceColor)}return{update:l,dispose:c}}class br extends De{constructor(t,s,r,a,o,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(r===void 0&&d===1026)r=1014;if(r===void 0&&d===1027)r=1020;super(null,a,o,l,c,h,d,r,u);this.isDepthTexture=!0,this.image={width:t,height:s},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let s=super.toJSON(t);if(this.compareFunction!==null)s.compareFunction=this.compareFunction;return s}}var to=new De,fa=new br(1,1),eo=new mr,no=new Za,io=new Mr,pa=[],ma=[],ga=new Float32Array(16),_a=new Float32Array(9),xa=new Float32Array(4);function ci(t,s,r){let a=t[0];if(a<=0||a>0)return t;let o=s*r,l=pa[o];if(l===void 0)l=new Float32Array(o),pa[o]=l;if(s!==0){a.toArray(l,0);for(let c=1,h=0;c!==s;++c)h+=r,t[c].toArray(l,h)}return l}function ye(t,s){if(t.length!==s.length)return!1;for(let r=0,a=t.length;r<a;r++)if(t[r]!==s[r])return!1;return!0}function Me(t,s){for(let r=0,a=s.length;r<a;r++)t[r]=s[r]}function _s(t,s){let r=ma[s];if(r===void 0)r=new Int32Array(s),ma[s]=r;for(let a=0;a!==s;++a)r[a]=t.allocateTextureUnit();return r}function su(t,s){let r=this.cache;if(r[0]===s)return;t.uniform1f(this.addr,s),r[0]=s}function ru(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)t.uniform2f(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(ye(r,s))return;t.uniform2fv(this.addr,s),Me(r,s)}}function au(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)t.uniform3f(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else if(s.r!==void 0){if(r[0]!==s.r||r[1]!==s.g||r[2]!==s.b)t.uniform3f(this.addr,s.r,s.g,s.b),r[0]=s.r,r[1]=s.g,r[2]=s.b}else{if(ye(r,s))return;t.uniform3fv(this.addr,s),Me(r,s)}}function ou(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)t.uniform4f(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(ye(r,s))return;t.uniform4fv(this.addr,s),Me(r,s)}}function lu(t,s){let r=this.cache,a=s.elements;if(a===void 0){if(ye(r,s))return;t.uniformMatrix2fv(this.addr,!1,s),Me(r,s)}else{if(ye(r,a))return;xa.set(a),t.uniformMatrix2fv(this.addr,!1,xa),Me(r,a)}}function cu(t,s){let r=this.cache,a=s.elements;if(a===void 0){if(ye(r,s))return;t.uniformMatrix3fv(this.addr,!1,s),Me(r,s)}else{if(ye(r,a))return;_a.set(a),t.uniformMatrix3fv(this.addr,!1,_a),Me(r,a)}}function hu(t,s){let r=this.cache,a=s.elements;if(a===void 0){if(ye(r,s))return;t.uniformMatrix4fv(this.addr,!1,s),Me(r,s)}else{if(ye(r,a))return;ga.set(a),t.uniformMatrix4fv(this.addr,!1,ga),Me(r,a)}}function uu(t,s){let r=this.cache;if(r[0]===s)return;t.uniform1i(this.addr,s),r[0]=s}function du(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)t.uniform2i(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(ye(r,s))return;t.uniform2iv(this.addr,s),Me(r,s)}}function fu(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)t.uniform3i(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else{if(ye(r,s))return;t.uniform3iv(this.addr,s),Me(r,s)}}function pu(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)t.uniform4i(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(ye(r,s))return;t.uniform4iv(this.addr,s),Me(r,s)}}function mu(t,s){let r=this.cache;if(r[0]===s)return;t.uniform1ui(this.addr,s),r[0]=s}function gu(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)t.uniform2ui(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(ye(r,s))return;t.uniform2uiv(this.addr,s),Me(r,s)}}function _u(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)t.uniform3ui(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else{if(ye(r,s))return;t.uniform3uiv(this.addr,s),Me(r,s)}}function xu(t,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)t.uniform4ui(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(ye(r,s))return;t.uniform4uiv(this.addr,s),Me(r,s)}}function vu(t,s,r){let a=this.cache,o=r.allocateTextureUnit();if(a[0]!==o)t.uniform1i(this.addr,o),a[0]=o;let l;if(this.type===t.SAMPLER_2D_SHADOW)fa.compareFunction=515,l=fa;else l=to;r.setTexture2D(s||l,o)}function yu(t,s,r){let a=this.cache,o=r.allocateTextureUnit();if(a[0]!==o)t.uniform1i(this.addr,o),a[0]=o;r.setTexture3D(s||no,o)}function Mu(t,s,r){let a=this.cache,o=r.allocateTextureUnit();if(a[0]!==o)t.uniform1i(this.addr,o),a[0]=o;r.setTextureCube(s||io,o)}function Su(t,s,r){let a=this.cache,o=r.allocateTextureUnit();if(a[0]!==o)t.uniform1i(this.addr,o),a[0]=o;r.setTexture2DArray(s||eo,o)}function Eu(t){switch(t){case 5126:return su;case 35664:return ru;case 35665:return au;case 35666:return ou;case 35674:return lu;case 35675:return cu;case 35676:return hu;case 5124:case 35670:return uu;case 35667:case 35671:return du;case 35668:case 35672:return fu;case 35669:case 35673:return pu;case 5125:return mu;case 36294:return gu;case 36295:return _u;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return vu;case 35679:case 36299:case 36307:return yu;case 35680:case 36300:case 36308:case 36293:return Mu;case 36289:case 36303:case 36311:case 36292:return Su}}function bu(t,s){t.uniform1fv(this.addr,s)}function Tu(t,s){let r=ci(s,this.size,2);t.uniform2fv(this.addr,r)}function wu(t,s){let r=ci(s,this.size,3);t.uniform3fv(this.addr,r)}function Au(t,s){let r=ci(s,this.size,4);t.uniform4fv(this.addr,r)}function Ru(t,s){let r=ci(s,this.size,4);t.uniformMatrix2fv(this.addr,!1,r)}function Cu(t,s){let r=ci(s,this.size,9);t.uniformMatrix3fv(this.addr,!1,r)}function Iu(t,s){let r=ci(s,this.size,16);t.uniformMatrix4fv(this.addr,!1,r)}function Pu(t,s){t.uniform1iv(this.addr,s)}function Lu(t,s){t.uniform2iv(this.addr,s)}function Du(t,s){t.uniform3iv(this.addr,s)}function Uu(t,s){t.uniform4iv(this.addr,s)}function Nu(t,s){t.uniform1uiv(this.addr,s)}function Fu(t,s){t.uniform2uiv(this.addr,s)}function Ou(t,s){t.uniform3uiv(this.addr,s)}function Bu(t,s){t.uniform4uiv(this.addr,s)}function zu(t,s,r){let a=this.cache,o=s.length,l=_s(r,o);if(!ye(a,l))t.uniform1iv(this.addr,l),Me(a,l);for(let c=0;c!==o;++c)r.setTexture2D(s[c]||to,l[c])}function Hu(t,s,r){let a=this.cache,o=s.length,l=_s(r,o);if(!ye(a,l))t.uniform1iv(this.addr,l),Me(a,l);for(let c=0;c!==o;++c)r.setTexture3D(s[c]||no,l[c])}function ku(t,s,r){let a=this.cache,o=s.length,l=_s(r,o);if(!ye(a,l))t.uniform1iv(this.addr,l),Me(a,l);for(let c=0;c!==o;++c)r.setTextureCube(s[c]||io,l[c])}function Gu(t,s,r){let a=this.cache,o=s.length,l=_s(r,o);if(!ye(a,l))t.uniform1iv(this.addr,l),Me(a,l);for(let c=0;c!==o;++c)r.setTexture2DArray(s[c]||eo,l[c])}function Wu(t){switch(t){case 5126:return bu;case 35664:return Tu;case 35665:return wu;case 35666:return Au;case 35674:return Ru;case 35675:return Cu;case 35676:return Iu;case 5124:case 35670:return Pu;case 35667:case 35671:return Lu;case 35668:case 35672:return Du;case 35669:case 35673:return Uu;case 5125:return Nu;case 36294:return Fu;case 36295:return Ou;case 36296:return Bu;case 35678:case 36198:case 36298:case 36306:case 35682:return zu;case 35679:case 36299:case 36307:return Hu;case 35680:case 36300:case 36308:case 36293:return ku;case 36289:case 36303:case 36311:case 36292:return Gu}}class so{constructor(t,s,r){this.id=t,this.addr=r,this.cache=[],this.type=s.type,this.setValue=Eu(s.type)}}class ro{constructor(t,s,r){this.id=t,this.addr=r,this.cache=[],this.type=s.type,this.size=s.size,this.setValue=Wu(s.type)}}class ao{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,s,r){let a=this.seq;for(let o=0,l=a.length;o!==l;++o){let c=a[o];c.setValue(t,s[c.id],r)}}}var er=/(\w+)(\])?(\[|\.)?/g;function va(t,s){t.seq.push(s),t.map[s.id]=s}function Vu(t,s,r){let a=t.name,o=a.length;er.lastIndex=0;while(!0){let l=er.exec(a),c=er.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===o){va(r,d===void 0?new so(h,t,s):new ro(h,t,s));break}else{let f=r.map[h];if(f===void 0)f=new ao(h),va(r,f);r=f}}}class Ci{constructor(t,s){this.seq=[],this.map={};let r=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let o=t.getActiveUniform(s,a),l=t.getUniformLocation(s,o.name);Vu(o,l,this)}}setValue(t,s,r,a){let o=this.map[s];if(o!==void 0)o.setValue(t,r,a)}setOptional(t,s,r){let a=s[r];if(a!==void 0)this.setValue(t,r,a)}static upload(t,s,r,a){for(let o=0,l=s.length;o!==l;++o){let c=s[o],h=r[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,a)}}static seqWithValue(t,s){let r=[];for(let a=0,o=t.length;a!==o;++a){let l=t[a];if(l.id in s)r.push(l)}return r}}function ya(t,s,r){let a=t.createShader(s);return t.shaderSource(a,r),t.compileShader(a),a}var Xu=37297,qu=0;function Yu(t,s){let r=t.split(`
`),a=[],o=Math.max(s-6,0),l=Math.min(s+6,r.length);for(let c=o;c<l;c++){let h=c+1;a.push(`${h===s?">":" "} ${h}: ${r[c]}`)}return a.join(`
`)}var Ma=new Wt;function Zu(t){ee._getMatrix(Ma,ee.workingColorSpace,t);let s=`mat3( ${Ma.elements.map((r)=>r.toFixed(4))} )`;switch(ee.getTransfer(t)){case"linear":return[s,"LinearTransferOETF"];case"srgb":return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[s,"LinearTransferOETF"]}}function Sa(t,s,r){let a=t.getShaderParameter(s,t.COMPILE_STATUS),o=t.getShaderInfoLog(s).trim();if(a&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let c=parseInt(l[1]);return r.toUpperCase()+`

`+o+`

`+Yu(t.getShaderSource(s),c)}else return o}function Ju(t,s){let r=Zu(s);return[`vec4 ${t}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function $u(t,s){let r;switch(s){case 1:r="Linear";break;case 2:r="Reinhard";break;case 3:r="Cineon";break;case 4:r="ACESFilmic";break;case 6:r="AgX";break;case 7:r="Neutral";break;case 5:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",s),r="Linear"}return"vec3 "+t+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var ss=new D;function Ku(){ee.getLuminanceCoefficients(ss);let t=ss.x.toFixed(4),s=ss.y.toFixed(4),r=ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${s}, ${r} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Qu(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function ju(t){let s=[];for(let r in t){let a=t[r];if(a===!1)continue;s.push("#define "+r+" "+a)}return s.join(`
`)}function td(t,s){let r={},a=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){let l=t.getActiveAttrib(s,o),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;r[c]={type:l.type,location:t.getAttribLocation(s,c),locationSize:h}}return r}function Ri(t){return t!==""}function Ea(t,s){let r=s.numSpotLightShadows+s.numSpotLightMaps-s.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,s.numDirLights).replace(/NUM_SPOT_LIGHTS/g,s.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,s.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,s.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,s.numPointLights).replace(/NUM_HEMI_LIGHTS/g,s.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,s.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,s.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,s.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,s.numPointLightShadows)}function ba(t,s){return t.replace(/NUM_CLIPPING_PLANES/g,s.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,s.numClippingPlanes-s.numClipIntersection)}var ed=/^[ \t]*#include +<([\w\d./]+)>/gm;function hr(t){return t.replace(ed,id)}var nd=new Map;function id(t,s){let r=qt[s];if(r===void 0){let a=nd.get(s);if(a!==void 0)r=qt[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',s,a);else throw Error("Can not resolve #include <"+s+">")}return hr(r)}var sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ta(t){return t.replace(sd,rd)}function rd(t,s,r,a){let o="";for(let l=parseInt(s);l<parseInt(r);l++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function wa(t){let s=`precision ${t.precision} float;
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
	`;if(t.precision==="highp")s+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")s+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")s+=`
#define LOW_PRECISION`;return s}function ad(t){let s="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)s="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)s="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)s="SHADOWMAP_TYPE_VSM";return s}function od(t){let s="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:s="ENVMAP_TYPE_CUBE";break;case 306:s="ENVMAP_TYPE_CUBE_UV";break}return s}function ld(t){let s="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:s="ENVMAP_MODE_REFRACTION";break}return s}function cd(t){let s="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:s="ENVMAP_BLENDING_MULTIPLY";break;case 1:s="ENVMAP_BLENDING_MIX";break;case 2:s="ENVMAP_BLENDING_ADD";break}return s}function hd(t){let s=t.envMapCubeUVHeight;if(s===null)return null;let r=Math.log2(s)-2,a=1/s;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:a,maxMip:r}}function ud(t,s,r,a){let o=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=r,u=ad(r),d=od(r),m=ld(r),f=cd(r),p=hd(r),v=Qu(r),S=ju(l),M=o.createProgram(),_,x,A=r.glslVersion?"#version "+r.glslVersion+`
`:"";if(r.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S].filter(Ri).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S].filter(Ri).join(`
`),x.length>0)x+=`
`}else _=[wa(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+m:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+u:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),x=[wa(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+d:"",r.envMap?"#define "+m:"",r.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+u:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==0?"#define TONE_MAPPING":"",r.toneMapping!==0?qt.tonemapping_pars_fragment:"",r.toneMapping!==0?$u("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ju("linearToOutputTexel",r.outputColorSpace),Ku(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Ri).join(`
`);if(c=hr(c),c=Ea(c,r),c=ba(c,r),h=hr(h),h=Ea(h,r),h=ba(h,r),c=Ta(c),h=Ta(h),r.isRawShaderMaterial!==!0)A=`#version 300 es
`,_=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",r.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let E=A+_+c,R=A+x+h,z=ya(o,o.VERTEX_SHADER,E),I=ya(o,o.FRAGMENT_SHADER,R);if(o.attachShader(M,z),o.attachShader(M,I),r.index0AttributeName!==void 0)o.bindAttribLocation(M,0,r.index0AttributeName);else if(r.morphTargets===!0)o.bindAttribLocation(M,0,"position");o.linkProgram(M);function L(U){if(t.debug.checkShaderErrors){let k=o.getProgramInfoLog(M).trim(),V=o.getShaderInfoLog(z).trim(),Y=o.getShaderInfoLog(I).trim(),Q=!0,q=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(Q=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(o,M,z,I);else{let nt=Sa(o,z,"vertex"),X=Sa(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+nt+`
`+X)}else if(k!=="")console.warn("THREE.WebGLProgram: Program Info Log:",k);else if(V===""||Y==="")q=!1;if(q)U.diagnostics={runnable:Q,programLog:k,vertexShader:{log:V,prefix:_},fragmentShader:{log:Y,prefix:x}}}o.deleteShader(z),o.deleteShader(I),W=new Ci(o,M),b=td(o,M)}let W;this.getUniforms=function(){if(W===void 0)L(this);return W};let b;this.getAttributes=function(){if(b===void 0)L(this);return b};let T=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=o.getProgramParameter(M,Xu);return T},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=qu++,this.cacheKey=s,this.usedTimes=1,this.program=M,this.vertexShader=z,this.fragmentShader=I,this}var dd=0;class oo{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:s,fragmentShader:r}=t,a=this._getShaderStage(s),o=this._getShaderStage(r),l=this._getShaderCacheForMaterial(t);if(l.has(a)===!1)l.add(a),a.usedTimes++;if(l.has(o)===!1)l.add(o),o.usedTimes++;return this}remove(t){let s=this.materialCache.get(t);for(let r of s)if(r.usedTimes--,r.usedTimes===0)this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let s=this.materialCache,r=s.get(t);if(r===void 0)r=new Set,s.set(t,r);return r}_getShaderStage(t){let s=this.shaderCache,r=s.get(t);if(r===void 0)r=new lo(t),s.set(t,r);return r}}class lo{constructor(t){this.id=dd++,this.code=t,this.usedTimes=0}}function fd(t,s,r,a,o,l,c){let h=new _r,u=new oo,d=new Set,m=[],{logarithmicDepthBuffer:f,vertexTextures:p,precision:v}=o,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){if(d.add(b),b===0)return"uv";return`uv${b}`}function _(b,T,U,k,V){let Y=k.fog,Q=V.geometry,q=b.isMeshStandardMaterial?k.environment:null,nt=(b.isMeshStandardMaterial?r:s).get(b.envMap||q),X=!!nt&&nt.mapping===306?nt.image.height:null,ct=S[b.type];if(b.precision!==null){if(v=o.getMaxPrecision(b.precision),v!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead.")}let lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ut=lt!==void 0?lt.length:0,Yt=0;if(Q.morphAttributes.position!==void 0)Yt=1;if(Q.morphAttributes.normal!==void 0)Yt=2;if(Q.morphAttributes.color!==void 0)Yt=3;let K,rt,Tt,Ct;if(ct){let te=Ze[ct];K=te.vertexShader,rt=te.fragmentShader}else K=b.vertexShader,rt=b.fragmentShader,u.update(b),Tt=u.getVertexShaderID(b),Ct=u.getFragmentShaderID(b);let ut=t.getRenderTarget(),Lt=t.state.buffers.depth.getReversed(),ne=V.isInstancedMesh===!0,Jt=V.isBatchedMesh===!0,Vt=!!b.map,fe=!!b.matcap,B=!!nt,ve=!!b.aoMap,se=!!b.lightMap,jt=!!b.bumpMap,Et=!!b.normalMap,ue=!!b.displacementMap,wt=!!b.emissiveMap,xt=!!b.metalnessMap,C=!!b.roughnessMap,y=b.anisotropy>0,H=b.clearcoat>0,tt=b.dispersion>0,et=b.iridescence>0,Z=b.sheen>0,At=b.transmission>0,ht=y&&!!b.anisotropyMap,vt=H&&!!b.clearcoatMap,Ot=H&&!!b.clearcoatNormalMap,st=H&&!!b.clearcoatRoughnessMap,_t=et&&!!b.iridescenceMap,Ft=et&&!!b.iridescenceThicknessMap,Dt=Z&&!!b.sheenColorMap,yt=Z&&!!b.sheenRoughnessMap,Bt=!!b.specularMap,Gt=!!b.specularColorMap,de=!!b.specularIntensityMap,F=At&&!!b.transmissionMap,it=At&&!!b.thicknessMap,J=!!b.gradientMap,j=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,It=!!b.extensions,ie=0;if(b.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)ie=t.toneMapping}let he={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:rt,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:Ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:Jt,batchingColor:Jt&&V._colorsTexture!==null,instancing:ne,instancingColor:ne&&V.instanceColor!==null,instancingMorph:ne&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:"srgb-linear",alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:fe,envMap:B,envMapMode:B&&nt.mapping,envMapCubeUVHeight:X,aoMap:ve,lightMap:se,bumpMap:jt,normalMap:Et,displacementMap:p&&ue,emissiveMap:wt,normalMapObjectSpace:Et&&b.normalMapType===1,normalMapTangentSpace:Et&&b.normalMapType===0,metalnessMap:xt,roughnessMap:C,anisotropy:y,anisotropyMap:ht,clearcoat:H,clearcoatMap:vt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:st,dispersion:tt,iridescence:et,iridescenceMap:_t,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Bt,specularColorMap:Gt,specularIntensityMap:de,transmission:At,transmissionMap:F,thicknessMap:it,gradientMap:J,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:Vt&&M(b.map.channel),aoMapUv:ve&&M(b.aoMap.channel),lightMapUv:se&&M(b.lightMap.channel),bumpMapUv:jt&&M(b.bumpMap.channel),normalMapUv:Et&&M(b.normalMap.channel),displacementMapUv:ue&&M(b.displacementMap.channel),emissiveMapUv:wt&&M(b.emissiveMap.channel),metalnessMapUv:xt&&M(b.metalnessMap.channel),roughnessMapUv:C&&M(b.roughnessMap.channel),anisotropyMapUv:ht&&M(b.anisotropyMap.channel),clearcoatMapUv:vt&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&M(b.sheenRoughnessMap.channel),specularMapUv:Bt&&M(b.specularMap.channel),specularColorMapUv:Gt&&M(b.specularColorMap.channel),specularIntensityMapUv:de&&M(b.specularIntensityMap.channel),transmissionMapUv:F&&M(b.transmissionMap.channel),thicknessMapUv:it&&M(b.thicknessMap.channel),alphaMapUv:j&&M(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Et||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Vt||j),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Lt,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Yt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)==="srgb",decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||Jt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return he.vertexUv1s=d.has(1),he.vertexUv2s=d.has(2),he.vertexUv3s=d.has(3),d.clear(),he}function x(b){let T=[];if(b.shaderID)T.push(b.shaderID);else T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let U in b.defines)T.push(U),T.push(b.defines[U]);if(b.isRawShaderMaterial===!1)A(T,b),E(T,b),T.push(t.outputColorSpace);return T.push(b.customProgramCacheKey),T.join()}function A(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function E(b,T){if(h.disableAll(),T.supportsVertexTextures)h.enable(0);if(T.instancing)h.enable(1);if(T.instancingColor)h.enable(2);if(T.instancingMorph)h.enable(3);if(T.matcap)h.enable(4);if(T.envMap)h.enable(5);if(T.normalMapObjectSpace)h.enable(6);if(T.normalMapTangentSpace)h.enable(7);if(T.clearcoat)h.enable(8);if(T.iridescence)h.enable(9);if(T.alphaTest)h.enable(10);if(T.vertexColors)h.enable(11);if(T.vertexAlphas)h.enable(12);if(T.vertexUv1s)h.enable(13);if(T.vertexUv2s)h.enable(14);if(T.vertexUv3s)h.enable(15);if(T.vertexTangents)h.enable(16);if(T.anisotropy)h.enable(17);if(T.alphaHash)h.enable(18);if(T.batching)h.enable(19);if(T.dispersion)h.enable(20);if(T.batchingColor)h.enable(21);if(b.push(h.mask),h.disableAll(),T.fog)h.enable(0);if(T.useFog)h.enable(1);if(T.flatShading)h.enable(2);if(T.logarithmicDepthBuffer)h.enable(3);if(T.reverseDepthBuffer)h.enable(4);if(T.skinning)h.enable(5);if(T.morphTargets)h.enable(6);if(T.morphNormals)h.enable(7);if(T.morphColors)h.enable(8);if(T.premultipliedAlpha)h.enable(9);if(T.shadowMapEnabled)h.enable(10);if(T.doubleSided)h.enable(11);if(T.flipSided)h.enable(12);if(T.useDepthPacking)h.enable(13);if(T.dithering)h.enable(14);if(T.transmission)h.enable(15);if(T.sheen)h.enable(16);if(T.opaque)h.enable(17);if(T.pointsUvs)h.enable(18);if(T.decodeVideoTexture)h.enable(19);if(T.decodeVideoTextureEmissive)h.enable(20);if(T.alphaToCoverage)h.enable(21);b.push(h.mask)}function R(b){let T=S[b.type],U;if(T){let k=Ze[T];U=il.clone(k.uniforms)}else U=b.uniforms;return U}function z(b,T){let U;for(let k=0,V=m.length;k<V;k++){let Y=m[k];if(Y.cacheKey===T){U=Y,++U.usedTimes;break}}if(U===void 0)U=new ud(t,T,b,l),m.push(U);return U}function I(b){if(--b.usedTimes===0){let T=m.indexOf(b);m[T]=m[m.length-1],m.pop(),b.destroy()}}function L(b){u.remove(b)}function W(){u.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:R,acquireProgram:z,releaseProgram:I,releaseShaderCache:L,programs:m,dispose:W}}function pd(){let t=new WeakMap;function s(c){return t.has(c)}function r(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function a(c){t.delete(c)}function o(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:s,get:r,remove:a,update:o,dispose:l}}function md(t,s){if(t.groupOrder!==s.groupOrder)return t.groupOrder-s.groupOrder;else if(t.renderOrder!==s.renderOrder)return t.renderOrder-s.renderOrder;else if(t.material.id!==s.material.id)return t.material.id-s.material.id;else if(t.z!==s.z)return t.z-s.z;else return t.id-s.id}function Aa(t,s){if(t.groupOrder!==s.groupOrder)return t.groupOrder-s.groupOrder;else if(t.renderOrder!==s.renderOrder)return t.renderOrder-s.renderOrder;else if(t.z!==s.z)return s.z-t.z;else return t.id-s.id}function Ra(){let t=[],s=0,r=[],a=[],o=[];function l(){s=0,r.length=0,a.length=0,o.length=0}function c(f,p,v,S,M,_){let x=t[s];if(x===void 0)x={id:f.id,object:f,geometry:p,material:v,groupOrder:S,renderOrder:f.renderOrder,z:M,group:_},t[s]=x;else x.id=f.id,x.object=f,x.geometry=p,x.material=v,x.groupOrder=S,x.renderOrder=f.renderOrder,x.z=M,x.group=_;return s++,x}function h(f,p,v,S,M,_){let x=c(f,p,v,S,M,_);if(v.transmission>0)a.push(x);else if(v.transparent===!0)o.push(x);else r.push(x)}function u(f,p,v,S,M,_){let x=c(f,p,v,S,M,_);if(v.transmission>0)a.unshift(x);else if(v.transparent===!0)o.unshift(x);else r.unshift(x)}function d(f,p){if(r.length>1)r.sort(f||md);if(a.length>1)a.sort(p||Aa);if(o.length>1)o.sort(p||Aa)}function m(){for(let f=s,p=t.length;f<p;f++){let v=t[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:r,transmissive:a,transparent:o,init:l,push:h,unshift:u,finish:m,sort:d}}function gd(){let t=new WeakMap;function s(a,o){let l=t.get(a),c;if(l===void 0)c=new Ra,t.set(a,[c]);else if(o>=l.length)c=new Ra,l.push(c);else c=l[o];return c}function r(){t=new WeakMap}return{get:s,dispose:r}}function _d(){let t={};return{get:function(s){if(t[s.id]!==void 0)return t[s.id];let r;switch(s.type){case"DirectionalLight":r={direction:new D,color:new Ht};break;case"SpotLight":r={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":r={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":r={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return t[s.id]=r,r}}}function xd(){let t={};return{get:function(s){if(t[s.id]!==void 0)return t[s.id];let r;switch(s.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[s.id]=r,r}}}var vd=0;function yd(t,s){return(s.castShadow?2:0)-(t.castShadow?2:0)+(s.map?1:0)-(t.map?1:0)}function Md(t){let s=new _d,r=xd(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)a.probe.push(new D);let o=new D,l=new re,c=new re;function h(d){let m=0,f=0,p=0;for(let b=0;b<9;b++)a.probe[b].set(0,0,0);let v=0,S=0,M=0,_=0,x=0,A=0,E=0,R=0,z=0,I=0,L=0;d.sort(yd);for(let b=0,T=d.length;b<T;b++){let U=d[b],{color:k,intensity:V,distance:Y}=U,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)m+=k.r*V,f+=k.g*V,p+=k.b*V;else if(U.isLightProbe){for(let q=0;q<9;q++)a.probe[q].addScaledVector(U.sh.coefficients[q],V);L++}else if(U.isDirectionalLight){let q=s.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let nt=U.shadow,X=r.get(U);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,a.directionalShadow[v]=X,a.directionalShadowMap[v]=Q,a.directionalShadowMatrix[v]=U.shadow.matrix,A++}a.directional[v]=q,v++}else if(U.isSpotLight){let q=s.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(k).multiplyScalar(V),q.distance=Y,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,a.spot[M]=q;let nt=U.shadow;if(U.map){if(a.spotLightMap[z]=U.map,z++,nt.updateMatrices(U),U.castShadow)I++}if(a.spotLightMatrix[M]=nt.matrix,U.castShadow){let X=r.get(U);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,a.spotShadow[M]=X,a.spotShadowMap[M]=Q,R++}M++}else if(U.isRectAreaLight){let q=s.get(U);q.color.copy(k).multiplyScalar(V),q.halfWidth.set(U.width*0.5,0,0),q.halfHeight.set(0,U.height*0.5,0),a.rectArea[_]=q,_++}else if(U.isPointLight){let q=s.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let nt=U.shadow,X=r.get(U);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,a.pointShadow[S]=X,a.pointShadowMap[S]=Q,a.pointShadowMatrix[S]=U.shadow.matrix,E++}a.point[S]=q,S++}else if(U.isHemisphereLight){let q=s.get(U);q.skyColor.copy(U.color).multiplyScalar(V),q.groundColor.copy(U.groundColor).multiplyScalar(V),a.hemi[x]=q,x++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)a.rectAreaLTC1=ft.LTC_FLOAT_1,a.rectAreaLTC2=ft.LTC_FLOAT_2;else a.rectAreaLTC1=ft.LTC_HALF_1,a.rectAreaLTC2=ft.LTC_HALF_2;a.ambient[0]=m,a.ambient[1]=f,a.ambient[2]=p;let W=a.hash;if(W.directionalLength!==v||W.pointLength!==S||W.spotLength!==M||W.rectAreaLength!==_||W.hemiLength!==x||W.numDirectionalShadows!==A||W.numPointShadows!==E||W.numSpotShadows!==R||W.numSpotMaps!==z||W.numLightProbes!==L)a.directional.length=v,a.spot.length=M,a.rectArea.length=_,a.point.length=S,a.hemi.length=x,a.directionalShadow.length=A,a.directionalShadowMap.length=A,a.pointShadow.length=E,a.pointShadowMap.length=E,a.spotShadow.length=R,a.spotShadowMap.length=R,a.directionalShadowMatrix.length=A,a.pointShadowMatrix.length=E,a.spotLightMatrix.length=R+z-I,a.spotLightMap.length=z,a.numSpotLightShadowsWithMaps=I,a.numLightProbes=L,W.directionalLength=v,W.pointLength=S,W.spotLength=M,W.rectAreaLength=_,W.hemiLength=x,W.numDirectionalShadows=A,W.numPointShadows=E,W.numSpotShadows=R,W.numSpotMaps=z,W.numLightProbes=L,a.version=vd++}function u(d,m){let f=0,p=0,v=0,S=0,M=0,_=m.matrixWorldInverse;for(let x=0,A=d.length;x<A;x++){let E=d[x];if(E.isDirectionalLight){let R=a.directional[f];R.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(_),f++}else if(E.isSpotLight){let R=a.spot[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(_),v++}else if(E.isRectAreaLight){let R=a.rectArea[S];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),c.identity(),l.copy(E.matrixWorld),l.premultiply(_),c.extractRotation(l),R.halfWidth.set(E.width*0.5,0,0),R.halfHeight.set(0,E.height*0.5,0),R.halfWidth.applyMatrix4(c),R.halfHeight.applyMatrix4(c),S++}else if(E.isPointLight){let R=a.point[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),p++}else if(E.isHemisphereLight){let R=a.hemi[M];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(_),M++}}}return{setup:h,setupView:u,state:a}}function Ca(t){let s=new Md(t),r=[],a=[];function o(m){d.camera=m,r.length=0,a.length=0}function l(m){r.push(m)}function c(m){a.push(m)}function h(){s.setup(r)}function u(m){s.setupView(r,m)}let d={lightsArray:r,shadowsArray:a,camera:null,lights:s,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function Sd(t){let s=new WeakMap;function r(o,l=0){let c=s.get(o),h;if(c===void 0)h=new Ca(t),s.set(o,[h]);else if(l>=c.length)h=new Ca(t),c.push(h);else h=c[l];return h}function a(){s=new WeakMap}return{get:r,dispose:a}}class co extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ho extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Ed=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bd=`uniform sampler2D shadow_pass;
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
}`;function Td(t,s,r){let a=new gs,o=new Mt,l=new Mt,c=new le,h=new co({depthPacking:3201}),u=new ho,d={},m=r.maxTextureSize,f={[0]:1,[1]:0,[2]:2},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Ed,fragmentShader:bd}),v=p.clone();v.defines.HORIZONTAL_PASS=1;let S=new Re;S.setAttribute("position",new be(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new kt(S,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(I,L,W){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(I.length===0)return;let b=t.getRenderTarget(),T=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),k=t.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=x!==3&&this.type===3,Y=x===3&&this.type!==3;for(let Q=0,q=I.length;Q<q;Q++){let nt=I[Q],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);let ct=X.getFrameExtents();if(o.multiply(ct),l.copy(X.mapSize),o.x>m||o.y>m){if(o.x>m)l.x=Math.floor(m/ct.x),o.x=l.x*ct.x,X.mapSize.x=l.x;if(o.y>m)l.y=Math.floor(m/ct.y),o.y=l.y*ct.y,X.mapSize.y=l.y}if(X.map===null||V===!0||Y===!0){let Ut=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(X.map!==null)X.map.dispose();X.map=new yn(o.x,o.y,Ut),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}t.setRenderTarget(X.map),t.clear();let lt=X.getViewportCount();for(let Ut=0;Ut<lt;Ut++){let Yt=X.getViewport(Ut);c.set(l.x*Yt.x,l.y*Yt.y,l.x*Yt.z,l.y*Yt.w),k.viewport(c),X.updateMatrices(nt,Ut),a=X.getFrustum(),R(L,W,X.camera,nt,this.type)}if(X.isPointLightShadow!==!0&&this.type===3)A(X,W);X.needsUpdate=!1}x=this.type,_.needsUpdate=!1,t.setRenderTarget(b,T,U)};function A(I,L){let W=s.update(M);if(p.defines.VSM_SAMPLES!==I.blurSamples)p.defines.VSM_SAMPLES=I.blurSamples,v.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new yn(o.x,o.y);p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,t.setRenderTarget(I.mapPass),t.clear(),t.renderBufferDirect(L,null,W,p,M,null),v.uniforms.shadow_pass.value=I.mapPass.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,t.setRenderTarget(I.map),t.clear(),t.renderBufferDirect(L,null,W,v,M,null)}function E(I,L,W,b){let T=null,U=W.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(U!==void 0)T=U;else if(T=W.isPointLight===!0?u:h,t.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let k=T.uuid,V=L.uuid,Y=d[k];if(Y===void 0)Y={},d[k]=Y;let Q=Y[V];if(Q===void 0)Q=T.clone(),Y[V]=Q,L.addEventListener("dispose",z);T=Q}if(T.visible=L.visible,T.wireframe=L.wireframe,b===3)T.side=L.shadowSide!==null?L.shadowSide:L.side;else T.side=L.shadowSide!==null?L.shadowSide:f[L.side];if(T.alphaMap=L.alphaMap,T.alphaTest=L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,W.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=t.properties.get(T);k.light=W}return T}function R(I,L,W,b,T){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&T===3)&&(!I.frustumCulled||a.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,I.matrixWorld);let V=s.update(I),Y=I.material;if(Array.isArray(Y)){let Q=V.groups;for(let q=0,nt=Q.length;q<nt;q++){let X=Q[q],ct=Y[X.materialIndex];if(ct&&ct.visible){let lt=E(I,ct,b,T);I.onBeforeShadow(t,I,L,W,V,lt,X),t.renderBufferDirect(W,null,V,lt,I,X),I.onAfterShadow(t,I,L,W,V,lt,X)}}}else if(Y.visible){let Q=E(I,Y,b,T);I.onBeforeShadow(t,I,L,W,V,Q,null),t.renderBufferDirect(W,null,V,Q,I,null),I.onAfterShadow(t,I,L,W,V,Q,null)}}}let k=I.children;for(let V=0,Y=k.length;V<Y;V++)R(k[V],L,W,b,T)}function z(I){I.target.removeEventListener("dispose",z);for(let W in d){let b=d[W],T=I.target.uuid;if(T in b)b[T].dispose(),delete b[T]}}}var wd={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Ad(t,s){function r(){let F=!1,it=new le,J=null,j=new le(0,0,0,0);return{setMask:function(gt){if(J!==gt&&!F)t.colorMask(gt,gt,gt,gt),J=gt},setLocked:function(gt){F=gt},setClear:function(gt,pt,It,ie,he){if(he===!0)gt*=ie,pt*=ie,It*=ie;if(it.set(gt,pt,It,ie),j.equals(it)===!1)t.clearColor(gt,pt,It,ie),j.copy(it)},reset:function(){F=!1,J=null,j.set(-1,0,0,0)}}}function a(){let F=!1,it=!1,J=null,j=null,gt=null;return{setReversed:function(pt){if(it!==pt){let It=s.get("EXT_clip_control");if(it)It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT);else It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let ie=gt;gt=null,this.setClear(ie)}it=pt},getReversed:function(){return it},setTest:function(pt){if(pt)ut(t.DEPTH_TEST);else Lt(t.DEPTH_TEST)},setMask:function(pt){if(J!==pt&&!F)t.depthMask(pt),J=pt},setFunc:function(pt){if(it)pt=wd[pt];if(j!==pt){switch(pt){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}j=pt}},setLocked:function(pt){F=pt},setClear:function(pt){if(gt!==pt){if(it)pt=1-pt;t.clearDepth(pt),gt=pt}},reset:function(){F=!1,J=null,j=null,gt=null,it=!1}}}function o(){let F=!1,it=null,J=null,j=null,gt=null,pt=null,It=null,ie=null,he=null;return{setTest:function(te){if(!F)if(te)ut(t.STENCIL_TEST);else Lt(t.STENCIL_TEST)},setMask:function(te){if(it!==te&&!F)t.stencilMask(te),it=te},setFunc:function(te,Oe,Te){if(J!==te||j!==Oe||gt!==Te)t.stencilFunc(te,Oe,Te),J=te,j=Oe,gt=Te},setOp:function(te,Oe,Te){if(pt!==te||It!==Oe||ie!==Te)t.stencilOp(te,Oe,Te),pt=te,It=Oe,ie=Te},setLocked:function(te){F=te},setClear:function(te){if(he!==te)t.clearStencil(te),he=te},reset:function(){F=!1,it=null,J=null,j=null,gt=null,pt=null,It=null,ie=null,he=null}}}let l=new r,c=new a,h=new o,u=new WeakMap,d=new WeakMap,m={},f={},p=new WeakMap,v=[],S=null,M=!1,_=null,x=null,A=null,E=null,R=null,z=null,I=null,L=new Ht(0,0,0),W=0,b=!1,T=null,U=null,k=null,V=null,Y=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,X=t.getParameter(t.VERSION);if(X.indexOf("WebGL")!==-1)nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=nt>=1;else if(X.indexOf("OpenGL ES")!==-1)nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=nt>=2;let ct=null,lt={},Ut=t.getParameter(t.SCISSOR_BOX),Yt=t.getParameter(t.VIEWPORT),K=new le().fromArray(Ut),rt=new le().fromArray(Yt);function Tt(F,it,J,j){let gt=new Uint8Array(4),pt=t.createTexture();t.bindTexture(F,pt),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let It=0;It<J;It++)if(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)t.texImage3D(it,0,t.RGBA,1,1,j,0,t.RGBA,t.UNSIGNED_BYTE,gt);else t.texImage2D(it+It,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,gt);return pt}let Ct={};Ct[t.TEXTURE_2D]=Tt(t.TEXTURE_2D,t.TEXTURE_2D,1),Ct[t.TEXTURE_CUBE_MAP]=Tt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[t.TEXTURE_2D_ARRAY]=Tt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ct[t.TEXTURE_3D]=Tt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),ut(t.DEPTH_TEST),c.setFunc(3),jt(!1),Et(1),ut(t.CULL_FACE),ve(0);function ut(F){if(m[F]!==!0)t.enable(F),m[F]=!0}function Lt(F){if(m[F]!==!1)t.disable(F),m[F]=!1}function ne(F,it){if(f[F]!==it){if(t.bindFramebuffer(F,it),f[F]=it,F===t.DRAW_FRAMEBUFFER)f[t.FRAMEBUFFER]=it;if(F===t.FRAMEBUFFER)f[t.DRAW_FRAMEBUFFER]=it;return!0}return!1}function Jt(F,it){let J=v,j=!1;if(F){if(J=p.get(it),J===void 0)J=[],p.set(it,J);let gt=F.textures;if(J.length!==gt.length||J[0]!==t.COLOR_ATTACHMENT0){for(let pt=0,It=gt.length;pt<It;pt++)J[pt]=t.COLOR_ATTACHMENT0+pt;J.length=gt.length,j=!0}}else if(J[0]!==t.BACK)J[0]=t.BACK,j=!0;if(j)t.drawBuffers(J)}function Vt(F){if(S!==F)return t.useProgram(F),S=F,!0;return!1}let fe={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};fe[103]=t.MIN,fe[104]=t.MAX;let B={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function ve(F,it,J,j,gt,pt,It,ie,he,te){if(F===0){if(M===!0)Lt(t.BLEND),M=!1;return}if(M===!1)ut(t.BLEND),M=!0;if(F!==5){if(F!==_||te!==b){if(x!==100||R!==100)t.blendEquation(t.FUNC_ADD),x=100,R=100;if(te)switch(F){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}A=null,E=null,z=null,I=null,L.set(0,0,0),W=0,_=F,b=te}return}if(gt=gt||it,pt=pt||J,It=It||j,it!==x||gt!==R)t.blendEquationSeparate(fe[it],fe[gt]),x=it,R=gt;if(J!==A||j!==E||pt!==z||It!==I)t.blendFuncSeparate(B[J],B[j],B[pt],B[It]),A=J,E=j,z=pt,I=It;if(ie.equals(L)===!1||he!==W)t.blendColor(ie.r,ie.g,ie.b,he),L.copy(ie),W=he;_=F,b=!1}function se(F,it){F.side===2?Lt(t.CULL_FACE):ut(t.CULL_FACE);let J=F.side===1;if(it)J=!J;jt(J),F.blending===1&&F.transparent===!1?ve(0):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),l.setMask(F.colorWrite);let j=F.stencilWrite;if(h.setTest(j),j)h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(t.SAMPLE_ALPHA_TO_COVERAGE):Lt(t.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){if(T!==F){if(F)t.frontFace(t.CW);else t.frontFace(t.CCW);T=F}}function Et(F){if(F!==0){if(ut(t.CULL_FACE),F!==U)if(F===1)t.cullFace(t.BACK);else if(F===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Lt(t.CULL_FACE);U=F}function ue(F){if(F!==k){if(q)t.lineWidth(F);k=F}}function wt(F,it,J){if(F){if(ut(t.POLYGON_OFFSET_FILL),V!==it||Y!==J)t.polygonOffset(it,J),V=it,Y=J}else Lt(t.POLYGON_OFFSET_FILL)}function xt(F){if(F)ut(t.SCISSOR_TEST);else Lt(t.SCISSOR_TEST)}function C(F){if(F===void 0)F=t.TEXTURE0+Q-1;if(ct!==F)t.activeTexture(F),ct=F}function y(F,it,J){if(J===void 0)if(ct===null)J=t.TEXTURE0+Q-1;else J=ct;let j=lt[J];if(j===void 0)j={type:void 0,texture:void 0},lt[J]=j;if(j.type!==F||j.texture!==it){if(ct!==J)t.activeTexture(J),ct=J;t.bindTexture(F,it||Ct[F]),j.type=F,j.texture=it}}function H(){let F=lt[ct];if(F!==void 0&&F.type!==void 0)t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function tt(){try{t.compressedTexImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{t.compressedTexImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{t.texSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{t.texSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{t.texStorage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{t.texStorage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{t.texImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{t.texImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(F){if(K.equals(F)===!1)t.scissor(F.x,F.y,F.z,F.w),K.copy(F)}function yt(F){if(rt.equals(F)===!1)t.viewport(F.x,F.y,F.z,F.w),rt.copy(F)}function Bt(F,it){let J=d.get(it);if(J===void 0)J=new WeakMap,d.set(it,J);let j=J.get(F);if(j===void 0)j=t.getUniformBlockIndex(it,F.name),J.set(F,j)}function Gt(F,it){let j=d.get(it).get(F);if(u.get(it)!==j)t.uniformBlockBinding(it,j,F.__bindingPointIndex),u.set(it,j)}function de(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),m={},ct=null,lt={},f={},p=new WeakMap,v=[],S=null,M=!1,_=null,x=null,A=null,E=null,R=null,z=null,I=null,L=new Ht(0,0,0),W=0,b=!1,T=null,U=null,k=null,V=null,Y=null,K.set(0,0,t.canvas.width,t.canvas.height),rt.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:ut,disable:Lt,bindFramebuffer:ne,drawBuffers:Jt,useProgram:Vt,setBlending:ve,setMaterial:se,setFlipSided:jt,setCullFace:Et,setLineWidth:ue,setPolygonOffset:wt,setScissorTest:xt,activeTexture:C,bindTexture:y,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:et,texImage2D:_t,texImage3D:Ft,updateUBOMapping:Bt,uniformBlockBinding:Gt,texStorage2D:Ot,texStorage3D:st,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:Dt,viewport:yt,reset:de}}function Ia(t,s,r,a){let o=Rd(a);switch(r){case 1021:return t*s;case 1024:return t*s;case 1025:return t*s*2;case 1028:return t*s/o.components*o.byteLength;case 1029:return t*s/o.components*o.byteLength;case 1030:return t*s*2/o.components*o.byteLength;case 1031:return t*s*2/o.components*o.byteLength;case 1022:return t*s*3/o.components*o.byteLength;case 1023:return t*s*4/o.components*o.byteLength;case 1033:return t*s*4/o.components*o.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((s+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((s+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(s,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(s,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((s+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((s+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((s+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((s+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((s+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((s+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((s+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((s+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((s+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((s+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((s+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((s+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((s+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((s+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((s+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((s+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(s/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(s/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(s/4)*16}throw Error(`Unable to determine texture byte length for ${r} format.`)}function Rd(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function Cd(t,s,r,a,o,l,c){let h=s.has("WEBGL_multisampled_render_to_texture")?s.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Mt,m=new WeakMap,f,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function S(C,y){return v?new OffscreenCanvas(C,y):ps("canvas")}function M(C,y,H){let tt=1,et=xt(C);if(et.width>H||et.height>H)tt=H/Math.max(et.width,et.height);if(tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(tt*et.width),At=Math.floor(tt*et.height);if(f===void 0)f=S(Z,At);let ht=y?S(Z,At):f;return ht.width=Z,ht.height=At,ht.getContext("2d").drawImage(C,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+At+")."),ht}else{if("data"in C)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return C}return C}function _(C){return C.generateMipmaps}function x(C){t.generateMipmap(C)}function A(C){if(C.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(C,y,H,tt,et=!1){if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=y;if(y===t.RED){if(H===t.FLOAT)Z=t.R32F;if(H===t.HALF_FLOAT)Z=t.R16F;if(H===t.UNSIGNED_BYTE)Z=t.R8}if(y===t.RED_INTEGER){if(H===t.UNSIGNED_BYTE)Z=t.R8UI;if(H===t.UNSIGNED_SHORT)Z=t.R16UI;if(H===t.UNSIGNED_INT)Z=t.R32UI;if(H===t.BYTE)Z=t.R8I;if(H===t.SHORT)Z=t.R16I;if(H===t.INT)Z=t.R32I}if(y===t.RG){if(H===t.FLOAT)Z=t.RG32F;if(H===t.HALF_FLOAT)Z=t.RG16F;if(H===t.UNSIGNED_BYTE)Z=t.RG8}if(y===t.RG_INTEGER){if(H===t.UNSIGNED_BYTE)Z=t.RG8UI;if(H===t.UNSIGNED_SHORT)Z=t.RG16UI;if(H===t.UNSIGNED_INT)Z=t.RG32UI;if(H===t.BYTE)Z=t.RG8I;if(H===t.SHORT)Z=t.RG16I;if(H===t.INT)Z=t.RG32I}if(y===t.RGB_INTEGER){if(H===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(H===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(H===t.UNSIGNED_INT)Z=t.RGB32UI;if(H===t.BYTE)Z=t.RGB8I;if(H===t.SHORT)Z=t.RGB16I;if(H===t.INT)Z=t.RGB32I}if(y===t.RGBA_INTEGER){if(H===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(H===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(H===t.UNSIGNED_INT)Z=t.RGBA32UI;if(H===t.BYTE)Z=t.RGBA8I;if(H===t.SHORT)Z=t.RGBA16I;if(H===t.INT)Z=t.RGBA32I}if(y===t.RGB){if(H===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5}if(y===t.RGBA){let At=et?"linear":ee.getTransfer(tt);if(H===t.FLOAT)Z=t.RGBA32F;if(H===t.HALF_FLOAT)Z=t.RGBA16F;if(H===t.UNSIGNED_BYTE)Z=At==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(H===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(H===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)s.get("EXT_color_buffer_float");return Z}function R(C,y){let H;if(C){if(y===null||y===1014||y===1020)H=t.DEPTH24_STENCIL8;else if(y===1015)H=t.DEPTH32F_STENCIL8;else if(y===1012)H=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===1014||y===1020)H=t.DEPTH_COMPONENT24;else if(y===1015)H=t.DEPTH_COMPONENT32F;else if(y===1012)H=t.DEPTH_COMPONENT16;return H}function z(C,y){if(_(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006)return Math.log2(Math.max(y.width,y.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return y.mipmaps.length;else return 1}function I(C){let y=C.target;if(y.removeEventListener("dispose",I),W(y),y.isVideoTexture)m.delete(y)}function L(C){let y=C.target;y.removeEventListener("dispose",L),T(y)}function W(C){let y=a.get(C);if(y.__webglInit===void 0)return;let H=C.source,tt=p.get(H);if(tt){let et=tt[y.__cacheKey];if(et.usedTimes--,et.usedTimes===0)b(C);if(Object.keys(tt).length===0)p.delete(H)}a.remove(C)}function b(C){let y=a.get(C);t.deleteTexture(y.__webglTexture);let H=C.source,tt=p.get(H);delete tt[y.__cacheKey],c.memory.textures--}function T(C){let y=a.get(C);if(C.depthTexture)C.depthTexture.dispose(),a.remove(C.depthTexture);if(C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let et=0;et<y.__webglFramebuffer[tt].length;et++)t.deleteFramebuffer(y.__webglFramebuffer[tt][et]);else t.deleteFramebuffer(y.__webglFramebuffer[tt]);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)t.deleteFramebuffer(y.__webglFramebuffer[tt]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)t.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)if(y.__webglColorRenderbuffer[tt])t.deleteRenderbuffer(y.__webglColorRenderbuffer[tt])}if(y.__webglDepthRenderbuffer)t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=C.textures;for(let tt=0,et=H.length;tt<et;tt++){let Z=a.get(H[tt]);if(Z.__webglTexture)t.deleteTexture(Z.__webglTexture),c.memory.textures--;a.remove(H[tt])}a.remove(C)}let U=0;function k(){U=0}function V(){let C=U;if(C>=o.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures);return U+=1,C}function Y(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Q(C,y){let H=a.get(C);if(C.isVideoTexture)ue(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(H,C,y);return}}r.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+y)}function q(C,y){let H=a.get(C);if(C.version>0&&H.__version!==C.version){rt(H,C,y);return}r.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+y)}function nt(C,y){let H=a.get(C);if(C.version>0&&H.__version!==C.version){rt(H,C,y);return}r.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+y)}function X(C,y){let H=a.get(C);if(C.version>0&&H.__version!==C.version){Tt(H,C,y);return}r.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+y)}let ct={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},lt={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},Ut={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function Yt(C,y){if(y.type===1015&&s.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(C,t.TEXTURE_WRAP_S,ct[y.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ct[y.wrapT]),C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texParameteri(C,t.TEXTURE_WRAP_R,ct[y.wrapR]);if(t.texParameteri(C,t.TEXTURE_MAG_FILTER,lt[y.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction)t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction]);if(s.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003)return;if(y.minFilter!==1005&&y.minFilter!==1008)return;if(y.type===1015&&s.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||a.get(y).__currentAnisotropy){let H=s.get("EXT_texture_filter_anisotropic");t.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,o.getMaxAnisotropy())),a.get(y).__currentAnisotropy=y.anisotropy}}}function K(C,y){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,y.addEventListener("dispose",I);let tt=y.source,et=p.get(tt);if(et===void 0)et={},p.set(tt,et);let Z=Y(y);if(Z!==C.__cacheKey){if(et[Z]===void 0)et[Z]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,H=!0;et[Z].usedTimes++;let At=et[C.__cacheKey];if(At!==void 0){if(et[C.__cacheKey].usedTimes--,At.usedTimes===0)b(y)}C.__cacheKey=Z,C.__webglTexture=et[Z].texture}return H}function rt(C,y,H){let tt=t.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)tt=t.TEXTURE_2D_ARRAY;if(y.isData3DTexture)tt=t.TEXTURE_3D;let et=K(C,y),Z=y.source;r.bindTexture(tt,C.__webglTexture,t.TEXTURE0+H);let At=a.get(Z);if(Z.version!==At.__version||et===!0){r.activeTexture(t.TEXTURE0+H);let ht=ee.getPrimaries(ee.workingColorSpace),vt=y.colorSpace===""?null:ee.getPrimaries(y.colorSpace),Ot=y.colorSpace===""||ht===vt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let st=M(y.image,!1,o.maxTextureSize);st=wt(y,st);let _t=l.convert(y.format,y.colorSpace),Ft=l.convert(y.type),Dt=E(y.internalFormat,_t,Ft,y.colorSpace,y.isVideoTexture);Yt(tt,y);let yt,Bt=y.mipmaps,Gt=y.isVideoTexture!==!0,de=At.__version===void 0||et===!0,F=Z.dataReady,it=z(y,st);if(y.isDepthTexture){if(Dt=R(y.format===1027,y.type),de)if(Gt)r.texStorage2D(t.TEXTURE_2D,1,Dt,st.width,st.height);else r.texImage2D(t.TEXTURE_2D,0,Dt,st.width,st.height,0,_t,Ft,null)}else if(y.isDataTexture)if(Bt.length>0){if(Gt&&de)r.texStorage2D(t.TEXTURE_2D,it,Dt,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)if(yt=Bt[J],Gt){if(F)r.texSubImage2D(t.TEXTURE_2D,J,0,0,yt.width,yt.height,_t,Ft,yt.data)}else r.texImage2D(t.TEXTURE_2D,J,Dt,yt.width,yt.height,0,_t,Ft,yt.data);y.generateMipmaps=!1}else if(Gt){if(de)r.texStorage2D(t.TEXTURE_2D,it,Dt,st.width,st.height);if(F)r.texSubImage2D(t.TEXTURE_2D,0,0,0,st.width,st.height,_t,Ft,st.data)}else r.texImage2D(t.TEXTURE_2D,0,Dt,st.width,st.height,0,_t,Ft,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(Gt&&de)r.texStorage3D(t.TEXTURE_2D_ARRAY,it,Dt,Bt[0].width,Bt[0].height,st.depth);for(let J=0,j=Bt.length;J<j;J++)if(yt=Bt[J],y.format!==1023)if(_t!==null)if(Gt){if(F)if(y.layerUpdates.size>0){let gt=Ia(yt.width,yt.height,y.format,y.type);for(let pt of y.layerUpdates){let It=yt.data.subarray(pt*gt/yt.data.BYTES_PER_ELEMENT,(pt+1)*gt/yt.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,pt,yt.width,yt.height,1,_t,It)}y.clearLayerUpdates()}else r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,yt.width,yt.height,st.depth,_t,yt.data)}else r.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,Dt,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Gt){if(F)r.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,yt.width,yt.height,st.depth,_t,Ft,yt.data)}else r.texImage3D(t.TEXTURE_2D_ARRAY,J,Dt,yt.width,yt.height,st.depth,0,_t,Ft,yt.data)}else{if(Gt&&de)r.texStorage2D(t.TEXTURE_2D,it,Dt,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)if(yt=Bt[J],y.format!==1023)if(_t!==null)if(Gt){if(F)r.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,yt.width,yt.height,_t,yt.data)}else r.compressedTexImage2D(t.TEXTURE_2D,J,Dt,yt.width,yt.height,0,yt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Gt){if(F)r.texSubImage2D(t.TEXTURE_2D,J,0,0,yt.width,yt.height,_t,Ft,yt.data)}else r.texImage2D(t.TEXTURE_2D,J,Dt,yt.width,yt.height,0,_t,Ft,yt.data)}else if(y.isDataArrayTexture)if(Gt){if(de)r.texStorage3D(t.TEXTURE_2D_ARRAY,it,Dt,st.width,st.height,st.depth);if(F)if(y.layerUpdates.size>0){let J=Ia(st.width,st.height,y.format,y.type);for(let j of y.layerUpdates){let gt=st.data.subarray(j*J/st.data.BYTES_PER_ELEMENT,(j+1)*J/st.data.BYTES_PER_ELEMENT);r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,_t,Ft,gt)}y.clearLayerUpdates()}else r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Ft,st.data)}else r.texImage3D(t.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,_t,Ft,st.data);else if(y.isData3DTexture)if(Gt){if(de)r.texStorage3D(t.TEXTURE_3D,it,Dt,st.width,st.height,st.depth);if(F)r.texSubImage3D(t.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Ft,st.data)}else r.texImage3D(t.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,_t,Ft,st.data);else if(y.isFramebufferTexture){if(de)if(Gt)r.texStorage2D(t.TEXTURE_2D,it,Dt,st.width,st.height);else{let J=st.width,j=st.height;for(let gt=0;gt<it;gt++)r.texImage2D(t.TEXTURE_2D,gt,Dt,J,j,0,_t,Ft,null),J>>=1,j>>=1}}else if(Bt.length>0){if(Gt&&de){let J=xt(Bt[0]);r.texStorage2D(t.TEXTURE_2D,it,Dt,J.width,J.height)}for(let J=0,j=Bt.length;J<j;J++)if(yt=Bt[J],Gt){if(F)r.texSubImage2D(t.TEXTURE_2D,J,0,0,_t,Ft,yt)}else r.texImage2D(t.TEXTURE_2D,J,Dt,_t,Ft,yt);y.generateMipmaps=!1}else if(Gt){if(de){let J=xt(st);r.texStorage2D(t.TEXTURE_2D,it,Dt,J.width,J.height)}if(F)r.texSubImage2D(t.TEXTURE_2D,0,0,0,_t,Ft,st)}else r.texImage2D(t.TEXTURE_2D,0,Dt,_t,Ft,st);if(_(y))x(tt);if(At.__version=Z.version,y.onUpdate)y.onUpdate(y)}C.__version=y.version}function Tt(C,y,H){if(y.image.length!==6)return;let tt=K(C,y),et=y.source;r.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+H);let Z=a.get(et);if(et.version!==Z.__version||tt===!0){r.activeTexture(t.TEXTURE0+H);let At=ee.getPrimaries(ee.workingColorSpace),ht=y.colorSpace===""?null:ee.getPrimaries(y.colorSpace),vt=y.colorSpace===""||At===ht?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ot=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++){if(!Ot&&!st)_t[j]=M(y.image[j],!0,o.maxCubemapSize);else _t[j]=st?y.image[j].image:y.image[j];_t[j]=wt(y,_t[j])}let Ft=_t[0],Dt=l.convert(y.format,y.colorSpace),yt=l.convert(y.type),Bt=E(y.internalFormat,Dt,yt,y.colorSpace),Gt=y.isVideoTexture!==!0,de=Z.__version===void 0||tt===!0,F=et.dataReady,it=z(y,Ft);Yt(t.TEXTURE_CUBE_MAP,y);let J;if(Ot){if(Gt&&de)r.texStorage2D(t.TEXTURE_CUBE_MAP,it,Bt,Ft.width,Ft.height);for(let j=0;j<6;j++){J=_t[j].mipmaps;for(let gt=0;gt<J.length;gt++){let pt=J[gt];if(y.format!==1023)if(Dt!==null)if(Gt){if(F)r.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,Dt,pt.data)}else r.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Bt,pt.width,pt.height,0,pt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Gt){if(F)r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,Dt,yt,pt.data)}else r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Bt,pt.width,pt.height,0,Dt,yt,pt.data)}}}else{if(J=y.mipmaps,Gt&&de){if(J.length>0)it++;let j=xt(_t[0]);r.texStorage2D(t.TEXTURE_CUBE_MAP,it,Bt,j.width,j.height)}for(let j=0;j<6;j++)if(st){if(Gt){if(F)r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,Dt,yt,_t[j].data)}else r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,_t[j].width,_t[j].height,0,Dt,yt,_t[j].data);for(let gt=0;gt<J.length;gt++){let It=J[gt].image[j].image;if(Gt){if(F)r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,It.width,It.height,Dt,yt,It.data)}else r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Bt,It.width,It.height,0,Dt,yt,It.data)}}else{if(Gt){if(F)r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Dt,yt,_t[j])}else r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,Dt,yt,_t[j]);for(let gt=0;gt<J.length;gt++){let pt=J[gt];if(Gt){if(F)r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Dt,yt,pt.image[j])}else r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Bt,Dt,yt,pt.image[j])}}}if(_(y))x(t.TEXTURE_CUBE_MAP);if(Z.__version=et.version,y.onUpdate)y.onUpdate(y)}C.__version=y.version}function Ct(C,y,H,tt,et,Z){let At=l.convert(H.format,H.colorSpace),ht=l.convert(H.type),vt=E(H.internalFormat,At,ht,H.colorSpace),Ot=a.get(y),st=a.get(H);if(st.__renderTarget=y,!Ot.__hasExternalTextures){let _t=Math.max(1,y.width>>Z),Ft=Math.max(1,y.height>>Z);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)r.texImage3D(et,Z,vt,_t,Ft,y.depth,0,At,ht,null);else r.texImage2D(et,Z,vt,_t,Ft,0,At,ht,null)}if(r.bindFramebuffer(t.FRAMEBUFFER,C),Et(y))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,tt,et,st.__webglTexture,0,jt(y));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,tt,et,st.__webglTexture,Z);r.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(C,y,H){if(t.bindRenderbuffer(t.RENDERBUFFER,C),y.depthBuffer){let tt=y.depthTexture,et=tt&&tt.isDepthTexture?tt.type:null,Z=R(y.stencilBuffer,et),At=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ht=jt(y);if(Et(y))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ht,Z,y.width,y.height);else if(H)t.renderbufferStorageMultisample(t.RENDERBUFFER,ht,Z,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,Z,y.width,y.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,At,t.RENDERBUFFER,C)}else{let tt=y.textures;for(let et=0;et<tt.length;et++){let Z=tt[et],At=l.convert(Z.format,Z.colorSpace),ht=l.convert(Z.type),vt=E(Z.internalFormat,At,ht,Z.colorSpace),Ot=jt(y);if(H&&Et(y)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ot,vt,y.width,y.height);else if(Et(y))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ot,vt,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,vt,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Lt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(t.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=a.get(y.depthTexture);if(tt.__renderTarget=y,!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;Q(y.depthTexture,0);let et=tt.__webglTexture,Z=jt(y);if(y.depthTexture.format===1026)if(Et(y))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,et,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,et,0);else if(y.depthTexture.format===1027)if(Et(y))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,et,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,et,0);else throw Error("Unknown depthTexture format")}function ne(C){let y=a.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(tt){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",et)};tt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=tt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw Error("target.depthTexture not supported in Cube render targets");Lt(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(r.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=t.createRenderbuffer(),ut(y.__webglDepthbuffer[tt],C,!1);else{let et=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[tt];t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,Z)}}else if(r.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),ut(y.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,et),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,et)}r.bindFramebuffer(t.FRAMEBUFFER,null)}function Jt(C,y,H){let tt=a.get(C);if(y!==void 0)Ct(tt.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(H!==void 0)ne(C)}function Vt(C){let y=C.texture,H=a.get(C),tt=a.get(y);C.addEventListener("dispose",L);let et=C.textures,Z=C.isWebGLCubeRenderTarget===!0,At=et.length>1;if(!At){if(tt.__webglTexture===void 0)tt.__webglTexture=t.createTexture();tt.__version=y.version,c.memory.textures++}if(Z){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let vt=0;vt<y.mipmaps.length;vt++)H.__webglFramebuffer[ht][vt]=t.createFramebuffer()}else H.__webglFramebuffer[ht]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)H.__webglFramebuffer[ht]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(At)for(let ht=0,vt=et.length;ht<vt;ht++){let Ot=a.get(et[ht]);if(Ot.__webglTexture===void 0)Ot.__webglTexture=t.createTexture(),c.memory.textures++}if(C.samples>0&&Et(C)===!1){H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],r.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let vt=et[ht];H.__webglColorRenderbuffer[ht]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);let Ot=l.convert(vt.format,vt.colorSpace),st=l.convert(vt.type),_t=E(vt.internalFormat,Ot,st,vt.colorSpace,C.isXRRenderTarget===!0),Ft=jt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ft,_t,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ht,t.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=t.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,C,!0);r.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){r.bindTexture(t.TEXTURE_CUBE_MAP,tt.__webglTexture),Yt(t.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)Ct(H.__webglFramebuffer[ht][vt],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt);else Ct(H.__webglFramebuffer[ht],C,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);if(_(y))x(t.TEXTURE_CUBE_MAP);r.unbindTexture()}else if(At){for(let ht=0,vt=et.length;ht<vt;ht++){let Ot=et[ht],st=a.get(Ot);if(r.bindTexture(t.TEXTURE_2D,st.__webglTexture),Yt(t.TEXTURE_2D,Ot),Ct(H.__webglFramebuffer,C,Ot,t.COLOR_ATTACHMENT0+ht,t.TEXTURE_2D,0),_(Ot))x(t.TEXTURE_2D)}r.unbindTexture()}else{let ht=t.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)ht=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(r.bindTexture(ht,tt.__webglTexture),Yt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)Ct(H.__webglFramebuffer[vt],C,y,t.COLOR_ATTACHMENT0,ht,vt);else Ct(H.__webglFramebuffer,C,y,t.COLOR_ATTACHMENT0,ht,0);if(_(y))x(ht);r.unbindTexture()}if(C.depthBuffer)ne(C)}function fe(C){let y=C.textures;for(let H=0,tt=y.length;H<tt;H++){let et=y[H];if(_(et)){let Z=A(C),At=a.get(et).__webglTexture;r.bindTexture(Z,At),x(Z),r.unbindTexture()}}}let B=[],ve=[];function se(C){if(C.samples>0){if(Et(C)===!1){let{textures:y,width:H,height:tt}=C,et=t.COLOR_BUFFER_BIT,Z=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,At=a.get(C),ht=y.length>1;if(ht)for(let vt=0;vt<y.length;vt++)r.bindFramebuffer(t.FRAMEBUFFER,At.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,null),r.bindFramebuffer(t.FRAMEBUFFER,At.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,null,0);r.bindFramebuffer(t.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(C.resolveDepthBuffer){if(C.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(ht){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);let Ot=a.get(y[vt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ot,0)}if(t.blitFramebuffer(0,0,H,tt,0,0,H,tt,et,t.NEAREST),u===!0){if(B.length=0,ve.length=0,B.push(t.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.resolveDepthBuffer===!1)B.push(Z),ve.push(Z),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ve);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,B)}}if(r.bindFramebuffer(t.READ_FRAMEBUFFER,null),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ht)for(let vt=0;vt<y.length;vt++){r.bindFramebuffer(t.FRAMEBUFFER,At.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,At.__webglColorRenderbuffer[vt]);let Ot=a.get(y[vt]).__webglTexture;r.bindFramebuffer(t.FRAMEBUFFER,At.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,Ot,0)}r.bindFramebuffer(t.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){let y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function jt(C){return Math.min(o.maxSamples,C.samples)}function Et(C){let y=a.get(C);return C.samples>0&&s.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(C){let y=c.render.frame;if(m.get(C)!==y)m.set(C,y),C.update()}function wt(C,y){let{colorSpace:H,format:tt,type:et}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return y;if(H!=="srgb-linear"&&H!=="")if(ee.getTransfer(H)==="srgb"){if(tt!==1023||et!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",H);return y}function xt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)d.width=C.displayWidth,d.height=C.displayHeight;else d.width=C.width,d.height=C.height;return d}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=Jt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Et}function Id(t,s){function r(a,o=""){let l,c=ee.getTransfer(o);if(a===1009)return t.UNSIGNED_BYTE;if(a===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(a===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(a===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(a===1010)return t.BYTE;if(a===1011)return t.SHORT;if(a===1012)return t.UNSIGNED_SHORT;if(a===1013)return t.INT;if(a===1014)return t.UNSIGNED_INT;if(a===1015)return t.FLOAT;if(a===1016)return t.HALF_FLOAT;if(a===1021)return t.ALPHA;if(a===1022)return t.RGB;if(a===1023)return t.RGBA;if(a===1024)return t.LUMINANCE;if(a===1025)return t.LUMINANCE_ALPHA;if(a===1026)return t.DEPTH_COMPONENT;if(a===1027)return t.DEPTH_STENCIL;if(a===1028)return t.RED;if(a===1029)return t.RED_INTEGER;if(a===1030)return t.RG;if(a===1031)return t.RG_INTEGER;if(a===1033)return t.RGBA_INTEGER;if(a===33776||a===33777||a===33778||a===33779)if(c==="srgb")if(l=s.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=s.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===35840||a===35841||a===35842||a===35843)if(l=s.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===36196||a===37492||a===37496)if(l=s.get("WEBGL_compressed_texture_etc"),l!==null){if(a===36196||a===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===37808||a===37809||a===37810||a===37811||a===37812||a===37813||a===37814||a===37815||a===37816||a===37817||a===37818||a===37819||a===37820||a===37821)if(l=s.get("WEBGL_compressed_texture_astc"),l!==null){if(a===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===36492||a===36494||a===36495)if(l=s.get("EXT_texture_compression_bptc"),l!==null){if(a===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===36283||a===36284||a===36285||a===36286)if(l=s.get("EXT_texture_compression_rgtc"),l!==null){if(a===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(a===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(a===1020)return t.UNSIGNED_INT_24_8;return t[a]!==void 0?t[a]:null}return{convert:r}}class uo extends Le{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Ge extends me{constructor(){super();this.isGroup=!0,this.type="Group"}}var Pd={type:"move"};class fs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let s=this._hand;if(s)for(let r of t.hand.values())this._getHandJoint(s,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,s,r){let a=null,o=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&s.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let S of t.hand.values()){let M=s.getJointPose(S,r),_=this._getHandJoint(u,S);if(M!==null)_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius;_.visible=M!==null}let d=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=d.position.distanceTo(m.position),p=0.02,v=0.005;if(u.inputState.pinching&&f>p+v)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&f<=p-v)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(o=s.getPose(t.gripSpace,r),o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(a=s.getPose(t.targetRaySpace,r),a===null&&o!==null)a=o;if(a!==null){if(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity);else c.hasLinearVelocity=!1;if(a.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(Pd)}}}if(c!==null)c.visible=a!==null;if(h!==null)h.visible=o!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,s){if(t.joints[s.jointName]===void 0){let r=new Ge;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[s.jointName]=r,t.add(r)}return t.joints[s.jointName]}}var Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dd=`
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

}`;class fo{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,s,r){if(this.texture===null){let a=new De,o=t.properties.get(a);if(o.__webglTexture=s.texture,s.depthNear!=r.depthNear||s.depthFar!=r.depthFar)this.depthNear=s.depthNear,this.depthFar=s.depthFar;this.texture=a}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let s=t.cameras[0].viewport,r=new ln({vertexShader:Ld,fragmentShader:Dd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:s.z},depthHeight:{value:s.w}}});this.mesh=new kt(new Fn(20,20),r)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class po extends Dn{constructor(t,s){super();let r=this,a=null,o=1,l=null,c="local-floor",h=1,u=null,d=null,m=null,f=null,p=null,v=null,S=new fo,M=s.getContextAttributes(),_=null,x=null,A=[],E=[],R=new Mt,z=null,I=new Le;I.viewport=new le;let L=new Le;L.viewport=new le;let W=[I,L],b=new uo,T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=A[K];if(rt===void 0)rt=new fs,A[K]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=A[K];if(rt===void 0)rt=new fs,A[K]=rt;return rt.getGripSpace()},this.getHand=function(K){let rt=A[K];if(rt===void 0)rt=new fs,A[K]=rt;return rt.getHandSpace()};function k(K){let rt=E.indexOf(K.inputSource);if(rt===-1)return;let Tt=A[rt];if(Tt!==void 0)Tt.update(K.inputSource,K.frame,u||l),Tt.dispatchEvent({type:K.type,data:K.inputSource})}function V(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",Y);for(let K=0;K<A.length;K++){let rt=E[K];if(rt===null)continue;E[K]=null,A[K].disconnect(rt)}T=null,U=null,S.reset(),t.setRenderTarget(_),p=null,f=null,m=null,a=null,x=null,Yt.stop(),r.isPresenting=!1,t.setPixelRatio(z),t.setSize(R.width,R.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(o=K,r.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(c=K,r.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(_=t.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",V),a.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0)await s.makeXRCompatible();if(z=t.getPixelRatio(),t.getSize(R),a.renderState.layers===void 0){let rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(a,s,rt),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new yn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let rt=null,Tt=null,Ct=null;if(M.depth)Ct=M.stencil?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT24,rt=M.stencil?1027:1026,Tt=M.stencil?1020:1014;let ut={colorFormat:s.RGBA8,depthFormat:Ct,scaleFactor:o};m=new XRWebGLBinding(a,s),f=m.createProjectionLayer(ut),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new yn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new br(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await a.requestReferenceSpace(c),Yt.setContext(a),Yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Y(K){for(let rt=0;rt<K.removed.length;rt++){let Tt=K.removed[rt],Ct=E.indexOf(Tt);if(Ct>=0)E[Ct]=null,A[Ct].disconnect(Tt)}for(let rt=0;rt<K.added.length;rt++){let Tt=K.added[rt],Ct=E.indexOf(Tt);if(Ct===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=E.length){E.push(Tt),Ct=Lt;break}else if(E[Lt]===null){E[Lt]=Tt,Ct=Lt;break}if(Ct===-1)break}let ut=A[Ct];if(ut)ut.connect(Tt)}}let Q=new D,q=new D;function nt(K,rt,Tt){Q.setFromMatrixPosition(rt.matrixWorld),q.setFromMatrixPosition(Tt.matrixWorld);let Ct=Q.distanceTo(q),ut=rt.projectionMatrix.elements,Lt=Tt.projectionMatrix.elements,ne=ut[14]/(ut[10]-1),Jt=ut[14]/(ut[10]+1),Vt=(ut[9]+1)/ut[5],fe=(ut[9]-1)/ut[5],B=(ut[8]-1)/ut[0],ve=(Lt[8]+1)/Lt[0],se=ne*B,jt=ne*ve,Et=Ct/(-B+ve),ue=Et*-B;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ue),K.translateZ(Et),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ut[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let wt=ne+Et,xt=Jt+Et,C=se-ue,y=jt+(Ct-ue),H=Vt*Jt/xt*wt,tt=fe*Jt/xt*wt;K.projectionMatrix.makePerspective(C,y,H,tt,wt,xt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function X(K,rt){if(rt===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let{near:rt,far:Tt}=K;if(S.texture!==null){if(S.depthNear>0)rt=S.depthNear;if(S.depthFar>0)Tt=S.depthFar}if(b.near=L.near=I.near=rt,b.far=L.far=I.far=Tt,T!==b.near||U!==b.far)a.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,U=b.far;I.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,b.layers.mask=I.layers.mask|L.layers.mask;let Ct=K.parent,ut=b.cameras;X(b,Ct);for(let Lt=0;Lt<ut.length;Lt++)X(ut[Lt],Ct);if(ut.length===2)nt(b,I,L);else b.projectionMatrix.copy(I.projectionMatrix);ct(K,b,Ct)};function ct(K,rt,Tt){if(Tt===null)K.matrix.copy(rt.matrixWorld);else K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return b},this.getFoveation=function(){if(f===null&&p===null)return;return h},this.setFoveation=function(K){if(h=K,f!==null)f.fixedFoveation=K;if(p!==null&&p.fixedFoveation!==void 0)p.fixedFoveation=K},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(b)};let lt=null;function Ut(K,rt){if(d=rt.getViewerPose(u||l),v=rt,d!==null){let Tt=d.views;if(p!==null)t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x);let Ct=!1;if(Tt.length!==b.cameras.length)b.cameras.length=0,Ct=!0;for(let Lt=0;Lt<Tt.length;Lt++){let ne=Tt[Lt],Jt=null;if(p!==null)Jt=p.getViewport(ne);else{let fe=m.getViewSubImage(f,ne);if(Jt=fe.viewport,Lt===0)t.setRenderTargetTextures(x,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(x)}let Vt=W[Lt];if(Vt===void 0)Vt=new Le,Vt.layers.enable(Lt),Vt.viewport=new le,W[Lt]=Vt;if(Vt.matrix.fromArray(ne.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(ne.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Lt===0)b.matrix.copy(Vt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale);if(Ct===!0)b.cameras.push(Vt)}let ut=a.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let Lt=m.getDepthInformation(Tt[0]);if(Lt&&Lt.isValid&&Lt.texture)S.init(t,Lt,a.renderState)}}for(let Tt=0;Tt<A.length;Tt++){let Ct=E[Tt],ut=A[Tt];if(Ct!==null&&ut!==void 0)ut.update(Ct,rt,u||l)}if(lt)lt(K,rt);if(rt.detectedPlanes)r.dispatchEvent({type:"planesdetected",data:rt});v=null}let Yt=new ja;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}}var In=new $e,Ud=new re;function Nd(t,s){function r(_,x){if(_.matrixAutoUpdate===!0)_.updateMatrix();x.value.copy(_.matrix)}function a(_,x){if(x.color.getRGB(_.fogColor.value,$a(t)),x.isFog)_.fogNear.value=x.near,_.fogFar.value=x.far;else if(x.isFogExp2)_.fogDensity.value=x.density}function o(_,x,A,E,R){if(x.isMeshBasicMaterial)l(_,x);else if(x.isMeshLambertMaterial)l(_,x);else if(x.isMeshToonMaterial)l(_,x),f(_,x);else if(x.isMeshPhongMaterial)l(_,x),m(_,x);else if(x.isMeshStandardMaterial){if(l(_,x),p(_,x),x.isMeshPhysicalMaterial)v(_,x,R)}else if(x.isMeshMatcapMaterial)l(_,x),S(_,x);else if(x.isMeshDepthMaterial)l(_,x);else if(x.isMeshDistanceMaterial)l(_,x),M(_,x);else if(x.isMeshNormalMaterial)l(_,x);else if(x.isLineBasicMaterial){if(c(_,x),x.isLineDashedMaterial)h(_,x)}else if(x.isPointsMaterial)u(_,x,A,E);else if(x.isSpriteMaterial)d(_,x);else if(x.isShadowMaterial)_.color.value.copy(x.color),_.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(_,x){if(_.opacity.value=x.opacity,x.color)_.diffuse.value.copy(x.color);if(x.emissive)_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)_.map.value=x.map,r(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,r(x.alphaMap,_.alphaMapTransform);if(x.bumpMap){if(_.bumpMap.value=x.bumpMap,r(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===1)_.bumpScale.value*=-1}if(x.normalMap){if(_.normalMap.value=x.normalMap,r(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===1)_.normalScale.value.negate()}if(x.displacementMap)_.displacementMap.value=x.displacementMap,r(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias;if(x.emissiveMap)_.emissiveMap.value=x.emissiveMap,r(x.emissiveMap,_.emissiveMapTransform);if(x.specularMap)_.specularMap.value=x.specularMap,r(x.specularMap,_.specularMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest;let A=s.get(x),{envMap:E,envMapRotation:R}=A;if(E){if(_.envMap.value=E,In.copy(R),In.x*=-1,In.y*=-1,In.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)In.y*=-1,In.z*=-1;_.envMapRotation.value.setFromMatrix4(Ud.makeRotationFromEuler(In)),_.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio}if(x.lightMap)_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,r(x.lightMap,_.lightMapTransform);if(x.aoMap)_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,r(x.aoMap,_.aoMapTransform)}function c(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map)_.map.value=x.map,r(x.map,_.mapTransform)}function h(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function u(_,x,A,E){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*A,_.scale.value=E*0.5,x.map)_.map.value=x.map,r(x.map,_.uvTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,r(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function d(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map)_.map.value=x.map,r(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,r(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function m(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,0.0001)}function f(_,x){if(x.gradientMap)_.gradientMap.value=x.gradientMap}function p(_,x){if(_.metalness.value=x.metalness,x.metalnessMap)_.metalnessMap.value=x.metalnessMap,r(x.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=x.roughness,x.roughnessMap)_.roughnessMap.value=x.roughnessMap,r(x.roughnessMap,_.roughnessMapTransform);if(x.envMap)_.envMapIntensity.value=x.envMapIntensity}function v(_,x,A){if(_.ior.value=x.ior,x.sheen>0){if(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)_.sheenColorMap.value=x.sheenColorMap,r(x.sheenColorMap,_.sheenColorMapTransform);if(x.sheenRoughnessMap)_.sheenRoughnessMap.value=x.sheenRoughnessMap,r(x.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)_.clearcoatMap.value=x.clearcoatMap,r(x.clearcoatMap,_.clearcoatMapTransform);if(x.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,r(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(_.clearcoatNormalMap.value=x.clearcoatNormalMap,r(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)_.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)_.dispersion.value=x.dispersion;if(x.iridescence>0){if(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)_.iridescenceMap.value=x.iridescenceMap,r(x.iridescenceMap,_.iridescenceMapTransform);if(x.iridescenceThicknessMap)_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,r(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(x.transmission>0){if(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap)_.transmissionMap.value=x.transmissionMap,r(x.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=x.thickness,x.thicknessMap)_.thicknessMap.value=x.thicknessMap,r(x.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)_.anisotropyMap.value=x.anisotropyMap,r(x.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap)_.specularColorMap.value=x.specularColorMap,r(x.specularColorMap,_.specularColorMapTransform);if(x.specularIntensityMap)_.specularIntensityMap.value=x.specularIntensityMap,r(x.specularIntensityMap,_.specularIntensityMapTransform)}function S(_,x){if(x.matcap)_.matcap.value=x.matcap}function M(_,x){let A=s.get(x).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function Fd(t,s,r,a){let o={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,E){let R=E.program;a.uniformBlockBinding(A,R)}function d(A,E){let R=o[A.id];if(R===void 0)S(A),R=m(A),o[A.id]=R,A.addEventListener("dispose",_);let z=E.program;a.updateUBOMapping(A,z);let I=s.render.frame;if(l[A.id]!==I)p(A),l[A.id]=I}function m(A){let E=f();A.__bindingPointIndex=E;let R=t.createBuffer(),{__size:z,usage:I}=A;return t.bindBuffer(t.UNIFORM_BUFFER,R),t.bufferData(t.UNIFORM_BUFFER,z,I),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,R),R}function f(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let E=o[A.id],{uniforms:R,__cache:z}=A;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let I=0,L=R.length;I<L;I++){let W=Array.isArray(R[I])?R[I]:[R[I]];for(let b=0,T=W.length;b<T;b++){let U=W[b];if(v(U,I,b,z)===!0){let k=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],Y=0;for(let Q=0;Q<V.length;Q++){let q=V[Q],nt=M(q);if(typeof q==="number"||typeof q==="boolean")U.__data[0]=q,t.bufferSubData(t.UNIFORM_BUFFER,k+Y,U.__data);else if(q.isMatrix3)U.__data[0]=q.elements[0],U.__data[1]=q.elements[1],U.__data[2]=q.elements[2],U.__data[3]=0,U.__data[4]=q.elements[3],U.__data[5]=q.elements[4],U.__data[6]=q.elements[5],U.__data[7]=0,U.__data[8]=q.elements[6],U.__data[9]=q.elements[7],U.__data[10]=q.elements[8],U.__data[11]=0;else q.toArray(U.__data,Y),Y+=nt.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,k,U.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function v(A,E,R,z){let I=A.value,L=E+"_"+R;if(z[L]===void 0){if(typeof I==="number"||typeof I==="boolean")z[L]=I;else z[L]=I.clone();return!0}else{let W=z[L];if(typeof I==="number"||typeof I==="boolean"){if(W!==I)return z[L]=I,!0}else if(W.equals(I)===!1)return W.copy(I),!0}return!1}function S(A){let E=A.uniforms,R=0,z=16;for(let L=0,W=E.length;L<W;L++){let b=Array.isArray(E[L])?E[L]:[E[L]];for(let T=0,U=b.length;T<U;T++){let k=b[T],V=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,Q=V.length;Y<Q;Y++){let q=V[Y],nt=M(q),X=R%z,ct=X%nt.boundary,lt=X+ct;if(R+=ct,lt!==0&&z-lt<nt.storage)R+=z-lt;k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=R,R+=nt.storage}}}let I=R%z;if(I>0)R+=z-I;return A.__size=R,A.__cache={},this}function M(A){let E={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")E.boundary=4,E.storage=4;else if(A.isVector2)E.boundary=8,E.storage=8;else if(A.isVector3||A.isColor)E.boundary=16,E.storage=12;else if(A.isVector4)E.boundary=16,E.storage=16;else if(A.isMatrix3)E.boundary=48,E.storage=48;else if(A.isMatrix4)E.boundary=64,E.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return E}function _(A){let E=A.target;E.removeEventListener("dispose",_);let R=c.indexOf(E.__bindingPointIndex);c.splice(R,1),t.deleteBuffer(o[E.id]),delete o[E.id],delete l[E.id]}function x(){for(let A in o)t.deleteBuffer(o[A]);c=[],o={},l={}}return{bind:u,update:d,dispose:x}}class Tr{constructor(t={}){let{canvas:s=Ho(),context:r=null,depth:a=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=l;let v=new Uint32Array(4),S=new Int32Array(4),M=null,_=null,x=[],A=[];this.domElement=s,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let E=this,R=!1,z=0,I=0,L=null,W=-1,b=null,T=new le,U=new le,k=null,V=new Ht(0),Y=0,{width:Q,height:q}=s,nt=1,X=null,ct=null,lt=new le(0,0,Q,q),Ut=new le(0,0,Q,q),Yt=!1,K=new gs,rt=!1,Tt=!1,Ct=new re,ut=new re,Lt=new D,ne=new le,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function fe(){return L===null?nt:1}let B=r;function ve(g,w){return s.getContext(g,w)}try{let g={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in s)s.setAttribute("data-engine","three.js r170");if(s.addEventListener("webglcontextlost",J,!1),s.addEventListener("webglcontextrestored",j,!1),s.addEventListener("webglcontextcreationerror",gt,!1),B===null){if(B=ve("webgl2",g),B===null)if(ve("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let se,jt,Et,ue,wt,xt,C,y,H,tt,et,Z,At,ht,vt,Ot,st,_t,Ft,Dt,yt,Bt,Gt,de;function F(){if(se=new Qh(B),se.init(),Bt=new Id(B,se),jt=new qh(B,se,t,Bt),Et=new Ad(B,se),jt.reverseDepthBuffer&&f)Et.buffers.depth.setReversed(!0);ue=new eu(B),wt=new pd,xt=new Cd(B,se,Et,wt,jt,Bt,ue),C=new Zh(E),y=new Kh(E),H=new ll(B),Gt=new Vh(B,H),tt=new jh(B,H,ue,Gt),et=new iu(B,tt,H,ue),Ft=new nu(B,jt,xt),Ot=new Yh(wt),Z=new fd(E,C,y,se,jt,Gt,Ot),At=new Nd(E,wt),ht=new gd,vt=new Sd(se),_t=new Wh(E,C,y,Et,et,p,h),st=new Td(E,et,jt),de=new Fd(B,ue,jt,Et),Dt=new Xh(B,se,ue),yt=new tu(B,se,ue),ue.programs=Z.programs,E.capabilities=jt,E.extensions=se,E.properties=wt,E.renderLists=ht,E.shadowMap=st,E.state=Et,E.info=ue}F();let it=new po(E,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let g=se.get("WEBGL_lose_context");if(g)g.loseContext()},this.forceContextRestore=function(){let g=se.get("WEBGL_lose_context");if(g)g.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(g){if(g===void 0)return;nt=g,this.setSize(Q,q,!1)},this.getSize=function(g){return g.set(Q,q)},this.setSize=function(g,w,P=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Q=g,q=w,s.width=Math.floor(g*nt),s.height=Math.floor(w*nt),P===!0)s.style.width=g+"px",s.style.height=w+"px";this.setViewport(0,0,g,w)},this.getDrawingBufferSize=function(g){return g.set(Q*nt,q*nt).floor()},this.setDrawingBufferSize=function(g,w,P){Q=g,q=w,nt=P,s.width=Math.floor(g*P),s.height=Math.floor(w*P),this.setViewport(0,0,g,w)},this.getCurrentViewport=function(g){return g.copy(T)},this.getViewport=function(g){return g.copy(lt)},this.setViewport=function(g,w,P,O){if(g.isVector4)lt.set(g.x,g.y,g.z,g.w);else lt.set(g,w,P,O);Et.viewport(T.copy(lt).multiplyScalar(nt).round())},this.getScissor=function(g){return g.copy(Ut)},this.setScissor=function(g,w,P,O){if(g.isVector4)Ut.set(g.x,g.y,g.z,g.w);else Ut.set(g,w,P,O);Et.scissor(U.copy(Ut).multiplyScalar(nt).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(g){Et.setScissorTest(Yt=g)},this.setOpaqueSort=function(g){X=g},this.setTransparentSort=function(g){ct=g},this.getClearColor=function(g){return g.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(g=!0,w=!0,P=!0){let O=0;if(g){let N=!1;if(L!==null){let G=L.texture.format;N=G===1033||G===1031||G===1029}if(N){let G=L.texture.type,at=G===1009||G===1014||G===1012||G===1020||G===1017||G===1018,mt=_t.getClearColor(),dt=_t.getClearAlpha(),{r:Rt,g:zt,b:St}=mt;if(at)v[0]=Rt,v[1]=zt,v[2]=St,v[3]=dt,B.clearBufferuiv(B.COLOR,0,v);else S[0]=Rt,S[1]=zt,S[2]=St,S[3]=dt,B.clearBufferiv(B.COLOR,0,S)}else O|=B.COLOR_BUFFER_BIT}if(w)O|=B.DEPTH_BUFFER_BIT;if(P)O|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);B.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){s.removeEventListener("webglcontextlost",J,!1),s.removeEventListener("webglcontextrestored",j,!1),s.removeEventListener("webglcontextcreationerror",gt,!1),ht.dispose(),vt.dispose(),wt.dispose(),C.dispose(),y.dispose(),et.dispose(),Gt.dispose(),de.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Te),it.removeEventListener("sessionend",Bn),je.stop()};function J(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let g=ue.autoReset,w=st.enabled,P=st.autoUpdate,O=st.needsUpdate,N=st.type;F(),ue.autoReset=g,st.enabled=w,st.autoUpdate=P,st.needsUpdate=O,st.type=N}function gt(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function pt(g){let w=g.target;w.removeEventListener("dispose",pt),It(w)}function It(g){ie(g),wt.remove(g)}function ie(g){let w=wt.get(g).programs;if(w!==void 0){if(w.forEach(function(P){Z.releaseProgram(P)}),g.isShaderMaterial)Z.releaseShaderCache(g)}}this.renderBufferDirect=function(g,w,P,O,N,G){if(w===null)w=Jt;let at=N.isMesh&&N.matrixWorld.determinant()<0,mt=kn(g,w,P,O,N);Et.setMaterial(O,at);let dt=P.index,Rt=1;if(O.wireframe===!0){if(dt=tt.getWireframeAttribute(P),dt===void 0)return;Rt=2}let zt=P.drawRange,St=P.attributes.position,ot=zt.start*Rt,Nt=(zt.start+zt.count)*Rt;if(G!==null)ot=Math.max(ot,G.start*Rt),Nt=Math.min(Nt,(G.start+G.count)*Rt);if(dt!==null)ot=Math.max(ot,0),Nt=Math.min(Nt,dt.count);else if(St!==void 0&&St!==null)ot=Math.max(ot,0),Nt=Math.min(Nt,St.count);let Zt=Nt-ot;if(Zt<0||Zt===1/0)return;Gt.setup(N,O,mt,P,dt);let $t,Pt=Dt;if(dt!==null)$t=H.get(dt),Pt=yt,Pt.setIndex($t);if(N.isMesh)if(O.wireframe===!0)Et.setLineWidth(O.wireframeLinewidth*fe()),Pt.setMode(B.LINES);else Pt.setMode(B.TRIANGLES);else if(N.isLine){let bt=O.linewidth;if(bt===void 0)bt=1;if(Et.setLineWidth(bt*fe()),N.isLineSegments)Pt.setMode(B.LINES);else if(N.isLineLoop)Pt.setMode(B.LINE_LOOP);else Pt.setMode(B.LINE_STRIP)}else if(N.isPoints)Pt.setMode(B.POINTS);else if(N.isSprite)Pt.setMode(B.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Pt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(!se.get("WEBGL_multi_draw")){let{_multiDrawStarts:bt,_multiDrawCounts:pe,_multiDrawCount:Xt}=N,we=dt?H.get(dt).bytesPerElement:1,We=wt.get(O).currentProgram.getUniforms();for(let Se=0;Se<Xt;Se++)We.setValue(B,"_gl_DrawID",Se),Pt.render(bt[Se]/we,pe[Se])}else Pt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)Pt.renderInstances(ot,Zt,N.count);else if(P.isInstancedBufferGeometry){let bt=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,pe=Math.min(P.instanceCount,bt);Pt.renderInstances(ot,Zt,pe)}else Pt.render(ot,Zt)};function he(g,w,P){if(g.transparent===!0&&g.side===2&&g.forceSinglePass===!1)g.side=1,g.needsUpdate=!0,cn(g,w,P),g.side=0,g.needsUpdate=!0,cn(g,w,P),g.side=2;else cn(g,w,P)}this.compile=function(g,w,P=null){if(P===null)P=g;if(_=vt.get(P),_.init(w),A.push(_),P.traverseVisible(function(N){if(N.isLight&&N.layers.test(w.layers)){if(_.pushLight(N),N.castShadow)_.pushShadow(N)}}),g!==P)g.traverseVisible(function(N){if(N.isLight&&N.layers.test(w.layers)){if(_.pushLight(N),N.castShadow)_.pushShadow(N)}});_.setupLights();let O=new Set;return g.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let G=N.material;if(G)if(Array.isArray(G))for(let at=0;at<G.length;at++){let mt=G[at];he(mt,P,N),O.add(mt)}else he(G,P,N),O.add(G)}),A.pop(),_=null,O},this.compileAsync=function(g,w,P=null){let O=this.compile(g,w,P);return new Promise((N)=>{function G(){if(O.forEach(function(at){if(wt.get(at).currentProgram.isReady())O.delete(at)}),O.size===0){N(g);return}setTimeout(G,10)}if(se.get("KHR_parallel_shader_compile")!==null)G();else setTimeout(G,10)})};let te=null;function Oe(g){if(te)te(g)}function Te(){je.stop()}function Bn(){je.start()}let je=new ja;if(je.setAnimationLoop(Oe),typeof self<"u")je.setContext(self);this.setAnimationLoop=function(g){te=g,it.setAnimationLoop(g),g===null?je.stop():je.start()},it.addEventListener("sessionstart",Te),it.addEventListener("sessionend",Bn),this.render=function(g,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(g.matrixWorldAutoUpdate===!0)g.updateMatrixWorld();if(w.parent===null&&w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(it.enabled===!0&&it.isPresenting===!0){if(it.cameraAutoUpdate===!0)it.updateCamera(w);w=it.getCamera()}if(g.isScene===!0)g.onBeforeRender(E,g,w,L);if(_=vt.get(g,A.length),_.init(w),A.push(_),ut.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),K.setFromProjectionMatrix(ut),Tt=this.localClippingEnabled,rt=Ot.init(this.clippingPlanes,Tt),M=ht.get(g,x.length),M.init(),x.push(M),it.enabled===!0&&it.isPresenting===!0){let G=E.xr.getDepthSensingMesh();if(G!==null)zn(G,w,-1/0,E.sortObjects)}if(zn(g,w,0,E.sortObjects),M.finish(),E.sortObjects===!0)M.sort(X,ct);if(Vt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Vt)_t.addToRenderList(M,g);if(this.info.render.frame++,rt===!0)Ot.beginShadows();let P=_.state.shadowsArray;if(st.render(P,g,w),rt===!0)Ot.endShadows();if(this.info.autoReset===!0)this.info.reset();let O=M.opaque,N=M.transmissive;if(_.setupLights(),w.isArrayCamera){let G=w.cameras;if(N.length>0)for(let at=0,mt=G.length;at<mt;at++){let dt=G[at];fi(O,N,g,dt)}if(Vt)_t.render(g);for(let at=0,mt=G.length;at<mt;at++){let dt=G[at];En(M,g,dt,dt.viewport)}}else{if(N.length>0)fi(O,N,g,w);if(Vt)_t.render(g);En(M,g,w)}if(L!==null)xt.updateMultisampleRenderTarget(L),xt.updateRenderTargetMipmap(L);if(g.isScene===!0)g.onAfterRender(E,g,w);if(Gt.resetDefaultState(),W=-1,b=null,A.pop(),A.length>0){if(_=A[A.length-1],rt===!0)Ot.setGlobalState(E.clippingPlanes,_.state.camera)}else _=null;if(x.pop(),x.length>0)M=x[x.length-1];else M=null};function zn(g,w,P,O){if(g.visible===!1)return;if(g.layers.test(w.layers)){if(g.isGroup)P=g.renderOrder;else if(g.isLOD){if(g.autoUpdate===!0)g.update(w)}else if(g.isLight){if(_.pushLight(g),g.castShadow)_.pushShadow(g)}else if(g.isSprite){if(!g.frustumCulled||K.intersectsSprite(g)){if(O)ne.setFromMatrixPosition(g.matrixWorld).applyMatrix4(ut);let at=et.update(g),mt=g.material;if(mt.visible)M.push(g,at,mt,P,ne.z,null)}}else if(g.isMesh||g.isLine||g.isPoints){if(!g.frustumCulled||K.intersectsObject(g)){let at=et.update(g),mt=g.material;if(O){if(g.boundingSphere!==void 0){if(g.boundingSphere===null)g.computeBoundingSphere();ne.copy(g.boundingSphere.center)}else{if(at.boundingSphere===null)at.computeBoundingSphere();ne.copy(at.boundingSphere.center)}ne.applyMatrix4(g.matrixWorld).applyMatrix4(ut)}if(Array.isArray(mt)){let dt=at.groups;for(let Rt=0,zt=dt.length;Rt<zt;Rt++){let St=dt[Rt],ot=mt[St.materialIndex];if(ot&&ot.visible)M.push(g,at,ot,P,ne.z,St)}}else if(mt.visible)M.push(g,at,mt,P,ne.z,null)}}}let G=g.children;for(let at=0,mt=G.length;at<mt;at++)zn(G[at],w,P,O)}function En(g,w,P,O){let{opaque:N,transmissive:G,transparent:at}=g;if(_.setupLightsView(P),rt===!0)Ot.setGlobalState(E.clippingPlanes,P);if(O)Et.viewport(T.copy(O));if(N.length>0)bn(N,w,P);if(G.length>0)bn(G,w,P);if(at.length>0)bn(at,w,P);Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function fi(g,w,P,O){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[O.id]===void 0)_.state.transmissionRenderTarget[O.id]=new yn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace});let G=_.state.transmissionRenderTarget[O.id],at=O.viewport||T;G.setSize(at.z,at.w);let mt=E.getRenderTarget();if(E.setRenderTarget(G),E.getClearColor(V),Y=E.getClearAlpha(),Y<1)E.setClearColor(16777215,0.5);if(E.clear(),Vt)_t.render(P);let dt=E.toneMapping;E.toneMapping=0;let Rt=O.viewport;if(O.viewport!==void 0)O.viewport=void 0;if(_.setupLightsView(O),rt===!0)Ot.setGlobalState(E.clippingPlanes,O);if(bn(g,P,O),xt.updateMultisampleRenderTarget(G),xt.updateRenderTargetMipmap(G),se.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let St=0,ot=w.length;St<ot;St++){let Nt=w[St],{object:Zt,geometry:$t,material:Pt,group:bt}=Nt;if(Pt.side===2&&Zt.layers.test(O.layers)){let pe=Pt.side;Pt.side=1,Pt.needsUpdate=!0,pi(Zt,P,O,$t,Pt,bt),Pt.side=pe,Pt.needsUpdate=!0,zt=!0}}if(zt===!0)xt.updateMultisampleRenderTarget(G),xt.updateRenderTargetMipmap(G)}if(E.setRenderTarget(mt),E.setClearColor(V,Y),Rt!==void 0)O.viewport=Rt;E.toneMapping=dt}function bn(g,w,P){let O=w.isScene===!0?w.overrideMaterial:null;for(let N=0,G=g.length;N<G;N++){let at=g[N],{object:mt,geometry:dt}=at,Rt=O===null?at.material:O,zt=at.group;if(mt.layers.test(P.layers))pi(mt,w,P,dt,Rt,zt)}}function pi(g,w,P,O,N,G){if(g.onBeforeRender(E,w,P,O,N,G),g.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),N.onBeforeRender(E,w,P,O,g,G),N.transparent===!0&&N.side===2&&N.forceSinglePass===!1)N.side=1,N.needsUpdate=!0,E.renderBufferDirect(P,w,O,N,g,G),N.side=0,N.needsUpdate=!0,E.renderBufferDirect(P,w,O,N,g,G),N.side=2;else E.renderBufferDirect(P,w,O,N,g,G);g.onAfterRender(E,w,P,O,N,G)}function cn(g,w,P){if(w.isScene!==!0)w=Jt;let O=wt.get(g),N=_.state.lights,G=_.state.shadowsArray,at=N.state.version,mt=Z.getParameters(g,N.state,G,w,P),dt=Z.getProgramCacheKey(mt),Rt=O.programs;if(O.environment=g.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(g.isMeshStandardMaterial?y:C).get(g.envMap||O.environment),O.envMapRotation=O.environment!==null&&g.envMap===null?w.environmentRotation:g.envMapRotation,Rt===void 0)g.addEventListener("dispose",pt),Rt=new Map,O.programs=Rt;let zt=Rt.get(dt);if(zt!==void 0){if(O.currentProgram===zt&&O.lightsStateVersion===at)return Hn(g,mt),zt}else mt.uniforms=Z.getUniforms(g),g.onBeforeCompile(mt,E),zt=Z.acquireProgram(mt,dt),Rt.set(dt,zt),O.uniforms=mt.uniforms;let St=O.uniforms;if(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)St.clippingPlanes=Ot.uniform;if(Hn(g,mt),O.needsLights=Bi(g),O.lightsStateVersion=at,O.needsLights)St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix;return O.currentProgram=zt,O.uniformsList=null,zt}function mi(g){if(g.uniformsList===null){let w=g.currentProgram.getUniforms();g.uniformsList=Ci.seqWithValue(w.seq,g.uniforms)}return g.uniformsList}function Hn(g,w){let P=wt.get(g);P.outputColorSpace=w.outputColorSpace,P.batching=w.batching,P.batchingColor=w.batchingColor,P.instancing=w.instancing,P.instancingColor=w.instancingColor,P.instancingMorph=w.instancingMorph,P.skinning=w.skinning,P.morphTargets=w.morphTargets,P.morphNormals=w.morphNormals,P.morphColors=w.morphColors,P.morphTargetsCount=w.morphTargetsCount,P.numClippingPlanes=w.numClippingPlanes,P.numIntersection=w.numClipIntersection,P.vertexAlphas=w.vertexAlphas,P.vertexTangents=w.vertexTangents,P.toneMapping=w.toneMapping}function kn(g,w,P,O,N){if(w.isScene!==!0)w=Jt;xt.resetTextureUnits();let G=w.fog,at=O.isMeshStandardMaterial?w.environment:null,mt=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",dt=(O.isMeshStandardMaterial?y:C).get(O.envMap||at),Rt=O.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,zt=!!P.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!P.morphAttributes.position,ot=!!P.morphAttributes.normal,Nt=!!P.morphAttributes.color,Zt=0;if(O.toneMapped){if(L===null||L.isXRRenderTarget===!0)Zt=E.toneMapping}let $t=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Pt=$t!==void 0?$t.length:0,bt=wt.get(O),pe=_.state.lights;if(rt===!0){if(Tt===!0||g!==b){let Ce=g===b&&O.id===W;Ot.setState(O,g,Ce)}}let Xt=!1;if(O.version===bt.__version){if(bt.needsLights&&bt.lightsStateVersion!==pe.state.version)Xt=!0;else if(bt.outputColorSpace!==mt)Xt=!0;else if(N.isBatchedMesh&&bt.batching===!1)Xt=!0;else if(!N.isBatchedMesh&&bt.batching===!0)Xt=!0;else if(N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null)Xt=!0;else if(N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null)Xt=!0;else if(N.isInstancedMesh&&bt.instancing===!1)Xt=!0;else if(!N.isInstancedMesh&&bt.instancing===!0)Xt=!0;else if(N.isSkinnedMesh&&bt.skinning===!1)Xt=!0;else if(!N.isSkinnedMesh&&bt.skinning===!0)Xt=!0;else if(N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null)Xt=!0;else if(N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null)Xt=!0;else if(N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null)Xt=!0;else if(N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null)Xt=!0;else if(bt.envMap!==dt)Xt=!0;else if(O.fog===!0&&bt.fog!==G)Xt=!0;else if(bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ot.numPlanes||bt.numIntersection!==Ot.numIntersection))Xt=!0;else if(bt.vertexAlphas!==Rt)Xt=!0;else if(bt.vertexTangents!==zt)Xt=!0;else if(bt.morphTargets!==St)Xt=!0;else if(bt.morphNormals!==ot)Xt=!0;else if(bt.morphColors!==Nt)Xt=!0;else if(bt.toneMapping!==Zt)Xt=!0;else if(bt.morphTargetsCount!==Pt)Xt=!0}else Xt=!0,bt.__version=O.version;let we=bt.currentProgram;if(Xt===!0)we=cn(O,w,N);let We=!1,Se=!1,tn=!1,Kt=we.getUniforms(),Qt=bt.uniforms;if(Et.useProgram(we.program))We=!0,Se=!0,tn=!0;if(O.id!==W)W=O.id,Se=!0;if(We||b!==g){if(Et.buffers.depth.getReversed())Ct.copy(g.projectionMatrix),Go(Ct),Wo(Ct),Kt.setValue(B,"projectionMatrix",Ct);else Kt.setValue(B,"projectionMatrix",g.projectionMatrix);Kt.setValue(B,"viewMatrix",g.matrixWorldInverse);let hn=Kt.map.cameraPosition;if(hn!==void 0)hn.setValue(B,Lt.setFromMatrixPosition(g.matrixWorld));if(jt.logarithmicDepthBuffer)Kt.setValue(B,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2));if(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)Kt.setValue(B,"isOrthographic",g.isOrthographicCamera===!0);if(b!==g)b=g,Se=!0,tn=!0}if(N.isSkinnedMesh){Kt.setOptional(B,N,"bindMatrix"),Kt.setOptional(B,N,"bindMatrixInverse");let Ce=N.skeleton;if(Ce){if(Ce.boneTexture===null)Ce.computeBoneTexture();Kt.setValue(B,"boneTexture",Ce.boneTexture,xt)}}if(N.isBatchedMesh){if(Kt.setOptional(B,N,"batchingTexture"),Kt.setValue(B,"batchingTexture",N._matricesTexture,xt),Kt.setOptional(B,N,"batchingIdTexture"),Kt.setValue(B,"batchingIdTexture",N._indirectTexture,xt),Kt.setOptional(B,N,"batchingColorTexture"),N._colorsTexture!==null)Kt.setValue(B,"batchingColorTexture",N._colorsTexture,xt)}let Fe=P.morphAttributes;if(Fe.position!==void 0||Fe.normal!==void 0||Fe.color!==void 0)Ft.update(N,P,we);if(Se||bt.receiveShadow!==N.receiveShadow)bt.receiveShadow=N.receiveShadow,Kt.setValue(B,"receiveShadow",N.receiveShadow);if(O.isMeshGouraudMaterial&&O.envMap!==null)Qt.envMap.value=dt,Qt.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1;if(O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null)Qt.envMapIntensity.value=w.environmentIntensity;if(Se){if(Kt.setValue(B,"toneMappingExposure",E.toneMappingExposure),bt.needsLights)gi(Qt,tn);if(G&&O.fog===!0)At.refreshFogUniforms(Qt,G);At.refreshMaterialUniforms(Qt,O,nt,q,_.state.transmissionRenderTarget[g.id]),Ci.upload(B,mi(bt),Qt,xt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0)Ci.upload(B,mi(bt),Qt,xt),O.uniformsNeedUpdate=!1;if(O.isSpriteMaterial)Kt.setValue(B,"center",N.center);if(Kt.setValue(B,"modelViewMatrix",N.modelViewMatrix),Kt.setValue(B,"normalMatrix",N.normalMatrix),Kt.setValue(B,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Ce=O.uniformsGroups;for(let hn=0,un=Ce.length;hn<un;hn++){let Hr=Ce[hn];de.update(Hr,we),de.bind(Hr,we)}}return we}function gi(g,w){g.ambientLightColor.needsUpdate=w,g.lightProbe.needsUpdate=w,g.directionalLights.needsUpdate=w,g.directionalLightShadows.needsUpdate=w,g.pointLights.needsUpdate=w,g.pointLightShadows.needsUpdate=w,g.spotLights.needsUpdate=w,g.spotLightShadows.needsUpdate=w,g.rectAreaLights.needsUpdate=w,g.hemisphereLights.needsUpdate=w}function Bi(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}if(this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(g,w,P){wt.get(g.texture).__webglTexture=w,wt.get(g.depthTexture).__webglTexture=P;let O=wt.get(g);if(O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=P===void 0,!O.__autoAllocateDepthBuffer){if(se.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(g,w){let P=wt.get(g);P.__webglFramebuffer=w,P.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(g,w=0,P=0){L=g,z=w,I=P;let O=!0,N=null,G=!1,at=!1;if(g){let dt=wt.get(g);if(dt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),O=!1;else if(dt.__webglFramebuffer===void 0)xt.setupRenderTarget(g);else if(dt.__hasExternalTextures)xt.rebindTextures(g,wt.get(g.texture).__webglTexture,wt.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let St=g.depthTexture;if(dt.__boundDepthTexture!==St){if(St!==null&&wt.has(St)&&(g.width!==St.image.width||g.height!==St.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(g)}}let Rt=g.texture;if(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)at=!0;let zt=wt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget){if(Array.isArray(zt[w]))N=zt[w][P];else N=zt[w];G=!0}else if(g.samples>0&&xt.useMultisampledRTT(g)===!1)N=wt.get(g).__webglMultisampledFramebuffer;else if(Array.isArray(zt))N=zt[P];else N=zt;T.copy(g.viewport),U.copy(g.scissor),k=g.scissorTest}else T.copy(lt).multiplyScalar(nt).floor(),U.copy(Ut).multiplyScalar(nt).floor(),k=Yt;if(Et.bindFramebuffer(B.FRAMEBUFFER,N)&&O)Et.drawBuffers(g,N);if(Et.viewport(T),Et.scissor(U),Et.setScissorTest(k),G){let dt=wt.get(g.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+w,dt.__webglTexture,P)}else if(at){let dt=wt.get(g.texture),Rt=w||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,P||0,Rt)}W=-1},this.readRenderTargetPixels=function(g,w,P,O,N,G,at){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&at!==void 0)mt=mt[at];if(mt){Et.bindFramebuffer(B.FRAMEBUFFER,mt);try{let dt=g.texture,{format:Rt,type:zt}=dt;if(!jt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(w>=0&&w<=g.width-O&&(P>=0&&P<=g.height-N))B.readPixels(w,P,O,N,Bt.convert(Rt),Bt.convert(zt),G)}finally{let dt=L!==null?wt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(g,w,P,O,N,G,at){if(!(g&&g.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&at!==void 0)mt=mt[at];if(mt){let dt=g.texture,{format:Rt,type:zt}=dt;if(!jt.textureFormatReadable(Rt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(zt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=g.width-O&&(P>=0&&P<=g.height-N)){Et.bindFramebuffer(B.FRAMEBUFFER,mt);let St=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,St),B.bufferData(B.PIXEL_PACK_BUFFER,G.byteLength,B.STREAM_READ),B.readPixels(w,P,O,N,Bt.convert(Rt),Bt.convert(zt),0);let ot=L!==null?wt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,ot);let Nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ko(B,Nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,St),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,G),B.deleteBuffer(St),B.deleteSync(Nt),G}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(g,w=null,P=0){if(g.isTexture!==!0)Ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,g=arguments[1];let O=Math.pow(2,-P),N=Math.floor(g.image.width*O),G=Math.floor(g.image.height*O),at=w!==null?w.x:0,mt=w!==null?w.y:0;xt.setTexture2D(g,0),B.copyTexSubImage2D(B.TEXTURE_2D,P,0,0,at,mt,N,G),Et.unbindTexture()},this.copyTextureToTexture=function(g,w,P=null,O=null,N=0){if(g.isTexture!==!0)Ai("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,g=arguments[1],w=arguments[2],N=arguments[3]||0,P=null;let G,at,mt,dt,Rt,zt,St,ot,Nt,Zt=g.isCompressedTexture?g.mipmaps[N]:g.image;if(P!==null)G=P.max.x-P.min.x,at=P.max.y-P.min.y,mt=P.isBox3?P.max.z-P.min.z:1,dt=P.min.x,Rt=P.min.y,zt=P.isBox3?P.min.z:0;else G=Zt.width,at=Zt.height,mt=Zt.depth||1,dt=0,Rt=0,zt=0;if(O!==null)St=O.x,ot=O.y,Nt=O.z;else St=0,ot=0,Nt=0;let $t=Bt.convert(w.format),Pt=Bt.convert(w.type),bt;if(w.isData3DTexture)xt.setTexture3D(w,0),bt=B.TEXTURE_3D;else if(w.isDataArrayTexture||w.isCompressedArrayTexture)xt.setTexture2DArray(w,0),bt=B.TEXTURE_2D_ARRAY;else xt.setTexture2D(w,0),bt=B.TEXTURE_2D;B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,w.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=B.getParameter(B.UNPACK_ROW_LENGTH),Xt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),we=B.getParameter(B.UNPACK_SKIP_PIXELS),We=B.getParameter(B.UNPACK_SKIP_ROWS),Se=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Zt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Zt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Rt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zt);let tn=g.isDataArrayTexture||g.isData3DTexture,Kt=w.isDataArrayTexture||w.isData3DTexture;if(g.isRenderTargetTexture||g.isDepthTexture){let Qt=wt.get(g),Fe=wt.get(w),Ce=wt.get(Qt.__renderTarget),hn=wt.get(Fe.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Ce.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let un=0;un<mt;un++){if(tn)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(g).__webglTexture,N,zt+un);if(g.isDepthTexture){if(Kt)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,N,Nt+un);B.blitFramebuffer(dt,Rt,G,at,St,ot,G,at,B.DEPTH_BUFFER_BIT,B.NEAREST)}else if(Kt)B.copyTexSubImage3D(bt,N,St,ot,Nt+un,dt,Rt,G,at);else B.copyTexSubImage2D(bt,N,St,ot,Nt+un,dt,Rt,G,at)}Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Kt)if(g.isDataTexture||g.isData3DTexture)B.texSubImage3D(bt,N,St,ot,Nt,G,at,mt,$t,Pt,Zt.data);else if(w.isCompressedArrayTexture)B.compressedTexSubImage3D(bt,N,St,ot,Nt,G,at,mt,$t,Zt.data);else B.texSubImage3D(bt,N,St,ot,Nt,G,at,mt,$t,Pt,Zt);else if(g.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,N,St,ot,G,at,$t,Pt,Zt.data);else if(g.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,N,St,ot,Zt.width,Zt.height,$t,Zt.data);else B.texSubImage2D(B.TEXTURE_2D,N,St,ot,G,at,$t,Pt,Zt);if(B.pixelStorei(B.UNPACK_ROW_LENGTH,pe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,we),B.pixelStorei(B.UNPACK_SKIP_ROWS,We),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Se),N===0&&w.generateMipmaps)B.generateMipmap(bt);Et.unbindTexture()},this.copyTextureToTexture3D=function(g,w,P=null,O=null,N=0){if(g.isTexture!==!0)Ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),P=arguments[0]||null,O=arguments[1]||null,g=arguments[2],w=arguments[3],N=arguments[4]||0;return Ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,w,P,O,N)},this.initRenderTarget=function(g){if(wt.get(g).__webglFramebuffer===void 0)xt.setupRenderTarget(g)},this.initTexture=function(g){if(g.isCubeTexture)xt.setTextureCube(g,0);else if(g.isData3DTexture)xt.setTexture3D(g,0);else if(g.isDataArrayTexture||g.isCompressedArrayTexture)xt.setTexture2DArray(g,0);else xt.setTexture2D(g,0);Et.unbindTexture()},this.resetState=function(){z=0,I=0,L=null,Et.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let s=this.getContext();s.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),s.unpackColorSpace=ee._getUnpackColorSpace()}}class xs{constructor(t,s=1,r=1000){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=s,this.far=r}clone(){return new xs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wr extends me{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,s){if(super.copy(t,s),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let s=super.toJSON(t);if(this.fog!==null)s.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)s.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)s.object.backgroundIntensity=this.backgroundIntensity;if(s.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)s.object.environmentIntensity=this.environmentIntensity;return s.object.environmentRotation=this.environmentRotation.toArray(),s}}class mo{constructor(t,s){this.isInterleavedBuffer=!0,this.array=t,this.stride=s,this.count=t!==void 0?t.length/s:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,s){this.updateRanges.push({start:t,count:s})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,s,r){t*=this.stride,r*=s.stride;for(let a=0,o=this.stride;a<o;a++)this.array[t+a]=s.array[r+a];return this}set(t,s=0){return this.array.set(t,s),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=vn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let s=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(s,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=vn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ue=new D;class ms{constructor(t,s,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=s,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let s=0,r=this.data.count;s<r;s++)Ue.fromBufferAttribute(this,s),Ue.applyMatrix4(t),this.setXYZ(s,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let s=0,r=this.count;s<r;s++)Ue.fromBufferAttribute(this,s),Ue.applyNormalMatrix(t),this.setXYZ(s,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let s=0,r=this.count;s<r;s++)Ue.fromBufferAttribute(this,s),Ue.transformDirection(t),this.setXYZ(s,Ue.x,Ue.y,Ue.z);return this}getComponent(t,s){let r=this.array[t*this.data.stride+this.offset+s];if(this.normalized)r=Je(r,this.array);return r}setComponent(t,s,r){if(this.normalized)r=ae(r,this.array);return this.data.array[t*this.data.stride+this.offset+s]=r,this}setX(t,s){if(this.normalized)s=ae(s,this.array);return this.data.array[t*this.data.stride+this.offset]=s,this}setY(t,s){if(this.normalized)s=ae(s,this.array);return this.data.array[t*this.data.stride+this.offset+1]=s,this}setZ(t,s){if(this.normalized)s=ae(s,this.array);return this.data.array[t*this.data.stride+this.offset+2]=s,this}setW(t,s){if(this.normalized)s=ae(s,this.array);return this.data.array[t*this.data.stride+this.offset+3]=s,this}getX(t){let s=this.data.array[t*this.data.stride+this.offset];if(this.normalized)s=Je(s,this.array);return s}getY(t){let s=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)s=Je(s,this.array);return s}getZ(t){let s=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)s=Je(s,this.array);return s}getW(t){let s=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)s=Je(s,this.array);return s}setXY(t,s,r){if(t=t*this.data.stride+this.offset,this.normalized)s=ae(s,this.array),r=ae(r,this.array);return this.data.array[t+0]=s,this.data.array[t+1]=r,this}setXYZ(t,s,r,a){if(t=t*this.data.stride+this.offset,this.normalized)s=ae(s,this.array),r=ae(r,this.array),a=ae(a,this.array);return this.data.array[t+0]=s,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,s,r,a,o){if(t=t*this.data.stride+this.offset,this.normalized)s=ae(s,this.array),r=ae(r,this.array),a=ae(a,this.array),o=ae(o,this.array);return this.data.array[t+0]=s,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let s=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)s.push(this.data.array[a+o])}return new be(new this.array.constructor(s),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new ms(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let s=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)s.push(this.data.array[a+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:s,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class vs extends Sn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ei,Mi=new D,ni=new D,ii=new D,si=new Mt,Si=new Mt,go=new re,rs=new D,Ei=new D,as=new D,Pa=new Mt,nr=new Mt,La=new Mt;class ys extends me{constructor(t=new vs){super();if(this.isSprite=!0,this.type="Sprite",ei===void 0){ei=new Re;let s=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),r=new mo(s,5);ei.setIndex([0,1,2,0,2,3]),ei.setAttribute("position",new ms(r,3,0,!1)),ei.setAttribute("uv",new ms(r,2,3,!1))}this.geometry=ei,this.material=t,this.center=new Mt(0.5,0.5)}raycast(t,s){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ni.setFromMatrixScale(this.matrixWorld),go.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ii.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ni.multiplyScalar(-ii.z);let r=this.material.rotation,a,o;if(r!==0)o=Math.cos(r),a=Math.sin(r);let l=this.center;os(rs.set(-0.5,-0.5,0),ii,l,ni,a,o),os(Ei.set(0.5,-0.5,0),ii,l,ni,a,o),os(as.set(0.5,0.5,0),ii,l,ni,a,o),Pa.set(0,0),nr.set(1,0),La.set(1,1);let c=t.ray.intersectTriangle(rs,Ei,as,!1,Mi);if(c===null){if(os(Ei.set(-0.5,0.5,0),ii,l,ni,a,o),nr.set(0,1),c=t.ray.intersectTriangle(rs,as,Ei,!1,Mi),c===null)return}let h=t.ray.origin.distanceTo(Mi);if(h<t.near||h>t.far)return;s.push({distance:h,point:Mi.clone(),uv:ke.getInterpolation(Mi,rs,Ei,as,Pa,nr,La,new Mt),face:null,object:this})}copy(t,s){if(super.copy(t,s),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function os(t,s,r,a,o,l){if(si.subVectors(t,r).addScalar(0.5).multiply(a),o!==void 0)Si.x=l*si.x-o*si.y,Si.y=o*si.x+l*si.y;else Si.copy(si);t.copy(s),t.x+=Si.x,t.y+=Si.y,t.applyMatrix4(go)}class _o extends De{constructor(t=null,s=1,r=1,a,o,l,c,h,u=1003,d=1003,m,f){super(null,l,c,h,u,d,a,o,m,f);this.isDataTexture=!0,this.image={data:t,width:s,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur extends be{constructor(t,s,r,a=1){super(t,s,r);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ri=new re,Da=new re,ls=[],Ua=new Mn,Od=new re,bi=new kt,Ti=new Nn;class On extends kt{constructor(t,s,r){super(t,s);this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,Od)}computeBoundingBox(){let t=this.geometry,s=this.count;if(this.boundingBox===null)this.boundingBox=new Mn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let r=0;r<s;r++)this.getMatrixAt(r,ri),Ua.copy(t.boundingBox).applyMatrix4(ri),this.boundingBox.union(Ua)}computeBoundingSphere(){let t=this.geometry,s=this.count;if(this.boundingSphere===null)this.boundingSphere=new Nn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let r=0;r<s;r++)this.getMatrixAt(r,ri),Ti.copy(t.boundingSphere).applyMatrix4(ri),this.boundingSphere.union(Ti)}copy(t,s){if(super.copy(t,s),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,s){s.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,s){s.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,s){let r=s.morphTargetInfluences,a=this.morphTexture.source.data.data,o=r.length+1,l=t*o+1;for(let c=0;c<r.length;c++)r[c]=a[l+c]}raycast(t,s){let r=this.matrixWorld,a=this.count;if(bi.geometry=this.geometry,bi.material=this.material,bi.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ti.copy(this.boundingSphere),Ti.applyMatrix4(r),t.ray.intersectsSphere(Ti)===!1)return;for(let o=0;o<a;o++){this.getMatrixAt(o,ri),Da.multiplyMatrices(r,ri),bi.matrixWorld=Da,bi.raycast(t,ls);for(let l=0,c=ls.length;l<c;l++){let h=ls[l];h.instanceId=o,h.object=this,s.push(h)}ls.length=0}}setColorAt(t,s){if(this.instanceColor===null)this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3);s.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,s){s.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,s){let r=s.morphTargetInfluences,a=r.length+1;if(this.morphTexture===null)this.morphTexture=new _o(new Float32Array(a*this.count),a,this.count,1028,1015);let o=this.morphTexture.source.data.data,l=0;for(let u=0;u<r.length;u++)l+=r[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=a*t;o[h]=c,o.set(r,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Di extends Sn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Na=new re,dr=new gr,cs=new Nn,hs=new D;class Ui extends me{constructor(t=new Re,s=new Di){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=s,this.updateMorphTargets()}copy(t,s){return super.copy(t,s),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,s){let r=this.geometry,a=this.matrixWorld,o=t.params.Points.threshold,l=r.drawRange;if(r.boundingSphere===null)r.computeBoundingSphere();if(cs.copy(r.boundingSphere),cs.applyMatrix4(a),cs.radius+=o,t.ray.intersectsSphere(cs)===!1)return;Na.copy(a).invert(),dr.copy(t.ray).applyMatrix4(Na);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=r.index,m=r.attributes.position;if(u!==null){let f=Math.max(0,l.start),p=Math.min(u.count,l.start+l.count);for(let v=f,S=p;v<S;v++){let M=u.getX(v);hs.fromBufferAttribute(m,M),Fa(hs,M,h,a,t,s,this)}}else{let f=Math.max(0,l.start),p=Math.min(m.count,l.start+l.count);for(let v=f,S=p;v<S;v++)hs.fromBufferAttribute(m,v),Fa(hs,v,h,a,t,s,this)}}updateMorphTargets(){let s=this.geometry.morphAttributes,r=Object.keys(s);if(r.length>0){let a=s[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=a.length;o<l;o++){let c=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function Fa(t,s,r,a,o,l,c){let h=dr.distanceSqToPoint(t);if(h<r){let u=new D;dr.closestPointToPoint(t,u),u.applyMatrix4(a);let d=o.ray.origin.distanceTo(u);if(d<o.near||d>o.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:s,face:null,faceIndex:null,barycoord:null,object:c})}}class Ms extends De{constructor(t,s,r,a,o,l,c,h,u){super(t,s,r,a,o,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ye{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,s){let r=this.getUtoTmapping(t);return this.getPoint(r,s)}getPoints(t=5){let s=[];for(let r=0;r<=t;r++)s.push(this.getPoint(r/t));return s}getSpacedPoints(t=5){let s=[];for(let r=0;r<=t;r++)s.push(this.getPointAt(r/t));return s}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let s=[],r,a=this.getPoint(0),o=0;s.push(0);for(let l=1;l<=t;l++)r=this.getPoint(l/t),o+=r.distanceTo(a),s.push(o),a=r;return this.cacheArcLengths=s,s}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,s){let r=this.getLengths(),a=0,o=r.length,l;if(s)l=s;else l=t*r[o-1];let c=0,h=o-1,u;while(c<=h)if(a=Math.floor(c+(h-c)/2),u=r[a]-l,u<0)c=a+1;else if(u>0)h=a-1;else{h=a;break}if(a=h,r[a]===l)return a/(o-1);let d=r[a],f=r[a+1]-d,p=(l-d)/f;return(a+p)/(o-1)}getTangent(t,s){let a=t-0.0001,o=t+0.0001;if(a<0)a=0;if(o>1)o=1;let l=this.getPoint(a),c=this.getPoint(o),h=s||(l.isVector2?new Mt:new D);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,s){let r=this.getUtoTmapping(t);return this.getTangent(r,s)}computeFrenetFrames(t,s){let r=new D,a=[],o=[],l=[],c=new D,h=new re;for(let p=0;p<=t;p++){let v=p/t;a[p]=this.getTangentAt(v,new D)}o[0]=new D,l[0]=new D;let u=Number.MAX_VALUE,d=Math.abs(a[0].x),m=Math.abs(a[0].y),f=Math.abs(a[0].z);if(d<=u)u=d,r.set(1,0,0);if(m<=u)u=m,r.set(0,1,0);if(f<=u)r.set(0,0,1);c.crossVectors(a[0],r).normalize(),o[0].crossVectors(a[0],c),l[0].crossVectors(a[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),l[p]=l[p-1].clone(),c.crossVectors(a[p-1],a[p]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(Ae(a[p-1].dot(a[p]),-1,1));o[p].applyMatrix4(h.makeRotationAxis(c,v))}l[p].crossVectors(a[p],o[p])}if(s===!0){let p=Math.acos(Ae(o[0].dot(o[t]),-1,1));if(p/=t,a[0].dot(c.crossVectors(o[0],o[t]))>0)p=-p;for(let v=1;v<=t;v++)o[v].applyMatrix4(h.makeRotationAxis(a[v],p*v)),l[v].crossVectors(a[v],o[v])}return{tangents:a,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ss extends Ye{constructor(t=0,s=0,r=1,a=1,o=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=s,this.xRadius=r,this.yRadius=a,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,s=new Mt){let r=s,a=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;while(o<0)o+=a;while(o>a)o-=a;if(o<Number.EPSILON)if(l)o=0;else o=a;if(this.aClockwise===!0&&!l)if(o===a)o=-a;else o=o-a;let c=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=h-this.aX,p=u-this.aY;h=f*d-p*m+this.aX,u=f*m+p*d+this.aY}return r.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xo extends Ss{constructor(t,s,r,a,o,l){super(t,s,r,r,a,o,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Ar(){let t=0,s=0,r=0,a=0;function o(l,c,h,u){t=l,s=h,r=-3*l+3*c-2*h-u,a=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){o(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,m,f){let p=(c-l)/d-(h-l)/(d+m)+(h-c)/m,v=(h-c)/m-(u-c)/(m+f)+(u-h)/f;p*=m,v*=m,o(c,h,p,v)},calc:function(l){let c=l*l,h=c*l;return t+s*l+r*c+a*h}}}var us=new D,ir=new Ar,sr=new Ar,rr=new Ar;class vo extends Ye{constructor(t=[],s=!1,r="centripetal",a=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=s,this.curveType=r,this.tension=a}getPoint(t,s=new D){let r=s,a=this.points,o=a.length,l=(o-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o;else if(h===0&&c===o-1)c=o-2,h=1;let u,d;if(this.closed||c>0)u=a[(c-1)%o];else us.subVectors(a[0],a[1]).add(a[0]),u=us;let m=a[c%o],f=a[(c+1)%o];if(this.closed||c+2<o)d=a[(c+2)%o];else us.subVectors(a[o-1],a[o-2]).add(a[o-1]),d=us;if(this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?0.5:0.25,v=Math.pow(u.distanceToSquared(m),p),S=Math.pow(m.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(d),p);if(S<0.0001)S=1;if(v<0.0001)v=S;if(M<0.0001)M=S;ir.initNonuniformCatmullRom(u.x,m.x,f.x,d.x,v,S,M),sr.initNonuniformCatmullRom(u.y,m.y,f.y,d.y,v,S,M),rr.initNonuniformCatmullRom(u.z,m.z,f.z,d.z,v,S,M)}else if(this.curveType==="catmullrom")ir.initCatmullRom(u.x,m.x,f.x,d.x,this.tension),sr.initCatmullRom(u.y,m.y,f.y,d.y,this.tension),rr.initCatmullRom(u.z,m.z,f.z,d.z,this.tension);return r.set(ir.calc(h),sr.calc(h),rr.calc(h)),r}copy(t){super.copy(t),this.points=[];for(let s=0,r=t.points.length;s<r;s++){let a=t.points[s];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let s=0,r=this.points.length;s<r;s++){let a=this.points[s];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let s=0,r=t.points.length;s<r;s++){let a=t.points[s];this.points.push(new D().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oa(t,s,r,a,o){let l=(a-s)*0.5,c=(o-r)*0.5,h=t*t,u=t*h;return(2*r-2*a+l+c)*u+(-3*r+3*a-2*l-c)*h+l*t+r}function Bd(t,s){let r=1-t;return r*r*s}function zd(t,s){return 2*(1-t)*t*s}function Hd(t,s){return t*t*s}function Ii(t,s,r,a){return Bd(t,s)+zd(t,r)+Hd(t,a)}function kd(t,s){let r=1-t;return r*r*r*s}function Gd(t,s){let r=1-t;return 3*r*r*t*s}function Wd(t,s){return 3*(1-t)*t*t*s}function Vd(t,s){return t*t*t*s}function Pi(t,s,r,a,o){return kd(t,s)+Gd(t,r)+Wd(t,a)+Vd(t,o)}class Rr extends Ye{constructor(t=new Mt,s=new Mt,r=new Mt,a=new Mt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=s,this.v2=r,this.v3=a}getPoint(t,s=new Mt){let r=s,a=this.v0,o=this.v1,l=this.v2,c=this.v3;return r.set(Pi(t,a.x,o.x,l.x,c.x),Pi(t,a.y,o.y,l.y,c.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yo extends Ye{constructor(t=new D,s=new D,r=new D,a=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=s,this.v2=r,this.v3=a}getPoint(t,s=new D){let r=s,a=this.v0,o=this.v1,l=this.v2,c=this.v3;return r.set(Pi(t,a.x,o.x,l.x,c.x),Pi(t,a.y,o.y,l.y,c.y),Pi(t,a.z,o.z,l.z,c.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cr extends Ye{constructor(t=new Mt,s=new Mt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=s}getPoint(t,s=new Mt){let r=s;if(t===1)r.copy(this.v2);else r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1);return r}getPointAt(t,s){return this.getPoint(t,s)}getTangent(t,s=new Mt){return s.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,s){return this.getTangent(t,s)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mo extends Ye{constructor(t=new D,s=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=s}getPoint(t,s=new D){let r=s;if(t===1)r.copy(this.v2);else r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1);return r}getPointAt(t,s){return this.getPoint(t,s)}getTangent(t,s=new D){return s.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,s){return this.getTangent(t,s)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ir extends Ye{constructor(t=new Mt,s=new Mt,r=new Mt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=s,this.v2=r}getPoint(t,s=new Mt){let r=s,a=this.v0,o=this.v1,l=this.v2;return r.set(Ii(t,a.x,o.x,l.x),Ii(t,a.y,o.y,l.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class So extends Ye{constructor(t=new D,s=new D,r=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=s,this.v2=r}getPoint(t,s=new D){let r=s,a=this.v0,o=this.v1,l=this.v2;return r.set(Ii(t,a.x,o.x,l.x),Ii(t,a.y,o.y,l.y),Ii(t,a.z,o.z,l.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pr extends Ye{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,s=new Mt){let r=s,a=this.points,o=(a.length-1)*t,l=Math.floor(o),c=o-l,h=a[l===0?l:l-1],u=a[l],d=a[l>a.length-2?a.length-1:l+1],m=a[l>a.length-3?a.length-1:l+2];return r.set(Oa(c,h.x,u.x,d.x,m.x),Oa(c,h.y,u.y,d.y,m.y)),r}copy(t){super.copy(t),this.points=[];for(let s=0,r=t.points.length;s<r;s++){let a=t.points[s];this.points.push(a.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let s=0,r=this.points.length;s<r;s++){let a=this.points[s];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let s=0,r=t.points.length;s<r;s++){let a=t.points[s];this.points.push(new Mt().fromArray(a))}return this}}var Ba=Object.freeze({__proto__:null,ArcCurve:xo,CatmullRomCurve3:vo,CubicBezierCurve:Rr,CubicBezierCurve3:yo,EllipseCurve:Ss,LineCurve:Cr,LineCurve3:Mo,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:So,SplineCurve:Pr});class Eo extends Ye{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),s=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(s)){let r=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[r](s,t))}return this}getPoint(t,s){let r=t*this.getLength(),a=this.getCurveLengths(),o=0;while(o<a.length){if(a[o]>=r){let l=a[o]-r,c=this.curves[o],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,s)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],s=0;for(let r=0,a=this.curves.length;r<a;r++)s+=this.curves[r].getLength(),t.push(s);return this.cacheLengths=t,t}getSpacedPoints(t=40){let s=[];for(let r=0;r<=t;r++)s.push(this.getPoint(r/t));if(this.autoClose)s.push(s[0]);return s}getPoints(t=12){let s=[],r;for(let a=0,o=this.curves;a<o.length;a++){let l=o[a],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(r&&r.equals(d))continue;s.push(d),r=d}}if(this.autoClose&&s.length>1&&!s[s.length-1].equals(s[0]))s.push(s[0]);return s}copy(t){super.copy(t),this.curves=[];for(let s=0,r=t.curves.length;s<r;s++){let a=t.curves[s];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let s=0,r=this.curves.length;s<r;s++){let a=this.curves[s];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let s=0,r=t.curves.length;s<r;s++){let a=t.curves[s];this.curves.push(new Ba[a.type]().fromJSON(a))}return this}}class bo extends Eo{constructor(t){super();if(this.type="Path",this.currentPoint=new Mt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let s=1,r=t.length;s<r;s++)this.lineTo(t[s].x,t[s].y);return this}moveTo(t,s){return this.currentPoint.set(t,s),this}lineTo(t,s){let r=new Cr(this.currentPoint.clone(),new Mt(t,s));return this.curves.push(r),this.currentPoint.set(t,s),this}quadraticCurveTo(t,s,r,a){let o=new Ir(this.currentPoint.clone(),new Mt(t,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}bezierCurveTo(t,s,r,a,o,l){let c=new Rr(this.currentPoint.clone(),new Mt(t,s),new Mt(r,a),new Mt(o,l));return this.curves.push(c),this.currentPoint.set(o,l),this}splineThru(t){let s=[this.currentPoint.clone()].concat(t),r=new Pr(s);return this.curves.push(r),this.currentPoint.copy(t[t.length-1]),this}arc(t,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,s+h,r,a,o,l),this}absarc(t,s,r,a,o,l){return this.absellipse(t,s,r,r,a,o,l),this}ellipse(t,s,r,a,o,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,s+d,r,a,o,l,c,h),this}absellipse(t,s,r,a,o,l,c,h){let u=new Ss(t,s,r,a,o,l,c,h);if(this.curves.length>0){let m=u.getPoint(0);if(!m.equals(this.currentPoint))this.lineTo(m.x,m.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Lr extends Re{constructor(t=[new Mt(0,-0.5),new Mt(0.5,0),new Mt(0,0.5)],s=12,r=0,a=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:s,phiStart:r,phiLength:a},s=Math.floor(s),a=Ae(a,0,Math.PI*2);let o=[],l=[],c=[],h=[],u=[],d=1/s,m=new D,f=new Mt,p=new D,v=new D,S=new D,M=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:M=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,p.x=_*1,p.y=-M,p.z=_*0,S.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(S.x,S.y,S.z);break;default:M=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,p.x=_*1,p.y=-M,p.z=_*0,v.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),h.push(p.x,p.y,p.z),S.copy(v)}for(let x=0;x<=s;x++){let A=r+x*d*a,E=Math.sin(A),R=Math.cos(A);for(let z=0;z<=t.length-1;z++){m.x=t[z].x*E,m.y=t[z].y,m.z=t[z].x*R,l.push(m.x,m.y,m.z),f.x=x/s,f.y=z/(t.length-1),c.push(f.x,f.y);let I=h[3*z+0]*E,L=h[3*z+1],W=h[3*z+0]*R;u.push(I,L,W)}}for(let x=0;x<s;x++)for(let A=0;A<t.length-1;A++){let E=A+x*t.length,R=E,z=E+t.length,I=E+t.length+1,L=E+1;o.push(R,z,L),o.push(I,L,z)}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("uv",new xe(c,2)),this.setAttribute("normal",new xe(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.points,t.segments,t.phiStart,t.phiLength)}}class Es extends Lr{constructor(t=1,s=1,r=4,a=8){let o=new bo;o.absarc(0,-s/2,t,Math.PI*1.5,0),o.absarc(0,s/2,t,0,Math.PI*0.5);super(o.getPoints(r),a);this.type="CapsuleGeometry",this.parameters={radius:t,length:s,capSegments:r,radialSegments:a}}static fromJSON(t){return new Es(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ke extends Re{constructor(t=1,s=1,r=1,a=32,o=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:s,height:r,radialSegments:a,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:h};let u=this;a=Math.floor(a),o=Math.floor(o);let d=[],m=[],f=[],p=[],v=0,S=[],M=r/2,_=0;if(x(),l===!1){if(t>0)A(!0);if(s>0)A(!1)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(p,2));function x(){let E=new D,R=new D,z=0,I=(s-t)/r;for(let L=0;L<=o;L++){let W=[],b=L/o,T=b*(s-t)+t;for(let U=0;U<=a;U++){let k=U/a,V=k*h+c,Y=Math.sin(V),Q=Math.cos(V);R.x=T*Y,R.y=-b*r+M,R.z=T*Q,m.push(R.x,R.y,R.z),E.set(Y,I,Q).normalize(),f.push(E.x,E.y,E.z),p.push(k,1-b),W.push(v++)}S.push(W)}for(let L=0;L<a;L++)for(let W=0;W<o;W++){let b=S[W][L],T=S[W+1][L],U=S[W+1][L+1],k=S[W][L+1];if(t>0||W!==0)d.push(b,T,k),z+=3;if(s>0||W!==o-1)d.push(T,U,k),z+=3}u.addGroup(_,z,0),_+=z}function A(E){let R=v,z=new Mt,I=new D,L=0,W=E===!0?t:s,b=E===!0?1:-1;for(let U=1;U<=a;U++)m.push(0,M*b,0),f.push(0,b,0),p.push(0.5,0.5),v++;let T=v;for(let U=0;U<=a;U++){let V=U/a*h+c,Y=Math.cos(V),Q=Math.sin(V);I.x=W*Q,I.y=M*b,I.z=W*Y,m.push(I.x,I.y,I.z),f.push(0,b,0),z.x=Y*0.5+0.5,z.y=Q*0.5*b+0.5,p.push(z.x,z.y),v++}for(let U=0;U<a;U++){let k=R+U,V=T+U;if(E===!0)d.push(V,V+1,k);else d.push(V+1,V,k);L+=3}u.addGroup(_,L,E===!0?1:2),_+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bs extends Ke{constructor(t=1,s=1,r=32,a=1,o=!1,l=0,c=Math.PI*2){super(0,t,s,r,a,o,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:s,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:l,thetaLength:c}}static fromJSON(t){return new bs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ts extends Re{constructor(t=1,s=32,r=16,a=0,o=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:s,heightSegments:r,phiStart:a,phiLength:o,thetaStart:l,thetaLength:c},s=Math.max(3,Math.floor(s)),r=Math.max(2,Math.floor(r));let h=Math.min(l+c,Math.PI),u=0,d=[],m=new D,f=new D,p=[],v=[],S=[],M=[];for(let _=0;_<=r;_++){let x=[],A=_/r,E=0;if(_===0&&l===0)E=0.5/s;else if(_===r&&h===Math.PI)E=-0.5/s;for(let R=0;R<=s;R++){let z=R/s;m.x=-t*Math.cos(a+z*o)*Math.sin(l+A*c),m.y=t*Math.cos(l+A*c),m.z=t*Math.sin(a+z*o)*Math.sin(l+A*c),v.push(m.x,m.y,m.z),f.copy(m).normalize(),S.push(f.x,f.y,f.z),M.push(z+E,1-A),x.push(u++)}d.push(x)}for(let _=0;_<r;_++)for(let x=0;x<s;x++){let A=d[_][x+1],E=d[_][x],R=d[_+1][x],z=d[_+1][x+1];if(_!==0||l>0)p.push(A,E,z);if(_!==r-1||h<Math.PI)p.push(E,R,z)}this.setIndex(p),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hi extends Re{constructor(t=1,s=0.4,r=12,a=48,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:s,radialSegments:r,tubularSegments:a,arc:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=new D,m=new D,f=new D;for(let p=0;p<=r;p++)for(let v=0;v<=a;v++){let S=v/a*o,M=p/r*Math.PI*2;m.x=(t+s*Math.cos(M))*Math.cos(S),m.y=(t+s*Math.cos(M))*Math.sin(S),m.z=s*Math.sin(M),c.push(m.x,m.y,m.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),f.subVectors(m,d).normalize(),h.push(f.x,f.y,f.z),u.push(v/a),u.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=a;v++){let S=(a+1)*p+v-1,M=(a+1)*(p-1)+v-1,_=(a+1)*(p-1)+v,x=(a+1)*p+v;l.push(S,M,x),l.push(M,_,x)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ce extends Sn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function ds(t,s,r){if(!t||!r&&t.constructor===s)return t;if(typeof s.BYTES_PER_ELEMENT==="number")return new s(t);return Array.prototype.slice.call(t)}function Xd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class Ni{constructor(t,s,r,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new s.constructor(r),this.sampleValues=s,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let s=this.parameterPositions,r=this._cachedIndex,a=s[r],o=s[r-1];n:{t:{let l;e:{i:if(!(t<a)){for(let c=r+2;;){if(a===void 0){if(t<o)break i;return r=s.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===c)break;if(o=a,a=s[++r],t<a)break t}l=s.length;break e}if(!(t>=o)){let c=s[1];if(t<c)r=2,o=c;for(let h=r-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===h)break;if(a=o,o=s[--r-1],t>=o)break t}l=r,r=0;break e}break n}while(r<l){let c=r+l>>>1;if(t<s[c])l=c;else r=c+1}if(a=s[r],o=s[r-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=s.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,o,a)}return this.interpolate_(r,o,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a;for(let l=0;l!==a;++l)s[l]=r[o+l];return s}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class To extends Ni{constructor(t,s,r,a){super(t,s,r,a);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,s,r){let a=this.parameterPositions,o=t-2,l=t+1,c=a[o],h=a[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:o=t,c=2*s-r;break;case 2402:o=a.length-2,c=s+a[o]-a[o+1];break;default:o=t,c=r}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*r-s;break;case 2402:l=1,h=r+a[1]-a[0];break;default:l=t-1,h=s}let u=(r-s)*0.5,d=this.valueSize;this._weightPrev=u/(s-c),this._weightNext=u/(h-r),this._offsetPrev=o*d,this._offsetNext=l*d}interpolate_(t,s,r,a){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(r-s)/(a-s),S=v*v,M=S*v,_=-f*M+2*f*S-f*v,x=(1+f)*M+(-1.5-2*f)*S+(-0.5+f)*v+1,A=(-1-p)*M+(1.5+p)*S+0.5*v,E=p*M-p*S;for(let R=0;R!==c;++R)o[R]=_*l[d+R]+x*l[u+R]+A*l[h+R]+E*l[m+R];return o}}class wo extends Ni{constructor(t,s,r,a){super(t,s,r,a)}interpolate_(t,s,r,a){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(r-s)/(a-s),m=1-d;for(let f=0;f!==c;++f)o[f]=l[u+f]*m+l[h+f]*d;return o}}class Ao extends Ni{constructor(t,s,r,a){super(t,s,r,a)}interpolate_(t){return this.copySampleValue_(t-1)}}class Qe{constructor(t,s,r,a){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(s===void 0||s.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(s,this.TimeBufferType),this.values=ds(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let s=t.constructor,r;if(s.toJSON!==this.toJSON)r=s.toJSON(t);else{r={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let a=t.getInterpolation();if(a!==t.DefaultInterpolation)r.interpolation=a}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let s;switch(t){case 2300:s=this.InterpolantFactoryMethodDiscrete;break;case 2301:s=this.InterpolantFactoryMethodLinear;break;case 2302:s=this.InterpolantFactoryMethodSmooth;break}if(s===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=s,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let s=this.times;for(let r=0,a=s.length;r!==a;++r)s[r]+=t}return this}scale(t){if(t!==1){let s=this.times;for(let r=0,a=s.length;r!==a;++r)s[r]*=t}return this}trim(t,s){let r=this.times,a=r.length,o=0,l=a-1;while(o!==a&&r[o]<t)++o;while(l!==-1&&r[l]>s)--l;if(++l,o!==0||l!==a){if(o>=l)l=Math.max(l,1),o=l-1;let c=this.getValueSize();this.times=r.slice(o,l),this.values=this.values.slice(o*c,l*c)}return this}validate(){let t=!0,s=this.getValueSize();if(s-Math.floor(s)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let r=this.times,a=this.values,o=r.length;if(o===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==o;c++){let h=r[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(a!==void 0){if(Xd(a))for(let c=0,h=a.length;c!==h;++c){let u=a[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),s=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===2302,o=t.length-1,l=1;for(let c=1;c<o;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!a){let m=c*r,f=m-r,p=m+r;for(let v=0;v!==r;++v){let S=s[m+v];if(S!==s[f+v]||S!==s[p+v]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let m=c*r,f=l*r;for(let p=0;p!==r;++p)s[f+p]=s[m+p]}++l}}if(o>0){t[l]=t[o];for(let c=o*r,h=l*r,u=0;u!==r;++u)s[h+u]=s[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=s.slice(0,l*r);else this.times=t,this.values=s;return this}clone(){let t=this.times.slice(),s=this.values.slice(),a=new this.constructor(this.name,t,s);return a.createInterpolant=this.createInterpolant,a}}Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=2301;class ui extends Qe{constructor(t,s,r){super(t,s,r)}}ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=2300;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;class Ro extends Qe{}Ro.prototype.ValueTypeName="color";class Co extends Qe{}Co.prototype.ValueTypeName="number";class Io extends Ni{constructor(t,s,r,a){super(t,s,r,a)}interpolate_(t,s,r,a){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(r-s)/(a-s),u=t*c;for(let d=u+c;u!==d;u+=4)Un.slerpFlat(o,0,l,u-c,l,u,h);return o}}class Dr extends Qe{InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}}Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class di extends Qe{constructor(t,s,r){super(t,s,r)}}di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=2300;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;class Po extends Qe{}Po.prototype.ValueTypeName="vector";class Lo{constructor(t,s,r){let a=this,o=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=s,this.onError=r,this.itemStart=function(d){if(c++,o===!1){if(a.onStart!==void 0)a.onStart(d,l,c)}o=!0},this.itemEnd=function(d){if(l++,a.onProgress!==void 0)a.onProgress(d,l,c);if(l===c){if(o=!1,a.onLoad!==void 0)a.onLoad()}},this.itemError=function(d){if(a.onError!==void 0)a.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,m){return u.push(d,m),this},this.removeHandler=function(d){let m=u.indexOf(d);if(m!==-1)u.splice(m,2);return this},this.getHandler=function(d){for(let m=0,f=u.length;m<f;m+=2){let p=u[m],v=u[m+1];if(p.global)p.lastIndex=0;if(p.test(d))return v}return null}}}var qd=new Lo;class Do{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,s){let r=this;return new Promise(function(a,o){r.load(t,a,s,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Do.DEFAULT_MATERIAL_NAME="__DEFAULT";class ws extends me{constructor(t,s=1){super();this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=s}dispose(){}copy(t,s){return super.copy(t,s),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let s=super.toJSON(t);if(s.object.color=this.color.getHex(),s.object.intensity=this.intensity,this.groundColor!==void 0)s.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)s.object.distance=this.distance;if(this.angle!==void 0)s.object.angle=this.angle;if(this.decay!==void 0)s.object.decay=this.decay;if(this.penumbra!==void 0)s.object.penumbra=this.penumbra;if(this.shadow!==void 0)s.object.shadow=this.shadow.toJSON();if(this.target!==void 0)s.object.target=this.target.uuid;return s}}class Ur extends ws{constructor(t,s,r){super(t,r);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(s)}copy(t,s){return super.copy(t,s),this.groundColor.copy(t.groundColor),this}}var ar=new re,za=new D,Ha=new D;class Nr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let s=this.camera,r=this.matrix;za.setFromMatrixPosition(t.matrixWorld),s.position.copy(za),Ha.setFromMatrixPosition(t.target.matrixWorld),s.lookAt(Ha),s.updateMatrixWorld(),ar.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ar),r.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),r.multiply(ar)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ka=new re,wi=new D,or=new D;class Uo extends Nr{constructor(){super(new Le(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,s=0){let r=this.camera,a=this.matrix,o=t.distance||r.far;if(o!==r.far)r.far=o,r.updateProjectionMatrix();wi.setFromMatrixPosition(t.matrixWorld),r.position.copy(wi),or.copy(r.position),or.add(this._cubeDirections[s]),r.up.copy(this._cubeUps[s]),r.lookAt(or),r.updateMatrixWorld(),a.makeTranslation(-wi.x,-wi.y,-wi.z),ka.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka)}}class Fr extends ws{constructor(t,s,r=0,a=2){super(t,s);this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new Uo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,s){return super.copy(t,s),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class No extends Nr{constructor(){super(new Sr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Or extends ws{constructor(t,s){super(t,s);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new No}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Br="\\[\\]\\.:\\/",Yd=new RegExp("["+Br+"]","g"),zr="[^"+Br+"]",Zd="[^"+Br.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",zr),$d=/(WCOD+)?/.source.replace("WCOD",Zd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zr),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zr),jd=new RegExp("^"+Jd+$d+Kd+Qd+"$"),tf=["material","materials","bones","map"];class Fo{constructor(t,s,r){let a=r||oe.parseTrackName(s);this._targetGroup=t,this._bindings=t.subscribe_(s,a)}getValue(t,s){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];if(a!==void 0)a.getValue(t,s)}setValue(t,s){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=r.length;a!==o;++a)r[a].setValue(t,s)}bind(){let t=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=t.length;s!==r;++s)t[s].bind()}unbind(){let t=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=t.length;s!==r;++s)t[s].unbind()}}class oe{constructor(t,s,r){this.path=s,this.parsedPath=r||oe.parseTrackName(s),this.node=oe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,s,r){if(!(t&&t.isAnimationObjectGroup))return new oe(t,s,r);else return new oe.Composite(t,s,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let s=jd.exec(t);if(s===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:s[2],objectName:s[3],objectIndex:s[4],propertyName:s[5],propertyIndex:s[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let o=r.nodeName.substring(a+1);if(tf.indexOf(o)!==-1)r.nodeName=r.nodeName.substring(0,a),r.objectName=o}if(r.propertyName===null||r.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,s){if(s===void 0||s===""||s==="."||s===-1||s===t.name||s===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(s);if(r!==void 0)return r}if(t.children){let r=function(o){for(let l=0;l<o.length;l++){let c=o[l];if(c.name===s||c.uuid===s)return c;let h=r(c.children);if(h)return h}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,s){t[s]=this.targetObject[this.propertyName]}_getValue_array(t,s){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)t[s++]=r[a]}_getValue_arrayElement(t,s){t[s]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,s){this.resolvedProperty.toArray(t,s)}_setValue_direct(t,s){this.targetObject[this.propertyName]=t[s]}_setValue_direct_setNeedsUpdate(t,s){this.targetObject[this.propertyName]=t[s],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,s){this.targetObject[this.propertyName]=t[s],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,s){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[s++]}_setValue_array_setNeedsUpdate(t,s){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[s++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,s){let r=this.resolvedProperty;for(let a=0,o=r.length;a!==o;++a)r[a]=t[s++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,s){this.resolvedProperty[this.propertyIndex]=t[s]}_setValue_arrayElement_setNeedsUpdate(t,s){this.resolvedProperty[this.propertyIndex]=t[s],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,s){this.resolvedProperty[this.propertyIndex]=t[s],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,s){this.resolvedProperty.fromArray(t,s)}_setValue_fromArray_setNeedsUpdate(t,s){this.resolvedProperty.fromArray(t,s),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,s){this.resolvedProperty.fromArray(t,s),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,s){this.bind(),this.getValue(t,s)}_setValue_unbound(t,s){this.bind(),this.setValue(t,s)}bind(){let t=this.node,s=this.parsedPath,{objectName:r,propertyName:a,propertyIndex:o}=s;if(!t)t=oe.findNode(this.rootNode,s.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=s.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[a];if(l===void 0){let u=s.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[o]!==void 0)o=t.morphTargetDictionary[o]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=a;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}oe.Composite=Fo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sf=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var Oo={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"};function As(t,s,r,a=!1){let o=new Ge,l=(k,V=0.45)=>new ce({color:new Ht(k),roughness:V,metalness:0.18,transparent:a,opacity:a?0.35:1,depthWrite:!a}),c=l("#17171d",0.72),h=l("#0b0b0d",0.95),u=l(t,0.32),d=l(s,0.4),m=l(r,0.5),f=(k,V,Y,Q,q,nt,X,ct=o)=>{let lt=new kt(new ge(k,V,Y),X);return lt.position.set(Q,q,nt),lt.castShadow=!a,ct.add(lt),lt};f(4.7,0.1,1.62,-0.3,0.13,0,c),f(0.7,0.28,1.3,-2.55,0.28,0,c),f(2.6,0.44,0.56,-1.15,0.52,0,u),f(1.8,0.34,0.15,-1.55,0.86,0,d),f(0.55,0.3,0.42,-0.35,0.92,0,c),f(1.6,0.4,0.52,0.5,0.42,-0.56,u),f(1.6,0.4,0.52,0.5,0.42,0.56,u),f(0.5,0.22,0.06,0.95,0.55,-0.84,c),f(0.5,0.22,0.06,0.95,0.55,0.84,c),f(1.15,0.36,0.64,0.42,0.54,0,c);let p=new kt(new Ts(0.22,18,14),d);p.position.set(0.38,0.82,0),p.castShadow=!a,o.add(p),f(0.3,0.1,0.34,0.52,0.84,0,c);let v=new kt(new hi(0.52,0.055,10,24,Math.PI*1.25),c);v.position.set(0.42,0.86,0),v.rotation.set(Math.PI/2,0,Math.PI*0.87),v.castShadow=!a,o.add(v);let S=f(0.5,0.07,0.07,0.82,0.78,0,c);S.rotation.z=-0.35;let M=new kt(new hi(0.17,0.028,8,20),c);M.position.set(0.78,0.72,0),M.rotation.y=Math.PI/2,o.add(M),f(0.06,0.06,0.3,0.78,0.72,0,d),f(0.08,0.09,0.2,0.86,0.78,-0.52,u),f(0.08,0.09,0.2,0.86,0.78,0.52,u);let _=f(1.95,0.2,0.3,1.78,0.36,0,u);_.rotation.z=-0.06,f(1.7,0.05,0.12,1.85,0.47,0,d),f(0.48,0.07,2.02,2.64,0.13,0,m),f(0.16,0.1,2.02,2.46,0.21,0,d),f(0.4,0.24,0.05,2.6,0.24,-1,m),f(0.4,0.24,0.05,2.6,0.24,1,m),f(0.52,0.08,1.06,-2.64,1,0,m);let x=f(0.34,0.06,1.06,-2.78,1.1,0,d);f(0.14,0.55,0.08,-2.52,0.68,0,c),f(0.55,0.42,0.05,-2.72,0.92,-0.54,m),f(0.55,0.42,0.05,-2.72,0.92,0.54,m);let A=new ce({color:"#550000",emissive:new Ht("#ff0000"),emissiveIntensity:0});f(0.08,0.22,0.12,-2.92,0.55,0,A);let E=new Ke(0.36,0.36,0.44,22),R=new Ke(0.2,0.2,0.46,14),z=new hi(0.3,0.028,8,22),I=new Ke(0.15,0.15,0.47,14),L=[],W=[],b=[],T=[],U=[[1.72,-0.84,!0],[1.72,0.84,!0],[-1.95,-0.86,!1],[-1.95,0.86,!1]];for(let[k,V,Y]of U){let Q=new Ge;Q.position.set(k,0.36,V);let q=new kt(E,h);q.rotation.x=Math.PI/2,q.castShadow=!a,Q.add(q),W.push(q);let nt=new kt(R,l("#3a3a44",0.35));nt.rotation.x=Math.PI/2,Q.add(nt);let X=new ce({color:"#ffd12e",roughness:0.6,transparent:a,opacity:a?0.35:1}),ct=new kt(z,X);ct.position.z=V>0?0.23:-0.23,Q.add(ct),T.push(X);let lt=new ce({color:"#1a0500",emissive:new Ht("#ff4400"),emissiveIntensity:0}),Ut=new kt(I,lt);if(Ut.rotation.x=Math.PI/2,Q.add(Ut),b.push(lt),o.add(Q),Y)L.push(Q)}return{group:o,frontWheels:L,allWheels:W,steering:M,drsFlap:x,brakeGlow:b,rainLight:A,compoundRings:T}}function Fi(t,s=1){let r=document.createElement("canvas");r.width=r.height=256;let a=r.getContext("2d");t(a,256);let o=new Ms(r);return o.wrapS=o.wrapT=Va,o.repeat.set(s,s),o.anisotropy=4,o.colorSpace=fr,o}function Oi(t,s,r,a=0,o=0.08){let l=t.length,c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),u=[],d=0;for(let f=0;f<l;f++){let p=t[f],v=t[(f+1)%l],S=t[(f-1+l)%l],M=v[0]-S[0],_=v[1]-S[1],x=Math.hypot(M,_)||1;M/=x,_/=x;let A=-_,E=M,R=p[0]+A*a,z=p[1]+E*a;c.set([R+A*s,r,z+E*s],f*6),c.set([R-A*s,r,z-E*s],f*6+3),h.set([d*o,1],f*4),h.set([d*o,0],f*4+2),d+=Math.hypot(v[0]-p[0],v[1]-p[1]);let I=(f+1)%l;u.push(f*2,I*2,f*2+1,f*2+1,I*2,I*2+1)}let m=new Re;return m.setAttribute("position",new be(c,3)),m.setAttribute("uv",new be(h,2)),m.setIndex(u),m.computeVertexNormals(),m}function Bo(t,s="#16161d",r="#f2f0ea"){let a=document.createElement("canvas");a.width=256,a.height=128;let o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,128),o.strokeStyle=r,o.lineWidth=6,o.strokeRect(4,4,248,120),o.fillStyle=r,o.font="bold 64px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(t,128,68);let l=new Ms(a);l.colorSpace=fr;let c=new ys(new vs({map:l,transparent:!0}));return c.scale.set(7,3.5,1),c}var nf={day:{bg:"#8fb6d9",fog:[320,1700],hemi:1.15,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function af(t){let{geom:s,carRef:r,aiRef:a,ghostRef:o,lapClockRef:l}=t,c=n(null),h=n(t);return h.current=t,i(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",m=d==="low"?1:d==="medium"?1.5:2,f=new Tr({antialias:d!=="low",powerPreference:"high-performance"});f.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),f.shadowMap.enabled=d!=="low",f.shadowMap.type=Ga,f.toneMapping=Wa,u.appendChild(f.domElement),f.domElement.style.display="block",f.domElement.style.width="100%",f.domElement.style.height="100%",f.domElement.style.touchAction="none";let p=new wr,v=new Le(62,1.6,0.5,4200),S=new Ur(14674175,2764582,1.15);p.add(S);let M=new Or(16773853,2.2);M.castShadow=d!=="low",M.shadow.mapSize.set(1024,1024),M.shadow.camera.left=-75,M.shadow.camera.right=75,M.shadow.camera.top=75,M.shadow.camera.bottom=-75,M.shadow.camera.far=420,p.add(M),p.add(M.target);let _=new Fr(13624575,0,260,1.4);p.add(_);let x=1234567,A=()=>(x=(x*1103515245+12345)%2147483648,x/2147483648),E=s.pts,R=E.length,z=(g)=>{let w=E[(g%R+R)%R],P=E[((g+4)%R+R)%R];return Math.atan2(P[1]-w[1],P[0]-w[0])},I=(g,w)=>{let P=(g%R+R)%R,O=E[P],N=z(P);return[O[0]-Math.sin(N)*w,O[1]+Math.cos(N)*w]},L=Fi((g,w)=>{g.fillStyle="#2c4426",g.fillRect(0,0,w,w);for(let P=0;P<2600;P++)g.fillStyle=["#33512c","#243a20","#3c5c33","#2a4024"][P%4],g.fillRect(A()*w,A()*w,3,6)},90),W=Fi((g,w)=>{g.fillStyle="#2b2b31",g.fillRect(0,0,w,w);for(let P=0;P<3200;P++){let O=34+Math.floor(A()*26);g.fillStyle=`rgb(${O},${O},${O+5})`,g.fillRect(A()*w,A()*w,2,2)}g.fillStyle="rgba(0,0,0,0.18)",g.fillRect(0,w*0.28,w,w*0.1),g.fillRect(0,w*0.62,w,w*0.1)}),b=Fi((g,w)=>{for(let P=0;P<4;P++)g.fillStyle=P%2?"#e8e4da":"#c8102e",g.fillRect(P*w/4,0,w/4,w)}),T=Fi((g,w)=>{g.fillStyle="#8a7a5c",g.fillRect(0,0,w,w);for(let P=0;P<2200;P++)g.fillStyle=["#97855f","#7c6c4e","#a3916b"][P%3],g.fillRect(A()*w,A()*w,3,3)}),U=E.map((g)=>g[0]),k=E.map((g)=>g[1]),V=(Math.min(...U)+Math.max(...U))/2,Y=(Math.min(...k)+Math.max(...k))/2,Q=Math.max(Math.max(...U)-Math.min(...U),Math.max(...k)-Math.min(...k)),q=new kt(new Fn(Q*2.6,Q*2.6),new ce({map:L,roughness:1}));q.rotation.x=-Math.PI/2,q.position.set(V,-0.08,Y),q.receiveShadow=!0,p.add(q);let nt=new kt(Oi(E,12.5,-0.02,0,0.05),new ce({map:T,roughness:1}));nt.receiveShadow=!0,p.add(nt);let X=new kt(Oi(E,8.7,0,0,0.22),new ce({map:b,roughness:0.9}));X.receiveShadow=!0,p.add(X);let ct=new kt(Oi(E,7.5,0.03,0,0.045),new ce({map:W,roughness:0.96}));ct.receiveShadow=!0,p.add(ct);for(let g of[-7.15,7.15]){let w=new kt(Oi(E,0.18,0.055,g,0.05),new ce({color:"#e8e4da",roughness:0.8}));p.add(w)}let lt=[];for(let g=-70;g<=70;g+=2)lt.push(I(g,-13.5));let Ut=[...lt,...[...lt].reverse()],Yt=new kt(Oi(Ut,3.4,0.02,0,0.06),new ce({map:W,roughness:0.95,color:"#b9b9c2"}));Yt.receiveShadow=!0,p.add(Yt);let K=E[0],rt=z(0),Tt=new Ge,Ct=new ce({color:"#23232c",roughness:0.7}),ut=new ce({color:"#10141c",emissive:new Ht("#ffd98a"),emissiveIntensity:0.25}),Lt=new kt(new ge(150,13,16),Ct);Lt.position.set(0,6.5,-26),Lt.castShadow=!0,Tt.add(Lt);for(let g=0;g<18;g++){let w=new kt(new ge(5.4,3.2,0.3),ut);w.position.set(-68+g*8,8.6,-17.8),Tt.add(w);let P=new kt(new ge(5.8,4.6,0.3),new ce({color:["#c8102e","#3671c6","#f47600","#27a79c"][g%4],roughness:0.6}));P.position.set(-68+g*8,2.3,-17.8),Tt.add(P)}let ne=new kt(new ge(160,1,0.5),new ce({color:"#d8d5cc",roughness:0.85}));ne.position.set(0,0.5,-9.6),Tt.add(ne);let Jt=Bo("PIT","#16161d","#ffd12e");Jt.position.set(-55,5,-12),Tt.add(Jt),Tt.position.set(K[0],0,K[1]),Tt.rotation.y=-rt,p.add(Tt);let Vt=new Ge,fe=new ce({color:"#3a3a44",roughness:0.6});for(let g of[-9.5,9.5]){let w=new kt(new ge(0.5,7.5,0.5),fe);w.position.set(0,3.75,g),w.castShadow=!0,Vt.add(w)}let B=new kt(new ge(0.7,1.2,19.5),new ce({color:"#e10600",roughness:0.5}));B.position.set(0,7.2,0),Vt.add(B);for(let g=0;g<10;g++)for(let w=0;w<2;w++){let P=new kt(new ge(0.75,0.06,1.5),new ce({color:(g+w)%2?"#101014":"#f2f0ea",roughness:0.8}));P.position.set(-0.38+w*0.76,0.06,-6.75+g*1.5),Vt.add(P)}Vt.position.set(K[0],0,K[1]),Vt.rotation.y=-rt,p.add(Vt);let ve=new ce({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let w=Math.floor(g/2),P=g%2===0?-3.2:3.2,O=18+w*16,N=Math.round((1-O/s.total)*R)%R,[G,at]=I(N,P),mt=new kt(new ge(6.2,0.05,2.6),ve);mt.position.set(G,0.06,at),mt.rotation.y=-z(N),p.add(mt);let dt=new kt(new ge(5.6,0.055,2),new ce({color:"#2b2b31",roughness:0.95}));dt.position.set(G,0.065,at),dt.rotation.y=-z(N),p.add(dt)}let se=Fi((g,w)=>{g.fillStyle="#2a2a33",g.fillRect(0,0,w,w);for(let P=0;P<1800;P++)g.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][P%5],g.fillRect(A()*w,A()*w,3,4)},3),jt=(g,w,P=70)=>{let O=new Ge;for(let mt=0;mt<5;mt++){let dt=new kt(new ge(P,1.6,3.2),new ce({map:se,roughness:0.95}));dt.position.set(0,1+mt*1.55,mt*3.1),dt.castShadow=!0,O.add(dt)}let N=new kt(new ge(P+4,0.35,19),new ce({color:"#16161d",roughness:0.6}));N.position.set(0,11.5,7),N.rotation.x=0.1,O.add(N);for(let mt of[-P/2+2,0,P/2-2]){let dt=new kt(new ge(0.4,11.5,0.4),fe);dt.position.set(mt,5.7,14.5),O.add(dt)}let[G,at]=I(g,w);O.position.set(G,0,at),O.rotation.y=-z(g)+(w>0?Math.PI:0),p.add(O)};jt(0,30,90),jt(Math.floor(R*0.3),28),jt(Math.floor(R*0.55),-28),jt(Math.floor(R*0.8),28);let Et=d==="low"?120:320,ue=new On(new Ke(0.22,0.32,2.6,6),new ce({color:"#4a3626",roughness:1}),Et),wt=new On(new bs(2.3,7.5,8),new ce({color:"#2e4a2c",roughness:1}),Et),xt=new me;for(let g=0;g<Et;g++){let w=Math.floor(A()*R),P=(A()>0.5?1:-1)*(24+A()*110),[O,N]=I(w,P),G=0.8+A()*1.2;xt.position.set(O,1.3*G,N),xt.scale.set(G,G,G),xt.rotation.y=A()*Math.PI,xt.updateMatrix(),ue.setMatrixAt(g,xt.matrix),xt.position.y=6*G,xt.updateMatrix(),wt.setMatrixAt(g,xt.matrix)}wt.castShadow=d==="high",p.add(ue),p.add(wt);let C=new ce({color:"#2a2a33",emissive:new Ht("#dfeaff"),emissiveIntensity:0}),y=28,H=new On(new Ke(0.16,0.22,17,6),fe,y),tt=new On(new ge(2.6,1.1,0.35),C,y);for(let g=0;g<y;g++){let w=Math.floor(g/y*R),[P,O]=I(w,g%2?17:-17);xt.position.set(P,8.5,O),xt.scale.set(1,1,1),xt.rotation.set(0,-z(w),0),xt.updateMatrix(),H.setMatrixAt(g,xt.matrix),xt.position.y=17.3,xt.updateMatrix(),tt.setMatrixAt(g,xt.matrix)}p.add(H),p.add(tt);let et=(g,w,P,O="#16161d",N="#f2f0ea")=>{let G=Math.floor(g*R)%R,[at,mt]=I(G,w),dt=new kt(new ge(0.18,3.4,0.18),fe);dt.position.set(at,1.7,mt),p.add(dt);let Rt=Bo(P,O,N);Rt.position.set(at,4.6,mt),p.add(Rt)};et(0.3333333333333333,12,"S2"),et(0.6666666666666666,12,"S3"),et(0.995,12,"S1");let Z=[];for(let g=0;g<R;g+=6){let w=z(g-10),P=z(g+10),O=Math.abs(P-w);if(O>Math.PI)O=2*Math.PI-O;Z.push({i:g,turn:O})}Z.sort((g,w)=>w.turn-g.turn);let At=[];for(let g of Z){if(At.length>=5)break;if(At.some((w)=>Math.abs(w-g.i)<R*0.08))continue;At.push(g.i);for(let[w,P]of[[150,"150"],[100,"100"],[50,"50"]]){let O=Math.round(w/s.total*R);et(((g.i-O)%R+R)%R/R,11,P,"#f2f0ea","#16161d")}}if(s.drsZone){let g=-9999;s.drsZone.forEach((w,P)=>{let O=s.drsZone?.[(P-1+R)%R];if(w&&!O&&P-g>R*0.1)g=P,et(P/R,11.5,"DRS","#0d3d24","#2fbf71")})}let ht=d==="low"?350:1100,vt=new Float32Array(ht*3);for(let g=0;g<ht;g++)vt[g*3]=(A()-0.5)*100,vt[g*3+1]=A()*36,vt[g*3+2]=(A()-0.5)*100;let Ot=new Re;Ot.setAttribute("position",new be(vt,3));let st=new Ui(Ot,new Di({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));st.visible=!1,p.add(st);let _t=260,Ft=new Float32Array(_t*3),Dt=new Float32Array(_t*3),yt=new Float32Array(_t);Ft.fill(-999);let Bt=new Re;Bt.setAttribute("position",new be(Ft,3));let Gt=new Di({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),de=new Ui(Bt,Gt);p.add(de);let F=0,it=(g,w,P,O,N,G)=>{let at=F;F=(F+1)%_t,Ft.set([g,w,P],at*3),Dt.set([O,N,G],at*3),yt[at]=0.9},J=240,j=new On(new Fn(2.4,0.42),new Li({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),J);j.rotation.x=0;let gt=0,pt=0;for(let g=0;g<J;g++)xt.position.set(0,-10,0),xt.scale.set(1,1,1),xt.rotation.set(-Math.PI/2,0,0),xt.updateMatrix(),j.setMatrixAt(g,xt.matrix);p.add(j);let It=As(h.current.design.body,h.current.design.stripe,h.current.design.wing);p.add(It.group);let ie=null,he=new Ge,te=[];for(let g=0;g<8;g++){let w=new kt(new Es(0.26,0.85,3,8),new ce({color:g%2?"#23232c":"#c8102e",roughness:0.8}));w.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),w.castShadow=!0,he.add(w),te.push(w);let P=new kt(new Ke(0.36,0.36,0.5,14),new ce({color:"#0b0b0d",roughness:0.95}));P.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),he.add(P)}he.visible=!1,p.add(he);let Oe=new Le(48,3.2,0.5,900),Te=As("#f2f0ea","#9b978c","#55555f",!0);Te.group.visible=!1,p.add(Te.group);let Bn=new Map,je=(g,w)=>{let P=nf[g];p.background=new Ht(w&&g==="day"?"#5d6b78":P.bg),p.fog=new xs(p.background,P.fog[0],P.fog[1]),S.intensity=P.hemi*(w?0.8:1),M.intensity=P.sun*(w?0.45:1),M.color.set(P.sunColor),f.toneMappingExposure=P.exposure,C.emissiveIntensity=g==="night"?2.4:g==="sunset"?1.1:0,ut.emissiveIntensity=g==="day"?0.15:0.9,_.intensity=g==="night"?900:g==="sunset"?350:0},zn="",En=()=>{let g=u.clientWidth||640,w=u.clientHeight||400;f.setSize(g,w,!1),v.aspect=g/w,v.updateProjectionMatrix()};En();let fi=new ResizeObserver(En);fi.observe(u);let bn=new D(V,60,Y+80),pi=new D(V,1,Y),cn=0,mi=performance.now(),Hn=0,kn=0,gi=0,Bi=(g)=>{cn=requestAnimationFrame(Bi);let w=Math.min(0.05,Math.max(0,(g-mi)/1000));mi=g;let P=h.current,O=P.timeOfDay??"day",N=`${O}-${P.rain}`;if(N!==zn)zn=N,je(O,P.rain);if((P.quality??"auto")==="auto"&&w>0){if(Hn+=w,kn+=1,gi+=w,gi>2.5&&kn>20){let ot=kn/Hn;if(ot<34&&m>1){if(m=Math.max(1,m-0.5),f.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),En(),m<=1.25)f.shadowMap.enabled=!1,M.castShadow=!1}else if(ot>57&&m<2)m=Math.min(2,m+0.5),f.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),En();Hn=0,kn=0,gi=0}}let G=r.current;if(G){let ot=Math.hypot(G.vx,G.vy);It.group.position.set(G.x,0.05,G.y),It.group.rotation.y=-G.heading,It.group.rotation.z=-(G.steer??0)*Math.min(0.05,ot*0.0006);for(let Qt of It.frontWheels)Qt.rotation.y=-(G.steer??0)*0.42;for(let Qt of It.allWheels)Qt.rotation.y+=ot*w/0.36;It.steering.rotation.x=-(G.steer??0)*1.9,It.drsFlap.rotation.z=G.drsOpen?0.55:0.08;let Nt=P.brakingRef?.current??!1;for(let Qt of It.brakeGlow)Qt.emissiveIntensity+=((Nt&&ot>12?2.6:0)-Qt.emissiveIntensity)*Math.min(1,w*9);It.rainLight.emissiveIntensity=P.rain?Math.sin(g/130)>0?3:0.2:0;let Zt=Oo[G.compound??"medium"]??"#ffd12e";for(let Qt of It.compoundRings)Qt.color.set(Zt);let $t=Math.cos(G.heading),Pt=Math.sin(G.heading);if((P.throttleRef?.current??!1)&&ot<14||G.offTrack){Gt.color.set(G.offTrack?"#a3916b":"#d8d5cc");for(let Qt=0;Qt<2;Qt++)it(G.x-$t*2+(A()-0.5),0.4,G.y-Pt*2+(A()-0.5),-$t*3+(A()-0.5)*2,1.6+A(),-Pt*3+(A()-0.5)*2)}else if(P.rain&&ot>18){Gt.color.set("#bcd2e8");for(let Qt=0;Qt<3;Qt++)it(G.x-$t*2.4+(A()-0.5)*1.4,0.5,G.y-Pt*2.4+(A()-0.5)*1.4,-$t*ot*0.22,2.4+A()*2,-Pt*ot*0.22)}if(pt-=w,pt<=0&&ot>16&&(Math.abs(G.steer??0)>0.62||Nt)){pt=0.05;for(let Qt of[-0.85,0.85]){let Fe=gt;gt=(gt+1)%J,xt.position.set(G.x-$t*1.95-Pt*Qt,0.075,G.y-Pt*1.95+$t*Qt),xt.scale.set(1,1,1),xt.rotation.set(-Math.PI/2,0,G.heading),xt.updateMatrix(),j.setMatrixAt(Fe,xt.matrix)}j.instanceMatrix.needsUpdate=!0}let pe=12+ot*0.1,Xt=3.8+ot*0.024,we=new D(G.x-$t*pe,Xt,G.y-Pt*pe);bn.lerp(we,1-Math.exp(-w*4.4)),v.position.copy(bn);let We=10+ot*0.32;pi.lerp(new D(G.x+$t*We,1.1,G.y+Pt*We),1-Math.exp(-w*5.5)),v.lookAt(pi);let Se=62+Math.min(13,ot*0.14);if(Math.abs(v.fov-Se)>0.05)v.fov+=(Se-v.fov)*Math.min(1,w*3),v.updateProjectionMatrix();if(P.cameraMode==="cockpit"){if(v.position.set(G.x+$t*0.15,1.18,G.y+Pt*0.15),v.lookAt(G.x+$t*42,0.72,G.y+Pt*42),Math.abs(v.fov-68)>0.05)v.fov=68,v.updateProjectionMatrix()}let tn=P.pitTimerRef?.current??0;if(he.visible=tn>0,he.visible)he.position.set(G.x,0,G.y),he.rotation.y=-G.heading,te.forEach((Qt,Fe)=>{Qt.position.y=0.85+Math.abs(Math.sin(g/130+Fe*1.3))*0.16});let Kt=P.remoteRef?.current;if(Kt&&Date.now()-Kt.ts<4000){if(!ie)ie=As(Kt.color,"#f2f0ea","#16161d"),p.add(ie.group);ie.group.visible=!0,ie.group.position.set(Kt.x,0.05,Kt.y),ie.group.rotation.y=-Kt.h}else if(ie)ie.group.visible=!1;if(M.position.set(G.x+(O==="sunset"?-140:90),O==="sunset"?42:130,G.y+50),M.target.position.set(G.x,0,G.y),_.position.set(G.x,26,G.y),st.visible=P.rain,P.rain){st.position.set(G.x,0,G.y);let Qt=Ot.attributes.position;for(let Fe=0;Fe<ht;Fe++){let Ce=Qt.getY(Fe)-w*48;if(Ce<0)Ce=36;Qt.setY(Fe,Ce)}Qt.needsUpdate=!0}}let at=!1;for(let ot=0;ot<_t;ot++){if((yt[ot]??0)<=0)continue;if(yt[ot]=(yt[ot]??0)-w,at=!0,(yt[ot]??0)<=0){Ft.set([-999,-999,-999],ot*3);continue}Ft[ot*3]=(Ft[ot*3]??0)+(Dt[ot*3]??0)*w,Ft[ot*3+1]=(Ft[ot*3+1]??0)+(Dt[ot*3+1]??0)*w,Ft[ot*3+2]=(Ft[ot*3+2]??0)+(Dt[ot*3+2]??0)*w}if(at)Bt.attributes.position.needsUpdate=!0;let mt=P.showAi?a.current:[],dt=new Set;for(let ot of mt){dt.add(ot.code);let Nt=Bn.get(ot.code);if(!Nt)Nt=As(ot.color,"#f2f0ea","#16161d"),Bn.set(ot.code,Nt),p.add(Nt.group);let Zt=(ot.arc%1+1)%1*R,$t=Math.floor(Zt)%R,Pt=($t+1)%R,bt=Zt-Math.floor(Zt),pe=E[$t],Xt=E[Pt],we=Math.atan2(Xt[1]-pe[1],Xt[0]-pe[0]),We=-Math.sin(we),Se=Math.cos(we);Nt.group.visible=!0,Nt.group.position.set(pe[0]+(Xt[0]-pe[0])*bt+We*ot.lane,0.05,pe[1]+(Xt[1]-pe[1])*bt+Se*ot.lane),Nt.group.rotation.y=-we;let tn=Oo[ot.compound??"medium"]??"#ffd12e";for(let Kt of Nt.compoundRings)Kt.color.set(tn);Nt.rainLight.emissiveIntensity=P.rain?Math.sin(g/130+$t)>0?3:0.2:0}for(let[ot,Nt]of Bn)if(!dt.has(ot))Nt.group.visible=!1;let Rt=o.current,zt=l.current;if(P.showGhost&&Rt&&zt!==null&&Rt.samples.length>1){let ot=zt%Rt.best,Nt=0,Zt=Rt.samples.length-1;while(Nt<Zt){let Pt=Math.floor((Nt+Zt)/2);if((Rt.samples[Pt]?.t??0)<ot)Nt=Pt+1;else Zt=Pt}let $t=Rt.samples[Nt];if($t)Te.group.visible=!0,Te.group.position.set($t.x,0.05,$t.y),Te.group.rotation.y=-$t.h}else Te.group.visible=!1;f.render(p,v);let St=r.current;if(St&&u.clientWidth>420){let ot=Math.cos(St.heading),Nt=Math.sin(St.heading);Oe.position.set(St.x+ot*0.4,1.35,St.y+Nt*0.4),Oe.lookAt(St.x-ot*60,0.9,St.y-Nt*60);let{clientWidth:Zt,clientHeight:$t}=u,Pt=Math.min(300,Math.floor(Zt*0.34)),bt=Math.floor(Pt/3.2),pe=Math.floor((Zt-Pt)/2),Xt=$t-bt-10;f.setScissorTest(!0),f.setScissor(pe,Xt,Pt,bt),f.setViewport(pe,Xt,Pt,bt),f.render(p,Oe),f.setScissorTest(!1),f.setViewport(0,0,Zt,$t)}};return cn=requestAnimationFrame(Bi),()=>{cancelAnimationFrame(cn),fi.disconnect(),f.dispose(),p.traverse((g)=>{if(g instanceof kt||g instanceof Ui||g instanceof ys){let w=g;w.geometry?.dispose();let P=w.material;if(Array.isArray(P))P.forEach((O)=>O.dispose());else P?.dispose()}}),u.removeChild(f.domElement)}},[s]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${s.name}`,role:"img"})}export{af as Drive3D};
