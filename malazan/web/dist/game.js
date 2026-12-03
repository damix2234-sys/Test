(()=>{var ma="160";var jl=0,La=1,$l=2;var il=1,Xl=2,si=3,xi=0,Ct=1,Gt=2;var yi=0,dn=1,Ia=2,Da=3,Ua=4,ql=5,Pi=100,Zl=101,Yl=102,Na=103,Oa=104,Kl=200,Jl=201,Ql=202,ec=203,Ir=204,Dr=205,tc=206,ic=207,nc=208,sc=209,rc=210,ac=211,oc=212,lc=213,cc=214,hc=0,uc=1,dc=2,ys=3,fc=4,pc=5,mc=6,gc=7,nl=0,yc=1,_c=2,_i=0,vc=1,xc=2,wc=3,bc=4,Mc=5,Sc=6;var sl=300,mn=301,gn=302,Ur=303,Nr=304,Os=306,Or=1e3,jt=1001,Fr=1002,rt=1003,Fa=1004;var nr=1005;var St=1006,Tc=1007;var Ni=1008;var vi=1009,Ec=1010,Ac=1011,ga=1012,rl=1013,mi=1014,gi=1015,Pn=1016,al=1017,ol=1018,Ii=1020,zc=1021,At=1023,Cc=1024,Rc=1025,Di=1026,yn=1027,kc=1028,ll=1029,Pc=1030,cl=1031,hl=1033,sr=33776,rr=33777,ar=33778,or=33779,Ba=35840,Ha=35841,Va=35842,Wa=35843,ul=36196,Ga=37492,ja=37496,$a=37808,Xa=37809,qa=37810,Za=37811,Ya=37812,Ka=37813,Ja=37814,Qa=37815,eo=37816,to=37817,io=37818,no=37819,so=37820,ro=37821,lr=36492,ao=36494,oo=36495,Lc=36283,lo=36284,co=36285,ho=36286;var _s=2300,vs=2301,cr=2302,uo=2400,fo=2401,po=2402;var dl=3e3,Ui=3001,Ic=3200,Dc=3201,Uc=0,Nc=1,zt="",pt="srgb",li="srgb-linear",ya="display-p3",Fs="display-p3-linear",xs="linear",Qe="srgb",ws="rec709",bs="p3";var ji=7680;var mo=519,Oc=512,Fc=513,Bc=514,fl=515,Hc=516,Vc=517,Wc=518,Gc=519,go=35044;var yo="300 es",Br=1035,ai=2e3,Ms=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hr=Math.PI/180,Hr=180/Math.PI;function Bn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gt[n&255]+gt[n>>8&255]+gt[n>>16&255]+gt[n>>24&255]+"-"+gt[e&255]+gt[e>>8&255]+"-"+gt[e>>16&15|64]+gt[e>>24&255]+"-"+gt[t&63|128]+gt[t>>8&255]+"-"+gt[t>>16&255]+gt[t>>24&255]+gt[i&255]+gt[i>>8&255]+gt[i>>16&255]+gt[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function jc(n,e){return(n%e+e)%e}function ur(n,e,t){return(1-t)*n+t*e}function _o(n){return(n&n-1)===0&&n!==0}function Vr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],m=i[5],y=i[8],g=s[0],d=s[3],u=s[6],w=s[1],_=s[4],A=s[7],C=s[2],M=s[5],E=s[8];return r[0]=o*g+a*w+l*C,r[3]=o*d+a*_+l*M,r[6]=o*u+a*A+l*E,r[1]=c*g+h*w+f*C,r[4]=c*d+h*_+f*M,r[7]=c*u+h*A+f*E,r[2]=p*g+m*w+y*C,r[5]=p*d+m*_+y*M,r[8]=p*u+m*A+y*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,m=c*r-o*l,y=t*f+i*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=f*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=p*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dr.makeScale(e,t)),this}rotate(e){return this.premultiply(dr.makeRotation(-e)),this}translate(e,t){return this.premultiply(dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dr=new Fe;function pl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $c(){let n=Ss("canvas");return n.style.display="block",n}var vo={};function Rn(n){n in vo||(vo[n]=!0,console.warn(n))}var xo=new Fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),wo=new Fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qn={[li]:{transfer:xs,primaries:ws,toReference:n=>n,fromReference:n=>n},[pt]:{transfer:Qe,primaries:ws,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Fs]:{transfer:xs,primaries:bs,toReference:n=>n.applyMatrix3(wo),fromReference:n=>n.applyMatrix3(xo)},[ya]:{transfer:Qe,primaries:bs,toReference:n=>n.convertSRGBToLinear().applyMatrix3(wo),fromReference:n=>n.applyMatrix3(xo).convertLinearToSRGB()}},Xc=new Set([li,Fs]),qe={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Xc.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=qn[e].toReference,s=qn[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return qn[n].primaries},getTransfer:function(n){return n===zt?xs:qn[n].transfer}};function fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $i,Ts=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=Ss("canvas")),$i.width=e.width,$i.height=e.height;let i=$i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fn(t[i]/255)*255):t[i]=fn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qc=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Bn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pr(s[o].image)):r.push(pr(s[o]))}else r=pr(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pr(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ts.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zc=0,Rt=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=jt,s=jt,r=St,o=Ni,a=At,l=vi,c=n.DEFAULT_ANISOTROPY,h=zt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=Bn(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?pt:zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case jt:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case jt:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pt?Ui:dl}set encoding(e){Rn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ui?pt:zt}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=sl;Rt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],y=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(y+d)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,A=(m+1)/2,C=(u+1)/2,M=(h+p)/4,E=(f+g)/4,k=(y+d)/4;return _>A&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=E/i):A>C?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=M/s,r=k/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=k/r),this.set(i,s,r,t),this}let w=Math.sqrt((d-y)*(d-y)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(d-y)/w,this.y=(f-g)/w,this.z=(p-h)/w,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends wi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Rn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ui?pt:zt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Rt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Es(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Wr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},As=class extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Rt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],m=r[o+1],y=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=y,e[t+3]=g;return}if(f!==g||l!==p||c!==m||h!==y){let d=1-a,u=l*p+c*m+h*y+f*g,w=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let C=Math.sqrt(_),M=Math.atan2(C,u*w);d=Math.sin(d*M)/C,a=Math.sin(a*M)/C}let A=a*w;if(l=l*d+p*A,c=c*d+m*A,h=h*d+y*A,f=f*d+g*A,d===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],m=r[o+2],y=r[o+3];return e[t]=a*y+h*f+l*m-c*p,e[t+1]=l*y+h*p+c*f-a*m,e[t+2]=c*y+h*m+a*p-l*f,e[t+3]=h*y-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),m=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f-p*m*y;break;case"YXZ":this._x=p*h*f+c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f+p*m*y;break;case"ZXY":this._x=p*h*f-c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f-p*m*y;break;case"ZYX":this._x=p*h*f-c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f+p*m*y;break;case"YZX":this._x=p*h*f+c*m*y,this._y=c*m*f+p*h*y,this._z=c*h*y-p*m*f,this._w=c*h*f-p*m*y;break;case"XZY":this._x=p*h*f-c*m*y,this._y=c*m*f-p*h*y,this._z=c*h*y+p*m*f,this._w=c*h*f+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mr.copy(this).projectOnVector(e),this.sub(mr)}reflect(e){return this.sub(mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new B,bo=new bi,Oi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ht):Ht.fromBufferAttribute(r,o),Ht.applyMatrix4(e.matrixWorld),this.expandByPoint(Ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zn.copy(i.boundingBox)),Zn.applyMatrix4(e.matrixWorld),this.union(Zn)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(En),Yn.subVectors(this.max,En),Xi.subVectors(e.a,En),qi.subVectors(e.b,En),Zi.subVectors(e.c,En),hi.subVectors(qi,Xi),ui.subVectors(Zi,qi),Ai.subVectors(Xi,Zi);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ai.z,Ai.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ai.z,0,-Ai.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ai.y,Ai.x,0];return!gr(t,Xi,qi,Zi,Yn)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,Xi,qi,Zi,Yn))?!1:(Kn.crossVectors(hi,ui),t=[Kn.x,Kn.y,Kn.z],gr(t,Xi,qi,Zi,Yn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qt=[new B,new B,new B,new B,new B,new B,new B,new B],Ht=new B,Zn=new Oi,Xi=new B,qi=new B,Zi=new B,hi=new B,ui=new B,Ai=new B,En=new B,Yn=new B,Kn=new B,zi=new B;function gr(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yc=new Oi,An=new B,yr=new B,Fi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yc.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;An.subVectors(e,this.center);let t=An.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(An,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(An.copy(e.center).add(yr)),this.expandByPoint(An.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new B,_r=new B,Jn=new B,di=new B,vr=new B,Qn=new B,xr=new B,jr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_r.copy(e).add(t).multiplyScalar(.5),Jn.copy(t).sub(e).normalize(),di.copy(this.origin).sub(_r);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jn),a=di.dot(this.direction),l=-di.dot(Jn),c=di.lengthSq(),h=Math.abs(1-o*o),f,p,m,y;if(h>0)if(f=o*l-a,p=o*a-l,y=r*h,f>=0)if(p>=-y)if(p<=y){let g=1/h;f*=g,p*=g,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-y?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=y?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_r).addScaledVector(Jn,p),m}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){vr.subVectors(t,e),Qn.subVectors(i,e),xr.crossVectors(vr,Qn);let o=this.direction.dot(xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let l=a*this.direction.dot(Qn.crossVectors(di,Qn));if(l<0)return null;let c=a*this.direction.dot(vr.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(xr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,a,l,c,h,f,p,m,y,g,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,p,m,y,g,d)}set(e,t,i,s,r,o,a,l,c,h,f,p,m,y,g,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=y,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*f,y=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+y*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=y+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*f,y=c*h,g=c*f;t[0]=p+g*a,t[4]=y*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-y,t[6]=g+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*f,y=c*h,g=c*f;t[0]=p-g*a,t[4]=-o*f,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*h,t[9]=g-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*f,y=a*h,g=a*f;t[0]=l*h,t[4]=y*c-m,t[8]=p*c+g,t[1]=l*f,t[5]=g*c+p,t[9]=m*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,y=a*l,g=a*c;t[0]=l*h,t[4]=g-p*f,t[8]=y*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+y,t[10]=p-g*f}else if(e.order==="XZY"){let p=o*l,m=o*c,y=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+g,t[5]=o*h,t[9]=m*f-y,t[2]=y*f-m,t[6]=a*h,t[10]=g*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kc,e,Jc)}lookAt(e,t,i){let s=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),fi.crossVectors(i,Pt),fi.lengthSq()===0&&(Math.abs(i.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),fi.crossVectors(i,Pt)),fi.normalize(),es.crossVectors(Pt,fi),s[0]=fi.x,s[4]=es.x,s[8]=Pt.x,s[1]=fi.y,s[5]=es.y,s[9]=Pt.y,s[2]=fi.z,s[6]=es.z,s[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],m=i[13],y=i[2],g=i[6],d=i[10],u=i[14],w=i[3],_=i[7],A=i[11],C=i[15],M=s[0],E=s[4],k=s[8],x=s[12],T=s[1],D=s[5],G=s[9],ie=s[13],R=s[2],I=s[6],W=s[10],X=s[14],$=s[3],j=s[7],J=s[11],te=s[15];return r[0]=o*M+a*T+l*R+c*$,r[4]=o*E+a*D+l*I+c*j,r[8]=o*k+a*G+l*W+c*J,r[12]=o*x+a*ie+l*X+c*te,r[1]=h*M+f*T+p*R+m*$,r[5]=h*E+f*D+p*I+m*j,r[9]=h*k+f*G+p*W+m*J,r[13]=h*x+f*ie+p*X+m*te,r[2]=y*M+g*T+d*R+u*$,r[6]=y*E+g*D+d*I+u*j,r[10]=y*k+g*G+d*W+u*J,r[14]=y*x+g*ie+d*X+u*te,r[3]=w*M+_*T+A*R+C*$,r[7]=w*E+_*D+A*I+C*j,r[11]=w*k+_*G+A*W+C*J,r[15]=w*x+_*ie+A*X+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],m=e[14],y=e[3],g=e[7],d=e[11],u=e[15];return y*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*m-i*l*m)+g*(+t*l*m-t*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+d*(+t*c*f-t*a*m-r*o*f+i*o*m+r*a*h-i*c*h)+u*(-s*a*h-t*l*f+t*a*p+s*o*f-i*o*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],m=e[11],y=e[12],g=e[13],d=e[14],u=e[15],w=f*d*c-g*p*c+g*l*m-a*d*m-f*l*u+a*p*u,_=y*p*c-h*d*c-y*l*m+o*d*m+h*l*u-o*p*u,A=h*g*c-y*f*c+y*a*m-o*g*m-h*a*u+o*f*u,C=y*f*l-h*g*l-y*a*p+o*g*p+h*a*d-o*f*d,M=t*w+i*_+s*A+r*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=w*E,e[1]=(g*p*r-f*d*r-g*s*m+i*d*m+f*s*u-i*p*u)*E,e[2]=(a*d*r-g*l*r+g*s*c-i*d*c-a*s*u+i*l*u)*E,e[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*m-i*l*m)*E,e[4]=_*E,e[5]=(h*d*r-y*p*r+y*s*m-t*d*m-h*s*u+t*p*u)*E,e[6]=(y*l*r-o*d*r-y*s*c+t*d*c+o*s*u-t*l*u)*E,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*m+t*l*m)*E,e[8]=A*E,e[9]=(y*f*r-h*g*r-y*i*m+t*g*m+h*i*u-t*f*u)*E,e[10]=(o*g*r-y*a*r+y*i*c-t*g*c-o*i*u+t*a*u)*E,e[11]=(h*a*r-o*f*r-h*i*c+t*f*c+o*i*m-t*a*m)*E,e[12]=C*E,e[13]=(h*g*s-y*f*s+y*i*p-t*g*p-h*i*d+t*f*d)*E,e[14]=(y*a*s-o*g*s-y*i*l+t*g*l+o*i*d-t*a*d)*E,e[15]=(o*f*s-h*a*s+h*i*l-t*f*l-o*i*p+t*a*p)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,m=r*h,y=r*f,g=o*h,d=o*f,u=a*f,w=l*c,_=l*h,A=l*f,C=i.x,M=i.y,E=i.z;return s[0]=(1-(g+u))*C,s[1]=(m+A)*C,s[2]=(y-_)*C,s[3]=0,s[4]=(m-A)*M,s[5]=(1-(p+u))*M,s[6]=(d+w)*M,s[7]=0,s[8]=(y+_)*E,s[9]=(d-w)*E,s[10]=(1-(p+g))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vt.copy(this);let c=1/r,h=1/o,f=1/a;return Vt.elements[0]*=c,Vt.elements[1]*=c,Vt.elements[2]*=c,Vt.elements[4]*=h,Vt.elements[5]*=h,Vt.elements[6]*=h,Vt.elements[8]*=f,Vt.elements[9]*=f,Vt.elements[10]*=f,t.setFromRotationMatrix(Vt),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ai){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),m,y;if(a===ai)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ms)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ai){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(o-r),p=(t+e)*c,m=(i+s)*h,y,g;if(a===ai)y=(o+r)*f,g=-2*f;else if(a===Ms)y=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yi=new B,Vt=new _t,Kc=new B(0,0,0),Jc=new B(1,1,1),fi=new B,es=new B,Pt=new B,Mo=new _t,So=new bi,zs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return So.setFromEuler(this),this.setFromQuaternion(So,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qc=0,To=new B,Ki=new bi,ti=new _t,ts=new B,zn=new B,eh=new B,th=new bi,Eo=new B(1,0,0),Ao=new B(0,1,0),zo=new B(0,0,1),ih={type:"added"},nh={type:"removed"},Xt=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new zs,i=new bi,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Fe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Eo,e)}rotateY(e){return this.rotateOnAxis(Ao,e)}rotateZ(e){return this.rotateOnAxis(zo,e)}translateOnAxis(e,t){return To.copy(e).applyQuaternion(this.quaternion),this.position.add(To.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eo,e)}translateY(e){return this.translateOnAxis(Ao,e)}translateZ(e){return this.translateOnAxis(zo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ts.copy(e):ts.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(zn,ts,this.up):ti.lookAt(ts,zn,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(ti),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ih)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new B(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=new B,ii=new B,wr=new B,ni=new B,Ji=new B,Qi=new B,Co=new B,br=new B,Mr=new B,Sr=new B,is=!1,ln=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wt.subVectors(e,t),s.cross(Wt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wt.subVectors(s,t),ii.subVectors(i,t),wr.subVectors(e,t);let o=Wt.dot(Wt),a=Wt.dot(ii),l=Wt.dot(wr),c=ii.dot(ii),h=ii.dot(wr),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*h)*p,y=(o*h-a*l)*p;return r.set(1-m-y,y,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(e,t,i,s,r,o,a,l){return is===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),is=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static isFrontFacing(e,t,i,s){return Wt.subVectors(i,t),ii.subVectors(e,t),Wt.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wt.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Wt.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return is===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),is=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,i),Qi.subVectors(r,i),br.subVectors(e,i);let l=Ji.dot(br),c=Qi.dot(br);if(l<=0&&c<=0)return t.copy(i);Mr.subVectors(e,s);let h=Ji.dot(Mr),f=Qi.dot(Mr);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ji,o);Sr.subVectors(e,r);let m=Ji.dot(Sr),y=Qi.dot(Sr);if(y>=0&&m<=y)return t.copy(r);let g=m*c-l*y;if(g<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(Qi,a);let d=h*y-m*f;if(d<=0&&f-h>=0&&m-y>=0)return Co.subVectors(r,s),a=(f-h)/(f-h+(m-y)),t.copy(s).addScaledVector(Co,a);let u=1/(d+g+p);return o=g*u,a=p*u,t.copy(i).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Tr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=qe.workingColorSpace){if(e=jc(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Tr(o,r,e+1/3),this.g=Tr(o,r,e),this.b=Tr(o,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=pt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let i=ml[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return qe.fromWorkingColorSpace(yt.copy(this),e),Math.round(Et(yt.r*255,0,255))*65536+Math.round(Et(yt.g*255,0,255))*256+Math.round(Et(yt.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(yt.copy(this),t);let i=yt.r,s=yt.g,r=yt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=pt){qe.fromWorkingColorSpace(yt.copy(this),e);let t=yt.r,i=yt.g,s=yt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(ns);let i=ur(pi.h,ns.h,t),s=ur(pi.s,ns.s,t),r=ur(pi.l,ns.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new Ge;Ge.NAMES=ml;var sh=0,_n=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=dn,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ir,this.blendDst=Dr,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ir&&(i.blendSrc=this.blendSrc),this.blendDst!==Dr&&(i.blendDst=this.blendDst),this.blendEquation!==Pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rs=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ot=new B,ss=new Ve,vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=go,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==go&&(e.usage=this.usage),e}};var ks=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ps=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var oi=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var rh=0,Ft=new _t,Er=new Xt,en=new B,Lt=new Oi,Cn=new Oi,ft=new B,ci=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?Ps:ks)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,i){return Ft.makeTranslation(e,t,i),this.applyMatrix4(Ft),this}scale(e,t,i){return Ft.makeScale(e,t,i),this.applyMatrix4(Ft),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(en).negate(),this.translate(en.x,en.y,en.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Lt.setFromBufferAttribute(r),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cn.setFromBufferAttribute(a),this.morphTargetsRelative?(ft.addVectors(Lt.min,Cn.min),Lt.expandByPoint(ft),ft.addVectors(Lt.max,Cn.max),Lt.expandByPoint(ft)):(Lt.expandByPoint(Cn.min),Lt.expandByPoint(Cn.max))}Lt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ft.fromBufferAttribute(a,c),l&&(en.fromBufferAttribute(e,c),ft.add(en)),s=Math.max(s,i.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<a;T++)c[T]=new B,h[T]=new B;let f=new B,p=new B,m=new B,y=new Ve,g=new Ve,d=new Ve,u=new B,w=new B;function _(T,D,G){f.fromArray(s,T*3),p.fromArray(s,D*3),m.fromArray(s,G*3),y.fromArray(o,T*2),g.fromArray(o,D*2),d.fromArray(o,G*2),p.sub(f),m.sub(f),g.sub(y),d.sub(y);let ie=1/(g.x*d.y-d.x*g.y);isFinite(ie)&&(u.copy(p).multiplyScalar(d.y).addScaledVector(m,-g.y).multiplyScalar(ie),w.copy(m).multiplyScalar(g.x).addScaledVector(p,-d.x).multiplyScalar(ie),c[T].add(u),c[D].add(u),c[G].add(u),h[T].add(w),h[D].add(w),h[G].add(w))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let T=0,D=A.length;T<D;++T){let G=A[T],ie=G.start,R=G.count;for(let I=ie,W=ie+R;I<W;I+=3)_(i[I+0],i[I+1],i[I+2])}let C=new B,M=new B,E=new B,k=new B;function x(T){E.fromArray(r,T*3),k.copy(E);let D=c[T];C.copy(D),C.sub(E.multiplyScalar(E.dot(D))).normalize(),M.crossVectors(k,D);let ie=M.dot(h[T])<0?-1:1;l[T*4]=C.x,l[T*4+1]=C.y,l[T*4+2]=C.z,l[T*4+3]=ie}for(let T=0,D=A.length;T<D;++T){let G=A[T],ie=G.start,R=G.count;for(let I=ie,W=ie+R;I<W;I+=3)x(i[I+0]),x(i[I+1]),x(i[I+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let p=0,m=e.count;p<m;p+=3){let y=e.getX(p+0),g=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),m=0,y=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let u=0;u<h;u++)p[y++]=c[m++]}return new vt(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=new _t,Ci=new jr,rs=new Fi,ko=new B,tn=new B,nn=new B,sn=new B,Ar=new B,as=new B,os=new Ve,ls=new Ve,cs=new Ve,Po=new B,Lo=new B,Io=new B,hs=new B,us=new B,Dt=class extends Xt{constructor(e=new ci,t=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){as.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ar.fromBufferAttribute(f,e),o?as.addScaledVector(Ar,h):as.addScaledVector(Ar.sub(t),h))}t.add(as)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(rs.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(rs,ko)===null||Ci.origin.distanceToSquared(ko)>(e.far-e.near)**2))&&(Ro.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Ro),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let d=p[y],u=o[d.materialIndex],w=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let A=w,C=_;A<C;A+=3){let M=a.getX(A),E=a.getX(A+1),k=a.getX(A+2);s=ds(this,u,e,i,c,h,f,M,E,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=y,u=g;d<u;d+=3){let w=a.getX(d),_=a.getX(d+1),A=a.getX(d+2);s=ds(this,o,e,i,c,h,f,w,_,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,g=p.length;y<g;y++){let d=p[y],u=o[d.materialIndex],w=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let A=w,C=_;A<C;A+=3){let M=A,E=A+1,k=A+2;s=ds(this,u,e,i,c,h,f,M,E,k),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let d=y,u=g;d<u;d+=3){let w=d,_=d+1,A=d+2;s=ds(this,o,e,i,c,h,f,w,_,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function ah(n,e,t,i,s,r,o,a){let l;if(e.side===Ct?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;us.copy(a),us.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(us);return c<t.near||c>t.far?null:{distance:c,point:us.clone(),object:n}}function ds(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,tn),n.getVertexPosition(l,nn),n.getVertexPosition(c,sn);let h=ah(n,e,t,i,tn,nn,sn,hs);if(h){s&&(os.fromBufferAttribute(s,a),ls.fromBufferAttribute(s,l),cs.fromBufferAttribute(s,c),h.uv=ln.getInterpolation(hs,tn,nn,sn,os,ls,cs,new Ve)),r&&(os.fromBufferAttribute(r,a),ls.fromBufferAttribute(r,l),cs.fromBufferAttribute(r,c),h.uv1=ln.getInterpolation(hs,tn,nn,sn,os,ls,cs,new Ve),h.uv2=h.uv1),o&&(Po.fromBufferAttribute(o,a),Lo.fromBufferAttribute(o,l),Io.fromBufferAttribute(o,c),h.normal=ln.getInterpolation(hs,tn,nn,sn,Po,Lo,Io,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};ln.getNormal(tn,nn,sn,f.normal),h.face=f}return h}var Ln=class n extends ci{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,m=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oi(c,3)),this.setAttribute("normal",new oi(h,3)),this.setAttribute("uv",new oi(f,2));function y(g,d,u,w,_,A,C,M,E,k,x){let T=A/E,D=C/k,G=A/2,ie=C/2,R=M/2,I=E+1,W=k+1,X=0,$=0,j=new B;for(let J=0;J<W;J++){let te=J*D-ie;for(let he=0;he<I;he++){let V=he*T-G;j[g]=V*w,j[d]=te*_,j[u]=R,c.push(j.x,j.y,j.z),j[g]=0,j[d]=0,j[u]=M>0?1:-1,h.push(j.x,j.y,j.z),f.push(he/E),f.push(1-J/k),X+=1}}for(let J=0;J<k;J++)for(let te=0;te<E;te++){let he=p+te+I*J,V=p+te+I*(J+1),Z=p+(te+1)+I*(J+1),le=p+(te+1)+I*J;l.push(he,V,le),l.push(V,Z,le),$+=6}a.addGroup(m,$,x),m+=$,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mt(n){let e={};for(let t=0;t<n.length;t++){let i=vn(n[t]);for(let s in i)e[s]=i[s]}return e}function oh(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gl(n){return n.getRenderTarget()===null?n.outputColorSpace:qe.workingColorSpace}var lh={clone:vn,merge:Mt},ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vn(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ls=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},It=class extends Ls{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rn=-90,an=1,$r=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(rn,an,e,t);s.layers=this.layers,this.add(s);let r=new It(rn,an,e,t);r.layers=this.layers,this.add(r);let o=new It(rn,an,e,t);o.layers=this.layers,this.add(o);let a=new It(rn,an,e,t);a.layers=this.layers,this.add(a);let l=new It(rn,an,e,t);l.layers=this.layers,this.add(l);let c=new It(rn,an,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,p,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Is=class extends Rt{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:mn,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xr=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Rn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ui?pt:zt),this.texture=new Is(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:St}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:yi});r.uniforms.tEquirect.value=t;let o=new Dt(s,r),a=t.minFilter;return t.minFilter===Ni&&(t.minFilter=St),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},zr=new B,uh=new B,dh=new Fe,ri=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zr.subVectors(i,t).cross(uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dh.getNormalMatrix(e),s=this.coplanarPoint(zr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Fi,fs=new B,Ds=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],y=s[9],g=s[10],d=s[11],u=s[12],w=s[13],_=s[14],A=s[15];if(i[0].setComponents(l-r,p-c,d-m,A-u).normalize(),i[1].setComponents(l+r,p+c,d+m,A+u).normalize(),i[2].setComponents(l+o,p+h,d+y,A+w).normalize(),i[3].setComponents(l-o,p-h,d-y,A-w).normalize(),i[4].setComponents(l-a,p-f,d-g,A-_).normalize(),t===ai)i[5].setComponents(l+a,p+f,d+g,A+_).normalize();else if(t===Ms)i[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fs.x=s.normal.x>0?e.max.x:e.min.x,fs.y=s.normal.y>0?e.max.y:e.min.y,fs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yl(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fh(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let f=c.array,p=c.usage,m=f.byteLength,y=n.createBuffer();n.bindBuffer(h,y),n.bufferData(h,f,p),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,f){let p=h.array,m=h._updateRange,y=h.updateRanges;if(n.bindBuffer(f,c),m.count===-1&&y.length===0&&n.bufferSubData(f,0,p),y.length!==0){for(let g=0,d=y.length;g<d;g++){let u=y[g];t?n.bufferSubData(f,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count):n.bufferSubData(f,u.start*p.BYTES_PER_ELEMENT,p.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):n.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=i.get(c);(!p||p.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var In=class n extends ci{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,p=t/l,m=[],y=[],g=[],d=[];for(let u=0;u<h;u++){let w=u*p-o;for(let _=0;_<c;_++){let A=_*f-r;y.push(A,-w,0),g.push(0,0,1),d.push(_/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){let _=w+c*u,A=w+c*(u+1),C=w+1+c*(u+1),M=w+1+c*u;m.push(_,A,M),m.push(A,C,M)}this.setIndex(m),this.setAttribute("position",new oi(y,3)),this.setAttribute("normal",new oi(g,3)),this.setAttribute("uv",new oi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mh=`#ifdef USE_ALPHAHASH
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
#endif`,gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_h=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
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
#endif`,wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ah=`#ifdef USE_IRIDESCENCE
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
#endif`,zh=`#ifdef USE_BUMPMAP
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nh=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fh=`vec3 transformedNormal = objectNormal;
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
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$h=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Xh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tu=`#ifdef USE_GRADIENTMAP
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
}`,iu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,au=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,ou=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,lu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,du=`PhysicalMaterial material;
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
#endif`,fu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,pu=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,mu=`#if defined( RE_IndirectDiffuse )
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
#endif`,gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_u=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Su=`#if defined( USE_POINTS_UV )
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
#endif`,Tu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Au=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uu=`#ifdef USE_NORMALMAP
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
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ju=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$u=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ku=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ju=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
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
#endif`,td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ad=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ld=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pd=`uniform sampler2D t2D;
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`#include <common>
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
}`,xd=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,wd=`#define DISTANCE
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
}`,bd=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ed=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ad=`#include <common>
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
}`,zd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cd=`#define LAMBERT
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
}`,Rd=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kd=`#define MATCAP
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
}`,Pd=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ld=`#define NORMAL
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
}`,Id=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dd=`#define PHONG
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
}`,Ud=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Nd=`#define STANDARD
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
}`,Od=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fd=`#define TOON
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
}`,Bd=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hd=`uniform float size;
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
}`,Vd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Gd=`uniform vec3 color;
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
}`,jd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,$d=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Le={alphahash_fragment:ph,alphahash_pars_fragment:mh,alphamap_fragment:gh,alphamap_pars_fragment:yh,alphatest_fragment:_h,alphatest_pars_fragment:vh,aomap_fragment:xh,aomap_pars_fragment:wh,batching_pars_vertex:bh,batching_vertex:Mh,begin_vertex:Sh,beginnormal_vertex:Th,bsdfs:Eh,iridescence_fragment:Ah,bumpmap_pars_fragment:zh,clipping_planes_fragment:Ch,clipping_planes_pars_fragment:Rh,clipping_planes_pars_vertex:kh,clipping_planes_vertex:Ph,color_fragment:Lh,color_pars_fragment:Ih,color_pars_vertex:Dh,color_vertex:Uh,common:Nh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:Fh,displacementmap_pars_vertex:Bh,displacementmap_vertex:Hh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Wh,colorspace_fragment:Gh,colorspace_pars_fragment:jh,envmap_fragment:$h,envmap_common_pars_fragment:Xh,envmap_pars_fragment:qh,envmap_pars_vertex:Zh,envmap_physical_pars_fragment:ou,envmap_vertex:Yh,fog_vertex:Kh,fog_pars_vertex:Jh,fog_fragment:Qh,fog_pars_fragment:eu,gradientmap_pars_fragment:tu,lightmap_fragment:iu,lightmap_pars_fragment:nu,lights_lambert_fragment:su,lights_lambert_pars_fragment:ru,lights_pars_begin:au,lights_toon_fragment:lu,lights_toon_pars_fragment:cu,lights_phong_fragment:hu,lights_phong_pars_fragment:uu,lights_physical_fragment:du,lights_physical_pars_fragment:fu,lights_fragment_begin:pu,lights_fragment_maps:mu,lights_fragment_end:gu,logdepthbuf_fragment:yu,logdepthbuf_pars_fragment:_u,logdepthbuf_pars_vertex:vu,logdepthbuf_vertex:xu,map_fragment:wu,map_pars_fragment:bu,map_particle_fragment:Mu,map_particle_pars_fragment:Su,metalnessmap_fragment:Tu,metalnessmap_pars_fragment:Eu,morphcolor_vertex:Au,morphnormal_vertex:zu,morphtarget_pars_vertex:Cu,morphtarget_vertex:Ru,normal_fragment_begin:ku,normal_fragment_maps:Pu,normal_pars_fragment:Lu,normal_pars_vertex:Iu,normal_vertex:Du,normalmap_pars_fragment:Uu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:Ou,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Bu,opaque_fragment:Hu,packing:Vu,premultiplied_alpha_fragment:Wu,project_vertex:Gu,dithering_fragment:ju,dithering_pars_fragment:$u,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Zu,shadowmap_pars_vertex:Yu,shadowmap_vertex:Ku,shadowmask_pars_fragment:Ju,skinbase_vertex:Qu,skinning_pars_vertex:ed,skinning_vertex:td,skinnormal_vertex:id,specularmap_fragment:nd,specularmap_pars_fragment:sd,tonemapping_fragment:rd,tonemapping_pars_fragment:ad,transmission_fragment:od,transmission_pars_fragment:ld,uv_pars_fragment:cd,uv_pars_vertex:hd,uv_vertex:ud,worldpos_vertex:dd,background_vert:fd,background_frag:pd,backgroundCube_vert:md,backgroundCube_frag:gd,cube_vert:yd,cube_frag:_d,depth_vert:vd,depth_frag:xd,distanceRGBA_vert:wd,distanceRGBA_frag:bd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:Td,linedashed_frag:Ed,meshbasic_vert:Ad,meshbasic_frag:zd,meshlambert_vert:Cd,meshlambert_frag:Rd,meshmatcap_vert:kd,meshmatcap_frag:Pd,meshnormal_vert:Ld,meshnormal_frag:Id,meshphong_vert:Dd,meshphong_frag:Ud,meshphysical_vert:Nd,meshphysical_frag:Od,meshtoon_vert:Fd,meshtoon_frag:Bd,points_vert:Hd,points_frag:Vd,shadow_vert:Wd,shadow_frag:Gd,sprite_vert:jd,sprite_frag:$d},se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Kt={basic:{uniforms:Mt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Mt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Mt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Mt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Mt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Mt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Mt([se.points,se.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Mt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Mt([se.common,se.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Mt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Mt([se.sprite,se.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:Mt([se.common,se.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:Mt([se.lights,se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Kt.physical={uniforms:Mt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var ps={r:0,b:0,g:0};function Xd(n,e,t,i,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,h,f=null,p=0,m=null;function y(d,u){let w=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?t:e).get(_)),_===null?g(a,l):_&&_.isColor&&(g(_,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Os)?(h===void 0&&(h=new Dt(new Ln(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:vn(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=qe.getTransfer(_.colorSpace)!==Qe,(f!==_||p!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,p=_.version,m=n.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Dt(new In(2,2),new Bt({name:"BackgroundMaterial",uniforms:vn(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==Qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,p=_.version,m=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function g(d,u){d.getRGB(ps,gl(n)),i.buffers.color.setClear(ps.r,ps.g,ps.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(d,u=1){a.set(d),l=u,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,g(a,l)},render:y}}function qd(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=d(null),c=l,h=!1;function f(R,I,W,X,$){let j=!1;if(o){let J=g(X,W,I);c!==J&&(c=J,m(c.object)),j=u(R,X,W,$),j&&w(R,X,W,$)}else{let J=I.wireframe===!0;(c.geometry!==X.id||c.program!==W.id||c.wireframe!==J)&&(c.geometry=X.id,c.program=W.id,c.wireframe=J,j=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,k(R,I,W,X),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function y(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function g(R,I,W){let X=W.wireframe===!0,$=a[R.id];$===void 0&&($={},a[R.id]=$);let j=$[I.id];j===void 0&&(j={},$[I.id]=j);let J=j[X];return J===void 0&&(J=d(p()),j[X]=J),J}function d(R){let I=[],W=[],X=[];for(let $=0;$<s;$++)I[$]=0,W[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:X,object:R,attributes:{},index:null}}function u(R,I,W,X){let $=c.attributes,j=I.attributes,J=0,te=W.getAttributes();for(let he in te)if(te[he].location>=0){let Z=$[he],le=j[he];if(le===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;J++}return c.attributesNum!==J||c.index!==X}function w(R,I,W,X){let $={},j=I.attributes,J=0,te=W.getAttributes();for(let he in te)if(te[he].location>=0){let Z=j[he];Z===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),$[he]=le,J++}c.attributes=$,c.attributesNum=J,c.index=X}function _(){let R=c.newAttributes;for(let I=0,W=R.length;I<W;I++)R[I]=0}function A(R){C(R,0)}function C(R,I){let W=c.newAttributes,X=c.enabledAttributes,$=c.attributeDivisors;W[R]=1,X[R]===0&&(n.enableVertexAttribArray(R),X[R]=1),$[R]!==I&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,I),$[R]=I)}function M(){let R=c.newAttributes,I=c.enabledAttributes;for(let W=0,X=I.length;W<X;W++)I[W]!==R[W]&&(n.disableVertexAttribArray(W),I[W]=0)}function E(R,I,W,X,$,j,J){J===!0?n.vertexAttribIPointer(R,I,W,$,j):n.vertexAttribPointer(R,I,W,X,$,j)}function k(R,I,W,X){if(i.isWebGL2===!1&&(R.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let $=X.attributes,j=W.getAttributes(),J=I.defaultAttributeValues;for(let te in j){let he=j[te];if(he.location>=0){let V=$[te];if(V===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let Z=V.normalized,le=V.itemSize,ye=t.get(V);if(ye===void 0)continue;let ge=ye.buffer,Ce=ye.type,ke=ye.bytesPerElement,Me=i.isWebGL2===!0&&(Ce===n.INT||Ce===n.UNSIGNED_INT||V.gpuType===rl);if(V.isInterleavedBufferAttribute){let We=V.data,U=We.stride,xt=V.offset;if(We.isInstancedInterleavedBuffer){for(let ve=0;ve<he.locationSize;ve++)C(he.location+ve,We.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let ve=0;ve<he.locationSize;ve++)A(he.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let ve=0;ve<he.locationSize;ve++)E(he.location+ve,le/he.locationSize,Ce,Z,U*ke,(xt+le/he.locationSize*ve)*ke,Me)}else{if(V.isInstancedBufferAttribute){for(let We=0;We<he.locationSize;We++)C(he.location+We,V.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let We=0;We<he.locationSize;We++)A(he.location+We);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let We=0;We<he.locationSize;We++)E(he.location+We,le/he.locationSize,Ce,Z,le*ke,le/he.locationSize*We*ke,Me)}}else if(J!==void 0){let Z=J[te];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(he.location,Z);break;case 3:n.vertexAttrib3fv(he.location,Z);break;case 4:n.vertexAttrib4fv(he.location,Z);break;default:n.vertexAttrib1fv(he.location,Z)}}}}M()}function x(){G();for(let R in a){let I=a[R];for(let W in I){let X=I[W];for(let $ in X)y(X[$].object),delete X[$];delete I[W]}delete a[R]}}function T(R){if(a[R.id]===void 0)return;let I=a[R.id];for(let W in I){let X=I[W];for(let $ in X)y(X[$].object),delete X[$];delete I[W]}delete a[R.id]}function D(R){for(let I in a){let W=a[I];if(W[R.id]===void 0)continue;let X=W[R.id];for(let $ in X)y(X[$].object),delete X[$];delete W[R.id]}}function G(){ie(),h=!0,c!==l&&(c=l,m(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:G,resetDefaultState:ie,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:A,disableUnusedAttributes:M}}function Zd(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),t.update(f,r,1)}function l(h,f,p){if(p===0)return;let m,y;if(s)m=n,y="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,h,f,p),t.update(f,r,p)}function c(h,f,p){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<p;y++)this.render(h[y],f[y]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yd(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,A=o||e.has("OES_texture_float"),C=_&&A,M=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:d,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:_,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:M}}function Kd(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ri,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,m){let y=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=n.get(f);if(!s||y===null||y.length===0||r&&!d)r?h(null):c();else{let w=r?0:i,_=w*4,A=u.clippingState||null;l.value=A,A=h(y,p,_,m);for(let C=0;C!==_;++C)A[C]=t[C];u.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,m,y){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,y!==!0||d===null){let u=m+g*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<u)&&(d=new Float32Array(u));for(let _=0,A=m;_!==g;++_,A+=4)o.copy(f[_]).applyMatrix4(w,a),o.normal.toArray(d,A),d[A+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function Jd(n){let e=new WeakMap;function t(o,a){return a===Ur?o.mapping=mn:a===Nr&&(o.mapping=gn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ur||a===Nr)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xr(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Dn=class extends Ls{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cn=4,Do=[.125,.215,.35,.446,.526,.582],Li=20,Cr=new Dn,Uo=new Ge,Rr=null,kr=0,Pr=0,ki=(1+Math.sqrt(5))/2,on=1/ki,No=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,ki,on),new B(0,ki,-on),new B(on,0,ki),new B(-on,0,ki),new B(ki,on,0),new B(-ki,on,0)],Us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Rr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rr,kr,Pr),e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mn||e.mapping===gn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:Pn,format:At,colorSpace:li,depthBuffer:!1},s=Oo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oo(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(r)),this._blurMaterial=ef(r,e,t)}return s}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Cr)}_sceneToCubeUV(e,t,i,s){let a=new It(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Uo),h.toneMapping=_i,h.autoClear=!1;let m=new Rs({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),y=new Dt(new Ln,m),g=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,g=!0):(m.color.copy(Uo),g=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):w===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;ms(s,w*_,u>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(y,a),h.render(e,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=d}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===mn||e.mapping===gn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fo());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ms(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Cr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=No[(s-1)%No.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Dt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Li-1),g=r/y,d=isFinite(r)?1+Math.floor(h*g):Li;d>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Li}`);let u=[],w=0;for(let E=0;E<Li;++E){let k=E/g,x=Math.exp(-k*k/2);u.push(x),E===0?w+=x:E<d&&(w+=2*x)}for(let E=0;E<u.length;E++)u[E]=u[E]/w;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=y,p.mipInt.value=_-i;let A=this._sizeLods[s],C=3*A*(s>_-cn?s-_+cn:0),M=4*(this._cubeSize-A);ms(t,C,M,3*A,2*A),l.setRenderTarget(t),l.render(f,Cr)}};function Qd(n){let e=[],t=[],i=[],s=n,r=n-cn+1+Do.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-cn?l=Do[o-n+cn-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,y=6,g=3,d=2,u=1,w=new Float32Array(g*y*m),_=new Float32Array(d*y*m),A=new Float32Array(u*y*m);for(let M=0;M<m;M++){let E=M%3*2/3-1,k=M>2?0:-1,x=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];w.set(x,g*y*M),_.set(p,d*y*M);let T=[M,M,M,M,M,M];A.set(T,u*y*M)}let C=new ci;C.setAttribute("position",new vt(w,g)),C.setAttribute("uv",new vt(_,d)),C.setAttribute("faceIndex",new vt(A,u)),e.push(C),s>cn&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Oo(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=Os,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ms(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ef(n,e,t){let i=new Float32Array(Li),s=new B(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_a(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Fo(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_a(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Bo(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function _a(){return`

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
	`}function tf(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ur||l===Nr,h=l===mn||l===gn;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new Us(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){t===null&&(t=new Us(n));let p=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function nf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sf(n,e,t,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);for(let y in p.morphAttributes){let g=p.morphAttributes[y];for(let d=0,u=g.length;d<u;d++)e.remove(g[d])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let y in p)e.update(p[y],n.ARRAY_BUFFER);let m=f.morphAttributes;for(let y in m){let g=m[y];for(let d=0,u=g.length;d<u;d++)e.update(g[d],n.ARRAY_BUFFER)}}function c(f){let p=[],m=f.index,y=f.attributes.position,g=0;if(m!==null){let w=m.array;g=m.version;for(let _=0,A=w.length;_<A;_+=3){let C=w[_+0],M=w[_+1],E=w[_+2];p.push(C,M,M,E,E,C)}}else if(y!==void 0){let w=y.array;g=y.version;for(let _=0,A=w.length/3-1;_<A;_+=3){let C=_+0,M=_+1,E=_+2;p.push(C,M,M,E,E,C)}}else return;let d=new(pl(p)?Ps:ks)(p,1);d.version=g;let u=r.get(f);u&&e.remove(u),r.set(f,d)}function h(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function rf(n,e,t,i){let s=i.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,y){n.drawElements(r,y,a,m*l),t.update(y,r,1)}function f(m,y,g){if(g===0)return;let d,u;if(s)d=n,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[u](r,y,a,m*l,g),t.update(y,r,g)}function p(m,y,g){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<g;u++)this.render(m[u]/l,y[u]);else{d.multiDrawElementsWEBGL(r,y,0,a,m,0,g);let u=0;for(let w=0;w<g;w++)u+=y[w];t.update(u,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function af(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function of(n,e){return n[0]-e[0]}function lf(n,e){return Math.abs(e[1])-Math.abs(n[1])}function cf(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new lt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==y){let R=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",R)};g!==void 0&&g.texture.dispose();let w=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],k=0;w===!0&&(k=1),_===!0&&(k=2),A===!0&&(k=3);let x=h.attributes.position.count*k,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let D=new Float32Array(x*T*4*y),G=new As(D,x,T,y);G.type=gi,G.needsUpdate=!0;let ie=k*4;for(let I=0;I<y;I++){let W=C[I],X=M[I],$=E[I],j=x*T*4*I;for(let J=0;J<W.count;J++){let te=J*ie;w===!0&&(o.fromBufferAttribute(W,J),D[j+te+0]=o.x,D[j+te+1]=o.y,D[j+te+2]=o.z,D[j+te+3]=0),_===!0&&(o.fromBufferAttribute(X,J),D[j+te+4]=o.x,D[j+te+5]=o.y,D[j+te+6]=o.z,D[j+te+7]=0),A===!0&&(o.fromBufferAttribute($,J),D[j+te+8]=o.x,D[j+te+9]=o.y,D[j+te+10]=o.z,D[j+te+11]=$.itemSize===4?o.w:1)}}g={count:y,texture:G,size:new Ve(x,T)},r.set(h,g),h.addEventListener("dispose",R)}let d=0;for(let w=0;w<p.length;w++)d+=p[w];let u=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(n,"morphTargetBaseInfluence",u),f.getUniforms().setValue(n,"morphTargetInfluences",p),f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let m=p===void 0?0:p.length,y=i[h.id];if(y===void 0||y.length!==m){y=[];for(let _=0;_<m;_++)y[_]=[_,0];i[h.id]=y}for(let _=0;_<m;_++){let A=y[_];A[0]=_,A[1]=p[_]}y.sort(lf);for(let _=0;_<8;_++)_<m&&y[_][1]?(a[_][0]=y[_][0],a[_][1]=y[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(of);let g=h.morphAttributes.position,d=h.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let A=a[_],C=A[0],M=A[1];C!==Number.MAX_SAFE_INTEGER&&M?(g&&h.getAttribute("morphTarget"+_)!==g[C]&&h.setAttribute("morphTarget"+_,g[C]),d&&h.getAttribute("morphNormal"+_)!==d[C]&&h.setAttribute("morphNormal"+_,d[C]),s[_]=M,u+=M):(g&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),d&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let w=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",w),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function hf(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ns=class extends Rt{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Di,h!==Di&&h!==yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Di&&(i=mi),i===void 0&&h===yn&&(i=Ii),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rt,this.minFilter=l!==void 0?l:rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_l=new Rt,vl=new Ns(1,1);vl.compareFunction=fl;var xl=new As,wl=new Gr,bl=new Is,Ho=[],Vo=[],Wo=new Float32Array(16),Go=new Float32Array(9),jo=new Float32Array(4);function wn(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ho[s];if(r===void 0&&(r=new Float32Array(s),Ho[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bs(n,e){let t=Vo[e];t===void 0&&(t=new Int32Array(e),Vo[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function df(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;n.uniform2fv(this.addr,e),ht(t,e)}}function ff(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ct(t,e))return;n.uniform3fv(this.addr,e),ht(t,e)}}function pf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;n.uniform4fv(this.addr,e),ht(t,e)}}function mf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(ct(t,i))return;jo.set(i),n.uniformMatrix2fv(this.addr,!1,jo),ht(t,i)}}function gf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(ct(t,i))return;Go.set(i),n.uniformMatrix3fv(this.addr,!1,Go),ht(t,i)}}function yf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(ct(t,i))return;Wo.set(i),n.uniformMatrix4fv(this.addr,!1,Wo),ht(t,i)}}function _f(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;n.uniform2iv(this.addr,e),ht(t,e)}}function xf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ct(t,e))return;n.uniform3iv(this.addr,e),ht(t,e)}}function wf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;n.uniform4iv(this.addr,e),ht(t,e)}}function bf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ct(t,e))return;n.uniform2uiv(this.addr,e),ht(t,e)}}function Sf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ct(t,e))return;n.uniform3uiv(this.addr,e),ht(t,e)}}function Tf(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ct(t,e))return;n.uniform4uiv(this.addr,e),ht(t,e)}}function Ef(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vl:_l;t.setTexture2D(e||r,s)}function Af(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wl,s)}function zf(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bl,s)}function Cf(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xl,s)}function Rf(n){switch(n){case 5126:return uf;case 35664:return df;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return gf;case 35676:return yf;case 5124:case 35670:return _f;case 35667:case 35671:return vf;case 35668:case 35672:return xf;case 35669:case 35673:return wf;case 5125:return bf;case 36294:return Mf;case 36295:return Sf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return Cf}}function kf(n,e){n.uniform1fv(this.addr,e)}function Pf(n,e){let t=wn(e,this.size,2);n.uniform2fv(this.addr,t)}function Lf(n,e){let t=wn(e,this.size,3);n.uniform3fv(this.addr,t)}function If(n,e){let t=wn(e,this.size,4);n.uniform4fv(this.addr,t)}function Df(n,e){let t=wn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Uf(n,e){let t=wn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nf(n,e){let t=wn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Of(n,e){n.uniform1iv(this.addr,e)}function Ff(n,e){n.uniform2iv(this.addr,e)}function Bf(n,e){n.uniform3iv(this.addr,e)}function Hf(n,e){n.uniform4iv(this.addr,e)}function Vf(n,e){n.uniform1uiv(this.addr,e)}function Wf(n,e){n.uniform2uiv(this.addr,e)}function Gf(n,e){n.uniform3uiv(this.addr,e)}function jf(n,e){n.uniform4uiv(this.addr,e)}function $f(n,e,t){let i=this.cache,s=e.length,r=Bs(t,s);ct(i,r)||(n.uniform1iv(this.addr,r),ht(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_l,r[o])}function Xf(n,e,t){let i=this.cache,s=e.length,r=Bs(t,s);ct(i,r)||(n.uniform1iv(this.addr,r),ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wl,r[o])}function qf(n,e,t){let i=this.cache,s=e.length,r=Bs(t,s);ct(i,r)||(n.uniform1iv(this.addr,r),ht(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bl,r[o])}function Zf(n,e,t){let i=this.cache,s=e.length,r=Bs(t,s);ct(i,r)||(n.uniform1iv(this.addr,r),ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xl,r[o])}function Yf(n){switch(n){case 5126:return kf;case 35664:return Pf;case 35665:return Lf;case 35666:return If;case 35674:return Df;case 35675:return Uf;case 35676:return Nf;case 5124:case 35670:return Of;case 35667:case 35671:return Ff;case 35668:case 35672:return Bf;case 35669:case 35673:return Hf;case 5125:return Vf;case 36294:return Wf;case 36295:return Gf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return $f;case 35679:case 36299:case 36307:return Xf;case 35680:case 36300:case 36308:case 36293:return qf;case 36289:case 36303:case 36311:case 36292:return Zf}}var qr=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rf(t.type)}},Zr=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yf(t.type)}},Yr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Lr=/(\w+)(\])?(\[|\.)?/g;function $o(n,e){n.seq.push(e),n.map[e.id]=e}function Kf(n,e,t){let i=n.name,s=i.length;for(Lr.lastIndex=0;;){let r=Lr.exec(i),o=Lr.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$o(t,c===void 0?new qr(a,n,e):new Zr(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Yr(a),$o(t,f)),t=f}}}var pn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kf(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Xo(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jf=37297,Qf=0;function ep(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function tp(n){let e=qe.getPrimaries(qe.workingColorSpace),t=qe.getPrimaries(n),i;switch(e===t?i="":e===bs&&t===ws?i="LinearDisplayP3ToLinearSRGB":e===ws&&t===bs&&(i="LinearSRGBToLinearDisplayP3"),n){case li:case Fs:return[i,"LinearTransferOETF"];case pt:case ya:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function qo(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ep(n.getShaderSource(e),o)}else return s}function ip(n,e){let t=tp(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function np(n,e){let t;switch(e){case vc:t="Linear";break;case xc:t="Reinhard";break;case wc:t="OptimizedCineon";break;case bc:t="ACESFilmic";break;case Sc:t="AgX";break;case Mc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function sp(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hn).join(`
`)}function rp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(hn).join(`
`)}function ap(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function op(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hn(n){return n!==""}function Zo(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yo(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kr(n){return n.replace(lp,hp)}var cp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hp(n,e){let t=Le[e];if(t===void 0){let i=cp.get(e);if(i!==void 0)t=Le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Kr(t)}var up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ko(n){return n.replace(up,dp)}function dp(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jo(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fp(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function pp(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mn:case gn:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mp(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case gn:e="ENVMAP_MODE_REFRACTION";break}return e}function gp(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case yc:e="ENVMAP_BLENDING_MIX";break;case _c:e="ENVMAP_BLENDING_ADD";break}return e}function yp(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function _p(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fp(t),c=pp(t),h=mp(t),f=gp(t),p=yp(t),m=t.isWebGL2?"":sp(t),y=rp(t),g=ap(r),d=s.createProgram(),u,w,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hn).join(`
`),u.length>0&&(u+=`
`),w=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hn).join(`
`),w.length>0&&(w+=`
`)):(u=[Jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hn).join(`
`),w=[m,Jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Le.tonemapping_pars_fragment:"",t.toneMapping!==_i?np("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,ip("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hn).join(`
`)),o=Kr(o),o=Zo(o,t),o=Yo(o,t),a=Kr(a),a=Zo(a,t),a=Yo(a,t),o=Ko(o),a=Ko(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let A=_+u+o,C=_+w+a,M=Xo(s,s.VERTEX_SHADER,A),E=Xo(s,s.FRAGMENT_SHADER,C);s.attachShader(d,M),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function k(G){if(n.debug.checkShaderErrors){let ie=s.getProgramInfoLog(d).trim(),R=s.getShaderInfoLog(M).trim(),I=s.getShaderInfoLog(E).trim(),W=!0,X=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,M,E);else{let $=qo(s,M,"vertex"),j=qo(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+$+`
`+j)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(R===""||I==="")&&(X=!1);X&&(G.diagnostics={runnable:W,programLog:ie,vertexShader:{log:R,prefix:u},fragmentShader:{log:I,prefix:w}})}s.deleteShader(M),s.deleteShader(E),x=new pn(s,d),T=op(s,d)}let x;this.getUniforms=function(){return x===void 0&&k(this),x};let T;this.getAttributes=function(){return T===void 0&&k(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(d,Jf)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=E,this}var vp=0,Jr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qr(e),t.set(e,i)),i}},Qr=class{constructor(e){this.id=vp++,this.code=e,this.usedTimes=0}};function xp(n,e,t,i,s,r,o){let a=new Cs,l=new Jr,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return x===0?"uv":`uv${x}`}function d(x,T,D,G,ie){let R=G.fog,I=ie.geometry,W=x.isMeshStandardMaterial?G.environment:null,X=(x.isMeshStandardMaterial?t:e).get(x.envMap||W),$=X&&X.mapping===Os?X.image.height:null,j=y[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=J!==void 0?J.length:0,he=0;I.morphAttributes.position!==void 0&&(he=1),I.morphAttributes.normal!==void 0&&(he=2),I.morphAttributes.color!==void 0&&(he=3);let V,Z,le,ye;if(j){let wt=Kt[j];V=wt.vertexShader,Z=wt.fragmentShader}else V=x.vertexShader,Z=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),ye=l.getFragmentShaderID(x);let ge=n.getRenderTarget(),Ce=ie.isInstancedMesh===!0,ke=ie.isBatchedMesh===!0,Me=!!x.map,We=!!x.matcap,U=!!X,xt=!!x.aoMap,ve=!!x.lightMap,Ae=!!x.bumpMap,fe=!!x.normalMap,tt=!!x.displacementMap,Ie=!!x.emissiveMap,S=!!x.metalnessMap,v=!!x.roughnessMap,O=x.anisotropy>0,Q=x.clearcoat>0,K=x.iridescence>0,ee=x.sheen>0,pe=x.transmission>0,oe=O&&!!x.anisotropyMap,ue=Q&&!!x.clearcoatMap,be=Q&&!!x.clearcoatNormalMap,De=Q&&!!x.clearcoatRoughnessMap,Y=K&&!!x.iridescenceMap,Xe=K&&!!x.iridescenceThicknessMap,He=ee&&!!x.sheenColorMap,Ee=ee&&!!x.sheenRoughnessMap,_e=!!x.specularMap,de=!!x.specularColorMap,Pe=!!x.specularIntensityMap,je=pe&&!!x.transmissionMap,nt=pe&&!!x.thicknessMap,Ne=!!x.gradientMap,ne=!!x.alphaMap,z=x.alphaTest>0,re=!!x.alphaHash,ae=!!x.extensions,Se=!!I.attributes.uv1,xe=!!I.attributes.uv2,Ye=!!I.attributes.uv3,Ke=_i;return x.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ke=n.toneMapping),{isWebGL2:h,shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:Z,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:ke,instancing:Ce,instancingColor:Ce&&ie.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:li,map:Me,matcap:We,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:$,aoMap:xt,lightMap:ve,bumpMap:Ae,normalMap:fe,displacementMap:p&&tt,emissiveMap:Ie,normalMapObjectSpace:fe&&x.normalMapType===Nc,normalMapTangentSpace:fe&&x.normalMapType===Uc,metalnessMap:S,roughnessMap:v,anisotropy:O,anisotropyMap:oe,clearcoat:Q,clearcoatMap:ue,clearcoatNormalMap:be,clearcoatRoughnessMap:De,iridescence:K,iridescenceMap:Y,iridescenceThicknessMap:Xe,sheen:ee,sheenColorMap:He,sheenRoughnessMap:Ee,specularMap:_e,specularColorMap:de,specularIntensityMap:Pe,transmission:pe,transmissionMap:je,thicknessMap:nt,gradientMap:Ne,opaque:x.transparent===!1&&x.blending===dn,alphaMap:ne,alphaTest:z,alphaHash:re,combine:x.combine,mapUv:Me&&g(x.map.channel),aoMapUv:xt&&g(x.aoMap.channel),lightMapUv:ve&&g(x.lightMap.channel),bumpMapUv:Ae&&g(x.bumpMap.channel),normalMapUv:fe&&g(x.normalMap.channel),displacementMapUv:tt&&g(x.displacementMap.channel),emissiveMapUv:Ie&&g(x.emissiveMap.channel),metalnessMapUv:S&&g(x.metalnessMap.channel),roughnessMapUv:v&&g(x.roughnessMap.channel),anisotropyMapUv:oe&&g(x.anisotropyMap.channel),clearcoatMapUv:ue&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(x.sheenRoughnessMap.channel),specularMapUv:_e&&g(x.specularMap.channel),specularColorMapUv:de&&g(x.specularColorMap.channel),specularIntensityMapUv:Pe&&g(x.specularIntensityMap.channel),transmissionMapUv:je&&g(x.transmissionMap.channel),thicknessMapUv:nt&&g(x.thicknessMap.channel),alphaMapUv:ne&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Se,vertexUv2s:xe,vertexUv3s:Ye,pointsUvs:ie.isPoints===!0&&!!I.attributes.uv&&(Me||ne),fog:!!R,useFog:x.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ie.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===Qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Ct,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ae&&x.extensions.derivatives===!0,extensionFragDepth:ae&&x.extensions.fragDepth===!0,extensionDrawBuffers:ae&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ae&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ae&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function u(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(w(T,x),_(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function w(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function A(x){let T=y[x.type],D;if(T){let G=Kt[T];D=lh.clone(G.uniforms)}else D=x.uniforms;return D}function C(x,T){let D;for(let G=0,ie=c.length;G<ie;G++){let R=c[G];if(R.cacheKey===T){D=R,++D.usedTimes;break}}return D===void 0&&(D=new _p(n,T,x,r),c.push(D)),D}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),x.destroy()}}function E(x){l.remove(x)}function k(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:A,acquireProgram:C,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:k}}function wp(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qo(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function el(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,p,m,y,g,d){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:y,renderOrder:f.renderOrder,z:g,group:d},n[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=g,u.group=d),e++,u}function a(f,p,m,y,g,d){let u=o(f,p,m,y,g,d);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(f,p,m,y,g,d){let u=o(f,p,m,y,g,d);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,p){t.length>1&&t.sort(f||bp),i.length>1&&i.sort(p||Qo),s.length>1&&s.sort(p||Qo)}function h(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Mp(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new el,n.set(i,[o])):s>=r.length?(o=new el,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sp(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Tp(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ep=0;function Ap(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zp(n,e){let t=new Sp,i=Tp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new _t,a=new _t;function l(h,f){let p=0,m=0,y=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let g=0,d=0,u=0,w=0,_=0,A=0,C=0,M=0,E=0,k=0,x=0;h.sort(Ap);let T=f===!0?Math.PI:1;for(let G=0,ie=h.length;G<ie;G++){let R=h[G],I=R.color,W=R.intensity,X=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)p+=I.r*W*T,m+=I.g*W*T,y+=I.b*W*T;else if(R.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(R.sh.coefficients[j],W);x++}else if(R.isDirectionalLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity*T),R.castShadow){let J=R.shadow,te=i.get(R);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,s.directionalShadow[g]=te,s.directionalShadowMap[g]=$,s.directionalShadowMatrix[g]=R.shadow.matrix,A++}s.directional[g]=j,g++}else if(R.isSpotLight){let j=t.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(I).multiplyScalar(W*T),j.distance=X,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,s.spot[u]=j;let J=R.shadow;if(R.map&&(s.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&k++),s.spotLightMatrix[u]=J.matrix,R.castShadow){let te=i.get(R);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,s.spotShadow[u]=te,s.spotShadowMap[u]=$,M++}u++}else if(R.isRectAreaLight){let j=t.get(R);j.color.copy(I).multiplyScalar(W),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),s.rectArea[w]=j,w++}else if(R.isPointLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity*T),j.distance=R.distance,j.decay=R.decay,R.castShadow){let J=R.shadow,te=i.get(R);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,s.pointShadow[d]=te,s.pointShadowMap[d]=$,s.pointShadowMatrix[d]=R.shadow.matrix,C++}s.point[d]=j,d++}else if(R.isHemisphereLight){let j=t.get(R);j.skyColor.copy(R.color).multiplyScalar(W*T),j.groundColor.copy(R.groundColor).multiplyScalar(W*T),s.hemi[_]=j,_++}}w>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=se.LTC_FLOAT_1,s.rectAreaLTC2=se.LTC_FLOAT_2):(s.rectAreaLTC1=se.LTC_HALF_1,s.rectAreaLTC2=se.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=se.LTC_FLOAT_1,s.rectAreaLTC2=se.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=se.LTC_HALF_1,s.rectAreaLTC2=se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=y;let D=s.hash;(D.directionalLength!==g||D.pointLength!==d||D.spotLength!==u||D.rectAreaLength!==w||D.hemiLength!==_||D.numDirectionalShadows!==A||D.numPointShadows!==C||D.numSpotShadows!==M||D.numSpotMaps!==E||D.numLightProbes!==x)&&(s.directional.length=g,s.spot.length=u,s.rectArea.length=w,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=M+E-k,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=x,D.directionalLength=g,D.pointLength=d,D.spotLength=u,D.rectAreaLength=w,D.hemiLength=_,D.numDirectionalShadows=A,D.numPointShadows=C,D.numSpotShadows=M,D.numSpotMaps=E,D.numLightProbes=x,s.version=Ep++)}function c(h,f){let p=0,m=0,y=0,g=0,d=0,u=f.matrixWorldInverse;for(let w=0,_=h.length;w<_;w++){let A=h[w];if(A.isDirectionalLight){let C=s.directional[p];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),p++}else if(A.isSpotLight){let C=s.spot[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),y++}else if(A.isRectAreaLight){let C=s.rectArea[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),a.identity(),o.copy(A.matrixWorld),o.premultiply(u),a.extractRotation(o),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){let C=s.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),m++}else if(A.isHemisphereLight){let C=s.hemi[d];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(u),d++}}}return{setup:l,setupView:c,state:s}}function tl(n,e){let t=new zp(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){t.setup(i,f)}function c(f){t.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cp(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new tl(n,e),t.set(r,[l])):o>=a.length?(l=new tl(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var ea=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kp=`uniform sampler2D shadow_pass;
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
}`;function Pp(n,e,t){let i=new Ds,s=new Ve,r=new Ve,o=new lt,a=new ea({depthPacking:Dc}),l=new ta,c={},h=t.maxTextureSize,f={[xi]:Ct,[Ct]:xi,[Gt]:Gt},p=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Rp,fragmentShader:kp}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new ci;y.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Dt(y,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let u=this.type;this.render=function(M,E,k){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;let x=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(yi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ie=u!==si&&this.type===si,R=u===si&&this.type!==si;for(let I=0,W=M.length;I<W;I++){let X=M[I],$=X.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let j=$.getFrameExtents();if(s.multiply(j),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,$.mapSize.y=r.y)),$.map===null||ie===!0||R===!0){let te=this.type!==si?{minFilter:rt,magFilter:rt}:{};$.map!==null&&$.map.dispose(),$.map=new $t(s.x,s.y,te),$.map.texture.name=X.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let J=$.getViewportCount();for(let te=0;te<J;te++){let he=$.getViewport(te);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),G.viewport(o),$.updateMatrices(X,te),i=$.getFrustum(),A(E,k,$.camera,X,this.type)}$.isPointLightShadow!==!0&&this.type===si&&w($,k),$.needsUpdate=!1}u=this.type,d.needsUpdate=!1,n.setRenderTarget(x,T,D)};function w(M,E){let k=e.update(g);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $t(s.x,s.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,k,p,g,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,k,m,g,null)}function _(M,E,k,x){let T=null,D=k.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=k.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=T.uuid,ie=E.uuid,R=c[G];R===void 0&&(R={},c[G]=R);let I=R[ie];I===void 0&&(I=T.clone(),R[ie]=I,E.addEventListener("dispose",C)),T=I}if(T.visible=E.visible,T.wireframe=E.wireframe,x===si?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:f[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=n.properties.get(T);G.light=k}return T}function A(M,E,k,x,T){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===si)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld);let ie=e.update(M),R=M.material;if(Array.isArray(R)){let I=ie.groups;for(let W=0,X=I.length;W<X;W++){let $=I[W],j=R[$.materialIndex];if(j&&j.visible){let J=_(M,j,x,T);M.onBeforeShadow(n,M,E,k,ie,J,$),n.renderBufferDirect(k,null,ie,J,M,$),M.onAfterShadow(n,M,E,k,ie,J,$)}}}else if(R.visible){let I=_(M,R,x,T);M.onBeforeShadow(n,M,E,k,ie,I,null),n.renderBufferDirect(k,null,ie,I,M,null),M.onAfterShadow(n,M,E,k,ie,I,null)}}let G=M.children;for(let ie=0,R=G.length;ie<R;ie++)A(G[ie],E,k,x,T)}function C(M){M.target.removeEventListener("dispose",C);for(let k in c){let x=c[k],T=M.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}function Lp(n,e,t){let i=t.isWebGL2;function s(){let z=!1,re=new lt,ae=null,Se=new lt(0,0,0,0);return{setMask:function(xe){ae!==xe&&!z&&(n.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){z=xe},setClear:function(xe,Ye,Ke,ut,wt){wt===!0&&(xe*=ut,Ye*=ut,Ke*=ut),re.set(xe,Ye,Ke,ut),Se.equals(re)===!1&&(n.clearColor(xe,Ye,Ke,ut),Se.copy(re))},reset:function(){z=!1,ae=null,Se.set(-1,0,0,0)}}}function r(){let z=!1,re=null,ae=null,Se=null;return{setTest:function(xe){xe?ke(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(xe){re!==xe&&!z&&(n.depthMask(xe),re=xe)},setFunc:function(xe){if(ae!==xe){switch(xe){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=xe}},setLocked:function(xe){z=xe},setClear:function(xe){Se!==xe&&(n.clearDepth(xe),Se=xe)},reset:function(){z=!1,re=null,ae=null,Se=null}}}function o(){let z=!1,re=null,ae=null,Se=null,xe=null,Ye=null,Ke=null,ut=null,wt=null;return{setTest:function(Je){z||(Je?ke(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(Je){re!==Je&&!z&&(n.stencilMask(Je),re=Je)},setFunc:function(Je,bt,Yt){(ae!==Je||Se!==bt||xe!==Yt)&&(n.stencilFunc(Je,bt,Yt),ae=Je,Se=bt,xe=Yt)},setOp:function(Je,bt,Yt){(Ye!==Je||Ke!==bt||ut!==Yt)&&(n.stencilOp(Je,bt,Yt),Ye=Je,Ke=bt,ut=Yt)},setLocked:function(Je){z=Je},setClear:function(Je){wt!==Je&&(n.clearStencil(Je),wt=Je)},reset:function(){z=!1,re=null,ae=null,Se=null,xe=null,Ye=null,Ke=null,ut=null,wt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap,p={},m={},y=new WeakMap,g=[],d=null,u=!1,w=null,_=null,A=null,C=null,M=null,E=null,k=null,x=new Ge(0,0,0),T=0,D=!1,G=null,ie=null,R=null,I=null,W=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=j>=2);let te=null,he={},V=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),le=new lt().fromArray(V),ye=new lt().fromArray(Z);function ge(z,re,ae,Se){let xe=new Uint8Array(4),Ye=n.createTexture();n.bindTexture(z,Ye),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<ae;Ke++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(re,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(re+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Ye}let Ce={};Ce[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ce[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ke(n.DEPTH_TEST),l.setFunc(ys),Ie(!1),S(La),ke(n.CULL_FACE),fe(yi);function ke(z){p[z]!==!0&&(n.enable(z),p[z]=!0)}function Me(z){p[z]!==!1&&(n.disable(z),p[z]=!1)}function We(z,re){return m[z]!==re?(n.bindFramebuffer(z,re),m[z]=re,i&&(z===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=re),z===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=re)),!0):!1}function U(z,re){let ae=g,Se=!1;if(z)if(ae=y.get(re),ae===void 0&&(ae=[],y.set(re,ae)),z.isWebGLMultipleRenderTargets){let xe=z.texture;if(ae.length!==xe.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ye=0,Ke=xe.length;Ye<Ke;Ye++)ae[Ye]=n.COLOR_ATTACHMENT0+Ye;ae.length=xe.length,Se=!0}}else ae[0]!==n.COLOR_ATTACHMENT0&&(ae[0]=n.COLOR_ATTACHMENT0,Se=!0);else ae[0]!==n.BACK&&(ae[0]=n.BACK,Se=!0);Se&&(t.isWebGL2?n.drawBuffers(ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ae))}function xt(z){return d!==z?(n.useProgram(z),d=z,!0):!1}let ve={[Pi]:n.FUNC_ADD,[Zl]:n.FUNC_SUBTRACT,[Yl]:n.FUNC_REVERSE_SUBTRACT};if(i)ve[Na]=n.MIN,ve[Oa]=n.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(ve[Na]=z.MIN_EXT,ve[Oa]=z.MAX_EXT)}let Ae={[Kl]:n.ZERO,[Jl]:n.ONE,[Ql]:n.SRC_COLOR,[Ir]:n.SRC_ALPHA,[rc]:n.SRC_ALPHA_SATURATE,[nc]:n.DST_COLOR,[tc]:n.DST_ALPHA,[ec]:n.ONE_MINUS_SRC_COLOR,[Dr]:n.ONE_MINUS_SRC_ALPHA,[sc]:n.ONE_MINUS_DST_COLOR,[ic]:n.ONE_MINUS_DST_ALPHA,[ac]:n.CONSTANT_COLOR,[oc]:n.ONE_MINUS_CONSTANT_COLOR,[lc]:n.CONSTANT_ALPHA,[cc]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(z,re,ae,Se,xe,Ye,Ke,ut,wt,Je){if(z===yi){u===!0&&(Me(n.BLEND),u=!1);return}if(u===!1&&(ke(n.BLEND),u=!0),z!==ql){if(z!==w||Je!==D){if((_!==Pi||M!==Pi)&&(n.blendEquation(n.FUNC_ADD),_=Pi,M=Pi),Je)switch(z){case dn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.ONE,n.ONE);break;case Da:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ua:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Da:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ua:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,C=null,E=null,k=null,x.set(0,0,0),T=0,w=z,D=Je}return}xe=xe||re,Ye=Ye||ae,Ke=Ke||Se,(re!==_||xe!==M)&&(n.blendEquationSeparate(ve[re],ve[xe]),_=re,M=xe),(ae!==A||Se!==C||Ye!==E||Ke!==k)&&(n.blendFuncSeparate(Ae[ae],Ae[Se],Ae[Ye],Ae[Ke]),A=ae,C=Se,E=Ye,k=Ke),(ut.equals(x)===!1||wt!==T)&&(n.blendColor(ut.r,ut.g,ut.b,wt),x.copy(ut),T=wt),w=z,D=!1}function tt(z,re){z.side===Gt?Me(n.CULL_FACE):ke(n.CULL_FACE);let ae=z.side===Ct;re&&(ae=!ae),Ie(ae),z.blending===dn&&z.transparent===!1?fe(yi):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Se=z.stencilWrite;c.setTest(Se),Se&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(z){G!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),G=z)}function S(z){z!==jl?(ke(n.CULL_FACE),z!==ie&&(z===La?n.cullFace(n.BACK):z===$l?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),ie=z}function v(z){z!==R&&($&&n.lineWidth(z),R=z)}function O(z,re,ae){z?(ke(n.POLYGON_OFFSET_FILL),(I!==re||W!==ae)&&(n.polygonOffset(re,ae),I=re,W=ae)):Me(n.POLYGON_OFFSET_FILL)}function Q(z){z?ke(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function K(z){z===void 0&&(z=n.TEXTURE0+X-1),te!==z&&(n.activeTexture(z),te=z)}function ee(z,re,ae){ae===void 0&&(te===null?ae=n.TEXTURE0+X-1:ae=te);let Se=he[ae];Se===void 0&&(Se={type:void 0,texture:void 0},he[ae]=Se),(Se.type!==z||Se.texture!==re)&&(te!==ae&&(n.activeTexture(ae),te=ae),n.bindTexture(z,re||Ce[z]),Se.type=z,Se.texture=re)}function pe(){let z=he[te];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(z){le.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),le.copy(z))}function je(z){ye.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function nt(z,re){let ae=f.get(re);ae===void 0&&(ae=new WeakMap,f.set(re,ae));let Se=ae.get(z);Se===void 0&&(Se=n.getUniformBlockIndex(re,z.name),ae.set(z,Se))}function Ne(z,re){let Se=f.get(re).get(z);h.get(re)!==Se&&(n.uniformBlockBinding(re,Se,z.__bindingPointIndex),h.set(re,Se))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},te=null,he={},m={},y=new WeakMap,g=[],d=null,u=!1,w=null,_=null,A=null,C=null,M=null,E=null,k=null,x=new Ge(0,0,0),T=0,D=!1,G=null,ie=null,R=null,I=null,W=null,le.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ke,disable:Me,bindFramebuffer:We,drawBuffers:U,useProgram:xt,setBlending:fe,setMaterial:tt,setFlipSided:Ie,setCullFace:S,setLineWidth:v,setPolygonOffset:O,setScissorTest:Q,activeTexture:K,bindTexture:ee,unbindTexture:pe,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:_e,texImage3D:de,updateUBOMapping:nt,uniformBlockBinding:Ne,texStorage2D:He,texStorage3D:Ee,texSubImage2D:be,texSubImage3D:De,compressedTexSubImage2D:Y,compressedTexSubImage3D:Xe,scissor:Pe,viewport:je,reset:ne}}function Ip(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(S,v){return m?new OffscreenCanvas(S,v):Ss("canvas")}function g(S,v,O,Q){let K=1;if((S.width>Q||S.height>Q)&&(K=Q/Math.max(S.width,S.height)),K<1||v===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap){let ee=v?Vr:Math.floor,pe=ee(K*S.width),oe=ee(K*S.height);f===void 0&&(f=y(pe,oe));let ue=O?y(pe,oe):f;return ue.width=pe,ue.height=oe,ue.getContext("2d").drawImage(S,0,0,pe,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+pe+"x"+oe+")."),ue}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function d(S){return _o(S.width)&&_o(S.height)}function u(S){return a?!1:S.wrapS!==jt||S.wrapT!==jt||S.minFilter!==rt&&S.minFilter!==St}function w(S,v){return S.generateMipmaps&&v&&S.minFilter!==rt&&S.minFilter!==St}function _(S){n.generateMipmap(S)}function A(S,v,O,Q,K=!1){if(a===!1)return v;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ee=v;if(v===n.RED&&(O===n.FLOAT&&(ee=n.R32F),O===n.HALF_FLOAT&&(ee=n.R16F),O===n.UNSIGNED_BYTE&&(ee=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(ee=n.R8UI),O===n.UNSIGNED_SHORT&&(ee=n.R16UI),O===n.UNSIGNED_INT&&(ee=n.R32UI),O===n.BYTE&&(ee=n.R8I),O===n.SHORT&&(ee=n.R16I),O===n.INT&&(ee=n.R32I)),v===n.RG&&(O===n.FLOAT&&(ee=n.RG32F),O===n.HALF_FLOAT&&(ee=n.RG16F),O===n.UNSIGNED_BYTE&&(ee=n.RG8)),v===n.RGBA){let pe=K?xs:qe.getTransfer(Q);O===n.FLOAT&&(ee=n.RGBA32F),O===n.HALF_FLOAT&&(ee=n.RGBA16F),O===n.UNSIGNED_BYTE&&(ee=pe===Qe?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function C(S,v,O){return w(S,O)===!0||S.isFramebufferTexture&&S.minFilter!==rt&&S.minFilter!==St?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function M(S){return S===rt||S===Fa||S===nr?n.NEAREST:n.LINEAR}function E(S){let v=S.target;v.removeEventListener("dispose",E),x(v),v.isVideoTexture&&h.delete(v)}function k(S){let v=S.target;v.removeEventListener("dispose",k),D(v)}function x(S){let v=i.get(S);if(v.__webglInit===void 0)return;let O=S.source,Q=p.get(O);if(Q){let K=Q[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(S),Object.keys(Q).length===0&&p.delete(O)}i.remove(S)}function T(S){let v=i.get(S);n.deleteTexture(v.__webglTexture);let O=S.source,Q=p.get(O);delete Q[v.__cacheKey],o.memory.textures--}function D(S){let v=S.texture,O=i.get(S),Q=i.get(v);if(Q.__webglTexture!==void 0&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(O.__webglFramebuffer[K]))for(let ee=0;ee<O.__webglFramebuffer[K].length;ee++)n.deleteFramebuffer(O.__webglFramebuffer[K][ee]);else n.deleteFramebuffer(O.__webglFramebuffer[K]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[K])}else{if(Array.isArray(O.__webglFramebuffer))for(let K=0;K<O.__webglFramebuffer.length;K++)n.deleteFramebuffer(O.__webglFramebuffer[K]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let K=0;K<O.__webglColorRenderbuffer.length;K++)O.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[K]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let K=0,ee=v.length;K<ee;K++){let pe=i.get(v[K]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(v[K])}i.remove(v),i.remove(S)}let G=0;function ie(){G=0}function R(){let S=G;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),G+=1,S}function I(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function W(S,v){let O=i.get(S);if(S.isVideoTexture&&tt(S),S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){let Q=S.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(O,S,v);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function X(S,v){let O=i.get(S);if(S.version>0&&O.__version!==S.version){le(O,S,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function $(S,v){let O=i.get(S);if(S.version>0&&O.__version!==S.version){le(O,S,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function j(S,v){let O=i.get(S);if(S.version>0&&O.__version!==S.version){ye(O,S,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let J={[Or]:n.REPEAT,[jt]:n.CLAMP_TO_EDGE,[Fr]:n.MIRRORED_REPEAT},te={[rt]:n.NEAREST,[Fa]:n.NEAREST_MIPMAP_NEAREST,[nr]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Tc]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},he={[Oc]:n.NEVER,[Gc]:n.ALWAYS,[Fc]:n.LESS,[fl]:n.LEQUAL,[Bc]:n.EQUAL,[Wc]:n.GEQUAL,[Hc]:n.GREATER,[Vc]:n.NOTEQUAL};function V(S,v,O){if(O?(n.texParameteri(S,n.TEXTURE_WRAP_S,J[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,J[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,J[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,te[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,te[v.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==jt||v.wrapT!==jt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,M(v.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,M(v.minFilter)),v.minFilter!==rt&&v.minFilter!==St&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===rt||v.minFilter!==nr&&v.minFilter!==Ni||v.type===gi&&e.has("OES_texture_float_linear")===!1||a===!1&&v.type===Pn&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(S,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function Z(S,v){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",E));let Q=v.source,K=p.get(Q);K===void 0&&(K={},p.set(Q,K));let ee=I(v);if(ee!==S.__cacheKey){K[ee]===void 0&&(K[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[ee].usedTimes++;let pe=K[S.__cacheKey];pe!==void 0&&(K[S.__cacheKey].usedTimes--,pe.usedTimes===0&&T(v)),S.__cacheKey=ee,S.__webglTexture=K[ee].texture}return O}function le(S,v,O){let Q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=n.TEXTURE_3D);let K=Z(S,v),ee=v.source;t.bindTexture(Q,S.__webglTexture,n.TEXTURE0+O);let pe=i.get(ee);if(ee.version!==pe.__version||K===!0){t.activeTexture(n.TEXTURE0+O);let oe=qe.getPrimaries(qe.workingColorSpace),ue=v.colorSpace===zt?null:qe.getPrimaries(v.colorSpace),be=v.colorSpace===zt||oe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let De=u(v)&&d(v.image)===!1,Y=g(v.image,De,!1,s.maxTextureSize);Y=Ie(v,Y);let Xe=d(Y)||a,He=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type),_e=A(v.internalFormat,He,Ee,v.colorSpace,v.isVideoTexture);V(Q,v,Xe);let de,Pe=v.mipmaps,je=a&&v.isVideoTexture!==!0&&_e!==ul,nt=pe.__version===void 0||K===!0,Ne=C(v,Y,Xe);if(v.isDepthTexture)_e=n.DEPTH_COMPONENT,a?v.type===gi?_e=n.DEPTH_COMPONENT32F:v.type===mi?_e=n.DEPTH_COMPONENT24:v.type===Ii?_e=n.DEPTH24_STENCIL8:_e=n.DEPTH_COMPONENT16:v.type===gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Di&&_e===n.DEPTH_COMPONENT&&v.type!==ga&&v.type!==mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=mi,Ee=r.convert(v.type)),v.format===yn&&_e===n.DEPTH_COMPONENT&&(_e=n.DEPTH_STENCIL,v.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Ii,Ee=r.convert(v.type))),nt&&(je?t.texStorage2D(n.TEXTURE_2D,1,_e,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,_e,Y.width,Y.height,0,He,Ee,null));else if(v.isDataTexture)if(Pe.length>0&&Xe){je&&nt&&t.texStorage2D(n.TEXTURE_2D,Ne,_e,Pe[0].width,Pe[0].height);for(let ne=0,z=Pe.length;ne<z;ne++)de=Pe[ne],je?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,He,Ee,de.data):t.texImage2D(n.TEXTURE_2D,ne,_e,de.width,de.height,0,He,Ee,de.data);v.generateMipmaps=!1}else je?(nt&&t.texStorage2D(n.TEXTURE_2D,Ne,_e,Y.width,Y.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,He,Ee,Y.data)):t.texImage2D(n.TEXTURE_2D,0,_e,Y.width,Y.height,0,He,Ee,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){je&&nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,_e,Pe[0].width,Pe[0].height,Y.depth);for(let ne=0,z=Pe.length;ne<z;ne++)de=Pe[ne],v.format!==At?He!==null?je?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Y.depth,He,de.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,_e,de.width,de.height,Y.depth,0,de.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Y.depth,He,Ee,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,_e,de.width,de.height,Y.depth,0,He,Ee,de.data)}else{je&&nt&&t.texStorage2D(n.TEXTURE_2D,Ne,_e,Pe[0].width,Pe[0].height);for(let ne=0,z=Pe.length;ne<z;ne++)de=Pe[ne],v.format!==At?He!==null?je?t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,He,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,_e,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,He,Ee,de.data):t.texImage2D(n.TEXTURE_2D,ne,_e,de.width,de.height,0,He,Ee,de.data)}else if(v.isDataArrayTexture)je?(nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,_e,Y.width,Y.height,Y.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,He,Ee,Y.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,Y.width,Y.height,Y.depth,0,He,Ee,Y.data);else if(v.isData3DTexture)je?(nt&&t.texStorage3D(n.TEXTURE_3D,Ne,_e,Y.width,Y.height,Y.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,He,Ee,Y.data)):t.texImage3D(n.TEXTURE_3D,0,_e,Y.width,Y.height,Y.depth,0,He,Ee,Y.data);else if(v.isFramebufferTexture){if(nt)if(je)t.texStorage2D(n.TEXTURE_2D,Ne,_e,Y.width,Y.height);else{let ne=Y.width,z=Y.height;for(let re=0;re<Ne;re++)t.texImage2D(n.TEXTURE_2D,re,_e,ne,z,0,He,Ee,null),ne>>=1,z>>=1}}else if(Pe.length>0&&Xe){je&&nt&&t.texStorage2D(n.TEXTURE_2D,Ne,_e,Pe[0].width,Pe[0].height);for(let ne=0,z=Pe.length;ne<z;ne++)de=Pe[ne],je?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,He,Ee,de):t.texImage2D(n.TEXTURE_2D,ne,_e,He,Ee,de);v.generateMipmaps=!1}else je?(nt&&t.texStorage2D(n.TEXTURE_2D,Ne,_e,Y.width,Y.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,Ee,Y)):t.texImage2D(n.TEXTURE_2D,0,_e,He,Ee,Y);w(v,Xe)&&_(Q),pe.__version=ee.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function ye(S,v,O){if(v.image.length!==6)return;let Q=Z(S,v),K=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+O);let ee=i.get(K);if(K.version!==ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);let pe=qe.getPrimaries(qe.workingColorSpace),oe=v.colorSpace===zt?null:qe.getPrimaries(v.colorSpace),ue=v.colorSpace===zt||pe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,De=v.image[0]&&v.image[0].isDataTexture,Y=[];for(let ne=0;ne<6;ne++)!be&&!De?Y[ne]=g(v.image[ne],!1,!0,s.maxCubemapSize):Y[ne]=De?v.image[ne].image:v.image[ne],Y[ne]=Ie(v,Y[ne]);let Xe=Y[0],He=d(Xe)||a,Ee=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),de=A(v.internalFormat,Ee,_e,v.colorSpace),Pe=a&&v.isVideoTexture!==!0,je=ee.__version===void 0||Q===!0,nt=C(v,Xe,He);V(n.TEXTURE_CUBE_MAP,v,He);let Ne;if(be){Pe&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,de,Xe.width,Xe.height);for(let ne=0;ne<6;ne++){Ne=Y[ne].mipmaps;for(let z=0;z<Ne.length;z++){let re=Ne[z];v.format!==At?Ee!==null?Pe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z,0,0,re.width,re.height,Ee,re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z,de,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z,0,0,re.width,re.height,Ee,_e,re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z,de,re.width,re.height,0,Ee,_e,re.data)}}}else{Ne=v.mipmaps,Pe&&je&&(Ne.length>0&&nt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,de,Y[0].width,Y[0].height));for(let ne=0;ne<6;ne++)if(De){Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Y[ne].width,Y[ne].height,Ee,_e,Y[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,de,Y[ne].width,Y[ne].height,0,Ee,_e,Y[ne].data);for(let z=0;z<Ne.length;z++){let ae=Ne[z].image[ne].image;Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z+1,0,0,ae.width,ae.height,Ee,_e,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z+1,de,ae.width,ae.height,0,Ee,_e,ae.data)}}else{Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee,_e,Y[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,de,Ee,_e,Y[ne]);for(let z=0;z<Ne.length;z++){let re=Ne[z];Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z+1,0,0,Ee,_e,re.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,z+1,de,Ee,_e,re.image[ne])}}}w(v,He)&&_(n.TEXTURE_CUBE_MAP),ee.__version=K.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function ge(S,v,O,Q,K,ee){let pe=r.convert(O.format,O.colorSpace),oe=r.convert(O.type),ue=A(O.internalFormat,pe,oe,O.colorSpace);if(!i.get(v).__hasExternalTextures){let De=Math.max(1,v.width>>ee),Y=Math.max(1,v.height>>ee);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,ee,ue,De,Y,v.depth,0,pe,oe,null):t.texImage2D(K,ee,ue,De,Y,0,pe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),fe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,K,i.get(O).__webglTexture,0,Ae(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,K,i.get(O).__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(S,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let Q=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(O||fe(v)){let K=v.depthTexture;K&&K.isDepthTexture&&(K.type===gi?Q=n.DEPTH_COMPONENT32F:K.type===mi&&(Q=n.DEPTH_COMPONENT24));let ee=Ae(v);fe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,Q,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,Q,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){let Q=Ae(v);O&&fe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,n.DEPTH24_STENCIL8,v.width,v.height):fe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let Q=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let K=0;K<Q.length;K++){let ee=Q[K],pe=r.convert(ee.format,ee.colorSpace),oe=r.convert(ee.type),ue=A(ee.internalFormat,pe,oe,ee.colorSpace),be=Ae(v);O&&fe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ue,v.width,v.height):fe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ue,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let Q=i.get(v.depthTexture).__webglTexture,K=Ae(v);if(v.depthTexture.format===Di)fe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(v.depthTexture.format===yn)fe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Me(S){let v=i.get(S),O=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ke(v.__webglFramebuffer,S)}else if(O){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]=n.createRenderbuffer(),Ce(v.__webglDepthbuffer[Q],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),Ce(v.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(S,v,O){let Q=i.get(S);v!==void 0&&ge(Q.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Me(S)}function U(S){let v=S.texture,O=i.get(S),Q=i.get(v);S.addEventListener("dispose",k),S.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=v.version,o.memory.textures++);let K=S.isWebGLCubeRenderTarget===!0,ee=S.isWebGLMultipleRenderTargets===!0,pe=d(S)||a;if(K){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let ue=0;ue<v.mipmaps.length;ue++)O.__webglFramebuffer[oe][ue]=n.createFramebuffer()}else O.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)O.__webglFramebuffer[oe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ee)if(s.drawBuffers){let oe=S.texture;for(let ue=0,be=oe.length;ue<be;ue++){let De=i.get(oe[ue]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&fe(S)===!1){let oe=ee?v:[v];O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<oe.length;ue++){let be=oe[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let De=r.convert(be.format,be.colorSpace),Y=r.convert(be.type),Xe=A(be.internalFormat,De,Y,be.colorSpace,S.isXRRenderTarget===!0),He=Ae(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Xe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),V(n.TEXTURE_CUBE_MAP,v,pe);for(let oe=0;oe<6;oe++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)ge(O.__webglFramebuffer[oe][ue],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ge(O.__webglFramebuffer[oe],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(v,pe)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let oe=S.texture;for(let ue=0,be=oe.length;ue<be;ue++){let De=oe[ue],Y=i.get(De);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture),V(n.TEXTURE_2D,De,pe),ge(O.__webglFramebuffer,S,De,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),w(De,pe)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?oe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,Q.__webglTexture),V(oe,v,pe),a&&v.mipmaps&&v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)ge(O.__webglFramebuffer[ue],S,v,n.COLOR_ATTACHMENT0,oe,ue);else ge(O.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,oe,0);w(v,pe)&&_(oe),t.unbindTexture()}S.depthBuffer&&Me(S)}function xt(S){let v=d(S)||a,O=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let Q=0,K=O.length;Q<K;Q++){let ee=O[Q];if(w(ee,v)){let pe=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,oe=i.get(ee).__webglTexture;t.bindTexture(pe,oe),_(pe),t.unbindTexture()}}}function ve(S){if(a&&S.samples>0&&fe(S)===!1){let v=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],O=S.width,Q=S.height,K=n.COLOR_BUFFER_BIT,ee=[],pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(S),ue=S.isWebGLMultipleRenderTargets===!0;if(ue)for(let be=0;be<v.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let be=0;be<v.length;be++){ee.push(n.COLOR_ATTACHMENT0+be),S.depthBuffer&&ee.push(pe);let De=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(De===!1&&(S.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),ue&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[be]),De===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pe])),ue){let Y=i.get(v[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,O,Q,0,0,O,Q,K,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<v.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,oe.__webglColorRenderbuffer[be]);let De=i.get(v[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function Ae(S){return Math.min(s.maxSamples,S.samples)}function fe(S){let v=i.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function tt(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function Ie(S,v){let O=S.colorSpace,Q=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Br||O!==li&&O!==zt&&(qe.getTransfer(O)===Qe?a===!1?e.has("EXT_sRGB")===!0&&Q===At?(S.format=Br,S.minFilter=St,S.generateMipmaps=!1):v=Ts.sRGBToLinear(v):(Q!==At||K!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}this.allocateTextureUnit=R,this.resetTextureUnits=ie,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=We,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=fe}function Dp(n,e,t){let i=t.isWebGL2;function s(r,o=zt){let a,l=qe.getTransfer(o);if(r===vi)return n.UNSIGNED_BYTE;if(r===al)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Ec)return n.BYTE;if(r===Ac)return n.SHORT;if(r===ga)return n.UNSIGNED_SHORT;if(r===rl)return n.INT;if(r===mi)return n.UNSIGNED_INT;if(r===gi)return n.FLOAT;if(r===Pn)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===zc)return n.ALPHA;if(r===At)return n.RGBA;if(r===Cc)return n.LUMINANCE;if(r===Rc)return n.LUMINANCE_ALPHA;if(r===Di)return n.DEPTH_COMPONENT;if(r===yn)return n.DEPTH_STENCIL;if(r===Br)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kc)return n.RED;if(r===ll)return n.RED_INTEGER;if(r===Pc)return n.RG;if(r===cl)return n.RG_INTEGER;if(r===hl)return n.RGBA_INTEGER;if(r===sr||r===rr||r===ar||r===or)if(l===Qe)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===sr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===sr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===rr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ar)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===or)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ba||r===Ha||r===Va||r===Wa)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ba)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ha)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Va)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ul)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ga||r===ja)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ga)return l===Qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ja)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===$a||r===Xa||r===qa||r===Za||r===Ya||r===Ka||r===Ja||r===Qa||r===eo||r===to||r===io||r===no||r===so||r===ro)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===$a)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xa)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qa)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Za)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ya)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ka)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ja)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qa)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===eo)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===to)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===io)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===no)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===so)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ro)return l===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lr||r===ao||r===oo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===lr)return l===Qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ao)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===oo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lc||r===lo||r===co||r===ho)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===lr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===lo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===co)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ho)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ia=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},un=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let d=t.getJointPose(g,i),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},na=class extends wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,y=null,g=t.getContextAttributes(),d=null,u=null,w=[],_=[],A=new Ve,C=null,M=new It;M.layers.enable(1),M.viewport=new lt;let E=new It;E.layers.enable(2),E.viewport=new lt;let k=[M,E],x=new ia;x.layers.enable(1),x.layers.enable(2);let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=w[V];return Z===void 0&&(Z=new kn,w[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=w[V];return Z===void 0&&(Z=new kn,w[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=w[V];return Z===void 0&&(Z=new kn,w[V]=Z),Z.getHandSpace()};function G(V){let Z=_.indexOf(V.inputSource);if(Z===-1)return;let le=w[Z];le!==void 0&&(le.update(V.inputSource,V.frame,c||o),le.dispatchEvent({type:V.type,data:V.inputSource}))}function ie(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",R);for(let V=0;V<w.length;V++){let Z=_[V];Z!==null&&(_[V]=null,w[V].disconnect(Z))}T=null,D=null,e.setRenderTarget(d),m=null,p=null,f=null,s=null,u=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",R),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new $t(m.framebufferWidth,m.framebufferHeight,{format:At,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,le=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=g.stencil?yn:Di,le=g.stencil?Ii:mi);let ge={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(ge),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),u=new $t(p.textureWidth,p.textureHeight,{format:At,type:vi,depthTexture:new Ns(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Ce=e.properties.get(u);Ce.__ignoreDepthValues=p.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(V){for(let Z=0;Z<V.removed.length;Z++){let le=V.removed[Z],ye=_.indexOf(le);ye>=0&&(_[ye]=null,w[ye].disconnect(le))}for(let Z=0;Z<V.added.length;Z++){let le=V.added[Z],ye=_.indexOf(le);if(ye===-1){for(let Ce=0;Ce<w.length;Ce++)if(Ce>=_.length){_.push(le),ye=Ce;break}else if(_[Ce]===null){_[Ce]=le,ye=Ce;break}if(ye===-1)break}let ge=w[ye];ge&&ge.connect(le)}}let I=new B,W=new B;function X(V,Z,le){I.setFromMatrixPosition(Z.matrixWorld),W.setFromMatrixPosition(le.matrixWorld);let ye=I.distanceTo(W),ge=Z.projectionMatrix.elements,Ce=le.projectionMatrix.elements,ke=ge[14]/(ge[10]-1),Me=ge[14]/(ge[10]+1),We=(ge[9]+1)/ge[5],U=(ge[9]-1)/ge[5],xt=(ge[8]-1)/ge[0],ve=(Ce[8]+1)/Ce[0],Ae=ke*xt,fe=ke*ve,tt=ye/(-xt+ve),Ie=tt*-xt;Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ie),V.translateZ(tt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let S=ke+tt,v=Me+tt,O=Ae-Ie,Q=fe+(ye-Ie),K=We*Me/v*S,ee=U*Me/v*S;V.projectionMatrix.makePerspective(O,Q,K,ee,S,v),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function $(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;x.near=E.near=M.near=V.near,x.far=E.far=M.far=V.far,(T!==x.near||D!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,D=x.far);let Z=V.parent,le=x.cameras;$(x,Z);for(let ye=0;ye<le.length;ye++)$(le[ye],Z);le.length===2?X(x,M,E):x.projectionMatrix.copy(M.projectionMatrix),j(V,x,Z)};function j(V,Z,le){le===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Hr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)};let J=null;function te(V,Z){if(h=Z.getViewerPose(c||o),y=Z,h!==null){let le=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ye=!1;le.length!==x.cameras.length&&(x.cameras.length=0,ye=!0);for(let ge=0;ge<le.length;ge++){let Ce=le[ge],ke=null;if(m!==null)ke=m.getViewport(Ce);else{let We=f.getViewSubImage(p,Ce);ke=We.viewport,ge===0&&(e.setRenderTargetTextures(u,We.colorTexture,p.ignoreDepthValues?void 0:We.depthStencilTexture),e.setRenderTarget(u))}let Me=k[ge];Me===void 0&&(Me=new It,Me.layers.enable(ge),Me.viewport=new lt,k[ge]=Me),Me.matrix.fromArray(Ce.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ce.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ke.x,ke.y,ke.width,ke.height),ge===0&&(x.matrix.copy(Me.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ye===!0&&x.cameras.push(Me)}}for(let le=0;le<w.length;le++){let ye=_[le],ge=w[le];ye!==null&&ge!==void 0&&ge.update(ye,Z,c||o)}J&&J(V,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),y=null}let he=new yl;he.setAnimationLoop(te),this.setAnimationLoop=function(V){J=V},this.dispose=function(){}}};function Np(n,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function i(d,u){u.color.getRGB(d.fogColor.value,gl(n)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,w,_,A){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,A)):u.isMeshMatcapMaterial?(r(d,u),y(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,w,_):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Ct&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Ct&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let w=e.get(u).envMap;if(w&&(d.envMap.value=w,d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap){d.lightMap.value=u.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=u.lightMapIntensity*_,t(u.lightMap,d.lightMapTransform)}u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,w,_){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*w,d.scale.value=_*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),e.get(u).envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,w){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ct&&d.clearcoatNormalScale.value.negate())),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){let w=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Op(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,_){let A=_.program;i.uniformBlockBinding(w,A)}function c(w,_){let A=s[w.id];A===void 0&&(y(w),A=h(w),s[w.id]=A,w.addEventListener("dispose",d));let C=_.program;i.updateUBOMapping(w,C);let M=e.render.frame;r[w.id]!==M&&(p(w),r[w.id]=M)}function h(w){let _=f();w.__bindingPointIndex=_;let A=n.createBuffer(),C=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,C,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,A),A}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let _=s[w.id],A=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,E=A.length;M<E;M++){let k=Array.isArray(A[M])?A[M]:[A[M]];for(let x=0,T=k.length;x<T;x++){let D=k[x];if(m(D,M,x,C)===!0){let G=D.__offset,ie=Array.isArray(D.value)?D.value:[D.value],R=0;for(let I=0;I<ie.length;I++){let W=ie[I],X=g(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,G+R,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,_,A,C){let M=w.value,E=_+"_"+A;if(C[E]===void 0)return typeof M=="number"||typeof M=="boolean"?C[E]=M:C[E]=M.clone(),!0;{let k=C[E];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return C[E]=M,!0}else if(k.equals(M)===!1)return k.copy(M),!0}return!1}function y(w){let _=w.uniforms,A=0,C=16;for(let E=0,k=_.length;E<k;E++){let x=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,D=x.length;T<D;T++){let G=x[T],ie=Array.isArray(G.value)?G.value:[G.value];for(let R=0,I=ie.length;R<I;R++){let W=ie[R],X=g(W),$=A%C;$!==0&&C-$<X.boundary&&(A+=C-$),G.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=A,A+=X.storage}}}let M=A%C;return M>0&&(A+=C-M),w.__size=A,w.__cache={},this}function g(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function d(w){let _=w.target;_.removeEventListener("dispose",d);let A=o.indexOf(_.__bindingPointIndex);o.splice(A,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Un=class{constructor(e={}){let{canvas:t=$c(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,u=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;let _=this,A=!1,C=0,M=0,E=null,k=-1,x=null,T=new lt,D=new lt,G=null,ie=new Ge(0),R=0,I=t.width,W=t.height,X=1,$=null,j=null,J=new lt(0,0,I,W),te=new lt(0,0,I,W),he=!1,V=new Ds,Z=!1,le=!1,ye=null,ge=new _t,Ce=new Ve,ke=new B,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function We(){return E===null?X:1}let U=i;function xt(b,P){for(let F=0;F<b.length;F++){let H=b[F],N=t.getContext(H,P);if(N!==null)return N}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ma}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",re,!1),U===null){let P=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&P.shift(),U=xt(P,b),U===null)throw xt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ve,Ae,fe,tt,Ie,S,v,O,Q,K,ee,pe,oe,ue,be,De,Y,Xe,He,Ee,_e,de,Pe,je;function nt(){ve=new nf(U),Ae=new Yd(U,ve,e),ve.init(Ae),de=new Dp(U,ve,Ae),fe=new Lp(U,ve,Ae),tt=new af(U),Ie=new wp,S=new Ip(U,ve,fe,Ie,Ae,de,tt),v=new Jd(_),O=new tf(_),Q=new fh(U,Ae),Pe=new qd(U,ve,Q,Ae),K=new sf(U,Q,tt,Pe),ee=new hf(U,K,Q,tt),He=new cf(U,Ae,S),De=new Kd(Ie),pe=new xp(_,v,O,ve,Ae,Pe,De),oe=new Np(_,Ie),ue=new Mp,be=new Cp(ve,Ae),Xe=new Xd(_,v,O,fe,ee,p,l),Y=new Pp(_,ee,Ae),je=new Op(U,tt,Ae,fe),Ee=new Zd(U,ve,tt,Ae),_e=new rf(U,ve,tt,Ae),tt.programs=pe.programs,_.capabilities=Ae,_.extensions=ve,_.properties=Ie,_.renderLists=ue,_.shadowMap=Y,_.state=fe,_.info=tt}nt();let Ne=new na(_,U);this.xr=Ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(I,W,!1))},this.getSize=function(b){return b.set(I,W)},this.setSize=function(b,P,F=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=b,W=P,t.width=Math.floor(b*X),t.height=Math.floor(P*X),F===!0&&(t.style.width=b+"px",t.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(I*X,W*X).floor()},this.setDrawingBufferSize=function(b,P,F){I=b,W=P,X=F,t.width=Math.floor(b*F),t.height=Math.floor(P*F),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,P,F,H){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,P,F,H),fe.viewport(T.copy(J).multiplyScalar(X).floor())},this.getScissor=function(b){return b.copy(te)},this.setScissor=function(b,P,F,H){b.isVector4?te.set(b.x,b.y,b.z,b.w):te.set(b,P,F,H),fe.scissor(D.copy(te).multiplyScalar(X).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){fe.setScissorTest(he=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){j=b},this.getClearColor=function(b){return b.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(b=!0,P=!0,F=!0){let H=0;if(b){let N=!1;if(E!==null){let ce=E.texture.format;N=ce===hl||ce===cl||ce===ll}if(N){let ce=E.texture.type,me=ce===vi||ce===mi||ce===ga||ce===Ii||ce===al||ce===ol,we=Xe.getClearColor(),Te=Xe.getClearAlpha(),Ue=we.r,ze=we.g,Re=we.b;me?(m[0]=Ue,m[1]=ze,m[2]=Re,m[3]=Te,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=Ue,y[1]=ze,y[2]=Re,y[3]=Te,U.clearBufferiv(U.COLOR,0,y))}else H|=U.COLOR_BUFFER_BIT}P&&(H|=U.DEPTH_BUFFER_BIT),F&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ue.dispose(),be.dispose(),Ie.dispose(),v.dispose(),O.dispose(),ee.dispose(),Pe.dispose(),je.dispose(),pe.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",wt),Ne.removeEventListener("sessionend",Je),ye&&(ye.dispose(),ye=null),bt.stop()};function ne(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=tt.autoReset,P=Y.enabled,F=Y.autoUpdate,H=Y.needsUpdate,N=Y.type;nt(),tt.autoReset=b,Y.enabled=P,Y.autoUpdate=F,Y.needsUpdate=H,Y.type=N}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let P=b.target;P.removeEventListener("dispose",ae),Se(P)}function Se(b){xe(b),Ie.remove(b)}function xe(b){let P=Ie.get(b).programs;P!==void 0&&(P.forEach(function(F){pe.releaseProgram(F)}),b.isShaderMaterial&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,F,H,N,ce){P===null&&(P=Me);let me=N.isMesh&&N.matrixWorld.determinant()<0,we=Hl(b,P,F,H,N);fe.setMaterial(H,me);let Te=F.index,Ue=1;if(H.wireframe===!0){if(Te=K.getWireframeAttribute(F),Te===void 0)return;Ue=2}let ze=F.drawRange,Re=F.attributes.position,at=ze.start*Ue,kt=(ze.start+ze.count)*Ue;ce!==null&&(at=Math.max(at,ce.start*Ue),kt=Math.min(kt,(ce.start+ce.count)*Ue)),Te!==null?(at=Math.max(at,0),kt=Math.min(kt,Te.count)):Re!=null&&(at=Math.max(at,0),kt=Math.min(kt,Re.count));let dt=kt-at;if(dt<0||dt===1/0)return;Pe.setup(N,H,we,F,Te);let Jt,it=Ee;if(Te!==null&&(Jt=Q.get(Te),it=_e,it.setIndex(Jt)),N.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*We()),it.setMode(U.LINES)):it.setMode(U.TRIANGLES);else if(N.isLine){let Oe=H.linewidth;Oe===void 0&&(Oe=1),fe.setLineWidth(Oe*We()),N.isLineSegments?it.setMode(U.LINES):N.isLineLoop?it.setMode(U.LINE_LOOP):it.setMode(U.LINE_STRIP)}else N.isPoints?it.setMode(U.POINTS):N.isSprite&&it.setMode(U.TRIANGLES);if(N.isBatchedMesh)it.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)it.renderInstances(at,dt,N.count);else if(F.isInstancedBufferGeometry){let Oe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Qs=Math.min(F.instanceCount,Oe);it.renderInstances(at,dt,Qs)}else it.render(at,dt)};function Ye(b,P,F){b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=Ct,b.needsUpdate=!0,Xn(b,P,F),b.side=xi,b.needsUpdate=!0,Xn(b,P,F),b.side=Gt):Xn(b,P,F)}this.compile=function(b,P,F=null){F===null&&(F=b),d=be.get(F),d.init(),w.push(d),F.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),b!==F&&b.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights(_._useLegacyLights);let H=new Set;return b.traverse(function(N){let ce=N.material;if(ce)if(Array.isArray(ce))for(let me=0;me<ce.length;me++){let we=ce[me];Ye(we,F,N),H.add(we)}else Ye(ce,F,N),H.add(ce)}),w.pop(),d=null,H},this.compileAsync=function(b,P,F=null){let H=this.compile(b,P,F);return new Promise(N=>{function ce(){if(H.forEach(function(me){Ie.get(me).currentProgram.isReady()&&H.delete(me)}),H.size===0){N(b);return}setTimeout(ce,10)}ve.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ke=null;function ut(b){Ke&&Ke(b)}function wt(){bt.stop()}function Je(){bt.start()}let bt=new yl;bt.setAnimationLoop(ut),typeof self!="undefined"&&bt.setContext(self),this.setAnimationLoop=function(b){Ke=b,Ne.setAnimationLoop(b),b===null?bt.stop():bt.start()},Ne.addEventListener("sessionstart",wt),Ne.addEventListener("sessionend",Je),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(P),P=Ne.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,P,E),d=be.get(b,w.length),d.init(),w.push(d),ge.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),V.setFromProjectionMatrix(ge),le=this.localClippingEnabled,Z=De.init(this.clippingPlanes,le),g=ue.get(b,u.length),g.init(),u.push(g),Yt(b,P,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort($,j),this.info.render.frame++,Z===!0&&De.beginShadows();let F=d.state.shadowsArray;if(Y.render(F,b,P),Z===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(g,b),d.setupLights(_._useLegacyLights),P.isArrayCamera){let H=P.cameras;for(let N=0,ce=H.length;N<ce;N++){let me=H[N];Aa(g,b,me,me.viewport)}}else Aa(g,b,P);E!==null&&(S.updateMultisampleRenderTarget(E),S.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,P),Pe.resetDefaultState(),k=-1,x=null,w.pop(),w.length>0?d=w[w.length-1]:d=null,u.pop(),u.length>0?g=u[u.length-1]:g=null};function Yt(b,P,F,H){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||V.intersectsSprite(b)){H&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ge);let me=ee.update(b),we=b.material;we.visible&&g.push(b,me,we,F,ke.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||V.intersectsObject(b))){let me=ee.update(b),we=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ke.copy(me.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(ge)),Array.isArray(we)){let Te=me.groups;for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Re=Te[Ue],at=we[Re.materialIndex];at&&at.visible&&g.push(b,me,at,F,ke.z,Re)}}else we.visible&&g.push(b,me,we,F,ke.z,null)}}let ce=b.children;for(let me=0,we=ce.length;me<we;me++)Yt(ce[me],P,F,H)}function Aa(b,P,F,H){let N=b.opaque,ce=b.transmissive,me=b.transparent;d.setupLightsView(F),Z===!0&&De.setGlobalState(_.clippingPlanes,F),ce.length>0&&Bl(N,ce,P,F),H&&fe.viewport(T.copy(H)),N.length>0&&$n(N,P,F),ce.length>0&&$n(ce,P,F),me.length>0&&$n(me,P,F),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Bl(b,P,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let ce=Ae.isWebGL2;ye===null&&(ye=new $t(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")?Pn:vi,minFilter:Ni,samples:ce?4:0})),_.getDrawingBufferSize(Ce),ce?ye.setSize(Ce.x,Ce.y):ye.setSize(Vr(Ce.x),Vr(Ce.y));let me=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(ie),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let we=_.toneMapping;_.toneMapping=_i,$n(b,F,H),S.updateMultisampleRenderTarget(ye),S.updateRenderTargetMipmap(ye);let Te=!1;for(let Ue=0,ze=P.length;Ue<ze;Ue++){let Re=P[Ue],at=Re.object,kt=Re.geometry,dt=Re.material,Jt=Re.group;if(dt.side===Gt&&at.layers.test(H.layers)){let it=dt.side;dt.side=Ct,dt.needsUpdate=!0,za(at,F,H,kt,dt,Jt),dt.side=it,dt.needsUpdate=!0,Te=!0}}Te===!0&&(S.updateMultisampleRenderTarget(ye),S.updateRenderTargetMipmap(ye)),_.setRenderTarget(me),_.setClearColor(ie,R),_.toneMapping=we}function $n(b,P,F){let H=P.isScene===!0?P.overrideMaterial:null;for(let N=0,ce=b.length;N<ce;N++){let me=b[N],we=me.object,Te=me.geometry,Ue=H===null?me.material:H,ze=me.group;we.layers.test(F.layers)&&za(we,P,F,Te,Ue,ze)}}function za(b,P,F,H,N,ce){b.onBeforeRender(_,P,F,H,N,ce),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(_,P,F,H,b,ce),N.transparent===!0&&N.side===Gt&&N.forceSinglePass===!1?(N.side=Ct,N.needsUpdate=!0,_.renderBufferDirect(F,P,H,N,b,ce),N.side=xi,N.needsUpdate=!0,_.renderBufferDirect(F,P,H,N,b,ce),N.side=Gt):_.renderBufferDirect(F,P,H,N,b,ce),b.onAfterRender(_,P,F,H,N,ce)}function Xn(b,P,F){P.isScene!==!0&&(P=Me);let H=Ie.get(b),N=d.state.lights,ce=d.state.shadowsArray,me=N.state.version,we=pe.getParameters(b,N.state,ce,P,F),Te=pe.getProgramCacheKey(we),Ue=H.programs;H.environment=b.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(b.isMeshStandardMaterial?O:v).get(b.envMap||H.environment),Ue===void 0&&(b.addEventListener("dispose",ae),Ue=new Map,H.programs=Ue);let ze=Ue.get(Te);if(ze!==void 0){if(H.currentProgram===ze&&H.lightsStateVersion===me)return Ra(b,we),ze}else we.uniforms=pe.getUniforms(b),b.onBuild(F,we,_),b.onBeforeCompile(we,_),ze=pe.acquireProgram(we,Te),Ue.set(Te,ze),H.uniforms=we.uniforms;let Re=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=De.uniform),Ra(b,we),H.needsLights=Wl(b),H.lightsStateVersion=me,H.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=ze,H.uniformsList=null,ze}function Ca(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=pn.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Ra(b,P){let F=Ie.get(b);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function Hl(b,P,F,H,N){P.isScene!==!0&&(P=Me),S.resetTextureUnits();let ce=P.fog,me=H.isMeshStandardMaterial?P.environment:null,we=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:li,Te=(H.isMeshStandardMaterial?O:v).get(H.envMap||me),Ue=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ze=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!F.morphAttributes.position,at=!!F.morphAttributes.normal,kt=!!F.morphAttributes.color,dt=_i;H.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(dt=_.toneMapping);let Jt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=Jt!==void 0?Jt.length:0,Oe=Ie.get(H),Qs=d.state.lights;if(Z===!0&&(le===!0||b!==x)){let Ot=b===x&&H.id===k;De.setState(H,b,Ot)}let st=!1;H.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Qs.state.version||Oe.outputColorSpace!==we||N.isBatchedMesh&&Oe.batching===!1||!N.isBatchedMesh&&Oe.batching===!0||N.isInstancedMesh&&Oe.instancing===!1||!N.isInstancedMesh&&Oe.instancing===!0||N.isSkinnedMesh&&Oe.skinning===!1||!N.isSkinnedMesh&&Oe.skinning===!0||N.isInstancedMesh&&Oe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Oe.instancingColor===!1&&N.instanceColor!==null||Oe.envMap!==Te||H.fog===!0&&Oe.fog!==ce||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==De.numPlanes||Oe.numIntersection!==De.numIntersection)||Oe.vertexAlphas!==Ue||Oe.vertexTangents!==ze||Oe.morphTargets!==Re||Oe.morphNormals!==at||Oe.morphColors!==kt||Oe.toneMapping!==dt||Ae.isWebGL2===!0&&Oe.morphTargetsCount!==it)&&(st=!0):(st=!0,Oe.__version=H.version);let Ti=Oe.currentProgram;st===!0&&(Ti=Xn(H,P,N));let ka=!1,Sn=!1,er=!1,mt=Ti.getUniforms(),Ei=Oe.uniforms;if(fe.useProgram(Ti.program)&&(ka=!0,Sn=!0,er=!0),H.id!==k&&(k=H.id,Sn=!0),ka||x!==b){mt.setValue(U,"projectionMatrix",b.projectionMatrix),mt.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ot=mt.map.cameraPosition;Ot!==void 0&&Ot.setValue(U,ke.setFromMatrixPosition(b.matrixWorld)),Ae.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Sn=!0,er=!0)}if(N.isSkinnedMesh){mt.setOptional(U,N,"bindMatrix"),mt.setOptional(U,N,"bindMatrixInverse");let Ot=N.skeleton;Ot&&(Ae.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),mt.setValue(U,"boneTexture",Ot.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}N.isBatchedMesh&&(mt.setOptional(U,N,"batchingTexture"),mt.setValue(U,"batchingTexture",N._matricesTexture,S));let tr=F.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0&&Ae.isWebGL2===!0)&&He.update(N,F,Ti),(Sn||Oe.receiveShadow!==N.receiveShadow)&&(Oe.receiveShadow=N.receiveShadow,mt.setValue(U,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ei.envMap.value=Te,Ei.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Sn&&(mt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&Vl(Ei,er),ce&&H.fog===!0&&oe.refreshFogUniforms(Ei,ce),oe.refreshMaterialUniforms(Ei,H,X,W,ye),pn.upload(U,Ca(Oe),Ei,S)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pn.upload(U,Ca(Oe),Ei,S),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(U,"center",N.center),mt.setValue(U,"modelViewMatrix",N.modelViewMatrix),mt.setValue(U,"normalMatrix",N.normalMatrix),mt.setValue(U,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ot=H.uniformsGroups;for(let ir=0,Gl=Ot.length;ir<Gl;ir++)if(Ae.isWebGL2){let Pa=Ot[ir];je.update(Pa,Ti),je.bind(Pa,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function Vl(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Wl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,P,F){Ie.get(b.texture).__webglTexture=P,Ie.get(b.depthTexture).__webglTexture=F;let H=Ie.get(b);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,P){let F=Ie.get(b);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,F=0){E=b,C=P,M=F;let H=!0,N=null,ce=!1,me=!1;if(b){let Te=Ie.get(b);Te.__useDefaultFramebuffer!==void 0?(fe.bindFramebuffer(U.FRAMEBUFFER,null),H=!1):Te.__webglFramebuffer===void 0?S.setupRenderTarget(b):Te.__hasExternalTextures&&S.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);let Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);let ze=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[P])?N=ze[P][F]:N=ze[P],ce=!0):Ae.isWebGL2&&b.samples>0&&S.useMultisampledRTT(b)===!1?N=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?N=ze[F]:N=ze,T.copy(b.viewport),D.copy(b.scissor),G=b.scissorTest}else T.copy(J).multiplyScalar(X).floor(),D.copy(te).multiplyScalar(X).floor(),G=he;if(fe.bindFramebuffer(U.FRAMEBUFFER,N)&&Ae.drawBuffers&&H&&fe.drawBuffers(b,N),fe.viewport(T),fe.scissor(D),fe.setScissorTest(G),ce){let Te=Ie.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,Te.__webglTexture,F)}else if(me){let Te=Ie.get(b.texture),Ue=P||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,F||0,Ue)}k=-1},this.readRenderTargetPixels=function(b,P,F,H,N,ce,me){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){fe.bindFramebuffer(U.FRAMEBUFFER,we);try{let Te=b.texture,Ue=Te.format,ze=Te.type;if(Ue!==At&&de.convert(Ue)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Re=ze===Pn&&(ve.has("EXT_color_buffer_half_float")||Ae.isWebGL2&&ve.has("EXT_color_buffer_float"));if(ze!==vi&&de.convert(ze)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ze===gi&&(Ae.isWebGL2||ve.has("OES_texture_float")||ve.has("WEBGL_color_buffer_float")))&&!Re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-H&&F>=0&&F<=b.height-N&&U.readPixels(P,F,H,N,de.convert(Ue),de.convert(ze),ce)}finally{let Te=E!==null?Ie.get(E).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.copyFramebufferToTexture=function(b,P,F=0){let H=Math.pow(2,-F),N=Math.floor(P.image.width*H),ce=Math.floor(P.image.height*H);S.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,F,0,0,b.x,b.y,N,ce),fe.unbindTexture()},this.copyTextureToTexture=function(b,P,F,H=0){let N=P.image.width,ce=P.image.height,me=de.convert(F.format),we=de.convert(F.type);S.setTexture2D(F,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment),P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,b.x,b.y,N,ce,me,we,P.image.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,b.x,b.y,P.mipmaps[0].width,P.mipmaps[0].height,me,P.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,H,b.x,b.y,me,we,P.image),H===0&&F.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),fe.unbindTexture()},this.copyTextureToTexture3D=function(b,P,F,H,N=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ce=b.max.x-b.min.x+1,me=b.max.y-b.min.y+1,we=b.max.z-b.min.z+1,Te=de.convert(H.format),Ue=de.convert(H.type),ze;if(H.isData3DTexture)S.setTexture3D(H,0),ze=U.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)S.setTexture2DArray(H,0),ze=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Re=U.getParameter(U.UNPACK_ROW_LENGTH),at=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kt=U.getParameter(U.UNPACK_SKIP_PIXELS),dt=U.getParameter(U.UNPACK_SKIP_ROWS),Jt=U.getParameter(U.UNPACK_SKIP_IMAGES),it=F.isCompressedTexture?F.mipmaps[N]:F.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,it.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,it.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,b.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,b.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,b.min.z),F.isDataTexture||F.isData3DTexture?U.texSubImage3D(ze,N,P.x,P.y,P.z,ce,me,we,Te,Ue,it.data):F.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(ze,N,P.x,P.y,P.z,ce,me,we,Te,it.data)):U.texSubImage3D(ze,N,P.x,P.y,P.z,ce,me,we,Te,Ue,it),U.pixelStorei(U.UNPACK_ROW_LENGTH,Re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,dt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt),N===0&&H.generateMipmaps&&U.generateMipmap(ze),fe.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?S.setTextureCube(b,0):b.isData3DTexture?S.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?S.setTexture2DArray(b,0):S.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){C=0,M=0,E=null,fe.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ya?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===Fs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pt?Ui:dl}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ui?pt:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},sa=class extends Un{};sa.prototype.isWebGL1Renderer=!0;var Nn=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var On=class extends Rt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=rt,h=rt,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};function gs(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ra=class extends xn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uo,endingEnd:uo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fo:r=e,a=2*t-i;break;case po:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fo:o=e,l=2*i-t;break;case po:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(i-t)/(s-t),g=y*y,d=g*y,u=-p*d+2*p*g-p*y,w=(1+p)*d+(-1.5-2*p)*g+(-.5+p)*y+1,_=(-1-m)*d+(1.5+m)*g+.5*y,A=m*d-m*g;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+w*o[c+C]+_*o[l+C]+A*o[f+C];return r}},aa=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},oa=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case cr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return cr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,p=f-i,m=f+i;for(let y=0;y!==i;++y){let g=t[f+y];if(g!==t[p+y]||g!==t[m+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=vs;var Bi=class extends qt{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=_s;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends qt{};la.prototype.ValueTypeName="color";var ca=class extends qt{};ca.prototype.ValueTypeName="number";var ha=class extends xn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fn=class extends qt{InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};Fn.prototype.ValueTypeName="quaternion";Fn.prototype.DefaultInterpolation=vs;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends qt{};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=_s;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends qt{};ua.prototype.ValueTypeName="vector";var da=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],y=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null}}},Bp=new da,fa=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var va="\\[\\]\\.:\\/",Hp=new RegExp("["+va+"]","g"),xa="[^"+va+"]",Vp="[^"+va.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",xa),Gp=/(WCOD+)?/.source.replace("WCOD",Vp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xa),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xa),Xp=new RegExp("^"+Wp+Gp+jp+$p+"$"),qp=["material","materials","bones","map"],pa=class{constructor(e,t,i){let s=i||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=pa;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);typeof CanvasRenderingContext2D!="undefined"&&!CanvasRenderingContext2D.prototype.roundRect&&(CanvasRenderingContext2D.prototype.roundRect=function(n,e,t,i,s){s=Math.max(0,Math.min(typeof s=="number"?s:0,t/2,i/2)),this.moveTo(n+s,e),this.arcTo(n+t,e,n+t,e+i,s),this.arcTo(n+t,e+i,n,e+i,s),this.arcTo(n,e+i,n,e,s),this.arcTo(n,e,n+t,e,s),this.closePath()});var Hs=64,Yp=42,Vs=class{constructor(e,t,i){this.data=i;let s=i.provinces.length;this.N=s,this.renderer=new Un({canvas:e,antialias:!1,alpha:!1,preserveDrawingBuffer:!1}),this.renderer.setClearColor(0,1),this.lc=t,this.ctx=t.getContext("2d");let[r,o,a,l]=i.bounds;this.bounds={X0:r,Y0:o,X1:a,Y1:l};let c=new ci;c.setAttribute("position",new vt(i.pos,2,!0)),c.setAttribute("pid",new vt(i.pid,1,!1)),c.setIndex(new vt(i.idx,1)),c.boundingSphere=new Fi(new B(.5,.5,0),1),this.idMat=new Bt({uniforms:{bmin:{value:new Ve(r,o)},bmax:{value:new Ve(a,l)}},vertexShader:`
        attribute float pid; uniform vec2 bmin, bmax; varying float vId;
        void main(){ vec2 p = mix(bmin, bmax, position.xy); vId = pid + 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0); }`,fragmentShader:`
        varying float vId;
        void main(){ float id = floor(vId + 0.5); gl_FragColor = vec4(mod(id, 256.0) / 255.0, floor(id / 256.0) / 255.0, 0.0, 1.0); }`,side:Gt}),this.idScene=new Nn,this.idMesh=new Dt(c,this.idMat),this.idMesh.frustumCulled=!1,this.idScene.add(this.idMesh),this.camera=new Dn(-1,1,1,-1,-10,10);let h=Math.ceil(s/Hs);this.ownerData=new Uint8Array(Hs*h*4),this.ownerTex=new On(this.ownerData,Hs,h,At),this.ownerTex.magFilter=this.ownerTex.minFilter=rt,this.colorData=new Uint8Array(1024*4),this.colorTex=new On(this.colorData,1024,1,At),this.colorTex.magFilter=this.colorTex.minFilter=rt,this.terrain=new Rt,this.terrain.colorSpace=zt;let f=this.renderer.capabilities;if(this.terrain.generateMipmaps=f.isWebGL2,this.terrain.minFilter=f.isWebGL2?Ni:St,this.terrain.magFilter=St,this.terrain.anisotropy=Math.min(4,f.getMaxAnisotropy()),i.tex){let p=new Image;p.onload=()=>{this.terrain.image=p,this.terrain.needsUpdate=!0,this.compMat.uniforms.texReady.value=1,this.dirty=!0,this.onTexture&&this.onTexture()},p.src=i.tex}this.compMat=new Bt({uniforms:{tId:{value:null},tOwner:{value:this.ownerTex},tColor:{value:this.colorTex},tTex:{value:this.terrain},texel:{value:new Ve(1,1)},ow:{value:new Ve(Hs,h)},view:{value:new lt(0,0,1,1)},world:{value:new Ve(a-r,l-o)},provAlpha:{value:.3},dpr:{value:1},sel:{value:0},time:{value:0},fillA:{value:.45},inactive:{value:1023},texReady:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        precision highp float;
        uniform sampler2D tId, tOwner, tColor, tTex; uniform vec2 texel, ow, world; uniform vec4 view;
        uniform float provAlpha, dpr, sel, time, fillA, inactive, texReady;
        varying vec2 vUv;
        float idAt(vec2 uv){ vec4 c = texture2D(tId, uv); return floor(c.r * 255.0 + 0.5) + 256.0 * floor(c.g * 255.0 + 0.5); }
        vec4 info(float id){ float i = id - 1.0; vec2 t = (vec2(mod(i, ow.x), floor(i / ow.x)) + 0.5) / ow; return texture2D(tOwner, t); }
        float ownerOf(float id){ if (id < 0.5) return -1.0; vec4 o = info(id); return floor(o.r * 255.0 + 0.5) + 256.0 * floor(o.g * 255.0 + 0.5); }
        vec3 colorOf(float owner){ return texture2D(tColor, vec2((owner + 0.5) / 1024.0, 0.5)).rgb; }
        vec3 terrainAt(vec2 uv, bool land){
          vec2 wp = vec2(view.x + uv.x * view.z, view.y + (1.0 - uv.y) * view.w);
          vec3 t = texture2D(tTex, vec2(wp.x / world.x, 1.0 - wp.y / world.y)).rgb;
          vec3 fb = land ? vec3(0.62, 0.58, 0.44) : vec3(0.10, 0.17, 0.24);
          return mix(fb, t, texReady);
        }
        void main(){
          float id = idAt(vUv);
          float s1 = dpr;
          vec2 o1[4]; o1[0] = vec2(s1, 0.0); o1[1] = vec2(-s1, 0.0); o1[2] = vec2(0.0, s1); o1[3] = vec2(0.0, -s1);
          if (id < 0.5) {
            vec3 sea = terrainAt(vUv, false);
            gl_FragColor = vec4(sea, 1.0); return;
          }
          vec3 ter = terrainAt(vUv, true);
          float own = ownerOf(id);
          float lum = dot(ter, vec3(0.299, 0.587, 0.114));
          if (abs(own - inactive) < 0.5) {
            vec3 c = mix(ter, vec3(lum), 0.55) * 0.62;
            for (int k = 0; k < 4; k++) if (idAt(vUv + o1[k] * texel) < 0.5) c *= 0.45;
            gl_FragColor = vec4(c, 1.0); return;
          }
          vec4 inf = info(id);
          vec3 oc = colorOf(own);
          vec3 tint = oc * (0.42 + 0.9 * lum);
          vec3 c = mix(ter, tint, fillA);
          // flags: b = highlight (move / spell targets), a = tint (unused: 128)
          float hl = inf.b;
          float pulse = 0.30 + 0.16 * sin(time * 5.0);
          if (hl > 0.75) c = mix(c, vec3(1.0, 0.93, 0.55), pulse);
          else if (hl > 0.4) c = mix(c, vec3(1.0, 0.25, 0.15), pulse);
          else if (hl > 0.1) c = mix(c, vec3(0.55, 0.75, 1.0), pulse);
          if (abs(id - sel) < 0.5) c = mix(c, vec3(1.0), 0.22);
          // borders
          float prov = 0.0, ctry = 0.0, coast = 0.0, selb = 0.0, band = 0.0;
          for (int k = 0; k < 4; k++) {
            float n = idAt(vUv + o1[k] * texel);
            if (n != id) {
              if (n < 0.5) coast = 1.0;
              else if (ownerOf(n) != own) ctry = 1.0;
              else prov = 1.0;
              if (abs(id - sel) < 0.5 || abs(n - sel) < 0.5) selb = 1.0;
            }
          }
          for (int k = 0; k < 4; k++) {
            float n2 = idAt(vUv + o1[k] * texel * 2.0);
            if (n2 != id && n2 > 0.5 && ownerOf(n2) != own) ctry = max(ctry, 0.6);
            if (n2 < 0.5) coast = max(coast, 0.45);
            float n4 = idAt(vUv + o1[k] * texel * 4.0);
            if (n4 != id && (n4 < 0.5 || ownerOf(n4) != own)) band = max(band, 1.0);
            float n6 = idAt(vUv + o1[k] * texel * 6.5);
            if (n6 != id && n6 > 0.5 && ownerOf(n6) != own) band = max(band, 0.55);
          }
          c = mix(c, oc * (0.55 + 0.6 * lum), band * 0.55 * step(0.01, fillA));
          c = mix(c, c * 0.5, prov * provAlpha);
          c = mix(c, vec3(0.07, 0.06, 0.05), ctry * 0.85);
          c = mix(c, vec3(0.06, 0.07, 0.08), coast * 0.75);
          c = mix(c, vec3(1.0, 0.97, 0.8), selb);
          gl_FragColor = vec4(c, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Dt(new In(2,2),this.compMat),this.quad.frustumCulled=!1,this.compScene=new Nn,this.compScene.add(this.quad),this.target=null,this.cx=(r+a)/2,this.cy=(o+l)/2,this.zoom=1,this.dirty=!0,this.sel=-1,this.labels=[],this.badges=[],this.places=[],this.active=null,this.mapMode="pol",this.areas=this.computeAreas(),this.resize()}computeAreas(){let{pos:e,pid:t,idx:i}=this.data,s=new Float64Array(this.N),{X0:r,Y0:o,X1:a,Y1:l}=this.bounds,c=(a-r)/65535,h=(l-o)/65535;for(let f=0;f<i.length;f+=3){let p=i[f],m=i[f+1],y=i[f+2],g=e[2*p]*c,d=e[2*p+1]*h,u=e[2*m]*c,w=e[2*m+1]*h,_=e[2*y]*c,A=e[2*y+1]*h;s[t[p]]+=Math.abs((u-g)*(A-d)-(_-g)*(w-d))*.5}return s}setColors(e){e.forEach((t,i)=>{let s=parseInt(t.slice(1),16);this.colorData.set([s>>16&255,s>>8&255,s&255,255],i*4)}),this.colorTex.needsUpdate=!0,this.dirty=!0}setInactive(e){this.compMat.uniforms.inactive.value=e,this.dirty=!0}setMode(e){this.mapMode=e,this.compMat.uniforms.fillA.value=e==="ter"?0:.45,this.dirty=!0}setOwners(e,t){for(let i=0;i<this.N;i++){let s=e[i];this.ownerData[i*4]=s&255,this.ownerData[i*4+1]=s>>8,this.ownerData[i*4+2]=t?t[i]:0,this.ownerData[i*4+3]=128}this.ownerTex.needsUpdate=!0,this.dirty=!0}resize(){let e=this.lc.clientWidth||window.innerWidth,t=this.lc.clientHeight||window.innerHeight;this.dpr=Math.min(window.devicePixelRatio||1,2),this.w=e,this.h=t,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(e,t,!1),this.lc.width=Math.round(e*this.dpr),this.lc.height=Math.round(t*this.dpr);let i=Math.round(e*this.dpr),s=Math.round(t*this.dpr);this.target&&this.target.dispose(),this.target=new $t(i,s,{minFilter:rt,magFilter:rt,depthBuffer:!1}),this.compMat.uniforms.tId.value=this.target.texture,this.compMat.uniforms.texel.value.set(1/i,1/s),this.compMat.uniforms.dpr.value=this.dpr,this.minZoom=Math.max(e/(this.bounds.X1-this.bounds.X0),t/(this.bounds.Y1-this.bounds.Y0)),this.zoom=Math.max(this.zoom,this.minZoom),this.clamp(),this.dirty=!0}clamp(){let{X0:e,Y0:t,X1:i,Y1:s}=this.bounds;this.zoom=Math.min(Math.max(this.zoom,this.minZoom),Yp);let r=this.w/2/this.zoom,o=this.h/2/this.zoom;this.cx=Math.min(Math.max(this.cx,e+r),i-r),this.cy=Math.min(Math.max(this.cy,t+o),s-o)}screenToMap(e,t){return[this.cx+(e-this.w/2)/this.zoom,this.cy+(t-this.h/2)/this.zoom]}mapToScreen(e,t){return[(e-this.cx)*this.zoom+this.w/2,(t-this.cy)*this.zoom+this.h/2]}pan(e,t){this.cx-=e/this.zoom,this.cy-=t/this.zoom,this.clamp(),this.dirty=!0}zoomAt(e,t,i){let[s,r]=this.screenToMap(t,i);this.zoom*=e,this.clamp();let[o,a]=this.screenToMap(t,i);this.cx+=s-o,this.cy+=r-a,this.clamp(),this.dirty=!0}focus(e,t,i){this.cx=e,this.cy=t,i&&(this.zoom=i),this.clamp(),this.dirty=!0}worldZoom(e){return Math.max(this.minZoom,this.w/(this.bounds.X1-this.bounds.X0)*e)}pick(e,t){if(!this.target)return-1;this.renderID();let i=new Uint8Array(4),s=Math.round(e*this.dpr),r=Math.round((this.h-t)*this.dpr);return this.renderer.readRenderTargetPixels(this.target,s,r,1,1,i),i[0]+256*i[1]-1}renderID(){let e=this.w/2/this.zoom,t=this.h/2/this.zoom,i=this.camera;i.left=this.cx-e,i.right=this.cx+e,i.top=this.cy-t,i.bottom=this.cy+t,i.updateProjectionMatrix(),this.compMat.uniforms.view.value.set(this.cx-e,this.cy-t,2*e,2*t),this.renderer.setRenderTarget(this.target),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.idScene,i),this.renderer.setRenderTarget(null)}render(e){let t=this.compMat.uniforms;t.time.value=e,t.sel.value=this.sel+1,t.provAlpha.value=Math.min(.5,Math.max(.1,(this.zoom-3)/14*.5+.1)),this.renderID(),this.renderer.render(this.compScene,this.camera),this.drawOverlay(),this.dirty=!1}setLabels(e){this.labels=e,this.dirty=!0}setBadges(e){this.badges=e,this.dirty=!0}setIcons(e,t){let i=s=>{let r=new Image;return r.onload=()=>{this.dirty=!0},r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),r};this.shieldImg=e.map(i),this.classImg=Object.fromEntries(Object.entries(t).map(([s,r])=>[s,i(r)]))}badgeSpots(e,t){let i=Math.round(e)*100+t;this._spots=this._spots||new Map;let s=this._spots.get(i);if(s)return s;let r=(e+4)*.5,o=t+3;s=[];for(let a=-3;a<=3;a++)for(let l=-3;l<=3;l++)s.push([a*r,l*o]);return s.sort((a,l)=>Math.hypot(a[0],a[1]*1.15)-Math.hypot(l[0],l[1]*1.15)),this._spots.set(i,s),s}setPlaces(e,t){this.places=e,this.active=t,this.dirty=!0}drawOverlay(){let e=this.ctx,t=this.dpr,i=this.zoom;e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,this.w,this.h),e.textAlign="center",e.textBaseline="middle";let s=[],r=(c,h,f,p)=>{for(let m of s)if(c<m[2]&&f>m[0]&&h<m[3]&&p>m[1])return!1;return!0},o=i>=6.5,a=[],l=i>=9.5;if(o){e.font="700 11px system-ui, sans-serif";let c=this.badges.slice().sort((p,m)=>m.mine-p.mine||m.hero-p.hero||parseInt(m.text.replace(/\D/g,""))-parseInt(p.text.replace(/\D/g,""))),h=[],f=(p,m,y,g)=>h.some(d=>p<d[2]&&y>d[0]&&m<d[3]&&g>d[1]);for(let p of c){let[m,y]=this.mapToScreen(p.x,p.y);if(m<-40||m>this.w+40||y<-20||y>this.h+20)continue;let g=e.measureText(p.text).width,d=l?g+38:Math.max(18,g+10)+(p.hero?12:0),u=l?18:15,w=m,_=y,A=1/0;for(let[C,M]of this.badgeSpots(d,u)){let E=m+C-d/2-1,k=y+M-u/2-1,x=m+C+d/2+1,T=y+M+u/2+1;if(!f(E,k,x,T)){w=m+C,_=y+M,A=0;break}let D=0;for(let G of h)D+=Math.max(0,Math.min(x,G[2])-Math.max(E,G[0]))*Math.max(0,Math.min(T,G[3])-Math.max(k,G[1]));D+=Math.hypot(C,M)*.5,D<A&&(A=D,w=m+C,_=y+M)}h.push([w-d/2-1,_-u/2-1,w+d/2+1,_+u/2+1]),a.push([p,w,_,d,u,m,y]),s.push([w-d/2-2,_-u/2-2,w+d/2+2,_+u/2+(p.hero&&l?4:2)])}}e.globalAlpha=o?.6:.95;for(let c of this.labels){let h=c.size*i;if(h<9)continue;let f=Math.min(h,44),[p,m]=this.mapToScreen(c.x,c.y);if(p<-250||p>this.w+250||m<-60||m>this.h+60)continue;e.font=`600 ${f.toFixed(1)}px Georgia, 'Times New Roman', serif`;let y=f>15?c.text.toUpperCase():c.text;e.letterSpacing=f>15?`${(f*.08).toFixed(1)}px`:"0px";let g=e.measureText(y).width;e.lineWidth=Math.max(2,f/6.5),e.strokeStyle="rgba(14,11,7,0.6)",e.fillStyle="rgba(255,248,228,0.93)",e.strokeText(y,p,m),e.fillText(y,p,m),s.push([p-g/2,m-f*.5,p+g/2,m+f*.5])}e.letterSpacing="0px",e.globalAlpha=1;for(let c of this.places){let[h,f,p,m,y,g]=c;if(m==="region")continue;let d=!this.active||this.active[g];if(i<(m==="city"?y===1?2.6:y===2?5:8:y===1?6:y===2?9:13)*(d?1:1.8))continue;let[w,_]=this.mapToScreen(f,p);if(w<-60||w>this.w+60||_<-20||_>this.h+20)continue;let A=m==="city",C=A?3.4:2.2,M=A?y===1?13:12:11;e.font=`${A?700:600} ${M}px Georgia, 'Times New Roman', serif`;let E=e.measureText(h).width,k=w+C+3,x=_,T=[k-1,x-M*.55,k+E+1,x+M*.55];r(w-C-1,_-C-1,w+C+1,_+C+1)&&(e.globalAlpha=d?1:.55,e.beginPath(),e.arc(w,_,C,0,Math.PI*2),e.fillStyle=A?"#f4e6c0":"#e2d3ad",e.fill(),e.lineWidth=A?1.6:1.2,e.strokeStyle="#1b140b",e.stroke(),A&&y===1&&(e.beginPath(),e.arc(w,_,1.3,0,Math.PI*2),e.fillStyle="#1b140b",e.fill()),s.push([w-C-1,_-C-1,w+C+1,_+C+1]),r(...T)&&(e.textAlign="left",e.lineWidth=3,e.strokeStyle="rgba(16,12,6,0.75)",e.fillStyle=A?"#fff3d6":"#efe3c4",e.strokeText(h,k,x),e.fillText(h,k,x),e.textAlign="center",s.push(T)),e.globalAlpha=1)}if(o){e.lineWidth=1.2;for(let[c,h,f,p,m,y,g]of a)Math.hypot(h-y,f-g)<m*.9||(e.strokeStyle="rgba(16,12,6,0.75)",e.beginPath(),e.moveTo(y,g),e.lineTo(h,f),e.stroke(),e.fillStyle=c.color,e.beginPath(),e.arc(y,g,2.4,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(16,12,6,0.9)",e.stroke());e.font="700 11px system-ui, sans-serif";for(let[c,h,f,p,m]of a)if(e.fillStyle=c.mine?"rgba(22,19,14,0.92)":"rgba(62,16,12,0.88)",e.strokeStyle=c.color,e.lineWidth=1.6,e.beginPath(),e.roundRect(h-p/2,f-m/2,p,m,4),e.fill(),e.stroke(),l){let y=h-p/2,g=this.shieldImg&&this.shieldImg[c.f],d=this.classImg&&this.classImg[c.cls];g&&g.complete&&g.naturalWidth&&e.drawImage(g,y+2.5,f-7.6,13.5,15.2),d&&d.complete&&d.naturalWidth&&e.drawImage(d,y+17.5,f-6.5,13,13),e.textAlign="left",e.fillStyle="#f3e7c9",e.fillText(c.text,y+33,f+.5),e.textAlign="center",c.hero&&Ml(e,h+p/2-1,f-m/2+1,5.2,c.wounded?"#9a8f7a":"#f2c95c",!0)}else{let y=h;c.hero&&(Ml(e,h-p/2+8,f,4.6,c.wounded?"#9a8f7a":"#f2c95c"),y+=6),e.fillStyle="#f3e7c9",e.fillText(c.text,y,f+.5)}}}};function Ml(n,e,t,i,s,r){n.beginPath();for(let o=0;o<10;o++){let a=-Math.PI/2+o*Math.PI/5,l=o%2?i*.45:i;n.lineTo(e+Math.cos(a)*l,t+Math.sin(a)*l)}n.closePath(),r&&(n.lineWidth=2,n.strokeStyle="rgba(16,12,6,0.9)",n.stroke()),n.fillStyle=s,n.fill()}var Mi={malazan:{name:"Imperium Malaza\u0144skie",short:"Imperium",color:"#9a3a2c",emblem:["swords","#1d1513","#e3bb5c"],traits:{quality:1.15,munitions:.25,mocBase:1},desc:"Imperium zrodzone na wyspie Malaz, rz\u0105dzone przez cesarzow\u0105 Laseen. Jego si\u0142\u0105 s\u0105 zdyscyplinowane legiony, kadry mag\xF3w i saperzy z amunicj\u0105 Moranth\xF3w."},pale:{name:"Pale",short:"Pale",color:"#8f8063",emblem:["tower","#2b261d","#e9dfc6"],traits:{quality:.95,cityDef:.35},desc:"Wolne miasto p\xF3\u0142nocy, kt\xF3re opiera si\u0119 obl\u0119\u017Ceniu Imperium tylko dzi\u0119ki cieniowi Pomiotu Ksi\u0119\u017Cyca nad swoimi murami."},andii:{name:"Tiste Andii",short:"Andii",color:"#3b3f5c",emblem:["moon","#0d0e16","#c9d3ea"],traits:{quality:1.5,mpMul:.4,recruitCost:1.6,mocBase:1,incomeMul:1.4,upkeepMul:.6},desc:"Dzieci Ciemno\u015Bci, starsze od ludzkich imperi\xF3w. Prowadzi ich Anomander Rake, Syn Ciemno\u015Bci, z fortecy Pomiot Ksi\u0119\u017Cyca unosz\u0105cej si\u0119 nad ziemi\u0105."},brood:{name:"Armia Caladana Brooda",short:"Brood",color:"#3f6136",emblem:["hammer","#121a10","#d8cf9a"],traits:{quality:1.2,recruitCost:.85,mpMul:1.8},desc:"Sojusz wolnych lud\xF3w Genabackis pod wodz\u0105 Caladana Brooda: Rhivi z r\xF3wnin, Barghastowie, najemnicy i ka\u017Cdy, kto nie chce kl\u0119kn\u0105\u0107 przed Imperium."},crimson:{name:"Szkar\u0142atna Gwardia",short:"Gwardia",color:"#b3232f",emblem:["circle","#2a0b0e","#f0c7c7"],traits:{quality:1.4,lossMul:.7,mpMul:.5,upkeepMul:.5},desc:"Najemnicy ksi\u0119cia K\u2019azza D\u2019Avore, zwi\u0105zani przysi\u0119g\u0105 walki z Imperium. Zaprzysi\u0119\u017Ceni gin\u0105 bardzo niech\u0119tnie."},darujhistan:{name:"Darujhistan",short:"Darujhistan",color:"#2f63a8",emblem:["flame","#0e1a2c","#7fd0ff"],traits:{quality:1,incomeMul:1.35,cityDef:.3},desc:"Miasto B\u0142\u0119kitnego Ognia nad jeziorem Azur \u2013 najbogatsze na kontynencie. Rz\u0105dzi nim rada, ale prawdziw\u0105 w\u0142adz\u0119 dziel\u0105 tajni magowie i Gildia Skrytob\xF3jc\xF3w."},freecities:{name:"Wolne Miasta",short:"Wolne Miasta",color:"#3e8079",emblem:["coin","#0f2220","#cfe6df"],traits:{quality:.95,incomeMul:1.15},desc:"Lu\u017Any zwi\u0105zek mniejszych miast Genabackis, kt\xF3re wol\u0105 handlowa\u0107 ni\u017C walczy\u0107 \u2013 dop\xF3ki kto\u015B nie stanie u ich bram."},capustan:{name:"Capustan",short:"Capustan",color:"#7b8592",emblem:["sword","#1b1f24","#e5e8ec"],traits:{quality:1.1,cityDef:.35},desc:"Miasto nad Catlin rz\u0105dzone przez ksi\u0119cia Jelarkana. Jego obron\u0119 wzmacniaj\u0105 Szare Miecze \u2013 zakon najemnik\xF3w po\u015Bwi\u0119cony Fenerowi."},moranth:{name:"Moranthowie",short:"Moranth",color:"#2d2a24",emblem:["wing","#0b0a08","#d9b44a"],traits:{quality:1.2},desc:"Lud z Lasu Chmur, lataj\u0105cy na quorlach. Sprzymierzeni z Imperium, dostarczaj\u0105 mu s\u0142ynnej alchemicznej amunicji."},pannion:{name:"Domena Pannionu",short:"Pannion",color:"#c4ab6d",emblem:["eye","#2a2416","#fff4cc"],traits:{quality:.8,recruitCost:.5,mpMul:1.8},desc:"Teokracja Wieszcza Pannionu rosn\u0105ca na po\u0142udniowym wschodzie. Jej broni\u0105 s\u0105 fanatyczne masy i straszliwi sprzymierze\u0144cy z zamierzch\u0142ych epok."},barghast:{name:"Barghastowie",short:"Barghast",color:"#a86a2e",emblem:["skull","#24160a","#f2e3c4"],traits:{quality:1.1,recruitCost:.8},desc:"Klany wojownik\xF3w z g\xF3r, maluj\u0105cych twarze i czcz\u0105cych duchy przodk\xF3w. Zjednoczone s\u0105 gro\u017Ane dla ka\u017Cdego s\u0105siada."},seguleh:{name:"Seguleh",short:"Seguleh",color:"#d8d2c0",emblem:["mask","#1a1814","#f4f0e4"],passive:!0,traits:{quality:2.2,noRecruit:!0,cityDef:.5},desc:"Zamaskowani szermierze z wyspy Cant. Ka\u017Cdy z nich jest wart dziesi\u0119ciu \u017Co\u0142nierzy i \u017Caden nie zna lito\u015Bci. Nie podbijaj\u0105 \u2013 ale nikt nie zdoby\u0142 ich wyspy."},jaghut:{name:"Jaghucki Tyran",short:"Tyran",color:"#79b4c9",emblem:["ice","#0b1a20","#e8fbff"],monster:!0,traits:{quality:1.6,noRecruit:!0,noUpkeep:!0},desc:"Pradawny Jaghut uwolniony z kurhanu. Jego lodowa magia Omtose Phellack niszczy wszystko, co \u017Cyje."},imass:{name:"T\u2019lan Imass",short:"Imass",color:"#8a7f6a",emblem:["flint","#1d1912","#efe3c6"],traits:{quality:1.6,noRecruit:!0,noUpkeep:!0},desc:"Nieumar\u0142a armia pradawnego ludu, kt\xF3ra przysi\u0119g\u0142a wojn\u0119 Jaghutom. W\u0119druje jako py\u0142 i powstaje na wezwanie."},apocalypse:{name:"Armia Apokalipsy",short:"Apokalipsa",color:"#c98d32",emblem:["whirl","#2b1b07","#ffe1a8"],traits:{quality:.95,recruitCost:.75,whirlwind:.4},desc:"Powstanie Siedmiu Miast pod wodz\u0105 Sha\u2019ik, Wybranej Bogini Wichru. Z pustyni Raraku wychodz\u0105 plemiona, fanatycy i dezerterzy."},korbolo:{name:"Armia Korbolo Doma",short:"Korbolo",color:"#6f2f22",emblem:["dog","#1c0b07","#e8c2b0"],traits:{quality:1.05},desc:"Zbuntowana Pi\u0119\u015B\u0107 Korbolo Dom i jego Psob\xF3jcy, sprzymierzeni z rebeli\u0105 \u2013 na razie."},leoman:{name:"Rebelianci Leomana",short:"Leoman",color:"#a5772f",emblem:["flail","#22180a","#f6dfad"],traits:{quality:1.1,cityDef:.4},desc:"Ostatni wierni Wichru. Leoman od Cep\xF3w prowadzi ich do Y\u2019Ghatan \u2013 miasta, kt\xF3rego mury pami\u0119taj\u0105 \u015Bmier\u0107 wielu armii."},lether:{name:"Kr\xF3lestwo Letheru",short:"Lether",color:"#b8952f",emblem:["coin","#241c07","#fff0b3"],traits:{quality:1,incomeMul:1.3,mocBase:1},desc:"Kr\xF3lestwo, w kt\xF3rym wszystko ma swoj\u0105 cen\u0119, a d\u0142ug jest silniejszy od miecza. Jego armie wiedzie Preda, a jego mag\xF3w \u2013 Ceda."},edur:{name:"Tiste Edur",short:"Edur",color:"#4a5a6a",emblem:["eclipse","#0e1318","#cfd9e3"],traits:{quality:1.3,mocBase:2},desc:"Plemiona Tiste Edur z mrocznych las\xF3w p\xF3\u0142nocy, w\u0142adaj\u0105ce magi\u0105 Kurald Emurlahn. Zjednoczone przez Kr\xF3la-Czarnoksi\u0119\u017Cnika, szukaj\u0105 mocy, kt\xF3ra je zniszczy."},awl:{name:"Awl\u2019dan",short:"Awl",color:"#9c4f3b",emblem:["mask","#1f0d08","#ffb39c"],traits:{quality:1,recruitCost:.8,mpMul:1.2},desc:"Koczownicze klany pasterzy ze wschodnich r\xF3wnin. Czerwona Maska powr\xF3ci\u0142 z wygnania, by poprowadzi\u0107 je przeciw Letherowi \u2013 z sojusznikami, jakich nikt si\u0119 nie spodziewa\u0142."},bolkando:{name:"Kr\xF3lestwo Bolkando",short:"Bolkando",color:"#5f7a3c",emblem:["crown","#141c0a","#e6efc7"],traits:{quality:1,incomeMul:1.15},desc:"G\xF3rskie kr\xF3lestwo intryg i trucizn. Kr\xF3lowa Abrastal i jej Legion Evertine potrafi\u0105 jednak walczy\u0107 r\xF3wnie dobrze, jak spiskowa\u0107."},perish:{name:"Szare He\u0142my z Perish",short:"Perish",color:"#78808a",emblem:["wolf","#16181b","#e1e6ea"],traits:{quality:1.3},desc:"Zakon rycerzy wilczych bog\xF3w zza oceanu. Ich przysi\u0119ga jest twarda jak \u017Celazo \u2013 dop\xF3ki nie zmieni si\u0119 wola tego, kto przemawia w imieniu zakonu."},assail:{name:"Forkrul Assail",short:"Assail",color:"#c9c3b1",emblem:["scales","#1b1a17","#fbf6e8"],traits:{quality:1.35,cityDef:.3,mocBase:2},desc:"Pradawni s\u0119dziowie, dla kt\xF3rych sprawiedliwo\u015B\u0107 jest wa\u017Cniejsza od \u017Cycia. Z Kolanse rz\u0105dz\u0105 g\u0142osem, kt\xF3remu nie da si\u0119 odm\xF3wi\u0107, i strzeg\u0105 serca uwi\u0119zionego boga."},dyinggod:{name:"Kult Umieraj\u0105cego Boga",short:"Kult",color:"#7a4c6e",emblem:["chain","#1a0f18","#f0cfe6"],traits:{quality:.85,recruitCost:.6,mpMul:1.5},desc:"W Bastionie szerzy si\u0119 kult boga, kt\xF3ry \u015Bni sen o upadku. Jego wyznawcy zapominaj\u0105 o wszystkim \u2013 poza g\u0142odem tego snu."},hounds:{name:"Ogary \u015Awiat\u0142a",short:"Ogary",color:"#e8dca0",emblem:["sun","#2a2510","#fffbe0"],monster:!0,traits:{quality:1.8,noRecruit:!0,noUpkeep:!0},desc:"Bia\u0142e Ogary z innego \u015Bwiata, przywo\u0142ane moc\u0105, kt\xF3rej nikt nie powinien by\u0142 budzi\u0107."},nahruk:{name:"Nah\u2019ruk",short:"Nah\u2019ruk",color:"#4f5b45",emblem:["claw","#11150e","#d6e3c4"],monster:!0,traits:{quality:1.7,noRecruit:!0,noUpkeep:!0},desc:"Kr\xF3tkoogoniaste K\u2019Chain Che\u2019Malle: bezlitosna, mechanicznie pos\u0142uszna armia z zamierzch\u0142ej epoki, maszeruj\u0105ca przez Szklan\u0105 Pustyni\u0119."},wild:{name:"Ziemie niczyje",short:"Dzicz",color:"#6d6a5c",emblem:["star","#222","#999"],passive:!0,traits:{quality:.9,noRecruit:!0},desc:"Krainy bez w\u0142adcy: koczownicy, rozb\xF3jnicy i pustkowia. Ka\u017Cdy mo\u017Ce je zaj\u0105\u0107, ale nikt nie zdob\u0119dzie ich bez walki."}},$e={dujek:{name:"Dujek Jednor\u0119ki",title:"Pi\u0119\u015B\u0107, w\xF3dz armii Imperium na Genabackis",f:"malazan",type:"commander",atk:.22,def:.2,desc:"Weteran, kt\xF3remu \u017Co\u0142nierze ufaj\u0105 bardziej ni\u017C cesarzowej. Traci r\u0119k\u0119, ale nigdy nie traci g\u0142owy."},whiskeyjack:{name:"S\xF3jeczka",title:"Sier\u017Cant Podpalaczy Most\xF3w",f:"malazan",type:"commander",atk:.18,def:.15,siege:.15,desc:"Dow\xF3dca legendarnych Podpalaczy Most\xF3w. Jego oddzia\u0142 robi to, czego nie potrafi ca\u0142a reszta armii."},tayschrenn:{name:"Tayschrenn",title:"Wielki Mag Imperium",f:"malazan",type:"mage",magic:9,desc:"Najpot\u0119\u017Cniejszy mag cesarzowej. Jego czary zmieniaj\u0105 pole bitwy w pustkowie \u2013 i nikt nie wie, komu naprawd\u0119 s\u0142u\u017Cy."},quickben:{name:"Szybki Ben",title:"Mag kadry Podpalaczy Most\xF3w",f:"malazan",type:"mage",magic:6,atk:.05,desc:"Mag o wielu tajemnicach, w\u0142adaj\u0105cy wi\u0119cej ni\u017C jedn\u0105 grot\u0105 naraz. Zawsze ma plan \u2013 i plan zapasowy."},kalam:{name:"Kalam Mekhar",title:"Skrytob\xF3jca, by\u0142y Szpon",f:"malazan",type:"assassin",skill:.55,desc:"Pochodzi z Siedmiu Miast. Najgro\u017Aniejszy cz\u0142owiek w ka\u017Cdym pomieszczeniu, w kt\xF3rym si\u0119 znajdzie."},fiddler:{name:"Skrzypek",title:"Saper Podpalaczy Most\xF3w",f:"malazan",type:"commander",atk:.1,siege:.25,desc:"Saper z instynktem, kt\xF3ry ostrzega go przed nieszcz\u0119\u015Bciem. Z amunicj\u0105 Moranth\xF3w potrafi zburzy\u0107 mury."},hedge:{name:"\u017Bywop\u0142ot",title:"Saper, Podpalacz Most\xF3w",f:"malazan",type:"commander",atk:.08,siege:.3,desc:"Stary przyjaciel Skrzypka, kt\xF3ry wr\xF3ci\u0142 z miejsca, z kt\xF3rego si\u0119 nie wraca. Nadal kocha amunicj\u0119 bardziej ni\u017C ludzi."},tattersail:{name:"Tattersail",title:"Czarodziejka Drugiej Armii (grota Thyr)",f:"malazan",type:"mage",magic:5,def:.05,desc:"Do\u015Bwiadczona czarodziejka kadry, w\u0142adaj\u0105ca grot\u0105 Thyr. Prze\u017Cy\u0142a wi\u0119cej bitew, ni\u017C chcia\u0142aby pami\u0119ta\u0107."},paran:{name:"Ganoes Paran",title:"Kapitan",f:"malazan",type:"commander",atk:.1,def:.08,desc:"M\u0142ody szlachcic z Unty, w kt\xF3rego \u017Cycie wpl\u0105tali si\u0119 bogowie. Jego los wi\u0105\u017Ce si\u0119 z Tali\u0105 Smok\xF3w."},lorn:{name:"Przyboczna Lorn",title:"Przyboczna cesarzowej",f:"malazan",type:"commander",atk:.12,otataral:!0,desc:"G\u0142os i r\u0119ka cesarzowej. Jej otataralowy miecz rozprasza ka\u017Cd\u0105 magi\u0119 wok\xF3\u0142 niej."},tool:{name:"Onos T\u2019oolan",title:"Wojownik T\u2019lan Imass",f:"malazan",type:"commander",atk:.2,immortal:!0,desc:"Wojownik z klanu Logros, towarzysz Przybocznej. Krzemienny miecz w jego r\u0119ku pami\u0119ta wojny sprzed setek tysi\u0119cy lat."},coltaine:{name:"Coltaine",title:"Pi\u0119\u015B\u0107, w\xF3dz Si\xF3dmej Armii",f:"malazan",type:"commander",atk:.25,def:.38,desc:"W\xF3dz Wikan\xF3w z Klanu Wron. Prowadzi uchod\u017Ac\xF3w i \u017Co\u0142nierzy przez kraj, kt\xF3ry chce ich \u015Bmierci."},duiker:{name:"Duiker",title:"Historyk imperialny",f:"malazan",type:"schemer",def:.05,desc:"Uczony, kt\xF3ry zamiast kronik w bibliotece pisze histori\u0119 z siod\u0142a, u boku Coltaine\u2019a."},bult:{name:"Bult",title:"Dow\xF3dca Si\xF3dmej Armii",f:"malazan",type:"commander",atk:.1,def:.15,desc:"Stary wojownik Wikan\xF3w, wuj Coltaine\u2019a."},sormo:{name:"Sormo E\u2019nath",title:"Czarnoksi\u0119\u017Cnik Wikan\xF3w",f:"malazan",type:"mage",magic:6,desc:"M\u0142ode cia\u0142o, bardzo stara dusza. Rozmawia z duchami ziemi, kt\xF3re p\u0142ac\u0105 krwi\u0105 za ka\u017Cd\u0105 przys\u0142ug\u0119."},nilnether:{name:"Nil i Nether",title:"Czarownicy Wikan\xF3w",f:"malazan",type:"mage",magic:4,desc:"Rodze\u0144stwo m\u0142odych czarownik\xF3w Klanu Wron."},pormqual:{name:"Pormqual",title:"Wielka Pi\u0119\u015B\u0107 w Aren",f:"malazan",type:"commander",atk:-.1,def:.05,desc:"Dow\xF3dca garnizonu w Aren, bardziej bieg\u0142y w intrygach ni\u017C w wojnie."},blistig:{name:"Blistig",title:"Pi\u0119\u015B\u0107",f:"malazan",type:"commander",def:.2,desc:"Twardy obro\u0144ca mur\xF3w, cynik bez z\u0142udze\u0144."},tavore:{name:"Przyboczna Tavore",title:"Przyboczna, w\xF3dz Czternastej Armii",f:"malazan",type:"commander",atk:.18,def:.22,otataral:!0,desc:"Siostra Ganoesa Parana. Milcz\u0105ca, nieodgadniona, z otataralowym mieczem u boku. Prowadzi armi\u0119, kt\xF3ra nie wie, dok\u0105d idzie \u2013 ale idzie za ni\u0105."},gamet:{name:"Gamet",title:"Pi\u0119\u015B\u0107 Czternastej Armii",f:"malazan",type:"commander",atk:.08,def:.12,desc:"Stary \u017Co\u0142nierz, kt\xF3ry wola\u0142by ju\u017C nie dowodzi\u0107."},keneb:{name:"Keneb",title:"Pi\u0119\u015B\u0107 \u0141owc\xF3w Ko\u015Bci",f:"malazan",type:"commander",atk:.12,def:.15,desc:"Ocala\u0142y z rzezi w Siedmiu Miastach, dow\xF3dca solidny jak mur."},temul:{name:"Temul",title:"W\xF3dz Wikan\xF3w",f:"malazan",type:"commander",atk:.15,desc:"M\u0142ody wojownik, kt\xF3ry przej\u0105\u0142 dow\xF3dztwo nad ocala\u0142ymi z \u0141a\u0144cucha Ps\xF3w."},gall:{name:"Gall",title:"W\xF3dz Khundryli Spalonych \u0141ez",f:"malazan",type:"commander",atk:.22,desc:"W\xF3dz je\u017Ad\u017Ac\xF3w z odhan\xF3w, kt\xF3rzy przyszli op\u0142akiwa\u0107 Coltaine\u2019a \u2013 i zostali."},gesler:{name:"Gesler",title:"Sier\u017Cant, p\xF3\u017Aniej kapitan",f:"malazan",type:"commander",atk:.1,def:.1,hardy:!0,desc:"Z\u0142otosk\xF3ry weteran, kt\xF3rego nie chce ogie\u0144 ani \u015Bmier\u0107. Razem z Burzowym nie przegapi \u017Cadnej bitwy."},lostara:{name:"Lostara Yil",title:"Kapitan, dawny Czerwony Ostrze",f:"malazan",type:"assassin",skill:.4,desc:"Wojowniczka z Siedmiu Miast, szybka jak cie\u0144 i r\xF3wnie cicha."},ruthan:{name:"Ruthan Gudd",title:"Kapitan o tajemniczej przesz\u0142o\u015Bci",f:"malazan",type:"mage",magic:6,hardy:!0,desc:"\u017Bo\u0142nierz, kt\xF3ry wie o wiele wi\u0119cej, ni\u017C m\xF3wi \u2013 i jest o wiele starszy, ni\u017C wygl\u0105da."},sinn:{name:"Sinn",title:"M\u0142oda czarodziejka",f:"malazan",type:"mage",magic:7,desc:"Dziewczyna, w kt\xF3rej p\u0142onie moc ognia. Niebezpieczna dla wrog\xF3w \u2013 i dla przyjaci\xF3\u0142."},krughava:{name:"Krughava",title:"\u015Amiertelny Miecz Szarych He\u0142m\xF3w",f:"malazan",type:"commander",atk:.2,def:.15,desc:"Rycerka zakonu z Perish, kt\xF3ra z\u0142o\u017Cy\u0142a przysi\u0119g\u0119 Przybocznej i nigdy jej nie z\u0142amie."},rake:{name:"Anomander Rake",title:"Syn Ciemno\u015Bci, w\u0142adca Pomiotu Ksi\u0119\u017Cyca",f:"andii",type:"ascendant",atk:.65,def:.45,magic:7,immortal:!0,dragnipur:!0,desc:"Ascendent i wojownik, kt\xF3rego miecz Dragnipur wi\u0119zi dusze zabitych na wieczno\u015B\u0107. Gdy dobywa broni, nawet bogowie milkn\u0105."},korlat:{name:"Korlat",title:"Czarodziejka Tiste Andii (Kurald Galain)",f:"andii",type:"mage",magic:6,atk:.1,desc:"Wojowniczka i czarodziejka Andii, w\u0142adaj\u0105ca Kurald Galain \u2013 pradawn\u0105 grot\u0105 Ciemno\u015Bci."},spinnock:{name:"Spinnock Durav",title:"Wojownik Tiste Andii",f:"andii",type:"commander",atk:.25,def:.2,desc:"Najwierniejszy z wojownik\xF3w Rake\u2019a, kt\xF3ry z u\u015Bmiechem przegrywa w ko\u015Bci i nigdy w walce."},endest:{name:"Endest Silann",title:"Mag Czarnego Koralu",f:"andii",type:"mage",magic:6,desc:"Stary mag, kt\xF3ry kiedy\u015B powstrzyma\u0142 morze. Teraz pilnuje snu swojego pana."},brood:{name:"Caladan Brood",title:"W\xF3dz wolnych lud\xF3w",f:"brood",type:"ascendant",atk:.5,def:.35,immortal:!0,desc:"Ascendent z pot\u0119\u017Cnym m\u0142otem, kt\xF3rym m\xF3g\u0142by obudzi\u0107 \u015Bpi\u0105c\u0105 bogini\u0119 ziemi. Prowadzi wojn\u0119 z cierpliwo\u015Bci\u0105 g\xF3ry."},kallor:{name:"Kallor",title:"Wielki Kr\xF3l",f:"brood",type:"commander",atk:.35,def:.1,hardy:!0,desc:"W\u0142adca, kt\xF3ry kiedy\u015B spali\u0142 w\u0142asne imperium, by nikt inny go nie posiad\u0142. Nie umiera, cho\u0107 wielu by tego chcia\u0142o."},silverfox:{name:"Srebrna Lisica",title:"Przywo\u0142uj\u0105ca T\u2019lan Imass",f:"brood",type:"mage",magic:6,desc:"Dziecko wielu dusz, kt\xF3re mo\u017Ce wezwa\u0107 armie T\u2019lan Imass."},kazz:{name:"K\u2019azz D\u2019Avore",title:"Ksi\u0105\u017C\u0119, przyw\xF3dca Gwardii",f:"crimson",type:"commander",atk:.2,def:.25,desc:"Szlachcic, kt\xF3ry z\u0142o\u017Cy\u0142 przysi\u0119g\u0119 walki z Imperium \u2013 a wraz z nim tysi\u0105c zaprzysi\u0119\u017Conych."},baruk:{name:"Baruk",title:"Alchemik, mag tajnej rady",f:"darujhistan",type:"mage",magic:7,desc:"Uczony i czarodziej, jeden z tych, kt\xF3rzy naprawd\u0119 strzeg\u0105 Darujhistanu."},vorcan:{name:"Vorcan",title:"Mistrzyni Gildii Skrytob\xF3jc\xF3w",f:"darujhistan",type:"assassin",skill:.6,desc:"Cie\u0144 na dachach Darujhistanu, przed kt\xF3rym dr\u017C\u0105 nawet magowie."},kruppe:{name:"Kruppe",title:"Mieszkaniec Darujhistanu",f:"darujhistan",type:"schemer",immortal:!0,desc:"Pulchny jegomo\u015B\u0107 m\xF3wi\u0105cy o sobie w trzeciej osobie. Wie o wszystkim, zanim to si\u0119 wydarzy."},rallick:{name:"Rallick Nom",title:"Skrytob\xF3jca",f:"darujhistan",type:"assassin",skill:.5,desc:"Milcz\u0105cy zab\xF3jca z Gildii, kt\xF3ry zabija tylko tych, na kt\xF3rych zas\u0142u\u017Cyli."},gorlas:{name:"Gorlas Vidikas",title:"Radny",f:"darujhistan",type:"commander",atk:.05,def:.08,desc:"Ambitny szlachcic, kt\xF3ry chce wi\u0119cej, ni\u017C ma \u2013 i nie zna umiaru."},jelarkan:{name:"Jelarkan",title:"Ksi\u0105\u017C\u0119 Capustanu",f:"capustan",type:"commander",def:.15,desc:"W\u0142adca miasta, kt\xF3re sta\u0142o si\u0119 twierdz\u0105."},brukhalian:{name:"Brukhalian",title:"\u015Amiertelny Miecz Fenera, w\xF3dz Szarych Mieczy",f:"capustan",type:"commander",atk:.25,def:.2,desc:"Przyw\xF3dca Szarych Mieczy, wojownik po\u015Bwi\u0119cony Dzikowi Lata."},itkovian:{name:"Itkovian",title:"Tarcza Kowad\u0142a Szarych Mieczy",f:"capustan",type:"commander",def:.35,desc:"Ten, kt\xF3ry przyjmuje na siebie cierpienie innych. Jego obrona jest niez\u0142omna."},seer:{name:"Wieszcz Pannionu",title:"Prorok Domeny",f:"pannion",type:"mage",magic:8,desc:"G\u0142os z wie\u017Cy w Coral, kt\xF3rego wizje pchaj\u0105 t\u0142umy na rze\u017A."},kulpath:{name:"Septarcha Kulpath",title:"W\xF3dz armii Pannionu",f:"pannion",type:"commander",atk:.2,desc:"Dow\xF3dca wojsk Domeny, prowadz\u0105cy obl\u0119\u017Cenie Capustanu."},anaster:{name:"Anaster",title:"Pierwsze Dziecko Martwego Nasienia",f:"pannion",type:"commander",atk:.25,desc:"Przyw\xF3dca Tenescowri \u2013 g\u0142odnych t\u0142um\xF3w Domeny."},kellhunters:{name:"\u0141owcy K\u2019ell",title:"Stra\u017Cnicy K\u2019Chain Che\u2019Malle",f:"pannion",type:"commander",atk:.4,hardy:!0,desc:"O\u017Cywione bestie z mieczami zamiast d\u0142oni. Tam, gdzie wkraczaj\u0105, mury przestaj\u0105 mie\u0107 znaczenie."},humbrall:{name:"Humbrall Taur",title:"W\xF3dz klan\xF3w Bia\u0142ych Twarzy",f:"barghast",type:"commander",atk:.22,def:.12,desc:"W\xF3dz, kt\xF3ry chce zjednoczy\u0107 klany Barghast\xF3w."},raest:{name:"Raest",title:"Jaghucki Tyran",f:"jaghut",type:"ascendant",atk:.8,def:.6,magic:8,immortal:!0,desc:"Tyran z epoki Jaghut\xF3w, uwolniony ze swojego kurhanu. L\xF3d i \u015Bmier\u0107 id\u0105 za nim."},pran:{name:"Pran Chole",title:"Ko\u015Bciarz T\u2019lan Imass",f:"imass",type:"mage",magic:6,immortal:!0,desc:"Szaman nieumar\u0142ego ludu, w\u0142adaj\u0105cy Tellann."},shaik:{name:"Sha\u2019ik",title:"Wybrana Bogini Wichru",f:"apocalypse",type:"mage",magic:8,def:.15,desc:"Prorokini rebelii. W jej obozie w sercu Raraku szaleje Wicher, kt\xF3rego nikt nie przekroczy bez jej zgody."},shaik2:{name:"Sha\u2019ik Odrodzona",title:"Wybrana Bogini Wichru",f:"apocalypse",type:"mage",magic:8,def:.15,desc:"Dziewczyna, kt\xF3ra prze\u017Cy\u0142a kopalnie otataralu i powsta\u0142a jako nowa Wybrana. Nienawidzi jednej osoby bardziej ni\u017C wszystkich innych."},leoman:{name:"Leoman od Cep\xF3w",title:"W\xF3dz wojenny Sha\u2019ik",f:"apocalypse",type:"commander",atk:.3,def:.15,desc:"Najzdolniejszy dow\xF3dca rebelii, mistrz walki dwoma cepami."},toblakai:{name:"Toblakai",title:"Karsa Orlong, wojownik Teblor\xF3w",f:"apocalypse",type:"commander",atk:.4,hardy:!0,desc:"Olbrzym z g\xF3r Genabackis z kamiennym mieczem. Nie ugina si\u0119 przed nikim \u2013 ani przed lud\u017Ami, ani przed bogami."},bidithal:{name:"Bidithal",title:"Wysoki Mag rebelii",f:"apocalypse",type:"mage",magic:5,desc:"Starzec w\u0142adaj\u0105cy grot\u0105 Meanas, okrutny i pe\u0142en ambicji."},mathok:{name:"Mathok",title:"W\xF3dz plemion pustyni",f:"apocalypse",type:"commander",atk:.18,def:.1,desc:"W\xF3dz wojownik\xF3w pustyni, wierny Wybranej, p\xF3ki ta jest silna."},loric:{name:"L\u2019oric",title:"Wysoki Mag",f:"apocalypse",type:"mage",magic:6,desc:"Mag o wielu twarzach, kt\xF3ry w obozie Sha\u2019ik szuka prawdy, a nie w\u0142adzy."},korbolo:{name:"Korbolo Dom",title:"Zbuntowana Pi\u0119\u015B\u0107",f:"korbolo",type:"commander",atk:.25,def:.1,desc:"Dawny oficer Imperium, kt\xF3ry poprowadzi\u0142 jego wrog\xF3w przeciwko niemu."},kamist:{name:"Kamist Reloe",title:"Wysoki Mag",f:"korbolo",type:"mage",magic:7,desc:"Czarnoksi\u0119\u017Cnik rebelii, \u015Bcigaj\u0105cy \u0141a\u0144cuch Ps\xF3w."},corabb:{name:"Corabb Bhilan Thenu\u2019alas",title:"Wierny towarzysz Leomana",f:"leoman",type:"commander",def:.15,hardy:!0,desc:"Najwierniejszy z wiernych \u2013 i najszcz\u0119\u015Bliwszy cz\u0142owiek w ka\u017Cdej bitwie."},ezgara:{name:"Ezgara Diskanar",title:"Kr\xF3l Letheru",f:"lether",type:"commander",def:.1,desc:"Kr\xF3l, kt\xF3ry wie, \u017Ce jego kr\xF3lestwo stoi na d\u0142ugach, i ma nadziej\u0119, \u017Ce nie runie za jego panowania."},brys:{name:"Brys Beddict",title:"Kr\xF3lewski Obro\u0144ca",f:"lether",type:"commander",atk:.28,def:.2,desc:"Najlepszy szermierz Letheru, najm\u0142odszy z braci Beddict\xF3w. Walczy bez gniewu i bez strachu."},kuruqan:{name:"Kuru Qan",title:"Ceda Letheru",f:"lether",type:"mage",magic:8,desc:"\u015Alepy niemal starzec w soczewkach, najpot\u0119\u017Cniejszy mag kr\xF3lestwa."},tehol:{name:"Tehol Beddict",title:"Najbiedniejszy cz\u0142owiek w Letheras",f:"lether",type:"schemer",desc:"Geniusz finans\xF3w, kt\xF3ry zbankrutowa\u0142 z rozmys\u0142em \u2013 i szykuje bankructwo ca\u0142ego imperium."},bugg:{name:"Bugg",title:"S\u0142uga Tehola",f:"lether",type:"schemer",immortal:!0,def:.1,desc:"Skromny s\u0142uga, kt\xF3ry zna si\u0119 na budowaniu, gotowaniu\u2026 i na morzu. Bardziej, ni\u017C ktokolwiek przypuszcza."},unnutal:{name:"Unnutal Hebaz",title:"Preda armii Letheru",f:"lether",type:"commander",atk:.15,def:.15,desc:"Dow\xF3dczyni wojsk kr\xF3lestwa, rozs\u0105dna i nieust\u0119pliwa."},moroch:{name:"Moroch Nevath",title:"Finadd",f:"lether",type:"commander",atk:.12,desc:"Oficer, kt\xF3ry prze\u017Cywa ka\u017Cd\u0105 kl\u0119sk\u0119 i wyci\u0105ga z niej nauk\u0119."},hannan:{name:"Hannan Mosag",title:"Kr\xF3l-Czarnoksi\u0119\u017Cnik Tiste Edur",f:"edur",type:"mage",magic:8,desc:"Zjednoczy\u0142 plemiona Edur i si\u0119gn\u0105\u0142 po moc, kt\xF3rej nie zrozumia\u0142."},rhulad:{name:"Rhulad Sengar",title:"Cesarz Tysi\u0105ca \u015Amierci",f:"edur",type:"commander",atk:.3,def:.15,immortal:!0,reborn:!0,desc:"Najm\u0142odszy z Sengar\xF3w, kt\xF3ry podni\xF3s\u0142 przekl\u0119ty miecz. Ka\u017Cda \u015Bmier\u0107 czyni go silniejszym \u2013 i bardziej szalonym."},trull:{name:"Trull Sengar",title:"Wojownik Tiste Edur",f:"edur",type:"commander",atk:.22,def:.18,desc:"Brat, kt\xF3ry zadaje pytania, gdy wszyscy inni maszeruj\u0105. Najlepszy w\u0142\xF3cznik swojego ludu."},fear:{name:"Fear Sengar",title:"W\xF3dz wojenny Hiroth",f:"edur",type:"commander",atk:.2,def:.12,desc:"Najstarszy z braci, honorowy a\u017C do b\xF3lu."},binadas:{name:"Binadas Sengar",title:"Czarnoksi\u0119\u017Cnik Hiroth",f:"edur",type:"mage",magic:5,desc:"Brat-czarownik, kt\xF3ry woli w\u0119drowa\u0107 ni\u017C rz\u0105dzi\u0107."},udinaas:{name:"Udinaas",title:"Niewolnik Sengar\xF3w",f:"edur",type:"schemer",desc:"Letheryjski niewolnik, kt\xF3ry widzi wi\u0119cej ni\u017C jego panowie \u2013 i milczy, dop\xF3ki musi."},tomad:{name:"Tomad Sengar",title:"Patriarcha rodu Sengar\xF3w",f:"edur",type:"commander",def:.12,desc:"Ojciec czterech syn\xF3w, kt\xF3rego duma prowadzi r\xF3d ku zgubie."},tribangnol:{name:"Triban Gnol",title:"Kanclerz Imperium",f:"edur",type:"schemer",def:.05,desc:"Letheryjski kanclerz, kt\xF3ry s\u0142u\u017Cy ka\u017Cdemu w\u0142adcy \u2013 i \u017Cadnemu."},karos:{name:"Karos Invictad",title:"Mistrz Patriot\xF3w",f:"edur",type:"assassin",skill:.35,desc:"Szef tajnej policji, kt\xF3remu tortury wydaj\u0105 si\u0119 zwyk\u0142\u0105 ksi\u0119gowo\u015Bci\u0105."},bivatt:{name:"Bivatt",title:"Atri-Preda",f:"edur",type:"commander",atk:.15,def:.12,desc:"Letheryjska dow\xF3dczyni, kt\xF3ra \u015Bciga Czerwon\u0105 Mask\u0119 po r\xF3wninach."},redmask:{name:"Czerwona Maska",title:"W\xF3dz wojenny Awl",f:"awl",type:"commander",atk:.3,def:.15,desc:"Wygnaniec w masce ze smoczej \u0142uski, kt\xF3ry wr\xF3ci\u0142, by poprowadzi\u0107 klany do ostatniej wojny."},kchain_guard:{name:"Sag\u2019Churok i Gunth Mach",title:"K\u2019Chain Che\u2019Malle",f:"awl",type:"commander",atk:.35,def:.2,hardy:!0,desc:"Stra\u017Cnicy Czerwonej Maski z rasy, kt\xF3ra w\u0142ada\u0142a \u015Bwiatem, gdy ludzie jeszcze nie istnieli."},abrastal:{name:"Abrastal",title:"Kr\xF3lowa Bolkando",f:"bolkando",type:"commander",atk:.15,def:.12,desc:"Ognista w\u0142adczyni, kt\xF3ra dowodzi z siod\u0142a i nie znosi dworskich intryg \u2013 cho\u0107 jest w nich mistrzyni\u0105."},spax:{name:"Spax",title:"W\xF3dz klanu Gilk",f:"bolkando",type:"commander",atk:.18,desc:"Barghast w \u017C\xF3\u0142wiowej zbroi, najemnik kr\xF3lowej, szczery jak cios topora."},tanakalian:{name:"Tanakalian",title:"Tarcza Kowad\u0142a z Perish",f:"perish",type:"commander",atk:.15,def:.15,desc:"Ambitny rycerz, kt\xF3ry s\u0105dzi, \u017Ce rozumie wol\u0119 bog\xF3w lepiej ni\u017C oni sami."},pure:{name:"Czy\u015Bci Forkrul Assail",title:"S\u0119dziowie Kolanse",f:"assail",type:"mage",magic:9,def:.2,desc:"Najstarsi z Assail, kt\xF3rych G\u0142os nagina wol\u0119 ka\u017Cdego, kto go us\u0142yszy."},dgpriest:{name:"Arcykap\u0142an Umieraj\u0105cego Boga",title:"G\u0142os kultu w Bastionie",f:"dyinggod",type:"mage",magic:6,desc:"Kap\u0142an snu, kt\xF3ry pije wino z p\u0119kni\u0119tego kielicha i obiecuje wiernym zapomnienie."}},bn=[{id:"ogrody",n:1,title:"Ogrody Ksi\u0119\u017Cyca",book:"Tom I",focus:["genabackis"],view:[251,47,2.6],intro:"Genabackis. Imperium Malaza\u0144skie od lat podbija p\xF3\u0142noc kontynentu. Pale chwieje si\u0119 pod obl\u0119\u017Ceniem, nad miastem wisi Pomiot Ksi\u0119\u017Cyca, a na po\u0142udniu l\u015Bni Darujhistan \u2013 nast\u0119pny cel cesarzowej. Bogowie ju\u017C rozdali karty.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",tahlyn:"malazan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",mott:"brood",rhivi:"brood",blackdog:"crimson",pale:"pale",moranth:"moranth",darujhistan:"darujhistan",gadrobi:"darujhistan",capustan:"capustan",pannion:"pannion",barghast:"barghast",seguleh:"seguleh",lamatath:"wild",cursed:"wild",elingarth:"wild",dwelling:"wild",galatan:"wild"},areas:[["Dhavran","andii",1,{over:!0}],["The Divide","andii",1,{over:!0}],["Wzg\xF3rza Tulips","crimson",1,{over:!0}]],armies:{malazan:150,pale:30,andii:34,brood:90,crimson:36,darujhistan:55,freecities:30,capustan:28,moranth:30,pannion:60,barghast:35,seguleh:14},stacks:[["G\xF3ry Tahlyn","malazan",50],["Genabaris","malazan",30],["Mott","brood",35],["R\xF3wnina Rhivi","brood",25],["Dhavran","andii",24],["Pale","pale",22],["Darujhistan","darujhistan",35]],heroes:[["dujek","G\xF3ry Tahlyn"],["whiskeyjack","G\xF3ry Tahlyn"],["quickben","G\xF3ry Tahlyn"],["kalam","G\xF3ry Tahlyn"],["fiddler","G\xF3ry Tahlyn"],["tayschrenn","G\xF3ry Tahlyn"],["tattersail","G\xF3ry Tahlyn"],["paran","Genabaris"],["lorn","Genabaris"],["tool","Genabaris"],["rake","Dhavran"],["korlat","Dhavran"],["brood","Mott"],["kallor","R\xF3wnina Rhivi"],["kazz","Puszcza Czarnego Psa"],["baruk","Darujhistan"],["vorcan","Darujhistan"],["kruppe","Darujhistan"],["jelarkan","Capustan"],["seer","Coral"],["kulpath","Bastion"]],wars:[["malazan","pale"],["malazan","andii"],["malazan","brood"],["malazan","crimson"]],alliances:[["pale","andii"],["andii","brood"],["brood","crimson"],["malazan","moranth"]],relations:[["malazan","darujhistan",-25],["darujhistan","andii",10],["pannion","freecities",-30],["pannion","capustan",-40]],sworn:[["malazan","crimson"]],playable:["malazan","andii","brood","darujhistan","crimson"],capitals:{pannion:"Coral",darujhistan:"Darujhistan"},goals:{malazan:{type:"hold",places:["Pale","Darujhistan"],text:"Zdob\u0105d\u017A Pale i Darujhistan."},andii:{type:"survive",places:["Darujhistan"],until:40,keepFaction:"darujhistan",text:"Nie pozw\xF3l Imperium zdoby\u0107 Darujhistanu przez 40 miesi\u0119cy."},brood:{type:"hold",places:["Pale","Genabaris"],text:"Wyp\u0119d\u017A Imperium z p\xF3\u0142nocy: zdob\u0105d\u017A Pale i Genabaris."},darujhistan:{type:"survive",places:["Darujhistan"],until:40,text:"Utrzymaj Darujhistan przez 40 miesi\u0119cy."},crimson:{type:"hold",places:["Nathilog","Genabaris"],text:"Uderz w serce Imperium na Genabackis: zdob\u0105d\u017A Nathilog i Genabaris."}},events:[{turn:8,type:"war",a:"malazan",b:"darujhistan",aiOnly:!0,text:"Cesarzowa wydaje rozkaz: po Pale przyszed\u0142 czas na Darujhistan. Armie Imperium ruszaj\u0105 na po\u0142udnie."},{turn:9,type:"spawn",f:"jaghut",place:"Wzg\xF3rza Gadrobi",hero:"raest",units:40,n:1,text:"Pod Wzg\xF3rzami Gadrobi p\u0119ka piecz\u0119\u0107 kurhanu. Jaghucki Tyran Raest budzi si\u0119 po tysi\u0105cach lat \u2013 a jego l\xF3d rusza ku Darujhistanowi."}]},{id:"bramy",n:2,title:"Bramy Domu Umar\u0142ych",book:"Tom II",focus:["sevencities","otataral"],view:[192,42,2.4],intro:"Siedem Miast. Proroctwo spe\u0142nia si\u0119: Sha\u2019ik wznosi Wicher w pustyni Raraku i ca\u0142a kraina staje w ogniu. W Hissarze Pi\u0119\u015B\u0107 Coltaine zbiera Si\xF3dm\u0105 Armi\u0119 i tysi\u0105ce uchod\u017Ac\xF3w. Droga do Aren jest d\u0142uga \u2013 a ka\u017Cdy jej krok b\u0119dzie op\u0142acony krwi\u0105.",owners:{aren:"malazan",hissar:"malazan",ehrlitan:"malazan",karakarang:"malazan",otataral:"malazan",raraku:"apocalypse",gdanisban:"apocalypse",panpotsun:"apocalypse",yghatan:"apocalypse",ugarat:"apocalypse",mersin:"apocalypse",polnoc:"apocalypse",sialk:"korbolo",karashimesh:"korbolo",ubaryd:"korbolo",vathar:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},armies:{malazan:110,apocalypse:150,korbolo:85},stacks:[["Hissar","malazan",55],["Aren","malazan",30],["\u015Awi\u0119ta Pustynia Raraku","apocalypse",50],["Sialk","korbolo",45]],heroes:[["coltaine","Hissar"],["duiker","Hissar"],["bult","Hissar"],["sormo","Hissar"],["nilnether","Hissar"],["pormqual","Aren"],["blistig","Aren"],["fiddler","Ehrlitan"],["kalam","Ehrlitan"],["shaik","\u015Awi\u0119ta Pustynia Raraku"],["leoman","\u015Awi\u0119ta Pustynia Raraku"],["toblakai","Lato Revae"],["bidithal","\u015Awi\u0119ta Pustynia Raraku"],["korbolo","Sialk"],["kamist","Sialk"]],wars:[["malazan","apocalypse"],["malazan","korbolo"]],alliances:[["apocalypse","korbolo"]],sworn:[["malazan","apocalypse"],["malazan","korbolo"]],playable:["malazan","apocalypse","korbolo"],capitals:{malazan:"Aren",apocalypse:"\u015Awi\u0119ta Pustynia Raraku",korbolo:"Sialk"},goals:{malazan:{type:"reach",hero:"coltaine",place:"Aren",keep:["Aren"],text:"\u0141a\u0144cuch Ps\xF3w: doprowad\u017A Coltaine\u2019a z Hissaru do Aren i utrzymaj miasto."},apocalypse:{type:"hold",places:["Aren","Hissar"],text:"Wyzw\xF3l Siedem Miast: zdob\u0105d\u017A Aren i Hissar."},korbolo:{type:"kill",hero:"coltaine",text:"Zniszcz Coltaine\u2019a i jego \u0141a\u0144cuch Ps\xF3w."}},events:[{turn:4,type:"whirlwind",f:"apocalypse",text:"Wicher ro\u015Bnie nad Raraku. Pustynia staje si\u0119 twierdz\u0105 Sha\u2019ik \u2013 ka\u017Cdy, kto j\u0105 najedzie, walczy z sam\u0105 bogini\u0105."}]},{id:"wspomnienia",n:3,title:"Wspomnienia lodu",book:"Tom III",focus:["genabackis"],view:[251,52,2.6],intro:"Genabackis, rok po upadku Pale. Dujek Jednor\u0119ki, wyj\u0119ty spod prawa przez cesarzow\u0105, zawiera niepewny sojusz z Caladanem Broodem i Anomanderem Rake\u2019em. Wsp\xF3lny wr\xF3g ro\u015Bnie na po\u0142udniu: Domena Pannionu, kt\xF3rej armie stoj\u0105 ju\u017C pod Capustanem.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",pale:"malazan",tahlyn:"malazan",mott:"brood",blackdog:"brood",rhivi:"brood",barghast:"barghast",darujhistan:"darujhistan",gadrobi:"darujhistan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",moranth:"moranth",capustan:"capustan",pannion:"pannion",lamatath:"pannion",dwelling:"wild",cursed:"wild",elingarth:"wild",galatan:"wild",seguleh:"seguleh"},areas:[["Las Chmur","andii",1,{over:!0}],["Dhavran","andii",1,{over:!0}]],armies:{malazan:120,andii:30,brood:100,barghast:50,darujhistan:50,freecities:20,moranth:30,capustan:50,pannion:190,seguleh:14},stacks:[["Pale","malazan",60],["Settar","pannion",60],["Coral","pannion",30],["R\xF3wnina Rhivi","brood",50]],heroes:[["dujek","Pale"],["whiskeyjack","Pale"],["quickben","Pale"],["paran","Pale"],["rake","Las Chmur"],["korlat","Las Chmur"],["brood","R\xF3wnina Rhivi"],["kallor","R\xF3wnina Rhivi"],["silverfox","R\xF3wnina Rhivi"],["humbrall","G\xF3ry Barghast\xF3w"],["jelarkan","Capustan"],["brukhalian","Capustan"],["itkovian","Capustan"],["baruk","Darujhistan"],["seer","Coral"],["kulpath","Settar"],["anaster","Las Palat"],["kellhunters","Bastion"]],wars:[["pannion","capustan"],["pannion","malazan"],["pannion","brood"],["pannion","andii"],["pannion","barghast"]],alliances:[["malazan","brood"],["brood","andii"],["malazan","moranth"]],relations:[["malazan","andii",20],["capustan","malazan",15],["capustan","brood",15]],sworn:[["pannion","capustan"]],playable:["malazan","brood","andii","capustan","pannion","barghast"],capitals:{pannion:"Coral",malazan:"Pale",brood:"R\xF3wnina Rhivi",andii:"Las Chmur"},goals:{malazan:{type:"hold",places:["Coral"],text:"Zniszcz Domen\u0119 Pannionu: zdob\u0105d\u017A Coral, siedzib\u0119 Wieszcza."},brood:{type:"hold",places:["Coral"],text:"Zniszcz Domen\u0119 Pannionu: zdob\u0105d\u017A Coral."},andii:{type:"hold",places:["Coral"],text:"Rozbij pot\u0119g\u0119 Wieszcza: zdob\u0105d\u017A Coral."},capustan:{type:"survive",places:["Capustan"],until:16,text:"Przetrwaj obl\u0119\u017Cenie Capustanu przez 16 miesi\u0119cy, a\u017C nadejdzie odsiecz."},pannion:{type:"hold",places:["Capustan","Darujhistan"],text:"Zdob\u0105d\u017A Capustan i Darujhistan."},barghast:{type:"hold",places:["Capustan","Settar"],text:"Poprowad\u017A klany do zwyci\u0119stwa: zdob\u0105d\u017A Settar i Capustan."}},events:[{turn:7,type:"spawn",f:"imass",place:"R\xF3wnina Rhivi",hero:"pran",units:60,n:1,allies:["brood","malazan","andii"],wars:["pannion"],text:"Wezwanie Srebrnej Lisicy zostaje wys\u0142uchane. Z py\u0142u r\xF3wnin powstaj\u0105 T\u2019lan Imass \u2013 nieumar\u0142a armia, kt\xF3ra idzie na wojn\u0119 po stronie sojuszu."}]},{id:"lancuchy",n:4,title:"Dom \u0142a\u0144cuch\xF3w",book:"Tom IV",focus:["sevencities","otataral"],view:[190,44,2.4],intro:"Siedem Miast. Przyboczna Tavore l\u0105duje w Aren z Czternast\u0105 Armi\u0105 \u2013 rekrutami, kt\xF3rzy nigdy nie widzieli wojny. Przed nimi pustynia Raraku i ob\xF3z odrodzonej Sha\u2019ik, w kt\xF3rym zdrada ro\u015Bnie szybciej ni\u017C Wicher.",names:{malazan:"Czternasta Armia"},owners:{aren:"malazan",ehrlitan:"malazan",hissar:"malazan",ubaryd:"malazan",sialk:"malazan",karakarang:"malazan",otataral:"malazan",raraku:"apocalypse",panpotsun:"apocalypse",gdanisban:"apocalypse",ugarat:"apocalypse",karashimesh:"apocalypse",polnoc:"apocalypse",yghatan:"korbolo",mersin:"korbolo",vathar:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},armies:{malazan:130,apocalypse:150,korbolo:60},stacks:[["Aren","malazan",80],["\u015Awi\u0119ta Pustynia Raraku","apocalypse",70],["Y\u2019Ghatan","korbolo",30]],heroes:[["tavore","Aren"],["gamet","Aren"],["keneb","Aren"],["temul","Aren"],["nilnether","Aren"],["fiddler","Aren"],["blistig","Aren"],["shaik2","\u015Awi\u0119ta Pustynia Raraku"],["leoman","\u015Awi\u0119ta Pustynia Raraku"],["toblakai","Lato Revae"],["bidithal","\u015Awi\u0119ta Pustynia Raraku"],["mathok","G\u2019danisban"],["loric","Pan\u2019potsun"],["korbolo","Y\u2019Ghatan"],["kamist","Mersin"]],wars:[["malazan","apocalypse"],["malazan","korbolo"]],alliances:[["apocalypse","korbolo"]],sworn:[["malazan","apocalypse"]],whirlwind:["apocalypse"],playable:["malazan","apocalypse","korbolo"],capitals:{malazan:"Aren",apocalypse:"\u015Awi\u0119ta Pustynia Raraku",korbolo:"Y\u2019Ghatan"},goals:{malazan:{type:"hold",places:["\u015Awi\u0119ta Pustynia Raraku"],text:"Zga\u015B Wicher: zdob\u0105d\u017A \u015Awi\u0119t\u0105 Pustyni\u0119 Raraku."},apocalypse:{type:"kill",hero:"tavore",text:"Zemsta Wybranej: zg\u0142ad\u017A Przyboczn\u0105 Tavore."},korbolo:{type:"hold",places:["Aren"],text:"Gra na dwa fronty: zdob\u0105d\u017A Aren."}},events:[{turn:3,type:"reinforce",f:"malazan",place:"Aren",hero:"gall",units:20,u:"mal_khu",text:"Khundryle Spalonych \u0141ez przybywaj\u0105 do Aren. Gall przysi\u0119ga Przybocznej swoje w\u0142\xF3cznie \u2013 i swoje \u0142zy."},{turn:10,type:"betray",f:"korbolo",vs:["apocalypse"],text:"Spisek Korbolo Doma i Kamista Reloe wychodzi na jaw. Psob\xF3jcy obracaj\u0105 miecze przeciw Wybranej."}]},{id:"przyplywy",n:5,title:"Przyp\u0142ywy nocy",book:"Tom V",focus:["lether"],view:[52,128,2.7],intro:"Daleki zach\xF3d, inny \u015Bwiat. Kr\xF3lestwo Letheru zbli\u017Ca si\u0119 do siedmiu stuleci swojego panowania \u2013 czasu, w kt\xF3rym ma si\u0119 odrodzi\u0107 imperium. Na p\xF3\u0142nocy Kr\xF3l-Czarnoksi\u0119\u017Cnik Hannan Mosag jednoczy plemiona Tiste Edur. Najm\u0142odszy z Sengar\xF3w podnosi miecz, kt\xF3ry odmieni wszystko.",owners:{letheras:"lether",trate:"lether",rennis:"lether",gedry:"lether",truce:"lether",karn:"lether",dracons:"lether",korshenn:"lether",daliban:"lether",bluerose:"lether",drene:"lether",kryn:"lether",edur:"edur",gothos:"edur",awl:"awl",bolkando:"bolkando",saphinand:"bolkando",akryn:"wild",drhasilhani:"wild",wastes:"wild"},armies:{lether:150,edur:140,awl:40,bolkando:45},stacks:[["Wioska Hiroth","edur",60],["Letheras","lether",40],["Trate","lether",30]],heroes:[["ezgara","Letheras"],["brys","Letheras"],["kuruqan","Letheras"],["tehol","Letheras"],["bugg","Letheras"],["unnutal","High Fort"],["moroch","Trate"],["hannan","Wioska Hiroth"],["rhulad","Wioska Hiroth"],["trull","Wioska Hiroth"],["fear","Wioska Hiroth"],["binadas","Ziemie plemion Tiste Edur"],["udinaas","Wioska Hiroth"],["tomad","Ziemie plemion Tiste Edur"]],wars:[["edur","lether"]],relations:[["lether","awl",-40],["lether","bolkando",-10]],sworn:[["edur","lether"]],playable:["edur","lether"],capitals:{lether:"Letheras",edur:"Wioska Hiroth",awl:"Awl\u2019dan"},goals:{edur:{type:"hold",places:["Letheras"],text:"Podbij Lether: zdob\u0105d\u017A stolic\u0119, Letheras."},lether:{type:"hold",places:["Wioska Hiroth"],text:"Z\u0142am Edur, zanim urosn\u0105 w si\u0142\u0119: zdob\u0105d\u017A Wiosk\u0119 Hiroth."}},events:[{turn:6,type:"buff",f:"edur",quality:.1,text:"Rhulad Sengar umiera i powstaje zn\xF3w \u2013 silniejszy. Edur zaczynaj\u0105 ba\u0107 si\u0119 swojego cesarza bardziej ni\u017C wrog\xF3w."}]},{id:"lowcy",n:6,title:"\u0141owcy ko\u015Bci",book:"Tom VI",focus:["sevencities","otataral"],view:[184,40,2.4],intro:"Siedem Miast po upadku Wichru. Leoman od Cep\xF3w z ostatnimi wiernymi ucieka do Y\u2019Ghatan. Za nim id\u0105 \u0141owcy Ko\u015Bci \u2013 armia Przybocznej, kt\xF3ra jeszcze nie wie, jak wysok\u0105 cen\u0119 zap\u0142aci za to miasto. W portach szerzy si\u0119 zaraza.",names:{malazan:"\u0141owcy Ko\u015Bci"},owners:{aren:"malazan",raraku:"malazan",vathar:"malazan",ehrlitan:"malazan",hissar:"malazan",ubaryd:"malazan",sialk:"malazan",karashimesh:"malazan",gdanisban:"malazan",panpotsun:"malazan",karakarang:"malazan",otataral:"malazan",yghatan:"leoman",ugarat:"wild",mersin:"wild",polnoc:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},areas:[["Y\u2019Ghatan","leoman",4,{over:!0}]],armies:{malazan:130,leoman:55},stacks:[["\u015Awi\u0119ta Pustynia Raraku","malazan",60],["Y\u2019Ghatan","leoman",40]],heroes:[["tavore","\u015Awi\u0119ta Pustynia Raraku"],["keneb","\u015Awi\u0119ta Pustynia Raraku"],["fiddler","\u015Awi\u0119ta Pustynia Raraku"],["kalam","\u015Awi\u0119ta Pustynia Raraku"],["quickben","\u015Awi\u0119ta Pustynia Raraku"],["gesler","Lato Revae"],["lostara","Lato Revae"],["blistig","Aren"],["leoman","Y\u2019Ghatan","leoman"],["corabb","Y\u2019Ghatan"]],wars:[["malazan","leoman"]],sworn:[["malazan","leoman"]],playable:["malazan","leoman"],capitals:{malazan:"Aren",leoman:"Y\u2019Ghatan"},goals:{malazan:{type:"hold",places:["Y\u2019Ghatan","Ugarat"],text:"Doko\u0144cz wojn\u0119: zdob\u0105d\u017A Y\u2019Ghatan i Ugarat."},leoman:{type:"survive",places:["Y\u2019Ghatan"],until:30,text:"Utrzymaj Y\u2019Ghatan przez 30 miesi\u0119cy."}},events:[{turn:4,type:"reinforce",f:"malazan",place:"Aren",hero:"dujek",units:40,text:"Do Aren przybywa armia Dujeka Jednor\u0119kiego \u2013 stara gwardia Genabackis staje u boku \u0141owc\xF3w Ko\u015Bci."},{turn:8,type:"plague",continent:"sevencities",loss:.15,kill:"dujek",text:"Zaraza Polieli przetacza si\u0119 przez porty Siedmiu Miast. Umieraj\u0105 tysi\u0105ce \u2013 w\u015Br\xF3d nich Dujek Jednor\u0119ki."},{turn:11,type:"spawn",f:"edur",place:"Ahol Tapur",units:30,n:1,monster:!0,text:"U wybrze\u017Cy pojawiaj\u0105 si\u0119 czarne okr\u0119ty Tiste Edur. Naje\u017Ad\u017Acy z dalekiego zachodu szukaj\u0105 silnych wojownik\xF3w dla swojego cesarza."}]},{id:"wicher",n:7,title:"Wicher \u015Bmierci",book:"Tom VII",focus:["lether"],view:[52,128,2.7],intro:"Lether pod rz\u0105dami Tiste Edur. Cesarz Tysi\u0105ca \u015Amierci czeka na pojedynkowicz\xF3w z ca\u0142ego \u015Bwiata, Patrioci torturuj\u0105 ka\u017Cdego, kto my\u015Bli inaczej, a na wschodzie Czerwona Maska wzywa klany Awl na wojn\u0119. Na zachodnim wybrze\u017Cu l\u0105duj\u0105 \u0141owcy Ko\u015Bci.",names:{edur:"Imperium Tiste Edur",malazan:"\u0141owcy Ko\u015Bci"},owners:{letheras:"edur",trate:"edur",rennis:"edur",gedry:"edur",truce:"edur",karn:"edur",korshenn:"edur",daliban:"edur",bluerose:"edur",drene:"edur",kryn:"edur",edur:"edur",gothos:"edur",awl:"awl",akryn:"awl",bolkando:"bolkando",saphinand:"bolkando",drhasilhani:"wild",wastes:"wild"},areas:[["Fire","malazan",4,{over:!0}]],armies:{edur:135,awl:60,bolkando:45,malazan:100},stacks:[["Fire","malazan",80],["Letheras","edur",40],["Awl\u2019dan","awl",30]],heroes:[["rhulad","Letheras"],["tribangnol","Letheras"],["karos","Letheras"],["hannan","Ziemie plemion Tiste Edur"],["bivatt","Drene"],["redmask","Awl\u2019dan"],["kchain_guard","Awl\u2019dan"],["tavore","Fire"],["fiddler","Fire"],["quickben","Fire"],["keneb","Fire"],["hedge","Fire"],["lostara","Fire"],["blistig","Fire"],["sinn","Fire"],["gesler","Fire"]],wars:[["malazan","edur"],["awl","edur"]],relations:[["malazan","awl",30]],sworn:[["malazan","edur"]],playable:["malazan","edur","awl"],capitals:{edur:"Letheras",awl:"Awl\u2019dan",malazan:"Fire"},goals:{malazan:{type:"hold",places:["Letheras"],text:"Zdob\u0105d\u017A Letheras i zako\u0144cz panowanie Cesarza Tysi\u0105ca \u015Amierci."},edur:{type:"destroy",faction:"malazan",text:"Zniszcz naje\u017Ad\u017Ac\xF3w zza morza."},awl:{type:"hold",places:["Drene","Niebieska R\xF3\u017Ca"],text:"Odzyskaj ziemie przodk\xF3w: zdob\u0105d\u017A Drene i Niebiesk\u0105 R\xF3\u017C\u0119."}},events:[{turn:4,type:"reinforce",f:"malazan",place:"Fire",units:25,u:"mal_mar",text:"Na wybrze\u017Cu l\u0105duj\u0105 kolejne oddzia\u0142y piechoty morskiej. \u0141owcy Ko\u015Bci zbieraj\u0105 si\u0119 w jedn\u0105 pi\u0119\u015B\u0107."},{turn:7,type:"buff",f:"edur",quality:-.15,text:"Imperium gnije od \u015Brodka. Letheryjscy \u017Co\u0142nierze dezerteruj\u0105, a Edur, rozproszeni po ca\u0142ym kraju, trac\u0105 wiar\u0119 w swojego szalonego cesarza."},{turn:10,type:"econ",f:"edur",gold:0,mul:.6,turns:6,text:"Tehol Beddict ko\u0144czy swoje dzie\u0142o: skarbiec imperium pustoszeje w jedn\u0105 noc, a d\u0142ugi przestaj\u0105 cokolwiek znaczy\u0107."}]},{id:"myto",n:8,title:"Myto Ogar\xF3w",book:"Tom VIII",focus:["genabackis"],view:[249,58,2.8],intro:"Genabackis kilka lat po upadku Pannionu. Tiste Andii osiedli w Czarnym Koralu, Darujhistan \u017Cyje w pokoju, kt\xF3ry pachnie zgnilizn\u0105, a w Bastionie ro\u015Bnie kult Umieraj\u0105cego Boga. Wielu przybywa do Miasta B\u0142\u0119kitnego Ognia, by umrze\u0107 \u2013 lub by zabi\u0107.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",pale:"malazan",tahlyn:"malazan",darujhistan:"darujhistan",gadrobi:"darujhistan",dwelling:"darujhistan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",capustan:"capustan",moranth:"moranth",barghast:"barghast",seguleh:"seguleh",mott:"wild",blackdog:"wild",rhivi:"wild",pannion:"wild",lamatath:"wild",cursed:"wild",elingarth:"wild",galatan:"wild"},areas:[["Coral","andii",4,{over:!0}],["Bastion","dyinggod",4,{over:!0}]],armies:{andii:45,darujhistan:60,dyinggod:70,malazan:80,freecities:30,capustan:25,moranth:25,barghast:30,seguleh:14},stacks:[["Coral","andii",25],["Bastion","dyinggod",40],["Darujhistan","darujhistan",30]],heroes:[["rake","Coral"],["spinnock","Coral"],["endest","Coral"],["kruppe","Darujhistan"],["baruk","Darujhistan"],["vorcan","Darujhistan"],["rallick","Darujhistan"],["gorlas","Darujhistan"],["dgpriest","Bastion"]],wars:[["andii","dyinggod"]],relations:[["darujhistan","dyinggod",-20],["darujhistan","malazan",-10]],sworn:[["andii","dyinggod"]],playable:["andii","darujhistan","dyinggod"],capitals:{andii:"Coral",dyinggod:"Bastion",darujhistan:"Darujhistan"},goals:{andii:{type:"destroy",faction:"dyinggod",text:"Zniszcz kult Umieraj\u0105cego Boga."},darujhistan:{type:"survive",places:["Darujhistan"],until:30,text:"Utrzymaj Darujhistan przez 30 miesi\u0119cy."},dyinggod:{type:"hold",places:["Coral"],text:"Szerz sen boga: zdob\u0105d\u017A Czarny Koral."}},events:[{turn:6,type:"spawn",f:"hounds",place:"Wzg\xF3rza Gadrobi",units:25,n:1,text:"Noc\u0105 na wzg\xF3rzach wyj\u0105 Ogary \u015Awiat\u0142a. Bia\u0142e bestie z innego \u015Bwiata p\u0119dz\u0105 ku \u015Bwiat\u0142om Darujhistanu."},{turn:16,type:"heroLeave",hero:"rake",f:"andii",quality:.25,text:"Anomander Rake odchodzi, by dokona\u0107 tego, co zaplanowa\u0142 od wiek\xF3w. Matka Ciemno\u015B\u0107 zwraca twarz ku swoim dzieciom \u2013 Andii czuj\u0105 jej obecno\u015B\u0107 w ka\u017Cdej walce."}]},{id:"pyl",n:9,title:"Py\u0142 sn\xF3w",book:"Tom IX",focus:["lether","pustkowia","kolanse"],view:[74,132,2.2],intro:"Lether pod rz\u0105dami kr\xF3la Tehola. \u0141owcy Ko\u015Bci wyruszaj\u0105 na wsch\xF3d, przez Pustkowia, ku krainie, kt\xF3rej nikt nie zna \u2013 a z nimi sojusznicy, kt\xF3rzy sami nie wiedz\u0105, dlaczego id\u0105. Na wschodnich r\xF3wninach Barghastowie Bia\u0142ych Twarzy szukaj\u0105 wojny.",names:{lether:"Kr\xF3lestwo Tehola",malazan:"\u0141owcy Ko\u015Bci"},owners:{letheras:"lether",trate:"lether",rennis:"lether",gedry:"lether",truce:"lether",karn:"lether",dracons:"lether",korshenn:"lether",daliban:"lether",bluerose:"lether",kryn:"lether",gothos:"lether",drene:"lether",edur:"edur",bolkando:"bolkando",saphinand:"bolkando",awl:"barghast",akryn:"barghast",drhasilhani:"wild",wastes:"wild",glass:"wild",kolanse:"assail",estobanse:"assail",elan:"assail",kingdom:"assail",korbanse:"assail",pelas:"assail"},areas:[["Drene","malazan",4,{over:!0,skipRoot:!0}],["Pola Saphinand","wild",1,{over:!0}]],armies:{lether:120,malazan:110,bolkando:60,barghast:120,assail:120,edur:30},stacks:[["Wybrze\u017Ce Drene","malazan",80],["Awl\u2019dan","barghast",60],["Kolanse","assail",40]],heroes:[["tavore","Drene"],["fiddler","Drene"],["quickben","Drene"],["keneb","Drene"],["hedge","Drene"],["lostara","Drene"],["ruthan","Drene"],["sinn","Drene"],["gall","Drene"],["krughava","Drene"],["tehol","Letheras"],["bugg","Letheras"],["brys","Letheras"],["abrastal","Bolkando"],["spax","Bolkando"],["tool","Awl\u2019dan","barghast"],["pure","Kolanse"]],wars:[["barghast","bolkando"],["barghast","lether"]],alliances:[["malazan","lether"],["lether","bolkando"],["malazan","bolkando"]],sworn:[["barghast","bolkando"]],playable:["malazan","barghast","bolkando","lether"],capitals:{lether:"Letheras",barghast:"Awl\u2019dan",assail:"Kolanse",bolkando:"Bolkando"},goals:{malazan:{type:"reach",hero:"tavore",place:"Szklana Pustynia",text:"Doprowad\u017A Przyboczn\u0105 przez Pustkowia na Szklan\u0105 Pustyni\u0119."},barghast:{type:"hold",places:["Drene","Bolkando"],text:"Zdob\u0105d\u017A Drene i Bolkando."},bolkando:{type:"destroy",faction:"barghast",text:"Rozbij Barghast\xF3w Bia\u0142ych Twarzy."},lether:{type:"survive",places:["Letheras","Drene"],until:30,keepFaction:"malazan",text:"Nie oddaj Letheras ani Drene przez 30 miesi\u0119cy."}},events:[{turn:5,type:"heroDie",hero:"tool",text:"Onos T\u2019oolan ginie zdradzony przez w\u0142asny lud. Barghastowie Bia\u0142ych Twarzy trac\u0105 wodza \u2013 i dusz\u0119."},{turn:9,type:"spawn",f:"nahruk",place:"Szklana Pustynia",units:50,n:2,text:"Z opar\xF3w Szklanej Pustyni wy\u0142ania si\u0119 armia Nah\u2019ruk \u2013 K\u2019Chain Che\u2019Malle maszeruj\u0105cy w idealnym szyku."}]},{id:"okaleczony",n:10,title:"Okaleczony B\xF3g",book:"Tom X",focus:["kolanse","pustkowia"],view:[108,137,3.4],intro:"Kolanse. \u0141owcy Ko\u015Bci wychodz\u0105 ze Szklanej Pustyni jako cienie samych siebie. Na po\u0142udniu maszeruje Zast\u0119p \u2013 armie Letheru i Bolkando z wiernymi Szarymi He\u0142mami. W twierdzach Forkrul Assail bije serce okaleczonego boga, a bogowie wszystkich \u015Bwiat\xF3w patrz\u0105, kto je uwolni.",names:{malazan:"\u0141owcy Ko\u015Bci",lether:"Zast\u0119p"},owners:{kolanse:"assail",estobanse:"assail",elan:"assail",kingdom:"assail",korbanse:"assail",pelas:"assail",glass:"malazan",bolkando:"lether",wastes:"wild",awl:"wild"},areas:[["P\xF3\u0142nocna Cytadela","perish",3,{over:!0}]],armies:{assail:110,malazan:90,lether:100,perish:40},stacks:[["Szklana Pustynia","malazan",65],["Kolanse","assail",45]],heroes:[["tavore","Szklana Pustynia"],["fiddler","Szklana Pustynia"],["quickben","Szklana Pustynia"],["hedge","Szklana Pustynia"],["ruthan","Szklana Pustynia"],["sinn","Szklana Pustynia"],["lostara","Szklana Pustynia"],["brys","Pustkowia","lether"],["abrastal","Pustkowia","lether"],["spax","Pustkowia","lether"],["krughava","Pustkowia","lether"],["tanakalian","P\xF3\u0142nocna Cytadela"],["pure","Kolanse"]],wars:[["malazan","assail"],["lether","assail"]],alliances:[["malazan","lether"],["malazan","perish"],["lether","perish"]],sworn:[["malazan","assail"],["lether","assail"]],playable:["malazan","lether","assail"],capitals:{assail:"Kolanse",perish:"P\xF3\u0142nocna Cytadela",malazan:"Szklana Pustynia"},goals:{malazan:{type:"hold",places:["Kolanse"],text:"Zdob\u0105d\u017A Kolanse i uwolnij serce okaleczonego boga."},lether:{type:"hold",places:["Kolanse"],text:"Poprowad\u017A Zast\u0119p do Kolanse."},assail:{type:"kill",hero:"tavore",text:"Sprawiedliwo\u015B\u0107 Assail: zg\u0142ad\u017A Przyboczn\u0105 Tavore."}},events:[{turn:5,type:"betray",f:"perish",vs:["malazan","lether"],ally:"assail",text:"Tanakalian \u0142amie przysi\u0119g\u0119 Szarych He\u0142m\xF3w. Perish przechodz\u0105 na stron\u0119 Forkrul Assail i uderzaj\u0105 na dawnych sojusznik\xF3w."}]}],wa=[{id:"knight_dark",name:"Rycerz Wysokiego Domu Ciemno\u015Bci",house:"Ciemno\u015B\u0107",col:"#26283a",sym:"moon",text:"Karta Syna Ciemno\u015Bci. Tam, gdzie pada jej cie\u0144, wojownicy walcz\u0105 z podw\xF3jn\u0105 zaciek\u0142o\u015Bci\u0105.",effect:"darkness"},{id:"queen_dreams",name:"Kr\xF3lowa Sn\xF3w",house:"\u017Bycie",col:"#2f5a3a",sym:"star",text:"Kr\xF3lowa Wysokiego Domu \u017Bycia zsy\u0142a sny, kt\xF3re lecz\u0105 rany i budz\u0105 nadziej\u0119.",effect:"heal"},{id:"hood",name:"Kaptur, Kr\xF3l Wysokiego Domu \u015Amierci",house:"\u015Amier\u0107",col:"#2b2b2b",sym:"skull",text:"Pan \u015Amierci zbiera \u017Cniwo. Zaraza przychodzi tam, gdzie gromadz\u0105 si\u0119 armie.",effect:"plague"},{id:"shadowthrone",name:"Cienio\u0144, Kr\xF3l Wysokiego Domu Cienia",house:"Cie\u0144",col:"#3a3550",sym:"eye",text:"W\u0142adca Cienia knuje. Dwie pot\u0119gi, kt\xF3re ufa\u0142y sobie wczoraj, dzi\u015B patrz\u0105 na siebie spode \u0142ba.",effect:"scheme"},{id:"cotillion",name:"Kotylion, Skrytob\xF3jca Wysokiego Domu Cienia",house:"Cie\u0144",col:"#3a3550",sym:"sword",text:"Patron skrytob\xF3jc\xF3w si\u0119ga po n\xF3\u017C. Jeden z wielkich tego \u015Bwiata nie obudzi si\u0119 jutro bez rany.",effect:"assassinate"},{id:"hound",name:"Ogar Cienia",house:"Cie\u0144",col:"#3a3550",sym:"dog",text:"Ogary Cienia wypadaj\u0105 z mroku i poluj\u0105 na wszystko, co spotkaj\u0105 na swojej drodze.",effect:"hounds"},{id:"oponn",name:"Oponn, Bli\u017Ani\u0119ta Losu",house:"Niezwi\u0105zane",col:"#6b5a23",sym:"coin",text:"Bli\u017Aniacze b\u0142azny przypadku rzucaj\u0105 monet\u0105. Jednym los sprzyja, innym odbiera wszystko.",effect:"luck"},{id:"obelisk",name:"Obelisk",house:"Niezwi\u0105zane",col:"#5a4a3a",sym:"tower",text:"Karta przeznaczenia i ziemi. \u015Api\u0105ca bogini porusza si\u0119 we \u015Bnie \u2013 ziemia daje plon albo dr\u017Cy.",effect:"earth"},{id:"throne",name:"Tron",house:"Niezwi\u0105zane",col:"#6a5520",sym:"crown",text:"W\u0142adza szuka prawowitego w\u0142a\u015Bciciela. Najsilniejszy umacnia swoje rz\u0105dy.",effect:"throne"},{id:"crown",name:"Korona",house:"Niezwi\u0105zane",col:"#6a5520",sym:"crown",text:"Bogactwo i w\u0142adza przep\u0142ywaj\u0105 do tych, kt\xF3rzy umiej\u0105 je przyj\u0105\u0107.",effect:"crown"},{id:"sceptre",name:"Ber\u0142o",house:"Niezwi\u0105zane",col:"#5d4a1e",sym:"sword",text:"Wola w\u0142adcy staje si\u0119 prawem: rekruci zg\u0142aszaj\u0105 si\u0119 ch\u0119tniej, a bro\u0144 tanieje.",effect:"sceptre"},{id:"orb",name:"Kula",house:"Niezwi\u0105zane",col:"#3e5560",sym:"circle",text:"Karta jasnowidzenia. Magowie widz\u0105 wyra\u017Aniej, a ich moc ro\u015Bnie.",effect:"orb"}],Sl=[["Imperium Malaza\u0144skie","Za\u0142o\u017Cone przez Kellanveda i Tancerza na wyspie Malaz, podbi\u0142o Quon Tali, Siedem Miast i p\xF3\u0142noc Genabackis. Po ich znikni\u0119ciu rz\u0105dzi cesarzowa Laseen. Armia Imperium \u0142\u0105czy legiony, kadry mag\xF3w, saper\xF3w i oddzia\u0142y specjalne \u2013 jak Podpalacze Most\xF3w, a p\xF3\u017Aniej \u0141owcy Ko\u015Bci."],["Groty","\u015Acie\u017Cki mocy, z kt\xF3rych czerpi\u0105 magowie: m.in. Thyr, Denul (uzdrawianie), Meanas (cie\u0144 i iluzja), Mockra (umys\u0142), Rashan (ciemno\u015B\u0107), Serc (niebo), D\u2019riss (ziemia). Starsze rasy w\u0142adaj\u0105 grotami pradawnymi: Kurald Galain Tiste Andii, Kurald Emurlahn Tiste Edur, Tellann T\u2019lan Imass, Omtose Phellack Jaghut\xF3w. W grze magowie zasilaj\u0105 Moc frakcji, wzmacniaj\u0105 armie w bitwie i rzucaj\u0105 czary."],["Otataral","Rdzawy minera\u0142, kt\xF3ry gasi ka\u017Cd\u0105 magi\u0119 wok\xF3\u0142 siebie. Wydobywa si\u0119 go na Wyspie Otataral. W prowincjach z otataralem i w pobli\u017Cu bohater\xF3w z otataralowym mieczem czary nie dzia\u0142aj\u0105."],["Talia Smok\xF3w","Talia kart, w kt\xF3rej moce \u015Bwiata uk\u0142adaj\u0105 si\u0119 w Domy: Ciemno\u015B\u0107, \u015Awiat\u0142o, \u017Bycie, \u015Amier\u0107, Cie\u0144 i karty niezwi\u0105zane. Wr\xF3\u017Cbici odczytuj\u0105 z niej przysz\u0142o\u015B\u0107, ale karty potrafi\u0105 te\u017C zmieni\u0107 bieg wydarze\u0144. W grze co kilka miesi\u0119cy odkrywa si\u0119 karta i jej moc dotyka \u015Bwiata."],["Amunicja Moranth\xF3w","Alchemiczne pociski Moranth\xF3w \u2013 od zapalaj\u0105cych po burz\u0105ce mury. Imperium otrzymuje je dzi\u0119ki sojuszowi z Moranthami; w grze daje to premi\u0119 przy szturmie na miasta, a saperzy z amunicj\u0105 s\u0105 najlepsz\u0105 broni\u0105 na mury."],["Wojska i klasy jednostek","Armie sk\u0142adaj\u0105 si\u0119 z oddzia\u0142\xF3w r\xF3\u017Cnych klas. Piechota jest trzonem armii, ci\u0119\u017Cka piechota i strzelcy broni\u0105 si\u0119 najlepiej, jazda rozstrzyga bitwy na otwartych r\xF3wninach, saperzy burz\u0105 mury, a magowie s\u0105 pot\u0119\u017Cni, dop\xF3ki nie trafi\u0105 na otataral. Elita ponosi mniejsze straty, a pospolite ruszenie ginie pierwsze. Ka\u017Cda frakcja ma w\u0142asne, znane z sagi oddzia\u0142y: Imperium \u2013 legionist\xF3w, piechot\u0119 morsk\u0105, saper\xF3w i jazd\u0119 Wickan; Capustan \u2013 Szare Miecze; Pannion \u2013 Tenescowri i Urdomen\xF3w; Szkar\u0142atna Gwardia \u2013 Zaprzysi\u0119\u017Conych."],["Ascendenci","Istoty, kt\xF3re przekroczy\u0142y granice \u015Bmiertelno\u015Bci, ale nie zosta\u0142y bogami \u2013 jak Anomander Rake czy Caladan Brood. W grze s\u0105 niemal niepokonani w bitwie i nie gin\u0105."],["Tiste Andii i Tiste Edur","Dzieci Matki Ciemno\u015Bci oraz ich krewniacy, Edur, zwi\u0105zani z Cieniem. Starsze od ludzi, d\u0142ugowieczne i zm\u0119czone wieczno\u015Bci\u0105 \u2013 a przy tym zdolne do wojen, kt\xF3re ludzie znaj\u0105 tylko z legend."],["T\u2019lan Imass i Jaghuci","Przed wiekami Imass z\u0142o\u017Cyli Rytua\u0142 Tellann, by sta\u0107 si\u0119 nie\u015Bmierteln\u0105 armi\u0105 i wyt\u0119pi\u0107 Jaghut\xF3w. Wojna trwa do dzi\u015B tam, gdzie budz\u0105 si\u0119 dawni tyrani."],["Siedem Miast","Kraina pusty\u0144, odhan\xF3w i \u015Bwi\u0119tych miast podbita przez Imperium. Proroctwo o Roku Dryjhny zapowiada jej powstanie pod wodz\u0105 Wybranej z pustyni Raraku."],["Domena Pannionu","Teokracja, kt\xF3ra w kilka lat wyros\u0142a na po\u0142udniowym wschodzie Genabackis. Wieszcz z wie\u017Cy w Coral rozsy\u0142a armie fanatyk\xF3w i g\u0142odne t\u0142umy Tenescowri."],["Lether","Kr\xF3lestwo na dalekim zachodzie, w kt\xF3rym wszystko przelicza si\u0119 na monety. D\u0142ugi wi\u0105\u017C\u0105 ludzi mocniej ni\u017C \u0142a\u0144cuchy, a lud pogardza tymi, kt\xF3rzy nie potrafi\u0105 zarabia\u0107. W grze Lether ma bogaty skarbiec."],["Forkrul Assail i Kolanse","Rasa s\u0119dzi\xF3w, dla kt\xF3rych r\xF3wnowaga jest wa\u017Cniejsza od \u017Cycia. W Kolanse zbudowali \u015Bwiat podporz\u0105dkowany swojej sprawiedliwo\u015Bci \u2013 i strzeg\u0105 w nim serca boga, kt\xF3rego inni bogowie str\u0105cili z nieba."],["Okaleczony B\xF3g","Obcy b\xF3g \u015Bci\u0105gni\u0119ty na ten \u015Bwiat i rozbity w upadku. Jego b\xF3l karmi kulty, a jego Dom \u0141a\u0144cuch\xF3w wci\u0105ga do Talii nowe karty: Kr\xF3la, Kalek\u0119, Tr\u0119dowatego, Rycerza\u2026"],["O mapie","Uk\u0142ad kontynent\xF3w, miast i krain odpowiada kanonicznej mapie \u015Bwiata Malaza\u0144skiej Ksi\u0119gi Poleg\u0142ych (mapa Adama Whiteheada na podstawie map Stevena Eriksona, Iana C. Esslemonta i Neila Gowera). Tekstura terenu i podzia\u0142 na prowincje zosta\u0142y przygotowane dla tej gry."]],Tl="Na podstawie cyklu \u201EMalaza\u0144ska Ksi\u0119ga Poleg\u0142ych\u201D Stevena Eriksona; \u015Bwiat stworzony przez Stevena Eriksona i Iana C. Esslemonta. Geografia \u015Bwiata wed\u0142ug mapy \u201EThe World of the Malazan Empire\u201D Adama Whiteheada (na podstawie map S. Eriksona, I.C. Esslemonta i N. Gowera). Wszystkie teksty w grze s\u0105 oryginalnymi streszczeniami przygotowanymi dla tej gry.",Hn={inf:{name:"Piechota",atk:1,def:1,cost:1,upk:1,info:"Trzon armii: r\xF3wna si\u0142a w ataku i obronie."},hvy:{name:"Ci\u0119\u017Cka piechota",atk:1.05,def:1.4,cost:1.4,upk:1.3,info:"Najlepsza w obronie; za murami osad i miast +20%."},war:{name:"Wojownicy",atk:1.3,def:.9,cost:1.1,upk:1,info:"Gwa\u0142towni w natarciu, s\u0142absi w obronie."},rng:{name:"Strzelcy",atk:.8,def:1.3,cost:1.1,upk:1,info:"\u0141ucznicy i kusznicy: +20% w obronie na wzg\xF3rzach, w g\xF3rach, lasach i za murami."},cav:{name:"Jazda",atk:1.4,def:.85,cost:1.5,upk:1.4,info:"+25% w ataku na r\xF3wninach, stepie i pustyni; \u221225% w lasach, d\u017Cungli, mokrad\u0142ach i g\xF3rach."},sap:{name:"Saperzy",atk:1.1,def:.9,cost:1.5,upk:1.3,info:"\u0141adunki i amunicja: +70% w szturmie na osady i miasta."},mag:{name:"Magowie",atk:2.3,def:1.9,cost:3.2,upk:2.6,info:"Pot\u0119\u017Cni, drodzy i nieliczni; otataral odbiera im po\u0142ow\u0119 si\u0142y. Ka\u017Cdy oddzia\u0142 mag\xF3w dodaje 0,1 Mocy na miesi\u0105c."},eli:{name:"Elita",atk:1.6,def:1.6,cost:2.3,upk:2,info:"Najlepsi wojownicy frakcji; ponosz\u0105 mniejsze straty."},hor:{name:"Pospolite ruszenie",atk:.55,def:.6,cost:.4,upk:.35,info:"Tania, liczna masa \u2013 ginie pierwsza."},fly:{name:"Lataj\u0105cy",atk:1.3,def:1,cost:1.6,upk:1.4,info:"Je\u017Ad\u017Acy powietrzni: teren im nie przeszkadza, a desant z morza ich nie os\u0142abia."},mon:{name:"Potwory",atk:1,def:1,cost:1,upk:0,info:"Istoty spoza ludzkiego \u015Bwiata: nie bior\u0105 \u017Co\u0142du i nie daj\u0105 si\u0119 werbowa\u0107."}},Ws={mal_inf:{n:"Legioni\u015Bci",c:"inf",f:"malazan",w:46,d:"Regularna piechota Imperium: dyscyplina, porz\u0105dne zaopatrzenie i do\u015Bwiadczenie setek kampanii."},mal_hvy:{n:"Ci\u0119\u017Cka piechota",c:"hvy",f:"malazan",w:14,d:"Opancerzeni weterani, kt\xF3rzy trzymaj\u0105 szyk, gdy inni p\u0119kaj\u0105."},mal_xbow:{n:"Kusznicy",c:"rng",f:"malazan",w:12,d:"Imperialni kusznicy \u2013 zab\xF3jczy zza wa\u0142u i z mur\xF3w."},mal_mar:{n:"Piechota morska",c:"eli",f:"malazan",w:10,sym:"anchor",d:"Malaza\u0144scy marines: ma\u0142e, samodzielne dru\u017Cyny z w\u0142asnymi saperami i uzdrowicielami. Duma Imperium."},mal_sap:{n:"Saperzy",c:"sap",f:"malazan",w:9,sym:"bridge",d:"Saperzy z amunicj\u0105 Moranth\xF3w \u2013 granatami, \u0142adunkami zapalaj\u0105cymi i burz\u0105cymi. \u017Bywa tradycja Podpalaczy Most\xF3w."},mal_cav:{n:"Jazda Wickan",c:"cav",f:"malazan",w:6,sym:"crow",d:"Wicka\u0144scy je\u017Ad\u017Acy z r\xF3wnin Quon Tali \u2013 najlepsza jazda w s\u0142u\u017Cbie Imperium."},mal_khu:{n:"Khundryle Spalonych \u0141ez",c:"cav",f:"malazan",w:0,sym:"tear",d:"Je\u017Ad\u017Acy Galla z \u0142zami wypalonymi na policzkach \u2013 \u017Ca\u0142ob\u0105 po \u0141a\u0144cuchu Ps\xF3w, na kt\xF3ry nie zd\u0105\u017Cyli."},mal_mag:{n:"Kadra mag\xF3w",c:"mag",f:"malazan",w:3,d:"Magowie kadry wojskowej. Ich groty rozstrzygaj\u0105 bitwy \u2013 dop\xF3ki nie trafi\u0105 na otataral."},pal_inf:{n:"Obro\u0144cy Pale",c:"inf",f:"pale",w:70,d:"Milicja i najemnicy wolnego miasta, kt\xF3re od lat opiera si\u0119 Imperium."},pal_rng:{n:"\u0141ucznicy Pale",c:"rng",f:"pale",w:26,d:"Strzelcy na murach Pale."},pal_mag:{n:"Magowie Pale",c:"mag",f:"pale",w:4,d:"Czarodzieje miasta, wspierani w cieniu przez Pomiot Ksi\u0119\u017Cyca."},and_war:{n:"Wojownicy Tiste Andii",c:"eli",f:"andii",w:82,d:"Starsi od ludzkich imperi\xF3w, zm\u0119czeni wiekami \u2013 i wci\u0105\u017C \u015Bmiertelnie gro\u017Ani."},and_mag:{n:"Magowie Kurald Galain",c:"mag",f:"andii",w:18,d:"W\u0142adcy groty Ciemno\u015Bci, pradawnej mocy Matki Ciemno\u015Bci."},bro_merc:{n:"Najemnicy",c:"inf",f:"brood",w:42,d:"Kompanie najemne z ca\u0142ego kontynentu, kt\xF3re przy\u0142\u0105czy\u0142y si\u0119 do wojny z Imperium."},bro_rhivi:{n:"Rhivi",c:"rng",f:"brood",w:36,d:"Lud r\xF3wnin, pasterze bhederin\xF3w; walcz\u0105 lekko i nieust\u0119pliwie."},bro_barg:{n:"Barghastowie",c:"war",f:"brood",w:22,sym:"skull",d:"Wojownicy klan\xF3w Barghast\xF3w, pot\u0119\u017Cni i dzicy."},cg_guard:{n:"Gwardzi\u015Bci",c:"hvy",f:"crimson",w:84,d:"Zawodowi najemnicy Szkar\u0142atnej Gwardii, wierni sprawie ksi\u0119cia K\u2019azza."},cg_avow:{n:"Zaprzysi\u0119\u017Ceni",c:"eli",f:"crimson",w:16,d:"Ci, kt\xF3rzy z\u0142o\u017Cyli \u015Alubowanie K\u2019azza: walczy\u0107 z Imperium, dop\xF3ki ono trwa. \u015Amier\u0107 si\u0119 ich nie ima."},dar_watch:{n:"Stra\u017C Miejska",c:"inf",f:"darujhistan",w:52,d:"Gwardia miasta b\u0142\u0119kitnego ognia."},dar_merc:{n:"Najemnicy Rady",c:"hvy",f:"darujhistan",w:18,d:"Kompanie wynaj\u0119te przez bogat\u0105 Rad\u0119 miasta."},dar_xbow:{n:"Kusznicy z mur\xF3w",c:"rng",f:"darujhistan",w:25,d:"Strzelcy na murach i dachach Darujhistanu."},dar_mag:{n:"Kaba\u0142a T\u2019orrud",c:"mag",f:"darujhistan",w:5,sym:"flame",d:"Tajny kr\u0105g mag\xF3w, kt\xF3ry naprawd\u0119 rz\u0105dzi Darujhistanem."},fc_mil:{n:"Milicja",c:"inf",f:"freecities",w:55,d:"Obywatele Wolnych Miast z broni\u0105 w r\u0119ku."},fc_merc:{n:"Najemnicy",c:"hvy",f:"freecities",w:25,d:"Kompanie op\u0142acane przez kupieckie rady miast."},fc_xbow:{n:"Kusznicy",c:"rng",f:"freecities",w:20,d:"Strzelcy z miejskich mur\xF3w."},cap_guard:{n:"Gwardia Capustanu",c:"inf",f:"capustan",w:45,d:"\u017Bo\u0142nierze ksi\u0119cia Jelarkana."},cap_grey:{n:"Szare Miecze",c:"eli",f:"capustan",w:35,sym:"boar",d:"Kompania po\u015Bwi\u0119cona Fenerowi, Dzikowi Lata. Przysi\u0119ga broni\u0107 miasta do ostatniego."},cap_xbow:{n:"Kusznicy",c:"rng",f:"capustan",w:20,d:"Obro\u0144cy mur\xF3w Capustanu."},mor_gold:{n:"Z\u0142oci Moranthowie",c:"hvy",f:"moranth",w:55,d:"Piechota Moranth\xF3w w chitynowych pancerzach."},mor_black:{n:"Czarni Moranthowie",c:"fly",f:"moranth",w:45,d:"Je\u017Ad\u017Acy quorli \u2013 lataj\u0105cych wierzchowc\xF3w \u2013 spadaj\u0105cy na wroga z nieba."},pan_ten:{n:"Tenescowri",c:"hor",f:"pannion",w:55,d:"Wyg\u0142odzona ch\u0142opska horda Wieszcza. Nie ma broni ani wyszkolenia \u2013 ma liczb\u0119 i g\u0142\xF3d."},pan_bek:{n:"Beklici",c:"inf",f:"pannion",w:33,d:"Regularna piechota Domeny Pannionu."},pan_urd:{n:"Urdomeni",c:"eli",f:"pannion",w:12,d:"Elitarni, ci\u0119\u017Ckozbrojni wojownicy Wieszcza."},bar_war:{n:"Wojownicy Bia\u0142olicych",c:"war",f:"barghast",w:90,d:"Klany Barghast\xF3w zjednoczone przez Humbralla Taura; maluj\u0105 twarze na bia\u0142o."},bar_sham:{n:"Szamani Barghast\xF3w",c:"mag",f:"barghast",w:10,d:"Rozmawiaj\u0105 z duchami przodk\xF3w klanu."},seg_sw:{n:"Seguleh",c:"eli",f:"seguleh",w:100,d:"Zamaskowani szermierze; ranga ka\u017Cdego wojownika jest wypisana na jego masce."},jag_ice:{n:"L\xF3d Omtose Phellack",c:"mon",f:"jaghut",w:100,d:"Moc Jaghuckiego Tyrana: zimno, l\xF3d i ludzie z\u0142amani jego wol\u0105."},ima_war:{n:"Wojownicy T\u2019lan Imass",c:"mon",f:"imass",w:90,sym:"flint",d:"Nieumarli wojownicy z kamiennymi mieczami, zwi\u0105zani Rytua\u0142em Tellann na wieczn\u0105 wojn\u0119 z Jaghutami."},ima_sham:{n:"Szamani Tellann",c:"mag",f:"imass",w:10,sym:"flint",d:"Szamani T\u2019lan Imass, w\u0142adcy groty Tellann."},apo_war:{n:"Wojownicy pustyni",c:"war",f:"apocalypse",w:45,d:"Plemiona Siedmiu Miast, kt\xF3re powsta\u0142y na wezwanie proroctwa."},apo_rid:{n:"Je\u017Ad\u017Acy pustyni",c:"cav",f:"apocalypse",w:25,d:"Szybcy je\u017Ad\u017Acy plemion, panowie piask\xF3w."},apo_fan:{n:"Fanatycy Wichru",c:"hor",f:"apocalypse",w:25,d:"Zelocy Sha\u2019ik, gotowi umrze\u0107 za Bogini\u0119 Wichru."},apo_mag:{n:"Czarownicy Wichru",c:"mag",f:"apocalypse",w:5,d:"Magowie czerpi\u0105cy z mocy Wichru."},kor_dog:{n:"Psob\xF3jcy",c:"hvy",f:"korbolo",w:55,d:"Armia Korbolo Doma, renegata, kt\xF3ry przeszed\u0142 na stron\u0119 rebelii."},kor_rid:{n:"Jazda plemion",c:"cav",f:"korbolo",w:25,d:"Je\u017Ad\u017Acy plemion sprzymierzonych z renegatem."},kor_xbow:{n:"Strzelcy",c:"rng",f:"korbolo",w:20,d:"\u0141ucznicy i kusznicy armii Korbolo."},leo_war:{n:"Wojownicy Leomana",c:"war",f:"leoman",w:55,d:"Ostatni wierni Wichru, gotowi na wszystko."},leo_rid:{n:"Je\u017Ad\u017Acy pustyni",c:"cav",f:"leoman",w:30,d:"Lekka jazda, kt\xF3ra zna ka\u017Cd\u0105 wydm\u0119."},leo_fan:{n:"Fanatycy",c:"hor",f:"leoman",w:15,d:"T\u0142um wiernych, kt\xF3ry poszed\u0142 za Leomanem do Y\u2019Ghatanu."},let_inf:{n:"Piechota Letheru",c:"inf",f:"lether",w:50,d:"Zawodowa armia Kr\xF3lestwa, op\u0142acana \u2013 jak wszystko w Letherze \u2013 monet\u0105."},let_hvy:{n:"Ci\u0119\u017Cka piechota",c:"hvy",f:"lether",w:10,d:"Opancerzone brygady stolicy."},let_xbow:{n:"Kusznicy Letheru",c:"rng",f:"lether",w:20,d:"Strzelcy armii kr\xF3lewskiej."},let_cav:{n:"Jazda Letheru",c:"cav",f:"lether",w:15,d:"Konnica, kt\xF3ra od pokole\u0144 \u015Bciera si\u0119 z Awl\u2019danem na wschodnich r\xF3wninach."},let_mag:{n:"Magowie Letheru",c:"mag",f:"lether",w:5,d:"Czarodzieje Ceda i jego uczniowie."},edu_war:{n:"Wojownicy Tiste Edur",c:"war",f:"edur",w:90,d:"Plemiona Edur z p\xF3\u0142nocnych las\xF3w, zjednoczone przez Hannana Mosaga."},edu_kris:{n:"K\u2019risnan",c:"mag",f:"edur",w:10,d:"Czarnoksi\u0119\u017Cnicy Edur, czerpi\u0105cy moc od Okaleczonego Boga \u2013 za straszliw\u0105 cen\u0119."},edu_con:{n:"Letheryjscy poborowi",c:"hor",f:"edur",w:0,sym:"coin",d:"Pob\xF3r z podbitego Letheru, walcz\u0105cy pod batem nowych pan\xF3w."},awl_war:{n:"Wojownicy Awl",c:"war",f:"awl",w:85,d:"Koczownicze klany Awl\u2019danu, prowadzone przez Czerwon\u0105 Mask\u0119."},awl_kc:{n:"K\u2019Chain Che\u2019Malle",c:"mon",f:"awl",w:15,sym:"claw",d:"Pradawne jaszczurze istoty, kt\xF3re posz\u0142y za Czerwon\u0105 Mask\u0105."},bol_leg:{n:"Legion Evertine",c:"hvy",f:"bolkando",w:55,d:"Armia kr\xF3lowej Abrastal."},bol_inf:{n:"Piechota Bolkando",c:"inf",f:"bolkando",w:30,d:"Lekka piechota kr\xF3lestwa."},bol_rng:{n:"\u0141ucznicy Bolkando",c:"rng",f:"bolkando",w:15,d:"Strzelcy z pogranicza."},per_grey:{n:"Szare He\u0142my",c:"hvy",f:"perish",w:70,d:"Rycerze Wilk\xF3w Zimy z Perish \u2013 zakon wojny, kt\xF3ry ma w\u0142asne zamiary."},per_cav:{n:"Jazda Szarych He\u0142m\xF3w",c:"cav",f:"perish",w:30,d:"Konni rycerze zakonu."},asa_kol:{n:"Armia Kolanse",c:"inf",f:"assail",w:55,d:"\u017Bo\u0142nierze podbitego Kolanse, pos\u0142uszni swym S\u0119dziom."},asa_xbow:{n:"Kusznicy Kolanse",c:"rng",f:"assail",w:20,d:"Strzelcy armii Kolanse."},asa_hvy:{n:"Stra\u017Cnicy Serca",c:"hvy",f:"assail",w:15,d:"Ci\u0119\u017Ckozbrojna stra\u017C, kt\xF3ra pilnuje tego, co S\u0119dziowie ukryli w Kolanse."},asa_fa:{n:"Forkrul Assail",c:"eli",f:"assail",w:10,d:"Sami S\u0119dziowie: nieludzko silni i przekonani o swojej sprawiedliwo\u015Bci."},dg_cult:{n:"Wyznawcy",c:"hor",f:"dyinggod",w:65,d:"T\u0142um upojony krwi\u0105 i obietnic\u0105 Umieraj\u0105cego Boga."},dg_guard:{n:"Stra\u017Cnicy kultu",c:"inf",f:"dyinggod",w:35,d:"Uzbrojeni kap\u0142ani i ich s\u0142udzy."},hou_light:{n:"Ogary \u015Awiat\u0142a",c:"mon",f:"hounds",w:100,d:"Bestie z obcego kr\xF3lestwa, p\u0142on\u0105ce bia\u0142ym \u015Bwiat\u0142em."},nah_war:{n:"Wojownicy Nah\u2019ruk",c:"mon",f:"nahruk",w:100,d:"Jaszczurza armia K\u2019Chain Nah\u2019ruk \u2013 stal, ogie\u0144 i bezlitosny porz\u0105dek."},wild_mil:{n:"Miejscowi obro\u0144cy",c:"inf",f:"wild",w:100,d:"Koczownicy, rozb\xF3jnicy i milicje bez w\u0142adcy."}},El={bramy:{malazan:{mal_inf:42,mal_cav:26,mal_hvy:10,mal_mar:8,mal_xbow:6,mal_sap:5,mal_mag:3}},lancuchy:{malazan:{mal_inf:58,mal_mar:12,mal_hvy:10,mal_xbow:9,mal_sap:5,mal_cav:4,mal_mag:2}},lowcy:{malazan:{mal_inf:44,mal_mar:16,mal_hvy:12,mal_khu:10,mal_xbow:8,mal_sap:6,mal_cav:2,mal_mag:2}},wicher:{malazan:{mal_mar:42,mal_hvy:18,mal_inf:14,mal_sap:12,mal_khu:6,mal_xbow:5,mal_mag:3},edur:{edu_war:55,edu_con:35,edu_kris:10}},pyl:{malazan:{mal_mar:38,mal_hvy:22,mal_inf:16,mal_khu:10,mal_sap:9,mal_xbow:3,mal_mag:2},edur:{edu_war:70,edu_con:20,edu_kris:10}},okaleczony:{malazan:{mal_mar:38,mal_hvy:22,mal_inf:16,mal_khu:10,mal_sap:9,mal_xbow:3,mal_mag:2}}};var Si={recruit:12,upkeep:.3,inc:.04},Kp={plains:1,forest:1.15,hills:1.25,mountains:1.5,desert:1.1,steppe:1,swamp:1.2,jungle:1.25,tundra:1.1,ice:1.4},Sa={plains:"r\xF3wniny",forest:"lasy",hills:"wzg\xF3rza",mountains:"g\xF3ry",desert:"pustynia",steppe:"step",swamp:"mokrad\u0142a",jungle:"d\u017Cungla",tundra:"tundra",ice:"lodowiec"},Nt={strike:{name:"Uderzenie grot\u0105",cost:4,range:2,icon:"\u26A1",desc:"Mag uderza moc\u0105 groty w wrog\u0105 armi\u0119 odleg\u0142\u0105 o najwy\u017Cej 2 prowincje."},travel:{name:"Podr\xF3\u017C grot\u0105",cost:6,range:8,icon:"\u{1F300}",desc:"Mag otwiera przej\u015Bcie przez grot\u0119 i przenosi oddzia\u0142y do w\u0142asnej prowincji odleg\u0142ej o najwy\u017Cej 8 krok\xF3w."},heal:{name:"Uzdrowienie",cost:3,range:0,icon:"\u271A",desc:"Leczy rannych bohater\xF3w w prowincji maga i stawia na nogi cz\u0119\u015B\u0107 rannych \u017Co\u0142nierzy."}},Al=[...Object.keys(Mi),"inactive"],js=30,Zt=[{name:"\u0141atwy",inc:1.3,mp:1.35,grace:3,margin:1.6},{name:"Normalny",inc:1,mp:1,grace:1,margin:1.3},{name:"Trudny",inc:.9,mp:.9,grace:0,margin:1.1}],zl=.12,Cl=3,Jp=1,Gs=Object.keys(Ws),Ze=Gs.length,Qp=new Set(["plains","steppe","desert"]),em=new Set(["forest","jungle","swamp","mountains"]),tm=new Set(["hills","mountains","forest","jungle"]),Ta=[35,70,120],Ea=.2,Vn=3,Ut=n=>{let e=0;for(let t of n)e+=t[1];return e};function Mn(n,e,t){let i=n.map(([r])=>[r,0]),s=Math.max(0,Math.round(e));for(let r=0;r<8&&s>0;r++){let o=0;if(n.forEach(([,c],h)=>{c>0&&(!t||i[h][1]<t[h][1])&&(o+=c)}),o<=0)break;let a=[],l=0;n.forEach(([,c],h)=>{if(c<=0||t&&i[h][1]>=t[h][1])return;let f=s*c/o,p=t?t[h][1]-i[h][1]:1/0,m=Math.min(Math.floor(f),p);i[h][1]+=m,l+=m,m<p&&a.push([f-Math.floor(f),h])}),s-=l,a.sort((c,h)=>h[0]-c[0]);for(let[,c]of a){if(s<=0)break;(!t||i[c][1]<t[c][1])&&(i[c][1]++,s--)}}return i.filter(([,r])=>r>0)}function ba(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ma=n=>String(n).replace(/'/g,"\u2019"),$s=class{constructor(e,t=Date.now()%1e9){this.D=e,this.P=e.provinces,this.N=this.P.length,e._norm||(this.P.forEach(i=>{i.n=Ma(i.n)}),e.places.forEach(i=>{i[0]=Ma(i[0])}),e._norm=!0),this.F=Al.map(i=>i==="inactive"?{key:i,name:"Poza rozdzia\u0142em",short:"\u2014",color:"#3b3a35",emblem:["star","#222","#555"],passive:!0,traits:{},desc:""}:{key:i,...Mi[i]}),this.K=this.F.length,this.fidx=Object.fromEntries(Al.map((i,s)=>[i,s])),this.INACTIVE=this.fidx.inactive,this.WILD=this.fidx.wild,this.placeMap=new Map,this.P.forEach((i,s)=>{this.placeMap.has(i.n)||this.placeMap.set(i.n,s)}),e.places.forEach(i=>this.placeMap.set(i[0],i[5])),this.fullAdj=this.P.map(i=>i.nb.concat(i.sea)),this.seed=t,this.rng=ba(t),this.log=[],this.listeners=[],this.adj=this.fullAdj,this.active=new Uint8Array(this.N).fill(1),this.UT=Ze,this.U=Gs.map(i=>({id:i,...Ws[i],C:Hn[Ws[i].c]})),this.uidx=Object.fromEntries(Gs.map((i,s)=>[i,s]))}chapter(e){return bn.find(t=>t.id===e)}placeProv(e){let t=this.placeMap.get(Ma(e));return t===void 0?-1:t}newGame(e,t,i=Date.now()%1e9,s=1){let r=this.chapter(e),o=this.N,a=this.P,l=this.fidx;this.ch=r,this.chId=r.id,this.turn=0,this.player=l[t],this.diff=s,this.dOn=!1,this.seed=i,this.rng=ba(i);let c=this.rng;this.active=Uint8Array.from(a.map(d=>r.focus.includes(d.k)?1:0)),this.adj=this.fullAdj.map((d,u)=>this.active[u]?d.filter(w=>this.active[w]):[]),this.owner=new Int16Array(o);for(let d=0;d<o;d++)this.owner[d]=this.active[d]?this.WILD:this.INACTIVE;let h=new Uint8Array(o);for(let d=0;d<o;d++)if(this.active[d]){let u=r.owners[a[d].tag];u&&(this.owner[d]=l[u],h[d]=1)}for(let d=0;d<o;d++)if(this.active[d]&&!h[d])for(let u of a[d].tg){let w=r.owners[u];if(w){this.owner[d]=l[w];break}}let f=new Uint8Array(o);for(let[d,u,w,_]of r.areas||[]){let A=this.placeProv(d);if(A<0||!this.active[A])continue;let C=0;for(let M of this.bfsOrder(A,40)){if(C>=w)break;f[M]||_&&_.skipRoot&&M===A||(_&&_.over||this.owner[M]===this.WILD)&&(this.owner[M]=l[u],f[M]=1,C++)}}this.army=new Int32Array(o),this.locked=new Int32Array(o),this.ut=new Int32Array(o*Ze),this.lockT=new Int32Array(o*Ze),this.fort=new Uint8Array(o),this.fortT=new Int16Array(o).fill(-1),this.held=new Int16Array(o).fill(999),this.cs=this.F.map((d,u)=>({gold:0,manpower:0,moc:4,alive:!1,capital:-1,relations:{},allies:[],truce:{},buffs:[],qb:0,whirl:!1,monster:!!d.monster,aggr:.5+c()*.8,name:r.names&&r.names[d.key]||d.name})),this.setupMixes();for(let d=0;d<o;d++)this.owner[d]!==this.INACTIVE&&(this.cs[this.owner[d]].alive=!0);for(let d=0;d<this.K;d++)this.cs[d].alive&&d!==this.WILD&&(this.cs[d].capital=this.pickCapital(d));for(let[d,u]of Object.entries(r.capitals||{})){let w=this.placeProv(u);w>=0&&this.owner[w]===l[d]&&(this.cs[l[d]].capital=w)}this.wars={},this.sworn={},this.chWars={};for(let[d,u]of r.sworn||[])this.sworn[this.key(l[d],l[u])]=1;for(let[d,u]of r.wars||[])this.startWar(l[d],l[u]),this.chWars[this.key(l[d],l[u])]=1,this.setRelation(l[d],l[u],-50);for(let[d,u]of r.alliances||[])this.formAlliance(l[d],l[u],!0);for(let[d,u,w]of r.relations||[])this.setRelation(l[d],l[u],w);for(let d of r.whirlwind||[])this.cs[l[d]].whirl=!0;for(let d=0;d<this.K;d++)this.cs[d].monster&&this.cs[d].alive&&this.monsterWars(d);let p=this.countryNeighbours();for(let d=0;d<this.K;d++)for(let u of p[d])if(this.cs[d].relations[u]===void 0){let w=Math.round((c()-.45)*30);this.setRelation(d,u,w)}this.heroes=[];for(let[d,u,w]of r.heroes)this.addHero(d,u,w);let m=new Set;for(let d of Object.values(r.goals))for(let u of(d.places||[]).concat(d.place?[d.place]:[]))m.add(this.placeProv(u));let y={...r.armies};for(let[d,u,w]of r.stacks||[]){let _=l[u];if(!this.cs[_].alive)continue;let A=this.nearestOwned(this.placeProv(d),_);if(A<0)continue;let C=Math.min(w,y[u]||0);this.addMix(A,_,C),y[u]=(y[u]||0)-C}for(let d=0;d<this.K;d++){let u=y[this.F[d].key]||0;u<=0||!this.cs[d].alive||this.distribute(d,u,m)}for(let d=0;d<this.K;d++)if(this.cs[d].alive&&d!==this.WILD){let u=this.economy(d),w=(u.upkeep*1.8+12)*(this.T(d).incomeMul||1);u.income>w&&(this.cs[d].im=w/u.income),this.cs[d].sub=Math.max(0,Math.round(u.upkeep*.95-u.income*(this.cs[d].im||1)));let _=this.economy(d);this.cs[d].gold=Math.round(_.income*5+25),this.cs[d].manpower=Math.round(_.mpCap*.5)}this.dOn=!0;let g=this.economy(this.player);this.cs[this.player]&&(this.cs[this.player].manpower=Math.round(g.mpCap*.5)),this.fired={},this.log=[],this.result=null,this.offers=[],this.emit("start")}bfsOrder(e,t=1e9){let i=new Set([e]),s=[e];for(let r=0;r<s.length&&s.length<t*4;r++)for(let o of this.adj[s[r]])i.has(o)||(i.add(o),s.push(o));return s}dist(e,t,i=()=>!0){let s=new Map([[e,0]]),r=[e];for(let o=0;o<r.length;o++){let a=r[o],l=s.get(a);if(!(l>=t))for(let c of this.adj[a])s.has(c)||(s.set(c,l+1),i(c)&&r.push(c))}return s}pickCapital(e){let t=-1,i=-1;for(let s=0;s<this.N;s++)if(this.owner[s]===e){let r=this.P[s].w+(this.P[s].kind==="city"?250:this.P[s].kind==="town"?60:0);r>i&&(i=r,t=s)}return t}distribute(e,t,i){let s=this.provincesOf(e);if(!s.length)return;let r=this.cs[e].capital,o=s.map(c=>{let h=Math.sqrt(this.P[c].p+1)*(c===r?3:1)*(i.has(c)?2:1);for(let f of this.adj[c])if(this.atWar(e,this.owner[f])){h*=1.8;break}return h}),a=o.reduce((c,h)=>c+h,0),l=t;s.forEach((c,h)=>{let f=Math.floor(t*o[h]/a);this.addMix(c,e,f),l-=f}),this.addMix(r>=0?r:s[0],e,l)}setupMixes(){let e=El[this.chId]||{};for(let t=0;t<this.K;t++){let i=this.F[t].key,s=this.cs[t],r=e[i],o=r?Object.entries(r).map(([g,d])=>[this.uidx[g],d]):this.U.map((g,d)=>[d,g.f===i?g.w:0]).filter(([,g])=>g>0);o.length||(o=[[this.uidx.wild_mil,1]]);let a=0,l=0,c=0,h=0,f=0;for(let[g,d]of o){let u=this.U[g].C;a+=d,l+=d*u.atk,c+=d*u.def,h+=d*u.cost,f+=d*u.upk}s.mix=o,s.na=a/l,s.nd=a/c,s.nc=a/h,s.nu=f>0?a/f:0;let p=o.filter(([g])=>this.U[g].c!=="mon"),m=0,y=0;for(let[g,d]of p)m+=d,y+=d*this.U[g].C.cost;s.rmix=p.length?p:o,s.rcf=m?y/m*s.nc:1}}nearestOwned(e,t){if(e>=0&&this.owner[e]===t)return e;if(e>=0){for(let i of this.bfsOrder(e))if(this.owner[i]===t)return i}return this.cs[t].capital}addHero(e,t,i){let s=$e[e];if(!s)return null;let r=this.fidx[i||s.f],o=this.heroes.find(l=>l.key===e),a=this.nearestOwned(this.placeProv(t),r);return a<0?null:o?o.dead||o.gone?null:(o.loc=a,o.f=r,o):(o={key:e,f:r,loc:a,wound:0,dead:!1,gone:!1,cd:0,cast:-1,moved:-1,atkB:0},this.heroes.push(o),o)}fname(e){return this.cs?this.cs[e].name:this.F[e].name}sname(e){let t=this.fname(e),i=this.F[e];return t!==i.name&&t.length<=14?t:i.short||t}T(e){return this.F[e].traits||{}}passive(e){return!!this.F[e].passive}bsum(e,t){let i=0;for(let s of this.cs[e].buffs)s[t]&&(i+=s[t]);return i}bmul(e,t){let i=1;for(let s of this.cs[e].buffs)s[t]&&(i*=s[t]);return i}quality(e){return(this.T(e).quality||1)+this.cs[e].qb+this.bsum(e,"q")}recruitCost(e){return Si.recruit*(this.T(e).recruitCost||1)*this.bmul(e,"rc")}provincesOf(e){let t=[];for(let i=0;i<this.N;i++)this.owner[i]===e&&t.push(i);return t}provincesCount(e){let t=0;for(let i=0;i<this.N;i++)this.owner[i]===e&&t++;return t}month(){return this.turn+1}date(){return`Miesi\u0105c ${this.turn+1}`}key(e,t){return e<t?`${e}|${t}`:`${t}|${e}`}atWar(e,t){return!!this.wars[this.key(e,t)]}hostile(e,t){return e!==t&&(t===this.WILD||e===this.WILD||this.atWar(e,t))}enemiesOf(e){let t=[];for(let i in this.wars){let[s,r]=i.split("|").map(Number);s===e?t.push(r):r===e&&t.push(s)}return t}allied(e,t){return this.cs[e].allies.includes(t)}isSworn(e,t){return!!this.sworn[this.key(e,t)]}relation(e,t){return this.cs[e].relations[t]||0}setRelation(e,t,i){this.cs[e].relations[t]=i,this.cs[t].relations[e]=i}addRelation(e,t,i){this.setRelation(e,t,Math.max(-100,Math.min(100,this.relation(e,t)+i)))}truceLeft(e,t){return Math.max(0,(this.cs[e].truce[t]||0)-this.turn)}militia(e){return(1+Math.min(8,this.P[e].p/1e5))*(this.owner[e]===this.WILD?1.25:1)}integration(e){return Math.min(1,.4+this.held[e]/24)}provIncome(e){let t=this.owner[e];return this.P[e].w*Si.inc*this.integration(e)*(this.T(t).incomeMul||1)*this.bmul(t,"inc")*(this.cs[t].im||1)}economy(e){let t=0,i=0,s=0,r=0,o=0,a=0;for(let g=0;g<this.N;g++)if(this.owner[g]===e&&(t+=this.provIncome(g),i+=this.P[g].p,s+=this.army[g],r++,this.army[g])){let d=g*Ze;for(let u=0;u<Ze;u++){let w=this.ut[d+u];w&&(o+=w*this.U[u].C.upk,this.U[u].c==="mag"&&(a+=w))}}let l=this.T(e),c=l.mpMul||1,h=l.noUpkeep?0:o*(this.cs[e].nu||0)*Si.upkeep*(l.upkeepMul||1),f=(l.mocBase||0)+a*.1;for(let g of this.heroesOf(e))this.wounded(g)||(f+=($e[g.key].magic||0)*.3);let p=r&&this.cs[e].sub||0,m=e===this.player&&this.dOn?Zt[this.diff||0]||Zt[1]:null;m&&(t*=m.inc);let y=m?m.mp:1;return{income:t+p,sub:p,upkeep:h,net:t+p-h,mpRegen:i/1e6*2*c*y,mpCap:(i/1e6*20*c+10)*y,units:s,provs:r,pop:i,mocRegen:f}}countryNeighbours(){let e=Array.from({length:this.K},()=>new Set);for(let t=0;t<this.N;t++){let i=this.owner[t];if(i!==this.INACTIVE)for(let s of this.adj[t]){let r=this.owner[s];i!==r&&e[i].add(r)}}return e}power(e){if(this._pow)return this._pow[e];let t=0;for(let i=0;i<this.N;i++)this.owner[i]===e&&(t+=this.army[i]);return t*this.quality(e)}cachePower(){let e=new Float64Array(this.K);for(let t=0;t<this.N;t++)e[this.owner[t]]+=this.army[t];for(let t=0;t<this.K;t++)e[t]*=this.quality(t);this._pow=e}uc(e,t){return this.ut[e*Ze+t]}comp(e){let t=[],i=e*Ze;for(let s=0;s<Ze;s++)this.ut[i+s]>0&&t.push([s,this.ut[i+s]]);return t}movComp(e){let t=[],i=e*Ze;for(let s=0;s<Ze;s++){let r=this.ut[i+s]-this.lockT[i+s];r>0&&t.push([s,r])}return t}addU(e,t,i,s=!1){i=Math.round(i),!(i<=0)&&(this.ut[e*Ze+t]+=i,this.army[e]+=i,s&&(this.lockT[e*Ze+t]+=i,this.locked[e]+=i))}addList(e,t,i=!1){for(let[s,r]of t)this.addU(e,s,r,i)}addMix(e,t,i,s=!1){i>0&&this.addList(e,Mn(this.cs[t].mix,i),s)}clearProv(e){let t=e*Ze;this.ut.fill(0,t,t+Ze),this.lockT.fill(0,t,t+Ze),this.army[e]=0,this.locked[e]=0}syncLock(e){let t=e*Ze,i=0;for(let s=0;s<Ze;s++)this.lockT[t+s]>this.ut[t+s]&&(this.lockT[t+s]=this.ut[t+s]),i+=this.lockT[t+s];this.locked[e]=i}removeN(e,t,i=!0){if(t=Math.min(Math.round(t),this.army[e]),t<=0)return[];let s=this.comp(e),r=e*Ze,o=Mn(s.map(([a,l])=>[a,i?l/this.U[a].C.def:l]),t,s);for(let[a,l]of o)this.ut[r+a]-=l,this.army[e]-=l;return this.syncLock(e),o}cutList(e,t){if(t<=0)return[];let i=Mn(e.map(([r,o])=>[r,o/this.U[r].C.def]),t,e),s=new Map(i);for(let r of e)r[1]-=s.get(r[0])||0;return i}takeMove(e,t,i){let s=this.movComp(e),r=e*Ze,o;if(i){let a=new Map(s);o=i.map(([l,c])=>[l,Math.max(0,Math.min(Math.round(c),a.get(l)||0))]).filter(([,l])=>l>0)}else o=Mn(s,Math.min(t,this.movable(e)),s);for(let[a,l]of o)this.ut[r+a]-=l,this.army[e]-=l;return o}share(e,t){let i=this.movComp(e);i.length||(i=this.comp(e)),i.length||(i=this.cs[this.owner[e]].mix);let s=Ut(i)||1;return i.map(([r,o])=>[r,o*t/s])}mainUnit(e){let t=-1,i=0,s=e*Ze;for(let r=0;r<Ze;r++){let o=this.ut[s+r]*(1+.15*this.U[r].C.atk);o>i&&(i=o,t=r)}return t}troopAtk(e,t,i,s,r){let o=this.P[i],a=o.kind==="city"||o.kind==="town",l=Qp.has(o.t),c=em.has(o.t),h=0;for(let[f,p]of t){let m=this.U[f],y=m.c,g=m.C.atk;y==="cav"?g*=l?1.25:c?.75:1:y==="sap"&&a?g*=1.7:y==="mag"&&s&&(g*=.5),r&&y!=="fly"&&(g*=.8),h+=p*g}return h*this.cs[e].na}troopDef(e,t){let i=this.owner[e],s=this.P[e],r=s.kind==="city"||s.kind==="town",o=tm.has(s.t),a=e*Ze,l=0;for(let c=0;c<Ze;c++){let h=this.ut[a+c];if(!h)continue;let f=this.U[c],p=f.c,m=f.C.def;p==="hvy"&&r||p==="rng"&&(o||r)?m*=1.2:p==="mag"&&t&&(m*=.5),l+=h*m}return l*this.cs[i].nd}unitCost(e,t){return this.recruitCost(e)*this.U[t].C.cost*this.cs[e].nc}unitUpkeep(e,t){return this.T(e).noUpkeep?0:Si.upkeep*(this.T(e).upkeepMul||1)*this.U[t].C.upk*(this.cs[e].nu||0)}unitStr(e,t){return{atk:this.U[t].C.atk*this.cs[e].na*this.quality(e),def:this.U[t].C.def*this.cs[e].nd*this.quality(e)}}mixCost(e){return this.recruitCost(e)*(this.cs[e].rcf||1)}recruitable(e){let t=this.F[e].key,i=new Set(this.cs[e].mix.map(([s])=>s));for(let s=0;s<this.N;s++)if(this.owner[s]===e&&this.army[s])for(let[r]of this.comp(s))i.add(r);return[...i].filter(s=>this.U[s].c!=="mon"&&this.U[s].f===t)}fortCost(e){return this.fort[e]>=Vn?1/0:Ta[this.fort[e]]}canFort(e,t){return this.owner[t]===e&&this.fort[t]<Vn&&this.fortT[t]!==this.turn&&this.cs[e].gold>=this.fortCost(t)}buildFort(e,t){return this.canFort(e,t)?(this.cs[e].gold-=this.fortCost(t),this.fort[t]++,this.fortT[t]=this.turn,this.emit("fort",{i:t,k:e,level:this.fort[t]}),!0):!1}H(e){return $e[e.key]}heroByKey(e){return this.heroes.find(t=>t.key===e)}heroUp(e){return e&&!e.dead&&!e.gone}wounded(e){return e.wound>this.turn}heroesOf(e){return this.heroes.filter(t=>t.f===e&&this.heroUp(t))}heroesAt(e,t){return this.heroes.filter(i=>i.loc===e&&this.heroUp(i)&&(t===void 0||i.f===t))}canHeroMove(e){return this.heroUp(e)&&e.moved!==this.turn}noMagicAt(e,t){return!!this.P[e].ot||t.some(i=>this.H(i).otataral&&this.heroUp(i))}heroBonus(e,t,i,s){let r=0,o=0,a=!1;for(let l of e){if(!this.heroUp(l)||this.wounded(l))continue;let c=this.H(l);r+=(c[t]||0)+(t==="atk"?l.atkB:0),i&&t==="atk"&&(r+=c.siege||0),c.magic&&!s&&(r+=.02*c.magic,o+=.8*c.magic),c.dragnipur&&(a=!0)}return{pct:Math.max(-.5,Math.min(Jp,r)),flat:o,drag:a}}heroFate(e,t){let i=this.H(e),s=this.rng()<(i.hardy?zl/2:zl);return s&&i.reborn?(e.atkB+=.06,e.wound=this.turn+2,this.note(`${i.name} ginie\u2026 i powstaje zn\xF3w, silniejszy ni\u017C przedtem.`,[e.f]),"reborn"):s&&!i.immortal?(this.killHero(e,t),"dead"):(e.wound=this.turn+1+Cl,"wounded")}killHero(e,t){this.heroUp(e)&&(e.dead=!0,this.note(`${this.H(e).name} ginie${t?" \u2013 "+t:""}.`,[e.f]),this.emit("heroDead",e))}defMods(e){let t=this.owner[e],i=this.P[e],s=this.T(t),r=(Kp[i.t]||1)*1.25;return i.kind==="city"?r*=1.3+(s.cityDef||0):i.kind==="town"&&(r*=1.15+(s.cityDef||0)*.4),this.cs[t].capital===e&&(r*=1.15),this.fort[e]&&(r*=1+Ea*this.fort[e]),this.cs[t].whirl&&(i.tag==="raraku"||i.tg.includes("raraku"))&&(r*=1+(s.whirlwind||.4)),r}defense(e,t=[]){let i=this.owner[e],s=this.heroesAt(e,i),r=this.noMagicAt(e,s.concat(t)),o=this.heroBonus(s,"def",!1,r);return((this.troopDef(e,r)+this.militia(e))*this.quality(i)*(1+o.pct)+o.flat)*this.defMods(e)}attack(e,t,i,s=[],r=null){let o=this.owner[e],a=this.P[t],l=this.T(o),c=a.kind==="city"||a.kind==="town",h=this.noMagicAt(t,s.concat(this.heroesAt(t,this.owner[t]))),f=this.heroBonus(s,"atk",c,h),p=r||this.share(e,i),m=Ut(p),y=this.troopAtk(o,p,t,h,!this.P[e].nb.includes(t))*this.quality(o)*(1+f.pct)+(m>0?f.flat:0);return c&&l.munitions&&(y*=1+l.munitions),y}winChance(e,t,i,s=[],r=null){let o=this.attack(e,t,i,s,r)/Math.max(this.defense(t,s),.01);return Math.max(0,Math.min(1,(o-.67)/(1.5-.67)))}recruit(e,t,i,s=-1){let r=this.cs[e],o=this.T(e);if(this.owner[t]!==e||i<=0||o.noRecruit||s>=0&&(this.U[s].f!==this.F[e].key||this.U[s].c==="mon"))return 0;let a=s>=0?this.unitCost(e,s):this.mixCost(e);return i=Math.min(i,Math.floor(r.gold/a),Math.floor(r.manpower)),i<=0?0:(r.gold-=i*a,r.manpower-=i,s>=0?this.addU(t,s,i,!0):this.addList(t,Mn(r.rmix,i),!0),i)}movable(e){return Math.max(0,this.army[e]-this.locked[e])}canMove(e,t){let i=this.owner[e];if(e===t||!this.adj[e].includes(t))return!1;let s=this.owner[t];return s===i||this.hostile(i,s)}move(e,t,i,s=[],r=null){let o=this.owner[e];r&&(i=Ut(r)),i=Math.max(0,Math.min(i,this.movable(e)));let a=s.map(c=>this.heroByKey(c)).filter(c=>c&&c.f===o&&c.loc===e&&this.canHeroMove(c));if(!this.canMove(e,t))return null;if(this.owner[t]===o){if(i<=0&&!a.length)return null;let c=i>0?this.takeMove(e,i,r):[];this.addList(t,c,!0);for(let h of a)h.loc=t,h.moved=this.turn;return{type:"move",n:Ut(c),heroes:a.map(h=>h.key)}}return i<=0?null:this.battle(e,t,i,a,r)}battle(e,t,i,s,r=null){let o=this.owner[e],a=this.owner[t],l=this.rng,c=this.heroesAt(t,a),h=this.takeMove(e,i,r);if(i=Ut(h),i<=0)return null;let f=h.map(E=>E.slice()),p=this.attack(e,t,i,s,h)*(.8+l()*.4),m=this.defense(t,s)*(.8+l()*.4),y=s.some(E=>this.H(E).dragnipur&&!this.wounded(E)),g=c.some(E=>this.H(E).dragnipur&&!this.wounded(E)),d=(this.T(o).lossMul||1)*(g?1.3:1),u=(this.T(a).lossMul||1)*(y?1.3:1),w=this.army[t],_=this.comp(t);for(let E of s)E.moved=this.turn;let A,C=[];if(p>m){let E=Math.max(0,Math.min(i-1,Math.round(i*.35*m/p*d))),k=this.cutList(h,E),x=Math.floor(w*.25),T=this.adj[t].filter(I=>this.owner[I]===a&&I!==t),D=T.length?T[Math.floor(l()*T.length)]:-1,G=[];x>0&&D>=0&&(G=Mn(_,x,_),this.addList(D,G));for(let I of c){let W=this.heroFate(I,"poleg\u0142 w obronie: "+this.P[t].n);C.push([I.key,W]),this.heroUp(I)&&(I.loc=D>=0?D:this.refuge(t,a),I.loc<0&&this.killHero(I,"pojmany"))}let ie=new Map(G),R=_.map(([I,W])=>[I,W-(ie.get(I)||0)]).filter(([,I])=>I>0);this.clearProv(t),this.addList(t,h,!0);for(let I of s)I.loc=t;this.conquer(t,o,a),A={type:"win",lossA:E,lossB:w-Ut(G),lostA:k,lostB:R,fled:Ut(G)}}else{let E=Math.min(i,Math.round(i*(.4+l()*.3)*d)),k=Math.min(w,Math.round(w*.35*p/Math.max(m,.01)*u)),x=this.cutList(h,E);this.addList(e,h,!0);let T=this.removeN(t,k);for(let D of s)C.push([D.key,this.heroFate(D,"poleg\u0142 w ataku na: "+this.P[t].n)]);A={type:"loss",lossA:E,lossB:Ut(T),lostA:x,lostB:T}}Object.assign(A,{from:e,to:t,a:o,b:a,n:i,fates:C,heroes:s.map(E=>E.key),sent:f,defComp:_,defHeroes:c.map(E=>E.key)});let M=this.wars[this.key(o,a)];return M&&(M.lost[o]=(M.lost[o]||0)+A.lossA,M.lost[a]=(M.lost[a]||0)+A.lossB),this.emit("battle",A),A}refuge(e,t){for(let i of this.bfsOrder(e))if(i!==e&&this.owner[i]===t)return i;return-1}conquer(e,t,i){this.owner[e]=t,this.held[e]=0,this.fort[e]>0&&this.fort[e]--;let s=this.wars[this.key(t,i)];if(s&&(s.took[t]=(s.took[t]||0)+1),i!==this.WILD&&this.cs[i].capital===e){this.cs[i].gold=Math.round(this.cs[i].gold*.7),this.cs[i].capital=this.pickCapital(i);let r=`${this.turn}|${t}|${i}`;this._capMsg!==r&&(this._capMsg=r,this.note(`${this.fname(t)}: zdobyto ${this.P[e].n} \u2013 siedzib\u0119 w\u0142adzy wroga (${this.fname(i)})!`,[t,i]))}this.cs[t].capital<0&&(this.cs[t].capital=e),this.cs[t].alive||(this.cs[t].alive=!0),i!==this.WILD&&!this.provincesCount(i)&&this.eliminate(i,t),this.emit("owner",e)}eliminate(e,t){let i=this.cs[e];i.alive=!1,i.capital=-1;for(let s of this.enemiesOf(e))delete this.wars[this.key(e,s)];for(let s=0;s<this.K;s++)this.cs[s].allies=this.cs[s].allies.filter(r=>r!==e);i.allies=[];for(let s of this.heroesOf(e))s.dead=!0;this.note(`${this.fname(e)} przestaje istnie\u0107 \u2013 pokonane przez: ${this.fname(t)}.`,[e,t]),this.emit("eliminated",{f:e,by:t})}mageOk(e){return this.heroUp(e)&&!this.wounded(e)&&(this.H(e).magic||0)>0}spellBlocked(e){return this.mageOk(e)?e.cast===this.turn?"Ten mag rzuci\u0142 ju\u017C czar w tym miesi\u0105cu.":this.noMagicAt(e.loc,this.heroesAt(e.loc).filter(t=>t!==e))?"Otataral t\u0142umi tu magi\u0119.":null:"Mag jest ranny lub niedost\u0119pny."}spellTargets(e,t){let i=e.f;return t==="heal"?[e.loc]:t==="strike"?[...this.dist(e.loc,Nt.strike.range).keys()].filter(r=>r!==e.loc&&this.army[r]>0&&this.owner[r]!==this.WILD&&this.atWar(i,this.owner[r])&&!this.noMagicAt(r,this.heroesAt(r))):t==="travel"?[...this.dist(e.loc,Nt.travel.range).keys()].filter(r=>r!==e.loc&&this.owner[r]===i&&!this.noMagicAt(r,this.heroesAt(r))):[]}cast(e,t,i,s={}){let r=Nt[t],o=e.f,a=this.cs[o],l=this.H(e);if(this.spellBlocked(e)||a.moc<r.cost||!this.spellTargets(e,t).includes(i))return null;a.moc-=r.cost,e.cast=this.turn;let c={sp:t,h:e.key,target:i};if(t==="strike"){let h=Math.min(Math.floor(this.army[i]*.5),Math.round(2+.9*l.magic));c.lost=this.removeN(i,h),c.kill=Ut(c.lost),this.note(`${l.name} uderza moc\u0105 groty w ${this.P[i].n}: ginie ${h} oddz. (${this.fname(this.owner[i])}).`,[o,this.owner[i]])}else if(t==="travel"){let h=Math.min(this.movable(e.loc),s.n!==void 0?s.n:8+2*l.magic,8+2*l.magic),f=(s.heroes||[]).map(m=>this.heroByKey(m)).filter(m=>m&&m.f===o&&m.loc===e.loc&&m!==e&&this.canHeroMove(m)),p=this.takeMove(e.loc,h,null);this.addList(i,p,!0);for(let m of[e,...f])m.loc=i,m.moved=this.turn;c.n=Ut(p)}else if(t==="heal"){let h=this.heroesAt(i,o).filter(p=>this.wounded(p));for(let p of h)p.wound=0;let f=Math.round(2+.6*l.magic);this.addMix(i,o,f,!0),c.add=f,c.healed=h.map(p=>p.key)}return this.emit("spell",c),c}assassinReady(e){return this.heroUp(e)&&!this.wounded(e)&&this.H(e).type==="assassin"&&e.cd<=this.turn}assassinTargets(e){let t=this.dist(e.loc,2);return this.heroes.filter(i=>this.heroUp(i)&&i.f!==e.f&&this.atWar(e.f,i.f)&&t.has(i.loc))}assassinChance(e,t){let i=this.H(t),s=(this.H(e).skill||.3)+.15;return i.type==="assassin"&&(s-=.25),i.type==="ascendant"&&(s-=.3),i.immortal&&(s-=.1),this.P[t.loc].kind==="city"&&(s-=.05),Math.max(.05,Math.min(.85,s))}assassinate(e,t){if(!this.assassinReady(e)||!this.assassinTargets(e).includes(t))return null;e.cd=this.turn+4;let i=this.H(e),s=this.H(t),r=this.rng()<this.assassinChance(e,t),o={h:e.key,t:t.key,ok:r};if(r)s.immortal||s.type==="ascendant"?(t.wound=this.turn+5,o.fate="wounded",this.note(`${i.name} rani w zamachu: ${s.name}.`,[e.f,t.f])):(o.fate="dead",this.killHero(t,`zamach: ${i.name}`));else{let a=this.rng();a<.12&&!i.immortal?(o.self="dead",this.killHero(e,`nieudany zamach na: ${s.name}`)):a<.45&&(o.self="wounded",e.wound=this.turn+1+Cl),this.note(`Zamach na: ${s.name} nie powi\xF3d\u0142 si\u0119.`,[e.f,t.f])}return this.emit("assassin",o),o}startWar(e,t){e===t||this.atWar(e,t)||(this.wars[this.key(e,t)]={start:this.turn,took:{},lost:{},att:e},this.cs[e].allies=this.cs[e].allies.filter(i=>i!==t),this.cs[t].allies=this.cs[t].allies.filter(i=>i!==e))}monsterWars(e){for(let t=0;t<this.K;t++)t!==e&&t!==this.WILD&&t!==this.INACTIVE&&this.cs[t].alive&&(this.startWar(e,t),this.setRelation(e,t,-100))}canDeclareWar(e,t){return e!==t&&!this.atWar(e,t)&&this.cs[e].alive&&this.cs[t].alive&&t!==this.WILD&&t!==this.INACTIVE&&this.truceLeft(e,t)===0}declareWar(e,t,i=!1){if(!this.canDeclareWar(e,t))return!1;if(this.allied(e,t)&&this.breakAlliance(e,t),this.startWar(e,t),this.addRelation(e,t,-60),this.note(`${this.fname(e)} wypowiada wojn\u0119: ${this.fname(t)}.`,[e,t]),!i){for(let s of this.cs[t].allies.slice())if(!(s===e||this.allied(s,e)||this.atWar(s,e))){if(s===this.player){this.emit("allyCall",{ally:t,attacker:e});continue}this.relation(s,t)>-10&&(this.startWar(s,e),this.addRelation(s,e,-40),this.note(`${this.fname(s)} dotrzymuje sojuszu i staje do wojny przeciw: ${this.fname(e)}.`,[s,e]))}}for(let s of this.cs[t].allies)this.addRelation(s,e,-15);return this.emit("war",{a:e,b:t}),!0}joinWar(e,t){this.atWar(e,t)||(this.startWar(e,t),this.addRelation(e,t,-40),this.note(`${this.fname(e)} przyst\u0119puje do wojny przeciw: ${this.fname(t)}.`,[e,t]))}warScore(e,t){let i=this.wars[this.key(e,t)];return i?(i.took[e]||0)-(i.took[t]||0):0}peaceImpossible(e,t){return this.isSworn(e,t)||this.chWars[this.key(e,t)]&&this.turn<20||this.cs[e].monster||this.cs[t].monster||this.goalAgainst(e,t)||this.goalAgainst(t,e)}goalAgainst(e,t){if(e===this.player)return!1;let i=this.ch.goals[this.F[e].key];if(!i)return!1;if(i.type==="destroy")return this.fidx[i.faction]===t;if(i.type==="kill"){let s=this.heroByKey(i.hero);return!!s&&s.f===t&&this.heroUp(s)}return!1}makePeace(e,t){let i=this.key(e,t);return!this.wars[i]||this.peaceImpossible(e,t)?!1:(delete this.wars[i],this.cs[e].truce[t]=this.turn+15,this.cs[t].truce[e]=this.turn+15,this.addRelation(e,t,20),this.note(`Pok\xF3j: ${this.fname(e)} i ${this.fname(t)}.`,[e,t]),this.emit("peace",{a:e,b:t}),!0)}acceptsPeace(e,t){let i=this.wars[this.key(t,e)];if(!i||this.peaceImpossible(t,e))return!1;let s=this.warScore(e,t),r=this.turn-i.start,o=this.power(t),a=this.power(e),l=i.lost[e]||0,c=Math.max(1,a/Math.max(this.quality(e),.1)),h=l/(c+l);if(s<=-2||s<=0&&a<o*.7||h>.5&&s<=1)return!0;let f=Math.max(2,Math.round(this.provincesCount(t)*.25));return s>=f&&r>=3?this.rng()<.6:r>12&&s<=1?this.rng()<.35:r>20?this.rng()<.6:!1}acceptsAlliance(e,t){if(this.atWar(t,e)||this.allied(t,e)||this.cs[t].monster||this.cs[e].monster||this.passive(e))return!1;let i=this.relation(t,e),s=this.enemiesOf(t).some(r=>r!==this.WILD&&this.enemiesOf(e).includes(r));return i>=35||i>=10&&s||i>=20&&this.power(t)>this.power(e)*1.5}formAlliance(e,t,i=!1){this.allied(e,t)||(this.atWar(e,t)&&delete this.wars[this.key(e,t)],this.cs[e].allies.push(t),this.cs[t].allies.push(e),this.addRelation(e,t,15),i||this.note(`Sojusz: ${this.fname(e)} i ${this.fname(t)}.`,[e,t]))}breakAlliance(e,t){this.allied(e,t)&&(this.cs[e].allies=this.cs[e].allies.filter(i=>i!==t),this.cs[t].allies=this.cs[t].allies.filter(i=>i!==e),this.addRelation(e,t,-30),this.note(`${this.fname(e)} zrywa sojusz: ${this.fname(t)}.`,[e,t]))}gift(e,t,i){let s=this.cs[e];if(i=Math.min(i,Math.floor(s.gold)),i<=0)return 0;s.gold-=i,this.cs[t].gold+=i;let r=Math.max(this.economy(t).income,1);return this.addRelation(e,t,Math.min(25,Math.round(30*i/(r*3)))),i}endTurnEconomy(){for(let e=0;e<this.K;e++){let t=this.cs[e];if(!t.alive||e===this.INACTIVE)continue;let i=this.economy(e);if(t.gold+=i.net,t.manpower=Math.min(i.mpCap,t.manpower+i.mpRegen),t.moc=Math.min(js,t.moc+i.mocRegen),t.gold<0){let s=Math.ceil(-t.gold/Si.upkeep/6);this.shrinkArmy(e,s),t.gold=Math.min(0,t.gold*.5),e===this.player&&this.note("Brak z\u0142ota na \u017Co\u0142d \u2013 cz\u0119\u015B\u0107 oddzia\u0142\xF3w zdezerterowa\u0142a!",[e])}t.buffs=t.buffs.filter(s=>s.until>this.turn+1)}for(let e=0;e<this.N;e++)this.locked[e]=0,this.held[e]<999&&this.held[e]++;this.lockT.fill(0);for(let e=0;e<this.K;e++)for(let t in this.cs[e].relations){let i=this.cs[e].relations[t];i>0?this.cs[e].relations[t]=i-.25:i<0&&(this.cs[e].relations[t]=Math.min(0,i+.3))}this.turn++}shrinkArmy(e,t){let i=this.provincesOf(e).filter(s=>this.army[s]>0).sort((s,r)=>this.army[r]-this.army[s]);for(let s of i){if(t<=0)break;let r=Math.min(t,Math.ceil(this.army[s]*.3));this.removeN(s,r,!1),t-=r}}runEvents(){let e=[],t=this.fidx;return(this.ch.events||[]).forEach((i,s)=>{if(this.fired[s]||this.month()<i.turn)return;this.fired[s]=1;let r=i.f?t[i.f]:-1,o=!0;switch(i.type){case"war":{let a=t[i.a],l=t[i.b];if(i.aiOnly&&(a===this.player||l===this.player)){o=!1;break}o=this.declareWar(a,l);break}case"spawn":o=this.spawn(i);break;case"whirlwind":o=this.cs[r].alive,o&&(this.cs[r].whirl=!0);break;case"reinforce":{if(o=this.cs[r].alive,!o)break;let a=this.placeProv(i.place);(a<0||this.owner[a]!==r)&&(a=this.cs[r].capital),i.u&&this.uidx[i.u]!==void 0?this.addU(a,this.uidx[i.u],i.units):this.addMix(a,r,i.units),this.cs[r].sub=(this.cs[r].sub||0)+Math.round(i.units*Si.upkeep*(this.T(r).upkeepMul||1)*.8*10)/10,i.hero&&this.addHero(i.hero,this.P[a].n,i.f);break}case"betray":{if(o=this.cs[r].alive,!o)break;for(let a of i.vs.map(l=>t[l]))this.cs[a].alive&&(this.allied(r,a)&&this.breakAlliance(r,a),this.cs[r].truce[a]=0,this.cs[a].truce[r]=0,this.startWar(r,a),this.setRelation(r,a,-80));i.ally&&this.cs[t[i.ally]].alive&&this.formAlliance(r,t[i.ally],!0);break}case"buff":o=this.cs[r].alive,o&&(this.cs[r].qb+=i.quality);break;case"plague":{for(let a=0;a<this.N;a++)this.P[a].k===i.continent&&this.army[a]>0&&this.removeN(a,Math.round(this.army[a]*i.loss),!1);if(i.kill){let a=this.heroByKey(i.kill);this.heroUp(a)&&(a.dead=!0,this.emit("heroDead",a))}break}case"econ":o=this.cs[r].alive,o&&(this.cs[r].gold=Math.min(this.cs[r].gold,i.gold),this.cs[r].buffs.push({until:this.turn+i.turns,inc:i.mul}));break;case"heroLeave":{let a=this.heroByKey(i.hero);o=this.heroUp(a),o&&(a.gone=!0,r>=0&&(this.cs[r].qb+=i.quality||0));break}case"heroDie":{let a=this.heroByKey(i.hero);o=this.heroUp(a),o&&(a.dead=!0,this.emit("heroDead",a));break}}o&&(e.push({kind:"event",text:i.text,f:r>=0?r:void 0,type:i.type}),this.note(i.text,r>=0?[r,this.player]:[this.player],!0))}),e}spawn(e){let t=this.fidx[e.f],i=this.placeProv(e.place);if(i<0||!this.active[i])return!1;let s=new Set((e.allies||[]).map(a=>this.fidx[a])),r=[];for(let a of this.bfsOrder(i)){if(r.length>=(e.n||1))break;s.has(this.owner[a])&&this.owner[a]!==t||a!==i&&this.owner[a]!==this.WILD&&this.cs[this.owner[a]].capital===a||r.push(a)}if(!r.length)return!1;let o=this.cs[t];o.alive=!0,o.monster=!!(this.F[t].monster||e.monster);for(let a of r){let l=this.owner[a];for(let c of this.heroesAt(a,l))c.loc=this.refuge(a,l),c.loc<0&&(c.dead=!0);this.owner[a]=t,this.held[a]=0,this.clearProv(a),this.fort[a]=0,l!==this.WILD&&l!==t&&(this.cs[l].capital===a&&(this.cs[l].capital=this.pickCapital(l)),this.provincesCount(l)||this.eliminate(l,t))}this.addMix(r[0],t,Math.round(e.units*(r.length>1?.7:1)));for(let a=1;a<r.length;a++)this.addMix(r[a],t,Math.round(e.units*.3/(r.length-1)));o.capital=r[0],e.hero&&this.addHero(e.hero,this.P[r[0]].n,e.f),o.monster&&this.monsterWars(t);for(let a of s)this.cs[a].alive&&this.formAlliance(t,a,!0);for(let a of(e.wars||[]).map(l=>this.fidx[l]))this.cs[a].alive&&this.startWar(t,a);return this.emit("owner",r[0]),!0}drawCard(){if(this.month()%5!==0)return null;let e=this.rng,t=wa[Math.floor(e()*wa.length)],i=[];for(let h=0;h<this.K;h++)this.cs[h].alive&&!this.passive(h)&&!this.cs[h].monster&&h!==this.player&&i.push(h);let s=(e()<.4||!i.length)&&this.cs[this.player].alive?this.player:i[Math.floor(e()*i.length)];if(s===void 0)return null;let r=this.cs[s],o=this.economy(s),a="",l=this.provincesOf(s).filter(h=>this.army[h]>0).sort((h,f)=>this.army[f]-this.army[h]);switch(t.effect){case"darkness":r.buffs.push({until:this.turn+3,q:.15}),a="Armie zyskuj\u0105 +15% si\u0142y przez 3 miesi\u0105ce.";break;case"heal":{let h=this.heroesOf(s).filter(p=>this.wounded(p));h.forEach(p=>{p.wound=0});let f=Math.max(2,Math.round(o.units*.08));r.capital>=0&&this.addMix(r.capital,s,f),a=`${h.length?"Ranni bohaterowie wracaj\u0105 do zdrowia. ":""}W stolicy staje ${f} nowych oddz.`;break}case"plague":{let h=0;for(let f of l.slice(0,3)){let p=Math.round(this.army[f]*.12);this.removeN(f,p,!1),h+=p}a=`Zaraza zabiera ${h} oddz.`;break}case"scheme":{if(r.allies.length){let h=r.allies[Math.floor(e()*r.allies.length)];this.breakAlliance(s,h),a=`Sojusz z: ${this.fname(h)} rozpada si\u0119.`}else{let h=[...this.countryNeighbours()[s]].filter(f=>f!==this.WILD&&f!==this.INACTIVE);if(h.length){let f=h[Math.floor(e()*h.length)];this.addRelation(s,f,-30),a=`Stosunki z: ${this.fname(f)} gwa\u0142townie si\u0119 psuj\u0105.`}else a="Intryga nie znajduje ofiary."}break}case"assassinate":{let h=this.heroesOf(s).filter(f=>!this.wounded(f));if(h.length){let f=h[Math.floor(e()*h.length)];f.wound=this.turn+5,a=`${this.H(f).name} zostaje ci\u0119\u017Cko ranny.`}else a="N\xF3\u017C trafia w pustk\u0119.";break}case"hounds":{let h=0;for(let f of l.slice(0,2)){let p=Math.min(this.army[f],6);this.removeN(f,p),h+=p}a=`Ogary rozszarpuj\u0105 ${h} oddz.`;break}case"luck":if(e()<.5){let h=Math.round(o.income*4+10);r.gold+=h,a=`Szcz\u0119\u015Bcie: skarbiec ro\u015Bnie o ${h} z\u0142ota.`}else{let h=Math.round(Math.max(0,r.gold)*.5);r.gold-=h,a=`Pech: przepada ${h} z\u0142ota.`}break;case"earth":e()<.6?(r.buffs.push({until:this.turn+4,inc:1.3}),a="Ziemia rodzi obficie: +30% dochodu przez 4 miesi\u0105ce."):(r.buffs.push({until:this.turn+4,inc:.8}),a="Ziemia dr\u017Cy: \u221220% dochodu przez 4 miesi\u0105ce.");break;case"throne":{for(let h=0;h<this.N;h++)this.owner[h]===s&&this.held[h]<24&&(this.held[h]=24);r.manpower=Math.min(o.mpCap,r.manpower+10),a="Zdobyte ziemie przyjmuj\u0105 now\u0105 w\u0142adz\u0119; przybywa poborowych.";break}case"crown":{let h=Math.round(o.income*3+15);r.gold+=h,a=`Skarbiec ro\u015Bnie o ${h} z\u0142ota.`;break}case"sceptre":r.buffs.push({until:this.turn+4,rc:.7}),a="Rekrutacja ta\u0144sza o 30% przez 4 miesi\u0105ce.";break;case"orb":r.moc=Math.min(js,r.moc+10),a="Magowie zyskuj\u0105 10 punkt\xF3w Mocy.";break}let c={kind:"card",card:t,f:s,out:a};return this.note(`Talia Smok\xF3w: ${t.name} \u2013 ${this.fname(s)}. ${a}`,[s],!0),c}graceFor(e,t){return t===this.player&&e!==this.player&&this.turn<(Zt[this.diff]||Zt[1]).grace}goalOf(e){return this.ch.goals[this.F[e].key]}goalStatus(e=this.player){let t=this.goalOf(e);if(!t)return{state:null,lines:[]};if(!this.cs[e].alive)return{state:"lose",lines:[{text:"Twoja frakcja upad\u0142a",ok:!1}]};let i=o=>this.owner[this.placeProv(o)],s=[],r=null;if(t.type==="hold"){for(let o of t.places)s.push({text:o,ok:i(o)===e});s.every(o=>o.ok)&&(r="win")}else if(t.type==="survive"){let o=[e];t.keepFaction&&o.push(this.fidx[t.keepFaction]);for(let a of t.places)s.push({text:a,ok:o.includes(i(a))});s.push({text:`Miesi\u0105c ${Math.min(this.month(),t.until)} z ${t.until}`,ok:this.month()>t.until}),s.slice(0,-1).some(a=>!a.ok)?r="lose":this.month()>t.until&&(r="win")}else if(t.type==="reach"){let o=this.heroByKey(t.hero),a=this.placeProv(t.place),l=this.heroUp(o);s.push({text:`${$e[t.hero].name} \u017Cyje`,ok:l}),s.push({text:`${$e[t.hero].name} w: ${t.place}`,ok:l&&o.loc===a&&this.owner[a]===e});for(let c of t.keep||[])s.push({text:`${c} w Twoich r\u0119kach`,ok:i(c)===e});l?s.every(c=>c.ok)&&(r="win"):r="lose"}else if(t.type==="kill"){let o=this.heroByKey(t.hero),a=!o||o.dead;s.push({text:`${$e[t.hero].name} nie \u017Cyje`,ok:a}),a&&(r="win")}else if(t.type==="destroy"){let o=this.fidx[t.faction];s.push({text:`${this.fname(o)} pokonane`,ok:!this.cs[o].alive}),this.cs[o].alive||(r="win")}return{state:r,lines:s}}aiGoalProvinces(e){let t=this.goalOf(e),i=new Set;if(!t)return i;for(let s of(t.places||[]).concat(t.place?[t.place]:[])){let r=this.placeProv(s);r>=0&&i.add(r)}if(t.type==="kill"){let s=this.heroByKey(t.hero);this.heroUp(s)&&i.add(s.loc)}return i}note(e,t=[],i=!1){this.log.push({turn:this.turn,text:e,who:t}),this.log.length>300&&this.log.shift(),this.emit("note",{text:e,who:t,important:i})}on(e){this.listeners.push(e)}emit(e,t){for(let i of this.listeners)i(e,t)}save(){let e=[];for(let t=0;t<this.ut.length;t++)this.ut[t]&&e.push([Math.floor(t/Ze),Gs[t%Ze],this.ut[t]]);return JSON.stringify({v:1,ch:this.chId,seed:this.seed,turn:this.turn,player:this.F[this.player].key,diff:this.diff,owner:Array.from(this.owner),army:Array.from(this.army),ut:e,fort:Array.from(this.fort),held:Array.from(this.held),cs:this.cs,wars:this.wars,heroes:this.heroes,fired:this.fired,log:this.log.slice(-80),rs:Math.floor(this.rng()*1e9)})}load(e){let t=JSON.parse(e);if(t.v!==1||t.owner.length!==this.N||!this.chapter(t.ch))return!1;let i=this.chapter(t.ch);if(this.ch=i,this.chId=i.id,this.seed=t.seed,this.rng=ba(t.rs||t.seed),this.turn=t.turn,this.player=this.fidx[t.player],this.diff=t.diff===void 0?1:t.diff,this.dOn=!0,this.active=Uint8Array.from(this.P.map(s=>i.focus.includes(s.k)?1:0)),this.adj=this.fullAdj.map((s,r)=>this.active[r]?s.filter(o=>this.active[o]):[]),this.owner=Int16Array.from(t.owner),this.held=Int16Array.from(t.held),this.locked=new Int32Array(this.N),this.cs=t.cs,this.wars=t.wars,this.heroes=t.heroes,this.fired=t.fired||{},this.log=t.log||[],this.setupMixes(),this.army=new Int32Array(this.N),this.ut=new Int32Array(this.N*Ze),this.lockT=new Int32Array(this.N*Ze),this.fort=t.fort?Uint8Array.from(t.fort):new Uint8Array(this.N),this.fortT=new Int16Array(this.N).fill(-1),t.ut)for(let[s,r,o]of t.ut){let a=this.uidx[r];a!==void 0?this.addU(s,a,o):this.addMix(s,this.owner[s],o)}else t.army.forEach((s,r)=>{s>0&&this.addMix(r,this.owner[r],s)});this.sworn={};for(let[s,r]of i.sworn||[])this.sworn[this.key(this.fidx[s],this.fidx[r])]=1;this.chWars={};for(let[s,r]of i.wars||[])this.chWars[this.key(this.fidx[s],this.fidx[r])]=1;return this.result=null,this.offers=[],this.emit("start"),!0}};function Pl(n){let e=[];for(let t=0;t<n.K;t++)t!==n.player&&t!==n.INACTIVE&&n.cs[t].alive&&!n.passive(t)&&e.push(t);for(let t=e.length-1;t>0;t--){let i=Math.floor(n.rng()*(t+1));[e[t],e[i]]=[e[i],e[t]]}n.offers=n.offers||[],n.cachePower();for(let t of e)n.cs[t].alive&&im(n,t);n._pow=null}function im(n,e){let t=n.cs[e],i=n.rng,s=n.T(e);t.monster||cm(n,e);let r=n.provincesOf(e);if(!r.length)return;let o=n.enemiesOf(e).filter(M=>n.cs[M].alive),a=new Set(o),l=o.length>0,c=n.aiGoalProvinces(e),h=n.goalOf(e),f=h&&h.type==="destroy"?n.fidx[h.faction]:-1,p=h&&h.type==="kill"?h.hero:null,m=null,y=[...c].filter(M=>n.owner[M]!==e&&n.active[M]);if(y.length){m=new Int32Array(n.N).fill(99);let M=[];for(let E of y)m[E]=0,M.push(E);for(let E=0;E<M.length;E++){let k=M[E];for(let x of n.adj[k])m[x]>m[k]+1&&(m[x]=m[k]+1,M.push(x))}}let g=[],d=[];for(let M of r){let E=!1,k=!1;for(let x of n.adj[M]){let T=n.owner[x];a.has(T)?E=!0:T===n.WILD&&(k=!0)}E?g.push(M):k&&d.push(M)}if(!s.noRecruit){let M=n.economy(e),E=n.mixCost(e),k=Si.upkeep*(s.upkeepMul||1),x=l?.9:.6,T=k>0?Math.floor(M.income*x/k)-M.units:0,D=M.income*(l?.5:2);if(T>0&&t.gold>D+E){let G=Math.min(T,Math.floor((t.gold-D)/E),Math.floor(t.manpower));if(G>0){let ie=g.length?g:d.length?d:kl(n,e,r),I=(ie.length?ie:[t.capital>=0?t.capital:r[0]]).map(X=>[Xs(n,X,e)+(c.has(X)?6:0)+(m?30/(1+m[X]):0),X]).sort((X,$)=>$[0]-X[0]).slice(0,5),W=G;I.forEach(([,X],$)=>{let j=$===I.length-1?W:Math.ceil(G/I.length);W-=n.recruit(e,X,Math.min(j,W))})}}}if(!t.monster&&i()<.5){let M=n.economy(e).income*3+20,E=[t.capital,...c].filter(k=>k>=0&&n.owner[k]===e&&n.fort[k]<2&&Xs(n,k,e)>12).sort((k,x)=>Xs(n,x,e)-Xs(n,k,e));for(let k of E){if(t.gold<M+n.fortCost(k))break;n.buildFort(e,k)}}for(let M of n.heroesOf(e))if(!(!n.mageOk(M)||n.spellBlocked(M))){if(t.moc>=Nt.heal.cost&&n.heroesAt(M.loc,e).some(E=>n.wounded(E))){n.cast(M,"heal",M.loc);continue}if(t.moc>=Nt.strike.cost){let E=n.spellTargets(M,"strike").filter(k=>!n.graceFor(e,n.owner[k])).map(k=>[n.army[k]*(c.has(k)?1.5:1)*(am(n,k,e)?1.5:1),k]).sort((k,x)=>x[0]-k[0]);E.length&&n.army[E[0][1]]>=6&&(t.moc>=8||i()<.6)&&n.cast(M,"strike",E[0][1])}}for(let M of n.heroesOf(e)){if(!n.assassinReady(M))continue;let E=n.assassinTargets(M).filter(k=>!n.graceFor(e,k.f)).map(k=>[rm(n,k)*n.assassinChance(M,k)*(k.key===p?4:1),k]).sort((k,x)=>x[0]-k[0]);E.length&&E[0][0]>.1&&i()<.6&&n.assassinate(M,E[0][1])}h&&h.type==="reach"&&sm(n,e,h);let u=[...g,...d].sort((M,E)=>n.movable(E)-n.movable(M));for(let M of u){if(n.owner[M]!==e)continue;let E=n.adj[M].filter(k=>n.hostile(e,n.owner[k])&&(a.has(n.owner[k])||n.owner[k]===n.WILD)&&!n.graceFor(e,n.owner[k])).map(k=>[(lm(n,k,e,c,f,p)+(m?6/(1+m[k]):0))/Math.max(n.defense(k),.5),k]).sort((k,x)=>x[0]-k[0]);for(let[,k]of E){if(n.owner[M]!==e)break;let x=n.movable(M)-om(n,M,e,a,c);if(x<=0)break;let T=n.heroesAt(M,e).filter(R=>n.canHeroMove(R)&&!n.wounded(R)&&n.H(R).type!=="assassin"&&n.H(R).type!=="schemer"),D=nm(n,M,k,T,n.owner[k]===n.WILD?1.15:n.owner[k]===n.player?(Zt[n.diff]||Zt[1]).margin:1.25);if(D>x)continue;let G=Math.min(x,Math.ceil(D*1.5)),ie=G>=n.army[M]*.5?T:[];n.move(M,k,G,ie.map(R=>R.key))}}let w=n.provincesOf(e),_=g.filter(M=>n.owner[M]===e);if(_.length||(_=d.filter(M=>n.owner[M]===e)),_.length||(_=kl(n,e,w)),m&&_.length>1){let M=Math.min(..._.map(E=>m[E]));_=_.filter(E=>m[E]<=M+1)}for(let M of c)n.owner[M]===e&&!_.includes(M)&&_.push(M);if(!_.length)return;let A=new Int32Array(n.N).fill(-1),C=[];for(let M of _)A[M]=0,C.push(M);for(let M=0;M<C.length;M++){let E=C[M];for(let k of n.adj[E])A[k]<0&&n.owner[k]===e&&(A[k]=A[E]+1,C.push(k))}for(let M of w){if(A[M]<=0)continue;let E=n.movable(M);if(E<=0)continue;let k=M===t.capital?Math.ceil(n.army[M]*.3):l?0:Math.floor(n.army[M]*.5),x=E-k;if(x<=0)continue;let T=Rl(n,M,e,A);if(T>=0&&(l||i()<.35)){let D=x>=n.army[M]*.5?n.heroesAt(M,e).filter(G=>n.canHeroMove(G)).map(G=>G.key):[];n.move(M,T,x,D)}}for(let M of n.heroesOf(e)){if(!n.canHeroMove(M)||n.owner[M.loc]!==e||A[M.loc]<=0)continue;let E=Rl(n,M.loc,e,A);E>=0&&n.move(M.loc,E,0,[M.key])}}function Rl(n,e,t,i){let s=-1;for(let r of n.adj[e])n.owner[r]===t&&i[r]>=0&&i[r]<i[e]&&(s<0||n.army[r]<n.army[s])&&(s=r);return s}function nm(n,e,t,i,s){let r=n.attack(e,t,1,i),o=n.attack(e,t,2,i),a=Math.max(.01,o-r),l=r-a;return Math.max(1,Math.ceil((n.defense(t,i)*s-l)/a)+1)}function sm(n,e,t){let i=n.heroByKey(t.hero),s=n.placeProv(t.place);if(!n.heroUp(i)||i.f!==e||i.loc===s||!n.canHeroMove(i)||s<0)return;let r=new Map([[i.loc,-1]]),o=[i.loc];for(let h=0;h<o.length&&!r.has(s);h++)for(let f of n.adj[o[h]])!r.has(f)&&(n.owner[f]===e||n.hostile(e,n.owner[f]))&&(r.set(f,o[h]),o.push(f));if(!r.has(s))return;let a=s;for(;r.get(a)!==i.loc;)a=r.get(a);let l=i.loc,c=n.heroesAt(l,e).filter(h=>n.canHeroMove(h)).map(h=>h.key);n.owner[a]===e?n.move(l,a,Math.floor(n.movable(l)*.85),c):n.hostile(e,n.owner[a])&&!n.graceFor(e,n.owner[a])&&n.winChance(l,a,n.movable(l),c.map(h=>n.heroByKey(h)))>=.6&&n.move(l,a,n.movable(l),c)}function rm(n,e){let t=n.H(e);return .4+(t.atk||0)+(t.def||0)+(t.magic||0)/8+(t.type==="ascendant"?.6:0)}function am(n,e,t){for(let i of n.adj[e])if(n.owner[i]===t)return!0;return!1}function om(n,e,t,i,s){let r=0;for(let a of n.adj[e])i.has(n.owner[a])&&(r=Math.max(r,n.army[a]));let o=s.has(e)?Math.ceil(r*.6)+2:Math.ceil(r*.3);return Math.min(n.army[e],o+(e===n.cs[t].capital?2:0))}function Xs(n,e,t){let i=0;for(let s of n.adj[e]){let r=n.owner[s];r!==t&&r!==n.WILD&&(i+=n.army[s]*(n.atWar(t,r)?3:.4))}return i+(e===n.cs[t].capital?5:0)}function lm(n,e,t,i,s,r){let o=n.owner[e],a=n.P[e],l=1+a.w/120+(a.kind==="city"?2:a.kind==="town"?.8:0)+(o!==n.WILD&&n.cs[o].capital===e?5:0);return i.has(e)&&(l+=8),o===s&&(l+=3),r&&n.heroesAt(e).some(c=>c.key===r)&&(l+=6),o===n.WILD&&(l*=.6),l}function kl(n,e,t){let i=[];for(let s of t)for(let r of n.adj[s])if(n.owner[r]!==e){i.push(s);break}return i}function cm(n,e){let t=n.cs[e],i=n.rng,s=n.enemiesOf(e);for(let o of s)!n.cs[o].alive||n.peaceImpossible(e,o)||!n.acceptsPeace(e,o)||(o===n.player?!n.offers.some(a=>a.type==="peace"&&a.from===e)&&i()<.5&&n.offers.push({type:"peace",from:e}):n.acceptsPeace(o,e)&&n.makePeace(e,o));let r=s.filter(o=>n.cs[o].alive&&!n.cs[o].monster);if(n.turn>=3&&r.length===0&&i()<t.aggr*.006){let o=n.power(e),l=[...n.countryNeighbours()[e]].filter(c=>c!==n.WILD&&c!==n.INACTIVE&&n.cs[c].alive&&!n.passive(c)&&!n.cs[c].monster&&!n.allied(e,c)&&n.truceLeft(e,c)===0&&!n.atWar(e,c)&&!(c===n.player&&n.turn<10)).map(c=>[hm(n,c)/Math.max(o,1),n.relation(e,c),c]).filter(([c,h])=>c<.6&&h<5).sort((c,h)=>c[0]+c[1]/150-(h[0]+h[1]/150));l.length&&n.declareWar(e,l[0][2])}if(t.allies.length<3&&i()<.04){let l=[...n.countryNeighbours()[e]].filter(c=>c!==n.WILD&&c!==n.INACTIVE&&n.cs[c].alive&&!n.passive(c)&&!n.cs[c].monster&&!n.allied(e,c)&&!n.atWar(e,c)).sort((c,h)=>n.relation(e,h)-n.relation(e,c))[0];l!==void 0&&n.relation(e,l)>25&&(l===n.player?n.offers.some(c=>c.type==="alliance"&&c.from===e)||n.offers.push({type:"alliance",from:e}):n.acceptsAlliance(l,e)&&n.formAlliance(e,l))}}function hm(n,e){let t=n.power(e);for(let i of n.cs[e].allies)t+=n.power(i)*.6;return t}var Wn={swords:n=>`<g stroke="${n}" stroke-width="4.2" stroke-linecap="round"><path d="M18 18 L46 50 M46 18 L18 50"/></g>
    <g stroke="${n}" stroke-width="3" stroke-linecap="round"><path d="M14 43 L23 52 M50 43 L41 52"/></g>
    <circle cx="13" cy="54" r="3" fill="${n}"/><circle cx="51" cy="54" r="3" fill="${n}"/>`,tower:n=>`<path fill="${n}" d="M20 54 V26 H24 V20 H29 V26 H35 V20 H40 V26 H44 V54 Z"/><path fill="#0006" d="M29 54 V43 a3 3 0 0 1 6 0 V54 Z"/>`,moon:n=>`<path fill="${n}" d="M36 13 A22 22 0 1 0 36 55 A26 26 0 0 1 36 13 Z"/>`,hammer:n=>`<rect x="16" y="17" width="32" height="12" rx="2" fill="${n}"/><rect x="29" y="28" width="6" height="28" rx="2" fill="${n}"/>`,circle:n=>`<circle cx="32" cy="34" r="16" fill="none" stroke="${n}" stroke-width="5"/><circle cx="32" cy="34" r="5" fill="${n}"/>`,flame:n=>`<path fill="${n}" d="M32 14 C38 24 46 28 44 40 C43 49 37 54 32 54 C26 54 20 49 20 41 C20 33 26 30 27 22 C31 27 30 31 33 34 C36 28 33 20 32 14 Z"/>`,coin:n=>`<circle cx="32" cy="34" r="17" fill="${n}"/><rect x="27" y="29" width="10" height="10" fill="#0007"/><circle cx="32" cy="34" r="13.5" fill="none" stroke="#0005" stroke-width="1.5"/>`,sword:n=>`<path fill="${n}" d="M30 12 H34 V44 H30 Z M22 42 H42 V46 H22 Z M30 46 H34 V54 H30 Z"/><circle cx="32" cy="57" r="3" fill="${n}"/><path fill="${n}" d="M30 12 L32 7 L34 12 Z"/>`,wing:n=>`<path fill="${n}" d="M14 46 C18 30 30 18 50 16 C46 22 48 24 44 28 C47 30 44 34 40 35 C43 38 38 41 34 41 C35 45 28 46 24 45 C22 49 17 50 14 46 Z"/>`,eye:n=>`<path fill="${n}" d="M12 34 C20 22 44 22 52 34 C44 46 20 46 12 34 Z"/><circle cx="32" cy="34" r="7.5" fill="#0009"/><circle cx="32" cy="34" r="3" fill="${n}"/>`,skull:n=>`<path fill="${n}" d="M32 15 C21 15 16 23 16 31 C16 37 20 40 22 42 V48 H42 V42 C44 40 48 37 48 31 C48 23 43 15 32 15 Z"/>
    <circle cx="25.5" cy="32" r="4.6" fill="#000b"/><circle cx="38.5" cy="32" r="4.6" fill="#000b"/><path fill="#000b" d="M32 37 L29 42 H35 Z"/>
    <path stroke="#000b" stroke-width="1.6" d="M27 45 V48 M32 45 V48 M37 45 V48"/>`,mask:n=>`<path fill="${n}" d="M32 13 C20 13 15 22 15 31 C15 44 24 54 32 56 C40 54 49 44 49 31 C49 22 44 13 32 13 Z"/>
    <path fill="#000c" d="M20 30 L29 32 L28 35 L21 34 Z M44 30 L35 32 L36 35 L43 34 Z"/><path stroke="#000a" stroke-width="1.6" d="M32 16 V26"/>`,ice:n=>`<g stroke="${n}" stroke-width="3.6" stroke-linecap="round"><path d="M32 14 V54 M15 24 L49 44 M49 24 L15 44"/>
    <path d="M27 17 L32 22 L37 17 M27 51 L32 46 L37 51 M15 30 L21 28 L19 22 M49 38 L43 40 L45 46 M49 30 L43 28 L45 22 M15 38 L21 40 L19 46"/></g>`,star:n=>`<path fill="${n}" d="M32 12 L36 28 L52 24 L40 35 L50 50 L34 42 L32 58 L30 42 L14 50 L24 35 L12 24 L28 28 Z"/>`,whirl:n=>`<path fill="none" stroke="${n}" stroke-width="3.6" stroke-linecap="round" d="M32 34 m0 0 a3 3 0 0 1 5 2 a7 7 0 0 1 -9 7 a11 11 0 0 1 -7 -14 a15 15 0 0 1 19 -9 a19 19 0 0 1 11 22"/>`,dog:n=>`<ellipse cx="32" cy="42" rx="10" ry="8" fill="${n}"/><ellipse cx="19" cy="31" rx="4" ry="5.5" fill="${n}"/><ellipse cx="27" cy="23" rx="4" ry="5.5" fill="${n}"/>
    <ellipse cx="37" cy="23" rx="4" ry="5.5" fill="${n}"/><ellipse cx="45" cy="31" rx="4" ry="5.5" fill="${n}"/>`,flail:n=>`<path stroke="${n}" stroke-width="4" stroke-linecap="round" d="M18 54 L30 34"/><path stroke="${n}" stroke-width="2.2" stroke-dasharray="3 2" fill="none" d="M30 34 C34 28 38 26 40 24"/>
    <circle cx="43" cy="21" r="7" fill="${n}"/><path stroke="${n}" stroke-width="2" d="M43 11 V14 M43 28 V31 M33 21 H36 M50 21 H53"/>`,crown:n=>`<path fill="${n}" d="M14 46 L16 22 L25 33 L32 18 L39 33 L48 22 L50 46 Z"/><rect x="14" y="47" width="36" height="6" fill="${n}"/>
    <circle cx="16" cy="20" r="2.6" fill="${n}"/><circle cx="32" cy="16" r="2.6" fill="${n}"/><circle cx="48" cy="20" r="2.6" fill="${n}"/>`,wolf:n=>`<path fill="${n}" d="M16 16 L26 26 H38 L48 16 L46 34 L40 46 L32 54 L24 46 L18 34 Z"/><path fill="#000b" d="M23 33 L29 35 L27 37 Z M41 33 L35 35 L37 37 Z"/><path fill="#000b" d="M29 46 H35 L32 50 Z"/>`,scales:n=>`<g stroke="${n}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M32 14 V52 M22 54 H42 M14 22 H50"/>
    <path d="M14 22 L9 36 M14 22 L19 36 M50 22 L45 36 M50 22 L55 36"/></g><path fill="${n}" d="M8 36 H20 A6 4 0 0 1 8 36 Z M44 36 H56 A6 4 0 0 1 44 36 Z"/>`,chain:n=>`<g fill="none" stroke="${n}" stroke-width="4"><ellipse cx="20" cy="34" rx="8" ry="5.5"/><ellipse cx="32" cy="34" rx="8" ry="5.5" transform="rotate(90 32 34)"/><ellipse cx="44" cy="34" rx="8" ry="5.5"/></g>`,sun:n=>`<circle cx="32" cy="34" r="9" fill="${n}"/><g stroke="${n}" stroke-width="3" stroke-linecap="round">
    <path d="M32 14 V20 M32 48 V54 M12 34 H18 M46 34 H52 M18 20 L22 24 M42 44 L46 48 M46 20 L42 24 M22 44 L18 48"/></g>`,claw:n=>`<g fill="${n}"><path d="M18 52 C20 38 24 26 30 16 C28 28 26 40 22 52 Z"/><path d="M28 54 C30 40 34 28 40 18 C38 30 36 42 32 54 Z"/><path d="M38 52 C40 40 44 30 50 22 C48 32 46 42 42 52 Z"/></g>`,eclipse:n=>`<circle cx="32" cy="34" r="18" fill="${n}"/><circle cx="37.5" cy="30" r="15" fill="#000d"/><circle cx="20" cy="46" r="2" fill="${n}"/>`,crow:n=>`<path fill="${n}" d="M10 40 C16 36 22 34 27 34 L33 26 C35 22 39 20 43 21 L50 19 L46 24 C48 27 47 31 44 34 L40 38 L44 50 L40 50 L36 40 L32 41 L33 50 L29 50 L28 41 C22 42 16 42 10 40 Z"/><circle cx="42" cy="24.5" r="1.4" fill="#0009"/>`,anchor:n=>`<g fill="none" stroke="${n}" stroke-width="4.2" stroke-linecap="round"><circle cx="32" cy="17" r="4.5"/><path d="M32 22 V54 M22 30 H42"/><path d="M14 40 C16 50 24 55 32 55 C40 55 48 50 50 40"/></g><path fill="${n}" d="M10 42 L14 35 L18 42 Z M46 42 L50 35 L54 42 Z"/>`,bridge:n=>`<path fill="${n}" d="M8 44 H56 V49 H51 C51 41 45 36 39 36 C35 36 33 38 32 40 C31 38 29 36 25 36 C19 36 13 41 13 49 H8 Z"/>
    <path fill="${n}" d="M20 33 C17 28 21 24 20 18 C24 22 25 26 24 30 C26 28 26 25 25 22 C29 26 29 31 26 34 Z M34 33 C31 27 36 22 34 14 C39 19 40 25 38 30 C40 28 41 25 40 21 C44 26 44 31 40 34 Z"/>`,boar:n=>`<path fill="${n}" d="M12 30 L20 22 L22 15 L27 21 C30 20 34 20 37 21 L42 15 L44 22 L50 28 C53 33 53 39 50 43 L47 49 C45 52 41 53 38 52 L36 56 L28 56 L26 52 C23 53 19 52 17 49 L14 43 C11 39 10 34 12 30 Z"/>
    <path fill="#000a" d="M22 33 L28 35 L25 37 Z M42 33 L36 35 L39 37 Z"/><ellipse cx="32" cy="48" rx="6" ry="4" fill="#0008"/>
    <path fill="#fffd" d="M24 46 C21 44 20 41 21 38 C23 41 24 43 26 44 Z M40 46 C43 44 44 41 43 38 C41 41 40 43 38 44 Z"/>`,tear:n=>`<path fill="${n}" d="M32 12 C38 24 46 32 46 41 C46 49 40 55 32 55 C24 55 18 49 18 41 C18 32 26 24 32 12 Z"/><path fill="#0006" d="M26 41 C26 47 29 50 33 51 C28 51 23 47 24 41 Z"/>`,flint:n=>`<path fill="${n}" d="M32 8 C38 16 42 28 41 40 L36 46 L36 56 L28 56 L28 46 L23 40 C22 28 26 16 32 8 Z"/>
    <path stroke="#0007" stroke-width="1.4" fill="none" d="M32 12 L29 20 L34 26 L29 33 L34 39 M28 46 H36"/>`},qs={inf:n=>`<circle cx="24" cy="38" r="12" fill="none" stroke="${n}" stroke-width="4"/><circle cx="24" cy="38" r="3.5" fill="${n}"/>
    <path stroke="${n}" stroke-width="4.5" stroke-linecap="round" d="M30 32 L50 12"/><path stroke="${n}" stroke-width="3.5" stroke-linecap="round" d="M33 23 L41 31"/>`,hvy:n=>`<path fill="${n}" d="M16 14 H48 V34 C48 46 40 53 32 57 C24 53 16 46 16 34 Z"/><path fill="#000a" d="M30 14 H34 V56 L32 57 L30 56 Z M16 28 H48 V32 H16 Z"/>`,war:n=>`<path stroke="${n}" stroke-width="4.5" stroke-linecap="round" d="M22 56 L40 14"/>
    <path fill="${n}" d="M36 10 C44 10 52 16 54 26 C48 24 43 25 39 28 L35 24 C37 19 37 14 36 10 Z"/>`,rng:n=>`<path fill="none" stroke="${n}" stroke-width="4" stroke-linecap="round" d="M20 10 C38 20 38 44 20 54"/><path stroke="${n}" stroke-width="1.8" d="M20 10 L20 54"/>
    <path stroke="${n}" stroke-width="3.2" stroke-linecap="round" d="M14 32 H50"/><path fill="${n}" d="M50 26 L58 32 L50 38 Z"/><path stroke="${n}" stroke-width="2.4" d="M14 32 L9 27 M14 32 L9 37"/>`,cav:n=>`<path fill="${n}" d="M20 56 C19 46 21 38 26 31 C22 30 18 28 16 24 C21 25 24 24 27 21 L30 12 L34 18 C42 18 49 24 50 34 L52 44 C50 47 46 47 44 44 L41 37 C39 42 39 48 41 56 Z"/><circle cx="36" cy="25" r="2" fill="#000b"/>`,sap:n=>`<circle cx="30" cy="40" r="15" fill="${n}"/><rect x="25" y="20" width="10" height="7" rx="1.5" fill="${n}"/>
    <path fill="none" stroke="${n}" stroke-width="2.6" stroke-linecap="round" d="M30 21 C32 14 38 12 42 14"/><path fill="${n}" d="M45 6 L47 12 L53 10 L48 14 L52 19 L46 16 L43 21 L43 15 L37 14 L43 12 Z"/>`,mag:n=>`<path fill="${n}" d="M32 6 L36 26 L56 30 L36 34 L32 56 L28 34 L8 30 L28 26 Z"/><circle cx="48" cy="12" r="3" fill="${n}"/><circle cx="15" cy="48" r="2.4" fill="${n}"/>`,eli:n=>`<path fill="${n}" d="M16 40 C16 26 22 18 32 18 C42 18 48 26 48 40 V50 H40 V42 H24 V50 H16 Z"/><path fill="#000a" d="M22 32 H42 V36 H34 V44 H30 V36 H22 Z"/>
    <path fill="${n}" d="M30 18 C28 12 31 7 38 6 C44 6 50 9 52 15 C47 13 41 13 34 18 Z"/>`,hor:n=>`<path stroke="${n}" stroke-width="4" stroke-linecap="round" d="M32 58 V24"/><path fill="none" stroke="${n}" stroke-width="3.6" stroke-linecap="round" d="M20 8 V18 C20 24 25 26 32 26 C39 26 44 24 44 18 V8 M32 8 V26"/>`,fly:n=>`<ellipse cx="32" cy="34" rx="3.5" ry="16" fill="${n}"/><path fill="${n}" d="M30 28 C22 18 12 16 6 20 C10 26 20 30 30 31 Z M34 28 C42 18 52 16 58 20 C54 26 44 30 34 31 Z"/>
    <path fill="${n}" opacity=".75" d="M30 35 C22 38 14 44 12 50 C20 50 27 44 30 38 Z M34 35 C42 38 50 44 52 50 C44 50 37 44 34 38 Z"/>`,mon:n=>Wn.claw(n)};function Ll(n,e="#f1e4c4",t=20){let i=qs[n]||qs.inf;return`<svg width="${t}" height="${t}" viewBox="4 4 56 56" xmlns="http://www.w3.org/2000/svg">${i(e)}</svg>`}function Vi(n,e=22){let t=qs[n]||qs.inf;return`<svg class="ctile" width="${e}" height="${e}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="62" height="62" rx="12" fill="#1c1610" stroke="#d6ac5c" stroke-opacity=".55" stroke-width="2"/>
    <g transform="translate(32 32) scale(.8) translate(-32 -32)">${t("#f1e4c4")}</g></svg>`}function Il(n,e,t=40){let i=Wn[n]||Wn.star;return`<svg width="${t}" height="${t}" viewBox="4 6 56 56" xmlns="http://www.w3.org/2000/svg">${i(e)}</svg>`}function Gn(n,e=28,t){let[i,s,r]=n||["star","#222","#ccc"],o=Wn[i]||Wn.star,a=e,l=Math.round(e*1.12);return`<svg class="shield" width="${a}" height="${l}" viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 5 H60 V34 C60 53 47 63 32 70 C17 63 4 53 4 34 Z" fill="${s}" stroke="${t||r}" stroke-width="3.5"/>
    <path d="M9 9.5 H55 V34 C55 50 44 58.5 32 64.5 C20 58.5 9 50 9 34 Z" fill="none" stroke="${t||r}" stroke-opacity=".35" stroke-width="1.5"/>
    <g transform="translate(32 35) scale(.78) translate(-32 -34)">${o(r)}</g></svg>`}var L=n=>document.getElementById(n),Be=n=>Math.round(n).toLocaleString("pl-PL"),q=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Dl=n=>(n>0?"+":n<0?"\u2212":"")+Be(Math.abs(n)),Zs="malazan_save_v1",Ul="malazan_progress_v1",Nl="malazan_diff_v1",Ol="malazan_reports_v1",um={city:"miasto",town:"osada",land:"kraina",region:"kraina",island:"wyspa"},Wi={commander:"\u2694\uFE0F",mage:"\u2728",assassin:"\u{1F5E1}\uFE0F",ascendant:"\u{1F451}",schemer:"\u{1F3AD}"},dm={commander:"dow\xF3dca",mage:"mag",assassin:"skrytob\xF3jca",ascendant:"ascendent",schemer:"intrygant"};function fm(n){return n>=1e6?(n/1e6).toFixed(1).replace(".",",")+" mln":n>=1e3?Math.round(n/1e3)+" tys.":Be(n)}function jn(n){try{return localStorage.getItem(n)}catch{return null}}function Ys(n,e){try{localStorage.setItem(n,e)}catch{}}function pm(n){try{localStorage.removeItem(n)}catch{}}var Ks=class{constructor(e,t){this.G=e,this.V=t,this.mode="menu",this.sel=-1,this.moveFrom=-1,this.target=null,this.mapMode="pol",this.queue=[],this.turnEvents=[],this.diff=Math.max(0,Math.min(2,parseInt(jn(Nl)||"1",10)||0)),this.reports=jn(Ol)!=="0",t.setIcons(e.F.map(i=>Gn(i.emblem,30)),Object.fromEntries(Object.keys(Hn).map(i=>[i,Ll(i,"#f1e4c4",26)]))),e.on((i,s)=>this.onGame(i,s)),L("mNew").onclick=()=>this.showChapters(),L("mCont").onclick=()=>this.continueGame(),L("mCodex").onclick=()=>this.codex(),L("mHelp").onclick=()=>this.help(),L("mCred").onclick=()=>this.credits(),L("bEnd").onclick=()=>this.endTurn(),L("bDip").onclick=()=>this.openDiplomacy(),L("bHero").onclick=()=>this.openHeroes(),L("bGoal").onclick=()=>this.goalModal(),L("bMode").onclick=()=>this.cycleMapMode(),L("bMenu").onclick=()=>this.gameMenu(),L("modal").onclick=i=>{i.target.id==="modal"&&this.modalDismiss&&performance.now()-this.modalAt>400&&this.closeModal()},window.onBack=()=>this.back(),L("mCont").classList.toggle("hidden",!this.hasSave()),this.menuMap()}hasSave(){return!!jn(Zs)}progress(){try{return JSON.parse(jn(Ul)||"{}")}catch{return{}}}markWon(e,t){let i=this.progress();i[e]=i[e]||[],i[e].includes(t)||i[e].push(t),Ys(Ul,JSON.stringify(i))}shield(e,t=26){let i=this.G.F[e];return Gn(i.emblem,t)}fshield(e,t=26){return Gn(Mi[e].emblem,t)}menuMap(){let e=this.G,t=this.V;t.setColors(e.F.map(i=>i.color)),t.setInactive(1023),t.setMode("ter"),t.setOwners(new Int16Array(e.N).fill(e.WILD)),t.setLabels(this.continentLabels()),t.setPlaces(e.D.places,null),t.setBadges([])}continentLabels(){let e=this.G,t=this.V,i=[];for(let[s,r]of Object.entries(e.D.continents)){let o=0,a=0,l=0,c=[];if(e.P.forEach((f,p)=>{f.k===s&&(o+=t.areas[p],a+=f.l[0]*t.areas[p],l+=f.l[1]*t.areas[p],c.push(p))}),!o)continue;a/=o,l/=o;let h=Math.sqrt(o);i.push({text:r,x:a,y:l,size:Math.min(1.3*h/Math.max(r.length,4),.32*h)})}return i}showMenu(){this.mode="menu",this.hideAll(),L("chapters").classList.add("hidden"),L("menu").classList.remove("hidden"),L("mCont").classList.toggle("hidden",!this.hasSave()),this.menuMap()}hideAll(){["top","bottom","banner","sheet","side"].forEach(e=>L(e).classList.add("hidden")),this.closeModal(),this.sel=-1,this.V.sel=-1,this.moveFrom=-1,this.target=null}showChapters(){this.mode="chapters",this.hideAll(),L("menu").classList.add("hidden");let e=this.progress(),t=L("chapters");t.innerHTML=`<header><h2>Kampania \xB7 10 tom\xF3w sagi</h2><button class="btn small" id="chBack">Wr\xF3\u0107</button></header>
      <div class="grid">${bn.map(i=>{let s=e[i.id]||[];return`<div class="ch" data-c="${i.id}"><div class="bk">${q(i.book)}</div><h4>${q(i.title)}</h4><p>${q(i.intro)}</p>
          <div class="won">${s.length?s.map(r=>this.fshield(r,18)).join("")+`<span>&nbsp;uko\u0144czono ${s.length}/${i.playable.length}</span>`:`<span>${i.playable.length} frakcje do wyboru</span>`}</div></div>`}).join("")}</div>`,t.classList.remove("hidden"),L("chBack").onclick=()=>this.showMenu(),t.querySelectorAll("[data-c]").forEach(i=>i.onclick=()=>this.chapterIntro(i.dataset.c)),this.menuMap()}chapterIntro(e){let t=this.G,i=t.chapter(e);this.mode="chapter",L("chapters").classList.add("hidden"),t.newGame(i.id,i.playable[0],1),this.previewMap();let[s,r,o]=i.view;this.V.focus(s,r,this.V.worldZoom(o));let a=this.progress()[i.id]||[];this.modal(`<h3>${q(i.book)}: ${q(i.title)}</h3><p class="lore">${q(i.intro)}</p>
      <p style="color:var(--mut);margin:10px 0 0">Poziom trudno\u015Bci:</p>
      <div class="row" id="ciDiff">${Zt.map((h,f)=>`<button class="btn small ${f===this.diff?"primary":""}" data-d="${f}">${h.name}</button>`).join("")}</div>
      <p style="color:var(--mut);font-size:12.5px;margin:4px 0 0" id="ciDiffTxt"></p>
      <p style="color:var(--mut);margin-top:10px">Wybierz stron\u0119 konfliktu:</p>
      ${i.playable.map(h=>`<div class="fac">${this.fshield(h,34)}<div style="flex:1"><b>${q(i.names&&i.names[h]||Mi[h].name)}</b>${a.includes(h)?' <span class="tag ally">UKO\u0143CZONO</span>':""}
        <div class="g">\u{1F3AF} ${q(i.goals[h].text)}</div><div class="d">${q(Mi[h].desc)}</div>
        <div class="row"><button class="btn primary small" data-f="${h}">Graj t\u0105 frakcj\u0105</button></div></div></div>`).join("")}
      <div class="row"><button class="btn" id="ciBack">Wr\xF3\u0107 do listy</button><button class="btn" id="ciMap">Obejrzyj map\u0119</button></div>`,!1),document.querySelectorAll("#mbox [data-f]").forEach(h=>h.onclick=()=>this.startGame(i.id,h.dataset.f));let l=["Wi\u0119cej z\u0142ota i poboru, a wrogowie daj\u0105 Ci trzy miesi\u0105ce na przygotowanie.","Zalecany: miesi\u0105c spokoju na start, potem pe\u0142na wojna.","Mniej z\u0142ota, wr\xF3g atakuje od pierwszego dnia i ch\u0119tniej ryzykuje."],c=h=>{this.diff=h,Ys(Nl,String(h)),document.querySelectorAll("#ciDiff [data-d]").forEach(f=>f.classList.toggle("primary",+f.dataset.d===h)),L("ciDiffTxt").textContent=l[h]};document.querySelectorAll("#ciDiff [data-d]").forEach(h=>h.onclick=()=>c(+h.dataset.d)),c(this.diff),L("ciBack").onclick=()=>this.showChapters(),L("ciMap").onclick=()=>{this.closeModal(),this.banner(`<b>${q(i.title)}</b> \u2013 podgl\u0105d mapy`,'<button class="btn small primary" id="bkCh">Wyb\xF3r frakcji</button>'),L("bkCh").onclick=()=>{L("banner").classList.add("hidden"),this.chapterIntro(e)}}}previewMap(){let e=this.G,t=this.V;t.setColors(e.F.map(i=>i.color)),t.setInactive(e.INACTIVE),t.setMode("pol"),t.setOwners(e.owner),t.setLabels(this.computeLabels(e.owner)),t.setPlaces(e.D.places,e.active),t.setBadges([])}startGame(e,t){let i=this.G;i.newGame(e,t,Date.now()%1e9|0,this.diff),this.lastStart=[e,t],this.enterPlay();let s=i.cs[i.player].capital,r=s>=0?i.P[s].l:[i.ch.view[0],i.ch.view[1]];this.V.focus(r[0],r[1],Math.max(this.V.worldZoom(i.ch.view[2])*1.6,9)),this.save(),this.goalModal(!0)}continueGame(){let e=jn(Zs),t=!1;try{t=!!e&&this.G.load(e)}catch{t=!1}if(!t){this.toast("Nie uda\u0142o si\u0119 wczyta\u0107 zapisu","bad");return}this.lastStart=[this.G.chId,this.G.F[this.G.player].key],this.enterPlay();let i=this.G.cs[this.G.player].capital;if(i>=0){let s=this.G.P[i].l;this.V.focus(s[0],s[1],Math.max(this.V.worldZoom(this.G.ch.view[2])*1.6,9))}}enterPlay(){this.mode="play",this.hideAll(),L("menu").classList.add("hidden"),L("chapters").classList.add("hidden"),L("top").classList.remove("hidden"),L("bottom").classList.remove("hidden"),this.V.setMode(this.mapMode==="ter"?"ter":"pol"),this.refresh()}onTap(e,t){let i=this.G,s=this.V.pick(e,t);if(this.mode==="play"){if(this.target){s>=0&&this.target.list.includes(s)?this.spellAt(s):this.cancelTarget();return}if(this.moveFrom>=0){if(s>=0&&s!==this.moveFrom&&i.canMove(this.moveFrom,s)){this.moveDialog(this.moveFrom,s);return}if(s>=0&&i.owner[s]===i.player&&s!==this.moveFrom&&this.canStartMove(s)){this.startMove(s);return}if(this.cancelMove(),s<0)return}if(s<0){this.select(-1);return}if(!i.active[s]){this.select(-1),this.toast(`${i.P[s].n} \u2013 poza obszarem tego rozdzia\u0142u`);return}this.select(s)}}back(){if(!L("modal").classList.contains("hidden")){if(this.modalUp){let e=this.modalUp;return this.modalUp=null,e(),!0}return this.modalDismiss!==!1&&this.closeModal(),!0}return L("side").classList.contains("hidden")?this.target?(this.cancelTarget(),!0):this.moveFrom>=0?(this.cancelMove(),!0):L("sheet").classList.contains("hidden")?this.mode==="chapter"?(L("banner").classList.add("hidden"),this.showChapters(),!0):this.mode==="chapters"?(this.showMenu(),!0):this.mode==="play"?(this.gameMenu(),!0):!1:(this.select(-1),!0):(L("side").classList.add("hidden"),!0)}select(e){if(this.sel=e,this.V.sel=e,this.V.dirty=!0,e<0){L("sheet").classList.add("hidden");return}this.showProvince(e),this.sideLayout()&&this.ensureVisible(e,!0)}status(e){let t=this.G,i=t.player;if(e===i)return"";if(e===t.WILD)return'<span class="tag truce">DZICZ</span>';let s="";return t.cs[e].monster&&(s+='<span class="tag mon">POTW\xD3R</span> '),t.atWar(i,e)?s+='<span class="tag war">WOJNA</span> ':t.allied(i,e)?s+='<span class="tag ally">SOJUSZ</span> ':t.truceLeft(i,e)&&(s+=`<span class="tag truce">ROZEJM ${t.truceLeft(i,e)}</span> `),s}heroChips(e,t){return e.map(i=>`<span class="hchip ${this.G.wounded(i)?"wnd":""} ${i.f!==t?"enemy":""}" data-h="${i.key}">${Wi[$e[i.key].type]} ${q($e[i.key].name)}${this.G.wounded(i)?" (ranny)":""}</span>`).join("")}bindChips(e){e.querySelectorAll("[data-h]").forEach(t=>t.onclick=i=>{i.stopPropagation(),this.heroCard(t.dataset.h)})}canStartMove(e){let t=this.G;return t.movable(e)>0||t.heroesAt(e,t.player).some(i=>t.canHeroMove(i))}sigil(e,t=18){let i=Mi[e.f].emblem;return Gn([e.sym||i[0],i[1],i[2]],t)}troopChips(e,t,i){let s=this.G;return`<div class="troops">${t.map(([r,o])=>{let a=s.U[r],l=i?i(r):0;return`<span class="tchip" data-u="${r}" data-k="${s.fidx[a.f]}">${Vi(a.c,22)}<b>${Be(o)}</b><span>${q(a.n)}</span>${l?`<i title="ruszy\u0142y w tym miesi\u0105cu">\u23F3${Be(l)}</i>`:""}</span>`}).join("")}</div>`}bindTroops(e){e.querySelectorAll(".tchip[data-u]").forEach(t=>t.onclick=i=>{i.stopPropagation(),this.unitInfo(+t.dataset.u,+t.dataset.k)})}unitInfo(e,t){let i=this.G,s=i.U[e],r=i.unitStr(t,e),o=this.modalBack,a=t===i.player&&!i.T(t).noRecruit&&s.c!=="mon";this.modal(`<h3>${this.sigil(s,30)}${Vi(s.c,30)} ${q(s.n)}</h3>
      <p style="color:var(--gold2)">${q(s.C.name)} \xB7 ${q(i.F[t].name)}</p>
      <p class="lore" style="font-size:15px">${q(s.d)}</p>
      <div class="stats">
        <div class="stat"><b>${r.atk.toFixed(2).replace(".",",")}</b><span>atak oddzia\u0142u</span></div>
        <div class="stat"><b>${r.def.toFixed(2).replace(".",",")}</b><span>obrona oddzia\u0142u</span></div>
        ${a?`<div class="stat"><b>${i.unitCost(t,e).toFixed(1).replace(".",",")}</b><span>koszt (z\u0142oto)</span></div>`:""}
        <div class="stat"><b>${i.unitUpkeep(t,e).toFixed(2).replace(".",",")}</b><span>\u017Co\u0142d / miesi\u0105c</span></div>
      </div>
      <p style="color:var(--mut);font-size:13.5px">${q(s.C.info)}</p>
      <div class="row"><button class="btn" id="uiOk">${o?"Wr\xF3\u0107":"Zamknij"}</button></div>`),this.modalUp=o,L("uiOk").onclick=()=>{o?o():this.closeModal()}}showProvince(e){let t=this.G,i=t.P[e],s=t.owner[e],r=t.player,o=s===r,a=t.heroesAt(e),l=L("sheet");l.classList.remove("hidden");let c=s!==t.WILD&&t.cs[s].capital===e,h=o?[]:t.adj[e].filter(g=>t.owner[g]===r&&t.movable(g)>0&&t.canMove(g,e)),f=o?t.heroesAt(e,r).filter(g=>t.mageOk(g)):[],p=o?t.heroesAt(e,r).filter(g=>t.assassinReady(g)&&t.assassinTargets(g).length):[],m=t.comp(e);l.innerHTML=`<h2>${this.shield(s,26)}${q(i.n)}${c?' <span title="siedziba w\u0142adzy">\u2605</span>':""}<button class="x" id="sx">\xD7</button></h2>
      <div class="sub">${q(t.fname(s))} ${this.status(s)}\xB7 ${Sa[i.t]||i.t}, ${um[i.kind]||""}${t.fort[e]?` \xB7 \u{1F3F0} umocnienia ${t.fort[e]}/${Vn}`:""}${i.ot?' \xB7 <span style="color:#e3b26b">otataral \u2013 magia nie dzia\u0142a</span>':""}${t.held[e]<24?' \xB7 <span style="color:#e3b26b">ziemia \u015Bwie\u017Co zdobyta</span>':""}</div>
      <div class="stats">
        <div class="stat"><b>${fm(i.p)}</b><span>ludno\u015B\u0107</span></div>
        <div class="stat"><b>${s===t.WILD?"\u2014":t.provIncome(e).toFixed(1).replace(".",",")}</b><span>z\u0142oto / mies.</span></div>
        <div class="stat"><b>${Be(t.army[e])}</b><span>oddzia\u0142y${o&&t.locked[e]?` (${t.movable(e)} gotowe)`:""}</span></div>
        <div class="stat"><b>${Be(t.defense(e))}</b><span>si\u0142a obrony</span></div>
      </div>
      ${m.length?this.troopChips(e,m,o?g=>t.lockT[e*t.UT+g]:null):""}
      ${a.length?`<div class="row">${this.heroChips(a,r)}</div>`:""}
      <div class="row" id="pAct"></div>`,L("sx").onclick=()=>this.select(-1),this.bindChips(l),this.bindTroops(l);let y=L("pAct");if(o){let g=t.fort[e],d=g>=Vn?"\u{1F3F0} Mury: maks.":`\u{1F3F0} ${g?"Rozbuduj mury":"Umocnij"} (${Ta[g]} z\u0142)`;y.innerHTML=`<button class="btn" id="bRec" ${t.T(r).noRecruit?"disabled":""}>\u{1F6E1}\uFE0F Rekrutuj</button>
        <button class="btn primary" id="bMove" ${this.canStartMove(e)?"":"disabled"}>\u2694\uFE0F Przesu\u0144 / atakuj</button>
        ${f.length?'<button class="btn magic" id="bSpell">\u2728 Czary</button>':""}
        ${p.length?'<button class="btn danger" id="bAss">\u{1F5E1}\uFE0F Zamach</button>':""}
        <button class="btn" id="bFort" ${t.canFort(r,e)?"":"disabled"}>${d}</button>`,L("bRec").onclick=()=>this.recruitDialog(e),L("bMove").onclick=()=>this.startMove(e),L("bSpell")&&(L("bSpell").onclick=()=>this.spellDialog(e)),L("bAss")&&(L("bAss").onclick=()=>this.assassinDialog(p[0])),L("bFort").onclick=()=>{t.buildFort(r,e)&&this.toast(`${i.n}: umocnienia poziom ${t.fort[e]} \u2013 obrona +${Math.round(Ea*100*t.fort[e])}%`,"good"),this.refresh(),this.showProvince(e)}}else y.innerHTML=(s!==t.WILD?`<button class="btn" id="bCt">${this.shield(s,18)} ${q(t.sname(s))}</button>`:"")+(t.hostile(r,s)&&h.length?'<button class="btn danger" id="bAtt">\u2694\uFE0F Atakuj</button>':""),L("bCt")&&(L("bCt").onclick=()=>this.factionCard(s)),L("bAtt")&&(L("bAtt").onclick=()=>{let g=h.sort((d,u)=>t.movable(u)-t.movable(d))[0];this.moveDialog(g,e)})}recruitDialog(e,t){let i=this.G,s=i.player,r=i.cs[s],o=i.recruitable(s);if(!o.length){this.toast("Ta frakcja nie mo\u017Ce werbowa\u0107 wojsk");return}(t===void 0||!o.includes(t))&&(t=o.includes(this.lastRec)?this.lastRec:o[0]),this.lastRec=t;let a=i.U[t],l=i.unitCost(s,t),c=Math.max(0,Math.min(Math.floor(r.gold/l),Math.floor(r.manpower))),h=[1,5,10,20].filter(m=>m<c);this.modal(`<h3>\u{1F6E1}\uFE0F Rekrutacja: ${q(i.P[e].n)}</h3>
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Skarb: <b style="color:var(--txt)">${Be(r.gold)}</b> z\u0142ota \xB7 pob\xF3r: <b style="color:var(--txt)">${Be(r.manpower)}</b>. Nowe oddzia\u0142y rusz\u0105 w nast\u0119pnym miesi\u0105cu.</p>
      <div class="dgrid"><div class="dl"><div class="ulist">${o.map(m=>{let y=i.U[m],g=i.unitStr(s,m);return`<div class="urow ${m===t?"on":""}" data-u="${m}">${Vi(y.c,30)}${this.sigil(y,22)}<span class="tn">${q(y.n)}<small>${q(y.C.name)} \xB7 atak ${g.atk.toFixed(1).replace(".",",")} \xB7 obrona ${g.def.toFixed(1).replace(".",",")}</small></span><b>${i.unitCost(s,m).toFixed(1).replace(".",",")}</b></div>`}).join("")}</div></div><div class="dr">
      <p class="lore" style="font-size:14px;margin:8px 0 2px">${q(a.d)}</p>
      <p style="color:var(--mut);font-size:12.5px;margin:2px 0 6px">${q(a.C.info)} \u017Bo\u0142d ${i.unitUpkeep(s,t).toFixed(2).replace(".",",")} z\u0142 / mies.</p>
      <input type="range" id="rN" min="1" max="${Math.max(1,c)}" value="${Math.max(1,Math.min(10,c))}" ${c?"":"disabled"}>
      <div class="row" style="margin-top:2px">${h.map(m=>`<button class="btn small" data-n="${m}">${m}</button>`).join("")}${c?`<button class="btn small" data-n="${c}">Maks. ${c}</button>`:'<span style="color:#ef8a73">Brak z\u0142ota lub poboru</span>'}</div>
      <p id="rInfo"></p>
      <div class="row stick"><button class="btn primary" id="rGo" ${c?"":"disabled"}>Rekrutuj</button><button class="btn" id="rNo">Anuluj</button></div></div></div>`,!0,!0);let f=document.querySelector("#mbox .urow.on");f&&f.scrollIntoView({block:"nearest"});let p=()=>{let m=+L("rN").value;L("rInfo").innerHTML=`${Be(m)} \xD7 ${q(a.n)} \xB7 koszt <b>${Be(m*l)}</b> z\u0142ota \xB7 \u017Co\u0142d +${(m*i.unitUpkeep(s,t)).toFixed(1).replace(".",",")} / mies.`};L("rN").oninput=p,p(),document.querySelectorAll("#mbox [data-n]").forEach(m=>m.onclick=()=>{L("rN").value=m.dataset.n,p()}),document.querySelectorAll("#mbox .urow").forEach(m=>m.onclick=()=>this.recruitDialog(e,+m.dataset.u)),L("rNo").onclick=()=>this.closeModal(),L("rGo").onclick=()=>{let m=i.recruit(s,e,+L("rN").value,t);this.closeModal(),m&&this.toast(`Zrekrutowano ${Be(m)} \xD7 ${a.n} w: ${i.P[e].n}`,"good"),this.refresh(),this.showProvince(e)}}startMove(e){let t=this.G;this.moveFrom=e,this.sel=e,this.V.sel=e;let i=t.movable(e),s=t.heroesAt(e,t.player).filter(r=>t.canHeroMove(r)).length;this.banner(`Ruch z <b>${q(t.P[e].n)}</b> (${Be(i)} oddz.${s?`, bohaterowie: ${s}`:""}) \u2013 wska\u017C cel`,'<button class="btn small" id="bCan">Anuluj</button>'),L("bCan").onclick=()=>this.cancelMove(),L("sheet").classList.add("hidden"),this.ensureVisible(e),this.refreshMap()}sideLayout(){return window.matchMedia("(orientation: landscape) and (max-height: 560px)").matches}ensureVisible(e,t=!1){let i=this.G.P[e].l,s=this.V,[r,o]=s.mapToScreen(i[0],i[1]);if(this.sideLayout()&&!L("sheet").classList.contains("hidden")){let a=Math.min(s.w*.5,460)+16;(r<a+20||r>s.w-30||o<s.h*.2||o>s.h*.8)&&(s.focus(i[0],i[1],t?s.zoom:Math.max(s.zoom,9)),s.cx-=((a+s.w)/2-s.w/2)/s.zoom,s.clamp(),s.dirty=!0);return}(r<s.w*.2||r>s.w*.8||o<s.h*.3||o>s.h*.72)&&s.focus(i[0],i[1],Math.max(s.zoom,9))}cancelMove(){this.moveFrom=-1,L("banner").classList.add("hidden"),this.refreshMap()}moveDialog(e,t){let i=this.G,s=i.player,r=i.movable(e),o=i.owner[t]!==s,a=i.heroesAt(e,s).filter(u=>i.canHeroMove(u));if(r<=0&&(o||!a.length)){this.toast("Brak gotowych oddzia\u0142\xF3w w tej prowincji");return}let l=i.owner[t],c=i.heroesAt(t,l),h=i.movComp(e),f=i.comp(t),p=o?1:.5;this.modal(`<h3>${o?"\u2694\uFE0F Atak":"\u27A1\uFE0F Przemarsz"}: ${q(i.P[t].n)}</h3>
      <p style="margin-top:0">Z: <b>${q(i.P[e].n)}</b> \xB7 gotowe: <b>${Be(r)}</b>${i.P[e].nb.includes(t)?"":' \xB7 <span style="color:#e3b26b">desant z morza (\u221220%, nie dotyczy lataj\u0105cych)</span>'}</p>
      <div class="dgrid"><div class="dl">${o?`<div class="foe">${this.shield(l,20)} <b>${q(i.fname(l))}</b> \xB7 ${Be(i.army[t])} oddz. \xB7 ${Sa[i.P[t].t]}${i.P[t].kind==="city"?", miasto":i.P[t].kind==="town"?", osada":""}${i.fort[t]?`, umocnienia ${i.fort[t]}`:""}
        ${f.length?this.troopChips(t,f):'<div style="color:var(--mut);font-size:13px">bez wojska \u2013 broni si\u0119 tylko miejscowa ludno\u015B\u0107</div>'}
        ${c.length?`<div class="row" style="margin-top:4px">${this.heroChips(c,s)}</div>`:""}</div>`:""}
      ${h.length?`<div class="mvl">${h.map(([u,w])=>`<div class="mrow">${Vi(i.U[u].c,26)}<span class="tn">${q(i.U[u].n)}</span><input type="range" min="0" max="${w}" value="${Math.round(w*p)}" data-mu="${u}"><b id="mc${u}"></b></div>`).join("")}</div>`:""}</div><div class="dr">
      ${h.length?'<div class="row" style="margin-top:4px"><button class="btn small" data-f="0">Nikt</button><button class="btn small" data-f=".25">25%</button><button class="btn small" data-f=".5">50%</button><button class="btn small" data-f=".75">75%</button><button class="btn small" data-f="1">Wszyscy</button></div>':""}
      <p id="mInfo"></p>${o?'<div class="odds"><i id="mOdds"></i></div>':""}
      ${a.length?`<p style="margin:10px 0 0;color:var(--mut)">Bohaterowie id\u0105cy z armi\u0105:</p><div class="hchecks">${a.map(u=>`<label class="check"><input type="checkbox" data-hk="${u.key}" ${$e[u.key].type!=="assassin"&&$e[u.key].type!=="schemer"?"checked":""}> ${Wi[$e[u.key].type]} ${q($e[u.key].name)}${i.wounded(u)?" (ranny)":""}</label>`).join("")}</div>`:""}
      <div class="row stick"><button class="btn ${o?"danger":"primary"}" id="mGo">${o?"Atakuj":"Wy\u015Blij"}</button><button class="btn" id="mNo">Anuluj</button></div></div></div>`,!0,!0),this.bindTroops(L("mbox")),this.modalBack=()=>{this.modalBack=null,this.moveDialog(e,t)};let m=()=>[...document.querySelectorAll("#mbox [data-mu]")],y=()=>m().map(u=>[+u.dataset.mu,+u.value]).filter(([,u])=>u>0),g=()=>[...document.querySelectorAll("#mbox [data-hk]")].filter(u=>u.checked).map(u=>u.dataset.hk),d=()=>{let u=y(),w=Ut(u),_=g();for(let A of m())L("mc"+A.dataset.mu).textContent=`${A.value}/${A.max}`;if(o){let A=_.map(M=>i.heroByKey(M)),C=w>0?i.winChance(e,t,w,A,u):0;L("mInfo").innerHTML=`${Be(w)} oddz. \xB7 si\u0142a ataku <b>${Be(w>0?i.attack(e,t,w,A,u):0)}</b> wobec obrony <b>${Be(i.defense(t,A))}</b> \xB7 szansa zwyci\u0119stwa <b>${Math.round(C*100)}%</b>`,L("mOdds").style.width=Math.round(C*100)+"%"}else L("mInfo").innerHTML=`${Be(w)} oddz.${_.length?` i bohaterowie: ${_.length}`:""}`;L("mGo").disabled=o?w<1:w<1&&!_.length};m().forEach(u=>u.oninput=d),document.querySelectorAll("#mbox [data-hk]").forEach(u=>u.onchange=d),document.querySelectorAll("#mbox [data-f]").forEach(u=>u.onclick=()=>{for(let w of m())w.value=Math.round(+w.max*+u.dataset.f);d()}),d(),L("mNo").onclick=()=>{this.modalBack=null,this.closeModal()},L("mGo").onclick=()=>{let u=y(),w=g();this.modalBack=null,this.closeModal();let _=i.move(e,t,Ut(u),w,u);if(_&&(_.type==="win"||_.type==="loss")&&(this.reports?this.battleReport(_):_.type==="win"?this.toast(`Zwyci\u0119stwo! Zdobyto: ${i.P[t].n} (straty ${Be(_.lossA)})`,"good"):this.toast(`Atak odparty w: ${i.P[t].n}. Straty ${Be(_.lossA)}, wr\xF3g straci\u0142 ${Be(_.lossB)}`,"bad"),!this.reports&&_.fates))for(let[A,C]of _.fates)(C!=="wounded"||i.heroByKey(A).f===s)&&this.toast(`${$e[A].name}: ${C==="dead"?"poleg\u0142(a)!":C==="reborn"?"zgin\u0105\u0142 i powsta\u0142 zn\xF3w":"ranny/ranna"}`,C==="dead"&&i.heroByKey(A).f===s?"bad":"");this.moveFrom=this.canStartMove(e)&&i.owner[e]===s?e:-1,this.moveFrom>=0?this.startMove(e):L("banner").classList.add("hidden"),this.refresh(),_&&this.reports&&(_.type==="win"||_.type==="loss")||this.checkEnd()}}battleReport(e){let t=this.G,i=t.player,s=e.type==="win",r=(l,c,h,f,p)=>`<div class="bside"><div class="bh">${this.shield(l,22)}<span><b>${q(t.fname(l))}</b><small>${p}</small></span></div>
      ${c.map(([m,y])=>{let g=(h.find(d=>d[0]===m)||[0,0])[1];return`<div class="brow">${Vi(t.U[m].c,20)}<span>${q(t.U[m].n)}</span><b>${Be(y)}</b>${g?`<i class="neg">\u2212${Be(g)}</i>`:"<i></i>"}</div>`}).join("")||'<div class="brow"><span style="color:var(--mut)">tylko miejscowa ludno\u015B\u0107</span></div>'}
      ${f.length?`<div class="bhero">${f.map(m=>`${Wi[$e[m].type]} ${q($e[m].name)}`).join(", ")}</div>`:""}</div>`,o={dead:"poleg\u0142(a)",wounded:"ranny/ranna",reborn:"zgin\u0105\u0142 i powsta\u0142 zn\xF3w"},a=e.a===i?s?"\u{1F3C6} Zwyci\u0119stwo":"\u{1F4A5} Atak odparty":s?"\u{1F525} Kl\u0119ska":"\u{1F6E1}\uFE0F Obrona";this.modal(`<h3>${a}: ${q(t.P[e.to].n)}</h3>
      <p style="margin-top:0">Straty: <b>${Be(e.lossA)}</b> po stronie atakuj\u0105cych, <b>${Be(e.lossB)}</b> po stronie obro\u0144c\xF3w.${s&&e.fled?` ${Be(e.fled)} obro\u0144c\xF3w wycofa\u0142o si\u0119.`:""}${s?` ${q(t.P[e.to].n)} przechodzi w r\u0119ce: ${q(t.fname(e.a))}.`:""}</p>
      ${e.fates.length?`<p>${e.fates.map(([l,c])=>`${q($e[l].name)}: <b class="${c==="dead"?"neg":""}">${o[c]||c}</b>`).join(" \xB7 ")}</p>`:""}
      <div class="bgrid">${r(e.a,e.sent,e.lostA,e.heroes,"atakuj\u0105cy")}${r(e.b,e.defComp,e.lostB,e.defHeroes,"obro\u0144cy")}</div>
      <label class="check" style="margin-top:8px"><input type="checkbox" id="brOff"> Nie pokazuj wi\u0119cej raport\xF3w z bitew (zostan\u0105 kr\xF3tkie powiadomienia)</label>
      <div class="row stick"><button class="btn primary" id="brOk">Dalej</button></div>`,!0,!0),this.bindTroops(L("mbox")),this.modalBack=()=>{this.modalBack=null,this.battleReport(e)},L("brOk").onclick=()=>{L("brOff").checked&&(this.reports=!1,Ys(Ol,"0")),this.closeModal(),this.checkEnd()}}spellDialog(e){let t=this.G,i=t.player,s=t.cs[i],r=t.heroesAt(e,i).filter(o=>t.mageOk(o));this.modal(`<h3>\u2728 Magia grot</h3><p>Moc frakcji: <b>${Math.floor(s.moc)}</b> / ${js} (+${t.economy(i).mocRegen.toFixed(1).replace(".",",")} / mies.)</p>
      ${r.map(o=>{let a=$e[o.key],l=t.spellBlocked(o);return`<div class="fac"><div style="font-size:24px">${Wi[a.type]}</div><div style="flex:1"><b>${q(a.name)}</b> <span style="color:var(--mut)">\xB7 magia ${a.magic}</span>
          ${l?`<div class="d">${q(l)}</div>`:""}
          <div class="row">${Object.entries(Nt).map(([c,h])=>{let f=l?0:t.spellTargets(o,c).length;return`<button class="btn small magic" data-h="${o.key}" data-sp="${c}" ${l||s.moc<h.cost||!f?"disabled":""}>${h.icon} ${h.name} (${h.cost})</button>`}).join("")}</div></div></div>`}).join("")}
      <p style="color:var(--mut);font-size:13px">${Object.values(Nt).map(o=>`<b>${o.name}</b>: ${o.desc}`).join("<br>")}</p>
      <div class="row"><button class="btn" id="spNo">Zamknij</button></div>`),L("spNo").onclick=()=>this.closeModal(),document.querySelectorAll("#mbox [data-sp]").forEach(o=>o.onclick=()=>{let a=t.heroByKey(o.dataset.h),l=o.dataset.sp;if(this.closeModal(),l==="heal"){let c=t.cast(a,"heal",a.loc);c&&this.toast(`${$e[a.key].name}: ${c.healed.length?`uleczono bohater\xF3w (${c.healed.length}), `:""}+${c.add} oddz.`,"good"),this.refresh(),this.showProvince(a.loc);return}this.startTarget(a,l)})}startTarget(e,t){let i=this.G;this.target={h:e.key,sp:t,list:i.spellTargets(e,t)},L("sheet").classList.add("hidden"),this.banner(`${Nt[t].icon} <b>${Nt[t].name}</b> \u2013 wska\u017C ${t==="strike"?"wrog\u0105 armi\u0119":"w\u0142asn\u0105 prowincj\u0119"}`,'<button class="btn small" id="bCanT">Anuluj</button>'),L("bCanT").onclick=()=>this.cancelTarget(),this.ensureVisible(e.loc),this.refreshMap()}cancelTarget(){this.target=null,L("banner").classList.add("hidden"),this.refreshMap()}spellAt(e){let t=this.G,i=t.player,s=this.target,r=t.heroByKey(s.h),o=$e[r.key];if(s.sp==="strike"){let h=Math.min(Math.floor(t.army[e]*.5),Math.round(2+.9*o.magic));this.modal(`<h3>\u26A1 Uderzenie grot\u0105</h3><p>${q(o.name)} uderzy w ${q(t.P[e].n)} (${Be(t.army[e])} oddz., ${q(t.fname(t.owner[e]))}). Zginie oko\u0142o <b>${h}</b> oddz.</p>
        <div class="row"><button class="btn magic" id="sGo">Uderz (${Nt.strike.cost} Mocy)</button><button class="btn" id="sNo">Anuluj</button></div>`),L("sNo").onclick=()=>{this.closeModal(),this.cancelTarget()},L("sGo").onclick=()=>{let f=t.cast(r,"strike",e);this.closeModal(),this.cancelTarget(),f&&this.toast(`Grota rozdziera szeregi wroga: \u2212${f.kill} oddz.`,"good"),this.refresh()};return}let a=Math.min(t.movable(r.loc),8+2*o.magic),l=t.heroesAt(r.loc,i).filter(h=>h!==r&&t.canHeroMove(h));this.modal(`<h3>\u{1F300} Podr\xF3\u017C grot\u0105: ${q(t.P[e].n)}</h3><p>${q(o.name)} mo\u017Ce przenie\u015B\u0107 do <b>${8+2*o.magic}</b> oddz. (gotowych: ${Be(t.movable(r.loc))}).</p>
      ${a>0?`<input type="range" id="tN" min="0" max="${a}" value="${a}">`:'<input type="hidden" id="tN" value="0">'}<p id="tInfo"></p>
      ${l.map(h=>`<label class="check"><input type="checkbox" data-hk="${h.key}" checked> ${Wi[$e[h.key].type]} ${q($e[h.key].name)}</label>`).join("")}
      <div class="row"><button class="btn magic" id="tGo">Otw\xF3rz grot\u0119 (${Nt.travel.cost} Mocy)</button><button class="btn" id="tNo">Anuluj</button></div>`);let c=()=>{L("tInfo").textContent=`${L("tN").value} oddz.`};L("tN").type==="range"&&(L("tN").oninput=c),c(),L("tNo").onclick=()=>{this.closeModal(),this.cancelTarget()},L("tGo").onclick=()=>{let h=[...document.querySelectorAll("#mbox [data-hk]")].filter(p=>p.checked).map(p=>p.dataset.hk),f=t.cast(r,"travel",e,{n:+L("tN").value,heroes:h});this.closeModal(),this.cancelTarget(),f&&(this.toast(`Przej\u015Bcie przez grot\u0119: ${f.n} oddz. w ${t.P[e].n}`,"good"),this.select(e)),this.refresh()}}assassinDialog(e){let t=this.G,i=$e[e.key],s=t.assassinTargets(e);this.modal(`<h3>\u{1F5E1}\uFE0F Zamach</h3><p>${q(i.name)} mo\u017Ce dosi\u0119gn\u0105\u0107 wrog\xF3w w promieniu 2 prowincji. Po pr\xF3bie musi odczeka\u0107 4 miesi\u0105ce. Pora\u017Cka grozi ran\u0105 lub \u015Bmierci\u0105.</p>
      ${s.map(r=>`<div class="item" data-t="${r.key}">${this.shield(r.f,22)}<span class="nm">${q($e[r.key].name)}<small>${q($e[r.key].title)} \xB7 ${q(t.P[r.loc].n)}</small></span><b>${Math.round(t.assassinChance(e,r)*100)}%</b></div>`).join("")}
      <div class="row"><button class="btn" id="aNo">Anuluj</button></div>`),L("aNo").onclick=()=>this.closeModal(),document.querySelectorAll("#mbox [data-t]").forEach(r=>r.onclick=()=>{let o=t.heroByKey(r.dataset.t),a=t.assassinate(e,o);this.closeModal(),a&&(a.ok?this.toast(`${$e[o.key].name}: ${a.fate==="dead"?"nie \u017Cyje!":"ci\u0119\u017Cko ranny"}`,"good"):this.toast(`Zamach si\u0119 nie uda\u0142${a.self==="dead"?` \u2013 ${i.name} ginie`:a.self==="wounded"?` \u2013 ${i.name} jest ranny`:""}`,"bad"),this.refresh(),this.sel>=0&&this.showProvince(this.sel),this.checkEnd())})}openHeroes(e="mine"){let t=this.G,i=t.player,s=L("side");s.classList.remove("hidden");let r=t.heroes.filter(o=>e==="mine"?o.f===i:o.f!==i&&!o.gone).sort((o,a)=>(a.dead?-1:0)-(o.dead?-1:0)||o.f-a.f);s.innerHTML=`<header><h3>\u2B50 Bohaterowie</h3><button class="x" id="hx">\xD7</button></header>
      <div class="tabs"><button class="btn small ${e==="mine"?"primary":""}" data-t="mine">Twoi</button><button class="btn small ${e==="foes"?"primary":""}" data-t="foes">Pozostali</button></div>
      <div class="list">${r.map(o=>{let a=$e[o.key],l=o.dead?'<span class="tag dead">POLEG\u0141</span>':o.gone?'<span class="tag dead">ODSZED\u0141</span>':t.wounded(o)?`<span class="tag wnd">RANNY ${o.wound-t.turn}</span>`:"";return`<div class="item" data-h="${o.key}">${this.shield(o.f,22)}<span style="font-size:18px">${Wi[a.type]}</span><span class="nm">${q(a.name)}<small>${q(a.title)}${o.dead||o.gone?"":" \xB7 "+q(t.P[o.loc].n)}</small></span>${l}</div>`}).join("")||'<p style="color:var(--mut);padding:12px">Brak bohater\xF3w</p>'}</div>`,L("hx").onclick=()=>s.classList.add("hidden"),s.querySelectorAll("[data-t]").forEach(o=>o.onclick=()=>this.openHeroes(o.dataset.t)),s.querySelectorAll("[data-h]").forEach(o=>o.onclick=()=>this.heroCard(o.dataset.h))}heroCard(e){let t=this.G,i=t.player,s=t.heroByKey(e),r=$e[e],o=[];r.atk&&o.push(`Atak ${r.atk>0?"+":""}${Math.round((r.atk+(s?s.atkB:0))*100)}%`),r.def&&o.push(`Obrona +${Math.round(r.def*100)}%`),r.magic&&o.push(`Magia ${r.magic} (w bitwie +${r.magic*2}% i ${(r.magic*.8).toFixed(1).replace(".",",")} si\u0142y; Moc +${(r.magic*.3).toFixed(1).replace(".",",")}/mies.)`),r.siege&&o.push(`Szturm na miasta +${Math.round(r.siege*100)}%`),r.skill&&o.push(`Skrytob\xF3jstwo ${Math.round(r.skill*100)}`);let a=[r.immortal&&"nie mo\u017Ce zgin\u0105\u0107",r.hardy&&"twardy (mniejsza szansa \u015Bmierci)",r.otataral&&"otataral \u2013 gasi magi\u0119 w swoich bitwach",r.dragnipur&&"Dragnipur \u2013 wr\xF3g traci wi\u0119cej",r.reborn&&"powraca silniejszy po \u015Bmierci"].filter(Boolean),l=s?s.dead?"poleg\u0142":s.gone?"odszed\u0142":t.wounded(s)?`ranny (jeszcze ${s.wound-t.turn} mies.)`:"got\xF3w do walki":"",c=s&&s.f===i&&t.heroUp(s);this.modal(`<h3>${s?this.shield(s.f,26):""}${q(r.name)}</h3>
      <p style="color:var(--gold2)">${q(r.title)} \xB7 ${Wi[r.type]} ${dm[r.type]}</p>
      <p class="lore">${q(r.desc)}</p>
      ${o.length?`<p>${o.join(" \xB7 ")}</p>`:""}${a.length?`<p style="color:var(--mut)">${a.join(" \xB7 ")}</p>`:""}
      ${s?`<p>Stan: <b>${l}</b>${t.heroUp(s)?` \xB7 ${q(t.P[s.loc].n)}`:""}</p>`:""}
      <div class="row">${s&&t.heroUp(s)?'<button class="btn" id="hcShow">\u{1F5FA}\uFE0F Poka\u017C</button>':""}
        ${c&&t.mageOk(s)?'<button class="btn magic" id="hcSp">\u2728 Czary</button>':""}
        ${c&&t.assassinReady(s)&&t.assassinTargets(s).length?'<button class="btn danger" id="hcAs">\u{1F5E1}\uFE0F Zamach</button>':""}
        <button class="btn" id="hcNo">Zamknij</button></div>`),L("hcNo").onclick=()=>this.closeModal(),L("hcShow")&&(L("hcShow").onclick=()=>{this.closeModal(),L("side").classList.add("hidden");let h=t.P[s.loc].l;this.V.focus(h[0],h[1],Math.max(this.V.zoom,9)),this.select(s.loc)}),L("hcSp")&&(L("hcSp").onclick=()=>{L("side").classList.add("hidden"),this.spellDialog(s.loc)}),L("hcAs")&&(L("hcAs").onclick=()=>{L("side").classList.add("hidden"),this.assassinDialog(s)})}openDiplomacy(){let e=this.G,t=e.player,i=L("side");i.classList.remove("hidden");let s=[];for(let r=0;r<e.K;r++)r===t||r===e.WILD||r===e.INACTIVE||!e.cs[r].alive||s.push({k:r,war:e.atWar(t,r),ally:e.allied(t,r),pow:e.power(r)});s.sort((r,o)=>o.war-r.war||o.ally-r.ally||o.pow-r.pow),i.innerHTML=`<header><h3>\u{1F91D} Dyplomacja</h3><button class="x" id="dx">\xD7</button></header>
      <div class="list">${s.map(r=>{let o=Math.round(e.relation(t,r.k)),a=e.truceLeft(t,r.k);return`<div class="item" data-k="${r.k}">${this.shield(r.k,24)}<span class="nm">${q(e.fname(r.k))}<small>${e.provincesCount(r.k)} prow. \xB7 ${Be(e.economy(r.k).units)} oddz.</small></span>
          ${e.cs[r.k].monster?'<span class="tag mon">POTW\xD3R</span>':""}${r.war?'<span class="tag war">WOJNA</span>':""}${r.ally?'<span class="tag ally">SOJUSZ</span>':""}${a?'<span class="tag truce">ROZEJM</span>':""}
          ${e.passive(r.k)?"":`<span class="rel ${o>0?"pos":o<0?"neg":""}">${o>0?"+":""}${o}</span>`}</div>`}).join("")||'<p style="color:var(--mut);padding:12px">Brak innych frakcji</p>'}</div>`,L("dx").onclick=()=>i.classList.add("hidden"),i.querySelectorAll("[data-k]").forEach(r=>r.onclick=()=>this.factionCard(+r.dataset.k))}armyOf(e){let t=this.G,i=new Map;for(let s=0;s<t.N;s++)if(t.owner[s]===e&&t.army[s])for(let[r,o]of t.comp(s))i.set(r,(i.get(r)||0)+o);if(!i.size)for(let[s]of t.cs[e].mix)i.set(s,0);return[...i.entries()].sort((s,r)=>r[1]-s[1])}factionCard(e){let t=this.G,i=t.player,s=t.F[e],r=t.cs[e],o=t.economy(e),a=t.atWar(i,e),l=t.allied(i,e),c=t.truceLeft(i,e),h=Math.round(t.relation(i,e)),f=t.power(e)/Math.max(t.power(i),1),p=t.enemiesOf(e).filter(u=>t.cs[u].alive).map(u=>t.fname(u)),m=r.allies.map(u=>t.fname(u)),y=a&&t.peaceImpossible(i,e),g=t.heroesOf(e);this.modal(`<h3>${this.shield(e,30)}${q(t.fname(e))}</h3>
      <p class="lore" style="font-size:14.5px">${q(s.desc)}</p>
      <div class="stats">
        <div class="stat"><b>${o.provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${Be(o.units)}</b><span>oddzia\u0142y</span></div>
        <div class="stat"><b>${f<.5?"du\u017Co s\u0142absza":f<.9?"s\u0142absza":f<1.15?"podobna":f<2?"silniejsza":"du\u017Co silniejsza"}</b><span>si\u0142a wobec Ciebie</span></div>
        ${t.passive(e)?"":`<div class="stat"><b class="${h>0?"pos":h<0?"neg":""}">${h>0?"+":""}${h}</b><span>stosunki</span></div>`}
      </div>
      ${g.length?`<div class="row">${this.heroChips(g,i)}</div>`:""}
      <p style="margin:10px 0 2px;color:var(--mut)">Wojska:</p>${this.troopChips(-1,this.armyOf(e))}
      ${m.length?`<p>Sojusznicy: ${q(m.join(", "))}</p>`:""}${p.length?`<p>W wojnie z: ${q(p.join(", "))}</p>`:""}
      ${a?`<p>Wynik wojny (prowincje): <b>${Dl(t.warScore(i,e))}</b></p>`:""}
      ${y?`<p style="color:#e3b26b">${r.monster?"Z tym wrogiem nie da si\u0119 pertraktowa\u0107.":t.isSworn(i,e)?"Wojna na \u015Bmier\u0107 i \u017Cycie \u2013 pok\xF3j jest niemo\u017Cliwy.":"Na pok\xF3j jest jeszcze za wcze\u015Bnie."}</p>`:""}
      ${c?`<p>Rozejm jeszcze przez ${c} mies.</p>`:""}
      <div class="row">
        ${r.monster||t.passive(e)&&!a&&e!==t.fidx.seguleh?"":a?`<button class="btn primary" id="cPeace" ${y?"disabled":""}>\u{1F54A}\uFE0F Zaproponuj pok\xF3j</button>`:`<button class="btn danger" id="cWar" ${c?"disabled":""}>\u2694\uFE0F Wypowiedz wojn\u0119</button>`}
        ${t.passive(e)||r.monster?"":l?'<button class="btn" id="cBreak">Zerwij sojusz</button>':a?"":'<button class="btn blue" id="cAlly">\u{1F91D} Zaproponuj sojusz</button>'}
        ${a||t.passive(e)||r.monster?"":`<button class="btn" id="cGift">\u{1F381} Podaruj ${Be(Math.max(1,t.cs[i].gold*.1))} z\u0142ota</button>`}
        <button class="btn" id="cShow">\u{1F5FA}\uFE0F Poka\u017C</button><button class="btn" id="cNo">Zamknij</button>
      </div>`),this.bindChips(L("mbox")),this.bindTroops(L("mbox")),this.modalBack=()=>{this.modalBack=null,this.factionCard(e)};let d=()=>{this.modalBack=null,this.closeModal(),this.refresh(),L("side").classList.contains("hidden")||this.openDiplomacy()};L("cWar")&&(L("cWar").onclick=()=>{this.confirm(`Wypowiedzie\u0107 wojn\u0119: ${t.fname(e)}?${r.allies.length?` Sojusznicy (${m.join(", ")}) mog\u0105 przyst\u0105pi\u0107 do wojny.`:""}`,()=>{t.declareWar(i,e),this.toast(`Wypowiedziano wojn\u0119: ${t.fname(e)}`,"bad"),d()})}),L("cPeace")&&(L("cPeace").onclick=()=>{t.acceptsPeace(e,i)?(t.makePeace(i,e),this.toast(`${t.fname(e)}: pok\xF3j przyj\u0119ty`,"good")):this.toast(`${t.fname(e)} odrzuca pok\xF3j`,"bad"),d()}),L("cAlly")&&(L("cAlly").onclick=()=>{t.acceptsAlliance(e,i)?(t.formAlliance(i,e),this.toast(`${t.fname(e)} zawiera z Tob\u0105 sojusz!`,"good")):this.toast(`${t.fname(e)} odrzuca sojusz (potrzebne lepsze stosunki)`,"bad"),d()}),L("cBreak")&&(L("cBreak").onclick=()=>{t.breakAlliance(i,e),d()}),L("cGift")&&(L("cGift").onclick=()=>{let u=t.gift(i,e,Math.max(1,Math.round(t.cs[i].gold*.1)));u&&this.toast(`Podarowano ${Be(u)} z\u0142ota \u2013 stosunki si\u0119 poprawi\u0142y`,"good"),d()}),L("cShow").onclick=()=>{this.closeModal(),L("side").classList.add("hidden");let u=r.capital;if(u>=0){let w=t.P[u].l;this.V.focus(w[0],w[1],Math.max(this.V.zoom,7)),this.select(u)}},L("cNo").onclick=()=>this.closeModal()}goalModal(e=!1){let t=this.G,i=t.ch,s=t.player,r=t.goalOf(s),o=t.goalStatus(s);this.modal(`<h3>${e?"\u{1F4D6}":"\u{1F3AF}"} ${q(i.book)}: ${q(i.title)}</h3>
      ${e?`<p class="lore">${q(i.intro)}</p>`:""}
      <div class="fac">${this.shield(s,34)}<div style="flex:1"><b>${q(t.fname(s))}</b><div class="g">\u{1F3AF} ${q(r.text)}</div>
        <div style="margin-top:6px">${o.lines.map(a=>`<div class="goal"><i>${a.ok?"\u2705":"\u25AB\uFE0F"}</i>${q(a.text)}</div>`).join("")}</div></div></div>
      ${e?'<p style="color:var(--mut);font-size:13.5px">Dotknij swojej prowincji, aby rekrutowa\u0107, ruszy\u0107 armi\u0105 z bohaterami, rzuci\u0107 czar lub wys\u0142a\u0107 skrytob\xF3jc\u0119. Co kilka miesi\u0119cy odkrywa si\u0119 karta Talii Smok\xF3w. Szczeg\xF3\u0142y w \u201EJak gra\u0107\u201D.</p>':""}
      <div class="row"><button class="btn primary" id="gOk">${e?"Do dzie\u0142a":"Zamknij"}</button>${e?'<button class="btn" id="gHelp">\u2754 Jak gra\u0107</button>':""}</div>`),L("gOk").onclick=()=>this.closeModal(),L("gHelp")&&(L("gHelp").onclick=()=>this.help())}endTurn(){this.busy||this.G.result==="lose"||(this.cancelMove(),this.target&&this.cancelTarget(),this.select(-1),this.busy=!0,L("busy").classList.remove("hidden"),this.turnEvents=[],this.recording=!0,setTimeout(()=>{let e=this.G;e.offers=[],Pl(e),e.endTurnEconomy();let t=e.runEvents(),i=e.drawCard();this.recording=!1,this.busy=!1,L("busy").classList.add("hidden"),this.save(),this.refresh();for(let s of t)this.queue.push({type:"event",...s});i&&this.queue.push({type:"card",...i}),this.report();for(let s of e.offers||[])this.queue.push(s);e.offers=[],this.next()},40))}onGame(e,t){let i=this.G;if(this.mode!=="play")return;let s=i.player;e==="note"&&t.who.includes(s)&&!this.recording&&!t.important&&this.toast(t.text),this.recording&&(e==="battle"&&(t.a===s||t.b===s)&&this.turnEvents.push(t),e==="note"&&t.who.includes(s)&&!t.important&&this.turnEvents.push({note:t.text}),e==="allyCall"&&this.queue.push({type:"allyCall",...t}))}report(){let e=this.G,t=e.player,i=this.turnEvents,s=i.filter(l=>l.type==="win"&&l.b===t),r=i.filter(l=>l.type==="loss"&&l.b===t),o=i.filter(l=>l.note);if(!s.length&&!r.length&&!o.length)return;let a=[];for(let l of o.slice(-12))a.push(`<p>\u{1F4DC} ${q(l.note)}</p>`);for(let l of r)a.push(`<p class="pos">\u{1F6E1}\uFE0F Odparto atak (${q(e.fname(l.a))}) na: ${q(e.P[l.to].n)} \u2013 wr\xF3g straci\u0142 ${Be(l.lossA)} oddz.</p>`);for(let l of s)a.push(`<p class="neg">\u{1F525} Utracono: ${q(e.P[l.to].n)} na rzecz: ${q(e.fname(l.a))}</p>`);this.queue.push({type:"report",html:`<h3>\u{1F4C5} ${q(e.date())}</h3>${a.join("")}`})}next(){let e=this.G,t=e.player,i=this.queue.shift();if(!i){this.checkEnd();return}let s=(r,o="Dalej")=>{this.modal(`${r}<div class="row"><button class="btn primary" id="qOk">${o}</button></div>`,!1),L("qOk").onclick=()=>{this.closeModal(),this.next()}};if(i.type==="report")return s(i.html);if(i.type==="event")return s(`<h3>${i.f!==void 0?this.shield(i.f,28):"\u{1F4DC}"} Kronika: ${q(e.date())}</h3><p class="lore">${q(i.text)}</p>`);if(i.type==="card"){let r=i.card;return s(`<h3>\u{1F0A0} Talia Smok\xF3w</h3>
        <div class="card" style="background:radial-gradient(circle at 50% 40%, ${r.col}, #0d0b09)"><div class="h">${q(r.house)}</div>${Il(r.sym,"#f3dfa6",110)}<div class="n">${q(r.name)}</div></div>
        <p class="lore" style="text-align:center">${q(r.text)}</p>
        <p style="text-align:center">${this.shield(i.f,18)} <b>${q(e.fname(i.f))}</b>${i.f===t?" (Ty)":""}: ${q(i.out)}</p>`)}if(i.type==="peace"&&e.atWar(t,i.from)){this.modal(`<h3>${this.shield(i.from,26)}Propozycja pokoju</h3><p>${q(e.fname(i.from))} proponuje zako\u0144czenie wojny. Wynik wojny: <b>${Dl(e.warScore(t,i.from))}</b> prowincji.</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzu\u0107</button></div>`,!1),L("qY").onclick=()=>{e.makePeace(t,i.from),this.closeModal(),this.refresh(),this.next()},L("qN").onclick=()=>{this.closeModal(),this.next()};return}if(i.type==="alliance"&&!e.allied(t,i.from)&&!e.atWar(t,i.from)){this.modal(`<h3>${this.shield(i.from,26)}Propozycja sojuszu</h3><p>${q(e.fname(i.from))} proponuje sojusz obronny: je\u015Bli kto\u015B Ci\u0119 zaatakuje, stanie po Twojej stronie (i odwrotnie).</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzu\u0107</button></div>`,!1),L("qY").onclick=()=>{e.formAlliance(t,i.from),this.closeModal(),this.refresh(),this.next()},L("qN").onclick=()=>{e.addRelation(t,i.from,-5),this.closeModal(),this.next()};return}if(i.type==="allyCall"&&e.allied(t,i.ally)&&!e.atWar(t,i.attacker)){this.modal(`<h3>${this.shield(i.ally,26)}Wezwanie sojusznika</h3><p>${q(e.fname(i.attacker))} zaatakowa\u0142 Twojego sojusznika: ${q(e.fname(i.ally))}. Czy stajesz do wojny?</p>
        <div class="row"><button class="btn danger" id="qY">Do broni!</button><button class="btn" id="qN">Pozosta\u0144 z boku</button></div>`,!1),L("qY").onclick=()=>{e.joinWar(t,i.attacker),this.closeModal(),this.refresh(),this.next()},L("qN").onclick=()=>{e.addRelation(t,i.ally,-35),e.breakAlliance(i.ally,t),this.closeModal(),this.refresh(),this.next()};return}this.next()}checkEnd(){let e=this.G,t=e.player;if(e.result)return!!e.result;let i=e.goalStatus(t).state;if(!i)return!1;e.result=i;let[s,r]=[e.chId,e.F[t].key];if(i==="win"){this.markWon(s,r),this.save();let o=bn.findIndex(l=>l.id===s),a=bn[o+1];this.modal(`<h3>\u{1F3C6} Zwyci\u0119stwo!</h3><p class="lore">${q(e.fname(t))} osi\u0105ga sw\xF3j cel w rozdziale \u201E${q(e.ch.title)}\u201D (${q(e.date())}). Kronikarze Imperium \u2013 i jego wrog\xF3w \u2013 zapisz\u0105 to imi\u0119.</p>
        <div class="row"><button class="btn primary" id="eNext">${a?`Dalej: ${q(a.title)}`:"Wyb\xF3r rozdzia\u0142u"}</button><button class="btn" id="ePlay">Graj dalej</button></div>`,!1),L("eNext").onclick=()=>{this.closeModal(),a?(this.mode="chapters",this.hideAll(),this.chapterIntro(a.id)):this.showChapters()},L("ePlay").onclick=()=>this.closeModal()}else pm(Zs),this.modal(`<h3>\u{1F56F}\uFE0F Kl\u0119ska</h3><p class="lore">${q(e.fname(t))} nie osi\u0105ga celu: ${q(e.goalOf(t).text)} (${q(e.date())}). Kaptur zbiera swoje \u017Cniwo \u2013 ale Talia Smok\xF3w zawsze daje drug\u0105 szans\u0119.</p>
        <div class="row"><button class="btn primary" id="eAgain">Spr\xF3buj ponownie</button><button class="btn" id="eCh">Wyb\xF3r rozdzia\u0142u</button></div>`,!1),L("eAgain").onclick=()=>{this.diff=e.diff,this.startGame(s,r)},L("eCh").onclick=()=>this.showChapters();return!0}save(){this.G.result!=="lose"&&Ys(Zs,this.G.save())}gameMenu(){let e=this.G;this.modal(`<h3>\u2630 Menu</h3><p>${this.shield(e.player,20)} ${q(e.fname(e.player))} \xB7 ${q(e.ch.title)} \xB7 ${q(e.date())} \xB7 poziom: ${q((Zt[e.diff]||Zt[1]).name.toLowerCase())}</p>
      <div class="row"><button class="btn" id="gLog">\u{1F4DC} Kronika</button><button class="btn" id="gCodex">\u{1F4D6} Kodeks</button><button class="btn" id="gHelp">\u2754 Jak gra\u0107</button></div>
      <div class="row"><button class="btn" id="gSave">\u{1F4BE} Zapisz</button><button class="btn" id="gRestart">\u21BA Od nowa</button><button class="btn danger" id="gQuit">Menu g\u0142\xF3wne</button></div>
      <div class="row"><button class="btn primary" id="gNo">Wr\xF3\u0107 do gry</button></div>`),L("gLog").onclick=()=>this.chronicle(),L("gCodex").onclick=()=>this.codex(),L("gHelp").onclick=()=>this.help(),L("gSave").onclick=()=>{this.save(),this.toast("Zapisano gr\u0119","good"),this.closeModal()},L("gRestart").onclick=()=>this.confirm("Zacz\u0105\u0107 ten rozdzia\u0142 od nowa?",()=>{this.diff=e.diff,this.startGame(e.chId,e.F[e.player].key)}),L("gQuit").onclick=()=>{this.save(),this.showMenu()},L("gNo").onclick=()=>this.closeModal()}chronicle(){let t=this.G.log.slice(-80).reverse().map(i=>`<p style="margin:5px 0"><span style="color:var(--mut)">Mies. ${i.turn+1}</span> ${q(i.text)}</p>`).join("");this.modal(`<h3>\u{1F4DC} Kronika</h3>${t||"<p>Na razie spokojnie\u2026</p>"}<div class="row"><button class="btn" id="cOk">Zamknij</button></div>`),L("cOk").onclick=()=>this.closeModal()}codex(){this.modal(`<h3>\u{1F4D6} Kodeks</h3>
      <details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">Klasy jednostek</summary>
        ${Object.entries(Hn).map(([e,t])=>`<div class="urow" style="cursor:default">${Vi(e,30)}<span class="tn">${q(t.name)}<small>atak \xD7${t.atk} \xB7 obrona \xD7${t.def}${t.upk?` \xB7 koszt \xD7${t.cost}`:""}</small><small>${q(t.info)}</small></span></div>`).join("")}
      </details>${Sl.map(([e,t])=>`<details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">${q(e)}</summary><p class="lore" style="font-size:15px">${q(t)}</p></details>`).join("")}
      <div class="row"><button class="btn" id="cxOk">Zamknij</button></div>`),L("cxOk").onclick=()=>this.closeModal()}credits(){this.modal(`<h3>Tw\xF3rcy i \u017Ar\xF3d\u0142a</h3><p class="lore" style="font-size:15px">${q(Tl)}</p>
      <p style="color:var(--mut);font-size:13px">Mapa \u017Ar\xF3d\u0142owa: \u201EThe World of the Malazan Empire\u201D, Adam Whitehead (blog The Atlas of Ice and Fire), opracowana na podstawie map z ksi\u0105\u017Cek Stevena Eriksona i Iana C. Esslemonta oraz map Neila Gowera. Z mapy przej\u0119to uk\u0142ad l\u0105d\xF3w, miast i krain; tekstura terenu i prowincje zosta\u0142y wygenerowane dla tej gry.</p>
      <p style="color:var(--mut);font-size:13px">Grafika 3D: three.js (licencja MIT).</p>
      <div class="row"><button class="btn" id="crOk">Zamknij</button></div>`),L("crOk").onclick=()=>this.closeModal()}help(){this.modal(`<h3>\u2754 Jak gra\u0107</h3>
      <p><b>Rozdzia\u0142y:</b> kampania obejmuje dziesi\u0119\u0107 tom\xF3w sagi. Ka\u017Cdy rozdzia\u0142 to inna wojna z w\u0142asnymi frakcjami, bohaterami i celem. Jedna tura to miesi\u0105c.</p>
      <p><b>Mapa:</b> przeci\u0105gaj jednym palcem, przybli\u017Caj dwoma. Dotknij prowincji, by zobaczy\u0107 szczeg\xF3\u0142y. Szare ziemie le\u017C\u0105 poza rozdzia\u0142em. Przycisk \u{1F5FA}\uFE0F zmienia map\u0119: polityczna, dyplomatyczna, teren.</p>
      <p><b>Armie:</b> w swojej prowincji wybierz <i>Rekrutuj</i> (z\u0142oto i pob\xF3r) albo <i>Przesu\u0144 / atakuj</i> i wska\u017C s\u0105siedni\u0105 prowincj\u0119. Ka\u017Cdy oddzia\u0142 rusza si\u0119 raz na miesi\u0105c. Ziemie niczyje (dzicz) mo\u017Cna zajmowa\u0107 bez wojny. Szlaki morskie \u0142\u0105cz\u0105 wybrze\u017Ca, ale desant os\u0142abia atak.</p>
      <p><b>Wojska:</b> ka\u017Cda frakcja ma w\u0142asne oddzia\u0142y znane z sagi, a ka\u017Cdy oddzia\u0142 nale\u017Cy do klasy: piechota, ci\u0119\u017Cka piechota, wojownicy, strzelcy, jazda, saperzy, magowie, elita, pospolite ruszenie, lataj\u0105cy lub potwory. Na mapie przy armii wida\u0107 herb frakcji, symbol g\u0142\xF3wnej klasy i liczb\u0119 oddzia\u0142\xF3w. Dotknij oddzia\u0142u, by zobaczy\u0107 jego opis i si\u0142\u0119.</p>
      <p><b>Bitwy:</b> licz\u0105 si\u0119 liczebno\u015B\u0107 i klasy wojsk, jako\u015B\u0107 frakcji, teren (g\xF3ry, wzg\xF3rza, lasy, l\xF3d), mury i umocnienia oraz bohaterowie. Jazda b\u0142yszczy na r\xF3wninach, saperzy przy szturmie na miasta, strzelcy i ci\u0119\u017Cka piechota w obronie, a magowie trac\u0105 po\u0142ow\u0119 si\u0142y przy otataralu. W oknie ruchu sam wybierasz, kt\xF3re oddzia\u0142y id\u0105, i od razu widzisz szans\u0119 zwyci\u0119stwa. Bohaterowie ruszaj\u0105 razem z armi\u0105; po przegranej bitwie mog\u0105 zosta\u0107 ranni albo zgin\u0105\u0107.</p>
      <p><b>Umocnienia:</b> w swojej prowincji mo\u017Cesz zbudowa\u0107 mury (do 3 poziom\xF3w, ka\u017Cdy +20% obrony). Zdobycie prowincji szturmem niszczy jeden poziom.</p>
      <p><b>Magia:</b> magowie daj\u0105 premi\u0119 w bitwie i zasilaj\u0105 Moc frakcji (\u2728). Za Moc rzucaj\u0105 czary: <i>Uderzenie grot\u0105</i>, <i>Podr\xF3\u017C grot\u0105</i> i <i>Uzdrowienie</i>. Otataral \u2013 w prowincjach i przy bohaterach takich jak Przyboczna \u2013 gasi wszelk\u0105 magi\u0119.</p>
      <p><b>Skrytob\xF3jcy:</b> mog\u0105 zaatakowa\u0107 wrogiego bohatera w promieniu 2 prowincji. Ascendent\xF3w da si\u0119 co najwy\u017Cej zrani\u0107.</p>
      <p><b>Talia Smok\xF3w:</b> co pi\u0119\u0107 miesi\u0119cy odkrywa si\u0119 karta. Jej moc spada na wybran\u0105 frakcj\u0119 \u2013 mo\u017Ce pom\xF3c albo zaszkodzi\u0107.</p>
      <p><b>Dyplomacja:</b> wojny, pok\xF3j, sojusze i podarunki. Niekt\xF3re wojny rozdzia\u0142u s\u0105 przysi\u0119g\u0105 na \u015Bmier\u0107 i \u017Cycie, a potwory nie pertraktuj\u0105.</p>
      <p><b>Cel:</b> przycisk \u{1F3AF} pokazuje zadanie rozdzia\u0142u i post\u0119p. Osi\u0105gnij je, by uko\u0144czy\u0107 rozdzia\u0142 t\u0105 frakcj\u0105.</p>
      <div class="row"><button class="btn primary" id="hOk">Rozumiem</button></div>`),L("hOk").onclick=()=>this.closeModal()}cycleMapMode(){this.mapMode=this.mapMode==="pol"?"dip":this.mapMode==="dip"?"ter":"pol",this.V.setMode(this.mapMode==="ter"?"ter":"pol"),this.refreshMap(),this.toast(this.mapMode==="pol"?"Mapa polityczna":this.mapMode==="dip"?"Mapa dyplomatyczna: z\u0142oty \u2013 Ty, niebieski \u2013 sojusznicy, czerwony \u2013 wrogowie":"Mapa terenu")}refresh(){this.mode==="play"&&(this.refreshHUD(),this.refreshMap())}refreshHUD(){let e=this.G,t=e.player,i=e.cs[t],s=e.economy(t);L("top").innerHTML=`<div class="who">${this.shield(t,22)}<span>${q(e.sname(t))}</span></div>
      <span class="chip" title="skarb">\u{1F4B0} ${Be(i.gold)} <small class="${s.net>=0?"pos":"neg"}">${s.net>=0?"+":"\u2212"}${Be(Math.abs(s.net))}</small></span>
      <span class="chip" title="pob\xF3r">\u{1F465} ${Be(i.manpower)}</span>
      <span class="chip" title="Moc mag\xF3w">\u2728 ${Math.floor(i.moc)}</span>
      <span class="chip" title="oddzia\u0142y">\u2694\uFE0F ${Be(s.units)}</span>
      <span class="chip" title="prowincje">\u{1F3F0} ${s.provs}</span>
      <span class="chip" title="data">\u{1F4C5} ${e.month()}</span>`}diplomaticColors(){let e=this.G,t=e.player;return e.F.map((i,s)=>{if(s===t)return"#d6ac5c";if(s===e.WILD)return"#6d6a5c";if(s===e.INACTIVE)return"#3b3a35";if(e.cs[s].monster)return"#7a3f86";if(e.atWar(t,s))return"#b8402c";if(e.allied(t,s))return"#3f7cc2";if(e.truceLeft(t,s))return"#7c8a94";let r=Math.max(-1,Math.min(1,e.relation(t,s)/60)),o=[110,104,92],a=[96,150,96],l=[150,96,82],c=r>=0?a:l,h=Math.abs(r);return"#"+o.map((f,p)=>Math.round(f+(c[p]-f)*h).toString(16).padStart(2,"0")).join("")})}refreshMap(){let e=this.G,t=this.V,i=e.player;t.setColors(this.mapMode==="dip"?this.diplomaticColors():e.F.map(l=>l.color)),t.setInactive(e.INACTIVE);let s=null;if(this.moveFrom>=0){s=new Uint8Array(e.N);for(let l of e.adj[this.moveFrom])e.canMove(this.moveFrom,l)&&(s[l]=e.owner[l]===i?255:128)}else if(this.target){s=new Uint8Array(e.N);for(let l of this.target.list)s[l]=this.target.sp==="strike"?128:64}t.setOwners(e.owner,s),t.setLabels(this.computeLabels(e.owner)),t.setPlaces(e.D.places,e.active);let r=[],o=new Uint8Array(e.N);for(let l=0;l<e.N;l++)if(e.owner[l]===i){o[l]=1;for(let c of e.adj[l])o[c]=1}let a=new Map;for(let l of e.heroes)if(e.heroUp(l)){let c=a.get(l.loc)||[];c.push(l),a.set(l.loc,c)}for(let l=0;l<e.N;l++){let c=a.get(l);if(e.army[l]<=0&&!c)continue;let h=e.owner[l];if(h===e.INACTIVE||!(o[l]||e.atWar(i,h)||e.cs[h].monster))continue;let f=e.P[l].l,p=e.army[l]>0?e.mainUnit(l):-1;r.push({x:f[0],y:f[1],text:Be(e.army[l]),color:e.F[h].color,mine:h===i,hero:!!c,wounded:c&&c.every(m=>e.wounded(m)),f:h,cls:p>=0?e.U[p].c:"inf"})}t.setBadges(r),t.dirty=!0}computeLabels(e){let t=this.G,i=this.V,s=t.N,r=i.areas,o=new Uint8Array(s),a=Array.from({length:t.K},()=>[]),l=[];for(let c=0;c<s;c++){if(o[c]||!t.active[c])continue;let h=e[c],f=[c],p=[];for(o[c]=1;f.length;){let d=f.pop();p.push(d);for(let u of t.P[d].nb)!o[u]&&t.active[u]&&e[u]===h&&(o[u]=1,f.push(u))}let m=0,y=0,g=0;for(let d of p)m+=r[d],y+=t.P[d].l[0]*r[d],g+=t.P[d].l[1]*r[d];a[h].push({mem:p,A:m,cx:y/m,cy:g/m})}for(let c=0;c<t.K;c++){if(c===t.WILD||c===t.INACTIVE)continue;let h=a[c].sort((m,y)=>y.A-m.A);if(!h.length)continue;let f=t.fname(c),p=t.sname(c);for(let m of h){if(m.A<h[0].A*.3||m.A<1)break;let y=f.length>p.length&&1.45*Math.sqrt(m.A)/f.length<1.3?p:f,g=m.mem[0],d=1e9;for(let _ of m.mem){let A=(t.P[_].l[0]-m.cx)**2+(t.P[_].l[1]-m.cy)**2-r[_]*.02;A<d&&(d=A,g=_)}let u=t.P[g].l,w=Math.sqrt(m.A);l.push({text:y,x:(u[0]+m.cx)/2,y:(u[1]+m.cy)/2,size:Math.min(1.45*w/Math.max(y.length,3),.42*w)})}}return l}banner(e,t=""){let i=L("banner");i.innerHTML=`<span class="bt">${e}</span>${t}`,i.classList.remove("hidden")}modal(e,t=!0,i=!1){this.modalUp=null,L("mbox").innerHTML=e,L("mbox").classList.toggle("wide",i),L("modal").classList.remove("hidden"),L("mbox").scrollTop=0,this.modalDismiss=t,this.modalAt=performance.now(),L("toasts").innerHTML=""}closeModal(){L("modal").classList.add("hidden"),L("mbox").innerHTML="",this.modalBack=null}confirm(e,t){this.modal(`<h3>Na pewno?</h3><p>${q(e)}</p><div class="row"><button class="btn danger" id="yY">Tak</button><button class="btn" id="yN">Nie</button></div>`),L("yY").onclick=()=>{this.closeModal(),t()},L("yN").onclick=()=>this.closeModal()}toast(e,t=""){if(!L("modal").classList.contains("hidden"))return;let i=L("top"),s=L("banner"),r=0;i.classList.contains("hidden")||(r=Math.max(r,i.getBoundingClientRect().bottom-6)),s.classList.contains("hidden")||(r=Math.max(r,s.getBoundingClientRect().bottom+6)),L("toasts").style.top=r?r+"px":"";let o=document.createElement("div");o.className="toast "+t,o.textContent=e;let a=L("toasts");for(a.appendChild(o);a.children.length>3;)a.removeChild(a.firstChild);setTimeout(()=>o.remove(),3800)}};function mm(){let n=window.__MAP,e=window.__MESH,t=atob(e),i=new Uint8Array(t.length);for(let p=0;p<t.length;p++)i[p]=t.charCodeAt(p);let s=new DataView(i.buffer),r=s.getUint32(0,!0),o=s.getUint32(4,!0),a=12,l=new Uint16Array(i.buffer.slice(a,a+r*4));a+=r*4;let c=new Uint16Array(i.buffer.slice(a,a+r*2));a+=r*2;let h=r>65535?new Uint32Array(i.buffer.slice(a,a+o*4)):new Uint16Array(i.buffer.slice(a,a+o*2));window.__MESH=null;let f=window.__TEX;return window.__TEX=null,Object.assign(n,{pos:l,pid:c,idx:h,tex:f})}var Js=document.getElementById("loading"),Fl=()=>{Js&&Js.classList.add("hidden")},Gi;try{let h=function(){let[g,d]=[...r.values()];return{x:(g.x+d.x)/2,y:(g.y+d.y)/2,d:Math.max(10,Math.hypot(g.x-d.x,g.y-d.y))}},y=function(g){requestAnimationFrame(y);let d=Math.min(.1,(g-f)/1e3);if(f=g,(Gi.mode==="menu"||Gi.mode==="chapters")&&g-m>4e3){let u=i.w/2/i.zoom,w=i.bounds.X0+u,_=i.bounds.X1-u;i.cx+=d*2.2*p,i.cx>=_?(i.cx=_,p=-1):i.cx<=w&&(i.cx=w,p=1),i.clamp(),i.dirty=!0}(i.dirty||Gi.moveFrom>=0||Gi.target)&&i.render(g/1e3)},n=mm(),e=document.getElementById("gl"),t=document.getElementById("labels"),i=new Vs(e,t,n);i.onTexture=Fl,setTimeout(Fl,6e3);let s=new $s(n);Gi=new Ks(s,i),window.__mal={G:s,V:i,ui:Gi};let r=new Map,o=null,a=!1,l=null;t.addEventListener("pointerdown",g=>{try{t.setPointerCapture(g.pointerId)}catch{}r.set(g.pointerId,{x:g.clientX,y:g.clientY}),r.size===1?(o={x:g.clientX,y:g.clientY},a=!1):r.size===2&&(a=!0,l=h()),m=performance.now()}),t.addEventListener("pointermove",g=>{if(!r.has(g.pointerId))return;let d=r.get(g.pointerId),u={x:g.clientX,y:g.clientY};if(r.set(g.pointerId,u),r.size===1)!a&&Math.hypot(u.x-o.x,u.y-o.y)>8&&(a=!0),a&&i.pan(u.x-d.x,u.y-d.y);else if(r.size===2&&l){let w=h();i.zoomAt(w.d/l.d,w.x,w.y),i.pan(w.x-l.x,w.y-l.y),l=w}});let c=g=>{if(r.has(g.pointerId)){if(r.delete(g.pointerId),r.size===0)!a&&o&&Gi.onTap(g.clientX,g.clientY),o=null,l=null;else if(r.size===1){l=null;let[d]=r.values();o={...d}}}};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",g=>{g.preventDefault(),i.zoomAt(Math.exp(-g.deltaY*.0015),g.clientX,g.clientY),m=performance.now()},{passive:!1}),window.addEventListener("resize",()=>{i.resize(),i.dirty=!0});let f=performance.now(),p=1,m=-1e9;i.focus(95,85,i.worldZoom(2.2)),requestAnimationFrame(y)}catch(n){console.error(n),Js&&(Js.innerHTML=`<div style="padding:24px;color:#e9dcc0;font:16px Georgia,serif">Nie uda\u0142o si\u0119 uruchomi\u0107 gry: ${String(n&&n.message||n)}</div>`)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
