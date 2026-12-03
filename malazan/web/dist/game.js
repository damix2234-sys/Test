(()=>{var ba="160";var hc=0,Va=1,dc=2;var dl=1,uc=2,oi=3,Mi=0,Pe=1,Xe=2;var xi=0,mn=1,Wa=2,Ga=3,ja=4,fc=5,Di=100,pc=101,mc=102,$a=103,Xa=104,gc=200,yc=201,vc=202,_c=203,Hr=204,Vr=205,xc=206,wc=207,bc=208,Mc=209,Sc=210,Tc=211,Ac=212,Ec=213,zc=214,kc=0,Cc=1,Rc=2,bs=3,Pc=4,Lc=5,Ic=6,Dc=7,ul=0,Uc=1,Nc=2,wi=0,Oc=1,Fc=2,Bc=3,Hc=4,Vc=5,Wc=6;var fl=300,vn=301,_n=302,Wr=303,Gr=304,Ws=306,jr=1e3,qe=1001,$r=1002,oe=1003,qa=1004;var hr=1005;var Ee=1006,Gc=1007;var Bi=1008;var bi=1009,jc=1010,$c=1011,Ma=1012,pl=1013,vi=1014,_i=1015,Un=1016,ml=1017,gl=1018,Ni=1020,Xc=1021,Ce=1023,qc=1024,Zc=1025,Oi=1026,xn=1027,Kc=1028,yl=1029,Yc=1030,vl=1031,_l=1033,dr=33776,ur=33777,fr=33778,pr=33779,Za=35840,Ka=35841,Ya=35842,Ja=35843,xl=36196,Qa=37492,to=37496,eo=37808,io=37809,no=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,mr=36492,go=36494,yo=36495,Jc=36283,vo=36284,_o=36285,xo=36286;var Ms=2300,Ss=2301,gr=2302,wo=2400,bo=2401,Mo=2402;var wl=3e3,Fi=3001,Qc=3200,th=3201,eh=0,ih=1,Re="",ye="srgb",di="srgb-linear",Sa="display-p3",Gs="display-p3-linear",Ts="linear",ee="srgb",As="rec709",Es="p3";var qi=7680;var So=519,nh=512,sh=513,rh=514,bl=515,ah=516,oh=517,lh=518,ch=519,To=35044;var Ao="300 es",Xr=1035,ci=2e3,zs=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yr=Math.PI/180,qr=180/Math.PI;function Gn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]).toLowerCase()}function ke(n,t,e){return Math.max(t,Math.min(e,n))}function hh(n,t){return(n%t+t)%t}function vr(n,t,e){return(1-e)*n+e*t}function Eo(n){return(n&n-1)===0&&n!==0}function Zr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],m=i[5],y=i[8],g=s[0],f=s[3],p=s[6],x=s[1],v=s[4],_=s[7],z=s[2],E=s[5],M=s[8];return r[0]=a*g+o*x+c*z,r[3]=a*f+o*v+c*E,r[6]=a*p+o*_+c*M,r[1]=l*g+h*x+d*z,r[4]=l*f+h*v+d*E,r[7]=l*p+h*_+d*M,r[2]=u*g+m*x+y*z,r[5]=u*f+m*v+y*E,r[8]=u*p+m*_+y*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,m=l*r-a*c,y=e*d+i*u+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return t[0]=d*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_r.makeScale(t,e)),this}rotate(t){return this.premultiply(_r.makeRotation(-t)),this}translate(t,e){return this.premultiply(_r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_r=new Bt;function Ml(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dh(){let n=ks("canvas");return n.style.display="block",n}var zo={};function In(n){n in zo||(zo[n]=!0,console.warn(n))}var ko=new Bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Co=new Bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qn={[di]:{transfer:Ts,primaries:As,toReference:n=>n,fromReference:n=>n},[ye]:{transfer:ee,primaries:As,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Gs]:{transfer:Ts,primaries:Es,toReference:n=>n.applyMatrix3(Co),fromReference:n=>n.applyMatrix3(ko)},[Sa]:{transfer:ee,primaries:Es,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Co),fromReference:n=>n.applyMatrix3(ko).convertLinearToSRGB()}},uh=new Set([di,Gs]),qt={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!uh.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Qn[t].toReference,s=Qn[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Qn[n].primaries},getTransfer:function(n){return n===Re?Ts:Qn[n].transfer}};function gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zi,Cs=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=ks("canvas")),Zi.width=t.width,Zi.height=t.height;let i=Zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fh=0,Rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Gn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wr(s[a].image)):r.push(wr(s[a]))}else r=wr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wr(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Cs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ph=0,Le=class n extends Si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qe,s=qe,r=Ee,a=Bi,o=Ce,c=bi,l=n.DEFAULT_ANISOTROPY,h=Re){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Gn(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(In("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fi?ye:Re),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case qe:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case qe:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return In("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ye?Fi:wl}set encoding(t){In("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Fi?ye:Re}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=fl;Le.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],y=c[9],g=c[2],f=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(y-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(y+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(m+1)/2,z=(p+1)/2,E=(h+u)/4,M=(d+g)/4,U=(y+f)/4;return v>_&&v>z?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=M/i):_>z?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=U/s):z<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),i=M/r,s=U/r),this.set(i,s,r,e),this}let x=Math.sqrt((f-y)*(f-y)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-y)/x,this.y=(d-g)/x,this.z=(u-h)/x,this.w=Math.acos((l+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends Si{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(In("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Fi?ye:Re),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Le(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Rs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Kr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ps=class extends Le{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends Le{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],m=r[a+1],y=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=y,t[e+3]=g;return}if(d!==g||c!==u||l!==m||h!==y){let f=1-o,p=c*u+l*m+h*y+d*g,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let z=Math.sqrt(v),E=Math.atan2(z,p*x);f=Math.sin(f*E)/z,o=Math.sin(o*E)/z}let _=o*x;if(c=c*f+u*_,l=l*f+m*_,h=h*f+y*_,d=d*f+g*_,f===1-o){let z=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=z,l*=z,h*=z,d*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+h*d+c*m-l*u,t[e+1]=c*y+h*u+l*d-o*m,t[e+2]=l*y+h*m+o*u-c*d,t[e+3]=h*y-o*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*m*y,this._y=l*m*d-u*h*y,this._z=l*h*y+u*m*d,this._w=l*h*d-u*m*y;break;case"YXZ":this._x=u*h*d+l*m*y,this._y=l*m*d-u*h*y,this._z=l*h*y-u*m*d,this._w=l*h*d+u*m*y;break;case"ZXY":this._x=u*h*d-l*m*y,this._y=l*m*d+u*h*y,this._z=l*h*y+u*m*d,this._w=l*h*d-u*m*y;break;case"ZYX":this._x=u*h*d-l*m*y,this._y=l*m*d+u*h*y,this._z=l*h*y-u*m*d,this._w=l*h*d+u*m*y;break;case"YZX":this._x=u*h*d+l*m*y,this._y=l*m*d+u*h*y,this._z=l*h*y-u*m*d,this._w=l*h*d-u*m*y;break;case"XZY":this._x=u*h*d-l*m*y,this._y=l*m*d-u*h*y,this._z=l*h*y+u*m*d,this._w=l*h*d+u*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ro.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ro.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return br.copy(this).projectOnVector(t),this.sub(br)}reflect(t){return this.sub(br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},br=new H,Ro=new Ti,Hi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ge):Ge.fromBufferAttribute(r,a),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ts.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ts.copy(i.boundingBox)),ts.applyMatrix4(t.matrixWorld),this.union(ts)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cn),es.subVectors(this.max,Cn),Ki.subVectors(t.a,Cn),Yi.subVectors(t.b,Cn),Ji.subVectors(t.c,Cn),fi.subVectors(Yi,Ki),pi.subVectors(Ji,Yi),Ci.subVectors(Ki,Ji);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!Mr(e,Ki,Yi,Ji,es)||(e=[1,0,0,0,1,0,0,0,1],!Mr(e,Ki,Yi,Ji,es))?!1:(is.crossVectors(fi,pi),e=[is.x,is.y,is.z],Mr(e,Ki,Yi,Ji,es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new H,new H,new H,new H,new H,new H,new H,new H],Ge=new H,ts=new Hi,Ki=new H,Yi=new H,Ji=new H,fi=new H,pi=new H,Ci=new H,Cn=new H,es=new H,is=new H,Ri=new H;function Mr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ri.fromArray(n,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),h=i.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var mh=new Hi,Rn=new H,Sr=new H,Vi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mh.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rn.subVectors(t,this.center);let e=Rn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rn,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rn.copy(t.center).add(Sr)),this.expandByPoint(Rn.copy(t.center).sub(Sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new H,Tr=new H,ns=new H,mi=new H,Ar=new H,ss=new H,Er=new H,Jr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tr.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Tr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ns),o=mi.dot(this.direction),c=-mi.dot(ns),l=mi.lengthSq(),h=Math.abs(1-a*a),d,u,m,y;if(h>0)if(d=a*c-o,u=a*o-c,y=r*h,d>=0)if(u>=-y)if(u<=y){let g=1/h;d*=g,u*=g,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-y?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=y?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tr).addScaledVector(ns,u),m}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){Ar.subVectors(e,t),ss.subVectors(i,t),Er.crossVectors(Ar,ss);let a=this.direction.dot(Er),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);let c=o*this.direction.dot(ss.crossVectors(mi,ss));if(c<0)return null;let l=o*this.direction.dot(Ar.cross(mi));if(l<0||c+l>a)return null;let h=-o*mi.dot(Er);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class n{constructor(t,e,i,s,r,a,o,c,l,h,d,u,m,y,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,m,y,g,f)}set(t,e,i,s,r,a,o,c,l,h,d,u,m,y,g,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=y,p[11]=g,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,y=o*h,g=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+y*l,e[5]=u-g*l,e[9]=-o*c,e[2]=g-u*l,e[6]=y+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*d,y=l*h,g=l*d;e[0]=u+g*o,e[4]=y*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-y,e[6]=g+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*d,y=l*h,g=l*d;e[0]=u-g*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*d,y=o*h,g=o*d;e[0]=c*h,e[4]=y*l-m,e[8]=u*l+g,e[1]=c*d,e[5]=g*l+u,e[9]=m*l-y,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,y=o*c,g=o*l;e[0]=c*h,e[4]=g-u*d,e[8]=y*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+y,e[10]=u-g*d}else if(t.order==="XZY"){let u=a*c,m=a*l,y=o*c,g=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+g,e[5]=a*h,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gh,t,yh)}lookAt(t,e,i){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),gi.crossVectors(i,De),gi.lengthSq()===0&&(Math.abs(i.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),gi.crossVectors(i,De)),gi.normalize(),rs.crossVectors(De,gi),s[0]=gi.x,s[4]=rs.x,s[8]=De.x,s[1]=gi.y,s[5]=rs.y,s[9]=De.y,s[2]=gi.z,s[6]=rs.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],m=i[13],y=i[2],g=i[6],f=i[10],p=i[14],x=i[3],v=i[7],_=i[11],z=i[15],E=s[0],M=s[4],U=s[8],w=s[12],T=s[1],k=s[5],I=s[9],X=s[13],P=s[2],D=s[6],$=s[10],Z=s[14],q=s[3],W=s[7],Y=s[11],K=s[15];return r[0]=a*E+o*T+c*P+l*q,r[4]=a*M+o*k+c*D+l*W,r[8]=a*U+o*I+c*$+l*Y,r[12]=a*w+o*X+c*Z+l*K,r[1]=h*E+d*T+u*P+m*q,r[5]=h*M+d*k+u*D+m*W,r[9]=h*U+d*I+u*$+m*Y,r[13]=h*w+d*X+u*Z+m*K,r[2]=y*E+g*T+f*P+p*q,r[6]=y*M+g*k+f*D+p*W,r[10]=y*U+g*I+f*$+p*Y,r[14]=y*w+g*X+f*Z+p*K,r[3]=x*E+v*T+_*P+z*q,r[7]=x*M+v*k+_*D+z*W,r[11]=x*U+v*I+_*$+z*Y,r[15]=x*w+v*X+_*Z+z*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],y=t[3],g=t[7],f=t[11],p=t[15];return y*(+r*c*d-s*l*d-r*o*u+i*l*u+s*o*m-i*c*m)+g*(+e*c*m-e*l*u+r*a*u-s*a*m+s*l*h-r*c*h)+f*(+e*l*d-e*o*m-r*a*d+i*a*m+r*o*h-i*l*h)+p*(-s*o*h-e*c*d+e*o*u+s*a*d-i*a*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],y=t[12],g=t[13],f=t[14],p=t[15],x=d*f*l-g*u*l+g*c*m-o*f*m-d*c*p+o*u*p,v=y*u*l-h*f*l-y*c*m+a*f*m+h*c*p-a*u*p,_=h*g*l-y*d*l+y*o*m-a*g*m-h*o*p+a*d*p,z=y*d*c-h*g*c-y*o*u+a*g*u+h*o*f-a*d*f,E=e*x+i*v+s*_+r*z;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return t[0]=x*M,t[1]=(g*u*r-d*f*r-g*s*m+i*f*m+d*s*p-i*u*p)*M,t[2]=(o*f*r-g*c*r+g*s*l-i*f*l-o*s*p+i*c*p)*M,t[3]=(d*c*r-o*u*r-d*s*l+i*u*l+o*s*m-i*c*m)*M,t[4]=v*M,t[5]=(h*f*r-y*u*r+y*s*m-e*f*m-h*s*p+e*u*p)*M,t[6]=(y*c*r-a*f*r-y*s*l+e*f*l+a*s*p-e*c*p)*M,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*m+e*c*m)*M,t[8]=_*M,t[9]=(y*d*r-h*g*r-y*i*m+e*g*m+h*i*p-e*d*p)*M,t[10]=(a*g*r-y*o*r+y*i*l-e*g*l-a*i*p+e*o*p)*M,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*m-e*o*m)*M,t[12]=z*M,t[13]=(h*g*s-y*d*s+y*i*u-e*g*u-h*i*f+e*d*f)*M,t[14]=(y*o*s-a*g*s-y*i*c+e*g*c+a*i*f-e*o*f)*M,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*u+e*o*u)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,m=r*h,y=r*d,g=a*h,f=a*d,p=o*d,x=c*l,v=c*h,_=c*d,z=i.x,E=i.y,M=i.z;return s[0]=(1-(g+p))*z,s[1]=(m+_)*z,s[2]=(y-v)*z,s[3]=0,s[4]=(m-_)*E,s[5]=(1-(u+p))*E,s[6]=(f+x)*E,s[7]=0,s[8]=(y+v)*M,s[9]=(f-x)*M,s[10]=(1-(u+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let l=1/r,h=1/a,d=1/o;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ci){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),m,y;if(o===ci)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ci){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*l,m=(i+s)*h,y,g;if(o===ci)y=(a+r)*d,g=-2*d;else if(o===zs)y=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qi=new H,je=new we,gh=new H(0,0,0),yh=new H(1,1,1),gi=new H,rs=new H,De=new H,Po=new we,Lo=new Ti,Ls=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Po,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vh=0,Io=new H,tn=new Ti,si=new we,as=new H,Pn=new H,_h=new H,xh=new Ti,Do=new H(1,0,0),Uo=new H(0,1,0),No=new H(0,0,1),wh={type:"added"},bh={type:"removed"},Ke=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Ls,i=new Ti,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Bt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tn.setFromAxisAngle(t,e),this.quaternion.multiply(tn),this}rotateOnWorldAxis(t,e){return tn.setFromAxisAngle(t,e),this.quaternion.premultiply(tn),this}rotateX(t){return this.rotateOnAxis(Do,t)}rotateY(t){return this.rotateOnAxis(Uo,t)}rotateZ(t){return this.rotateOnAxis(No,t)}translateOnAxis(t,e){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Do,t)}translateY(t){return this.translateOnAxis(Uo,t)}translateZ(t){return this.translateOnAxis(No,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?as.copy(t):as.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Pn,as,this.up):si.lookAt(as,Pn,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),tn.setFromRotationMatrix(si),this.quaternion.premultiply(tn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bh)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pn,t,_h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pn,xh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new H(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new H,ri=new H,zr=new H,ai=new H,en=new H,nn=new H,Oo=new H,kr=new H,Cr=new H,Rr=new H,os=!1,dn=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$e.subVectors(s,e),ri.subVectors(i,e),zr.subVectors(t,e);let a=$e.dot($e),o=$e.dot(ri),c=$e.dot(zr),l=ri.dot(ri),h=ri.dot(zr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(l*c-o*h)*u,y=(a*h-o*c)*u;return r.set(1-m-y,y,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getUV(t,e,i,s,r,a,o,c){return os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),os=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static isFrontFacing(t,e,i,s){return $e.subVectors(i,e),ri.subVectors(t,e),$e.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),$e.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),os=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;en.subVectors(s,i),nn.subVectors(r,i),kr.subVectors(t,i);let c=en.dot(kr),l=nn.dot(kr);if(c<=0&&l<=0)return e.copy(i);Cr.subVectors(t,s);let h=en.dot(Cr),d=nn.dot(Cr);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(en,a);Rr.subVectors(t,r);let m=en.dot(Rr),y=nn.dot(Rr);if(y>=0&&m<=y)return e.copy(r);let g=m*l-c*y;if(g<=0&&l>=0&&y<=0)return o=l/(l-y),e.copy(i).addScaledVector(nn,o);let f=h*y-m*d;if(f<=0&&d-h>=0&&m-y>=0)return Oo.subVectors(r,s),o=(d-h)/(d-h+(m-y)),e.copy(s).addScaledVector(Oo,o);let p=1/(f+g+u);return a=g*p,o=u*p,e.copy(i).addScaledVector(en,a).addScaledVector(nn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Pr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=qt.workingColorSpace){if(t=hh(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pr(a,r,t+1/3),this.g=Pr(a,r,t),this.b=Pr(a,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let i=Sl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return qt.fromWorkingColorSpace(xe.copy(this),t),Math.round(ke(xe.r*255,0,255))*65536+Math.round(ke(xe.g*255,0,255))*256+Math.round(ke(xe.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(xe.copy(this),e);let i=xe.r,s=xe.g,r=xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=ye){qt.fromWorkingColorSpace(xe.copy(this),t);let e=xe.r,i=xe.g,s=xe.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ls);let i=vr(yi.h,ls.h,e),s=vr(yi.s,ls.s,e),r=vr(yi.l,ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new Gt;Gt.NAMES=Sl;var Mh=0,wn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=mn,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Vr,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=So,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mn&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hr&&(i.blendSrc=this.blendSrc),this.blendDst!==Vr&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==So&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ds=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new H,cs=new Vt,be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=To,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==To&&(t.usage=this.usage),t}};var Us=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ns=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var hi=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Sh=0,He=new we,Lr=new Ke,sn=new H,Ue=new Hi,Ln=new Hi,me=new H,ui=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ml(t)?Ns:Us)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,i){return He.makeTranslation(t,e,i),this.applyMatrix4(He),this}scale(t,e,i){return He.makeScale(t,e,i),this.applyMatrix4(He),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sn).negate(),this.translate(sn.x,sn.y,sn.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new hi(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Ue.min,Ln.min),Ue.expandByPoint(me),me.addVectors(Ue.max,Ln.max),Ue.expandByPoint(me)):(Ue.expandByPoint(Ln.min),Ue.expandByPoint(Ln.max))}Ue.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)me.fromBufferAttribute(o,l),c&&(sn.fromBufferAttribute(t,l),me.add(sn)),s=Math.max(s,i.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<o;T++)l[T]=new H,h[T]=new H;let d=new H,u=new H,m=new H,y=new Vt,g=new Vt,f=new Vt,p=new H,x=new H;function v(T,k,I){d.fromArray(s,T*3),u.fromArray(s,k*3),m.fromArray(s,I*3),y.fromArray(a,T*2),g.fromArray(a,k*2),f.fromArray(a,I*2),u.sub(d),m.sub(d),g.sub(y),f.sub(y);let X=1/(g.x*f.y-f.x*g.y);isFinite(X)&&(p.copy(u).multiplyScalar(f.y).addScaledVector(m,-g.y).multiplyScalar(X),x.copy(m).multiplyScalar(g.x).addScaledVector(u,-f.x).multiplyScalar(X),l[T].add(p),l[k].add(p),l[I].add(p),h[T].add(x),h[k].add(x),h[I].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let T=0,k=_.length;T<k;++T){let I=_[T],X=I.start,P=I.count;for(let D=X,$=X+P;D<$;D+=3)v(i[D+0],i[D+1],i[D+2])}let z=new H,E=new H,M=new H,U=new H;function w(T){M.fromArray(r,T*3),U.copy(M);let k=l[T];z.copy(k),z.sub(M.multiplyScalar(M.dot(k))).normalize(),E.crossVectors(U,k);let X=E.dot(h[T])<0?-1:1;c[T*4]=z.x,c[T*4+1]=z.y,c[T*4+2]=z.z,c[T*4+3]=X}for(let T=0,k=_.length;T<k;++T){let I=_[T],X=I.start,P=I.count;for(let D=X,$=X+P;D<$;D+=3)w(i[D+0]),w(i[D+1]),w(i[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let y=t.getX(u+0),g=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),m=0,y=0;for(let g=0,f=c.length;g<f;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*h;for(let p=0;p<h;p++)u[y++]=l[m++]}return new be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fo=new we,Pi=new Jr,hs=new Vi,Bo=new H,rn=new H,an=new H,on=new H,Ir=new H,ds=new H,us=new Vt,fs=new Vt,ps=new Vt,Ho=new H,Vo=new H,Wo=new H,ms=new H,gs=new H,Oe=class extends Ke{constructor(t=new ui,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ds.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ir.fromBufferAttribute(d,t),a?ds.addScaledVector(Ir,h):ds.addScaledVector(Ir.sub(e),h))}e.add(ds)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hs.copy(i.boundingSphere),hs.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(hs.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(hs,Bo)===null||Pi.origin.distanceToSquared(Bo)>(t.far-t.near)**2))&&(Fo.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Fo),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,g=u.length;y<g;y++){let f=u[y],p=a[f.materialIndex],x=Math.max(f.start,m.start),v=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let _=x,z=v;_<z;_+=3){let E=o.getX(_),M=o.getX(_+1),U=o.getX(_+2);s=ys(this,p,t,i,l,h,d,E,M,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let f=y,p=g;f<p;f+=3){let x=o.getX(f),v=o.getX(f+1),_=o.getX(f+2);s=ys(this,a,t,i,l,h,d,x,v,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,g=u.length;y<g;y++){let f=u[y],p=a[f.materialIndex],x=Math.max(f.start,m.start),v=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let _=x,z=v;_<z;_+=3){let E=_,M=_+1,U=_+2;s=ys(this,p,t,i,l,h,d,E,M,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let f=y,p=g;f<p;f+=3){let x=f,v=f+1,_=f+2;s=ys(this,a,t,i,l,h,d,x,v,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Th(n,t,e,i,s,r,a,o){let c;if(t.side===Pe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;gs.copy(o),gs.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gs);return l<e.near||l>e.far?null:{distance:l,point:gs.clone(),object:n}}function ys(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,rn),n.getVertexPosition(c,an),n.getVertexPosition(l,on);let h=Th(n,t,e,i,rn,an,on,ms);if(h){s&&(us.fromBufferAttribute(s,o),fs.fromBufferAttribute(s,c),ps.fromBufferAttribute(s,l),h.uv=dn.getInterpolation(ms,rn,an,on,us,fs,ps,new Vt)),r&&(us.fromBufferAttribute(r,o),fs.fromBufferAttribute(r,c),ps.fromBufferAttribute(r,l),h.uv1=dn.getInterpolation(ms,rn,an,on,us,fs,ps,new Vt),h.uv2=h.uv1),a&&(Ho.fromBufferAttribute(a,o),Vo.fromBufferAttribute(a,c),Wo.fromBufferAttribute(a,l),h.normal=dn.getInterpolation(ms,rn,an,on,Ho,Vo,Wo,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new H,materialIndex:0};dn.getNormal(rn,an,on,d.normal),h.face=d}return h}var Nn=class n extends ui{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,m=0;y("z","y","x",-1,-1,i,e,t,a,r,0),y("z","y","x",1,-1,i,e,-t,a,r,1),y("x","z","y",1,1,t,i,e,s,a,2),y("x","z","y",1,-1,t,i,-e,s,a,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new hi(l,3)),this.setAttribute("normal",new hi(h,3)),this.setAttribute("uv",new hi(d,2));function y(g,f,p,x,v,_,z,E,M,U,w){let T=_/M,k=z/U,I=_/2,X=z/2,P=E/2,D=M+1,$=U+1,Z=0,q=0,W=new H;for(let Y=0;Y<$;Y++){let K=Y*k-X;for(let lt=0;lt<D;lt++){let j=lt*T-I;W[g]=j*x,W[f]=K*v,W[p]=P,l.push(W.x,W.y,W.z),W[g]=0,W[f]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(lt/M),d.push(1-Y/U),Z+=1}}for(let Y=0;Y<U;Y++)for(let K=0;K<M;K++){let lt=u+K+D*Y,j=u+K+D*(Y+1),J=u+(K+1)+D*(Y+1),ct=u+(K+1)+D*Y;c.push(lt,j,ct),c.push(j,J,ct),q+=6}o.addGroup(m,q,w),m+=q,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ae(n){let t={};for(let e=0;e<n.length;e++){let i=bn(n[e]);for(let s in i)t[s]=i[s]}return t}function Ah(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tl(n){return n.getRenderTarget()===null?n.outputColorSpace:qt.workingColorSpace}var Eh={clone:bn,merge:Ae},zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zh,this.fragmentShader=kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bn(t.uniforms),this.uniformsGroups=Ah(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Os=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ne=class extends Os{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ln=-90,cn=1,Qr=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(ln,cn,t,e);s.layers=this.layers,this.add(s);let r=new Ne(ln,cn,t,e);r.layers=this.layers,this.add(r);let a=new Ne(ln,cn,t,e);a.layers=this.layers,this.add(a);let o=new Ne(ln,cn,t,e);o.layers=this.layers,this.add(o);let c=new Ne(ln,cn,t,e);c.layers=this.layers,this.add(c);let l=new Ne(ln,cn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Fs=class extends Le{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vn,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ta=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(In("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Fi?ye:Re),this.texture=new Fs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ee}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pe,blending:xi});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ee),new Qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Dr=new H,Ch=new H,Rh=new Bt,li=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Dr.subVectors(i,e).cross(Ch.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Dr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rh.getNormalMatrix(t),s=this.coplanarPoint(Dr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Vi,vs=new H,Bs=class{constructor(t=new li,e=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],m=s[8],y=s[9],g=s[10],f=s[11],p=s[12],x=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,f-m,_-p).normalize(),i[1].setComponents(c+r,u+l,f+m,_+p).normalize(),i[2].setComponents(c+a,u+h,f+y,_+x).normalize(),i[3].setComponents(c-a,u-h,f-y,_-x).normalize(),i[4].setComponents(c-o,u-d,f-g,_-v).normalize(),e===ci)i[5].setComponents(c+o,u+d,f+g,_+v).normalize();else if(e===zs)i[5].setComponents(o,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vs.x=s.normal.x>0?t.max.x:t.min.x,vs.y=s.normal.y>0?t.max.y:t.min.y,vs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Al(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ph(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,u=l.usage,m=d.byteLength,y=n.createBuffer();n.bindBuffer(h,y),n.bufferData(h,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,d){let u=h.array,m=h._updateRange,y=h.updateRanges;if(n.bindBuffer(d,l),m.count===-1&&y.length===0&&n.bufferSubData(d,0,u),y.length!==0){for(let g=0,f=y.length;g<f;g++){let p=y[g];e?n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):n.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:a,remove:o,update:c}}var On=class n extends ui{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,m=[],y=[],g=[],f=[];for(let p=0;p<h;p++){let x=p*u-a;for(let v=0;v<l;v++){let _=v*d-r;y.push(_,-x,0),g.push(0,0,1),f.push(v/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let v=x+l*p,_=x+l*(p+1),z=x+1+l*(p+1),E=x+1+l*p;m.push(v,_,E),m.push(_,z,E)}this.setIndex(m),this.setAttribute("position",new hi(y,3)),this.setAttribute("normal",new hi(g,3)),this.setAttribute("uv",new hi(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ih=`#ifdef USE_ALPHAHASH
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
#endif`,Dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Oh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fh=`#ifdef USE_AOMAP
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
#endif`,Bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hh=`#ifdef USE_BATCHING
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
#endif`,Vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,Xh=`#ifdef USE_BUMPMAP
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,id=`#define PI 3.141592653589793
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
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`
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
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Td=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Pd=`struct PhysicalMaterial {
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
}`,Ld=`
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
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
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eu=`#ifdef USE_NORMALMAP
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
#endif`,iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,au=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ou=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yu=`float getShadowMask() {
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
}`,vu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_u=`#ifdef USE_SKINNING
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
#endif`,xu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wu=`#ifdef USE_SKINNING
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
#endif`,bu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Su=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Au=`#ifdef USE_TRANSMISSION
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
#endif`,Eu=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lu=`uniform sampler2D t2D;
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Du=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ou=`#include <common>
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
}`,Fu=`#if DEPTH_PACKING == 3200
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
}`,Bu=`#define DISTANCE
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
}`,Hu=`#define DISTANCE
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gu=`uniform float scale;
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
}`,ju=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,Xu=`uniform vec3 diffuse;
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
}`,qu=`#define LAMBERT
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
}`,Zu=`#define LAMBERT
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
}`,Ku=`#define MATCAP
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
}`,Yu=`#define MATCAP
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
}`,Ju=`#define NORMAL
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
}`,Qu=`#define NORMAL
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
}`,tf=`#define PHONG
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
}`,ef=`#define PHONG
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
}`,nf=`#define STANDARD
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
}`,sf=`#define STANDARD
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
}`,rf=`#define TOON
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
}`,af=`#define TOON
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
}`,of=`uniform float size;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,hf=`uniform vec3 color;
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
}`,df=`uniform float rotation;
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
}`,uf=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Lh,alphahash_pars_fragment:Ih,alphamap_fragment:Dh,alphamap_pars_fragment:Uh,alphatest_fragment:Nh,alphatest_pars_fragment:Oh,aomap_fragment:Fh,aomap_pars_fragment:Bh,batching_pars_vertex:Hh,batching_vertex:Vh,begin_vertex:Wh,beginnormal_vertex:Gh,bsdfs:jh,iridescence_fragment:$h,bumpmap_pars_fragment:Xh,clipping_planes_fragment:qh,clipping_planes_pars_fragment:Zh,clipping_planes_pars_vertex:Kh,clipping_planes_vertex:Yh,color_fragment:Jh,color_pars_fragment:Qh,color_pars_vertex:td,color_vertex:ed,common:id,cube_uv_reflection_fragment:nd,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:ad,emissivemap_fragment:od,emissivemap_pars_fragment:ld,colorspace_fragment:cd,colorspace_pars_fragment:hd,envmap_fragment:dd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:Ad,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:yd,fog_fragment:vd,fog_pars_fragment:_d,gradientmap_pars_fragment:xd,lightmap_fragment:wd,lightmap_pars_fragment:bd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Sd,lights_pars_begin:Td,lights_toon_fragment:Ed,lights_toon_pars_fragment:zd,lights_phong_fragment:kd,lights_phong_pars_fragment:Cd,lights_physical_fragment:Rd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Ld,lights_fragment_maps:Id,lights_fragment_end:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Fd,map_fragment:Bd,map_pars_fragment:Hd,map_particle_fragment:Vd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:jd,morphcolor_vertex:$d,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:Zd,normal_fragment_begin:Kd,normal_fragment_maps:Yd,normal_pars_fragment:Jd,normal_pars_vertex:Qd,normal_vertex:tu,normalmap_pars_fragment:eu,clearcoat_normal_fragment_begin:iu,clearcoat_normal_fragment_maps:nu,clearcoat_pars_fragment:su,iridescence_pars_fragment:ru,opaque_fragment:au,packing:ou,premultiplied_alpha_fragment:lu,project_vertex:cu,dithering_fragment:hu,dithering_pars_fragment:du,roughnessmap_fragment:uu,roughnessmap_pars_fragment:fu,shadowmap_pars_fragment:pu,shadowmap_pars_vertex:mu,shadowmap_vertex:gu,shadowmask_pars_fragment:yu,skinbase_vertex:vu,skinning_pars_vertex:_u,skinning_vertex:xu,skinnormal_vertex:wu,specularmap_fragment:bu,specularmap_pars_fragment:Mu,tonemapping_fragment:Su,tonemapping_pars_fragment:Tu,transmission_fragment:Au,transmission_pars_fragment:Eu,uv_pars_fragment:zu,uv_pars_vertex:ku,uv_vertex:Cu,worldpos_vertex:Ru,background_vert:Pu,background_frag:Lu,backgroundCube_vert:Iu,backgroundCube_frag:Du,cube_vert:Uu,cube_frag:Nu,depth_vert:Ou,depth_frag:Fu,distanceRGBA_vert:Bu,distanceRGBA_frag:Hu,equirect_vert:Vu,equirect_frag:Wu,linedashed_vert:Gu,linedashed_frag:ju,meshbasic_vert:$u,meshbasic_frag:Xu,meshlambert_vert:qu,meshlambert_frag:Zu,meshmatcap_vert:Ku,meshmatcap_frag:Yu,meshnormal_vert:Ju,meshnormal_frag:Qu,meshphong_vert:tf,meshphong_frag:ef,meshphysical_vert:nf,meshphysical_frag:sf,meshtoon_vert:rf,meshtoon_frag:af,points_vert:of,points_frag:lf,shadow_vert:cf,shadow_frag:hf,sprite_vert:df,sprite_frag:uf},st={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ti={basic:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Gt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Ae([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Ae([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Gt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Ae([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Ae([st.points,st.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Ae([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Ae([st.common,st.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Ae([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Ae([st.sprite,st.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Ae([st.common,st.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Ae([st.lights,st.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};ti.physical={uniforms:Ae([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var _s={r:0,b:0,g:0};function ff(n,t,e,i,s,r,a){let o=new Gt(0),c=r===!0?0:1,l,h,d=null,u=0,m=null;function y(f,p){let x=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?g(o,c):v&&v.isColor&&(g(v,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ws)?(h===void 0&&(h=new Oe(new Nn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:bn(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=qt.getTransfer(v.colorSpace)!==ee,(d!==v||u!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,m=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new On(2,2),new Ve({name:"BackgroundMaterial",uniforms:bn(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=qt.getTransfer(v.colorSpace)!==ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,m=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function g(f,p){f.getRGB(_s,Tl(n)),i.buffers.color.setClear(_s.r,_s.g,_s.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(f,p=1){o.set(f),c=p,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,g(o,c)},render:y}}function pf(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=f(null),l=c,h=!1;function d(P,D,$,Z,q){let W=!1;if(a){let Y=g(Z,$,D);l!==Y&&(l=Y,m(l.object)),W=p(P,Z,$,q),W&&x(P,Z,$,q)}else{let Y=D.wireframe===!0;(l.geometry!==Z.id||l.program!==$.id||l.wireframe!==Y)&&(l.geometry=Z.id,l.program=$.id,l.wireframe=Y,W=!0)}q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,U(P,D,$,Z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function y(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function g(P,D,$){let Z=$.wireframe===!0,q=o[P.id];q===void 0&&(q={},o[P.id]=q);let W=q[D.id];W===void 0&&(W={},q[D.id]=W);let Y=W[Z];return Y===void 0&&(Y=f(u()),W[Z]=Y),Y}function f(P){let D=[],$=[],Z=[];for(let q=0;q<s;q++)D[q]=0,$[q]=0,Z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:$,attributeDivisors:Z,object:P,attributes:{},index:null}}function p(P,D,$,Z){let q=l.attributes,W=D.attributes,Y=0,K=$.getAttributes();for(let lt in K)if(K[lt].location>=0){let J=q[lt],ct=W[lt];if(ct===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;Y++}return l.attributesNum!==Y||l.index!==Z}function x(P,D,$,Z){let q={},W=D.attributes,Y=0,K=$.getAttributes();for(let lt in K)if(K[lt].location>=0){let J=W[lt];J===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),q[lt]=ct,Y++}l.attributes=q,l.attributesNum=Y,l.index=Z}function v(){let P=l.newAttributes;for(let D=0,$=P.length;D<$;D++)P[D]=0}function _(P){z(P,0)}function z(P,D){let $=l.newAttributes,Z=l.enabledAttributes,q=l.attributeDivisors;$[P]=1,Z[P]===0&&(n.enableVertexAttribArray(P),Z[P]=1),q[P]!==D&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,D),q[P]=D)}function E(){let P=l.newAttributes,D=l.enabledAttributes;for(let $=0,Z=D.length;$<Z;$++)D[$]!==P[$]&&(n.disableVertexAttribArray($),D[$]=0)}function M(P,D,$,Z,q,W,Y){Y===!0?n.vertexAttribIPointer(P,D,$,q,W):n.vertexAttribPointer(P,D,$,Z,q,W)}function U(P,D,$,Z){if(i.isWebGL2===!1&&(P.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let q=Z.attributes,W=$.getAttributes(),Y=D.defaultAttributeValues;for(let K in W){let lt=W[K];if(lt.location>=0){let j=q[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let J=j.normalized,ct=j.itemSize,yt=e.get(j);if(yt===void 0)continue;let gt=yt.buffer,Ct=yt.type,Pt=yt.bytesPerElement,St=i.isWebGL2===!0&&(Ct===n.INT||Ct===n.UNSIGNED_INT||j.gpuType===pl);if(j.isInterleavedBufferAttribute){let Wt=j.data,N=Wt.stride,Me=j.offset;if(Wt.isInstancedInterleavedBuffer){for(let xt=0;xt<lt.locationSize;xt++)z(lt.location+xt,Wt.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let xt=0;xt<lt.locationSize;xt++)_(lt.location+xt);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let xt=0;xt<lt.locationSize;xt++)M(lt.location+xt,ct/lt.locationSize,Ct,J,N*Pt,(Me+ct/lt.locationSize*xt)*Pt,St)}else{if(j.isInstancedBufferAttribute){for(let Wt=0;Wt<lt.locationSize;Wt++)z(lt.location+Wt,j.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Wt=0;Wt<lt.locationSize;Wt++)_(lt.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let Wt=0;Wt<lt.locationSize;Wt++)M(lt.location+Wt,ct/lt.locationSize,Ct,J,ct*Pt,ct/lt.locationSize*Wt*Pt,St)}}else if(Y!==void 0){let J=Y[K];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(lt.location,J);break;case 3:n.vertexAttrib3fv(lt.location,J);break;case 4:n.vertexAttrib4fv(lt.location,J);break;default:n.vertexAttrib1fv(lt.location,J)}}}}E()}function w(){I();for(let P in o){let D=o[P];for(let $ in D){let Z=D[$];for(let q in Z)y(Z[q].object),delete Z[q];delete D[$]}delete o[P]}}function T(P){if(o[P.id]===void 0)return;let D=o[P.id];for(let $ in D){let Z=D[$];for(let q in Z)y(Z[q].object),delete Z[q];delete D[$]}delete o[P.id]}function k(P){for(let D in o){let $=o[D];if($[P.id]===void 0)continue;let Z=$[P.id];for(let q in Z)y(Z[q].object),delete Z[q];delete $[P.id]}}function I(){X(),h=!0,l!==c&&(l=c,m(l.object))}function X(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:I,resetDefaultState:X,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:_,disableUnusedAttributes:E}}function mf(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let m,y;if(s)m=n,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<u;y++)this.render(h[y],d[y]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,u);let y=0;for(let g=0;g<u;g++)y+=d[g];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function gf(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,_=a||t.has("OES_texture_float"),z=v&&_,E=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:f,maxVaryings:p,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:z,maxSamples:E}}function yf(n){let t=this,e=null,i=0,s=!1,r=!1,a=new li,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let y=d.clippingPlanes,g=d.clipIntersection,f=d.clipShadows,p=n.get(d);if(!s||y===null||y.length===0||r&&!f)r?h(null):l();else{let x=r?0:i,v=x*4,_=p.clippingState||null;c.value=_,_=h(y,u,v,m);for(let z=0;z!==v;++z)_[z]=e[z];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,y){let g=d!==null?d.length:0,f=null;if(g!==0){if(f=c.value,y!==!0||f===null){let p=m+g*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,_=m;v!==g;++v,_+=4)a.copy(d[v]).applyMatrix4(x,o),a.normal.toArray(f,_),f[_+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function vf(n){let t=new WeakMap;function e(a,o){return o===Wr?a.mapping=vn:o===Gr&&(a.mapping=_n),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wr||o===Gr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ta(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Fn=class extends Os{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},un=4,Go=[.125,.215,.35,.446,.526,.582],Ui=20,Ur=new Fn,jo=new Gt,Nr=null,Or=0,Fr=0,Ii=(1+Math.sqrt(5))/2,hn=1/Ii,$o=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Ii,hn),new H(0,Ii,-hn),new H(hn,0,Ii),new H(-hn,0,Ii),new H(Ii,hn,0),new H(-Ii,hn,0)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),t.scissorTest=!1,xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vn||t.mapping===_n?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:Un,format:Ce,colorSpace:di,depthBuffer:!1},s=Xo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xo(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_f(r)),this._blurMaterial=xf(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,i,s){let o=new Ne(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(jo),h.toneMapping=wi,h.autoClear=!1;let m=new Ds({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),y=new Oe(new Nn,m),g=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,g=!0):(m.color.copy(jo),g=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;xs(s,x*v,p>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(y,o),h.render(t,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vn||t.mapping===_n;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qo());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;xs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ur)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$o[(s-1)%$o.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Oe(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ui-1),g=r/y,f=isFinite(r)?1+Math.floor(h*g):Ui;f>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ui}`);let p=[],x=0;for(let M=0;M<Ui;++M){let U=M/g,w=Math.exp(-U*U/2);p.push(w),M===0?x+=w:M<f&&(x+=2*w)}for(let M=0;M<p.length;M++)p[M]=p[M]/x;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=y,u.mipInt.value=v-i;let _=this._sizeLods[s],z=3*_*(s>v-un?s-v+un:0),E=4*(this._cubeSize-_);xs(e,z,E,3*_,2*_),c.setRenderTarget(e),c.render(d,Ur)}};function _f(n){let t=[],e=[],i=[],s=n,r=n-un+1+Go.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-un?c=Go[a-n+un-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,y=6,g=3,f=2,p=1,x=new Float32Array(g*y*m),v=new Float32Array(f*y*m),_=new Float32Array(p*y*m);for(let E=0;E<m;E++){let M=E%3*2/3-1,U=E>2?0:-1,w=[M,U,0,M+2/3,U,0,M+2/3,U+1,0,M,U,0,M+2/3,U+1,0,M,U+1,0];x.set(w,g*y*E),v.set(u,f*y*E);let T=[E,E,E,E,E,E];_.set(T,p*y*E)}let z=new ui;z.setAttribute("position",new be(x,g)),z.setAttribute("uv",new be(v,f)),z.setAttribute("faceIndex",new be(_,p)),t.push(z),s>un&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xo(n,t,e){let i=new Ze(n,t,e);return i.texture.mapping=Ws,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xf(n,t,e){let i=new Float32Array(Ui),s=new H(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function qo(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Zo(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function wf(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Wr||c===Gr,h=c===vn||c===_n;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new Hs(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Hs(n));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function bf(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mf(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let y in u.attributes)t.remove(u.attributes[y]);for(let y in u.morphAttributes){let g=u.morphAttributes[y];for(let f=0,p=g.length;f<p;f++)t.remove(g[f])}u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let y in u)t.update(u[y],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let g=m[y];for(let f=0,p=g.length;f<p;f++)t.update(g[f],n.ARRAY_BUFFER)}}function l(d){let u=[],m=d.index,y=d.attributes.position,g=0;if(m!==null){let x=m.array;g=m.version;for(let v=0,_=x.length;v<_;v+=3){let z=x[v+0],E=x[v+1],M=x[v+2];u.push(z,E,E,M,M,z)}}else if(y!==void 0){let x=y.array;g=y.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let z=v+0,E=v+1,M=v+2;u.push(z,E,E,M,M,z)}}else return;let f=new(Ml(u)?Ns:Us)(u,1);f.version=g;let p=r.get(d);p&&t.remove(p),r.set(d,f)}function h(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Sf(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,y){n.drawElements(r,y,o,m*c),e.update(y,r,1)}function d(m,y,g){if(g===0)return;let f,p;if(s)f=n,p="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,y,o,m*c,g),e.update(y,r,g)}function u(m,y,g){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<g;p++)this.render(m[p]/c,y[p]);else{f.multiDrawElementsWEBGL(r,y,0,o,m,0,g);let p=0;for(let x=0;x<g;x++)p+=y[x];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Tf(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Af(n,t){return n[0]-t[0]}function Ef(n,t){return Math.abs(t[1])-Math.abs(n[1])}function zf(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new he,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==y){let P=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let x=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,z=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],M=h.morphAttributes.color||[],U=0;x===!0&&(U=1),v===!0&&(U=2),_===!0&&(U=3);let w=h.attributes.position.count*U,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let k=new Float32Array(w*T*4*y),I=new Ps(k,w,T,y);I.type=_i,I.needsUpdate=!0;let X=U*4;for(let D=0;D<y;D++){let $=z[D],Z=E[D],q=M[D],W=w*T*4*D;for(let Y=0;Y<$.count;Y++){let K=Y*X;x===!0&&(a.fromBufferAttribute($,Y),k[W+K+0]=a.x,k[W+K+1]=a.y,k[W+K+2]=a.z,k[W+K+3]=0),v===!0&&(a.fromBufferAttribute(Z,Y),k[W+K+4]=a.x,k[W+K+5]=a.y,k[W+K+6]=a.z,k[W+K+7]=0),_===!0&&(a.fromBufferAttribute(q,Y),k[W+K+8]=a.x,k[W+K+9]=a.y,k[W+K+10]=a.z,k[W+K+11]=q.itemSize===4?a.w:1)}}g={count:y,texture:I,size:new Vt(w,T)},r.set(h,g),h.addEventListener("dispose",P)}let f=0;for(let x=0;x<u.length;x++)f+=u[x];let p=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let m=u===void 0?0:u.length,y=i[h.id];if(y===void 0||y.length!==m){y=[];for(let v=0;v<m;v++)y[v]=[v,0];i[h.id]=y}for(let v=0;v<m;v++){let _=y[v];_[0]=v,_[1]=u[v]}y.sort(Ef);for(let v=0;v<8;v++)v<m&&y[v][1]?(o[v][0]=y[v][0],o[v][1]=y[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Af);let g=h.morphAttributes.position,f=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let _=o[v],z=_[0],E=_[1];z!==Number.MAX_SAFE_INTEGER&&E?(g&&h.getAttribute("morphTarget"+v)!==g[z]&&h.setAttribute("morphTarget"+v,g[z]),f&&h.getAttribute("morphNormal"+v)!==f[z]&&h.setAttribute("morphNormal"+v,f[z]),s[v]=E,p+=E):(g&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),f&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let x=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function kf(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Vs=class extends Le{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==xn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oi&&(i=vi),i===void 0&&h===xn&&(i=Ni),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:oe,this.minFilter=c!==void 0?c:oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},El=new Le,zl=new Vs(1,1);zl.compareFunction=bl;var kl=new Ps,Cl=new Yr,Rl=new Fs,Ko=[],Yo=[],Jo=new Float32Array(16),Qo=new Float32Array(9),tl=new Float32Array(4);function Sn(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ko[s];if(r===void 0&&(r=new Float32Array(s),Ko[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function de(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function js(n,t){let e=Yo[t];e===void 0&&(e=new Int32Array(t),Yo[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cf(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2fv(this.addr,t),ue(e,t)}}function Pf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;n.uniform3fv(this.addr,t),ue(e,t)}}function Lf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4fv(this.addr,t),ue(e,t)}}function If(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(de(e,i))return;tl.set(i),n.uniformMatrix2fv(this.addr,!1,tl),ue(e,i)}}function Df(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(de(e,i))return;Qo.set(i),n.uniformMatrix3fv(this.addr,!1,Qo),ue(e,i)}}function Uf(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(de(e,i))return;Jo.set(i),n.uniformMatrix4fv(this.addr,!1,Jo),ue(e,i)}}function Nf(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Of(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2iv(this.addr,t),ue(e,t)}}function Ff(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3iv(this.addr,t),ue(e,t)}}function Bf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4iv(this.addr,t),ue(e,t)}}function Hf(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2uiv(this.addr,t),ue(e,t)}}function Wf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3uiv(this.addr,t),ue(e,t)}}function Gf(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4uiv(this.addr,t),ue(e,t)}}function jf(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?zl:El;e.setTexture2D(t||r,s)}function $f(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cl,s)}function Xf(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Rl,s)}function qf(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kl,s)}function Zf(n){switch(n){case 5126:return Cf;case 35664:return Rf;case 35665:return Pf;case 35666:return Lf;case 35674:return If;case 35675:return Df;case 35676:return Uf;case 5124:case 35670:return Nf;case 35667:case 35671:return Of;case 35668:case 35672:return Ff;case 35669:case 35673:return Bf;case 5125:return Hf;case 36294:return Vf;case 36295:return Wf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return qf}}function Kf(n,t){n.uniform1fv(this.addr,t)}function Yf(n,t){let e=Sn(t,this.size,2);n.uniform2fv(this.addr,e)}function Jf(n,t){let e=Sn(t,this.size,3);n.uniform3fv(this.addr,e)}function Qf(n,t){let e=Sn(t,this.size,4);n.uniform4fv(this.addr,e)}function tp(n,t){let e=Sn(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ep(n,t){let e=Sn(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ip(n,t){let e=Sn(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function np(n,t){n.uniform1iv(this.addr,t)}function sp(n,t){n.uniform2iv(this.addr,t)}function rp(n,t){n.uniform3iv(this.addr,t)}function ap(n,t){n.uniform4iv(this.addr,t)}function op(n,t){n.uniform1uiv(this.addr,t)}function lp(n,t){n.uniform2uiv(this.addr,t)}function cp(n,t){n.uniform3uiv(this.addr,t)}function hp(n,t){n.uniform4uiv(this.addr,t)}function dp(n,t,e){let i=this.cache,s=t.length,r=js(e,s);de(i,r)||(n.uniform1iv(this.addr,r),ue(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||El,r[a])}function up(n,t,e){let i=this.cache,s=t.length,r=js(e,s);de(i,r)||(n.uniform1iv(this.addr,r),ue(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cl,r[a])}function fp(n,t,e){let i=this.cache,s=t.length,r=js(e,s);de(i,r)||(n.uniform1iv(this.addr,r),ue(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rl,r[a])}function pp(n,t,e){let i=this.cache,s=t.length,r=js(e,s);de(i,r)||(n.uniform1iv(this.addr,r),ue(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kl,r[a])}function mp(n){switch(n){case 5126:return Kf;case 35664:return Yf;case 35665:return Jf;case 35666:return Qf;case 35674:return tp;case 35675:return ep;case 35676:return ip;case 5124:case 35670:return np;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return ap;case 5125:return op;case 36294:return lp;case 36295:return cp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return pp}}var ea=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zf(e.type)}},ia=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mp(e.type)}},na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Br=/(\w+)(\])?(\[|\.)?/g;function el(n,t){n.seq.push(t),n.map[t.id]=t}function gp(n,t,e){let i=n.name,s=i.length;for(Br.lastIndex=0;;){let r=Br.exec(i),a=Br.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){el(e,l===void 0?new ea(o,n,t):new ia(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new na(o),el(e,d)),e=d}}}var yn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gp(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function il(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yp=37297,vp=0;function _p(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function xp(n){let t=qt.getPrimaries(qt.workingColorSpace),e=qt.getPrimaries(n),i;switch(t===e?i="":t===Es&&e===As?i="LinearDisplayP3ToLinearSRGB":t===As&&e===Es&&(i="LinearSRGBToLinearDisplayP3"),n){case di:case Gs:return[i,"LinearTransferOETF"];case ye:case Sa:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function nl(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_p(n.getShaderSource(t),a)}else return s}function wp(n,t){let e=xp(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bp(n,t){let e;switch(t){case Oc:e="Linear";break;case Fc:e="Reinhard";break;case Bc:e="OptimizedCineon";break;case Hc:e="ACESFilmic";break;case Wc:e="AgX";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Mp(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fn).join(`
`)}function Sp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(fn).join(`
`)}function Tp(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ap(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fn(n){return n!==""}function sl(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ep=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(n){return n.replace(Ep,kp)}var zp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kp(n,t){let e=It[t];if(e===void 0){let i=zp.get(t);if(i!==void 0)e=It[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sa(e)}var Cp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(n){return n.replace(Cp,Rp)}function Rp(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pp(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Lp(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vn:case _n:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ip(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _n:t="ENVMAP_MODE_REFRACTION";break}return t}function Dp(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Uc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function Up(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Np(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Pp(e),l=Lp(e),h=Ip(e),d=Dp(e),u=Up(e),m=e.isWebGL2?"":Mp(e),y=Sp(e),g=Tp(r),f=s.createProgram(),p,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fn).join(`
`),p.length>0&&(p+=`
`),x=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fn).join(`
`),x.length>0&&(x+=`
`)):(p=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),x=[m,ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?It.tonemapping_pars_fragment:"",e.toneMapping!==wi?bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,wp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fn).join(`
`)),a=sa(a),a=sl(a,e),a=rl(a,e),o=sa(o),o=sl(o,e),o=rl(o,e),a=al(a),o=al(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=v+p+a,z=v+x+o,E=il(s,s.VERTEX_SHADER,_),M=il(s,s.FRAGMENT_SHADER,z);s.attachShader(f,E),s.attachShader(f,M),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function U(I){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(f).trim(),P=s.getShaderInfoLog(E).trim(),D=s.getShaderInfoLog(M).trim(),$=!0,Z=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,E,M);else{let q=nl(s,E,"vertex"),W=nl(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+q+`
`+W)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(P===""||D==="")&&(Z=!1);Z&&(I.diagnostics={runnable:$,programLog:X,vertexShader:{log:P,prefix:p},fragmentShader:{log:D,prefix:x}})}s.deleteShader(E),s.deleteShader(M),w=new yn(s,f),T=Ap(s,f)}let w;this.getUniforms=function(){return w===void 0&&U(this),w};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(f,yp)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vp++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=M,this}var Op=0,ra=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new aa(t),e.set(t,i)),i}},aa=class{constructor(t){this.id=Op++,this.code=t,this.usedTimes=0}};function Fp(n,t,e,i,s,r,a){let o=new Is,c=new ra,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return w===0?"uv":`uv${w}`}function f(w,T,k,I,X){let P=I.fog,D=X.geometry,$=w.isMeshStandardMaterial?I.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),q=Z&&Z.mapping===Ws?Z.image.height:null,W=y[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=Y!==void 0?Y.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let j,J,ct,yt;if(W){let Se=ti[W];j=Se.vertexShader,J=Se.fragmentShader}else j=w.vertexShader,J=w.fragmentShader,c.update(w),ct=c.getVertexShaderID(w),yt=c.getFragmentShaderID(w);let gt=n.getRenderTarget(),Ct=X.isInstancedMesh===!0,Pt=X.isBatchedMesh===!0,St=!!w.map,Wt=!!w.matcap,N=!!Z,Me=!!w.aoMap,xt=!!w.lightMap,zt=!!w.bumpMap,ft=!!w.normalMap,ne=!!w.displacementMap,Dt=!!w.emissiveMap,A=!!w.metalnessMap,b=!!w.roughnessMap,F=w.anisotropy>0,et=w.clearcoat>0,tt=w.iridescence>0,it=w.sheen>0,pt=w.transmission>0,ot=F&&!!w.anisotropyMap,dt=et&&!!w.clearcoatMap,Mt=et&&!!w.clearcoatNormalMap,Ut=et&&!!w.clearcoatRoughnessMap,Q=tt&&!!w.iridescenceMap,Xt=tt&&!!w.iridescenceThicknessMap,Ht=it&&!!w.sheenColorMap,Et=it&&!!w.sheenRoughnessMap,vt=!!w.specularMap,ut=!!w.specularColorMap,Lt=!!w.specularIntensityMap,jt=pt&&!!w.transmissionMap,re=pt&&!!w.thicknessMap,Ot=!!w.gradientMap,nt=!!w.alphaMap,R=w.alphaTest>0,rt=!!w.alphaHash,at=!!w.extensions,Tt=!!D.attributes.uv1,wt=!!D.attributes.uv2,Jt=!!D.attributes.uv3,Qt=wi;return w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Qt=n.toneMapping),{isWebGL2:h,shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:j,fragmentShader:J,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Pt,instancing:Ct,instancingColor:Ct&&X.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:di,map:St,matcap:Wt,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:q,aoMap:Me,lightMap:xt,bumpMap:zt,normalMap:ft,displacementMap:u&&ne,emissiveMap:Dt,normalMapObjectSpace:ft&&w.normalMapType===ih,normalMapTangentSpace:ft&&w.normalMapType===eh,metalnessMap:A,roughnessMap:b,anisotropy:F,anisotropyMap:ot,clearcoat:et,clearcoatMap:dt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ut,iridescence:tt,iridescenceMap:Q,iridescenceThicknessMap:Xt,sheen:it,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:vt,specularColorMap:ut,specularIntensityMap:Lt,transmission:pt,transmissionMap:jt,thicknessMap:re,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===mn,alphaMap:nt,alphaTest:R,alphaHash:rt,combine:w.combine,mapUv:St&&g(w.map.channel),aoMapUv:Me&&g(w.aoMap.channel),lightMapUv:xt&&g(w.lightMap.channel),bumpMapUv:zt&&g(w.bumpMap.channel),normalMapUv:ft&&g(w.normalMap.channel),displacementMapUv:ne&&g(w.displacementMap.channel),emissiveMapUv:Dt&&g(w.emissiveMap.channel),metalnessMapUv:A&&g(w.metalnessMap.channel),roughnessMapUv:b&&g(w.roughnessMap.channel),anisotropyMapUv:ot&&g(w.anisotropyMap.channel),clearcoatMapUv:dt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&g(w.sheenRoughnessMap.channel),specularMapUv:vt&&g(w.specularMap.channel),specularColorMapUv:ut&&g(w.specularColorMap.channel),specularIntensityMapUv:Lt&&g(w.specularIntensityMap.channel),transmissionMapUv:jt&&g(w.transmissionMap.channel),thicknessMapUv:re&&g(w.thicknessMap.channel),alphaMapUv:nt&&g(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ft||F),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Tt,vertexUv2s:wt,vertexUv3s:Jt,pointsUvs:X.isPoints===!0&&!!D.attributes.uv&&(St||nt),fog:!!P,useFog:w.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:X.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:lt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:St&&w.map.isVideoTexture===!0&&qt.getTransfer(w.map.colorSpace)===ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xe,flipSided:w.side===Pe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:at&&w.extensions.derivatives===!0,extensionFragDepth:at&&w.extensions.fragDepth===!0,extensionDrawBuffers:at&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)T.push(k),T.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(x(T,w),v(T,w),T.push(n.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function x(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function v(w,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),w.push(o.mask)}function _(w){let T=y[w.type],k;if(T){let I=ti[T];k=Eh.clone(I.uniforms)}else k=w.uniforms;return k}function z(w,T){let k;for(let I=0,X=l.length;I<X;I++){let P=l[I];if(P.cacheKey===T){k=P,++k.usedTimes;break}}return k===void 0&&(k=new Np(n,T,w,r),l.push(k)),k}function E(w){if(--w.usedTimes===0){let T=l.indexOf(w);l[T]=l[l.length-1],l.pop(),w.destroy()}}function M(w){c.remove(w)}function U(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:_,acquireProgram:z,releaseProgram:E,releaseShaderCache:M,programs:l,dispose:U}}function Bp(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Hp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ll(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,m,y,g,f){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:m,groupOrder:y,renderOrder:d.renderOrder,z:g,group:f},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=g,p.group=f),t++,p}function o(d,u,m,y,g,f){let p=a(d,u,m,y,g,f);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(d,u,m,y,g,f){let p=a(d,u,m,y,g,f);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Hp),i.length>1&&i.sort(u||ll),s.length>1&&s.sort(u||ll)}function h(){for(let d=t,u=n.length;d<u;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Vp(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new cl,n.set(i,[a])):s>=r.length?(a=new cl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Gt};break;case"SpotLight":e={position:new H,direction:new H,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Gp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jp=0;function $p(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xp(n,t){let e=new Wp,i=Gp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new H);let r=new H,a=new we,o=new we;function c(h,d){let u=0,m=0,y=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let g=0,f=0,p=0,x=0,v=0,_=0,z=0,E=0,M=0,U=0,w=0;h.sort($p);let T=d===!0?Math.PI:1;for(let I=0,X=h.length;I<X;I++){let P=h[I],D=P.color,$=P.intensity,Z=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=D.r*$*T,m+=D.g*$*T,y+=D.b*$*T;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],$);w++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let Y=P.shadow,K=i.get(P);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,s.directionalShadow[g]=K,s.directionalShadowMap[g]=q,s.directionalShadowMatrix[g]=P.shadow.matrix,_++}s.directional[g]=W,g++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar($*T),W.distance=Z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[p]=W;let Y=P.shadow;if(P.map&&(s.spotLightMap[M]=P.map,M++,Y.updateMatrices(P),P.castShadow&&U++),s.spotLightMatrix[p]=Y.matrix,P.castShadow){let K=i.get(P);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,s.spotShadow[p]=K,s.spotShadowMap[p]=q,E++}p++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(D).multiplyScalar($),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[x]=W,x++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*T),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Y=P.shadow,K=i.get(P);K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,s.pointShadow[f]=K,s.pointShadowMap[f]=q,s.pointShadowMatrix[f]=P.shadow.matrix,z++}s.point[f]=W,f++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar($*T),W.groundColor.copy(P.groundColor).multiplyScalar($*T),s.hemi[v]=W,v++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=st.LTC_FLOAT_1,s.rectAreaLTC2=st.LTC_FLOAT_2):(s.rectAreaLTC1=st.LTC_HALF_1,s.rectAreaLTC2=st.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=st.LTC_FLOAT_1,s.rectAreaLTC2=st.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=st.LTC_HALF_1,s.rectAreaLTC2=st.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=m,s.ambient[2]=y;let k=s.hash;(k.directionalLength!==g||k.pointLength!==f||k.spotLength!==p||k.rectAreaLength!==x||k.hemiLength!==v||k.numDirectionalShadows!==_||k.numPointShadows!==z||k.numSpotShadows!==E||k.numSpotMaps!==M||k.numLightProbes!==w)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=x,s.point.length=f,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=E+M-U,s.spotLightMap.length=M,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=w,k.directionalLength=g,k.pointLength=f,k.spotLength=p,k.rectAreaLength=x,k.hemiLength=v,k.numDirectionalShadows=_,k.numPointShadows=z,k.numSpotShadows=E,k.numSpotMaps=M,k.numLightProbes=w,s.version=jp++)}function l(h,d){let u=0,m=0,y=0,g=0,f=0,p=d.matrixWorldInverse;for(let x=0,v=h.length;x<v;x++){let _=h[x];if(_.isDirectionalLight){let z=s.directional[u];z.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(p),u++}else if(_.isSpotLight){let z=s.spot[y];z.position.setFromMatrixPosition(_.matrixWorld),z.position.applyMatrix4(p),z.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(p),y++}else if(_.isRectAreaLight){let z=s.rectArea[g];z.position.setFromMatrixPosition(_.matrixWorld),z.position.applyMatrix4(p),o.identity(),a.copy(_.matrixWorld),a.premultiply(p),o.extractRotation(a),z.halfWidth.set(_.width*.5,0,0),z.halfHeight.set(0,_.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let z=s.point[m];z.position.setFromMatrixPosition(_.matrixWorld),z.position.applyMatrix4(p),m++}else if(_.isHemisphereLight){let z=s.hemi[f];z.direction.setFromMatrixPosition(_.matrixWorld),z.direction.transformDirection(p),f++}}}return{setup:c,setupView:l,state:s}}function hl(n,t){let e=new Xp(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function c(d){e.setup(i,d)}function l(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qp(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new hl(n,t),e.set(r,[c])):a>=o.length?(c=new hl(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var oa=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kp=`uniform sampler2D shadow_pass;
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
}`;function Yp(n,t,e){let i=new Bs,s=new Vt,r=new Vt,a=new he,o=new oa({depthPacking:th}),c=new la,l={},h=e.maxTextureSize,d={[Mi]:Pe,[Pe]:Mi,[Xe]:Xe},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Zp,fragmentShader:Kp}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new ui;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Oe(y,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let p=this.type;this.render=function(E,M,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),T=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),I=n.state;I.setBlending(xi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let X=p!==oi&&this.type===oi,P=p===oi&&this.type!==oi;for(let D=0,$=E.length;D<$;D++){let Z=E[D],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let W=q.getFrameExtents();if(s.multiply(W),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,q.mapSize.y=r.y)),q.map===null||X===!0||P===!0){let K=this.type!==oi?{minFilter:oe,magFilter:oe}:{};q.map!==null&&q.map.dispose(),q.map=new Ze(s.x,s.y,K),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Y=q.getViewportCount();for(let K=0;K<Y;K++){let lt=q.getViewport(K);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),I.viewport(a),q.updateMatrices(Z,K),i=q.getFrustum(),_(M,U,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===oi&&x(q,U),q.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(w,T,k)};function x(E,M){let U=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ze(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,U,u,g,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,U,m,g,null)}function v(E,M,U,w){let T=null,k=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)T=k;else if(T=U.isPointLight===!0?c:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let I=T.uuid,X=M.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let D=P[X];D===void 0&&(D=T.clone(),P[X]=D,M.addEventListener("dispose",z)),T=D}if(T.visible=M.visible,T.wireframe=M.wireframe,w===oi?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=U}return T}function _(E,M,U,w,T){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let X=t.update(E),P=E.material;if(Array.isArray(P)){let D=X.groups;for(let $=0,Z=D.length;$<Z;$++){let q=D[$],W=P[q.materialIndex];if(W&&W.visible){let Y=v(E,W,w,T);E.onBeforeShadow(n,E,M,U,X,Y,q),n.renderBufferDirect(U,null,X,Y,E,q),E.onAfterShadow(n,E,M,U,X,Y,q)}}}else if(P.visible){let D=v(E,P,w,T);E.onBeforeShadow(n,E,M,U,X,D,null),n.renderBufferDirect(U,null,X,D,E,null),E.onAfterShadow(n,E,M,U,X,D,null)}}let I=E.children;for(let X=0,P=I.length;X<P;X++)_(I[X],M,U,w,T)}function z(E){E.target.removeEventListener("dispose",z);for(let U in l){let w=l[U],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Jp(n,t,e){let i=e.isWebGL2;function s(){let R=!1,rt=new he,at=null,Tt=new he(0,0,0,0);return{setMask:function(wt){at!==wt&&!R&&(n.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){R=wt},setClear:function(wt,Jt,Qt,fe,Se){Se===!0&&(wt*=fe,Jt*=fe,Qt*=fe),rt.set(wt,Jt,Qt,fe),Tt.equals(rt)===!1&&(n.clearColor(wt,Jt,Qt,fe),Tt.copy(rt))},reset:function(){R=!1,at=null,Tt.set(-1,0,0,0)}}}function r(){let R=!1,rt=null,at=null,Tt=null;return{setTest:function(wt){wt?Pt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!R&&(n.depthMask(wt),rt=wt)},setFunc:function(wt){if(at!==wt){switch(wt){case kc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=wt}},setLocked:function(wt){R=wt},setClear:function(wt){Tt!==wt&&(n.clearDepth(wt),Tt=wt)},reset:function(){R=!1,rt=null,at=null,Tt=null}}}function a(){let R=!1,rt=null,at=null,Tt=null,wt=null,Jt=null,Qt=null,fe=null,Se=null;return{setTest:function(te){R||(te?Pt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(te){rt!==te&&!R&&(n.stencilMask(te),rt=te)},setFunc:function(te,Te,Qe){(at!==te||Tt!==Te||wt!==Qe)&&(n.stencilFunc(te,Te,Qe),at=te,Tt=Te,wt=Qe)},setOp:function(te,Te,Qe){(Jt!==te||Qt!==Te||fe!==Qe)&&(n.stencilOp(te,Te,Qe),Jt=te,Qt=Te,fe=Qe)},setLocked:function(te){R=te},setClear:function(te){Se!==te&&(n.clearStencil(te),Se=te)},reset:function(){R=!1,rt=null,at=null,Tt=null,wt=null,Jt=null,Qt=null,fe=null,Se=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,d=new WeakMap,u={},m={},y=new WeakMap,g=[],f=null,p=!1,x=null,v=null,_=null,z=null,E=null,M=null,U=null,w=new Gt(0,0,0),T=0,k=!1,I=null,X=null,P=null,D=null,$=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=W>=1):Y.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=W>=2);let K=null,lt={},j=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ct=new he().fromArray(j),yt=new he().fromArray(J);function gt(R,rt,at,Tt){let wt=new Uint8Array(4),Jt=n.createTexture();n.bindTexture(R,Jt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<at;Qt++)i&&(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)?n.texImage3D(rt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(rt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Jt}let Ct={};Ct[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ct[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Pt(n.DEPTH_TEST),c.setFunc(bs),Dt(!1),A(Va),Pt(n.CULL_FACE),ft(xi);function Pt(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function St(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Wt(R,rt){return m[R]!==rt?(n.bindFramebuffer(R,rt),m[R]=rt,i&&(R===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=rt),R===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=rt)),!0):!1}function N(R,rt){let at=g,Tt=!1;if(R)if(at=y.get(rt),at===void 0&&(at=[],y.set(rt,at)),R.isWebGLMultipleRenderTargets){let wt=R.texture;if(at.length!==wt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Jt=0,Qt=wt.length;Jt<Qt;Jt++)at[Jt]=n.COLOR_ATTACHMENT0+Jt;at.length=wt.length,Tt=!0}}else at[0]!==n.COLOR_ATTACHMENT0&&(at[0]=n.COLOR_ATTACHMENT0,Tt=!0);else at[0]!==n.BACK&&(at[0]=n.BACK,Tt=!0);Tt&&(e.isWebGL2?n.drawBuffers(at):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(at))}function Me(R){return f!==R?(n.useProgram(R),f=R,!0):!1}let xt={[Di]:n.FUNC_ADD,[pc]:n.FUNC_SUBTRACT,[mc]:n.FUNC_REVERSE_SUBTRACT};if(i)xt[$a]=n.MIN,xt[Xa]=n.MAX;else{let R=t.get("EXT_blend_minmax");R!==null&&(xt[$a]=R.MIN_EXT,xt[Xa]=R.MAX_EXT)}let zt={[gc]:n.ZERO,[yc]:n.ONE,[vc]:n.SRC_COLOR,[Hr]:n.SRC_ALPHA,[Sc]:n.SRC_ALPHA_SATURATE,[bc]:n.DST_COLOR,[xc]:n.DST_ALPHA,[_c]:n.ONE_MINUS_SRC_COLOR,[Vr]:n.ONE_MINUS_SRC_ALPHA,[Mc]:n.ONE_MINUS_DST_COLOR,[wc]:n.ONE_MINUS_DST_ALPHA,[Tc]:n.CONSTANT_COLOR,[Ac]:n.ONE_MINUS_CONSTANT_COLOR,[Ec]:n.CONSTANT_ALPHA,[zc]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(R,rt,at,Tt,wt,Jt,Qt,fe,Se,te){if(R===xi){p===!0&&(St(n.BLEND),p=!1);return}if(p===!1&&(Pt(n.BLEND),p=!0),R!==fc){if(R!==x||te!==k){if((v!==Di||E!==Di)&&(n.blendEquation(n.FUNC_ADD),v=Di,E=Di),te)switch(R){case mn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFunc(n.ONE,n.ONE);break;case Ga:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ja:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case mn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ga:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ja:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}_=null,z=null,M=null,U=null,w.set(0,0,0),T=0,x=R,k=te}return}wt=wt||rt,Jt=Jt||at,Qt=Qt||Tt,(rt!==v||wt!==E)&&(n.blendEquationSeparate(xt[rt],xt[wt]),v=rt,E=wt),(at!==_||Tt!==z||Jt!==M||Qt!==U)&&(n.blendFuncSeparate(zt[at],zt[Tt],zt[Jt],zt[Qt]),_=at,z=Tt,M=Jt,U=Qt),(fe.equals(w)===!1||Se!==T)&&(n.blendColor(fe.r,fe.g,fe.b,Se),w.copy(fe),T=Se),x=R,k=!1}function ne(R,rt){R.side===Xe?St(n.CULL_FACE):Pt(n.CULL_FACE);let at=R.side===Pe;rt&&(at=!at),Dt(at),R.blending===mn&&R.transparent===!1?ft(xi):ft(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),o.setMask(R.colorWrite);let Tt=R.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),F(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(R){I!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),I=R)}function A(R){R!==hc?(Pt(n.CULL_FACE),R!==X&&(R===Va?n.cullFace(n.BACK):R===dc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),X=R}function b(R){R!==P&&(q&&n.lineWidth(R),P=R)}function F(R,rt,at){R?(Pt(n.POLYGON_OFFSET_FILL),(D!==rt||$!==at)&&(n.polygonOffset(rt,at),D=rt,$=at)):St(n.POLYGON_OFFSET_FILL)}function et(R){R?Pt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function tt(R){R===void 0&&(R=n.TEXTURE0+Z-1),K!==R&&(n.activeTexture(R),K=R)}function it(R,rt,at){at===void 0&&(K===null?at=n.TEXTURE0+Z-1:at=K);let Tt=lt[at];Tt===void 0&&(Tt={type:void 0,texture:void 0},lt[at]=Tt),(Tt.type!==R||Tt.texture!==rt)&&(K!==at&&(n.activeTexture(at),K=at),n.bindTexture(R,rt||Ct[R]),Tt.type=R,Tt.texture=rt)}function pt(){let R=lt[K];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ut(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ht(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ut(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Lt(R){ct.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),ct.copy(R))}function jt(R){yt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),yt.copy(R))}function re(R,rt){let at=d.get(rt);at===void 0&&(at=new WeakMap,d.set(rt,at));let Tt=at.get(R);Tt===void 0&&(Tt=n.getUniformBlockIndex(rt,R.name),at.set(R,Tt))}function Ot(R,rt){let Tt=d.get(rt).get(R);h.get(rt)!==Tt&&(n.uniformBlockBinding(rt,Tt,R.__bindingPointIndex),h.set(rt,Tt))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},K=null,lt={},m={},y=new WeakMap,g=[],f=null,p=!1,x=null,v=null,_=null,z=null,E=null,M=null,U=null,w=new Gt(0,0,0),T=0,k=!1,I=null,X=null,P=null,D=null,$=null,ct.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Pt,disable:St,bindFramebuffer:Wt,drawBuffers:N,useProgram:Me,setBlending:ft,setMaterial:ne,setFlipSided:Dt,setCullFace:A,setLineWidth:b,setPolygonOffset:F,setScissorTest:et,activeTexture:tt,bindTexture:it,unbindTexture:pt,compressedTexImage2D:ot,compressedTexImage3D:dt,texImage2D:vt,texImage3D:ut,updateUBOMapping:re,uniformBlockBinding:Ot,texStorage2D:Ht,texStorage3D:Et,texSubImage2D:Mt,texSubImage3D:Ut,compressedTexSubImage2D:Q,compressedTexSubImage3D:Xt,scissor:Lt,viewport:jt,reset:nt}}function Qp(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,b){return m?new OffscreenCanvas(A,b):ks("canvas")}function g(A,b,F,et){let tt=1;if((A.width>et||A.height>et)&&(tt=et/Math.max(A.width,A.height)),tt<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let it=b?Zr:Math.floor,pt=it(tt*A.width),ot=it(tt*A.height);d===void 0&&(d=y(pt,ot));let dt=F?y(pt,ot):d;return dt.width=pt,dt.height=ot,dt.getContext("2d").drawImage(A,0,0,pt,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+pt+"x"+ot+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function f(A){return Eo(A.width)&&Eo(A.height)}function p(A){return o?!1:A.wrapS!==qe||A.wrapT!==qe||A.minFilter!==oe&&A.minFilter!==Ee}function x(A,b){return A.generateMipmaps&&b&&A.minFilter!==oe&&A.minFilter!==Ee}function v(A){n.generateMipmap(A)}function _(A,b,F,et,tt=!1){if(o===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=b;if(b===n.RED&&(F===n.FLOAT&&(it=n.R32F),F===n.HALF_FLOAT&&(it=n.R16F),F===n.UNSIGNED_BYTE&&(it=n.R8)),b===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(it=n.R8UI),F===n.UNSIGNED_SHORT&&(it=n.R16UI),F===n.UNSIGNED_INT&&(it=n.R32UI),F===n.BYTE&&(it=n.R8I),F===n.SHORT&&(it=n.R16I),F===n.INT&&(it=n.R32I)),b===n.RG&&(F===n.FLOAT&&(it=n.RG32F),F===n.HALF_FLOAT&&(it=n.RG16F),F===n.UNSIGNED_BYTE&&(it=n.RG8)),b===n.RGBA){let pt=tt?Ts:qt.getTransfer(et);F===n.FLOAT&&(it=n.RGBA32F),F===n.HALF_FLOAT&&(it=n.RGBA16F),F===n.UNSIGNED_BYTE&&(it=pt===ee?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function z(A,b,F){return x(A,F)===!0||A.isFramebufferTexture&&A.minFilter!==oe&&A.minFilter!==Ee?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){return A===oe||A===qa||A===hr?n.NEAREST:n.LINEAR}function M(A){let b=A.target;b.removeEventListener("dispose",M),w(b),b.isVideoTexture&&h.delete(b)}function U(A){let b=A.target;b.removeEventListener("dispose",U),k(b)}function w(A){let b=i.get(A);if(b.__webglInit===void 0)return;let F=A.source,et=u.get(F);if(et){let tt=et[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(A),Object.keys(et).length===0&&u.delete(F)}i.remove(A)}function T(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let F=A.source,et=u.get(F);delete et[b.__cacheKey],a.memory.textures--}function k(A){let b=A.texture,F=i.get(A),et=i.get(b);if(et.__webglTexture!==void 0&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(F.__webglFramebuffer[tt]))for(let it=0;it<F.__webglFramebuffer[tt].length;it++)n.deleteFramebuffer(F.__webglFramebuffer[tt][it]);else n.deleteFramebuffer(F.__webglFramebuffer[tt]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[tt])}else{if(Array.isArray(F.__webglFramebuffer))for(let tt=0;tt<F.__webglFramebuffer.length;tt++)n.deleteFramebuffer(F.__webglFramebuffer[tt]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let tt=0;tt<F.__webglColorRenderbuffer.length;tt++)F.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[tt]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let tt=0,it=b.length;tt<it;tt++){let pt=i.get(b[tt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(b[tt])}i.remove(b),i.remove(A)}let I=0;function X(){I=0}function P(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function D(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let F=i.get(A);if(A.isVideoTexture&&ne(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let et=A.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(F,A,b);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+b)}function Z(A,b){let F=i.get(A);if(A.version>0&&F.__version!==A.version){ct(F,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+b)}function q(A,b){let F=i.get(A);if(A.version>0&&F.__version!==A.version){ct(F,A,b);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+b)}function W(A,b){let F=i.get(A);if(A.version>0&&F.__version!==A.version){yt(F,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+b)}let Y={[jr]:n.REPEAT,[qe]:n.CLAMP_TO_EDGE,[$r]:n.MIRRORED_REPEAT},K={[oe]:n.NEAREST,[qa]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Ee]:n.LINEAR,[Gc]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},lt={[nh]:n.NEVER,[ch]:n.ALWAYS,[sh]:n.LESS,[bl]:n.LEQUAL,[rh]:n.EQUAL,[lh]:n.GEQUAL,[ah]:n.GREATER,[oh]:n.NOTEQUAL};function j(A,b,F){if(F?(n.texParameteri(A,n.TEXTURE_WRAP_S,Y[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Y[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Y[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,K[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,K[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==qe||b.wrapT!==qe)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,E(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,E(b.minFilter)),b.minFilter!==oe&&b.minFilter!==Ee&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let et=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===oe||b.minFilter!==hr&&b.minFilter!==Bi||b.type===_i&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===Un&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function J(A,b){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));let et=b.source,tt=u.get(et);tt===void 0&&(tt={},u.set(et,tt));let it=D(b);if(it!==A.__cacheKey){tt[it]===void 0&&(tt[it]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),tt[it].usedTimes++;let pt=tt[A.__cacheKey];pt!==void 0&&(tt[A.__cacheKey].usedTimes--,pt.usedTimes===0&&T(b)),A.__cacheKey=it,A.__webglTexture=tt[it].texture}return F}function ct(A,b,F){let et=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=n.TEXTURE_3D);let tt=J(A,b),it=b.source;e.bindTexture(et,A.__webglTexture,n.TEXTURE0+F);let pt=i.get(it);if(it.version!==pt.__version||tt===!0){e.activeTexture(n.TEXTURE0+F);let ot=qt.getPrimaries(qt.workingColorSpace),dt=b.colorSpace===Re?null:qt.getPrimaries(b.colorSpace),Mt=b.colorSpace===Re||ot===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ut=p(b)&&f(b.image)===!1,Q=g(b.image,Ut,!1,s.maxTextureSize);Q=Dt(b,Q);let Xt=f(Q)||o,Ht=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),vt=_(b.internalFormat,Ht,Et,b.colorSpace,b.isVideoTexture);j(et,b,Xt);let ut,Lt=b.mipmaps,jt=o&&b.isVideoTexture!==!0&&vt!==xl,re=pt.__version===void 0||tt===!0,Ot=z(b,Q,Xt);if(b.isDepthTexture)vt=n.DEPTH_COMPONENT,o?b.type===_i?vt=n.DEPTH_COMPONENT32F:b.type===vi?vt=n.DEPTH_COMPONENT24:b.type===Ni?vt=n.DEPTH24_STENCIL8:vt=n.DEPTH_COMPONENT16:b.type===_i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Oi&&vt===n.DEPTH_COMPONENT&&b.type!==Ma&&b.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=vi,Et=r.convert(b.type)),b.format===xn&&vt===n.DEPTH_COMPONENT&&(vt=n.DEPTH_STENCIL,b.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Ni,Et=r.convert(b.type))),re&&(jt?e.texStorage2D(n.TEXTURE_2D,1,vt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,vt,Q.width,Q.height,0,Ht,Et,null));else if(b.isDataTexture)if(Lt.length>0&&Xt){jt&&re&&e.texStorage2D(n.TEXTURE_2D,Ot,vt,Lt[0].width,Lt[0].height);for(let nt=0,R=Lt.length;nt<R;nt++)ut=Lt[nt],jt?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,Ht,Et,ut.data):e.texImage2D(n.TEXTURE_2D,nt,vt,ut.width,ut.height,0,Ht,Et,ut.data);b.generateMipmaps=!1}else jt?(re&&e.texStorage2D(n.TEXTURE_2D,Ot,vt,Q.width,Q.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,Ht,Et,Q.data)):e.texImage2D(n.TEXTURE_2D,0,vt,Q.width,Q.height,0,Ht,Et,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){jt&&re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,vt,Lt[0].width,Lt[0].height,Q.depth);for(let nt=0,R=Lt.length;nt<R;nt++)ut=Lt[nt],b.format!==Ce?Ht!==null?jt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,Q.depth,Ht,ut.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,vt,ut.width,ut.height,Q.depth,0,ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,Q.depth,Ht,Et,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,vt,ut.width,ut.height,Q.depth,0,Ht,Et,ut.data)}else{jt&&re&&e.texStorage2D(n.TEXTURE_2D,Ot,vt,Lt[0].width,Lt[0].height);for(let nt=0,R=Lt.length;nt<R;nt++)ut=Lt[nt],b.format!==Ce?Ht!==null?jt?e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,Ht,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,vt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,Ht,Et,ut.data):e.texImage2D(n.TEXTURE_2D,nt,vt,ut.width,ut.height,0,Ht,Et,ut.data)}else if(b.isDataArrayTexture)jt?(re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,vt,Q.width,Q.height,Q.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Ht,Et,Q.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,Q.width,Q.height,Q.depth,0,Ht,Et,Q.data);else if(b.isData3DTexture)jt?(re&&e.texStorage3D(n.TEXTURE_3D,Ot,vt,Q.width,Q.height,Q.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Ht,Et,Q.data)):e.texImage3D(n.TEXTURE_3D,0,vt,Q.width,Q.height,Q.depth,0,Ht,Et,Q.data);else if(b.isFramebufferTexture){if(re)if(jt)e.texStorage2D(n.TEXTURE_2D,Ot,vt,Q.width,Q.height);else{let nt=Q.width,R=Q.height;for(let rt=0;rt<Ot;rt++)e.texImage2D(n.TEXTURE_2D,rt,vt,nt,R,0,Ht,Et,null),nt>>=1,R>>=1}}else if(Lt.length>0&&Xt){jt&&re&&e.texStorage2D(n.TEXTURE_2D,Ot,vt,Lt[0].width,Lt[0].height);for(let nt=0,R=Lt.length;nt<R;nt++)ut=Lt[nt],jt?e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Ht,Et,ut):e.texImage2D(n.TEXTURE_2D,nt,vt,Ht,Et,ut);b.generateMipmaps=!1}else jt?(re&&e.texStorage2D(n.TEXTURE_2D,Ot,vt,Q.width,Q.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,Et,Q)):e.texImage2D(n.TEXTURE_2D,0,vt,Ht,Et,Q);x(b,Xt)&&v(et),pt.__version=it.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function yt(A,b,F){if(b.image.length!==6)return;let et=J(A,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+F);let it=i.get(tt);if(tt.version!==it.__version||et===!0){e.activeTexture(n.TEXTURE0+F);let pt=qt.getPrimaries(qt.workingColorSpace),ot=b.colorSpace===Re?null:qt.getPrimaries(b.colorSpace),dt=b.colorSpace===Re||pt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ut=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let nt=0;nt<6;nt++)!Mt&&!Ut?Q[nt]=g(b.image[nt],!1,!0,s.maxCubemapSize):Q[nt]=Ut?b.image[nt].image:b.image[nt],Q[nt]=Dt(b,Q[nt]);let Xt=Q[0],Ht=f(Xt)||o,Et=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),ut=_(b.internalFormat,Et,vt,b.colorSpace),Lt=o&&b.isVideoTexture!==!0,jt=it.__version===void 0||et===!0,re=z(b,Xt,Ht);j(n.TEXTURE_CUBE_MAP,b,Ht);let Ot;if(Mt){Lt&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,ut,Xt.width,Xt.height);for(let nt=0;nt<6;nt++){Ot=Q[nt].mipmaps;for(let R=0;R<Ot.length;R++){let rt=Ot[R];b.format!==Ce?Et!==null?Lt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,0,0,rt.width,rt.height,Et,rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,ut,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,0,0,rt.width,rt.height,Et,vt,rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,ut,rt.width,rt.height,0,Et,vt,rt.data)}}}else{Ot=b.mipmaps,Lt&&jt&&(Ot.length>0&&re++,e.texStorage2D(n.TEXTURE_CUBE_MAP,re,ut,Q[0].width,Q[0].height));for(let nt=0;nt<6;nt++)if(Ut){Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Q[nt].width,Q[nt].height,Et,vt,Q[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ut,Q[nt].width,Q[nt].height,0,Et,vt,Q[nt].data);for(let R=0;R<Ot.length;R++){let at=Ot[R].image[nt].image;Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,0,0,at.width,at.height,Et,vt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,ut,at.width,at.height,0,Et,vt,at.data)}}else{Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et,vt,Q[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ut,Et,vt,Q[nt]);for(let R=0;R<Ot.length;R++){let rt=Ot[R];Lt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,0,0,Et,vt,rt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,ut,Et,vt,rt.image[nt])}}}x(b,Ht)&&v(n.TEXTURE_CUBE_MAP),it.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function gt(A,b,F,et,tt,it){let pt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),dt=_(F.internalFormat,pt,ot,F.colorSpace);if(!i.get(b).__hasExternalTextures){let Ut=Math.max(1,b.width>>it),Q=Math.max(1,b.height>>it);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,it,dt,Ut,Q,b.depth,0,pt,ot,null):e.texImage2D(tt,it,dt,Ut,Q,0,pt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ft(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,tt,i.get(F).__webglTexture,0,zt(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,tt,i.get(F).__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(A,b,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let et=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(F||ft(b)){let tt=b.depthTexture;tt&&tt.isDepthTexture&&(tt.type===_i?et=n.DEPTH_COMPONENT32F:tt.type===vi&&(et=n.DEPTH_COMPONENT24));let it=zt(b);ft(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,et,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,it,et,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,et,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let et=zt(b);F&&ft(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,b.width,b.height):ft(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let et=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let tt=0;tt<et.length;tt++){let it=et[tt],pt=r.convert(it.format,it.colorSpace),ot=r.convert(it.type),dt=_(it.internalFormat,pt,ot,it.colorSpace),Mt=zt(b);F&&ft(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,dt,b.width,b.height):ft(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,dt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let et=i.get(b.depthTexture).__webglTexture,tt=zt(b);if(b.depthTexture.format===Oi)ft(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(b.depthTexture.format===xn)ft(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function St(A){let b=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,A)}else if(F){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]=n.createRenderbuffer(),Ct(b.__webglDepthbuffer[et],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Ct(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(A,b,F){let et=i.get(A);b!==void 0&&gt(et.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&St(A)}function N(A){let b=A.texture,F=i.get(A),et=i.get(b);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=b.version,a.memory.textures++);let tt=A.isWebGLCubeRenderTarget===!0,it=A.isWebGLMultipleRenderTargets===!0,pt=f(A)||o;if(tt){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(o&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let dt=0;dt<b.mipmaps.length;dt++)F.__webglFramebuffer[ot][dt]=n.createFramebuffer()}else F.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)F.__webglFramebuffer[ot]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(it)if(s.drawBuffers){let ot=A.texture;for(let dt=0,Mt=ot.length;dt<Mt;dt++){let Ut=i.get(ot[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ft(A)===!1){let ot=it?b:[b];F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let Mt=ot[dt];F.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);let Ut=r.convert(Mt.format,Mt.colorSpace),Q=r.convert(Mt.type),Xt=_(Mt.internalFormat,Ut,Q,Mt.colorSpace,A.isXRRenderTarget===!0),Ht=zt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Xt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),j(n.TEXTURE_CUBE_MAP,b,pt);for(let ot=0;ot<6;ot++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)gt(F.__webglFramebuffer[ot][dt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else gt(F.__webglFramebuffer[ot],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);x(b,pt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let ot=A.texture;for(let dt=0,Mt=ot.length;dt<Mt;dt++){let Ut=ot[dt],Q=i.get(Ut);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),j(n.TEXTURE_2D,Ut,pt),gt(F.__webglFramebuffer,A,Ut,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),x(Ut,pt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?ot=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,et.__webglTexture),j(ot,b,pt),o&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)gt(F.__webglFramebuffer[dt],A,b,n.COLOR_ATTACHMENT0,ot,dt);else gt(F.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ot,0);x(b,pt)&&v(ot),e.unbindTexture()}A.depthBuffer&&St(A)}function Me(A){let b=f(A)||o,F=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let et=0,tt=F.length;et<tt;et++){let it=F[et];if(x(it,b)){let pt=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ot=i.get(it).__webglTexture;e.bindTexture(pt,ot),v(pt),e.unbindTexture()}}}function xt(A){if(o&&A.samples>0&&ft(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],F=A.width,et=A.height,tt=n.COLOR_BUFFER_BIT,it=[],pt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(A),dt=A.isWebGLMultipleRenderTargets===!0;if(dt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){it.push(n.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&it.push(pt);let Ut=ot.__ignoreDepthValues!==void 0?ot.__ignoreDepthValues:!1;if(Ut===!1&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),dt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[Mt]),Ut===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pt])),dt){let Q=i.get(b[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,F,et,0,0,F,et,tt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[Mt]);let Ut=i.get(b[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}}function zt(A){return Math.min(s.maxSamples,A.samples)}function ft(A){let b=i.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ne(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Dt(A,b){let F=A.colorSpace,et=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Xr||F!==di&&F!==Re&&(qt.getTransfer(F)===ee?o===!1?t.has("EXT_sRGB")===!0&&et===Ce?(A.format=Xr,A.minFilter=Ee,A.generateMipmaps=!1):b=Cs.sRGBToLinear(b):(et!==Ce||tt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}this.allocateTextureUnit=P,this.resetTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Wt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ft}function tm(n,t,e){let i=e.isWebGL2;function s(r,a=Re){let o,c=qt.getTransfer(a);if(r===bi)return n.UNSIGNED_BYTE;if(r===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(r===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===jc)return n.BYTE;if(r===$c)return n.SHORT;if(r===Ma)return n.UNSIGNED_SHORT;if(r===pl)return n.INT;if(r===vi)return n.UNSIGNED_INT;if(r===_i)return n.FLOAT;if(r===Un)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Xc)return n.ALPHA;if(r===Ce)return n.RGBA;if(r===qc)return n.LUMINANCE;if(r===Zc)return n.LUMINANCE_ALPHA;if(r===Oi)return n.DEPTH_COMPONENT;if(r===xn)return n.DEPTH_STENCIL;if(r===Xr)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Kc)return n.RED;if(r===yl)return n.RED_INTEGER;if(r===Yc)return n.RG;if(r===vl)return n.RG_INTEGER;if(r===_l)return n.RGBA_INTEGER;if(r===dr||r===ur||r===fr||r===pr)if(c===ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===dr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===dr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ur)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Za||r===Ka||r===Ya||r===Ja)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Za)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ka)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ya)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ja)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Qa||r===to)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Qa)return c===ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===to)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===eo||r===io||r===no||r===so||r===ro||r===ao||r===oo||r===lo||r===co||r===ho||r===uo||r===fo||r===po||r===mo)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===eo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===io)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===no)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===so)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ro)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ao)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===oo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===co)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ho)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===uo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===po)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mo)return c===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===mr||r===go||r===yo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===mr)return c===ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===go)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jc||r===vo||r===_o||r===xo)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===mr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===vo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_o)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ni?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ca=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,i),p=this._getHandJoint(l,g);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,y=.005;l.inputState.pinching&&u>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ha=class extends Si{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,y=null,g=e.getContextAttributes(),f=null,p=null,x=[],v=[],_=new Vt,z=null,E=new Ne;E.layers.enable(1),E.viewport=new he;let M=new Ne;M.layers.enable(2),M.viewport=new he;let U=[E,M],w=new ca;w.layers.enable(1),w.layers.enable(2);let T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=x[j];return J===void 0&&(J=new Dn,x[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=x[j];return J===void 0&&(J=new Dn,x[j]=J),J.getGripSpace()},this.getHand=function(j){let J=x[j];return J===void 0&&(J=new Dn,x[j]=J),J.getHandSpace()};function I(j){let J=v.indexOf(j.inputSource);if(J===-1)return;let ct=x[J];ct!==void 0&&(ct.update(j.inputSource,j.frame,l||a),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",P);for(let j=0;j<x.length;j++){let J=v[j];J!==null&&(v[j]=null,x[j].disconnect(J))}T=null,k=null,t.setRenderTarget(f),m=null,u=null,d=null,s=null,p=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(z),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",X),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new Ze(m.framebufferWidth,m.framebufferHeight,{format:Ce,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,ct=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?xn:Oi,ct=g.stencil?Ni:vi);let gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new Ze(u.textureWidth,u.textureHeight,{format:Ce,type:bi,depthTexture:new Vs(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Ct=t.properties.get(p);Ct.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(j){for(let J=0;J<j.removed.length;J++){let ct=j.removed[J],yt=v.indexOf(ct);yt>=0&&(v[yt]=null,x[yt].disconnect(ct))}for(let J=0;J<j.added.length;J++){let ct=j.added[J],yt=v.indexOf(ct);if(yt===-1){for(let Ct=0;Ct<x.length;Ct++)if(Ct>=v.length){v.push(ct),yt=Ct;break}else if(v[Ct]===null){v[Ct]=ct,yt=Ct;break}if(yt===-1)break}let gt=x[yt];gt&&gt.connect(ct)}}let D=new H,$=new H;function Z(j,J,ct){D.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(ct.matrixWorld);let yt=D.distanceTo($),gt=J.projectionMatrix.elements,Ct=ct.projectionMatrix.elements,Pt=gt[14]/(gt[10]-1),St=gt[14]/(gt[10]+1),Wt=(gt[9]+1)/gt[5],N=(gt[9]-1)/gt[5],Me=(gt[8]-1)/gt[0],xt=(Ct[8]+1)/Ct[0],zt=Pt*Me,ft=Pt*xt,ne=yt/(-Me+xt),Dt=ne*-Me;J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Dt),j.translateZ(ne),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let A=Pt+ne,b=St+ne,F=zt-Dt,et=ft+(yt-Dt),tt=Wt*St/b*A,it=N*St/b*A;j.projectionMatrix.makePerspective(F,et,tt,it,A,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function q(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;w.near=M.near=E.near=j.near,w.far=M.far=E.far=j.far,(T!==w.near||k!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,k=w.far);let J=j.parent,ct=w.cameras;q(w,J);for(let yt=0;yt<ct.length;yt++)q(ct[yt],J);ct.length===2?Z(w,E,M):w.projectionMatrix.copy(E.projectionMatrix),W(j,w,J)};function W(j,J,ct){ct===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)};let Y=null;function K(j,J){if(h=J.getViewerPose(l||a),y=J,h!==null){let ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(p,m.framebuffer),t.setRenderTarget(p));let yt=!1;ct.length!==w.cameras.length&&(w.cameras.length=0,yt=!0);for(let gt=0;gt<ct.length;gt++){let Ct=ct[gt],Pt=null;if(m!==null)Pt=m.getViewport(Ct);else{let Wt=d.getViewSubImage(u,Ct);Pt=Wt.viewport,gt===0&&(t.setRenderTargetTextures(p,Wt.colorTexture,u.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(p))}let St=U[gt];St===void 0&&(St=new Ne,St.layers.enable(gt),St.viewport=new he,U[gt]=St),St.matrix.fromArray(Ct.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Ct.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),gt===0&&(w.matrix.copy(St.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),yt===!0&&w.cameras.push(St)}}for(let ct=0;ct<x.length;ct++){let yt=v[ct],gt=x[ct];yt!==null&&gt!==void 0&&gt.update(yt,J,l||a)}Y&&Y(j,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),y=null}let lt=new Al;lt.setAnimationLoop(K),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}};function im(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Tl(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,_)):p.isMeshMatcapMaterial?(r(f,p),y(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),g(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,x,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Pe&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Pe&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let x=t.get(p).envMap;if(x&&(f.envMap.value=x,f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,f.lightMapTransform)}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,x,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*x,f.scale.value=v*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),t.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,x){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,p){p.matcap&&(f.matcap.value=p.matcap)}function g(f,p){let x=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nm(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,v){let _=v.program;i.uniformBlockBinding(x,_)}function l(x,v){let _=s[x.id];_===void 0&&(y(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",f));let z=v.program;i.updateUBOMapping(x,z);let E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function h(x){let v=d();x.__bindingPointIndex=v;let _=n.createBuffer(),z=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],_=x.uniforms,z=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,M=_.length;E<M;E++){let U=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,T=U.length;w<T;w++){let k=U[w];if(m(k,E,w,z)===!0){let I=k.__offset,X=Array.isArray(k.value)?k.value:[k.value],P=0;for(let D=0;D<X.length;D++){let $=X[D],Z=g($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,I+P,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,P),P+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,v,_,z){let E=x.value,M=v+"_"+_;if(z[M]===void 0)return typeof E=="number"||typeof E=="boolean"?z[M]=E:z[M]=E.clone(),!0;{let U=z[M];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return z[M]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function y(x){let v=x.uniforms,_=0,z=16;for(let M=0,U=v.length;M<U;M++){let w=Array.isArray(v[M])?v[M]:[v[M]];for(let T=0,k=w.length;T<k;T++){let I=w[T],X=Array.isArray(I.value)?I.value:[I.value];for(let P=0,D=X.length;P<D;P++){let $=X[P],Z=g($),q=_%z;q!==0&&z-q<Z.boundary&&(_+=z-q),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Z.storage}}}let E=_%z;return E>0&&(_+=z-E),x.__size=_,x.__cache={},this}function g(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function f(x){let v=x.target;v.removeEventListener("dispose",f);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Bn=class{constructor(t={}){let{canvas:e=dh(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,p=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this._useLegacyLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,_=!1,z=0,E=0,M=null,U=-1,w=null,T=new he,k=new he,I=null,X=new Gt(0),P=0,D=e.width,$=e.height,Z=1,q=null,W=null,Y=new he(0,0,D,$),K=new he(0,0,D,$),lt=!1,j=new Bs,J=!1,ct=!1,yt=null,gt=new we,Ct=new Vt,Pt=new H,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return M===null?Z:1}let N=i;function Me(S,L){for(let B=0;B<S.length;B++){let V=S[B],O=e.getContext(V,L);if(O!==null)return O}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",rt,!1),N===null){let L=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&L.shift(),N=Me(L,S),N===null)throw Me(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let xt,zt,ft,ne,Dt,A,b,F,et,tt,it,pt,ot,dt,Mt,Ut,Q,Xt,Ht,Et,vt,ut,Lt,jt;function re(){xt=new bf(N),zt=new gf(N,xt,t),xt.init(zt),ut=new tm(N,xt,zt),ft=new Jp(N,xt,zt),ne=new Tf(N),Dt=new Bp,A=new Qp(N,xt,ft,Dt,zt,ut,ne),b=new vf(v),F=new wf(v),et=new Ph(N,zt),Lt=new pf(N,xt,et,zt),tt=new Mf(N,et,ne,Lt),it=new kf(N,tt,et,ne),Ht=new zf(N,zt,A),Ut=new yf(Dt),pt=new Fp(v,b,F,xt,zt,Lt,Ut),ot=new im(v,Dt),dt=new Vp,Mt=new qp(xt,zt),Xt=new ff(v,b,F,ft,it,u,c),Q=new Yp(v,it,zt),jt=new nm(N,ne,zt,ft),Et=new mf(N,xt,ne,zt),vt=new Sf(N,xt,ne,zt),ne.programs=pt.programs,v.capabilities=zt,v.extensions=xt,v.properties=Dt,v.renderLists=dt,v.shadowMap=Q,v.state=ft,v.info=ne}re();let Ot=new ha(v,N);this.xr=Ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(D,$,!1))},this.getSize=function(S){return S.set(D,$)},this.setSize=function(S,L,B=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,$=L,e.width=Math.floor(S*Z),e.height=Math.floor(L*Z),B===!0&&(e.style.width=S+"px",e.style.height=L+"px"),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(D*Z,$*Z).floor()},this.setDrawingBufferSize=function(S,L,B){D=S,$=L,Z=B,e.width=Math.floor(S*B),e.height=Math.floor(L*B),this.setViewport(0,0,S,L)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(Y)},this.setViewport=function(S,L,B,V){S.isVector4?Y.set(S.x,S.y,S.z,S.w):Y.set(S,L,B,V),ft.viewport(T.copy(Y).multiplyScalar(Z).floor())},this.getScissor=function(S){return S.copy(K)},this.setScissor=function(S,L,B,V){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,L,B,V),ft.scissor(k.copy(K).multiplyScalar(Z).floor())},this.getScissorTest=function(){return lt},this.setScissorTest=function(S){ft.setScissorTest(lt=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){W=S},this.getClearColor=function(S){return S.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(S=!0,L=!0,B=!0){let V=0;if(S){let O=!1;if(M!==null){let ht=M.texture.format;O=ht===_l||ht===vl||ht===yl}if(O){let ht=M.texture.type,mt=ht===bi||ht===vi||ht===Ma||ht===Ni||ht===ml||ht===gl,bt=Xt.getClearColor(),At=Xt.getClearAlpha(),Nt=bt.r,kt=bt.g,Rt=bt.b;mt?(m[0]=Nt,m[1]=kt,m[2]=Rt,m[3]=At,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=Nt,y[1]=kt,y[2]=Rt,y[3]=At,N.clearBufferiv(N.COLOR,0,y))}else V|=N.COLOR_BUFFER_BIT}L&&(V|=N.DEPTH_BUFFER_BIT),B&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),dt.dispose(),Mt.dispose(),Dt.dispose(),b.dispose(),F.dispose(),it.dispose(),Lt.dispose(),jt.dispose(),pt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Se),Ot.removeEventListener("sessionend",te),yt&&(yt.dispose(),yt=null),Te.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let S=ne.autoReset,L=Q.enabled,B=Q.autoUpdate,V=Q.needsUpdate,O=Q.type;re(),ne.autoReset=S,Q.enabled=L,Q.autoUpdate=B,Q.needsUpdate=V,Q.type=O}function rt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let L=S.target;L.removeEventListener("dispose",at),Tt(L)}function Tt(S){wt(S),Dt.remove(S)}function wt(S){let L=Dt.get(S).programs;L!==void 0&&(L.forEach(function(B){pt.releaseProgram(B)}),S.isShaderMaterial&&pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,B,V,O,ht){L===null&&(L=St);let mt=O.isMesh&&O.matrixWorld.determinant()<0,bt=ac(S,L,B,V,O);ft.setMaterial(V,mt);let At=B.index,Nt=1;if(V.wireframe===!0){if(At=tt.getWireframeAttribute(B),At===void 0)return;Nt=2}let kt=B.drawRange,Rt=B.attributes.position,le=kt.start*Nt,Ie=(kt.start+kt.count)*Nt;ht!==null&&(le=Math.max(le,ht.start*Nt),Ie=Math.min(Ie,(ht.start+ht.count)*Nt)),At!==null?(le=Math.max(le,0),Ie=Math.min(Ie,At.count)):Rt!=null&&(le=Math.max(le,0),Ie=Math.min(Ie,Rt.count));let pe=Ie-le;if(pe<0||pe===1/0)return;Lt.setup(O,V,bt,B,At);let ei,se=Et;if(At!==null&&(ei=et.get(At),se=vt,se.setIndex(ei)),O.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*Wt()),se.setMode(N.LINES)):se.setMode(N.TRIANGLES);else if(O.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),ft.setLineWidth(Ft*Wt()),O.isLineSegments?se.setMode(N.LINES):O.isLineLoop?se.setMode(N.LINE_LOOP):se.setMode(N.LINE_STRIP)}else O.isPoints?se.setMode(N.POINTS):O.isSprite&&se.setMode(N.TRIANGLES);if(O.isBatchedMesh)se.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)se.renderInstances(le,pe,O.count);else if(B.isInstancedBufferGeometry){let Ft=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ar=Math.min(B.instanceCount,Ft);se.renderInstances(le,pe,ar)}else se.render(le,pe)};function Jt(S,L,B){S.transparent===!0&&S.side===Xe&&S.forceSinglePass===!1?(S.side=Pe,S.needsUpdate=!0,Jn(S,L,B),S.side=Mi,S.needsUpdate=!0,Jn(S,L,B),S.side=Xe):Jn(S,L,B)}this.compile=function(S,L,B=null){B===null&&(B=S),f=Mt.get(B),f.init(),x.push(f),B.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==B&&S.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights(v._useLegacyLights);let V=new Set;return S.traverse(function(O){let ht=O.material;if(ht)if(Array.isArray(ht))for(let mt=0;mt<ht.length;mt++){let bt=ht[mt];Jt(bt,B,O),V.add(bt)}else Jt(ht,B,O),V.add(ht)}),x.pop(),f=null,V},this.compileAsync=function(S,L,B=null){let V=this.compile(S,L,B);return new Promise(O=>{function ht(){if(V.forEach(function(mt){Dt.get(mt).currentProgram.isReady()&&V.delete(mt)}),V.size===0){O(S);return}setTimeout(ht,10)}xt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Qt=null;function fe(S){Qt&&Qt(S)}function Se(){Te.stop()}function te(){Te.start()}let Te=new Al;Te.setAnimationLoop(fe),typeof self!="undefined"&&Te.setContext(self),this.setAnimationLoop=function(S){Qt=S,Ot.setAnimationLoop(S),S===null?Te.stop():Te.start()},Ot.addEventListener("sessionstart",Se),Ot.addEventListener("sessionend",te),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(L),L=Ot.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,L,M),f=Mt.get(S,x.length),f.init(),x.push(f),gt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),j.setFromProjectionMatrix(gt),ct=this.localClippingEnabled,J=Ut.init(this.clippingPlanes,ct),g=dt.get(S,p.length),g.init(),p.push(g),Qe(S,L,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(q,W),this.info.render.frame++,J===!0&&Ut.beginShadows();let B=f.state.shadowsArray;if(Q.render(B,S,L),J===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xt.render(g,S),f.setupLights(v._useLegacyLights),L.isArrayCamera){let V=L.cameras;for(let O=0,ht=V.length;O<ht;O++){let mt=V[O];Ua(g,S,mt,mt.viewport)}}else Ua(g,S,L);M!==null&&(A.updateMultisampleRenderTarget(M),A.updateRenderTargetMipmap(M)),S.isScene===!0&&S.onAfterRender(v,S,L),Lt.resetDefaultState(),U=-1,w=null,x.pop(),x.length>0?f=x[x.length-1]:f=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Qe(S,L,B,V){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){V&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(gt);let mt=it.update(S),bt=S.material;bt.visible&&g.push(S,mt,bt,B,Pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let mt=it.update(S),bt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Pt.copy(mt.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(gt)),Array.isArray(bt)){let At=mt.groups;for(let Nt=0,kt=At.length;Nt<kt;Nt++){let Rt=At[Nt],le=bt[Rt.materialIndex];le&&le.visible&&g.push(S,mt,le,B,Pt.z,Rt)}}else bt.visible&&g.push(S,mt,bt,B,Pt.z,null)}}let ht=S.children;for(let mt=0,bt=ht.length;mt<bt;mt++)Qe(ht[mt],L,B,V)}function Ua(S,L,B,V){let O=S.opaque,ht=S.transmissive,mt=S.transparent;f.setupLightsView(B),J===!0&&Ut.setGlobalState(v.clippingPlanes,B),ht.length>0&&rc(O,ht,L,B),V&&ft.viewport(T.copy(V)),O.length>0&&Yn(O,L,B),ht.length>0&&Yn(ht,L,B),mt.length>0&&Yn(mt,L,B),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function rc(S,L,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let ht=zt.isWebGL2;yt===null&&(yt=new Ze(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")?Un:bi,minFilter:Bi,samples:ht?4:0})),v.getDrawingBufferSize(Ct),ht?yt.setSize(Ct.x,Ct.y):yt.setSize(Zr(Ct.x),Zr(Ct.y));let mt=v.getRenderTarget();v.setRenderTarget(yt),v.getClearColor(X),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();let bt=v.toneMapping;v.toneMapping=wi,Yn(S,B,V),A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt);let At=!1;for(let Nt=0,kt=L.length;Nt<kt;Nt++){let Rt=L[Nt],le=Rt.object,Ie=Rt.geometry,pe=Rt.material,ei=Rt.group;if(pe.side===Xe&&le.layers.test(V.layers)){let se=pe.side;pe.side=Pe,pe.needsUpdate=!0,Na(le,B,V,Ie,pe,ei),pe.side=se,pe.needsUpdate=!0,At=!0}}At===!0&&(A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt)),v.setRenderTarget(mt),v.setClearColor(X,P),v.toneMapping=bt}function Yn(S,L,B){let V=L.isScene===!0?L.overrideMaterial:null;for(let O=0,ht=S.length;O<ht;O++){let mt=S[O],bt=mt.object,At=mt.geometry,Nt=V===null?mt.material:V,kt=mt.group;bt.layers.test(B.layers)&&Na(bt,L,B,At,Nt,kt)}}function Na(S,L,B,V,O,ht){S.onBeforeRender(v,L,B,V,O,ht),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(v,L,B,V,S,ht),O.transparent===!0&&O.side===Xe&&O.forceSinglePass===!1?(O.side=Pe,O.needsUpdate=!0,v.renderBufferDirect(B,L,V,O,S,ht),O.side=Mi,O.needsUpdate=!0,v.renderBufferDirect(B,L,V,O,S,ht),O.side=Xe):v.renderBufferDirect(B,L,V,O,S,ht),S.onAfterRender(v,L,B,V,O,ht)}function Jn(S,L,B){L.isScene!==!0&&(L=St);let V=Dt.get(S),O=f.state.lights,ht=f.state.shadowsArray,mt=O.state.version,bt=pt.getParameters(S,O.state,ht,L,B),At=pt.getProgramCacheKey(bt),Nt=V.programs;V.environment=S.isMeshStandardMaterial?L.environment:null,V.fog=L.fog,V.envMap=(S.isMeshStandardMaterial?F:b).get(S.envMap||V.environment),Nt===void 0&&(S.addEventListener("dispose",at),Nt=new Map,V.programs=Nt);let kt=Nt.get(At);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===mt)return Fa(S,bt),kt}else bt.uniforms=pt.getUniforms(S),S.onBuild(B,bt,v),S.onBeforeCompile(bt,v),kt=pt.acquireProgram(bt,At),Nt.set(At,kt),V.uniforms=bt.uniforms;let Rt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=Ut.uniform),Fa(S,bt),V.needsLights=lc(S),V.lightsStateVersion=mt,V.needsLights&&(Rt.ambientLightColor.value=O.state.ambient,Rt.lightProbe.value=O.state.probe,Rt.directionalLights.value=O.state.directional,Rt.directionalLightShadows.value=O.state.directionalShadow,Rt.spotLights.value=O.state.spot,Rt.spotLightShadows.value=O.state.spotShadow,Rt.rectAreaLights.value=O.state.rectArea,Rt.ltc_1.value=O.state.rectAreaLTC1,Rt.ltc_2.value=O.state.rectAreaLTC2,Rt.pointLights.value=O.state.point,Rt.pointLightShadows.value=O.state.pointShadow,Rt.hemisphereLights.value=O.state.hemi,Rt.directionalShadowMap.value=O.state.directionalShadowMap,Rt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Rt.spotShadowMap.value=O.state.spotShadowMap,Rt.spotLightMatrix.value=O.state.spotLightMatrix,Rt.spotLightMap.value=O.state.spotLightMap,Rt.pointShadowMap.value=O.state.pointShadowMap,Rt.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function Oa(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=yn.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Fa(S,L){let B=Dt.get(S);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function ac(S,L,B,V,O){L.isScene!==!0&&(L=St),A.resetTextureUnits();let ht=L.fog,mt=V.isMeshStandardMaterial?L.environment:null,bt=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:di,At=(V.isMeshStandardMaterial?F:b).get(V.envMap||mt),Nt=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,kt=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!B.morphAttributes.position,le=!!B.morphAttributes.normal,Ie=!!B.morphAttributes.color,pe=wi;V.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(pe=v.toneMapping);let ei=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=ei!==void 0?ei.length:0,Ft=Dt.get(V),ar=f.state.lights;if(J===!0&&(ct===!0||S!==w)){let Be=S===w&&V.id===U;Ut.setState(V,S,Be)}let ae=!1;V.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ar.state.version||Ft.outputColorSpace!==bt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||Ft.envMap!==At||V.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Ut.numPlanes||Ft.numIntersection!==Ut.numIntersection)||Ft.vertexAlphas!==Nt||Ft.vertexTangents!==kt||Ft.morphTargets!==Rt||Ft.morphNormals!==le||Ft.morphColors!==Ie||Ft.toneMapping!==pe||zt.isWebGL2===!0&&Ft.morphTargetsCount!==se)&&(ae=!0):(ae=!0,Ft.__version=V.version);let zi=Ft.currentProgram;ae===!0&&(zi=Jn(V,L,O));let Ba=!1,zn=!1,or=!1,ve=zi.getUniforms(),ki=Ft.uniforms;if(ft.useProgram(zi.program)&&(Ba=!0,zn=!0,or=!0),V.id!==U&&(U=V.id,zn=!0),Ba||w!==S){ve.setValue(N,"projectionMatrix",S.projectionMatrix),ve.setValue(N,"viewMatrix",S.matrixWorldInverse);let Be=ve.map.cameraPosition;Be!==void 0&&Be.setValue(N,Pt.setFromMatrixPosition(S.matrixWorld)),zt.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ve.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,zn=!0,or=!0)}if(O.isSkinnedMesh){ve.setOptional(N,O,"bindMatrix"),ve.setOptional(N,O,"bindMatrixInverse");let Be=O.skeleton;Be&&(zt.floatVertexTextures?(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(N,"boneTexture",Be.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(ve.setOptional(N,O,"batchingTexture"),ve.setValue(N,"batchingTexture",O._matricesTexture,A));let lr=B.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0&&zt.isWebGL2===!0)&&Ht.update(O,B,zi),(zn||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,ve.setValue(N,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ki.envMap.value=At,ki.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),zn&&(ve.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&oc(ki,or),ht&&V.fog===!0&&ot.refreshFogUniforms(ki,ht),ot.refreshMaterialUniforms(ki,V,Z,$,yt),yn.upload(N,Oa(Ft),ki,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yn.upload(N,Oa(Ft),ki,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ve.setValue(N,"center",O.center),ve.setValue(N,"modelViewMatrix",O.modelViewMatrix),ve.setValue(N,"normalMatrix",O.normalMatrix),ve.setValue(N,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Be=V.uniformsGroups;for(let cr=0,cc=Be.length;cr<cc;cr++)if(zt.isWebGL2){let Ha=Be[cr];jt.update(Ha,zi),jt.bind(Ha,zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zi}function oc(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function lc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(S,L,B){Dt.get(S.texture).__webglTexture=L,Dt.get(S.depthTexture).__webglTexture=B;let V=Dt.get(S);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,L){let B=Dt.get(S);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,B=0){M=S,z=L,E=B;let V=!0,O=null,ht=!1,mt=!1;if(S){let At=Dt.get(S);At.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(N.FRAMEBUFFER,null),V=!1):At.__webglFramebuffer===void 0?A.setupRenderTarget(S):At.__hasExternalTextures&&A.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);let kt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[L])?O=kt[L][B]:O=kt[L],ht=!0):zt.isWebGL2&&S.samples>0&&A.useMultisampledRTT(S)===!1?O=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[B]:O=kt,T.copy(S.viewport),k.copy(S.scissor),I=S.scissorTest}else T.copy(Y).multiplyScalar(Z).floor(),k.copy(K).multiplyScalar(Z).floor(),I=lt;if(ft.bindFramebuffer(N.FRAMEBUFFER,O)&&zt.drawBuffers&&V&&ft.drawBuffers(S,O),ft.viewport(T),ft.scissor(k),ft.setScissorTest(I),ht){let At=Dt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,At.__webglTexture,B)}else if(mt){let At=Dt.get(S.texture),Nt=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,B||0,Nt)}U=-1},this.readRenderTargetPixels=function(S,L,B,V,O,ht,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){ft.bindFramebuffer(N.FRAMEBUFFER,bt);try{let At=S.texture,Nt=At.format,kt=At.type;if(Nt!==Ce&&ut.convert(Nt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Rt=kt===Un&&(xt.has("EXT_color_buffer_half_float")||zt.isWebGL2&&xt.has("EXT_color_buffer_float"));if(kt!==bi&&ut.convert(kt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(kt===_i&&(zt.isWebGL2||xt.has("OES_texture_float")||xt.has("WEBGL_color_buffer_float")))&&!Rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-V&&B>=0&&B<=S.height-O&&N.readPixels(L,B,V,O,ut.convert(Nt),ut.convert(kt),ht)}finally{let At=M!==null?Dt.get(M).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.copyFramebufferToTexture=function(S,L,B=0){let V=Math.pow(2,-B),O=Math.floor(L.image.width*V),ht=Math.floor(L.image.height*V);A.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,S.x,S.y,O,ht),ft.unbindTexture()},this.copyTextureToTexture=function(S,L,B,V=0){let O=L.image.width,ht=L.image.height,mt=ut.convert(B.format),bt=ut.convert(B.type);A.setTexture2D(B,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment),L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,S.x,S.y,O,ht,mt,bt,L.image.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,S.x,S.y,L.mipmaps[0].width,L.mipmaps[0].height,mt,L.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,V,S.x,S.y,mt,bt,L.image),V===0&&B.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(S,L,B,V,O=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ht=S.max.x-S.min.x+1,mt=S.max.y-S.min.y+1,bt=S.max.z-S.min.z+1,At=ut.convert(V.format),Nt=ut.convert(V.type),kt;if(V.isData3DTexture)A.setTexture3D(V,0),kt=N.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)A.setTexture2DArray(V,0),kt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let Rt=N.getParameter(N.UNPACK_ROW_LENGTH),le=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ie=N.getParameter(N.UNPACK_SKIP_PIXELS),pe=N.getParameter(N.UNPACK_SKIP_ROWS),ei=N.getParameter(N.UNPACK_SKIP_IMAGES),se=B.isCompressedTexture?B.mipmaps[O]:B.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),B.isDataTexture||B.isData3DTexture?N.texSubImage3D(kt,O,L.x,L.y,L.z,ht,mt,bt,At,Nt,se.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(kt,O,L.x,L.y,L.z,ht,mt,bt,At,se.data)):N.texSubImage3D(kt,O,L.x,L.y,L.z,ht,mt,bt,At,Nt,se),N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),N.pixelStorei(N.UNPACK_SKIP_ROWS,pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ei),O===0&&V.generateMipmaps&&N.generateMipmap(kt),ft.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){z=0,E=0,M=null,ft.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sa?"display-p3":"srgb",e.unpackColorSpace=qt.workingColorSpace===Gs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ye?Fi:wl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Fi?ye:di}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},da=class extends Bn{};da.prototype.isWebGL1Renderer=!0;var Hn=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Vn=class extends Le{constructor(t=null,e=1,i=1,s,r,a,o,c,l=oe,h=oe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};function ws(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends Mn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wo,endingEnd:wo}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bo:r=t,o=2*e-i;break;case Mo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bo:a=t,c=2*i-e;break;case Mo:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,y=(i-e)/(s-e),g=y*y,f=g*y,p=-u*f+2*u*g-u*y,x=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*y+1,v=(-1-m)*f+(1.5+m)*g+.5*y,_=m*f-m*g;for(let z=0;z!==o;++z)r[z]=p*a[h+z]+x*a[l+z]+v*a[c+z]+_*a[d+z];return r}},fa=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},pa=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Ss:e=this.InterpolantFactoryMethodLinear;break;case gr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return gr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&sm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,m=d+i;for(let y=0;y!==i;++y){let g=e[d+y];if(g!==e[u+y]||g!==e[m+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Ss;var Wi=class extends Ye{};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ms;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Ye{};ma.prototype.ValueTypeName="color";var ga=class extends Ye{};ga.prototype.ValueTypeName="number";var ya=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ti.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wn=class extends Ye{InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.DefaultInterpolation=Ss;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Ye{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ms;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Ye{};va.prototype.ValueTypeName="vector";var _a=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],y=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null}}},rm=new _a,xa=class{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa="\\[\\]\\.:\\/",am=new RegExp("["+Aa+"]","g"),Ea="[^"+Aa+"]",om="[^"+Aa.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",Ea),cm=/(WCOD+)?/.source.replace("WCOD",om),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ea),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ea),um=new RegExp("^"+lm+cm+hm+dm+"$"),fm=["material","materials","bones","map"],wa=class{constructor(t,e,i){let s=i||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=wa;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);typeof CanvasRenderingContext2D!="undefined"&&!CanvasRenderingContext2D.prototype.roundRect&&(CanvasRenderingContext2D.prototype.roundRect=function(n,t,e,i,s){s=Math.max(0,Math.min(typeof s=="number"?s:0,e/2,i/2)),this.moveTo(n+s,t),this.arcTo(n+e,t,n+e,t+i,s),this.arcTo(n+e,t+i,n,t+i,s),this.arcTo(n,t+i,n,t,s),this.arcTo(n,t,n+e,t,s),this.closePath()});var $s=64,mm=42,Xs=class{constructor(t,e,i){this.data=i;let s=i.provinces.length;this.N=s,this.renderer=new Bn({canvas:t,antialias:!1,alpha:!1,preserveDrawingBuffer:!1}),this.renderer.setClearColor(0,1),this.lc=e,this.ctx=e.getContext("2d");let[r,a,o,c]=i.bounds;this.bounds={X0:r,Y0:a,X1:o,Y1:c};let l=new ui;l.setAttribute("position",new be(i.pos,2,!0)),l.setAttribute("pid",new be(i.pid,1,!1)),l.setIndex(new be(i.idx,1)),l.boundingSphere=new Vi(new H(.5,.5,0),1),this.idMat=new Ve({uniforms:{bmin:{value:new Vt(r,a)},bmax:{value:new Vt(o,c)}},vertexShader:`
        attribute float pid; uniform vec2 bmin, bmax; varying float vId;
        void main(){ vec2 p = mix(bmin, bmax, position.xy); vId = pid + 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0); }`,fragmentShader:`
        varying float vId;
        void main(){ float id = floor(vId + 0.5); gl_FragColor = vec4(mod(id, 256.0) / 255.0, floor(id / 256.0) / 255.0, 0.0, 1.0); }`,side:Xe}),this.idScene=new Hn,this.idMesh=new Oe(l,this.idMat),this.idMesh.frustumCulled=!1,this.idScene.add(this.idMesh),this.camera=new Fn(-1,1,1,-1,-10,10);let h=Math.ceil(s/$s);this.ownerData=new Uint8Array($s*h*4),this.ownerTex=new Vn(this.ownerData,$s,h,Ce),this.ownerTex.magFilter=this.ownerTex.minFilter=oe,this.colorData=new Uint8Array(1024*4),this.colorTex=new Vn(this.colorData,1024,1,Ce),this.colorTex.magFilter=this.colorTex.minFilter=oe,this.terrain=new Le,this.terrain.colorSpace=Re;let d=this.renderer.capabilities;if(this.terrain.generateMipmaps=d.isWebGL2,this.terrain.minFilter=d.isWebGL2?Bi:Ee,this.terrain.magFilter=Ee,this.terrain.anisotropy=Math.min(4,d.getMaxAnisotropy()),i.tex){let u=new Image;u.onload=()=>{this.terrain.image=u,this.terrain.needsUpdate=!0,this.compMat.uniforms.texReady.value=1,this.dirty=!0,this.onTexture&&this.onTexture()},u.src=i.tex}this.compMat=new Ve({uniforms:{tId:{value:null},tOwner:{value:this.ownerTex},tColor:{value:this.colorTex},tTex:{value:this.terrain},texel:{value:new Vt(1,1)},ow:{value:new Vt($s,h)},view:{value:new he(0,0,1,1)},world:{value:new Vt(o-r,c-a)},provAlpha:{value:.3},dpr:{value:1},sel:{value:0},time:{value:0},fillA:{value:.45},inactive:{value:1023},texReady:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Oe(new On(2,2),this.compMat),this.quad.frustumCulled=!1,this.compScene=new Hn,this.compScene.add(this.quad),this.target=null,this.cx=(r+o)/2,this.cy=(a+c)/2,this.zoom=1,this.dirty=!0,this.sel=-1,this.labels=[],this.badges=[],this.places=[],this.active=null,this.mapMode="pol",this.routes=[],this.battles=[],this.roads=null,this.hits=[],this.anim=0,this.odirty=!1,this.areas=this.computeAreas(),this.resize()}computeAreas(){let{pos:t,pid:e,idx:i}=this.data,s=new Float64Array(this.N),{X0:r,Y0:a,X1:o,Y1:c}=this.bounds,l=(o-r)/65535,h=(c-a)/65535;for(let d=0;d<i.length;d+=3){let u=i[d],m=i[d+1],y=i[d+2],g=t[2*u]*l,f=t[2*u+1]*h,p=t[2*m]*l,x=t[2*m+1]*h,v=t[2*y]*l,_=t[2*y+1]*h;s[e[u]]+=Math.abs((p-g)*(_-f)-(v-g)*(x-f))*.5}return s}setColors(t){t.forEach((e,i)=>{let s=parseInt(e.slice(1),16);this.colorData.set([s>>16&255,s>>8&255,s&255,255],i*4)}),this.colorTex.needsUpdate=!0,this.dirty=!0}setInactive(t){this.compMat.uniforms.inactive.value=t,this.dirty=!0}setMode(t){this.mapMode=t,this.compMat.uniforms.fillA.value=t==="ter"?0:.45,this.dirty=!0}setOwners(t,e){for(let i=0;i<this.N;i++){let s=t[i];this.ownerData[i*4]=s&255,this.ownerData[i*4+1]=s>>8,this.ownerData[i*4+2]=e?e[i]:0,this.ownerData[i*4+3]=128}this.ownerTex.needsUpdate=!0,this.dirty=!0}resize(){let t=this.lc.clientWidth||window.innerWidth,e=this.lc.clientHeight||window.innerHeight;this.dpr=Math.min(window.devicePixelRatio||1,2),this.w=t,this.h=e,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,e,!1),this.lc.width=Math.round(t*this.dpr),this.lc.height=Math.round(e*this.dpr);let i=Math.round(t*this.dpr),s=Math.round(e*this.dpr);this.target&&this.target.dispose(),this.target=new Ze(i,s,{minFilter:oe,magFilter:oe,depthBuffer:!1}),this.compMat.uniforms.tId.value=this.target.texture,this.compMat.uniforms.texel.value.set(1/i,1/s),this.compMat.uniforms.dpr.value=this.dpr,this.minZoom=Math.max(t/(this.bounds.X1-this.bounds.X0),e/(this.bounds.Y1-this.bounds.Y0)),this.zoom=Math.max(this.zoom,this.minZoom),this.clamp(),this.dirty=!0}clamp(){let{X0:t,Y0:e,X1:i,Y1:s}=this.bounds;this.zoom=Math.min(Math.max(this.zoom,this.minZoom),mm);let r=this.w/2/this.zoom,a=this.h/2/this.zoom;this.cx=Math.min(Math.max(this.cx,t+r),i-r),this.cy=Math.min(Math.max(this.cy,e+a),s-a)}screenToMap(t,e){return[this.cx+(t-this.w/2)/this.zoom,this.cy+(e-this.h/2)/this.zoom]}mapToScreen(t,e){return[(t-this.cx)*this.zoom+this.w/2,(e-this.cy)*this.zoom+this.h/2]}pan(t,e){this.cx-=t/this.zoom,this.cy-=e/this.zoom,this.clamp(),this.dirty=!0}zoomAt(t,e,i){let[s,r]=this.screenToMap(e,i);this.zoom*=t,this.clamp();let[a,o]=this.screenToMap(e,i);this.cx+=s-a,this.cy+=r-o,this.clamp(),this.dirty=!0}focus(t,e,i){this.cx=t,this.cy=e,i&&(this.zoom=i),this.clamp(),this.dirty=!0}worldZoom(t){return Math.max(this.minZoom,this.w/(this.bounds.X1-this.bounds.X0)*t)}pick(t,e){if(!this.target)return-1;this.renderID();let i=new Uint8Array(4),s=Math.round(t*this.dpr),r=Math.round((this.h-e)*this.dpr);return this.renderer.readRenderTargetPixels(this.target,s,r,1,1,i),i[0]+256*i[1]-1}renderID(){let t=this.w/2/this.zoom,e=this.h/2/this.zoom,i=this.camera;i.left=this.cx-t,i.right=this.cx+t,i.top=this.cy-e,i.bottom=this.cy+e,i.updateProjectionMatrix(),this.compMat.uniforms.view.value.set(this.cx-t,this.cy-e,2*t,2*e),this.renderer.setRenderTarget(this.target),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(this.idScene,i),this.renderer.setRenderTarget(null)}render(t){let e=this.compMat.uniforms;e.time.value=t,e.sel.value=this.sel+1,e.provAlpha.value=Math.min(.5,Math.max(.1,(this.zoom-3)/14*.5+.1)),this.renderID(),this.renderer.render(this.compScene,this.camera),this.drawOverlay(),this.dirty=!1,this.odirty=!1}setLabels(t){this.labels=t,this.odirty=!0}setBadges(t){this.badges=t,this.odirty=!0}setRoutes(t){this.routes=t,this.odirty=!0}setBattles(t){this.battles=t,this.odirty=!0}setRoads(t){this.roads=t,this.odirty=!0}hitTest(t,e){for(let i=this.hits.length-1;i>=0;i--){let s=this.hits[i];if(s.r?Math.hypot(t-s.cx,e-s.cy)<=s.r:t>=s.x0&&t<=s.x1&&e>=s.y0&&e<=s.y1)return s}return null}setIcons(t,e){let i=s=>{let r=new Image;return r.onload=()=>{this.dirty=!0},r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),r};this.shieldImg=t.map(i),this.classImg=Object.fromEntries(Object.entries(e).map(([s,r])=>[s,i(r)]))}badgeSpots(t,e){let i=Math.round(t)*100+e;this._spots=this._spots||new Map;let s=this._spots.get(i);if(s)return s;let r=(t+4)*.5,a=e+3;s=[];for(let o=-3;o<=3;o++)for(let c=-3;c<=3;c++)s.push([o*r,c*a]);return s.sort((o,c)=>Math.hypot(o[0],o[1]*1.15)-Math.hypot(c[0],c[1]*1.15)),this._spots.set(i,s),s}setPlaces(t,e){this.places=t,this.active=e,this.odirty=!0}drawOverlay(){let t=this.ctx,e=this.dpr,i=this.zoom;t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,this.w,this.h),t.textAlign="center",t.textBaseline="middle";let s=[],r=(d,u,m,y)=>{for(let g of s)if(d<g[2]&&m>g[0]&&u<g[3]&&y>g[1])return!1;return!0},a=i>=6.5,o=(d,u,m)=>d<-m||d>this.w+m||u<-m||u>this.h+m;if(this.hits=[],this.roads&&i>=3){t.lineWidth=i>=8?1.6:1.1;for(let[d,u,m,y,g]of this.roads){let[f,p]=this.mapToScreen(d,u),[x,v]=this.mapToScreen(m,y);Math.max(f,x)<-5||Math.min(f,x)>this.w+5||Math.max(p,v)<-5||Math.min(p,v)>this.h+5||(t.setLineDash(g?[4,4]:[]),t.strokeStyle="rgba(12,9,5,0.45)",t.lineWidth+=1.6,t.beginPath(),t.moveTo(f,p),t.lineTo(x,v),t.stroke(),t.lineWidth-=1.6,t.strokeStyle=g?"rgba(160,205,255,0.75)":"rgba(255,236,190,0.72)",t.beginPath(),t.moveTo(f,p),t.lineTo(x,v),t.stroke())}t.setLineDash([])}for(let d of this.routes){if(d.pts.length<2)continue;let u=d.pts.map(f=>this.mapToScreen(f[0],f[1])),m=()=>{t.beginPath(),t.moveTo(u[0][0],u[0][1]);for(let f=1;f<u.length;f++)t.lineTo(u[f][0],u[f][1])};t.setLineDash([]),t.lineWidth=d.sel?5:4,t.strokeStyle="rgba(14,10,6,0.55)",m(),t.stroke(),t.setLineDash([7,5]),t.lineDashOffset=-this.anim*10,t.lineWidth=d.sel?2.6:2,t.strokeStyle=d.rout?"rgba(236,150,120,0.95)":d.sel?"#ffe9a8":"rgba(241,214,154,0.92)",m(),t.stroke(),t.setLineDash([]),t.lineDashOffset=0;let[y,g]=u[u.length-1];t.beginPath(),t.arc(y,g,d.sel?4.5:3.5,0,Math.PI*2),t.fillStyle=d.rout?"#e89a7c":"#f1d69a",t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(16,12,6,0.9)",t.stroke()}let c=[],l=i>=9.5,h=[];if(!a)for(let d of this.badges)d.kind==="col"&&h.push(d);if(a){t.font="700 11px system-ui, sans-serif";let d=this.badges.slice().sort((y,g)=>g.sel-y.sel||g.mine-y.mine||(g.kind==="col")-(y.kind==="col")||g.hero-y.hero||parseInt(g.text.replace(/\D/g,""))-parseInt(y.text.replace(/\D/g,""))),u=[];for(let y of this.battles){let[g,f]=this.mapToScreen(y.x,y.y);u.push([g-15,f-15,g+15,f+15])}let m=(y,g,f,p)=>u.some(x=>y<x[2]&&f>x[0]&&g<x[3]&&p>x[1]);for(let y of d){let[g,f]=this.mapToScreen(y.x,y.y);if(g<-40||g>this.w+40||f<-20||f>this.h+20)continue;let p=t.measureText(y.text).width,x=(l?p+38:Math.max(18,p+10)+(y.hero?12:0))+(y.kind==="col"?7:0),v=l?18:15,_=g,z=f,E=1/0;for(let[M,U]of this.badgeSpots(x,v)){let w=g+M-x/2-1,T=f+U-v/2-1,k=g+M+x/2+1,I=f+U+v/2+1;if(!m(w,T,k,I)){_=g+M,z=f+U,E=0;break}let X=0;for(let P of u)X+=Math.max(0,Math.min(k,P[2])-Math.max(w,P[0]))*Math.max(0,Math.min(I,P[3])-Math.max(T,P[1]));X+=Math.hypot(M,U)*.5,X<E&&(E=X,_=g+M,z=f+U)}u.push([_-x/2-1,z-v/2-1,_+x/2+1,z+v/2+1]),c.push([y,_,z,x,v,g,f]),s.push([_-x/2-2,z-v/2-2,_+x/2+2,z+v/2+(y.hero&&l?4:2)])}}t.globalAlpha=a?.6:.95;for(let d of this.labels){let u=d.size*i;if(u<9)continue;let m=Math.min(u,44),[y,g]=this.mapToScreen(d.x,d.y);if(y<-250||y>this.w+250||g<-60||g>this.h+60)continue;t.font=`600 ${m.toFixed(1)}px Georgia, 'Times New Roman', serif`;let f=m>15?d.text.toUpperCase():d.text;t.letterSpacing=m>15?`${(m*.08).toFixed(1)}px`:"0px";let p=t.measureText(f).width;t.lineWidth=Math.max(2,m/6.5),t.strokeStyle="rgba(14,11,7,0.6)",t.fillStyle="rgba(255,248,228,0.93)",t.strokeText(f,y,g),t.fillText(f,y,g),s.push([y-p/2,g-m*.5,y+p/2,g+m*.5])}t.letterSpacing="0px",t.globalAlpha=1;for(let d of this.places){let[u,m,y,g,f,p]=d;if(g==="region")continue;let x=!this.active||this.active[p];if(i<(g==="city"?f===1?2.6:f===2?5:8:f===1?6:f===2?9:13)*(x?1:1.8))continue;let[_,z]=this.mapToScreen(m,y);if(_<-60||_>this.w+60||z<-20||z>this.h+20)continue;let E=g==="city",M=E?3.4:2.2,U=E?f===1?13:12:11;t.font=`${E?700:600} ${U}px Georgia, 'Times New Roman', serif`;let w=t.measureText(u).width,T=_+M+3,k=z,I=[T-1,k-U*.55,T+w+1,k+U*.55];r(_-M-1,z-M-1,_+M+1,z+M+1)&&(t.globalAlpha=x?1:.55,t.beginPath(),t.arc(_,z,M,0,Math.PI*2),t.fillStyle=E?"#f4e6c0":"#e2d3ad",t.fill(),t.lineWidth=E?1.6:1.2,t.strokeStyle="#1b140b",t.stroke(),E&&f===1&&(t.beginPath(),t.arc(_,z,1.3,0,Math.PI*2),t.fillStyle="#1b140b",t.fill()),s.push([_-M-1,z-M-1,_+M+1,z+M+1]),r(...I)&&(t.textAlign="left",t.lineWidth=3,t.strokeStyle="rgba(16,12,6,0.75)",t.fillStyle=E?"#fff3d6":"#efe3c4",t.strokeText(u,T,k),t.fillText(u,T,k),t.textAlign="center",s.push(I)),t.globalAlpha=1)}if(a){t.lineWidth=1.2;for(let[d,u,m,y,g,f,p]of c){let x=d.kind==="col";!x&&Math.hypot(u-f,m-p)<g*.9||(Math.hypot(u-f,m-p)>=g*.6&&(t.strokeStyle="rgba(16,12,6,0.75)",t.beginPath(),t.moveTo(f,p),t.lineTo(u,m),t.stroke()),t.fillStyle=d.color,t.beginPath(),t.arc(f,p,x?3:2.4,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(16,12,6,0.9)",t.stroke())}t.font="700 11px system-ui, sans-serif";for(let[d,u,m,y,g]of c){let f=d.kind==="col",p=f?y-7:y,x=!d.dir||d.dir[0]>=0,v=f?u+(x?-3.5:3.5):u;if(d.sel&&(t.lineWidth=5,t.strokeStyle="rgba(255,240,190,0.55)",t.beginPath(),t.roundRect(v-p/2-2,m-g/2-2,p+4,g+4,6),t.stroke()),t.globalAlpha=d.state==="rout"?.72:1,t.fillStyle=d.mine?"rgba(22,19,14,0.92)":"rgba(62,16,12,0.88)",t.strokeStyle=d.color,t.lineWidth=1.6,t.setLineDash(d.state==="rout"?[3,2]:[]),t.beginPath(),t.roundRect(v-p/2,m-g/2,p,g,4),t.fill(),t.stroke(),t.setLineDash([]),f){let _=x?v+p/2:v-p/2,z=x?1:-1;t.beginPath(),d.state==="march"||d.state==="rout"?(t.moveTo(_,m-g/2+2),t.lineTo(_+z*7,m),t.lineTo(_,m+g/2-2)):(t.moveTo(_,m-g/2+2),t.lineTo(_+z*6,m-g/2+2),t.lineTo(_+z*6,m+1),t.lineTo(_,m+1)),t.closePath(),t.fillStyle=d.color,t.fill(),t.lineWidth=1,t.strokeStyle="rgba(16,12,6,0.9)",t.stroke()}if(this.hits.push({kind:d.kind,id:d.id,prov:d.prov,x0:u-y/2-3,y0:m-g/2-4,x1:u+y/2+3,y1:m+g/2+4}),l){let _=v-p/2,z=this.shieldImg&&this.shieldImg[d.f],E=this.classImg&&this.classImg[d.cls];z&&z.complete&&z.naturalWidth&&t.drawImage(z,_+2.5,m-7.6,13.5,15.2),E&&E.complete&&E.naturalWidth&&t.drawImage(E,_+17.5,m-6.5,13,13),t.textAlign="left",t.fillStyle="#f3e7c9",t.fillText(d.text,_+33,m+.5),t.textAlign="center",d.hero&&Ll(t,v+p/2-1,m-g/2+1,5.2,d.wounded?"#9a8f7a":"#f2c95c",!0)}else{let _=v;d.hero&&(Ll(t,v-p/2+8,m,4.6,d.wounded?"#9a8f7a":"#f2c95c"),_+=6),t.fillStyle="#f3e7c9",t.fillText(d.text,_,m+.5)}d.state==="battle"&&Pl(t,v-p/2+1,m-g/2+1,4.2,"#ffd27a"),t.globalAlpha=1}}for(let d of h){let[u,m]=this.mapToScreen(d.x,d.y);if(o(u,m,10))continue;let y=!d.dir||d.dir[0]>=0,g=y?1:-1;t.beginPath(),t.moveTo(u,m+4),t.lineTo(u,m-9),t.lineWidth=1.6,t.strokeStyle="rgba(16,12,6,0.9)",t.stroke(),t.beginPath(),t.moveTo(u,m-9),t.lineTo(u+g*9,m-6),t.lineTo(u,m-3),t.closePath(),t.fillStyle=d.color,t.fill(),t.lineWidth=1,t.stroke(),d.sel&&(t.beginPath(),t.arc(u,m-3,9,0,Math.PI*2),t.lineWidth=2,t.strokeStyle="#ffe9a8",t.stroke()),this.hits.push({kind:"col",id:d.id,cx:u,cy:m-4,r:11})}for(let d of this.battles){let[u,m]=this.mapToScreen(d.x,d.y);if(o(u,m,20))continue;let y=a?11:8.5;t.beginPath(),t.arc(u,m,y,0,Math.PI*2),t.fillStyle=d.done?"rgba(40,34,26,0.92)":"rgba(78,16,10,0.94)",t.fill(),t.lineWidth=2,t.strokeStyle=d.mine?"#f1d69a":"#d0644a",t.stroke(),d.done||(t.beginPath(),t.arc(u,m,y+3.2,-Math.PI/2,-Math.PI/2+Math.PI*2*d.frac),t.lineWidth=2.6,t.strokeStyle="rgba(232,197,111,0.95)",t.stroke()),Pl(t,u-y*.62,m-y*.62,y*1.24,d.done?"#b9ac90":"#f8e9c6"),this.hits.push({kind:"battle",id:d.id,cx:u,cy:m,r:y+9})}}};function Pl(n,t,e,i,s){n.save(),n.lineCap="round";let r=(a,o,c,l,h,d)=>{n.lineWidth=Math.max(1.4,i*.16),n.strokeStyle="rgba(16,12,6,0.85)",n.beginPath(),n.moveTo(a,o),n.lineTo(c,l),n.stroke(),n.lineWidth=Math.max(.9,i*.09),n.strokeStyle=s,n.beginPath(),n.moveTo(a,o),n.lineTo(c,l),n.stroke(),n.lineWidth=Math.max(1,i*.11),n.beginPath(),n.moveTo(h-i*.13,d+i*.13*(c>a?-1:1)),n.lineTo(h+i*.13,d-i*.13*(c>a?-1:1)),n.stroke()};r(t+i*.12,e+i*.12,t+i*.88,e+i*.88,t+i*.72,e+i*.72),r(t+i*.88,e+i*.12,t+i*.12,e+i*.88,t+i*.28,e+i*.72),n.restore()}function Ll(n,t,e,i,s,r){n.beginPath();for(let a=0;a<10;a++){let o=-Math.PI/2+a*Math.PI/5,c=a%2?i*.45:i;n.lineTo(t+Math.cos(o)*c,e+Math.sin(o)*c)}n.closePath(),r&&(n.lineWidth=2,n.strokeStyle="rgba(16,12,6,0.9)",n.stroke()),n.fillStyle=s,n.fill()}var Ai={malazan:{name:"Imperium Malaza\u0144skie",short:"Imperium",color:"#9a3a2c",emblem:["swords","#1d1513","#e3bb5c"],traits:{quality:1.15,munitions:.25,mocBase:1},desc:"Imperium zrodzone na wyspie Malaz, rz\u0105dzone przez cesarzow\u0105 Laseen. Jego si\u0142\u0105 s\u0105 zdyscyplinowane legiony, kadry mag\xF3w i saperzy z amunicj\u0105 Moranth\xF3w."},pale:{name:"Pale",short:"Pale",color:"#8f8063",emblem:["tower","#2b261d","#e9dfc6"],traits:{quality:.95,cityDef:.35},desc:"Wolne miasto p\xF3\u0142nocy, kt\xF3re opiera si\u0119 obl\u0119\u017Ceniu Imperium tylko dzi\u0119ki cieniowi Pomiotu Ksi\u0119\u017Cyca nad swoimi murami."},andii:{name:"Tiste Andii",short:"Andii",color:"#3b3f5c",emblem:["moon","#0d0e16","#c9d3ea"],traits:{quality:1.5,mpMul:.4,recruitCost:1.6,mocBase:1,incomeMul:1.4,upkeepMul:.6},desc:"Dzieci Ciemno\u015Bci, starsze od ludzkich imperi\xF3w. Prowadzi ich Anomander Rake, Syn Ciemno\u015Bci, z fortecy Pomiot Ksi\u0119\u017Cyca unosz\u0105cej si\u0119 nad ziemi\u0105."},brood:{name:"Armia Caladana Brooda",short:"Brood",color:"#3f6136",emblem:["hammer","#121a10","#d8cf9a"],traits:{quality:1.2,recruitCost:.85,mpMul:1.8},desc:"Sojusz wolnych lud\xF3w Genabackis pod wodz\u0105 Caladana Brooda: Rhivi z r\xF3wnin, Barghastowie, najemnicy i ka\u017Cdy, kto nie chce kl\u0119kn\u0105\u0107 przed Imperium."},crimson:{name:"Szkar\u0142atna Gwardia",short:"Gwardia",color:"#b3232f",emblem:["circle","#2a0b0e","#f0c7c7"],traits:{quality:1.4,lossMul:.7,mpMul:.5,upkeepMul:.5},desc:"Najemnicy ksi\u0119cia K\u2019azza D\u2019Avore, zwi\u0105zani przysi\u0119g\u0105 walki z Imperium. Zaprzysi\u0119\u017Ceni gin\u0105 bardzo niech\u0119tnie."},darujhistan:{name:"Darujhistan",short:"Darujhistan",color:"#2f63a8",emblem:["flame","#0e1a2c","#7fd0ff"],traits:{quality:1,incomeMul:1.35,cityDef:.3},desc:"Miasto B\u0142\u0119kitnego Ognia nad jeziorem Azur \u2013 najbogatsze na kontynencie. Rz\u0105dzi nim rada, ale prawdziw\u0105 w\u0142adz\u0119 dziel\u0105 tajni magowie i Gildia Skrytob\xF3jc\xF3w."},freecities:{name:"Wolne Miasta",short:"Wolne Miasta",color:"#3e8079",emblem:["coin","#0f2220","#cfe6df"],traits:{quality:.95,incomeMul:1.15},desc:"Lu\u017Any zwi\u0105zek mniejszych miast Genabackis, kt\xF3re wol\u0105 handlowa\u0107 ni\u017C walczy\u0107 \u2013 dop\xF3ki kto\u015B nie stanie u ich bram."},capustan:{name:"Capustan",short:"Capustan",color:"#7b8592",emblem:["sword","#1b1f24","#e5e8ec"],traits:{quality:1.1,cityDef:.35},desc:"Miasto nad Catlin rz\u0105dzone przez ksi\u0119cia Jelarkana. Jego obron\u0119 wzmacniaj\u0105 Szare Miecze \u2013 zakon najemnik\xF3w po\u015Bwi\u0119cony Fenerowi."},moranth:{name:"Moranthowie",short:"Moranth",color:"#2d2a24",emblem:["wing","#0b0a08","#d9b44a"],traits:{quality:1.2},desc:"Lud z Lasu Chmur, lataj\u0105cy na quorlach. Sprzymierzeni z Imperium, dostarczaj\u0105 mu s\u0142ynnej alchemicznej amunicji."},pannion:{name:"Domena Pannionu",short:"Pannion",color:"#c4ab6d",emblem:["eye","#2a2416","#fff4cc"],traits:{quality:.8,recruitCost:.5,mpMul:1.8},desc:"Teokracja Wieszcza Pannionu rosn\u0105ca na po\u0142udniowym wschodzie. Jej broni\u0105 s\u0105 fanatyczne masy i straszliwi sprzymierze\u0144cy z zamierzch\u0142ych epok."},barghast:{name:"Barghastowie",short:"Barghast",color:"#a86a2e",emblem:["skull","#24160a","#f2e3c4"],traits:{quality:1.1,recruitCost:.8},desc:"Klany wojownik\xF3w z g\xF3r, maluj\u0105cych twarze i czcz\u0105cych duchy przodk\xF3w. Zjednoczone s\u0105 gro\u017Ane dla ka\u017Cdego s\u0105siada."},seguleh:{name:"Seguleh",short:"Seguleh",color:"#d8d2c0",emblem:["mask","#1a1814","#f4f0e4"],passive:!0,traits:{quality:2.2,noRecruit:!0,cityDef:.5},desc:"Zamaskowani szermierze z wyspy Cant. Ka\u017Cdy z nich jest wart dziesi\u0119ciu \u017Co\u0142nierzy i \u017Caden nie zna lito\u015Bci. Nie podbijaj\u0105 \u2013 ale nikt nie zdoby\u0142 ich wyspy."},jaghut:{name:"Jaghucki Tyran",short:"Tyran",color:"#79b4c9",emblem:["ice","#0b1a20","#e8fbff"],monster:!0,traits:{quality:1.6,noRecruit:!0,noUpkeep:!0},desc:"Pradawny Jaghut uwolniony z kurhanu. Jego lodowa magia Omtose Phellack niszczy wszystko, co \u017Cyje."},imass:{name:"T\u2019lan Imass",short:"Imass",color:"#8a7f6a",emblem:["flint","#1d1912","#efe3c6"],traits:{quality:1.6,noRecruit:!0,noUpkeep:!0},desc:"Nieumar\u0142a armia pradawnego ludu, kt\xF3ra przysi\u0119g\u0142a wojn\u0119 Jaghutom. W\u0119druje jako py\u0142 i powstaje na wezwanie."},apocalypse:{name:"Armia Apokalipsy",short:"Apokalipsa",color:"#c98d32",emblem:["whirl","#2b1b07","#ffe1a8"],traits:{quality:.95,recruitCost:.75,whirlwind:.4},desc:"Powstanie Siedmiu Miast pod wodz\u0105 Sha\u2019ik, Wybranej Bogini Wichru. Z pustyni Raraku wychodz\u0105 plemiona, fanatycy i dezerterzy."},korbolo:{name:"Armia Korbolo Doma",short:"Korbolo",color:"#6f2f22",emblem:["dog","#1c0b07","#e8c2b0"],traits:{quality:1.05},desc:"Zbuntowana Pi\u0119\u015B\u0107 Korbolo Dom i jego Psob\xF3jcy, sprzymierzeni z rebeli\u0105 \u2013 na razie."},leoman:{name:"Rebelianci Leomana",short:"Leoman",color:"#a5772f",emblem:["flail","#22180a","#f6dfad"],traits:{quality:1.1,cityDef:.4},desc:"Ostatni wierni Wichru. Leoman od Cep\xF3w prowadzi ich do Y\u2019Ghatan \u2013 miasta, kt\xF3rego mury pami\u0119taj\u0105 \u015Bmier\u0107 wielu armii."},lether:{name:"Kr\xF3lestwo Letheru",short:"Lether",color:"#b8952f",emblem:["coin","#241c07","#fff0b3"],traits:{quality:1,incomeMul:1.3,mocBase:1},desc:"Kr\xF3lestwo, w kt\xF3rym wszystko ma swoj\u0105 cen\u0119, a d\u0142ug jest silniejszy od miecza. Jego armie wiedzie Preda, a jego mag\xF3w \u2013 Ceda."},edur:{name:"Tiste Edur",short:"Edur",color:"#4a5a6a",emblem:["eclipse","#0e1318","#cfd9e3"],traits:{quality:1.3,mocBase:2},desc:"Plemiona Tiste Edur z mrocznych las\xF3w p\xF3\u0142nocy, w\u0142adaj\u0105ce magi\u0105 Kurald Emurlahn. Zjednoczone przez Kr\xF3la-Czarnoksi\u0119\u017Cnika, szukaj\u0105 mocy, kt\xF3ra je zniszczy."},awl:{name:"Awl\u2019dan",short:"Awl",color:"#9c4f3b",emblem:["mask","#1f0d08","#ffb39c"],traits:{quality:1,recruitCost:.8,mpMul:1.2},desc:"Koczownicze klany pasterzy ze wschodnich r\xF3wnin. Czerwona Maska powr\xF3ci\u0142 z wygnania, by poprowadzi\u0107 je przeciw Letherowi \u2013 z sojusznikami, jakich nikt si\u0119 nie spodziewa\u0142."},bolkando:{name:"Kr\xF3lestwo Bolkando",short:"Bolkando",color:"#5f7a3c",emblem:["crown","#141c0a","#e6efc7"],traits:{quality:1,incomeMul:1.15},desc:"G\xF3rskie kr\xF3lestwo intryg i trucizn. Kr\xF3lowa Abrastal i jej Legion Evertine potrafi\u0105 jednak walczy\u0107 r\xF3wnie dobrze, jak spiskowa\u0107."},perish:{name:"Szare He\u0142my z Perish",short:"Perish",color:"#78808a",emblem:["wolf","#16181b","#e1e6ea"],traits:{quality:1.3},desc:"Zakon rycerzy wilczych bog\xF3w zza oceanu. Ich przysi\u0119ga jest twarda jak \u017Celazo \u2013 dop\xF3ki nie zmieni si\u0119 wola tego, kto przemawia w imieniu zakonu."},assail:{name:"Forkrul Assail",short:"Assail",color:"#c9c3b1",emblem:["scales","#1b1a17","#fbf6e8"],traits:{quality:1.35,cityDef:.3,mocBase:2},desc:"Pradawni s\u0119dziowie, dla kt\xF3rych sprawiedliwo\u015B\u0107 jest wa\u017Cniejsza od \u017Cycia. Z Kolanse rz\u0105dz\u0105 g\u0142osem, kt\xF3remu nie da si\u0119 odm\xF3wi\u0107, i strzeg\u0105 serca uwi\u0119zionego boga."},dyinggod:{name:"Kult Umieraj\u0105cego Boga",short:"Kult",color:"#7a4c6e",emblem:["chain","#1a0f18","#f0cfe6"],traits:{quality:.85,recruitCost:.6,mpMul:1.5},desc:"W Bastionie szerzy si\u0119 kult boga, kt\xF3ry \u015Bni sen o upadku. Jego wyznawcy zapominaj\u0105 o wszystkim \u2013 poza g\u0142odem tego snu."},hounds:{name:"Ogary \u015Awiat\u0142a",short:"Ogary",color:"#e8dca0",emblem:["sun","#2a2510","#fffbe0"],monster:!0,traits:{quality:1.8,noRecruit:!0,noUpkeep:!0},desc:"Bia\u0142e Ogary z innego \u015Bwiata, przywo\u0142ane moc\u0105, kt\xF3rej nikt nie powinien by\u0142 budzi\u0107."},nahruk:{name:"Nah\u2019ruk",short:"Nah\u2019ruk",color:"#4f5b45",emblem:["claw","#11150e","#d6e3c4"],monster:!0,traits:{quality:1.7,noRecruit:!0,noUpkeep:!0},desc:"Kr\xF3tkoogoniaste K\u2019Chain Che\u2019Malle: bezlitosna, mechanicznie pos\u0142uszna armia z zamierzch\u0142ej epoki, maszeruj\u0105ca przez Szklan\u0105 Pustyni\u0119."},wild:{name:"Ziemie niczyje",short:"Dzicz",color:"#6d6a5c",emblem:["star","#222","#999"],passive:!0,traits:{quality:.9,noRecruit:!0},desc:"Krainy bez w\u0142adcy: koczownicy, rozb\xF3jnicy i pustkowia. Ka\u017Cdy mo\u017Ce je zaj\u0105\u0107, ale nikt nie zdob\u0119dzie ich bez walki."}},$t={dujek:{name:"Dujek Jednor\u0119ki",title:"Pi\u0119\u015B\u0107, w\xF3dz armii Imperium na Genabackis",f:"malazan",type:"commander",atk:.22,def:.2,desc:"Weteran, kt\xF3remu \u017Co\u0142nierze ufaj\u0105 bardziej ni\u017C cesarzowej. Traci r\u0119k\u0119, ale nigdy nie traci g\u0142owy."},whiskeyjack:{name:"S\xF3jeczka",title:"Sier\u017Cant Podpalaczy Most\xF3w",f:"malazan",type:"commander",atk:.18,def:.15,siege:.15,desc:"Dow\xF3dca legendarnych Podpalaczy Most\xF3w. Jego oddzia\u0142 robi to, czego nie potrafi ca\u0142a reszta armii."},tayschrenn:{name:"Tayschrenn",title:"Wielki Mag Imperium",f:"malazan",type:"mage",magic:9,desc:"Najpot\u0119\u017Cniejszy mag cesarzowej. Jego czary zmieniaj\u0105 pole bitwy w pustkowie \u2013 i nikt nie wie, komu naprawd\u0119 s\u0142u\u017Cy."},quickben:{name:"Szybki Ben",title:"Mag kadry Podpalaczy Most\xF3w",f:"malazan",type:"mage",magic:6,atk:.05,desc:"Mag o wielu tajemnicach, w\u0142adaj\u0105cy wi\u0119cej ni\u017C jedn\u0105 grot\u0105 naraz. Zawsze ma plan \u2013 i plan zapasowy."},kalam:{name:"Kalam Mekhar",title:"Skrytob\xF3jca, by\u0142y Szpon",f:"malazan",type:"assassin",skill:.55,desc:"Pochodzi z Siedmiu Miast. Najgro\u017Aniejszy cz\u0142owiek w ka\u017Cdym pomieszczeniu, w kt\xF3rym si\u0119 znajdzie."},fiddler:{name:"Skrzypek",title:"Saper Podpalaczy Most\xF3w",f:"malazan",type:"commander",atk:.1,siege:.25,desc:"Saper z instynktem, kt\xF3ry ostrzega go przed nieszcz\u0119\u015Bciem. Z amunicj\u0105 Moranth\xF3w potrafi zburzy\u0107 mury."},hedge:{name:"\u017Bywop\u0142ot",title:"Saper, Podpalacz Most\xF3w",f:"malazan",type:"commander",atk:.08,siege:.3,desc:"Stary przyjaciel Skrzypka, kt\xF3ry wr\xF3ci\u0142 z miejsca, z kt\xF3rego si\u0119 nie wraca. Nadal kocha amunicj\u0119 bardziej ni\u017C ludzi."},tattersail:{name:"Tattersail",title:"Czarodziejka Drugiej Armii (grota Thyr)",f:"malazan",type:"mage",magic:5,def:.05,desc:"Do\u015Bwiadczona czarodziejka kadry, w\u0142adaj\u0105ca grot\u0105 Thyr. Prze\u017Cy\u0142a wi\u0119cej bitew, ni\u017C chcia\u0142aby pami\u0119ta\u0107."},paran:{name:"Ganoes Paran",title:"Kapitan",f:"malazan",type:"commander",atk:.1,def:.08,desc:"M\u0142ody szlachcic z Unty, w kt\xF3rego \u017Cycie wpl\u0105tali si\u0119 bogowie. Jego los wi\u0105\u017Ce si\u0119 z Tali\u0105 Smok\xF3w."},lorn:{name:"Przyboczna Lorn",title:"Przyboczna cesarzowej",f:"malazan",type:"commander",atk:.12,otataral:!0,desc:"G\u0142os i r\u0119ka cesarzowej. Jej otataralowy miecz rozprasza ka\u017Cd\u0105 magi\u0119 wok\xF3\u0142 niej."},tool:{name:"Onos T\u2019oolan",title:"Wojownik T\u2019lan Imass",f:"malazan",type:"commander",atk:.2,immortal:!0,desc:"Wojownik z klanu Logros, towarzysz Przybocznej. Krzemienny miecz w jego r\u0119ku pami\u0119ta wojny sprzed setek tysi\u0119cy lat."},coltaine:{name:"Coltaine",title:"Pi\u0119\u015B\u0107, w\xF3dz Si\xF3dmej Armii",f:"malazan",type:"commander",atk:.25,def:.38,desc:"W\xF3dz Wikan\xF3w z Klanu Wron. Prowadzi uchod\u017Ac\xF3w i \u017Co\u0142nierzy przez kraj, kt\xF3ry chce ich \u015Bmierci."},duiker:{name:"Duiker",title:"Historyk imperialny",f:"malazan",type:"schemer",def:.05,desc:"Uczony, kt\xF3ry zamiast kronik w bibliotece pisze histori\u0119 z siod\u0142a, u boku Coltaine\u2019a."},bult:{name:"Bult",title:"Dow\xF3dca Si\xF3dmej Armii",f:"malazan",type:"commander",atk:.1,def:.15,desc:"Stary wojownik Wikan\xF3w, wuj Coltaine\u2019a."},sormo:{name:"Sormo E\u2019nath",title:"Czarnoksi\u0119\u017Cnik Wikan\xF3w",f:"malazan",type:"mage",magic:6,desc:"M\u0142ode cia\u0142o, bardzo stara dusza. Rozmawia z duchami ziemi, kt\xF3re p\u0142ac\u0105 krwi\u0105 za ka\u017Cd\u0105 przys\u0142ug\u0119."},nilnether:{name:"Nil i Nether",title:"Czarownicy Wikan\xF3w",f:"malazan",type:"mage",magic:4,desc:"Rodze\u0144stwo m\u0142odych czarownik\xF3w Klanu Wron."},pormqual:{name:"Pormqual",title:"Wielka Pi\u0119\u015B\u0107 w Aren",f:"malazan",type:"commander",atk:-.1,def:.05,desc:"Dow\xF3dca garnizonu w Aren, bardziej bieg\u0142y w intrygach ni\u017C w wojnie."},blistig:{name:"Blistig",title:"Pi\u0119\u015B\u0107",f:"malazan",type:"commander",def:.2,desc:"Twardy obro\u0144ca mur\xF3w, cynik bez z\u0142udze\u0144."},tavore:{name:"Przyboczna Tavore",title:"Przyboczna, w\xF3dz Czternastej Armii",f:"malazan",type:"commander",atk:.18,def:.22,otataral:!0,desc:"Siostra Ganoesa Parana. Milcz\u0105ca, nieodgadniona, z otataralowym mieczem u boku. Prowadzi armi\u0119, kt\xF3ra nie wie, dok\u0105d idzie \u2013 ale idzie za ni\u0105."},gamet:{name:"Gamet",title:"Pi\u0119\u015B\u0107 Czternastej Armii",f:"malazan",type:"commander",atk:.08,def:.12,desc:"Stary \u017Co\u0142nierz, kt\xF3ry wola\u0142by ju\u017C nie dowodzi\u0107."},keneb:{name:"Keneb",title:"Pi\u0119\u015B\u0107 \u0141owc\xF3w Ko\u015Bci",f:"malazan",type:"commander",atk:.12,def:.15,desc:"Ocala\u0142y z rzezi w Siedmiu Miastach, dow\xF3dca solidny jak mur."},temul:{name:"Temul",title:"W\xF3dz Wikan\xF3w",f:"malazan",type:"commander",atk:.15,desc:"M\u0142ody wojownik, kt\xF3ry przej\u0105\u0142 dow\xF3dztwo nad ocala\u0142ymi z \u0141a\u0144cucha Ps\xF3w."},gall:{name:"Gall",title:"W\xF3dz Khundryli Spalonych \u0141ez",f:"malazan",type:"commander",atk:.22,desc:"W\xF3dz je\u017Ad\u017Ac\xF3w z odhan\xF3w, kt\xF3rzy przyszli op\u0142akiwa\u0107 Coltaine\u2019a \u2013 i zostali."},gesler:{name:"Gesler",title:"Sier\u017Cant, p\xF3\u017Aniej kapitan",f:"malazan",type:"commander",atk:.1,def:.1,hardy:!0,desc:"Z\u0142otosk\xF3ry weteran, kt\xF3rego nie chce ogie\u0144 ani \u015Bmier\u0107. Razem z Burzowym nie przegapi \u017Cadnej bitwy."},lostara:{name:"Lostara Yil",title:"Kapitan, dawny Czerwony Ostrze",f:"malazan",type:"assassin",skill:.4,desc:"Wojowniczka z Siedmiu Miast, szybka jak cie\u0144 i r\xF3wnie cicha."},ruthan:{name:"Ruthan Gudd",title:"Kapitan o tajemniczej przesz\u0142o\u015Bci",f:"malazan",type:"mage",magic:6,hardy:!0,desc:"\u017Bo\u0142nierz, kt\xF3ry wie o wiele wi\u0119cej, ni\u017C m\xF3wi \u2013 i jest o wiele starszy, ni\u017C wygl\u0105da."},sinn:{name:"Sinn",title:"M\u0142oda czarodziejka",f:"malazan",type:"mage",magic:7,desc:"Dziewczyna, w kt\xF3rej p\u0142onie moc ognia. Niebezpieczna dla wrog\xF3w \u2013 i dla przyjaci\xF3\u0142."},krughava:{name:"Krughava",title:"\u015Amiertelny Miecz Szarych He\u0142m\xF3w",f:"malazan",type:"commander",atk:.2,def:.15,desc:"Rycerka zakonu z Perish, kt\xF3ra z\u0142o\u017Cy\u0142a przysi\u0119g\u0119 Przybocznej i nigdy jej nie z\u0142amie."},rake:{name:"Anomander Rake",title:"Syn Ciemno\u015Bci, w\u0142adca Pomiotu Ksi\u0119\u017Cyca",f:"andii",type:"ascendant",atk:.65,def:.45,magic:7,immortal:!0,dragnipur:!0,desc:"Ascendent i wojownik, kt\xF3rego miecz Dragnipur wi\u0119zi dusze zabitych na wieczno\u015B\u0107. Gdy dobywa broni, nawet bogowie milkn\u0105."},korlat:{name:"Korlat",title:"Czarodziejka Tiste Andii (Kurald Galain)",f:"andii",type:"mage",magic:6,atk:.1,desc:"Wojowniczka i czarodziejka Andii, w\u0142adaj\u0105ca Kurald Galain \u2013 pradawn\u0105 grot\u0105 Ciemno\u015Bci."},spinnock:{name:"Spinnock Durav",title:"Wojownik Tiste Andii",f:"andii",type:"commander",atk:.25,def:.2,desc:"Najwierniejszy z wojownik\xF3w Rake\u2019a, kt\xF3ry z u\u015Bmiechem przegrywa w ko\u015Bci i nigdy w walce."},endest:{name:"Endest Silann",title:"Mag Czarnego Koralu",f:"andii",type:"mage",magic:6,desc:"Stary mag, kt\xF3ry kiedy\u015B powstrzyma\u0142 morze. Teraz pilnuje snu swojego pana."},brood:{name:"Caladan Brood",title:"W\xF3dz wolnych lud\xF3w",f:"brood",type:"ascendant",atk:.5,def:.35,immortal:!0,desc:"Ascendent z pot\u0119\u017Cnym m\u0142otem, kt\xF3rym m\xF3g\u0142by obudzi\u0107 \u015Bpi\u0105c\u0105 bogini\u0119 ziemi. Prowadzi wojn\u0119 z cierpliwo\u015Bci\u0105 g\xF3ry."},kallor:{name:"Kallor",title:"Wielki Kr\xF3l",f:"brood",type:"commander",atk:.35,def:.1,hardy:!0,desc:"W\u0142adca, kt\xF3ry kiedy\u015B spali\u0142 w\u0142asne imperium, by nikt inny go nie posiad\u0142. Nie umiera, cho\u0107 wielu by tego chcia\u0142o."},silverfox:{name:"Srebrna Lisica",title:"Przywo\u0142uj\u0105ca T\u2019lan Imass",f:"brood",type:"mage",magic:6,desc:"Dziecko wielu dusz, kt\xF3re mo\u017Ce wezwa\u0107 armie T\u2019lan Imass."},kazz:{name:"K\u2019azz D\u2019Avore",title:"Ksi\u0105\u017C\u0119, przyw\xF3dca Gwardii",f:"crimson",type:"commander",atk:.2,def:.25,desc:"Szlachcic, kt\xF3ry z\u0142o\u017Cy\u0142 przysi\u0119g\u0119 walki z Imperium \u2013 a wraz z nim tysi\u0105c zaprzysi\u0119\u017Conych."},baruk:{name:"Baruk",title:"Alchemik, mag tajnej rady",f:"darujhistan",type:"mage",magic:7,desc:"Uczony i czarodziej, jeden z tych, kt\xF3rzy naprawd\u0119 strzeg\u0105 Darujhistanu."},vorcan:{name:"Vorcan",title:"Mistrzyni Gildii Skrytob\xF3jc\xF3w",f:"darujhistan",type:"assassin",skill:.6,desc:"Cie\u0144 na dachach Darujhistanu, przed kt\xF3rym dr\u017C\u0105 nawet magowie."},kruppe:{name:"Kruppe",title:"Mieszkaniec Darujhistanu",f:"darujhistan",type:"schemer",immortal:!0,desc:"Pulchny jegomo\u015B\u0107 m\xF3wi\u0105cy o sobie w trzeciej osobie. Wie o wszystkim, zanim to si\u0119 wydarzy."},rallick:{name:"Rallick Nom",title:"Skrytob\xF3jca",f:"darujhistan",type:"assassin",skill:.5,desc:"Milcz\u0105cy zab\xF3jca z Gildii, kt\xF3ry zabija tylko tych, na kt\xF3rych zas\u0142u\u017Cyli."},gorlas:{name:"Gorlas Vidikas",title:"Radny",f:"darujhistan",type:"commander",atk:.05,def:.08,desc:"Ambitny szlachcic, kt\xF3ry chce wi\u0119cej, ni\u017C ma \u2013 i nie zna umiaru."},jelarkan:{name:"Jelarkan",title:"Ksi\u0105\u017C\u0119 Capustanu",f:"capustan",type:"commander",def:.15,desc:"W\u0142adca miasta, kt\xF3re sta\u0142o si\u0119 twierdz\u0105."},brukhalian:{name:"Brukhalian",title:"\u015Amiertelny Miecz Fenera, w\xF3dz Szarych Mieczy",f:"capustan",type:"commander",atk:.25,def:.2,desc:"Przyw\xF3dca Szarych Mieczy, wojownik po\u015Bwi\u0119cony Dzikowi Lata."},itkovian:{name:"Itkovian",title:"Tarcza Kowad\u0142a Szarych Mieczy",f:"capustan",type:"commander",def:.35,desc:"Ten, kt\xF3ry przyjmuje na siebie cierpienie innych. Jego obrona jest niez\u0142omna."},seer:{name:"Wieszcz Pannionu",title:"Prorok Domeny",f:"pannion",type:"mage",magic:8,desc:"G\u0142os z wie\u017Cy w Coral, kt\xF3rego wizje pchaj\u0105 t\u0142umy na rze\u017A."},kulpath:{name:"Septarcha Kulpath",title:"W\xF3dz armii Pannionu",f:"pannion",type:"commander",atk:.2,desc:"Dow\xF3dca wojsk Domeny, prowadz\u0105cy obl\u0119\u017Cenie Capustanu."},anaster:{name:"Anaster",title:"Pierwsze Dziecko Martwego Nasienia",f:"pannion",type:"commander",atk:.25,desc:"Przyw\xF3dca Tenescowri \u2013 g\u0142odnych t\u0142um\xF3w Domeny."},kellhunters:{name:"\u0141owcy K\u2019ell",title:"Stra\u017Cnicy K\u2019Chain Che\u2019Malle",f:"pannion",type:"commander",atk:.4,hardy:!0,desc:"O\u017Cywione bestie z mieczami zamiast d\u0142oni. Tam, gdzie wkraczaj\u0105, mury przestaj\u0105 mie\u0107 znaczenie."},humbrall:{name:"Humbrall Taur",title:"W\xF3dz klan\xF3w Bia\u0142ych Twarzy",f:"barghast",type:"commander",atk:.22,def:.12,desc:"W\xF3dz, kt\xF3ry chce zjednoczy\u0107 klany Barghast\xF3w."},raest:{name:"Raest",title:"Jaghucki Tyran",f:"jaghut",type:"ascendant",atk:.8,def:.6,magic:8,immortal:!0,desc:"Tyran z epoki Jaghut\xF3w, uwolniony ze swojego kurhanu. L\xF3d i \u015Bmier\u0107 id\u0105 za nim."},pran:{name:"Pran Chole",title:"Ko\u015Bciarz T\u2019lan Imass",f:"imass",type:"mage",magic:6,immortal:!0,desc:"Szaman nieumar\u0142ego ludu, w\u0142adaj\u0105cy Tellann."},shaik:{name:"Sha\u2019ik",title:"Wybrana Bogini Wichru",f:"apocalypse",type:"mage",magic:8,def:.15,desc:"Prorokini rebelii. W jej obozie w sercu Raraku szaleje Wicher, kt\xF3rego nikt nie przekroczy bez jej zgody."},shaik2:{name:"Sha\u2019ik Odrodzona",title:"Wybrana Bogini Wichru",f:"apocalypse",type:"mage",magic:8,def:.15,desc:"Dziewczyna, kt\xF3ra prze\u017Cy\u0142a kopalnie otataralu i powsta\u0142a jako nowa Wybrana. Nienawidzi jednej osoby bardziej ni\u017C wszystkich innych."},leoman:{name:"Leoman od Cep\xF3w",title:"W\xF3dz wojenny Sha\u2019ik",f:"apocalypse",type:"commander",atk:.3,def:.15,desc:"Najzdolniejszy dow\xF3dca rebelii, mistrz walki dwoma cepami."},toblakai:{name:"Toblakai",title:"Karsa Orlong, wojownik Teblor\xF3w",f:"apocalypse",type:"commander",atk:.4,hardy:!0,desc:"Olbrzym z g\xF3r Genabackis z kamiennym mieczem. Nie ugina si\u0119 przed nikim \u2013 ani przed lud\u017Ami, ani przed bogami."},bidithal:{name:"Bidithal",title:"Wysoki Mag rebelii",f:"apocalypse",type:"mage",magic:5,desc:"Starzec w\u0142adaj\u0105cy grot\u0105 Meanas, okrutny i pe\u0142en ambicji."},mathok:{name:"Mathok",title:"W\xF3dz plemion pustyni",f:"apocalypse",type:"commander",atk:.18,def:.1,desc:"W\xF3dz wojownik\xF3w pustyni, wierny Wybranej, p\xF3ki ta jest silna."},loric:{name:"L\u2019oric",title:"Wysoki Mag",f:"apocalypse",type:"mage",magic:6,desc:"Mag o wielu twarzach, kt\xF3ry w obozie Sha\u2019ik szuka prawdy, a nie w\u0142adzy."},korbolo:{name:"Korbolo Dom",title:"Zbuntowana Pi\u0119\u015B\u0107",f:"korbolo",type:"commander",atk:.25,def:.1,desc:"Dawny oficer Imperium, kt\xF3ry poprowadzi\u0142 jego wrog\xF3w przeciwko niemu."},kamist:{name:"Kamist Reloe",title:"Wysoki Mag",f:"korbolo",type:"mage",magic:7,desc:"Czarnoksi\u0119\u017Cnik rebelii, \u015Bcigaj\u0105cy \u0141a\u0144cuch Ps\xF3w."},corabb:{name:"Corabb Bhilan Thenu\u2019alas",title:"Wierny towarzysz Leomana",f:"leoman",type:"commander",def:.15,hardy:!0,desc:"Najwierniejszy z wiernych \u2013 i najszcz\u0119\u015Bliwszy cz\u0142owiek w ka\u017Cdej bitwie."},ezgara:{name:"Ezgara Diskanar",title:"Kr\xF3l Letheru",f:"lether",type:"commander",def:.1,desc:"Kr\xF3l, kt\xF3ry wie, \u017Ce jego kr\xF3lestwo stoi na d\u0142ugach, i ma nadziej\u0119, \u017Ce nie runie za jego panowania."},brys:{name:"Brys Beddict",title:"Kr\xF3lewski Obro\u0144ca",f:"lether",type:"commander",atk:.28,def:.2,desc:"Najlepszy szermierz Letheru, najm\u0142odszy z braci Beddict\xF3w. Walczy bez gniewu i bez strachu."},kuruqan:{name:"Kuru Qan",title:"Ceda Letheru",f:"lether",type:"mage",magic:8,desc:"\u015Alepy niemal starzec w soczewkach, najpot\u0119\u017Cniejszy mag kr\xF3lestwa."},tehol:{name:"Tehol Beddict",title:"Najbiedniejszy cz\u0142owiek w Letheras",f:"lether",type:"schemer",desc:"Geniusz finans\xF3w, kt\xF3ry zbankrutowa\u0142 z rozmys\u0142em \u2013 i szykuje bankructwo ca\u0142ego imperium."},bugg:{name:"Bugg",title:"S\u0142uga Tehola",f:"lether",type:"schemer",immortal:!0,def:.1,desc:"Skromny s\u0142uga, kt\xF3ry zna si\u0119 na budowaniu, gotowaniu\u2026 i na morzu. Bardziej, ni\u017C ktokolwiek przypuszcza."},unnutal:{name:"Unnutal Hebaz",title:"Preda armii Letheru",f:"lether",type:"commander",atk:.15,def:.15,desc:"Dow\xF3dczyni wojsk kr\xF3lestwa, rozs\u0105dna i nieust\u0119pliwa."},moroch:{name:"Moroch Nevath",title:"Finadd",f:"lether",type:"commander",atk:.12,desc:"Oficer, kt\xF3ry prze\u017Cywa ka\u017Cd\u0105 kl\u0119sk\u0119 i wyci\u0105ga z niej nauk\u0119."},hannan:{name:"Hannan Mosag",title:"Kr\xF3l-Czarnoksi\u0119\u017Cnik Tiste Edur",f:"edur",type:"mage",magic:8,desc:"Zjednoczy\u0142 plemiona Edur i si\u0119gn\u0105\u0142 po moc, kt\xF3rej nie zrozumia\u0142."},rhulad:{name:"Rhulad Sengar",title:"Cesarz Tysi\u0105ca \u015Amierci",f:"edur",type:"commander",atk:.3,def:.15,immortal:!0,reborn:!0,desc:"Najm\u0142odszy z Sengar\xF3w, kt\xF3ry podni\xF3s\u0142 przekl\u0119ty miecz. Ka\u017Cda \u015Bmier\u0107 czyni go silniejszym \u2013 i bardziej szalonym."},trull:{name:"Trull Sengar",title:"Wojownik Tiste Edur",f:"edur",type:"commander",atk:.22,def:.18,desc:"Brat, kt\xF3ry zadaje pytania, gdy wszyscy inni maszeruj\u0105. Najlepszy w\u0142\xF3cznik swojego ludu."},fear:{name:"Fear Sengar",title:"W\xF3dz wojenny Hiroth",f:"edur",type:"commander",atk:.2,def:.12,desc:"Najstarszy z braci, honorowy a\u017C do b\xF3lu."},binadas:{name:"Binadas Sengar",title:"Czarnoksi\u0119\u017Cnik Hiroth",f:"edur",type:"mage",magic:5,desc:"Brat-czarownik, kt\xF3ry woli w\u0119drowa\u0107 ni\u017C rz\u0105dzi\u0107."},udinaas:{name:"Udinaas",title:"Niewolnik Sengar\xF3w",f:"edur",type:"schemer",desc:"Letheryjski niewolnik, kt\xF3ry widzi wi\u0119cej ni\u017C jego panowie \u2013 i milczy, dop\xF3ki musi."},tomad:{name:"Tomad Sengar",title:"Patriarcha rodu Sengar\xF3w",f:"edur",type:"commander",def:.12,desc:"Ojciec czterech syn\xF3w, kt\xF3rego duma prowadzi r\xF3d ku zgubie."},tribangnol:{name:"Triban Gnol",title:"Kanclerz Imperium",f:"edur",type:"schemer",def:.05,desc:"Letheryjski kanclerz, kt\xF3ry s\u0142u\u017Cy ka\u017Cdemu w\u0142adcy \u2013 i \u017Cadnemu."},karos:{name:"Karos Invictad",title:"Mistrz Patriot\xF3w",f:"edur",type:"assassin",skill:.35,desc:"Szef tajnej policji, kt\xF3remu tortury wydaj\u0105 si\u0119 zwyk\u0142\u0105 ksi\u0119gowo\u015Bci\u0105."},bivatt:{name:"Bivatt",title:"Atri-Preda",f:"edur",type:"commander",atk:.15,def:.12,desc:"Letheryjska dow\xF3dczyni, kt\xF3ra \u015Bciga Czerwon\u0105 Mask\u0119 po r\xF3wninach."},redmask:{name:"Czerwona Maska",title:"W\xF3dz wojenny Awl",f:"awl",type:"commander",atk:.3,def:.15,desc:"Wygnaniec w masce ze smoczej \u0142uski, kt\xF3ry wr\xF3ci\u0142, by poprowadzi\u0107 klany do ostatniej wojny."},kchain_guard:{name:"Sag\u2019Churok i Gunth Mach",title:"K\u2019Chain Che\u2019Malle",f:"awl",type:"commander",atk:.35,def:.2,hardy:!0,desc:"Stra\u017Cnicy Czerwonej Maski z rasy, kt\xF3ra w\u0142ada\u0142a \u015Bwiatem, gdy ludzie jeszcze nie istnieli."},abrastal:{name:"Abrastal",title:"Kr\xF3lowa Bolkando",f:"bolkando",type:"commander",atk:.15,def:.12,desc:"Ognista w\u0142adczyni, kt\xF3ra dowodzi z siod\u0142a i nie znosi dworskich intryg \u2013 cho\u0107 jest w nich mistrzyni\u0105."},spax:{name:"Spax",title:"W\xF3dz klanu Gilk",f:"bolkando",type:"commander",atk:.18,desc:"Barghast w \u017C\xF3\u0142wiowej zbroi, najemnik kr\xF3lowej, szczery jak cios topora."},tanakalian:{name:"Tanakalian",title:"Tarcza Kowad\u0142a z Perish",f:"perish",type:"commander",atk:.15,def:.15,desc:"Ambitny rycerz, kt\xF3ry s\u0105dzi, \u017Ce rozumie wol\u0119 bog\xF3w lepiej ni\u017C oni sami."},pure:{name:"Czy\u015Bci Forkrul Assail",title:"S\u0119dziowie Kolanse",f:"assail",type:"mage",magic:9,def:.2,desc:"Najstarsi z Assail, kt\xF3rych G\u0142os nagina wol\u0119 ka\u017Cdego, kto go us\u0142yszy."},dgpriest:{name:"Arcykap\u0142an Umieraj\u0105cego Boga",title:"G\u0142os kultu w Bastionie",f:"dyinggod",type:"mage",magic:6,desc:"Kap\u0142an snu, kt\xF3ry pije wino z p\u0119kni\u0119tego kielicha i obiecuje wiernym zapomnienie."}},Tn=[{id:"ogrody",n:1,title:"Ogrody Ksi\u0119\u017Cyca",book:"Tom I",focus:["genabackis"],view:[251,47,2.6],intro:"Genabackis. Imperium Malaza\u0144skie od lat podbija p\xF3\u0142noc kontynentu. Pale chwieje si\u0119 pod obl\u0119\u017Ceniem, nad miastem wisi Pomiot Ksi\u0119\u017Cyca, a na po\u0142udniu l\u015Bni Darujhistan \u2013 nast\u0119pny cel cesarzowej. Bogowie ju\u017C rozdali karty.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",tahlyn:"malazan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",mott:"brood",rhivi:"brood",blackdog:"crimson",pale:"pale",moranth:"moranth",darujhistan:"darujhistan",gadrobi:"darujhistan",capustan:"capustan",pannion:"pannion",barghast:"barghast",seguleh:"seguleh",lamatath:"wild",cursed:"wild",elingarth:"wild",dwelling:"wild",galatan:"wild"},areas:[["Dhavran","andii",1,{over:!0}],["The Divide","andii",1,{over:!0}],["Wzg\xF3rza Tulips","crimson",1,{over:!0}]],armies:{malazan:150,pale:30,andii:34,brood:90,crimson:36,darujhistan:55,freecities:30,capustan:28,moranth:30,pannion:60,barghast:35,seguleh:14},stacks:[["G\xF3ry Tahlyn","malazan",50],["Genabaris","malazan",30],["Mott","brood",35],["R\xF3wnina Rhivi","brood",25],["Dhavran","andii",24],["Pale","pale",22],["Darujhistan","darujhistan",35]],heroes:[["dujek","G\xF3ry Tahlyn"],["whiskeyjack","G\xF3ry Tahlyn"],["quickben","G\xF3ry Tahlyn"],["kalam","G\xF3ry Tahlyn"],["fiddler","G\xF3ry Tahlyn"],["tayschrenn","G\xF3ry Tahlyn"],["tattersail","G\xF3ry Tahlyn"],["paran","Genabaris"],["lorn","Genabaris"],["tool","Genabaris"],["rake","Dhavran"],["korlat","Dhavran"],["brood","Mott"],["kallor","R\xF3wnina Rhivi"],["kazz","Puszcza Czarnego Psa"],["baruk","Darujhistan"],["vorcan","Darujhistan"],["kruppe","Darujhistan"],["jelarkan","Capustan"],["seer","Coral"],["kulpath","Bastion"]],wars:[["malazan","pale"],["malazan","andii"],["malazan","brood"],["malazan","crimson"]],alliances:[["pale","andii"],["andii","brood"],["brood","crimson"],["malazan","moranth"]],relations:[["malazan","darujhistan",-25],["darujhistan","andii",10],["pannion","freecities",-30],["pannion","capustan",-40]],sworn:[["malazan","crimson"]],playable:["malazan","andii","brood","darujhistan","crimson"],capitals:{pannion:"Coral",darujhistan:"Darujhistan"},goals:{malazan:{type:"hold",places:["Pale","Darujhistan"],text:"Zdob\u0105d\u017A Pale i Darujhistan."},andii:{type:"survive",places:["Darujhistan"],until:40,keepFaction:"darujhistan",text:"Nie pozw\xF3l Imperium zdoby\u0107 Darujhistanu przez 40 miesi\u0119cy."},brood:{type:"hold",places:["Pale","Genabaris"],text:"Wyp\u0119d\u017A Imperium z p\xF3\u0142nocy: zdob\u0105d\u017A Pale i Genabaris."},darujhistan:{type:"survive",places:["Darujhistan"],until:40,text:"Utrzymaj Darujhistan przez 40 miesi\u0119cy."},crimson:{type:"hold",places:["Nathilog","Genabaris"],text:"Uderz w serce Imperium na Genabackis: zdob\u0105d\u017A Nathilog i Genabaris."}},events:[{turn:8,type:"war",a:"malazan",b:"darujhistan",aiOnly:!0,text:"Cesarzowa wydaje rozkaz: po Pale przyszed\u0142 czas na Darujhistan. Armie Imperium ruszaj\u0105 na po\u0142udnie."},{turn:9,type:"spawn",f:"jaghut",place:"Wzg\xF3rza Gadrobi",hero:"raest",units:40,n:1,text:"Pod Wzg\xF3rzami Gadrobi p\u0119ka piecz\u0119\u0107 kurhanu. Jaghucki Tyran Raest budzi si\u0119 po tysi\u0105cach lat \u2013 a jego l\xF3d rusza ku Darujhistanowi."}]},{id:"bramy",n:2,title:"Bramy Domu Umar\u0142ych",book:"Tom II",focus:["sevencities","otataral"],view:[192,42,2.4],intro:"Siedem Miast. Proroctwo spe\u0142nia si\u0119: Sha\u2019ik wznosi Wicher w pustyni Raraku i ca\u0142a kraina staje w ogniu. W Hissarze Pi\u0119\u015B\u0107 Coltaine zbiera Si\xF3dm\u0105 Armi\u0119 i tysi\u0105ce uchod\u017Ac\xF3w. Droga do Aren jest d\u0142uga \u2013 a ka\u017Cdy jej krok b\u0119dzie op\u0142acony krwi\u0105.",owners:{aren:"malazan",hissar:"malazan",ehrlitan:"malazan",karakarang:"malazan",otataral:"malazan",raraku:"apocalypse",gdanisban:"apocalypse",panpotsun:"apocalypse",yghatan:"apocalypse",ugarat:"apocalypse",mersin:"apocalypse",polnoc:"apocalypse",sialk:"korbolo",karashimesh:"korbolo",ubaryd:"korbolo",vathar:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},armies:{malazan:110,apocalypse:150,korbolo:85},stacks:[["Hissar","malazan",55],["Aren","malazan",30],["\u015Awi\u0119ta Pustynia Raraku","apocalypse",50],["Sialk","korbolo",45]],heroes:[["coltaine","Hissar"],["duiker","Hissar"],["bult","Hissar"],["sormo","Hissar"],["nilnether","Hissar"],["pormqual","Aren"],["blistig","Aren"],["fiddler","Ehrlitan"],["kalam","Ehrlitan"],["shaik","\u015Awi\u0119ta Pustynia Raraku"],["leoman","\u015Awi\u0119ta Pustynia Raraku"],["toblakai","Lato Revae"],["bidithal","\u015Awi\u0119ta Pustynia Raraku"],["korbolo","Sialk"],["kamist","Sialk"]],wars:[["malazan","apocalypse"],["malazan","korbolo"]],alliances:[["apocalypse","korbolo"]],sworn:[["malazan","apocalypse"],["malazan","korbolo"]],playable:["malazan","apocalypse","korbolo"],capitals:{malazan:"Aren",apocalypse:"\u015Awi\u0119ta Pustynia Raraku",korbolo:"Sialk"},goals:{malazan:{type:"reach",hero:"coltaine",place:"Aren",keep:["Aren"],text:"\u0141a\u0144cuch Ps\xF3w: doprowad\u017A Coltaine\u2019a z Hissaru do Aren i utrzymaj miasto."},apocalypse:{type:"hold",places:["Aren","Hissar"],text:"Wyzw\xF3l Siedem Miast: zdob\u0105d\u017A Aren i Hissar."},korbolo:{type:"kill",hero:"coltaine",text:"Zniszcz Coltaine\u2019a i jego \u0141a\u0144cuch Ps\xF3w."}},events:[{turn:4,type:"whirlwind",f:"apocalypse",text:"Wicher ro\u015Bnie nad Raraku. Pustynia staje si\u0119 twierdz\u0105 Sha\u2019ik \u2013 ka\u017Cdy, kto j\u0105 najedzie, walczy z sam\u0105 bogini\u0105."}]},{id:"wspomnienia",n:3,title:"Wspomnienia lodu",book:"Tom III",focus:["genabackis"],view:[251,52,2.6],intro:"Genabackis, rok po upadku Pale. Dujek Jednor\u0119ki, wyj\u0119ty spod prawa przez cesarzow\u0105, zawiera niepewny sojusz z Caladanem Broodem i Anomanderem Rake\u2019em. Wsp\xF3lny wr\xF3g ro\u015Bnie na po\u0142udniu: Domena Pannionu, kt\xF3rej armie stoj\u0105 ju\u017C pod Capustanem.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",pale:"malazan",tahlyn:"malazan",mott:"brood",blackdog:"brood",rhivi:"brood",barghast:"barghast",darujhistan:"darujhistan",gadrobi:"darujhistan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",moranth:"moranth",capustan:"capustan",pannion:"pannion",lamatath:"pannion",dwelling:"wild",cursed:"wild",elingarth:"wild",galatan:"wild",seguleh:"seguleh"},areas:[["Las Chmur","andii",1,{over:!0}],["Dhavran","andii",1,{over:!0}]],armies:{malazan:120,andii:30,brood:100,barghast:50,darujhistan:50,freecities:20,moranth:30,capustan:50,pannion:190,seguleh:14},stacks:[["Pale","malazan",60],["Settar","pannion",60],["Coral","pannion",30],["R\xF3wnina Rhivi","brood",50]],heroes:[["dujek","Pale"],["whiskeyjack","Pale"],["quickben","Pale"],["paran","Pale"],["rake","Las Chmur"],["korlat","Las Chmur"],["brood","R\xF3wnina Rhivi"],["kallor","R\xF3wnina Rhivi"],["silverfox","R\xF3wnina Rhivi"],["humbrall","G\xF3ry Barghast\xF3w"],["jelarkan","Capustan"],["brukhalian","Capustan"],["itkovian","Capustan"],["baruk","Darujhistan"],["seer","Coral"],["kulpath","Settar"],["anaster","Las Palat"],["kellhunters","Bastion"]],wars:[["pannion","capustan"],["pannion","malazan"],["pannion","brood"],["pannion","andii"],["pannion","barghast"]],alliances:[["malazan","brood"],["brood","andii"],["malazan","moranth"]],relations:[["malazan","andii",20],["capustan","malazan",15],["capustan","brood",15]],sworn:[["pannion","capustan"]],playable:["malazan","brood","andii","capustan","pannion","barghast"],capitals:{pannion:"Coral",malazan:"Pale",brood:"R\xF3wnina Rhivi",andii:"Las Chmur"},goals:{malazan:{type:"hold",places:["Coral"],text:"Zniszcz Domen\u0119 Pannionu: zdob\u0105d\u017A Coral, siedzib\u0119 Wieszcza."},brood:{type:"hold",places:["Coral"],text:"Zniszcz Domen\u0119 Pannionu: zdob\u0105d\u017A Coral."},andii:{type:"hold",places:["Coral"],text:"Rozbij pot\u0119g\u0119 Wieszcza: zdob\u0105d\u017A Coral."},capustan:{type:"survive",places:["Capustan"],until:16,text:"Przetrwaj obl\u0119\u017Cenie Capustanu przez 16 miesi\u0119cy, a\u017C nadejdzie odsiecz."},pannion:{type:"hold",places:["Capustan","Darujhistan"],text:"Zdob\u0105d\u017A Capustan i Darujhistan."},barghast:{type:"hold",places:["Capustan","Settar"],text:"Poprowad\u017A klany do zwyci\u0119stwa: zdob\u0105d\u017A Settar i Capustan."}},events:[{turn:7,type:"spawn",f:"imass",place:"R\xF3wnina Rhivi",hero:"pran",units:60,n:1,allies:["brood","malazan","andii"],wars:["pannion"],text:"Wezwanie Srebrnej Lisicy zostaje wys\u0142uchane. Z py\u0142u r\xF3wnin powstaj\u0105 T\u2019lan Imass \u2013 nieumar\u0142a armia, kt\xF3ra idzie na wojn\u0119 po stronie sojuszu."}]},{id:"lancuchy",n:4,title:"Dom \u0142a\u0144cuch\xF3w",book:"Tom IV",focus:["sevencities","otataral"],view:[190,44,2.4],intro:"Siedem Miast. Przyboczna Tavore l\u0105duje w Aren z Czternast\u0105 Armi\u0105 \u2013 rekrutami, kt\xF3rzy nigdy nie widzieli wojny. Przed nimi pustynia Raraku i ob\xF3z odrodzonej Sha\u2019ik, w kt\xF3rym zdrada ro\u015Bnie szybciej ni\u017C Wicher.",names:{malazan:"Czternasta Armia"},owners:{aren:"malazan",ehrlitan:"malazan",hissar:"malazan",ubaryd:"malazan",sialk:"malazan",karakarang:"malazan",otataral:"malazan",raraku:"apocalypse",panpotsun:"apocalypse",gdanisban:"apocalypse",ugarat:"apocalypse",karashimesh:"apocalypse",polnoc:"apocalypse",yghatan:"korbolo",mersin:"korbolo",vathar:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},armies:{malazan:130,apocalypse:150,korbolo:60},stacks:[["Aren","malazan",80],["\u015Awi\u0119ta Pustynia Raraku","apocalypse",70],["Y\u2019Ghatan","korbolo",30]],heroes:[["tavore","Aren"],["gamet","Aren"],["keneb","Aren"],["temul","Aren"],["nilnether","Aren"],["fiddler","Aren"],["blistig","Aren"],["shaik2","\u015Awi\u0119ta Pustynia Raraku"],["leoman","\u015Awi\u0119ta Pustynia Raraku"],["toblakai","Lato Revae"],["bidithal","\u015Awi\u0119ta Pustynia Raraku"],["mathok","G\u2019danisban"],["loric","Pan\u2019potsun"],["korbolo","Y\u2019Ghatan"],["kamist","Mersin"]],wars:[["malazan","apocalypse"],["malazan","korbolo"]],alliances:[["apocalypse","korbolo"]],sworn:[["malazan","apocalypse"]],whirlwind:["apocalypse"],playable:["malazan","apocalypse","korbolo"],capitals:{malazan:"Aren",apocalypse:"\u015Awi\u0119ta Pustynia Raraku",korbolo:"Y\u2019Ghatan"},goals:{malazan:{type:"hold",places:["\u015Awi\u0119ta Pustynia Raraku"],text:"Zga\u015B Wicher: zdob\u0105d\u017A \u015Awi\u0119t\u0105 Pustyni\u0119 Raraku."},apocalypse:{type:"kill",hero:"tavore",text:"Zemsta Wybranej: zg\u0142ad\u017A Przyboczn\u0105 Tavore."},korbolo:{type:"hold",places:["Aren"],text:"Gra na dwa fronty: zdob\u0105d\u017A Aren."}},events:[{turn:3,type:"reinforce",f:"malazan",place:"Aren",hero:"gall",units:20,u:"mal_khu",text:"Khundryle Spalonych \u0141ez przybywaj\u0105 do Aren. Gall przysi\u0119ga Przybocznej swoje w\u0142\xF3cznie \u2013 i swoje \u0142zy."},{turn:10,type:"betray",f:"korbolo",vs:["apocalypse"],text:"Spisek Korbolo Doma i Kamista Reloe wychodzi na jaw. Psob\xF3jcy obracaj\u0105 miecze przeciw Wybranej."}]},{id:"przyplywy",n:5,title:"Przyp\u0142ywy nocy",book:"Tom V",focus:["lether"],view:[52,128,2.7],intro:"Daleki zach\xF3d, inny \u015Bwiat. Kr\xF3lestwo Letheru zbli\u017Ca si\u0119 do siedmiu stuleci swojego panowania \u2013 czasu, w kt\xF3rym ma si\u0119 odrodzi\u0107 imperium. Na p\xF3\u0142nocy Kr\xF3l-Czarnoksi\u0119\u017Cnik Hannan Mosag jednoczy plemiona Tiste Edur. Najm\u0142odszy z Sengar\xF3w podnosi miecz, kt\xF3ry odmieni wszystko.",owners:{letheras:"lether",trate:"lether",rennis:"lether",gedry:"lether",truce:"lether",karn:"lether",dracons:"lether",korshenn:"lether",daliban:"lether",bluerose:"lether",drene:"lether",kryn:"lether",edur:"edur",gothos:"edur",awl:"awl",bolkando:"bolkando",saphinand:"bolkando",akryn:"wild",drhasilhani:"wild",wastes:"wild"},armies:{lether:150,edur:140,awl:40,bolkando:45},stacks:[["Wioska Hiroth","edur",60],["Letheras","lether",40],["Trate","lether",30]],heroes:[["ezgara","Letheras"],["brys","Letheras"],["kuruqan","Letheras"],["tehol","Letheras"],["bugg","Letheras"],["unnutal","High Fort"],["moroch","Trate"],["hannan","Wioska Hiroth"],["rhulad","Wioska Hiroth"],["trull","Wioska Hiroth"],["fear","Wioska Hiroth"],["binadas","Ziemie plemion Tiste Edur"],["udinaas","Wioska Hiroth"],["tomad","Ziemie plemion Tiste Edur"]],wars:[["edur","lether"]],relations:[["lether","awl",-40],["lether","bolkando",-10]],sworn:[["edur","lether"]],playable:["edur","lether"],capitals:{lether:"Letheras",edur:"Wioska Hiroth",awl:"Awl\u2019dan"},goals:{edur:{type:"hold",places:["Letheras"],text:"Podbij Lether: zdob\u0105d\u017A stolic\u0119, Letheras."},lether:{type:"hold",places:["Wioska Hiroth"],text:"Z\u0142am Edur, zanim urosn\u0105 w si\u0142\u0119: zdob\u0105d\u017A Wiosk\u0119 Hiroth."}},events:[{turn:6,type:"buff",f:"edur",quality:.1,text:"Rhulad Sengar umiera i powstaje zn\xF3w \u2013 silniejszy. Edur zaczynaj\u0105 ba\u0107 si\u0119 swojego cesarza bardziej ni\u017C wrog\xF3w."}]},{id:"lowcy",n:6,title:"\u0141owcy ko\u015Bci",book:"Tom VI",focus:["sevencities","otataral"],view:[184,40,2.4],intro:"Siedem Miast po upadku Wichru. Leoman od Cep\xF3w z ostatnimi wiernymi ucieka do Y\u2019Ghatan. Za nim id\u0105 \u0141owcy Ko\u015Bci \u2013 armia Przybocznej, kt\xF3ra jeszcze nie wie, jak wysok\u0105 cen\u0119 zap\u0142aci za to miasto. W portach szerzy si\u0119 zaraza.",names:{malazan:"\u0141owcy Ko\u015Bci"},owners:{aren:"malazan",raraku:"malazan",vathar:"malazan",ehrlitan:"malazan",hissar:"malazan",ubaryd:"malazan",sialk:"malazan",karashimesh:"malazan",gdanisban:"malazan",panpotsun:"malazan",karakarang:"malazan",otataral:"malazan",yghatan:"leoman",ugarat:"wild",mersin:"wild",polnoc:"wild",jhag:"wild",olphara:"wild",yathalban:"wild",sepik:"wild",dhebel:"wild",maadil:"wild",bandiko:"wild",wjhag:"wild",greatdry:"wild"},areas:[["Y\u2019Ghatan","leoman",4,{over:!0}]],armies:{malazan:130,leoman:55},stacks:[["\u015Awi\u0119ta Pustynia Raraku","malazan",60],["Y\u2019Ghatan","leoman",40]],heroes:[["tavore","\u015Awi\u0119ta Pustynia Raraku"],["keneb","\u015Awi\u0119ta Pustynia Raraku"],["fiddler","\u015Awi\u0119ta Pustynia Raraku"],["kalam","\u015Awi\u0119ta Pustynia Raraku"],["quickben","\u015Awi\u0119ta Pustynia Raraku"],["gesler","Lato Revae"],["lostara","Lato Revae"],["blistig","Aren"],["leoman","Y\u2019Ghatan","leoman"],["corabb","Y\u2019Ghatan"]],wars:[["malazan","leoman"]],sworn:[["malazan","leoman"]],playable:["malazan","leoman"],capitals:{malazan:"Aren",leoman:"Y\u2019Ghatan"},goals:{malazan:{type:"hold",places:["Y\u2019Ghatan","Ugarat"],text:"Doko\u0144cz wojn\u0119: zdob\u0105d\u017A Y\u2019Ghatan i Ugarat."},leoman:{type:"survive",places:["Y\u2019Ghatan"],until:30,text:"Utrzymaj Y\u2019Ghatan przez 30 miesi\u0119cy."}},events:[{turn:4,type:"reinforce",f:"malazan",place:"Aren",hero:"dujek",units:40,text:"Do Aren przybywa armia Dujeka Jednor\u0119kiego \u2013 stara gwardia Genabackis staje u boku \u0141owc\xF3w Ko\u015Bci."},{turn:8,type:"plague",continent:"sevencities",loss:.15,kill:"dujek",text:"Zaraza Polieli przetacza si\u0119 przez porty Siedmiu Miast. Umieraj\u0105 tysi\u0105ce \u2013 w\u015Br\xF3d nich Dujek Jednor\u0119ki."},{turn:11,type:"spawn",f:"edur",place:"Ahol Tapur",units:30,n:1,monster:!0,text:"U wybrze\u017Cy pojawiaj\u0105 si\u0119 czarne okr\u0119ty Tiste Edur. Naje\u017Ad\u017Acy z dalekiego zachodu szukaj\u0105 silnych wojownik\xF3w dla swojego cesarza."}]},{id:"wicher",n:7,title:"Wicher \u015Bmierci",book:"Tom VII",focus:["lether"],view:[52,128,2.7],intro:"Lether pod rz\u0105dami Tiste Edur. Cesarz Tysi\u0105ca \u015Amierci czeka na pojedynkowicz\xF3w z ca\u0142ego \u015Bwiata, Patrioci torturuj\u0105 ka\u017Cdego, kto my\u015Bli inaczej, a na wschodzie Czerwona Maska wzywa klany Awl na wojn\u0119. Na zachodnim wybrze\u017Cu l\u0105duj\u0105 \u0141owcy Ko\u015Bci.",names:{edur:"Imperium Tiste Edur",malazan:"\u0141owcy Ko\u015Bci"},owners:{letheras:"edur",trate:"edur",rennis:"edur",gedry:"edur",truce:"edur",karn:"edur",korshenn:"edur",daliban:"edur",bluerose:"edur",drene:"edur",kryn:"edur",edur:"edur",gothos:"edur",awl:"awl",akryn:"awl",bolkando:"bolkando",saphinand:"bolkando",drhasilhani:"wild",wastes:"wild"},areas:[["Fire","malazan",4,{over:!0}]],armies:{edur:135,awl:60,bolkando:45,malazan:100},stacks:[["Fire","malazan",80],["Letheras","edur",40],["Awl\u2019dan","awl",30]],heroes:[["rhulad","Letheras"],["tribangnol","Letheras"],["karos","Letheras"],["hannan","Ziemie plemion Tiste Edur"],["bivatt","Drene"],["redmask","Awl\u2019dan"],["kchain_guard","Awl\u2019dan"],["tavore","Fire"],["fiddler","Fire"],["quickben","Fire"],["keneb","Fire"],["hedge","Fire"],["lostara","Fire"],["blistig","Fire"],["sinn","Fire"],["gesler","Fire"]],wars:[["malazan","edur"],["awl","edur"]],relations:[["malazan","awl",30]],sworn:[["malazan","edur"]],playable:["malazan","edur","awl"],capitals:{edur:"Letheras",awl:"Awl\u2019dan",malazan:"Fire"},goals:{malazan:{type:"hold",places:["Letheras"],text:"Zdob\u0105d\u017A Letheras i zako\u0144cz panowanie Cesarza Tysi\u0105ca \u015Amierci."},edur:{type:"destroy",faction:"malazan",text:"Zniszcz naje\u017Ad\u017Ac\xF3w zza morza."},awl:{type:"hold",places:["Drene","Niebieska R\xF3\u017Ca"],text:"Odzyskaj ziemie przodk\xF3w: zdob\u0105d\u017A Drene i Niebiesk\u0105 R\xF3\u017C\u0119."}},events:[{turn:4,type:"reinforce",f:"malazan",place:"Fire",units:25,u:"mal_mar",text:"Na wybrze\u017Cu l\u0105duj\u0105 kolejne oddzia\u0142y piechoty morskiej. \u0141owcy Ko\u015Bci zbieraj\u0105 si\u0119 w jedn\u0105 pi\u0119\u015B\u0107."},{turn:7,type:"buff",f:"edur",quality:-.15,text:"Imperium gnije od \u015Brodka. Letheryjscy \u017Co\u0142nierze dezerteruj\u0105, a Edur, rozproszeni po ca\u0142ym kraju, trac\u0105 wiar\u0119 w swojego szalonego cesarza."},{turn:10,type:"econ",f:"edur",gold:0,mul:.6,turns:6,text:"Tehol Beddict ko\u0144czy swoje dzie\u0142o: skarbiec imperium pustoszeje w jedn\u0105 noc, a d\u0142ugi przestaj\u0105 cokolwiek znaczy\u0107."}]},{id:"myto",n:8,title:"Myto Ogar\xF3w",book:"Tom VIII",focus:["genabackis"],view:[249,58,2.8],intro:"Genabackis kilka lat po upadku Pannionu. Tiste Andii osiedli w Czarnym Koralu, Darujhistan \u017Cyje w pokoju, kt\xF3ry pachnie zgnilizn\u0105, a w Bastionie ro\u015Bnie kult Umieraj\u0105cego Boga. Wielu przybywa do Miasta B\u0142\u0119kitnego Ognia, by umrze\u0107 \u2013 lub by zabi\u0107.",owners:{genabaris:"malazan",nathilog:"malazan",laederon:"malazan",owndos:"malazan",oldking:"malazan",reach:"malazan",pale:"malazan",tahlyn:"malazan",darujhistan:"darujhistan",gadrobi:"darujhistan",dwelling:"darujhistan",freecities:"freecities",stannis:"freecities",saltoan:"freecities",capustan:"capustan",moranth:"moranth",barghast:"barghast",seguleh:"seguleh",mott:"wild",blackdog:"wild",rhivi:"wild",pannion:"wild",lamatath:"wild",cursed:"wild",elingarth:"wild",galatan:"wild"},areas:[["Coral","andii",4,{over:!0}],["Bastion","dyinggod",4,{over:!0}]],armies:{andii:45,darujhistan:60,dyinggod:70,malazan:80,freecities:30,capustan:25,moranth:25,barghast:30,seguleh:14},stacks:[["Coral","andii",25],["Bastion","dyinggod",40],["Darujhistan","darujhistan",30]],heroes:[["rake","Coral"],["spinnock","Coral"],["endest","Coral"],["kruppe","Darujhistan"],["baruk","Darujhistan"],["vorcan","Darujhistan"],["rallick","Darujhistan"],["gorlas","Darujhistan"],["dgpriest","Bastion"]],wars:[["andii","dyinggod"]],relations:[["darujhistan","dyinggod",-20],["darujhistan","malazan",-10]],sworn:[["andii","dyinggod"]],playable:["andii","darujhistan","dyinggod"],capitals:{andii:"Coral",dyinggod:"Bastion",darujhistan:"Darujhistan"},goals:{andii:{type:"destroy",faction:"dyinggod",text:"Zniszcz kult Umieraj\u0105cego Boga."},darujhistan:{type:"survive",places:["Darujhistan"],until:30,text:"Utrzymaj Darujhistan przez 30 miesi\u0119cy."},dyinggod:{type:"hold",places:["Coral"],text:"Szerz sen boga: zdob\u0105d\u017A Czarny Koral."}},events:[{turn:6,type:"spawn",f:"hounds",place:"Wzg\xF3rza Gadrobi",units:25,n:1,text:"Noc\u0105 na wzg\xF3rzach wyj\u0105 Ogary \u015Awiat\u0142a. Bia\u0142e bestie z innego \u015Bwiata p\u0119dz\u0105 ku \u015Bwiat\u0142om Darujhistanu."},{turn:16,type:"heroLeave",hero:"rake",f:"andii",quality:.25,text:"Anomander Rake odchodzi, by dokona\u0107 tego, co zaplanowa\u0142 od wiek\xF3w. Matka Ciemno\u015B\u0107 zwraca twarz ku swoim dzieciom \u2013 Andii czuj\u0105 jej obecno\u015B\u0107 w ka\u017Cdej walce."}]},{id:"pyl",n:9,title:"Py\u0142 sn\xF3w",book:"Tom IX",focus:["lether","pustkowia","kolanse"],view:[74,132,2.2],intro:"Lether pod rz\u0105dami kr\xF3la Tehola. \u0141owcy Ko\u015Bci wyruszaj\u0105 na wsch\xF3d, przez Pustkowia, ku krainie, kt\xF3rej nikt nie zna \u2013 a z nimi sojusznicy, kt\xF3rzy sami nie wiedz\u0105, dlaczego id\u0105. Na wschodnich r\xF3wninach Barghastowie Bia\u0142ych Twarzy szukaj\u0105 wojny.",names:{lether:"Kr\xF3lestwo Tehola",malazan:"\u0141owcy Ko\u015Bci"},owners:{letheras:"lether",trate:"lether",rennis:"lether",gedry:"lether",truce:"lether",karn:"lether",dracons:"lether",korshenn:"lether",daliban:"lether",bluerose:"lether",kryn:"lether",gothos:"lether",drene:"lether",edur:"edur",bolkando:"bolkando",saphinand:"bolkando",awl:"barghast",akryn:"barghast",drhasilhani:"wild",wastes:"wild",glass:"wild",kolanse:"assail",estobanse:"assail",elan:"assail",kingdom:"assail",korbanse:"assail",pelas:"assail"},areas:[["Drene","malazan",4,{over:!0,skipRoot:!0}],["Pola Saphinand","wild",1,{over:!0}]],armies:{lether:120,malazan:110,bolkando:60,barghast:120,assail:120,edur:30},stacks:[["Wybrze\u017Ce Drene","malazan",80],["Awl\u2019dan","barghast",60],["Kolanse","assail",40]],heroes:[["tavore","Drene"],["fiddler","Drene"],["quickben","Drene"],["keneb","Drene"],["hedge","Drene"],["lostara","Drene"],["ruthan","Drene"],["sinn","Drene"],["gall","Drene"],["krughava","Drene"],["tehol","Letheras"],["bugg","Letheras"],["brys","Letheras"],["abrastal","Bolkando"],["spax","Bolkando"],["tool","Awl\u2019dan","barghast"],["pure","Kolanse"]],wars:[["barghast","bolkando"],["barghast","lether"]],alliances:[["malazan","lether"],["lether","bolkando"],["malazan","bolkando"]],sworn:[["barghast","bolkando"]],playable:["malazan","barghast","bolkando","lether"],capitals:{lether:"Letheras",barghast:"Awl\u2019dan",assail:"Kolanse",bolkando:"Bolkando"},goals:{malazan:{type:"reach",hero:"tavore",place:"Szklana Pustynia",text:"Doprowad\u017A Przyboczn\u0105 przez Pustkowia na Szklan\u0105 Pustyni\u0119."},barghast:{type:"hold",places:["Drene","Bolkando"],text:"Zdob\u0105d\u017A Drene i Bolkando."},bolkando:{type:"destroy",faction:"barghast",text:"Rozbij Barghast\xF3w Bia\u0142ych Twarzy."},lether:{type:"survive",places:["Letheras","Drene"],until:30,keepFaction:"malazan",text:"Nie oddaj Letheras ani Drene przez 30 miesi\u0119cy."}},events:[{turn:5,type:"heroDie",hero:"tool",text:"Onos T\u2019oolan ginie zdradzony przez w\u0142asny lud. Barghastowie Bia\u0142ych Twarzy trac\u0105 wodza \u2013 i dusz\u0119."},{turn:9,type:"spawn",f:"nahruk",place:"Szklana Pustynia",units:50,n:2,text:"Z opar\xF3w Szklanej Pustyni wy\u0142ania si\u0119 armia Nah\u2019ruk \u2013 K\u2019Chain Che\u2019Malle maszeruj\u0105cy w idealnym szyku."}]},{id:"okaleczony",n:10,title:"Okaleczony B\xF3g",book:"Tom X",focus:["kolanse","pustkowia"],view:[108,137,3.4],intro:"Kolanse. \u0141owcy Ko\u015Bci wychodz\u0105 ze Szklanej Pustyni jako cienie samych siebie. Na po\u0142udniu maszeruje Zast\u0119p \u2013 armie Letheru i Bolkando z wiernymi Szarymi He\u0142mami. W twierdzach Forkrul Assail bije serce okaleczonego boga, a bogowie wszystkich \u015Bwiat\xF3w patrz\u0105, kto je uwolni.",names:{malazan:"\u0141owcy Ko\u015Bci",lether:"Zast\u0119p"},owners:{kolanse:"assail",estobanse:"assail",elan:"assail",kingdom:"assail",korbanse:"assail",pelas:"assail",glass:"malazan",bolkando:"lether",wastes:"wild",awl:"wild"},areas:[["P\xF3\u0142nocna Cytadela","perish",3,{over:!0}]],armies:{assail:110,malazan:90,lether:100,perish:40},stacks:[["Szklana Pustynia","malazan",65],["Kolanse","assail",45]],heroes:[["tavore","Szklana Pustynia"],["fiddler","Szklana Pustynia"],["quickben","Szklana Pustynia"],["hedge","Szklana Pustynia"],["ruthan","Szklana Pustynia"],["sinn","Szklana Pustynia"],["lostara","Szklana Pustynia"],["brys","Pustkowia","lether"],["abrastal","Pustkowia","lether"],["spax","Pustkowia","lether"],["krughava","Pustkowia","lether"],["tanakalian","P\xF3\u0142nocna Cytadela"],["pure","Kolanse"]],wars:[["malazan","assail"],["lether","assail"]],alliances:[["malazan","lether"],["malazan","perish"],["lether","perish"]],sworn:[["malazan","assail"],["lether","assail"]],playable:["malazan","lether","assail"],capitals:{assail:"Kolanse",perish:"P\xF3\u0142nocna Cytadela",malazan:"Szklana Pustynia"},goals:{malazan:{type:"hold",places:["Kolanse"],text:"Zdob\u0105d\u017A Kolanse i uwolnij serce okaleczonego boga."},lether:{type:"hold",places:["Kolanse"],text:"Poprowad\u017A Zast\u0119p do Kolanse."},assail:{type:"kill",hero:"tavore",text:"Sprawiedliwo\u015B\u0107 Assail: zg\u0142ad\u017A Przyboczn\u0105 Tavore."}},events:[{turn:5,type:"betray",f:"perish",vs:["malazan","lether"],ally:"assail",text:"Tanakalian \u0142amie przysi\u0119g\u0119 Szarych He\u0142m\xF3w. Perish przechodz\u0105 na stron\u0119 Forkrul Assail i uderzaj\u0105 na dawnych sojusznik\xF3w."}]}],za=[{id:"knight_dark",name:"Rycerz Wysokiego Domu Ciemno\u015Bci",house:"Ciemno\u015B\u0107",col:"#26283a",sym:"moon",text:"Karta Syna Ciemno\u015Bci. Tam, gdzie pada jej cie\u0144, wojownicy walcz\u0105 z podw\xF3jn\u0105 zaciek\u0142o\u015Bci\u0105.",effect:"darkness"},{id:"queen_dreams",name:"Kr\xF3lowa Sn\xF3w",house:"\u017Bycie",col:"#2f5a3a",sym:"star",text:"Kr\xF3lowa Wysokiego Domu \u017Bycia zsy\u0142a sny, kt\xF3re lecz\u0105 rany i budz\u0105 nadziej\u0119.",effect:"heal"},{id:"hood",name:"Kaptur, Kr\xF3l Wysokiego Domu \u015Amierci",house:"\u015Amier\u0107",col:"#2b2b2b",sym:"skull",text:"Pan \u015Amierci zbiera \u017Cniwo. Zaraza przychodzi tam, gdzie gromadz\u0105 si\u0119 armie.",effect:"plague"},{id:"shadowthrone",name:"Cienio\u0144, Kr\xF3l Wysokiego Domu Cienia",house:"Cie\u0144",col:"#3a3550",sym:"eye",text:"W\u0142adca Cienia knuje. Dwie pot\u0119gi, kt\xF3re ufa\u0142y sobie wczoraj, dzi\u015B patrz\u0105 na siebie spode \u0142ba.",effect:"scheme"},{id:"cotillion",name:"Kotylion, Skrytob\xF3jca Wysokiego Domu Cienia",house:"Cie\u0144",col:"#3a3550",sym:"sword",text:"Patron skrytob\xF3jc\xF3w si\u0119ga po n\xF3\u017C. Jeden z wielkich tego \u015Bwiata nie obudzi si\u0119 jutro bez rany.",effect:"assassinate"},{id:"hound",name:"Ogar Cienia",house:"Cie\u0144",col:"#3a3550",sym:"dog",text:"Ogary Cienia wypadaj\u0105 z mroku i poluj\u0105 na wszystko, co spotkaj\u0105 na swojej drodze.",effect:"hounds"},{id:"oponn",name:"Oponn, Bli\u017Ani\u0119ta Losu",house:"Niezwi\u0105zane",col:"#6b5a23",sym:"coin",text:"Bli\u017Aniacze b\u0142azny przypadku rzucaj\u0105 monet\u0105. Jednym los sprzyja, innym odbiera wszystko.",effect:"luck"},{id:"obelisk",name:"Obelisk",house:"Niezwi\u0105zane",col:"#5a4a3a",sym:"tower",text:"Karta przeznaczenia i ziemi. \u015Api\u0105ca bogini porusza si\u0119 we \u015Bnie \u2013 ziemia daje plon albo dr\u017Cy.",effect:"earth"},{id:"throne",name:"Tron",house:"Niezwi\u0105zane",col:"#6a5520",sym:"crown",text:"W\u0142adza szuka prawowitego w\u0142a\u015Bciciela. Najsilniejszy umacnia swoje rz\u0105dy.",effect:"throne"},{id:"crown",name:"Korona",house:"Niezwi\u0105zane",col:"#6a5520",sym:"crown",text:"Bogactwo i w\u0142adza przep\u0142ywaj\u0105 do tych, kt\xF3rzy umiej\u0105 je przyj\u0105\u0107.",effect:"crown"},{id:"sceptre",name:"Ber\u0142o",house:"Niezwi\u0105zane",col:"#5d4a1e",sym:"sword",text:"Wola w\u0142adcy staje si\u0119 prawem: rekruci zg\u0142aszaj\u0105 si\u0119 ch\u0119tniej, a bro\u0144 tanieje.",effect:"sceptre"},{id:"orb",name:"Kula",house:"Niezwi\u0105zane",col:"#3e5560",sym:"circle",text:"Karta jasnowidzenia. Magowie widz\u0105 wyra\u017Aniej, a ich moc ro\u015Bnie.",effect:"orb"}],Il=[["Imperium Malaza\u0144skie","Za\u0142o\u017Cone przez Kellanveda i Tancerza na wyspie Malaz, podbi\u0142o Quon Tali, Siedem Miast i p\xF3\u0142noc Genabackis. Po ich znikni\u0119ciu rz\u0105dzi cesarzowa Laseen. Armia Imperium \u0142\u0105czy legiony, kadry mag\xF3w, saper\xF3w i oddzia\u0142y specjalne \u2013 jak Podpalacze Most\xF3w, a p\xF3\u017Aniej \u0141owcy Ko\u015Bci."],["Groty","\u015Acie\u017Cki mocy, z kt\xF3rych czerpi\u0105 magowie: m.in. Thyr, Denul (uzdrawianie), Meanas (cie\u0144 i iluzja), Mockra (umys\u0142), Rashan (ciemno\u015B\u0107), Serc (niebo), D\u2019riss (ziemia). Starsze rasy w\u0142adaj\u0105 grotami pradawnymi: Kurald Galain Tiste Andii, Kurald Emurlahn Tiste Edur, Tellann T\u2019lan Imass, Omtose Phellack Jaghut\xF3w. W grze magowie zasilaj\u0105 Moc frakcji, wzmacniaj\u0105 armie w bitwie i rzucaj\u0105 czary."],["Otataral","Rdzawy minera\u0142, kt\xF3ry gasi ka\u017Cd\u0105 magi\u0119 wok\xF3\u0142 siebie. Wydobywa si\u0119 go na Wyspie Otataral. W prowincjach z otataralem i w pobli\u017Cu bohater\xF3w z otataralowym mieczem czary nie dzia\u0142aj\u0105."],["Talia Smok\xF3w","Talia kart, w kt\xF3rej moce \u015Bwiata uk\u0142adaj\u0105 si\u0119 w Domy: Ciemno\u015B\u0107, \u015Awiat\u0142o, \u017Bycie, \u015Amier\u0107, Cie\u0144 i karty niezwi\u0105zane. Wr\xF3\u017Cbici odczytuj\u0105 z niej przysz\u0142o\u015B\u0107, ale karty potrafi\u0105 te\u017C zmieni\u0107 bieg wydarze\u0144. W grze co kilka miesi\u0119cy odkrywa si\u0119 karta i jej moc dotyka \u015Bwiata."],["Amunicja Moranth\xF3w","Alchemiczne pociski Moranth\xF3w \u2013 od zapalaj\u0105cych po burz\u0105ce mury. Imperium otrzymuje je dzi\u0119ki sojuszowi z Moranthami; w grze daje to premi\u0119 przy szturmie na miasta, a saperzy z amunicj\u0105 s\u0105 najlepsz\u0105 broni\u0105 na mury."],["Wojska i klasy jednostek","Armie sk\u0142adaj\u0105 si\u0119 z oddzia\u0142\xF3w r\xF3\u017Cnych klas. Piechota jest trzonem armii, ci\u0119\u017Cka piechota i strzelcy broni\u0105 si\u0119 najlepiej, jazda rozstrzyga bitwy na otwartych r\xF3wninach, saperzy burz\u0105 mury, a magowie s\u0105 pot\u0119\u017Cni, dop\xF3ki nie trafi\u0105 na otataral. Elita ponosi mniejsze straty, a pospolite ruszenie ginie pierwsze. Ka\u017Cda frakcja ma w\u0142asne, znane z sagi oddzia\u0142y: Imperium \u2013 legionist\xF3w, piechot\u0119 morsk\u0105, saper\xF3w i jazd\u0119 Wickan; Capustan \u2013 Szare Miecze; Pannion \u2013 Tenescowri i Urdomen\xF3w; Szkar\u0142atna Gwardia \u2013 Zaprzysi\u0119\u017Conych."],["Ascendenci","Istoty, kt\xF3re przekroczy\u0142y granice \u015Bmiertelno\u015Bci, ale nie zosta\u0142y bogami \u2013 jak Anomander Rake czy Caladan Brood. W grze s\u0105 niemal niepokonani w bitwie i nie gin\u0105."],["Tiste Andii i Tiste Edur","Dzieci Matki Ciemno\u015Bci oraz ich krewniacy, Edur, zwi\u0105zani z Cieniem. Starsze od ludzi, d\u0142ugowieczne i zm\u0119czone wieczno\u015Bci\u0105 \u2013 a przy tym zdolne do wojen, kt\xF3re ludzie znaj\u0105 tylko z legend."],["T\u2019lan Imass i Jaghuci","Przed wiekami Imass z\u0142o\u017Cyli Rytua\u0142 Tellann, by sta\u0107 si\u0119 nie\u015Bmierteln\u0105 armi\u0105 i wyt\u0119pi\u0107 Jaghut\xF3w. Wojna trwa do dzi\u015B tam, gdzie budz\u0105 si\u0119 dawni tyrani."],["Siedem Miast","Kraina pusty\u0144, odhan\xF3w i \u015Bwi\u0119tych miast podbita przez Imperium. Proroctwo o Roku Dryjhny zapowiada jej powstanie pod wodz\u0105 Wybranej z pustyni Raraku."],["Domena Pannionu","Teokracja, kt\xF3ra w kilka lat wyros\u0142a na po\u0142udniowym wschodzie Genabackis. Wieszcz z wie\u017Cy w Coral rozsy\u0142a armie fanatyk\xF3w i g\u0142odne t\u0142umy Tenescowri."],["Lether","Kr\xF3lestwo na dalekim zachodzie, w kt\xF3rym wszystko przelicza si\u0119 na monety. D\u0142ugi wi\u0105\u017C\u0105 ludzi mocniej ni\u017C \u0142a\u0144cuchy, a lud pogardza tymi, kt\xF3rzy nie potrafi\u0105 zarabia\u0107. W grze Lether ma bogaty skarbiec."],["Forkrul Assail i Kolanse","Rasa s\u0119dzi\xF3w, dla kt\xF3rych r\xF3wnowaga jest wa\u017Cniejsza od \u017Cycia. W Kolanse zbudowali \u015Bwiat podporz\u0105dkowany swojej sprawiedliwo\u015Bci \u2013 i strzeg\u0105 w nim serca boga, kt\xF3rego inni bogowie str\u0105cili z nieba."],["Okaleczony B\xF3g","Obcy b\xF3g \u015Bci\u0105gni\u0119ty na ten \u015Bwiat i rozbity w upadku. Jego b\xF3l karmi kulty, a jego Dom \u0141a\u0144cuch\xF3w wci\u0105ga do Talii nowe karty: Kr\xF3la, Kalek\u0119, Tr\u0119dowatego, Rycerza\u2026"],["O mapie","Uk\u0142ad kontynent\xF3w, miast i krain odpowiada kanonicznej mapie \u015Bwiata Malaza\u0144skiej Ksi\u0119gi Poleg\u0142ych (mapa Adama Whiteheada na podstawie map Stevena Eriksona, Iana C. Esslemonta i Neila Gowera). Tekstura terenu i podzia\u0142 na prowincje zosta\u0142y przygotowane dla tej gry."]],Dl="Na podstawie cyklu \u201EMalaza\u0144ska Ksi\u0119ga Poleg\u0142ych\u201D Stevena Eriksona; \u015Bwiat stworzony przez Stevena Eriksona i Iana C. Esslemonta. Geografia \u015Bwiata wed\u0142ug mapy \u201EThe World of the Malazan Empire\u201D Adama Whiteheada (na podstawie map S. Eriksona, I.C. Esslemonta i N. Gowera). Wszystkie teksty w grze s\u0105 oryginalnymi streszczeniami przygotowanymi dla tej gry.",jn={inf:{name:"Piechota",atk:1,def:1,cost:1,upk:1,info:"Trzon armii: r\xF3wna si\u0142a w ataku i obronie."},hvy:{name:"Ci\u0119\u017Cka piechota",atk:1.05,def:1.4,cost:1.4,upk:1.3,info:"Najlepsza w obronie; za murami osad i miast +20%."},war:{name:"Wojownicy",atk:1.3,def:.9,cost:1.1,upk:1,info:"Gwa\u0142towni w natarciu, s\u0142absi w obronie."},rng:{name:"Strzelcy",atk:.8,def:1.3,cost:1.1,upk:1,info:"\u0141ucznicy i kusznicy: +20% w obronie na wzg\xF3rzach, w g\xF3rach, lasach i za murami."},cav:{name:"Jazda",atk:1.4,def:.85,cost:1.5,upk:1.4,info:"+25% w ataku na r\xF3wninach, stepie i pustyni; \u221225% w lasach, d\u017Cungli, mokrad\u0142ach i g\xF3rach."},sap:{name:"Saperzy",atk:1.1,def:.9,cost:1.5,upk:1.3,info:"\u0141adunki i amunicja: +70% w szturmie na osady i miasta."},mag:{name:"Magowie",atk:2.3,def:1.9,cost:3.2,upk:2.6,info:"Pot\u0119\u017Cni, drodzy i nieliczni; otataral odbiera im po\u0142ow\u0119 si\u0142y. Ka\u017Cdy oddzia\u0142 mag\xF3w dodaje 0,1 Mocy na miesi\u0105c."},eli:{name:"Elita",atk:1.6,def:1.6,cost:2.3,upk:2,info:"Najlepsi wojownicy frakcji; ponosz\u0105 mniejsze straty."},hor:{name:"Pospolite ruszenie",atk:.55,def:.6,cost:.4,upk:.35,info:"Tania, liczna masa \u2013 ginie pierwsza."},fly:{name:"Lataj\u0105cy",atk:1.3,def:1,cost:1.6,upk:1.4,info:"Je\u017Ad\u017Acy powietrzni: teren im nie przeszkadza, a desant z morza ich nie os\u0142abia."},mon:{name:"Potwory",atk:1,def:1,cost:1,upk:0,info:"Istoty spoza ludzkiego \u015Bwiata: nie bior\u0105 \u017Co\u0142du i nie daj\u0105 si\u0119 werbowa\u0107."}},qs={mal_inf:{n:"Legioni\u015Bci",c:"inf",f:"malazan",w:46,d:"Regularna piechota Imperium: dyscyplina, porz\u0105dne zaopatrzenie i do\u015Bwiadczenie setek kampanii."},mal_hvy:{n:"Ci\u0119\u017Cka piechota",c:"hvy",f:"malazan",w:14,d:"Opancerzeni weterani, kt\xF3rzy trzymaj\u0105 szyk, gdy inni p\u0119kaj\u0105."},mal_xbow:{n:"Kusznicy",c:"rng",f:"malazan",w:12,d:"Imperialni kusznicy \u2013 zab\xF3jczy zza wa\u0142u i z mur\xF3w."},mal_mar:{n:"Piechota morska",c:"eli",f:"malazan",w:10,sym:"anchor",d:"Malaza\u0144scy marines: ma\u0142e, samodzielne dru\u017Cyny z w\u0142asnymi saperami i uzdrowicielami. Duma Imperium."},mal_sap:{n:"Saperzy",c:"sap",f:"malazan",w:9,sym:"bridge",d:"Saperzy z amunicj\u0105 Moranth\xF3w \u2013 granatami, \u0142adunkami zapalaj\u0105cymi i burz\u0105cymi. \u017Bywa tradycja Podpalaczy Most\xF3w."},mal_cav:{n:"Jazda Wickan",c:"cav",f:"malazan",w:6,sym:"crow",d:"Wicka\u0144scy je\u017Ad\u017Acy z r\xF3wnin Quon Tali \u2013 najlepsza jazda w s\u0142u\u017Cbie Imperium."},mal_khu:{n:"Khundryle Spalonych \u0141ez",c:"cav",f:"malazan",w:0,sym:"tear",d:"Je\u017Ad\u017Acy Galla z \u0142zami wypalonymi na policzkach \u2013 \u017Ca\u0142ob\u0105 po \u0141a\u0144cuchu Ps\xF3w, na kt\xF3ry nie zd\u0105\u017Cyli."},mal_mag:{n:"Kadra mag\xF3w",c:"mag",f:"malazan",w:3,d:"Magowie kadry wojskowej. Ich groty rozstrzygaj\u0105 bitwy \u2013 dop\xF3ki nie trafi\u0105 na otataral."},pal_inf:{n:"Obro\u0144cy Pale",c:"inf",f:"pale",w:70,d:"Milicja i najemnicy wolnego miasta, kt\xF3re od lat opiera si\u0119 Imperium."},pal_rng:{n:"\u0141ucznicy Pale",c:"rng",f:"pale",w:26,d:"Strzelcy na murach Pale."},pal_mag:{n:"Magowie Pale",c:"mag",f:"pale",w:4,d:"Czarodzieje miasta, wspierani w cieniu przez Pomiot Ksi\u0119\u017Cyca."},and_war:{n:"Wojownicy Tiste Andii",c:"eli",f:"andii",w:82,d:"Starsi od ludzkich imperi\xF3w, zm\u0119czeni wiekami \u2013 i wci\u0105\u017C \u015Bmiertelnie gro\u017Ani."},and_mag:{n:"Magowie Kurald Galain",c:"mag",f:"andii",w:18,d:"W\u0142adcy groty Ciemno\u015Bci, pradawnej mocy Matki Ciemno\u015Bci."},bro_merc:{n:"Najemnicy",c:"inf",f:"brood",w:42,d:"Kompanie najemne z ca\u0142ego kontynentu, kt\xF3re przy\u0142\u0105czy\u0142y si\u0119 do wojny z Imperium."},bro_rhivi:{n:"Rhivi",c:"rng",f:"brood",w:36,d:"Lud r\xF3wnin, pasterze bhederin\xF3w; walcz\u0105 lekko i nieust\u0119pliwie."},bro_barg:{n:"Barghastowie",c:"war",f:"brood",w:22,sym:"skull",d:"Wojownicy klan\xF3w Barghast\xF3w, pot\u0119\u017Cni i dzicy."},cg_guard:{n:"Gwardzi\u015Bci",c:"hvy",f:"crimson",w:84,d:"Zawodowi najemnicy Szkar\u0142atnej Gwardii, wierni sprawie ksi\u0119cia K\u2019azza."},cg_avow:{n:"Zaprzysi\u0119\u017Ceni",c:"eli",f:"crimson",w:16,d:"Ci, kt\xF3rzy z\u0142o\u017Cyli \u015Alubowanie K\u2019azza: walczy\u0107 z Imperium, dop\xF3ki ono trwa. \u015Amier\u0107 si\u0119 ich nie ima."},dar_watch:{n:"Stra\u017C Miejska",c:"inf",f:"darujhistan",w:52,d:"Gwardia miasta b\u0142\u0119kitnego ognia."},dar_merc:{n:"Najemnicy Rady",c:"hvy",f:"darujhistan",w:18,d:"Kompanie wynaj\u0119te przez bogat\u0105 Rad\u0119 miasta."},dar_xbow:{n:"Kusznicy z mur\xF3w",c:"rng",f:"darujhistan",w:25,d:"Strzelcy na murach i dachach Darujhistanu."},dar_mag:{n:"Kaba\u0142a T\u2019orrud",c:"mag",f:"darujhistan",w:5,sym:"flame",d:"Tajny kr\u0105g mag\xF3w, kt\xF3ry naprawd\u0119 rz\u0105dzi Darujhistanem."},fc_mil:{n:"Milicja",c:"inf",f:"freecities",w:55,d:"Obywatele Wolnych Miast z broni\u0105 w r\u0119ku."},fc_merc:{n:"Najemnicy",c:"hvy",f:"freecities",w:25,d:"Kompanie op\u0142acane przez kupieckie rady miast."},fc_xbow:{n:"Kusznicy",c:"rng",f:"freecities",w:20,d:"Strzelcy z miejskich mur\xF3w."},cap_guard:{n:"Gwardia Capustanu",c:"inf",f:"capustan",w:45,d:"\u017Bo\u0142nierze ksi\u0119cia Jelarkana."},cap_grey:{n:"Szare Miecze",c:"eli",f:"capustan",w:35,sym:"boar",d:"Kompania po\u015Bwi\u0119cona Fenerowi, Dzikowi Lata. Przysi\u0119ga broni\u0107 miasta do ostatniego."},cap_xbow:{n:"Kusznicy",c:"rng",f:"capustan",w:20,d:"Obro\u0144cy mur\xF3w Capustanu."},mor_gold:{n:"Z\u0142oci Moranthowie",c:"hvy",f:"moranth",w:55,d:"Piechota Moranth\xF3w w chitynowych pancerzach."},mor_black:{n:"Czarni Moranthowie",c:"fly",f:"moranth",w:45,d:"Je\u017Ad\u017Acy quorli \u2013 lataj\u0105cych wierzchowc\xF3w \u2013 spadaj\u0105cy na wroga z nieba."},pan_ten:{n:"Tenescowri",c:"hor",f:"pannion",w:55,d:"Wyg\u0142odzona ch\u0142opska horda Wieszcza. Nie ma broni ani wyszkolenia \u2013 ma liczb\u0119 i g\u0142\xF3d."},pan_bek:{n:"Beklici",c:"inf",f:"pannion",w:33,d:"Regularna piechota Domeny Pannionu."},pan_urd:{n:"Urdomeni",c:"eli",f:"pannion",w:12,d:"Elitarni, ci\u0119\u017Ckozbrojni wojownicy Wieszcza."},bar_war:{n:"Wojownicy Bia\u0142olicych",c:"war",f:"barghast",w:90,d:"Klany Barghast\xF3w zjednoczone przez Humbralla Taura; maluj\u0105 twarze na bia\u0142o."},bar_sham:{n:"Szamani Barghast\xF3w",c:"mag",f:"barghast",w:10,d:"Rozmawiaj\u0105 z duchami przodk\xF3w klanu."},seg_sw:{n:"Seguleh",c:"eli",f:"seguleh",w:100,d:"Zamaskowani szermierze; ranga ka\u017Cdego wojownika jest wypisana na jego masce."},jag_ice:{n:"L\xF3d Omtose Phellack",c:"mon",f:"jaghut",w:100,d:"Moc Jaghuckiego Tyrana: zimno, l\xF3d i ludzie z\u0142amani jego wol\u0105."},ima_war:{n:"Wojownicy T\u2019lan Imass",c:"mon",f:"imass",w:90,sym:"flint",d:"Nieumarli wojownicy z kamiennymi mieczami, zwi\u0105zani Rytua\u0142em Tellann na wieczn\u0105 wojn\u0119 z Jaghutami."},ima_sham:{n:"Szamani Tellann",c:"mag",f:"imass",w:10,sym:"flint",d:"Szamani T\u2019lan Imass, w\u0142adcy groty Tellann."},apo_war:{n:"Wojownicy pustyni",c:"war",f:"apocalypse",w:45,d:"Plemiona Siedmiu Miast, kt\xF3re powsta\u0142y na wezwanie proroctwa."},apo_rid:{n:"Je\u017Ad\u017Acy pustyni",c:"cav",f:"apocalypse",w:25,d:"Szybcy je\u017Ad\u017Acy plemion, panowie piask\xF3w."},apo_fan:{n:"Fanatycy Wichru",c:"hor",f:"apocalypse",w:25,d:"Zelocy Sha\u2019ik, gotowi umrze\u0107 za Bogini\u0119 Wichru."},apo_mag:{n:"Czarownicy Wichru",c:"mag",f:"apocalypse",w:5,d:"Magowie czerpi\u0105cy z mocy Wichru."},kor_dog:{n:"Psob\xF3jcy",c:"hvy",f:"korbolo",w:55,d:"Armia Korbolo Doma, renegata, kt\xF3ry przeszed\u0142 na stron\u0119 rebelii."},kor_rid:{n:"Jazda plemion",c:"cav",f:"korbolo",w:25,d:"Je\u017Ad\u017Acy plemion sprzymierzonych z renegatem."},kor_xbow:{n:"Strzelcy",c:"rng",f:"korbolo",w:20,d:"\u0141ucznicy i kusznicy armii Korbolo."},leo_war:{n:"Wojownicy Leomana",c:"war",f:"leoman",w:55,d:"Ostatni wierni Wichru, gotowi na wszystko."},leo_rid:{n:"Je\u017Ad\u017Acy pustyni",c:"cav",f:"leoman",w:30,d:"Lekka jazda, kt\xF3ra zna ka\u017Cd\u0105 wydm\u0119."},leo_fan:{n:"Fanatycy",c:"hor",f:"leoman",w:15,d:"T\u0142um wiernych, kt\xF3ry poszed\u0142 za Leomanem do Y\u2019Ghatanu."},let_inf:{n:"Piechota Letheru",c:"inf",f:"lether",w:50,d:"Zawodowa armia Kr\xF3lestwa, op\u0142acana \u2013 jak wszystko w Letherze \u2013 monet\u0105."},let_hvy:{n:"Ci\u0119\u017Cka piechota",c:"hvy",f:"lether",w:10,d:"Opancerzone brygady stolicy."},let_xbow:{n:"Kusznicy Letheru",c:"rng",f:"lether",w:20,d:"Strzelcy armii kr\xF3lewskiej."},let_cav:{n:"Jazda Letheru",c:"cav",f:"lether",w:15,d:"Konnica, kt\xF3ra od pokole\u0144 \u015Bciera si\u0119 z Awl\u2019danem na wschodnich r\xF3wninach."},let_mag:{n:"Magowie Letheru",c:"mag",f:"lether",w:5,d:"Czarodzieje Ceda i jego uczniowie."},edu_war:{n:"Wojownicy Tiste Edur",c:"war",f:"edur",w:90,d:"Plemiona Edur z p\xF3\u0142nocnych las\xF3w, zjednoczone przez Hannana Mosaga."},edu_kris:{n:"K\u2019risnan",c:"mag",f:"edur",w:10,d:"Czarnoksi\u0119\u017Cnicy Edur, czerpi\u0105cy moc od Okaleczonego Boga \u2013 za straszliw\u0105 cen\u0119."},edu_con:{n:"Letheryjscy poborowi",c:"hor",f:"edur",w:0,sym:"coin",d:"Pob\xF3r z podbitego Letheru, walcz\u0105cy pod batem nowych pan\xF3w."},awl_war:{n:"Wojownicy Awl",c:"war",f:"awl",w:85,d:"Koczownicze klany Awl\u2019danu, prowadzone przez Czerwon\u0105 Mask\u0119."},awl_kc:{n:"K\u2019Chain Che\u2019Malle",c:"mon",f:"awl",w:15,sym:"claw",d:"Pradawne jaszczurze istoty, kt\xF3re posz\u0142y za Czerwon\u0105 Mask\u0105."},bol_leg:{n:"Legion Evertine",c:"hvy",f:"bolkando",w:55,d:"Armia kr\xF3lowej Abrastal."},bol_inf:{n:"Piechota Bolkando",c:"inf",f:"bolkando",w:30,d:"Lekka piechota kr\xF3lestwa."},bol_rng:{n:"\u0141ucznicy Bolkando",c:"rng",f:"bolkando",w:15,d:"Strzelcy z pogranicza."},per_grey:{n:"Szare He\u0142my",c:"hvy",f:"perish",w:70,d:"Rycerze Wilk\xF3w Zimy z Perish \u2013 zakon wojny, kt\xF3ry ma w\u0142asne zamiary."},per_cav:{n:"Jazda Szarych He\u0142m\xF3w",c:"cav",f:"perish",w:30,d:"Konni rycerze zakonu."},asa_kol:{n:"Armia Kolanse",c:"inf",f:"assail",w:55,d:"\u017Bo\u0142nierze podbitego Kolanse, pos\u0142uszni swym S\u0119dziom."},asa_xbow:{n:"Kusznicy Kolanse",c:"rng",f:"assail",w:20,d:"Strzelcy armii Kolanse."},asa_hvy:{n:"Stra\u017Cnicy Serca",c:"hvy",f:"assail",w:15,d:"Ci\u0119\u017Ckozbrojna stra\u017C, kt\xF3ra pilnuje tego, co S\u0119dziowie ukryli w Kolanse."},asa_fa:{n:"Forkrul Assail",c:"eli",f:"assail",w:10,d:"Sami S\u0119dziowie: nieludzko silni i przekonani o swojej sprawiedliwo\u015Bci."},dg_cult:{n:"Wyznawcy",c:"hor",f:"dyinggod",w:65,d:"T\u0142um upojony krwi\u0105 i obietnic\u0105 Umieraj\u0105cego Boga."},dg_guard:{n:"Stra\u017Cnicy kultu",c:"inf",f:"dyinggod",w:35,d:"Uzbrojeni kap\u0142ani i ich s\u0142udzy."},hou_light:{n:"Ogary \u015Awiat\u0142a",c:"mon",f:"hounds",w:100,d:"Bestie z obcego kr\xF3lestwa, p\u0142on\u0105ce bia\u0142ym \u015Bwiat\u0142em."},nah_war:{n:"Wojownicy Nah\u2019ruk",c:"mon",f:"nahruk",w:100,d:"Jaszczurza armia K\u2019Chain Nah\u2019ruk \u2013 stal, ogie\u0144 i bezlitosny porz\u0105dek."},wild_mil:{n:"Miejscowi obro\u0144cy",c:"inf",f:"wild",w:100,d:"Koczownicy, rozb\xF3jnicy i milicje bez w\u0142adcy."}},Ul={bramy:{malazan:{mal_inf:42,mal_cav:26,mal_hvy:10,mal_mar:8,mal_xbow:6,mal_sap:5,mal_mag:3}},lancuchy:{malazan:{mal_inf:58,mal_mar:12,mal_hvy:10,mal_xbow:9,mal_sap:5,mal_cav:4,mal_mag:2}},lowcy:{malazan:{mal_inf:44,mal_mar:16,mal_hvy:12,mal_khu:10,mal_xbow:8,mal_sap:6,mal_cav:2,mal_mag:2}},wicher:{malazan:{mal_mar:42,mal_hvy:18,mal_inf:14,mal_sap:12,mal_khu:6,mal_xbow:5,mal_mag:3},edur:{edu_war:55,edu_con:35,edu_kris:10}},pyl:{malazan:{mal_mar:38,mal_hvy:22,mal_inf:16,mal_khu:10,mal_sap:9,mal_xbow:3,mal_mag:2},edur:{edu_war:70,edu_con:20,edu_kris:10}},okaleczony:{malazan:{mal_mar:38,mal_hvy:22,mal_inf:16,mal_khu:10,mal_sap:9,mal_xbow:3,mal_mag:2}}},gm=new Set(["tattersail","lorn","tavore","lostara","sinn","krughava","korlat","silverfox","vorcan","shaik","shaik2","unnutal","bivatt","abrastal"]),ym=new Set(["nilnether","kellhunters","pure","kchain_guard"]);function We(n,t,e,i=t){return ym.has(n)?i:gm.has(n)?e:t}var Ca={inf:1,hvy:.85,war:1,rng:1,cav:1.35,sap:.9,mag:1,eli:1.05,hor:.9,fly:1.4,mon:.95},Zt=n=>{let t=0;for(let e of n)t+=e[1];return t},Zs=null,ka=class{constructor(){this.k=[],this.v=[],this.top=0}get size(){return this.k.length}push(t,e){let i=this.k,s=this.v,r=i.length;for(i.push(t),s.push(e);r>0;){let a=r-1>>1;if(i[a]<=t)break;i[r]=i[a],s[r]=s[a],r=a}i[r]=t,s[r]=e}pop(){let t=this.k,e=this.v,i=t[0],s=e[0],r=t.pop(),a=e.pop(),o=t.length;if(o){let c=0;for(;;){let l=2*c+1;if(l>=o||(l+1<o&&t[l+1]<t[l]&&l++,t[l]>=r))break;t[c]=t[l],e[c]=e[l],c=l}t[c]=r,e[c]=a}return this.top=i,s}},vm={initField(){this.time=(this.turn||0)*240,this.cols=[],this.battles=[],this.nextId=1,this.pending=[],this.trainUntil=new Float64Array(this.N),this.aiSent=new Float64Array(this.N).fill(-1e9),this.tactT=Float64Array.from({length:this.K},()=>this.time+2+this.rng()*30)},monthFrac(){return Math.max(0,Math.min(1,this.time/240-this.turn))},colPos(n){let t=this.P[n.a].l;if(n.b<0)return[t[0],t[1]];let e=this.P[n.b].l;return[t[0]+(e[0]-t[0])*n.t,t[1]+(e[1]-t[1])*n.t]},colProv(n){return n.b<0||n.t<.5?n.a:n.b},colUnits(n){return Zt(n.list)},colById(n){if(!n)return null;for(let t of this.cols)if(t.id===n)return t;return null},colsOf(n){return this.cols.filter(t=>t.k===n)},colHeroes(n){let t=[];for(let e of n.heroes){let i=this.heroByKey(e);i&&this.heroUp(i)&&i.col===n.id&&t.push(i)}return t},speedOf(n,t){let e=1/0;for(let[i,s]of n)s>0&&(e=Math.min(e,Ca[this.U[i].c]||1));return e===1/0?t?1.2:1:e},edgeLen(n,t){let e=this.P[n].l,i=this.P[t].l;return Math.hypot(e[0]-i[0],e[1]-i[1])},edgeT(n,t,e=1){return Math.min(300,this.edgeLen(n,t)/(.043*e))},isSea(n,t){return!this.P[n].nb.includes(t)},friend(n,t){return t===n||t>=0&&this.cs[n].allies.includes(t)},canPass(n,t,e,i){if(!this.active[t])return!1;let s=this.owner[t];return this.friend(n,s)?!0:e||i?!1:this.hostile(n,s)},route(n,t,e,i={}){let s=this.N,r=i.mul||1,a=!!i.rout,o=!!i.solo,c=e.pred,l=-1,h=null;c||(e.node!==void 0?l=e.node:e.t<=.02?l=e.a:e.t>=.98?l=e.b:h=e);let d=t.b<0||t.t<.5?t.a:t.b,u=M=>M===d||this.canPass(n,M,a,o);if(l>=0&&!u(l)||h&&!u(h.a)&&!u(h.b))return null;let m=this._rd||(this._rd=new Float64Array(s)),y=this._rp||(this._rp=new Int32Array(s));m.fill(1/0),y.fill(-2);let g=new ka,f=a?0:i.pen!==void 0?i.pen:150,p=(M,U)=>{u(M)&&U<m[M]&&(m[M]=U,y[M]=-1,g.push(U,M))};if(t.b<0)p(t.a,0);else{let M=this.edgeT(t.a,t.b,r);p(t.a,t.t*M),p(t.b,(1-t.t)*M)}let x=1/0,v=-1,_=null,z=-1;if(h&&t.b>=0){let M=-1;h.a===t.a&&h.b===t.b?M=h.t:h.a===t.b&&h.b===t.a&&(M=1-h.t),M>=0&&(x=Math.abs(M-t.t)*this.edgeT(t.a,t.b,r),z=M)}for(;g.size;){let M=g.pop(),U=g.top;if(!(U>m[M])){if(U>=x)break;if(M===l||c&&c(M)){x=U,v=M,_=null,z=-1;break}if(h){if(M===h.a){let w=U+h.t*this.edgeT(h.a,h.b,r);w<x&&(x=w,v=M,_={a:h.a,b:h.b,t:h.t},z=-1)}if(M===h.b){let w=U+(1-h.t)*this.edgeT(h.a,h.b,r);w<x&&(x=w,v=M,_={a:h.b,b:h.a,t:1-h.t},z=-1)}}for(let w of this.adj[M]){if(!u(w))continue;let T=U+this.edgeT(M,w,r);f&&w!==l&&this.hostile(n,this.owner[w])&&(T+=f),T<m[w]&&(m[w]=T,y[w]=M,g.push(T,w))}}}if(z>=0)return{nodes:[],stop:null,direct:z,time:x};if(v<0)return null;let E=[];for(let M=v;E.push(M),!(y[M]<0);M=y[M]);return E.reverse(),{nodes:E,stop:_,time:x}},routeTime(n,t,e=1){if(!t)return 1/0;if(t.direct>=0)return Math.abs(t.direct-n.t)*this.edgeT(n.a,n.b,e);let i=0,s=n.a,r=t.nodes;n.b>=0&&r.length?(i+=(r[0]===n.a?n.t:1-n.t)*this.edgeT(n.a,n.b,e),s=r[0]):r.length&&(s=r[0]);for(let a=1;a<r.length;a++)i+=this.edgeT(s,r[a],e),s=r[a];return t.stop&&(i+=t.stop.t*this.edgeT(t.stop.a,t.stop.b,e)),i},colETA(n){if(n.state!=="march"&&n.state!=="rout")return 0;let t=0,e=n.a,i=n.path;if(n.b>=0){if(!i.length&&n.stop&&n.stop.a===n.a&&n.stop.b===n.b)return Math.max(0,n.stop.t-n.t)*this.edgeT(n.a,n.b,n.sp);t+=(1-n.t)*this.edgeT(n.a,n.b,n.sp),e=n.b}for(let s of i)s!==e&&(t+=this.edgeT(e,s,n.sp),e=s);return n.stop&&(t+=n.stop.t*this.edgeT(n.stop.a,n.stop.b,n.sp)),t},colRoute(n){let t=[this.colPos(n)],e=n.b>=0?n.b:n.a;n.b>=0&&!(n.path.length===0&&n.stop&&n.stop.a===n.a&&n.stop.b===n.b)&&t.push(this.P[n.b].l);for(let i of n.path)i!==e&&(t.push(this.P[i].l),e=i);if(n.stop){let i=this.P[n.stop.a].l,s=this.P[n.stop.b].l,r=n.stop.t;t.push([i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r])}return t},setRoute(n,t,e="march"){if(t.direct>=0){let i=t.direct;if(i<n.t){let s=n.a;n.a=n.b,n.b=s,n.t=1-n.t,i=1-i}n.path=[],n.stop={a:n.a,b:n.b,t:i}}else{if(n.b>=0&&t.nodes.length&&t.nodes[0]===n.a){let i=n.a;n.a=n.b,n.b=i,n.t=1-n.t}n.path=t.nodes.slice(),n.stop=t.stop?{...t.stop}:null}n.dest=n.stop?-1:n.path.length?n.path[n.path.length-1]:n.b<0?n.a:-1,n.state=e},newCol(n,t,e,i=[]){let s={id:this.nextId++,k:n,list:e.filter(a=>a[1]>0).map(a=>[a[0],a[1]]),heroes:i.map(a=>a.key),a:t.a,b:t.b===void 0?-1:t.b,t:t.t||0,path:[],stop:null,dest:-1,state:"halt",bt:0,sea:!!t.sea,sp:1},r=this.colProv(s);for(let a of i)a.col=s.id,a.loc=r;return s.sp=this.speedOf(s.list,s.heroes.length),this.cols.push(s),s},removeCol(n){if(!n.gone){n.gone=!0,n.state="gone",this.cols=this.cols.filter(t=>t!==n);for(let t of this.heroes)if(t.col===n.id){if(t.col=0,!this.heroUp(t))continue;this.owner[t.loc]!==t.f&&(t.loc=this.refuge(t.loc,t.f),t.loc<0&&this.killHero(t,this.hf(t,"pojmany","pojmana","pojmani")))}}},pruneHeroes(n){n.heroes=n.heroes.filter(t=>{let e=this.heroByKey(t);return e&&this.heroUp(e)&&e.col===n.id})},clip(n,t){let e=new Map(n);return t.map(([i,s])=>[i,Math.max(0,Math.min(Math.round(s),e.get(i)||0))]).filter(i=>i[1]>0)},marchOut(n,t,e,i,s){if(this.owner[t]!==n)return null;let r=(i||[]).map(u=>this.heroByKey(u)).filter(u=>u&&u.f===n&&u.loc===t&&!u.col&&this.heroUp(u)),a=this.movComp(t),o=Array.isArray(e)?this.clip(a,e):Zs.split(a,Math.min(e||0,this.movable(t)),a);if(!Zt(o)&&!r.length)return null;let c=this.speedOf(o,r.length),l=this.route(n,{a:t,b:-1,t:0},s,{mul:c,solo:!Zt(o)});if(!l)return null;let h=t*this.UT;for(let[u,m]of o)this.ut[h+u]-=m,this.army[t]-=m;this.syncLock(t);let d=this.newCol(n,{a:t},o,r);return this.setRoute(d,l),d.path.length&&d.path[0]===t&&d.path.length===1&&!d.stop?(this.mergeIntoGarrison(d,t),null):(this.emit("march",d),d)},orderCol(n,t,e,i){if(!n||n.gone||n.state!=="march"&&n.state!=="halt")return null;if(this.pruneHeroes(n),e||i){let r=e?this.clip(n.list,e):n.list.map(o=>o.slice()),a=(i||n.heroes).filter(o=>n.heroes.includes(o));if(!Zt(r)&&!a.length)return null;if(Zt(r)!==Zt(n.list)||a.length!==n.heroes.length){let o=this.speedOf(r,a.length),c=this.route(n.k,n,t,{mul:o,solo:!Zt(r)});if(!c)return null;let l=new Map(r);n.list=n.list.map(([d,u])=>[d,u-(l.get(d)||0)]).filter(d=>d[1]>0),n.heroes=n.heroes.filter(d=>!a.includes(d)),n.sp=this.speedOf(n.list,n.heroes.length);let h=this.newCol(n.k,{a:n.a,b:n.b,t:n.t,sea:n.sea},r,a.map(d=>this.heroByKey(d)));return h.tired=n.tired||0,this.setRoute(h,c),!Zt(n.list)&&!n.heroes.length?this.removeCol(n):n.state==="halt"&&n.b<0&&this.owner[n.a]===n.k&&this.mergeIntoGarrison(n,n.a),this.emit("march",h),h}}let s=this.route(n.k,n,t,{mul:n.sp,solo:!Zt(n.list)});return s?(this.setRoute(n,s),this.emit("march",n),n):null},haltCol(n){return!n||n.gone||n.state!=="march"?!1:(n.path=[],n.stop=null,n.dest=-1,n.state="halt",n.b<0&&this.owner[n.a]===n.k?this.mergeIntoGarrison(n,n.a):this.mergeHalted(n),!0)},mergeIntoGarrison(n,t){let e=n.tired?n.tired+60-this.time:0;this.addList(t,n.list,e>0),e>0&&Zt(n.list)&&(this.trainUntil[t]=Math.max(this.trainUntil[t],this.time+e));for(let i of this.colHeroes(n))i.col=0,i.loc=t;this.removeCol(n),this.emit("merge",{c:n,j:t})},mergeHalted(n){let[t,e]=this.colPos(n);for(let i of this.cols){if(i===n||i.k!==n.k||i.state!=="halt")continue;let[s,r]=this.colPos(i);if(!(Math.abs(s-t)+Math.abs(r-e)>.08)){for(let[a,o]of n.list){let c=i.list.find(l=>l[0]===a);c?c[1]+=o:i.list.push([a,o])}for(let a of this.colHeroes(n))a.col=i.id,i.heroes.push(a.key);return i.sp=this.speedOf(i.list,i.heroes.length),i.tired=Math.max(i.tired||0,n.tired||0),n.heroes=[],this.removeCol(n),this.emit("merge",{c:n,o:i}),i}}return n},resume(n){if(!n.gone){if(n.bt=0,this.pruneHeroes(n),!Zt(n.list)&&!n.heroes.length){this.removeCol(n);return}if(n.path.length||n.stop){n.state="march";return}n.state="halt",n.b<0&&this.owner[n.a]===n.k?this.mergeIntoGarrison(n,n.a):this.mergeHalted(n)}},rout(n){if(n.gone)return;if(n.bt=0,n.path=[],n.stop=null,n.dest=-1,this.pruneHeroes(n),!Zt(n.list)&&!n.heroes.length){this.removeCol(n);return}let t=i=>this.owner[i]===n.k,e=this.route(n.k,n,{pred:t},{rout:!0,mul:n.sp});if(e||(e=this.route(n.k,n,{pred:i=>this.friend(n.k,this.owner[i])&&i!==this.colProv(n)},{rout:!0,mul:n.sp})),!e){Zt(n.list)&&this.note(`${this.fname(n.k)}: odci\u0119ta od swoich ziem armia (${Zt(n.list)} oddz.) zostaje rozbita.`,[n.k]),this.removeCol(n);return}this.setRoute(n,e,"rout")},stepCol(n,t){var i;let e=t;for(let s=0;e>1e-9&&s<24&&!n.gone&&(n.state==="march"||n.state==="rout");s++){if(n.b<0){for(;n.path.length&&n.path[0]===n.a;)n.path.shift();let l=-1;if(n.path.length)l=n.path[0];else if(n.stop&&n.stop.a===n.a)l=n.stop.b;else{this.arrive(n);return}if((l!==((i=n.stop)==null?void 0:i.b)||n.path.length)&&!this.canPass(n.k,l,n.state==="rout",!Zt(n.list))){this.blocked(n);return}n.b=l,n.t=0,n.sea=this.isSea(n.a,l)}let r=this.edgeT(n.a,n.b,n.sp),a=!n.path.length&&n.stop&&n.stop.a===n.a&&n.stop.b===n.b,o=a?n.stop.t:1,c=(o-n.t)*r;if(c>e){n.t+=e/r,e=0;break}if(e-=Math.max(0,c),n.t=o,a){n.stop=null,n.path=[],n.dest=-1,n.state="halt",this.mergeHalted(n),this.emit("halt",n);return}if(n.a=n.b,n.b=-1,n.t=0,n.path[0]===n.a&&n.path.shift(),!this.atNode(n))return}},atNode(n){let t=n.a,e=this.owner[t];return n.state==="rout"?this.friend(n.k,e)?!0:(this.rout(n),!1):this.hostile(n.k,e)&&Zt(n.list)?this.assault(n,t):!0},arrive(n){if(this.owner[n.a]===n.k){this.mergeIntoGarrison(n,n.a);return}n.path=[],n.stop=null,n.dest=-1,n.state="halt",this.mergeHalted(n),this.emit("halt",n)},blocked(n){if(n.path=[],n.stop=null,n.dest=-1,n.state=n.state==="rout"?"rout":"halt",n.state==="rout"){this.rout(n);return}this.emit("blocked",n)},assault(n,t){let e=this.owner[t],i=this.battles.find(s=>!s.done&&s.kind==="assault"&&s.prov===t);if(i){let s=this.sideFor(i,n.k);return s>=0&&this.joinBattle(i,n,s),!1}if(this.graceFor(n.k,e))return n.path=[],n.stop=null,n.state="halt",!1;if(this.army[t]<=0){let s=this.colHeroes(n),r=this.heroesAt(t,e),a=this.noMagicAt(t,s.concat(r)),o=this.P[t],c=o.kind==="city"||o.kind==="town",l=this.heroBonus(s,"atk",c,a);if(this.troopAtk(n.k,n.list,t,a,n.sea)*this.quality(n.k)*(1+l.pct)+l.flat>=this.defense(t,s)*2)return this.capture(t,n.k),n.tired=this.time,!0}return this.newBattle("assault",t,[n],[],this.P[t].l,{a:t,b:-1,t:0}),!1},capture(n,t){let e=this.owner[n];for(let i of this.heroesAt(n,e))this.heroFate(i,this.hf(i,"poleg\u0142","poleg\u0142a","polegli")+" w obronie: "+this.P[n].n),this.heroUp(i)&&(i.loc=this.refuge(n,e),i.loc<0&&this.killHero(i,this.hf(i,"pojmany","pojmana","pojmani")));this.clearProv(n),this.conquer(n,t,e),this.emit("captured",{j:n,k:t,from:e})},sideFor(n,t){for(let e=0;e<2;e++){let i=n.side[e],s=n.side[1-e];if(i.k===t||this.cs[t].allies.includes(i.k)&&this.hostile(t,s.k))return e}return-1},sideCols(n,t){let e=[];for(let i of n.side[t].cols){let s=this.colById(i);s&&e.push(s)}return e},sideUnits(n,t){let e=0;for(let i of this.sideCols(n,t))e+=Zt(i.list);return n.kind==="assault"&&t===1&&this.owner[n.prov]===n.side[1].k&&(e+=this.army[n.prov]),e},sideHeroes(n,t){let e=[];for(let i of this.sideCols(n,t))e.push(...this.colHeroes(i));return n.kind==="assault"&&t===1&&this.owner[n.prov]===n.side[1].k&&e.push(...this.heroesAt(n.prov,n.side[1].k)),e},sideStr(n,t){let e=n.side[t],i=n.prov,s=this.P[i],r=this.sideCols(n,t),a=this.sideHeroes(n,t),o=this.sideHeroes(n,1-t),c=this.noMagicAt(i,a.concat(o));if(n.kind==="assault"&&t===1){let y=((this.owner[i]===e.k?this.troopDef(i,c):0)+e.mil)*this.quality(e.k);for(let f of r)y+=this.troopDefL(f.k,f.list,i,c)*this.quality(f.k);let g=this.heroBonus(a,"def",!1,c);return(y*(1+g.pct)+g.flat)*this.defMods(i)}let l=s.kind==="city"||s.kind==="town",h=0,d=0;if(n.kind==="assault"){for(let y of r)h+=this.troopAtk(y.k,y.list,i,c,y.sea)*this.quality(y.k),d+=Zt(y.list);let m=this.heroBonus(a,"atk",l,c);return h=h*(1+m.pct)+(d>0?m.flat:0),l&&this.T(e.k).munitions&&(h*=1+this.T(e.k).munitions),h}for(let m of r)h+=(this.troopAtk(m.k,m.list,i,c,!1,!0)+this.troopDefL(m.k,m.list,i,c))*.5*this.quality(m.k),d+=Zt(m.list);let u=this.heroBonus(a,t===0?"atk":"def",!1,c);return h=h*(1+u.pct)+(d>0?u.flat:0),e.hold&&(h*=Zs.TERRAIN_DEF[s.t]||1),h},addSeen(n,t){for(let[e,i]of t)n.seen[e]=(n.seen[e]||0)+i},newBattle(n,t,e,i,s,r){let a=()=>.75+.5*this.rng(),o=(d,u)=>({k:d,cols:u.map(m=>m.id),luck:a(),acc:0,lost:0,lostU:{},seen:{},mil:0,mil0:0,hold:!1,hk:[]}),c=o(e[0].k,e),l=o(i.length?i[0].k:this.owner[t],i),h={id:this.nextId++,kind:n,prov:t,x:s[0],y:s[1],at:r,t0:this.time,end:this.time+120,side:[c,l],log:[],done:!1,sa:0,sd:0};for(let d of e)this.addSeen(c,d.list);for(let d of i)this.addSeen(l,d.list);n==="assault"?(l.mil=l.mil0=this.militia(t),this.addSeen(l,this.comp(t))):l.hold=i[0].state==="halt";for(let d of e.concat(i))d.state="battle",d.bt=h.id;return c.hk=this.sideHeroes(h,0).map(d=>d.key),l.hk=this.sideHeroes(h,1).map(d=>d.key),h.n0=[this.sideUnits(h,0),this.sideUnits(h,1)],h.sa=this.sideStr(h,0),h.sd=this.sideStr(h,1),this.battles.push(h),this.blog(h,n==="assault"?`Szturm na ${this.P[t].n}: ${this.fname(c.k)} atakuje.`:`Starcie w polu: ${this.fname(c.k)} i ${this.fname(l.k)}.`),this.emit("battleStart",h),h},joinBattle(n,t,e){let i=n.side[e];if(!i.cols.includes(t.id)){i.cols.push(t.id),t.state="battle",t.bt=n.id,this.addSeen(i,t.list);for(let s of this.colHeroes(t))i.hk.includes(s.key)||i.hk.push(s.key);n.n0[e]+=Zt(t.list),this.blog(n,`Posi\u0142ki dla: ${this.fname(t.k)} (${Zt(t.list)} oddz.)`),this.emit("battleJoin",{bt:n,c:t,s:e})}},blog(n,t){let e=Math.max(0,Math.round(this.time-n.t0));n.log.push(`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")} ${t}`),n.log.length>30&&n.log.shift()},sideLoss(n,t,e){let i=n.side[t],s=n.prov,r=[];n.kind==="assault"&&t===1&&this.owner[s]===i.k&&this.army[s]>0&&r.push([-1,this.army[s]]);for(let a of this.sideCols(n,t)){let o=Zt(a.list);o>0&&r.push([a.id,o])}if(r.length){for(let[a,o]of Zs.split(r,e,r)){let c;if(a===-1)c=this.removeN(s,o);else{let l=this.colById(a);c=this.cutList(l.list,o),l.list=l.list.filter(h=>h[1]>0)}for(let[l,h]of c)i.lostU[l]=(i.lostU[l]||0)+h,i.lost+=h}for(let a of this.sideCols(n,t))a.list.length||(this.pruneHeroes(a),a.heroes.length||(i.cols=i.cols.filter(o=>o!==a.id),this.removeCol(a)))}},battleStep(n,t){let e=n.side[0],i=n.side[1];if(!this.hostile(e.k,i.k)||!this.cs[e.k].alive||!this.cs[i.k].alive)return this.endBattle(n,-1);if(n.kind==="assault"&&this.owner[n.prov]!==i.k)return this.endBattle(n,-1);e.cols=e.cols.filter(p=>this.colById(p)),i.cols=i.cols.filter(p=>this.colById(p));let s=this.sideUnits(n,0),r=this.sideUnits(n,1),a=this.sideStr(n,0),o=this.sideStr(n,1);if(n.sa=a,n.sd=o,s<=0)return this.endBattle(n,1);if(r<=0&&(n.kind!=="assault"||o<a*.5))return this.endBattle(n,0);let c=p=>this.sideHeroes(n,p).some(x=>this.H(x).dragnipur&&!this.wounded(x)),l=(this.T(e.k).lossMul||1)*(c(1)?1.3:1),h=(this.T(i.k).lossMul||1)*(c(0)?1.3:1),d=Math.min(.5,.003*t*o*i.luck/Math.max(a,.001))*l,u=Math.min(.5,.003*t*a*e.luck/Math.max(o,.001))*h;e.acc+=d*s,i.acc+=u*r,n.kind==="assault"&&(i.mil*=1-Math.min(1,u));let m=Math.floor(e.acc),y=Math.floor(i.acc);m>0&&(e.acc-=m,this.sideLoss(n,0,m)),y>0&&(i.acc-=y,this.sideLoss(n,1,y));let g=this.time-n.t0,f=g-t;Math.floor(g/30)>Math.floor(f/30)&&g<119&&e.lost+i.lost>(n.logged||0)&&(n.logged=e.lost+i.lost,this.blog(n,`straty dot\u0105d: ${this.sname(e.k)} \u2212${e.lost}, ${this.sname(i.k)} \u2212${i.lost}`)),this.time>=n.end&&(a=this.sideStr(n,0)*e.luck,o=this.sideStr(n,1)*i.luck,this.endBattle(n,this.sideUnits(n,0)>0&&a>o?0:1))},endBattle(n,t,e={}){if(n.done)return;n.done=!0,n.win=t,n.endAt=this.time;let i=n.prov,s=n.side[0],r=n.side[1],a={fates:[],took:!1};if(n.fin=[0,1].map(c=>{let l={};for(let h of this.sideCols(n,c))for(let[d,u]of h.list)l[d]=(l[d]||0)+u;if(n.kind==="assault"&&c===1&&this.owner[i]===r.k)for(let[h,d]of this.comp(i))l[h]=(l[h]||0)+d;return l}),t>=0&&!e.noFates){let c=this.P[i].n;for(let l of this.sideHeroes(n,1-t))a.fates.push([l.key,this.heroFate(l,this.hf(l,"poleg\u0142","poleg\u0142a","polegli")+(t===0?" w obronie: ":" w bitwie: ")+c)])}if(n.kind==="assault"&&t===0&&this.owner[i]===r.k){let c=this.comp(i),l=this.heroesAt(i,r.k);this.clearProv(i);let h=Zt(c)||l.length?this.newCol(r.k,{a:i},c,l):null;this.conquer(i,s.k,r.k),a.took=!0,h&&!h.gone&&this.rout(h),this.emit("captured",{j:i,k:s.k,from:r.k})}for(let c=0;c<2;c++)for(let l of this.sideCols(n,c))l.tired=this.time,t===1-c?this.rout(l):this.resume(l);let o=this.wars[this.key(s.k,r.k)];o&&(o.lost[s.k]=(o.lost[s.k]||0)+s.lost,o.lost[r.k]=(o.lost[r.k]||0)+r.lost),n.res=a,this.blog(n,t<0?"Walka ustaje.":t===0?n.kind==="assault"?`${this.P[i].n} zdobyte: ${this.fname(s.k)}.`:`Zwyci\u0119stwo: ${this.fname(s.k)}.`:n.kind==="assault"?`Obrona ${this.P[i].n} wytrzyma\u0142a.`:`Zwyci\u0119stwo: ${this.fname(r.k)}.`),this.emit("battleEnd",n)},retreat(n,t){if(!n||n.done)return!1;let e=!1;for(let i=0;i<2;i++){let s=n.side[i];for(let a of this.sideCols(n,i))if(a.k===t){for(let[o,c]of this.cutList(a.list,Math.floor(Zt(a.list)*.1)))s.lostU[o]=(s.lostU[o]||0)+c,s.lost+=c;a.list=a.list.filter(o=>o[1]>0),s.cols=s.cols.filter(o=>o!==a.id),this.rout(a),e=!0}let r=n.prov;if(n.kind==="assault"&&i===1&&s.k===t&&this.owner[r]===t&&(this.army[r]>0||this.heroesAt(r,t).length)){let a=this.removeN(r,Math.floor(this.army[r]*.1));for(let[h,d]of a)s.lostU[h]=(s.lostU[h]||0)+d,s.lost+=d;let o=this.comp(r),c=this.heroesAt(r,t);this.clearProv(r);let l=this.newCol(t,{a:r},o,c);l.state="battle",l.bt=n.id,s.cols.push(l.id),this.sideUnits(n,0)>0?this.endBattle(n,0,{noFates:!0}):(s.cols=s.cols.filter(h=>h!==l.id),this.rout(l)),e=!0}}return e&&this.blog(n,`${this.fname(t)} wycofuje si\u0119 z pola bitwy.`),e},colGoal(n){if(n.stop){let t=this.P[n.stop.a].l,e=this.P[n.stop.b].l;return[t[0]+(e[0]-t[0])*n.stop.t,t[1]+(e[1]-t[1])*n.stop.t]}return n.dest>=0?this.P[n.dest].l:this.colPos(n)},contacts(){let n=[];for(let i of this.cols)(i.state==="march"||i.state==="halt")&&i.list.length&&Zt(i.list)>0&&n.push(i);let t=this.battles.filter(i=>!i.done),e=(i,s)=>Math.abs(i[0]-s.x)<=1.3&&Math.abs(i[1]-s.y)<=1.3&&Math.hypot(i[0]-s.x,i[1]-s.y)<=1.3;if(t.length)for(let i of n){let s=this.colPos(i);for(let r of t){if(!e(s,r)||i.state==="march"&&!e(this.colGoal(i),r))continue;let a=this.sideFor(r,i.k);if(a>=0){this.joinBattle(r,i,a);break}}}for(let i=0;i<n.length;i++){let s=n[i];if(s.state==="battle"||s.gone)continue;let[r,a]=this.colPos(s);for(let o=i+1;o<n.length;o++){let c=n[o];if(c.state==="battle"||c.gone||!this.hostile(s.k,c.k)||this.graceFor(s.k,c.k)||this.graceFor(c.k,s.k))continue;let[l,h]=this.colPos(c);if(Math.abs(r-l)>.7||Math.abs(a-h)>.7||Math.hypot(r-l,a-h)>.7)continue;let d=s,u=c;s.state==="halt"&&c.state!=="halt"&&(d=c,u=s);let m=this.colPos(d),y=this.colPos(u);this.newBattle("field",this.colProv(u),[d],[u],[(m[0]+y[0])/2,(m[1]+y[1])/2],{a:u.a,b:u.b,t:u.t});break}}},step(n){this.time+=n;for(let t=0;t<this.N;t++)this.locked[t]>0&&this.time>=this.trainUntil[t]&&(this.lockT.fill(0,t*this.UT,(t+1)*this.UT),this.locked[t]=0);for(let t of this.cols.slice())t.gone||(t.state==="march"||t.state==="rout"?this.stepCol(t,n):t.state==="halt"&&t.b<0&&Zt(t.list)&&this.hostile(t.k,this.owner[t.a])&&this.assault(t,t.a));for(let t of this.cols)if(t.heroes.length){let e=this.colProv(t);for(let i of this.colHeroes(t))i.loc=e}this.contacts();for(let t of this.battles)t.done||this.battleStep(t,n);if(this.battles.length&&this.battles.some(t=>t.done&&this.time-t.endAt>60)&&(this.battles=this.battles.filter(t=>!t.done||this.time-t.endAt<=60)),this.ai)for(let t=0;t<this.K;t++)this.time<this.tactT[t]||(this.tactT[t]=this.time+30,t!==this.player&&t!==this.INACTIVE&&t!==this.WILD&&this.cs[t].alive&&!this.passive(t)&&this.ai.tactics(this,t));for(;this.time>=(this.turn+1)*240;)this.monthTick()},monthTick(){this.offers=this.offers||[],this.ai&&this.ai.month(this),this.endTurnEconomy();let n=this.runEvents(),t=this.drawCard();this.pending.push({month:this.month(),evs:n,card:t}),this.emit("month",this.turn)},advance(n){let t=this.time+n;for(;this.time<t-1e-9;)this.step(Math.min(.5,t-this.time))},skipMonth(){let n=this.turn;for(let t=0;t<4e3&&this.turn===n;t++)this.step(Math.min(.5,Math.max(1e-4,(n+1)*240-this.time)))},vision(n){let t=this._vis||(this._vis=new Uint8Array(this.N));t.fill(0);for(let e=0;e<this.N;e++)this.friend(n,this.owner[e])&&(t[e]=1);for(let e of this.cols)this.friend(n,e.k)&&(t[this.colProv(e)]=1);for(let e of this.battles)!e.done&&(this.friend(n,e.side[0].k)||this.friend(n,e.side[1].k))&&(t[e.prov]=1);return t},colSeen(n,t,e){if(this.friend(t,n.k)||e[this.colProv(n)])return!0;let i=n.bt&&this.battles.find(s=>s.id===n.bt);return!!i&&(this.friend(t,i.side[0].k)||this.friend(t,i.side[1].k))},oddsRatio(n){let t=0,e=20;for(let i=0;i<e;i++)for(let s=0;s<e;s++)n*(1-.25+2*.25*(i+.5)/e)>1-.25+2*.25*(s+.5)/e&&t++;return t/(e*e)},colAtk(n,t){let e=this.colHeroes(n),i=this.noMagicAt(t,e),s=this.P[t],r=s.kind==="city"||s.kind==="town",a=this.heroBonus(e,"atk",r,i);return this.troopAtk(n.k,n.list,t,i,!1)*this.quality(n.k)*(1+a.pct)+(Zt(n.list)?a.flat:0)},saveField(){let n=s=>s.map(([r,a])=>[this.U[r].id,a]),t=s=>Object.fromEntries(Object.entries(s).map(([r,a])=>[this.U[r].id,a])),e=[];for(let s=0;s<this.lockT.length;s++)this.lockT[s]&&e.push([Math.floor(s/this.UT),this.U[s%this.UT].id,this.lockT[s]]);let i=[];for(let s=0;s<this.N;s++)this.locked[s]>0&&i.push([s,Math.round(this.trainUntil[s]*10)/10]);return{time:this.time,nextId:this.nextId,lk:e,tu:i,cols:this.cols.map(s=>({id:s.id,k:s.k,list:n(s.list),heroes:s.heroes,a:s.a,b:s.b,t:s.t,path:s.path,stop:s.stop,dest:s.dest,state:s.state,bt:s.bt,sea:s.sea,tired:s.tired||0})),battles:this.battles.filter(s=>!s.done).map(s=>({...s,side:s.side.map(r=>({...r,lostU:t(r.lostU),seen:t(r.seen)}))}))}},loadField(n){if(this.initField(),!n)return;let t=s=>this.uidx[s],e=s=>s.map(([r,a])=>[t(r),a]).filter(r=>r[0]!==void 0&&r[1]>0),i=s=>{let r={};for(let[a,o]of Object.entries(s||{})){let c=t(a);c!==void 0&&(r[c]=o)}return r};this.time=n.time,this.nextId=n.nextId||1;for(let[s,r,a]of n.lk||[]){let o=t(r);if(o===void 0)continue;let c=Math.min(a,this.ut[s*this.UT+o]);this.lockT[s*this.UT+o]=c,this.locked[s]+=c}for(let[s,r]of n.tu||[])this.trainUntil[s]=r;for(let s of n.cols||[]){let r={...s,list:e(s.list),sp:1,tired:typeof s.tired=="number"?s.tired:s.tired?this.time:0};r.sp=this.speedOf(r.list,r.heroes.length),this.cols.push(r)}for(let s of n.battles||[])this.battles.push({...s,side:s.side.map(r=>({...r,lostU:i(r.lostU),seen:i(r.seen)}))});this.tactT=Float64Array.from({length:this.K},()=>this.time+2+this.rng()*30)}};function Nl(n,t){Zs=t,Object.assign(n.prototype,vm)}var Ei={recruit:12,upkeep:.3,inc:.04},Js={plains:1,forest:1.15,hills:1.25,mountains:1.5,desert:1.1,steppe:1,swamp:1.2,jungle:1.25,tundra:1.1,ice:1.4},La={plains:"r\xF3wniny",forest:"lasy",hills:"wzg\xF3rza",mountains:"g\xF3ry",desert:"pustynia",steppe:"step",swamp:"mokrad\u0142a",jungle:"d\u017Cungla",tundra:"tundra",ice:"lodowiec"},Fe={strike:{name:"Uderzenie grot\u0105",cost:4,range:2,icon:"\u26A1",desc:"Mag uderza moc\u0105 groty w wrog\u0105 armi\u0119 odleg\u0142\u0105 o najwy\u017Cej 2 prowincje."},travel:{name:"Podr\xF3\u017C grot\u0105",cost:6,range:8,icon:"\u{1F300}",desc:"Mag otwiera przej\u015Bcie przez grot\u0119 i przenosi oddzia\u0142y do w\u0142asnej prowincji odleg\u0142ej o najwy\u017Cej 8 krok\xF3w."},heal:{name:"Uzdrowienie",cost:3,range:0,icon:"\u271A",desc:"Leczy rannych bohater\xF3w w prowincji maga i stawia na nogi cz\u0119\u015B\u0107 rannych \u017Co\u0142nierzy."}},Fl=[...Object.keys(Ai),"inactive"],Ys=30,Je=[{name:"\u0141atwy",inc:1.3,mp:1.35,grace:3,margin:1.6},{name:"Normalny",inc:1,mp:1,grace:1,margin:1.3},{name:"Trudny",inc:.9,mp:.9,grace:0,margin:1.1}],Bl=.12,Hl=3,_m=1,Ks=Object.keys(qs),Kt=Ks.length,xm=new Set(["plains","steppe","desert"]),wm=new Set(["forest","jungle","swamp","mountains"]),Vl=new Set(["hills","mountains","forest","jungle"]),Ia=[35,70,120],Da=.2,$n=3,Yt=n=>{let t=0;for(let e of n)t+=e[1];return t};function An(n,t,e){let i=n.map(([r])=>[r,0]),s=Math.max(0,Math.round(t));for(let r=0;r<8&&s>0;r++){let a=0;if(n.forEach(([,l],h)=>{l>0&&(!e||i[h][1]<e[h][1])&&(a+=l)}),a<=0)break;let o=[],c=0;n.forEach(([,l],h)=>{if(l<=0||e&&i[h][1]>=e[h][1])return;let d=s*l/a,u=e?e[h][1]-i[h][1]:1/0,m=Math.min(Math.floor(d),u);i[h][1]+=m,c+=m,m<u&&o.push([d-Math.floor(d),h])}),s-=c,o.sort((l,h)=>h[0]-l[0]);for(let[,l]of o){if(s<=0)break;(!e||i[l][1]<e[l][1])&&(i[l][1]++,s--)}}return i.filter(([,r])=>r>0)}function Ra(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Pa=n=>String(n).replace(/'/g,"\u2019"),Xn=class{constructor(t,e=Date.now()%1e9){this.D=t,this.P=t.provinces,this.N=this.P.length,t._norm||(this.P.forEach(i=>{i.n=Pa(i.n)}),t.places.forEach(i=>{i[0]=Pa(i[0])}),t._norm=!0),this.F=Fl.map(i=>i==="inactive"?{key:i,name:"Poza rozdzia\u0142em",short:"\u2014",color:"#3b3a35",emblem:["star","#222","#555"],passive:!0,traits:{},desc:""}:{key:i,...Ai[i]}),this.K=this.F.length,this.fidx=Object.fromEntries(Fl.map((i,s)=>[i,s])),this.INACTIVE=this.fidx.inactive,this.WILD=this.fidx.wild,this.placeMap=new Map,this.P.forEach((i,s)=>{this.placeMap.has(i.n)||this.placeMap.set(i.n,s)}),t.places.forEach(i=>this.placeMap.set(i[0],i[5])),this.fullAdj=this.P.map(i=>i.nb.concat(i.sea)),this.seed=e,this.rng=Ra(e),this.log=[],this.listeners=[],this.adj=this.fullAdj,this.active=new Uint8Array(this.N).fill(1),this.UT=Kt,this.U=Ks.map(i=>({id:i,...qs[i],C:jn[qs[i].c]})),this.uidx=Object.fromEntries(Ks.map((i,s)=>[i,s])),this.cols=[],this.battles=[],this.time=0,this.turn=0}chapter(t){return Tn.find(e=>e.id===t)}placeProv(t){let e=this.placeMap.get(Pa(t));return e===void 0?-1:e}newGame(t,e,i=Date.now()%1e9,s=1){let r=this.chapter(t),a=this.N,o=this.P,c=this.fidx;this.ch=r,this.chId=r.id,this.turn=0,this.player=c[e],this.diff=s,this.dOn=!1,this.cols=[],this.battles=[],this.seed=i,this.rng=Ra(i);let l=this.rng;this.active=Uint8Array.from(o.map(f=>r.focus.includes(f.k)?1:0)),this.adj=this.fullAdj.map((f,p)=>this.active[p]?f.filter(x=>this.active[x]):[]),this.owner=new Int16Array(a);for(let f=0;f<a;f++)this.owner[f]=this.active[f]?this.WILD:this.INACTIVE;let h=new Uint8Array(a);for(let f=0;f<a;f++)if(this.active[f]){let p=r.owners[o[f].tag];p&&(this.owner[f]=c[p],h[f]=1)}for(let f=0;f<a;f++)if(this.active[f]&&!h[f])for(let p of o[f].tg){let x=r.owners[p];if(x){this.owner[f]=c[x];break}}let d=new Uint8Array(a);for(let[f,p,x,v]of r.areas||[]){let _=this.placeProv(f);if(_<0||!this.active[_])continue;let z=0;for(let E of this.bfsOrder(_,40)){if(z>=x)break;d[E]||v&&v.skipRoot&&E===_||(v&&v.over||this.owner[E]===this.WILD)&&(this.owner[E]=c[p],d[E]=1,z++)}}this.army=new Int32Array(a),this.locked=new Int32Array(a),this.ut=new Int32Array(a*Kt),this.lockT=new Int32Array(a*Kt),this.fort=new Uint8Array(a),this.fortT=new Int16Array(a).fill(-1),this.held=new Int16Array(a).fill(999),this.cs=this.F.map((f,p)=>({gold:0,manpower:0,moc:4,alive:!1,capital:-1,relations:{},allies:[],truce:{},buffs:[],qb:0,whirl:!1,monster:!!f.monster,aggr:.5+l()*.8,name:r.names&&r.names[f.key]||f.name})),this.setupMixes();for(let f=0;f<a;f++)this.owner[f]!==this.INACTIVE&&(this.cs[this.owner[f]].alive=!0);for(let f=0;f<this.K;f++)this.cs[f].alive&&f!==this.WILD&&(this.cs[f].capital=this.pickCapital(f));for(let[f,p]of Object.entries(r.capitals||{})){let x=this.placeProv(p);x>=0&&this.owner[x]===c[f]&&(this.cs[c[f]].capital=x)}this.wars={},this.sworn={},this.chWars={};for(let[f,p]of r.sworn||[])this.sworn[this.key(c[f],c[p])]=1;for(let[f,p]of r.wars||[])this.startWar(c[f],c[p]),this.chWars[this.key(c[f],c[p])]=1,this.setRelation(c[f],c[p],-50);for(let[f,p]of r.alliances||[])this.formAlliance(c[f],c[p],!0);for(let[f,p,x]of r.relations||[])this.setRelation(c[f],c[p],x);for(let f of r.whirlwind||[])this.cs[c[f]].whirl=!0;for(let f=0;f<this.K;f++)this.cs[f].monster&&this.cs[f].alive&&this.monsterWars(f);let u=this.countryNeighbours();for(let f=0;f<this.K;f++)for(let p of u[f])if(this.cs[f].relations[p]===void 0){let x=Math.round((l()-.45)*30);this.setRelation(f,p,x)}this.heroes=[];for(let[f,p,x]of r.heroes)this.addHero(f,p,x);let m=new Set;for(let f of Object.values(r.goals))for(let p of(f.places||[]).concat(f.place?[f.place]:[]))m.add(this.placeProv(p));let y={...r.armies};for(let[f,p,x]of r.stacks||[]){let v=c[p];if(!this.cs[v].alive)continue;let _=this.nearestOwned(this.placeProv(f),v);if(_<0)continue;let z=Math.min(x,y[p]||0);this.addMix(_,v,z),y[p]=(y[p]||0)-z}for(let f=0;f<this.K;f++){let p=y[this.F[f].key]||0;p<=0||!this.cs[f].alive||this.distribute(f,p,m)}for(let f=0;f<this.K;f++)if(this.cs[f].alive&&f!==this.WILD){let p=this.economy(f),x=(p.upkeep*1.8+12)*(this.T(f).incomeMul||1);p.income>x&&(this.cs[f].im=x/p.income),this.cs[f].sub=Math.max(0,Math.round(p.upkeep*.95-p.income*(this.cs[f].im||1)));let v=this.economy(f);this.cs[f].gold=Math.round(v.income*5+25),this.cs[f].manpower=Math.round(v.mpCap*.5)}this.dOn=!0;let g=this.economy(this.player);this.cs[this.player]&&(this.cs[this.player].manpower=Math.round(g.mpCap*.5)),this.fired={},this.log=[],this.result=null,this.offers=[],this.initField(),this.emit("start")}bfsOrder(t,e=1e9){let i=new Set([t]),s=[t];for(let r=0;r<s.length&&s.length<e*4;r++)for(let a of this.adj[s[r]])i.has(a)||(i.add(a),s.push(a));return s}dist(t,e,i=()=>!0){let s=new Map([[t,0]]),r=[t];for(let a=0;a<r.length;a++){let o=r[a],c=s.get(o);if(!(c>=e))for(let l of this.adj[o])s.has(l)||(s.set(l,c+1),i(l)&&r.push(l))}return s}pickCapital(t){let e=-1,i=-1;for(let s=0;s<this.N;s++)if(this.owner[s]===t){let r=this.P[s].w+(this.P[s].kind==="city"?250:this.P[s].kind==="town"?60:0);r>i&&(i=r,e=s)}return e}distribute(t,e,i){let s=this.provincesOf(t);if(!s.length)return;let r=this.cs[t].capital,a=s.map(l=>{let h=Math.sqrt(this.P[l].p+1)*(l===r?3:1)*(i.has(l)?2:1);for(let d of this.adj[l])if(this.atWar(t,this.owner[d])){h*=1.8;break}return h}),o=a.reduce((l,h)=>l+h,0),c=e;s.forEach((l,h)=>{let d=Math.floor(e*a[h]/o);this.addMix(l,t,d),c-=d}),this.addMix(r>=0?r:s[0],t,c)}setupMixes(){let t=Ul[this.chId]||{};for(let e=0;e<this.K;e++){let i=this.F[e].key,s=this.cs[e],r=t[i],a=r?Object.entries(r).map(([g,f])=>[this.uidx[g],f]):this.U.map((g,f)=>[f,g.f===i?g.w:0]).filter(([,g])=>g>0);a.length||(a=[[this.uidx.wild_mil,1]]);let o=0,c=0,l=0,h=0,d=0;for(let[g,f]of a){let p=this.U[g].C;o+=f,c+=f*p.atk,l+=f*p.def,h+=f*p.cost,d+=f*p.upk}s.mix=a,s.na=o/c,s.nd=o/l,s.nc=o/h,s.nu=d>0?o/d:0;let u=a.filter(([g])=>this.U[g].c!=="mon"),m=0,y=0;for(let[g,f]of u)m+=f,y+=f*this.U[g].C.cost;s.rmix=u.length?u:a,s.rcf=m?y/m*s.nc:1}}nearestOwned(t,e){if(t>=0&&this.owner[t]===e)return t;if(t>=0){for(let i of this.bfsOrder(t))if(this.owner[i]===e)return i}return this.cs[e].capital}addHero(t,e,i){let s=$t[t];if(!s)return null;let r=this.fidx[i||s.f],a=this.heroes.find(c=>c.key===t),o=this.nearestOwned(this.placeProv(e),r);return o<0?null:a?a.dead||a.gone?null:(a.loc=o,a.f=r,a.col=0,a):(a={key:t,f:r,loc:o,wound:0,dead:!1,gone:!1,cd:0,cast:-1,moved:-1,atkB:0,col:0},this.heroes.push(a),a)}fname(t){return this.cs?this.cs[t].name:this.F[t].name}sname(t){let e=this.fname(t),i=this.F[t];return e!==i.name&&e.length<=14?e:i.short||e}T(t){return this.F[t].traits||{}}passive(t){return!!this.F[t].passive}bsum(t,e){let i=0;for(let s of this.cs[t].buffs)s[e]&&(i+=s[e]);return i}bmul(t,e){let i=1;for(let s of this.cs[t].buffs)s[e]&&(i*=s[e]);return i}quality(t){return(this.T(t).quality||1)+this.cs[t].qb+this.bsum(t,"q")}recruitCost(t){return Ei.recruit*(this.T(t).recruitCost||1)*this.bmul(t,"rc")}provincesOf(t){let e=[];for(let i=0;i<this.N;i++)this.owner[i]===t&&e.push(i);return e}provincesCount(t){let e=0;for(let i=0;i<this.N;i++)this.owner[i]===t&&e++;return e}month(){return this.turn+1}date(){return`Miesi\u0105c ${this.turn+1}`}key(t,e){return t<e?`${t}|${e}`:`${e}|${t}`}atWar(t,e){return!!this.wars[this.key(t,e)]}hostile(t,e){return t!==e&&(e===this.WILD||t===this.WILD||this.atWar(t,e))}enemiesOf(t){let e=[];for(let i in this.wars){let[s,r]=i.split("|").map(Number);s===t?e.push(r):r===t&&e.push(s)}return e}allied(t,e){return this.cs[t].allies.includes(e)}isSworn(t,e){return!!this.sworn[this.key(t,e)]}relation(t,e){return this.cs[t].relations[e]||0}setRelation(t,e,i){this.cs[t].relations[e]=i,this.cs[e].relations[t]=i}addRelation(t,e,i){this.setRelation(t,e,Math.max(-100,Math.min(100,this.relation(t,e)+i)))}truceLeft(t,e){return Math.max(0,(this.cs[t].truce[e]||0)-this.turn)}militia(t){return(1+Math.min(8,this.P[t].p/1e5))*(this.owner[t]===this.WILD?1.25:1)}integration(t){return Math.min(1,.4+this.held[t]/24)}provIncome(t){let e=this.owner[t];return this.P[t].w*Ei.inc*this.integration(t)*(this.T(e).incomeMul||1)*this.bmul(e,"inc")*(this.cs[e].im||1)}economy(t){let e=0,i=0,s=0,r=0,a=0,o=0;for(let g=0;g<this.N;g++)if(this.owner[g]===t&&(e+=this.provIncome(g),i+=this.P[g].p,s+=this.army[g],r++,this.army[g])){let f=g*Kt;for(let p=0;p<Kt;p++){let x=this.ut[f+p];x&&(a+=x*this.U[p].C.upk,this.U[p].c==="mag"&&(o+=x))}}for(let g of this.cols)if(g.k===t)for(let[f,p]of g.list)s+=p,a+=p*this.U[f].C.upk,this.U[f].c==="mag"&&(o+=p);let c=this.T(t),l=c.mpMul||1,h=c.noUpkeep?0:a*(this.cs[t].nu||0)*Ei.upkeep*(c.upkeepMul||1),d=(c.mocBase||0)+o*.1;for(let g of this.heroesOf(t))this.wounded(g)||(d+=($t[g.key].magic||0)*.3);let u=r&&this.cs[t].sub||0,m=t===this.player&&this.dOn?Je[this.diff||0]||Je[1]:null;m&&(e*=m.inc);let y=m?m.mp:1;return{income:e+u,sub:u,upkeep:h,net:e+u-h,mpRegen:i/1e6*2*l*y,mpCap:(i/1e6*20*l+10)*y,units:s,provs:r,pop:i,mocRegen:d}}countryNeighbours(){let t=Array.from({length:this.K},()=>new Set);for(let e=0;e<this.N;e++){let i=this.owner[e];if(i!==this.INACTIVE)for(let s of this.adj[e]){let r=this.owner[s];i!==r&&t[i].add(r)}}return t}power(t){if(this._pow)return this._pow[t];let e=0;for(let i=0;i<this.N;i++)this.owner[i]===t&&(e+=this.army[i]);for(let i of this.cols)i.k===t&&(e+=Yt(i.list));return e*this.quality(t)}cachePower(){let t=new Float64Array(this.K);for(let e=0;e<this.N;e++)t[this.owner[e]]+=this.army[e];for(let e of this.cols)t[e.k]+=Yt(e.list);for(let e=0;e<this.K;e++)t[e]*=this.quality(e);this._pow=t}uc(t,e){return this.ut[t*Kt+e]}comp(t){let e=[],i=t*Kt;for(let s=0;s<Kt;s++)this.ut[i+s]>0&&e.push([s,this.ut[i+s]]);return e}movComp(t){let e=[],i=t*Kt;for(let s=0;s<Kt;s++){let r=this.ut[i+s]-this.lockT[i+s];r>0&&e.push([s,r])}return e}addU(t,e,i,s=!1){i=Math.round(i),!(i<=0)&&(this.ut[t*Kt+e]+=i,this.army[t]+=i,s&&(this.lockT[t*Kt+e]+=i,this.locked[t]+=i))}addList(t,e,i=!1){for(let[s,r]of e)this.addU(t,s,r,i)}addMix(t,e,i,s=!1){i>0&&this.addList(t,An(this.cs[e].mix,i),s)}clearProv(t){let e=t*Kt;this.ut.fill(0,e,e+Kt),this.lockT.fill(0,e,e+Kt),this.army[t]=0,this.locked[t]=0}syncLock(t){let e=t*Kt,i=0;for(let s=0;s<Kt;s++)this.lockT[e+s]>this.ut[e+s]&&(this.lockT[e+s]=this.ut[e+s]),i+=this.lockT[e+s];this.locked[t]=i}removeN(t,e,i=!0){if(e=Math.min(Math.round(e),this.army[t]),e<=0)return[];let s=this.comp(t),r=t*Kt,a=An(s.map(([o,c])=>[o,i?c/this.U[o].C.def:c]),e,s);for(let[o,c]of a)this.ut[r+o]-=c,this.army[t]-=c;return this.syncLock(t),a}cutList(t,e){if(e<=0)return[];let i=An(t.map(([r,a])=>[r,a/this.U[r].C.def]),e,t),s=new Map(i);for(let r of t)r[1]-=s.get(r[0])||0;return i}takeMove(t,e,i){let s=this.movComp(t),r=t*Kt,a;if(i){let o=new Map(s);a=i.map(([c,l])=>[c,Math.max(0,Math.min(Math.round(l),o.get(c)||0))]).filter(([,c])=>c>0)}else a=An(s,Math.min(e,this.movable(t)),s);for(let[o,c]of a)this.ut[r+o]-=c,this.army[t]-=c;return a}share(t,e){let i=this.movComp(t);i.length||(i=this.comp(t)),i.length||(i=this.cs[this.owner[t]].mix);let s=Yt(i)||1;return i.map(([r,a])=>[r,a*e/s])}mainUnit(t){let e=-1,i=0,s=t*Kt;for(let r=0;r<Kt;r++){let a=this.ut[s+r]*(1+.15*this.U[r].C.atk);a>i&&(i=a,e=r)}return e}troopAtk(t,e,i,s,r,a=!1){let o=this.P[i],c=!a&&(o.kind==="city"||o.kind==="town"),l=xm.has(o.t),h=wm.has(o.t),d=0;for(let[u,m]of e){let y=this.U[u],g=y.c,f=y.C.atk;g==="cav"?f*=l?1.25:h?.75:1:g==="sap"&&c?f*=1.7:g==="mag"&&s&&(f*=.5),r&&g!=="fly"&&(f*=.8),d+=m*f}return d*this.cs[t].na}troopDef(t,e){let i=this.owner[t],s=this.P[t],r=s.kind==="city"||s.kind==="town",a=Vl.has(s.t),o=t*Kt,c=0;for(let l=0;l<Kt;l++){let h=this.ut[o+l];if(!h)continue;let d=this.U[l],u=d.c,m=d.C.def;u==="hvy"&&r||u==="rng"&&(a||r)?m*=1.2:u==="mag"&&e&&(m*=.5),c+=h*m}return c*this.cs[i].nd}troopDefL(t,e,i,s){let r=this.P[i],a=r.kind==="city"||r.kind==="town",o=Vl.has(r.t),c=0;for(let[l,h]of e){let d=this.U[l],u=d.c,m=d.C.def;u==="hvy"&&a||u==="rng"&&(o||a)?m*=1.2:u==="mag"&&s&&(m*=.5),c+=h*m}return c*this.cs[t].nd}unitCost(t,e){return this.recruitCost(t)*this.U[e].C.cost*this.cs[t].nc}unitUpkeep(t,e){return this.T(t).noUpkeep?0:Ei.upkeep*(this.T(t).upkeepMul||1)*this.U[e].C.upk*(this.cs[t].nu||0)}unitStr(t,e){return{atk:this.U[e].C.atk*this.cs[t].na*this.quality(t),def:this.U[e].C.def*this.cs[t].nd*this.quality(t)}}mixCost(t){return this.recruitCost(t)*(this.cs[t].rcf||1)}recruitable(t){let e=this.F[t].key,i=new Set(this.cs[t].mix.map(([s])=>s));for(let s=0;s<this.N;s++)if(this.owner[s]===t&&this.army[s])for(let[r]of this.comp(s))i.add(r);return[...i].filter(s=>this.U[s].c!=="mon"&&this.U[s].f===e)}fortCost(t){return this.fort[t]>=$n?1/0:Ia[this.fort[t]]}canFort(t,e){return this.owner[e]===t&&this.fort[e]<$n&&this.fortT[e]!==this.turn&&this.cs[t].gold>=this.fortCost(e)}buildFort(t,e){return this.canFort(t,e)?(this.cs[t].gold-=this.fortCost(e),this.fort[e]++,this.fortT[e]=this.turn,this.emit("fort",{i:e,k:t,level:this.fort[e]}),!0):!1}H(t){return $t[t.key]}heroByKey(t){return this.heroes.find(e=>e.key===t)}heroUp(t){return t&&!t.dead&&!t.gone}hf(t,e,i,s){return We(t.key,e,i,s)}wounded(t){return t.wound>this.turn}heroesOf(t){return this.heroes.filter(e=>e.f===t&&this.heroUp(e))}heroesAt(t,e){return this.heroes.filter(i=>i.loc===t&&!i.col&&this.heroUp(i)&&(e===void 0||i.f===e))}canHeroMove(t){return this.heroUp(t)&&!t.col}noMagicAt(t,e){return!!this.P[t].ot||e.some(i=>this.H(i).otataral&&this.heroUp(i))}heroBonus(t,e,i,s){let r=0,a=0,o=!1;for(let c of t){if(!this.heroUp(c)||this.wounded(c))continue;let l=this.H(c);r+=(l[e]||0)+(e==="atk"?c.atkB:0),i&&e==="atk"&&(r+=l.siege||0),l.magic&&!s&&(r+=.02*l.magic,a+=.8*l.magic),l.dragnipur&&(o=!0)}return{pct:Math.max(-.5,Math.min(_m,r)),flat:a,drag:o}}heroFate(t,e){let i=this.H(t),s=this.rng()<(i.hardy?Bl/2:Bl);return s&&i.reborn?(t.atkB+=.06,t.wound=this.turn+2,this.note(`${i.name} ${this.hf(t,"ginie\u2026 i powstaje zn\xF3w, silniejszy","ginie\u2026 i powstaje zn\xF3w, silniejsza","gin\u0105\u2026 i powstaj\u0105 zn\xF3w, silniejsi")} ni\u017C przedtem.`,[t.f]),"reborn"):s&&!i.immortal?(this.killHero(t,e),"dead"):(t.wound=this.turn+1+Hl,"wounded")}killHero(t,e){this.heroUp(t)&&(t.dead=!0,this.note(`${this.H(t).name} ${this.hf(t,"ginie","ginie","gin\u0105")}${e?" \u2013 "+e:""}.`,[t.f]),this.emit("heroDead",t))}defMods(t){let e=this.owner[t],i=this.P[t],s=this.T(e),r=(Js[i.t]||1)*1.25;return i.kind==="city"?r*=1.3+(s.cityDef||0):i.kind==="town"&&(r*=1.15+(s.cityDef||0)*.4),this.cs[e].capital===t&&(r*=1.15),this.fort[t]&&(r*=1+Da*this.fort[t]),this.cs[e].whirl&&(i.tag==="raraku"||i.tg.includes("raraku"))&&(r*=1+(s.whirlwind||.4)),r}defense(t,e=[]){let i=this.owner[t],s=this.heroesAt(t,i),r=this.noMagicAt(t,s.concat(e)),a=this.heroBonus(s,"def",!1,r);return((this.troopDef(t,r)+this.militia(t))*this.quality(i)*(1+a.pct)+a.flat)*this.defMods(t)}attack(t,e,i,s=[],r=null){let a=this.owner[t],o=this.P[e],c=this.T(a),l=o.kind==="city"||o.kind==="town",h=this.noMagicAt(e,s.concat(this.heroesAt(e,this.owner[e]))),d=this.heroBonus(s,"atk",l,h),u=r||this.share(t,i),m=Yt(u),y=this.troopAtk(a,u,e,h,!this.P[t].nb.includes(e))*this.quality(a)*(1+d.pct)+(m>0?d.flat:0);return l&&c.munitions&&(y*=1+c.munitions),y}winChance(t,e,i,s=[],r=null){let a=this.attack(t,e,i,s,r)/Math.max(this.defense(e,s),.01);return Math.max(0,Math.min(1,(a-.67)/(1.5-.67)))}recruit(t,e,i,s=-1){let r=this.cs[t],a=this.T(t);if(this.owner[e]!==t||i<=0||a.noRecruit||s>=0&&(this.U[s].f!==this.F[t].key||this.U[s].c==="mon"))return 0;let o=s>=0?this.unitCost(t,s):this.mixCost(t);return i=Math.min(i,Math.floor(r.gold/o),Math.floor(r.manpower)),i<=0?0:(r.gold-=i*o,r.manpower-=i,s>=0?this.addU(e,s,i,!0):this.addList(e,An(r.rmix,i),!0),this.trainUntil[e]=this.time+60,i)}movable(t){return Math.max(0,this.army[t]-this.locked[t])}refuge(t,e){for(let i of this.bfsOrder(t))if(i!==t&&this.owner[i]===e)return i;return-1}conquer(t,e,i){this.owner[t]=e,this.held[t]=0,this.fort[t]>0&&this.fort[t]--;let s=this.wars[this.key(e,i)];if(s&&(s.took[e]=(s.took[e]||0)+1),i!==this.WILD&&this.cs[i].capital===t){this.cs[i].gold=Math.round(this.cs[i].gold*.7),this.cs[i].capital=this.pickCapital(i);let r=`${this.turn}|${e}|${i}`;this._capMsg!==r&&(this._capMsg=r,this.note(`${this.fname(e)}: zdobyto ${this.P[t].n} \u2013 siedzib\u0119 w\u0142adzy wroga (${this.fname(i)})!`,[e,i]))}this.cs[e].capital<0&&(this.cs[e].capital=t),this.cs[e].alive||(this.cs[e].alive=!0),i!==this.WILD&&!this.provincesCount(i)&&this.eliminate(i,e),this.emit("owner",t)}eliminate(t,e){let i=this.cs[t];i.alive=!1,i.capital=-1;for(let s of this.enemiesOf(t))delete this.wars[this.key(t,s)];for(let s=0;s<this.K;s++)this.cs[s].allies=this.cs[s].allies.filter(r=>r!==t);i.allies=[];for(let s of this.heroesOf(t))s.dead=!0;for(let s of this.cols.slice())s.k===t&&this.removeCol(s);this.note(`${this.fname(t)} przestaje istnie\u0107 \u2013 pokonane przez: ${this.fname(e)}.`,[t,e]),this.emit("eliminated",{f:t,by:e})}mageOk(t){return this.heroUp(t)&&!this.wounded(t)&&(this.H(t).magic||0)>0}spellBlocked(t){return this.mageOk(t)?t.col?`${this.H(t).name} ${this.hf(t,"maszeruje","maszeruje","maszeruj\u0105")} z armi\u0105 \u2013 czary rzuca si\u0119 tylko z prowincji.`:t.cast===this.turn?"Ten mag rzuci\u0142 ju\u017C czar w tym miesi\u0105cu.":this.noMagicAt(t.loc,this.heroesAt(t.loc).filter(e=>e!==t))?"Otataral t\u0142umi tu magi\u0119.":null:`${this.H(t).name}: ${this.hf(t,"ranny lub niedost\u0119pny","ranna lub niedost\u0119pna","ranni lub niedost\u0119pni")}.`}spellTargets(t,e){let i=t.f;return e==="heal"?[t.loc]:e==="strike"?[...this.dist(t.loc,Fe.strike.range).keys()].filter(r=>r!==t.loc&&this.army[r]>0&&this.owner[r]!==this.WILD&&this.atWar(i,this.owner[r])&&!this.noMagicAt(r,this.heroesAt(r))):e==="travel"?[...this.dist(t.loc,Fe.travel.range).keys()].filter(r=>r!==t.loc&&this.owner[r]===i&&!this.noMagicAt(r,this.heroesAt(r))):[]}cast(t,e,i,s={}){let r=Fe[e],a=t.f,o=this.cs[a],c=this.H(t);if(this.spellBlocked(t)||o.moc<r.cost||!this.spellTargets(t,e).includes(i))return null;o.moc-=r.cost,t.cast=this.turn;let l={sp:e,h:t.key,target:i};if(e==="strike"){let h=Math.min(Math.floor(this.army[i]*.5),Math.round(2+.9*c.magic));l.lost=this.removeN(i,h),l.kill=Yt(l.lost),this.note(`${c.name} uderza moc\u0105 groty w ${this.P[i].n}: ginie ${h} oddz. (${this.fname(this.owner[i])}).`,[a,this.owner[i]])}else if(e==="travel"){let h=Math.min(this.movable(t.loc),s.n!==void 0?s.n:8+2*c.magic,8+2*c.magic),d=(s.heroes||[]).map(m=>this.heroByKey(m)).filter(m=>m&&m.f===a&&m.loc===t.loc&&m!==t&&this.canHeroMove(m)),u=this.takeMove(t.loc,h,null);this.syncLock(t.loc),this.addList(i,u);for(let m of[t,...d])m.loc=i,m.moved=this.turn;l.n=Yt(u)}else if(e==="heal"){let h=this.heroesAt(i,a).filter(u=>this.wounded(u));for(let u of h)u.wound=0;let d=Math.round(2+.6*c.magic);this.addMix(i,a,d,!0),this.trainUntil[i]=this.time+60,l.add=d,l.healed=h.map(u=>u.key)}return this.emit("spell",l),l}assassinReady(t){return this.heroUp(t)&&!this.wounded(t)&&this.H(t).type==="assassin"&&t.cd<=this.turn}assassinTargets(t){let e=this.dist(t.loc,2);return this.heroes.filter(i=>this.heroUp(i)&&i.f!==t.f&&this.atWar(t.f,i.f)&&e.has(i.loc))}assassinChance(t,e){let i=this.H(e),s=(this.H(t).skill||.3)+.15;return i.type==="assassin"&&(s-=.25),i.type==="ascendant"&&(s-=.3),i.immortal&&(s-=.1),this.P[e.loc].kind==="city"&&(s-=.05),Math.max(.05,Math.min(.85,s))}assassinate(t,e){if(!this.assassinReady(t)||!this.assassinTargets(t).includes(e))return null;t.cd=this.turn+4;let i=this.H(t),s=this.H(e),r=this.rng()<this.assassinChance(t,e),a={h:t.key,t:e.key,ok:r};if(r)s.immortal||s.type==="ascendant"?(e.wound=this.turn+5,a.fate="wounded",this.note(`${i.name} rani w zamachu: ${s.name}.`,[t.f,e.f])):(a.fate="dead",this.killHero(e,`zamach: ${i.name}`));else{let o=this.rng();o<.12&&!i.immortal?(a.self="dead",this.killHero(t,`nieudany zamach na: ${s.name}`)):o<.45&&(a.self="wounded",t.wound=this.turn+1+Hl),this.note(`Zamach na: ${s.name} nie powi\xF3d\u0142 si\u0119.`,[t.f,e.f])}return this.emit("assassin",a),a}startWar(t,e){t===e||this.atWar(t,e)||(this.wars[this.key(t,e)]={start:this.turn,took:{},lost:{},att:t},this.cs[t].allies=this.cs[t].allies.filter(i=>i!==e),this.cs[e].allies=this.cs[e].allies.filter(i=>i!==t))}monsterWars(t){for(let e=0;e<this.K;e++)e!==t&&e!==this.WILD&&e!==this.INACTIVE&&this.cs[e].alive&&(this.startWar(t,e),this.setRelation(t,e,-100))}canDeclareWar(t,e){return t!==e&&!this.atWar(t,e)&&this.cs[t].alive&&this.cs[e].alive&&e!==this.WILD&&e!==this.INACTIVE&&this.truceLeft(t,e)===0}declareWar(t,e,i=!1){if(!this.canDeclareWar(t,e))return!1;if(this.allied(t,e)&&this.breakAlliance(t,e),this.startWar(t,e),this.addRelation(t,e,-60),this.note(`${this.fname(t)} wypowiada wojn\u0119: ${this.fname(e)}.`,[t,e]),!i){for(let s of this.cs[e].allies.slice())if(!(s===t||this.allied(s,t)||this.atWar(s,t))){if(s===this.player){this.emit("allyCall",{ally:e,attacker:t});continue}this.relation(s,e)>-10&&(this.startWar(s,t),this.addRelation(s,t,-40),this.note(`${this.fname(s)} dotrzymuje sojuszu i staje do wojny przeciw: ${this.fname(t)}.`,[s,t]))}}for(let s of this.cs[e].allies)this.addRelation(s,t,-15);return this.emit("war",{a:t,b:e}),!0}joinWar(t,e){this.atWar(t,e)||(this.startWar(t,e),this.addRelation(t,e,-40),this.note(`${this.fname(t)} przyst\u0119puje do wojny przeciw: ${this.fname(e)}.`,[t,e]))}warScore(t,e){let i=this.wars[this.key(t,e)];return i?(i.took[t]||0)-(i.took[e]||0):0}peaceImpossible(t,e){return this.isSworn(t,e)||this.chWars[this.key(t,e)]&&this.turn<20||this.cs[t].monster||this.cs[e].monster||this.goalAgainst(t,e)||this.goalAgainst(e,t)}goalAgainst(t,e){if(t===this.player)return!1;let i=this.ch.goals[this.F[t].key];if(!i)return!1;if(i.type==="destroy")return this.fidx[i.faction]===e;if(i.type==="kill"){let s=this.heroByKey(i.hero);return!!s&&s.f===e&&this.heroUp(s)}return!1}makePeace(t,e){let i=this.key(t,e);return!this.wars[i]||this.peaceImpossible(t,e)?!1:(delete this.wars[i],this.cs[t].truce[e]=this.turn+15,this.cs[e].truce[t]=this.turn+15,this.addRelation(t,e,20),this.note(`Pok\xF3j: ${this.fname(t)} i ${this.fname(e)}.`,[t,e]),this.emit("peace",{a:t,b:e}),!0)}acceptsPeace(t,e){let i=this.wars[this.key(e,t)];if(!i||this.peaceImpossible(e,t))return!1;let s=this.warScore(t,e),r=this.turn-i.start,a=this.power(e),o=this.power(t),c=i.lost[t]||0,l=Math.max(1,o/Math.max(this.quality(t),.1)),h=c/(l+c);if(s<=-2||s<=0&&o<a*.7||h>.5&&s<=1)return!0;let d=Math.max(2,Math.round(this.provincesCount(e)*.25));return s>=d&&r>=3?this.rng()<.6:r>12&&s<=1?this.rng()<.35:r>20?this.rng()<.6:!1}acceptsAlliance(t,e){if(this.atWar(e,t)||this.allied(e,t)||this.cs[e].monster||this.cs[t].monster||this.passive(t))return!1;let i=this.relation(e,t),s=this.enemiesOf(e).some(r=>r!==this.WILD&&this.enemiesOf(t).includes(r));return i>=35||i>=10&&s||i>=20&&this.power(e)>this.power(t)*1.5}formAlliance(t,e,i=!1){this.allied(t,e)||(this.atWar(t,e)&&delete this.wars[this.key(t,e)],this.cs[t].allies.push(e),this.cs[e].allies.push(t),this.addRelation(t,e,15),i||this.note(`Sojusz: ${this.fname(t)} i ${this.fname(e)}.`,[t,e]))}breakAlliance(t,e){this.allied(t,e)&&(this.cs[t].allies=this.cs[t].allies.filter(i=>i!==e),this.cs[e].allies=this.cs[e].allies.filter(i=>i!==t),this.addRelation(t,e,-30),this.note(`${this.fname(t)} zrywa sojusz: ${this.fname(e)}.`,[t,e]))}gift(t,e,i){let s=this.cs[t];if(i=Math.min(i,Math.floor(s.gold)),i<=0)return 0;s.gold-=i,this.cs[e].gold+=i;let r=Math.max(this.economy(e).income,1);return this.addRelation(t,e,Math.min(25,Math.round(30*i/(r*3)))),i}endTurnEconomy(){for(let t=0;t<this.K;t++){let e=this.cs[t];if(!e.alive||t===this.INACTIVE)continue;let i=this.economy(t);if(e.gold+=i.net,e.manpower=Math.min(i.mpCap,e.manpower+i.mpRegen),e.moc=Math.min(Ys,e.moc+i.mocRegen),e.gold<0){let s=Math.ceil(-e.gold/Ei.upkeep/6);this.shrinkArmy(t,s),e.gold=Math.min(0,e.gold*.5),t===this.player&&this.note("Brak z\u0142ota na \u017Co\u0142d \u2013 cz\u0119\u015B\u0107 oddzia\u0142\xF3w zdezerterowa\u0142a!",[t])}e.buffs=e.buffs.filter(s=>s.until>this.turn+1)}for(let t=0;t<this.N;t++)this.held[t]<999&&this.held[t]++;for(let t=0;t<this.K;t++)for(let e in this.cs[t].relations){let i=this.cs[t].relations[e];i>0?this.cs[t].relations[e]=i-.25:i<0&&(this.cs[t].relations[e]=Math.min(0,i+.3))}this.turn++}shrinkArmy(t,e){let i=this.provincesOf(t).filter(s=>this.army[s]>0).sort((s,r)=>this.army[r]-this.army[s]);for(let s of i){if(e<=0)break;let r=Math.min(e,Math.ceil(this.army[s]*.3));this.removeN(s,r,!1),e-=r}for(let s of this.cols){if(e<=0)break;if(s.k!==t)continue;let r=Math.min(e,Math.ceil(Yt(s.list)*.3));this.cutList(s.list,r),s.list=s.list.filter(a=>a[1]>0),e-=r}}runEvents(){let t=[],e=this.fidx;return(this.ch.events||[]).forEach((i,s)=>{if(this.fired[s]||this.month()<i.turn)return;this.fired[s]=1;let r=i.f?e[i.f]:-1,a=!0;switch(i.type){case"war":{let o=e[i.a],c=e[i.b];if(i.aiOnly&&(o===this.player||c===this.player)){a=!1;break}a=this.declareWar(o,c);break}case"spawn":a=this.spawn(i);break;case"whirlwind":a=this.cs[r].alive,a&&(this.cs[r].whirl=!0);break;case"reinforce":{if(a=this.cs[r].alive,!a)break;let o=this.placeProv(i.place);(o<0||this.owner[o]!==r)&&(o=this.cs[r].capital),i.u&&this.uidx[i.u]!==void 0?this.addU(o,this.uidx[i.u],i.units):this.addMix(o,r,i.units),this.cs[r].sub=(this.cs[r].sub||0)+Math.round(i.units*Ei.upkeep*(this.T(r).upkeepMul||1)*.8*10)/10,i.hero&&this.addHero(i.hero,this.P[o].n,i.f);break}case"betray":{if(a=this.cs[r].alive,!a)break;for(let o of i.vs.map(c=>e[c]))this.cs[o].alive&&(this.allied(r,o)&&this.breakAlliance(r,o),this.cs[r].truce[o]=0,this.cs[o].truce[r]=0,this.startWar(r,o),this.setRelation(r,o,-80));i.ally&&this.cs[e[i.ally]].alive&&this.formAlliance(r,e[i.ally],!0);break}case"buff":a=this.cs[r].alive,a&&(this.cs[r].qb+=i.quality);break;case"plague":{for(let o=0;o<this.N;o++)this.P[o].k===i.continent&&this.army[o]>0&&this.removeN(o,Math.round(this.army[o]*i.loss),!1);for(let o of this.cols)this.P[this.colProv(o)].k===i.continent&&(this.cutList(o.list,Math.round(Yt(o.list)*i.loss)),o.list=o.list.filter(c=>c[1]>0));if(i.kill){let o=this.heroByKey(i.kill);this.heroUp(o)&&(o.dead=!0,this.emit("heroDead",o))}break}case"econ":a=this.cs[r].alive,a&&(this.cs[r].gold=Math.min(this.cs[r].gold,i.gold),this.cs[r].buffs.push({until:this.turn+i.turns,inc:i.mul}));break;case"heroLeave":{let o=this.heroByKey(i.hero);a=this.heroUp(o),a&&(o.gone=!0,r>=0&&(this.cs[r].qb+=i.quality||0));break}case"heroDie":{let o=this.heroByKey(i.hero);a=this.heroUp(o),a&&(o.dead=!0,this.emit("heroDead",o));break}}a&&(t.push({kind:"event",text:i.text,f:r>=0?r:void 0,type:i.type}),this.note(i.text,r>=0?[r,this.player]:[this.player],!0))}),t}spawn(t){let e=this.fidx[t.f],i=this.placeProv(t.place);if(i<0||!this.active[i])return!1;let s=new Set((t.allies||[]).map(o=>this.fidx[o])),r=[];for(let o of this.bfsOrder(i)){if(r.length>=(t.n||1))break;s.has(this.owner[o])&&this.owner[o]!==e||o!==i&&this.owner[o]!==this.WILD&&this.cs[this.owner[o]].capital===o||r.push(o)}if(!r.length)return!1;let a=this.cs[e];a.alive=!0,a.monster=!!(this.F[e].monster||t.monster);for(let o of r){let c=this.owner[o];for(let l of this.heroesAt(o,c))l.loc=this.refuge(o,c),l.loc<0&&(l.dead=!0);this.owner[o]=e,this.held[o]=0,this.clearProv(o),this.fort[o]=0,c!==this.WILD&&c!==e&&(this.cs[c].capital===o&&(this.cs[c].capital=this.pickCapital(c)),this.provincesCount(c)||this.eliminate(c,e))}this.addMix(r[0],e,Math.round(t.units*(r.length>1?.7:1)));for(let o=1;o<r.length;o++)this.addMix(r[o],e,Math.round(t.units*.3/(r.length-1)));a.capital=r[0],t.hero&&this.addHero(t.hero,this.P[r[0]].n,t.f),a.monster&&this.monsterWars(e);for(let o of s)this.cs[o].alive&&this.formAlliance(e,o,!0);for(let o of(t.wars||[]).map(c=>this.fidx[c]))this.cs[o].alive&&this.startWar(e,o);return this.emit("owner",r[0]),!0}drawCard(){if(this.month()%5!==0)return null;let t=this.rng,e=za[Math.floor(t()*za.length)],i=[];for(let h=0;h<this.K;h++)this.cs[h].alive&&!this.passive(h)&&!this.cs[h].monster&&h!==this.player&&i.push(h);let s=(t()<.4||!i.length)&&this.cs[this.player].alive?this.player:i[Math.floor(t()*i.length)];if(s===void 0)return null;let r=this.cs[s],a=this.economy(s),o="",c=this.provincesOf(s).filter(h=>this.army[h]>0).sort((h,d)=>this.army[d]-this.army[h]);switch(e.effect){case"darkness":r.buffs.push({until:this.turn+3,q:.15}),o="Armie zyskuj\u0105 +15% si\u0142y przez 3 miesi\u0105ce.";break;case"heal":{let h=this.heroesOf(s).filter(u=>this.wounded(u));h.forEach(u=>{u.wound=0});let d=Math.max(2,Math.round(a.units*.08));r.capital>=0&&this.addMix(r.capital,s,d),o=`${h.length?"Ranni bohaterowie wracaj\u0105 do zdrowia. ":""}W stolicy staje ${d} nowych oddz.`;break}case"plague":{let h=0;for(let d of c.slice(0,3)){let u=Math.round(this.army[d]*.12);this.removeN(d,u,!1),h+=u}o=`Zaraza zabiera ${h} oddz.`;break}case"scheme":{if(r.allies.length){let h=r.allies[Math.floor(t()*r.allies.length)];this.breakAlliance(s,h),o=`Sojusz z: ${this.fname(h)} rozpada si\u0119.`}else{let h=[...this.countryNeighbours()[s]].filter(d=>d!==this.WILD&&d!==this.INACTIVE);if(h.length){let d=h[Math.floor(t()*h.length)];this.addRelation(s,d,-30),o=`Stosunki z: ${this.fname(d)} gwa\u0142townie si\u0119 psuj\u0105.`}else o="Intryga nie znajduje ofiary."}break}case"assassinate":{let h=this.heroesOf(s).filter(d=>!this.wounded(d));if(h.length){let d=h[Math.floor(t()*h.length)];d.wound=this.turn+5,o=`${this.H(d).name} ${this.hf(d,"zostaje ci\u0119\u017Cko ranny","zostaje ci\u0119\u017Cko ranna","zostaj\u0105 ci\u0119\u017Cko ranni")}.`}else o="N\xF3\u017C trafia w pustk\u0119.";break}case"hounds":{let h=0;for(let d of c.slice(0,2)){let u=Math.min(this.army[d],6);this.removeN(d,u),h+=u}o=`Ogary rozszarpuj\u0105 ${h} oddz.`;break}case"luck":if(t()<.5){let h=Math.round(a.income*4+10);r.gold+=h,o=`Szcz\u0119\u015Bcie: skarbiec ro\u015Bnie o ${h} z\u0142ota.`}else{let h=Math.round(Math.max(0,r.gold)*.5);r.gold-=h,o=`Pech: przepada ${h} z\u0142ota.`}break;case"earth":t()<.6?(r.buffs.push({until:this.turn+4,inc:1.3}),o="Ziemia rodzi obficie: +30% dochodu przez 4 miesi\u0105ce."):(r.buffs.push({until:this.turn+4,inc:.8}),o="Ziemia dr\u017Cy: \u221220% dochodu przez 4 miesi\u0105ce.");break;case"throne":{for(let h=0;h<this.N;h++)this.owner[h]===s&&this.held[h]<24&&(this.held[h]=24);r.manpower=Math.min(a.mpCap,r.manpower+10),o="Zdobyte ziemie przyjmuj\u0105 now\u0105 w\u0142adz\u0119; przybywa poborowych.";break}case"crown":{let h=Math.round(a.income*3+15);r.gold+=h,o=`Skarbiec ro\u015Bnie o ${h} z\u0142ota.`;break}case"sceptre":r.buffs.push({until:this.turn+4,rc:.7}),o="Rekrutacja ta\u0144sza o 30% przez 4 miesi\u0105ce.";break;case"orb":r.moc=Math.min(Ys,r.moc+10),o="Magowie zyskuj\u0105 10 punkt\xF3w Mocy.";break}let l={kind:"card",card:e,f:s,out:o};return this.note(`Talia Smok\xF3w: ${e.name} \u2013 ${this.fname(s)}. ${o}`,[s],!0),l}graceFor(t,e){return e===this.player&&t!==this.player&&this.turn<(Je[this.diff]||Je[1]).grace}goalOf(t){return this.ch.goals[this.F[t].key]}goalStatus(t=this.player){let e=this.goalOf(t);if(!e)return{state:null,lines:[]};if(!this.cs[t].alive)return{state:"lose",lines:[{text:"Twoja frakcja upad\u0142a",ok:!1}]};let i=a=>this.owner[this.placeProv(a)],s=[],r=null;if(e.type==="hold"){for(let a of e.places)s.push({text:a,ok:i(a)===t});s.every(a=>a.ok)&&(r="win")}else if(e.type==="survive"){let a=[t];e.keepFaction&&a.push(this.fidx[e.keepFaction]);for(let o of e.places)s.push({text:o,ok:a.includes(i(o))});s.push({text:`Miesi\u0105c ${Math.min(this.month(),e.until)} z ${e.until}`,ok:this.month()>e.until}),s.slice(0,-1).some(o=>!o.ok)?r="lose":this.month()>e.until&&(r="win")}else if(e.type==="reach"){let a=this.heroByKey(e.hero),o=this.placeProv(e.place),c=this.heroUp(a);s.push({text:`${$t[e.hero].name} \u017Cyje`,ok:c}),s.push({text:`${$t[e.hero].name} w: ${e.place}`,ok:c&&a.loc===o&&this.owner[o]===t});for(let l of e.keep||[])s.push({text:`${l} w Twoich r\u0119kach`,ok:i(l)===t});c?s.every(l=>l.ok)&&(r="win"):r="lose"}else if(e.type==="kill"){let a=this.heroByKey(e.hero),o=!a||a.dead;s.push({text:`${$t[e.hero].name} nie \u017Cyje`,ok:o}),o&&(r="win")}else if(e.type==="destroy"){let a=this.fidx[e.faction];s.push({text:`${this.fname(a)} pokonane`,ok:!this.cs[a].alive}),this.cs[a].alive||(r="win")}return{state:r,lines:s}}aiGoalProvinces(t){let e=this.goalOf(t),i=new Set;if(!e)return i;for(let s of(e.places||[]).concat(e.place?[e.place]:[])){let r=this.placeProv(s);r>=0&&i.add(r)}if(e.type==="kill"){let s=this.heroByKey(e.hero);this.heroUp(s)&&i.add(s.loc)}return i}note(t,e=[],i=!1){this.log.push({turn:this.turn,text:t,who:e}),this.log.length>300&&this.log.shift(),this.emit("note",{text:t,who:e,important:i})}on(t){this.listeners.push(t)}emit(t,e){for(let i of this.listeners)i(t,e)}save(){let t=[];for(let e=0;e<this.ut.length;e++)this.ut[e]&&t.push([Math.floor(e/Kt),Ks[e%Kt],this.ut[e]]);return JSON.stringify({v:2,ch:this.chId,seed:this.seed,turn:this.turn,player:this.F[this.player].key,diff:this.diff,owner:Array.from(this.owner),army:Array.from(this.army),ut:t,fort:Array.from(this.fort),held:Array.from(this.held),cs:this.cs,wars:this.wars,heroes:this.heroes,fired:this.fired,log:this.log.slice(-80),rs:Math.floor(this.rng()*1e9),field:this.saveField()})}load(t){let e=JSON.parse(t);if(e.v!==1&&e.v!==2||e.owner.length!==this.N||!this.chapter(e.ch))return!1;let i=this.chapter(e.ch);if(this.ch=i,this.chId=i.id,this.seed=e.seed,this.rng=Ra(e.rs||e.seed),this.turn=e.turn,this.player=this.fidx[e.player],this.diff=e.diff===void 0?1:e.diff,this.dOn=!0,this.active=Uint8Array.from(this.P.map(s=>i.focus.includes(s.k)?1:0)),this.adj=this.fullAdj.map((s,r)=>this.active[r]?s.filter(a=>this.active[a]):[]),this.owner=Int16Array.from(e.owner),this.held=Int16Array.from(e.held),this.cols=[],this.battles=[],this.locked=new Int32Array(this.N),this.cs=e.cs,this.wars=e.wars,this.heroes=e.heroes,this.fired=e.fired||{},this.log=e.log||[],this.setupMixes(),this.army=new Int32Array(this.N),this.ut=new Int32Array(this.N*Kt),this.lockT=new Int32Array(this.N*Kt),this.fort=e.fort?Uint8Array.from(e.fort):new Uint8Array(this.N),this.fortT=new Int16Array(this.N).fill(-1),e.ut)for(let[s,r,a]of e.ut){let o=this.uidx[r];o!==void 0?this.addU(s,o,a):this.addMix(s,this.owner[s],a)}else e.army.forEach((s,r)=>{s>0&&this.addMix(r,this.owner[r],s)});this.sworn={};for(let[s,r]of i.sworn||[])this.sworn[this.key(this.fidx[s],this.fidx[r])]=1;this.chWars={};for(let[s,r]of i.wars||[])this.chWars[this.key(this.fidx[s],this.fidx[r])]=1;for(let s of this.heroes)s.col===void 0&&(s.col=0);if(this.result=null,this.offers=[],this.loadField(e.v===2?e.field:null),e.v===1)for(let s of this.heroes)s.col=0;return this.emit("start"),!0}};Nl(Xn,{split:An,TERRAIN_DEF:Js});function Wl(n){let t=[];for(let e=0;e<n.K;e++)e!==n.player&&e!==n.INACTIVE&&n.cs[e].alive&&!n.passive(e)&&t.push(e);for(let e=t.length-1;e>0;e--){let i=Math.floor(n.rng()*(e+1));[t[e],t[i]]=[t[i],t[e]]}n.offers=n.offers||[],n.cachePower();for(let e of t)n.cs[e].alive&&bm(n,e);n._pow=null}function Gl(n,t,e,i){let s=[],r=[];for(let a of e){let o=!1,c=!1;for(let l of n.adj[a]){let h=n.owner[l];i.has(h)?o=!0:h===n.WILD&&(c=!0)}o?s.push(a):c&&r.push(a)}return{front:s,wildFront:r}}function jl(n,t,e){let i=[...e].filter(a=>n.owner[a]!==t&&n.active[a]);if(!i.length)return null;let s=new Int32Array(n.N).fill(99),r=[];for(let a of i)s[a]=0,r.push(a);for(let a=0;a<r.length;a++){let o=r[a];for(let c of n.adj[o])s[c]>s[o]+1&&(s[c]=s[o]+1,r.push(c))}return s}function bm(n,t){let e=n.cs[t],i=n.rng,s=n.T(t);e.monster||km(n,t);let r=n.provincesOf(t);if(!r.length)return;let a=n.enemiesOf(t).filter(g=>n.cs[g].alive),o=new Set(a),c=a.length>0,l=n.aiGoalProvinces(t),h=n.goalOf(t),d=h&&h.type==="kill"?h.hero:null,u=jl(n,t,l),{front:m,wildFront:y}=Gl(n,t,r,o);if(!s.noRecruit){let g=n.economy(t),f=n.mixCost(t),p=Ei.upkeep*(s.upkeepMul||1),x=c?.9:.6,v=p>0?Math.floor(g.income*x/p)-g.units:0,_=g.income*(c?.5:2);if(v>0&&e.gold>_+f){let z=Math.min(v,Math.floor((e.gold-_)/f),Math.floor(e.manpower));if(z>0){let E=m.length?m:y.length?y:Xl(n,t,r),U=(E.length?E:[e.capital>=0?e.capital:r[0]]).map(T=>[Qs(n,T,t)+(l.has(T)?6:0)+(u?30/(1+u[T]):0),T]).sort((T,k)=>k[0]-T[0]).slice(0,5),w=z;U.forEach(([,T],k)=>{let I=k===U.length-1?w:Math.ceil(z/U.length);w-=n.recruit(t,T,Math.min(I,w))})}}}if(!e.monster&&i()<.5){let g=n.economy(t).income*3+20,f=[e.capital,...l].filter(p=>p>=0&&n.owner[p]===t&&n.fort[p]<2&&Qs(n,p,t)>12).sort((p,x)=>Qs(n,x,t)-Qs(n,p,t));for(let p of f){if(e.gold<g+n.fortCost(p))break;n.buildFort(t,p)}}for(let g of n.heroesOf(t))if(!(!n.mageOk(g)||n.spellBlocked(g))){if(e.moc>=Fe.heal.cost&&n.heroesAt(g.loc,t).some(f=>n.wounded(f))){n.cast(g,"heal",g.loc);continue}if(e.moc>=Fe.strike.cost){let f=n.spellTargets(g,"strike").filter(p=>!n.graceFor(t,n.owner[p])).map(p=>[n.army[p]*(l.has(p)?1.5:1)*(Am(n,p,t)?1.5:1),p]).sort((p,x)=>x[0]-p[0]);f.length&&n.army[f[0][1]]>=6&&(e.moc>=8||i()<.6)&&n.cast(g,"strike",f[0][1])}}for(let g of n.heroesOf(t)){if(!n.assassinReady(g))continue;let f=n.assassinTargets(g).filter(p=>!n.graceFor(t,p.f)).map(p=>[Tm(n,p)*n.assassinChance(g,p)*(p.key===d?4:1),p]).sort((p,x)=>x[0]-p[0]);f.length&&f[0][0]>.1&&i()<.6&&n.assassinate(g,f[0][1])}}function $l(n,t){let e=n.cs[t],i=n.provincesOf(t),s=n.cols.filter(_=>_.k===t);if(!i.length)return;let r=n.enemiesOf(t).filter(_=>n.cs[_].alive),a=new Set(r),o=r.length>0,c=n.aiGoalProvinces(t),l=n.goalOf(t),h=l&&l.type==="destroy"?n.fidx[l.faction]:-1,d=l&&l.type==="kill"?l.hero:null,u=jl(n,t,c),m=new Map,y=new Map;for(let _ of n.cols)if(_.k===t){let z=_.state==="march"?_.dest:_.state==="battle"&&_.b<0?_.a:-1;z>=0&&m.set(z,(m.get(z)||0)+n.colUnits(_))}else _.state==="march"&&_.dest>=0&&n.owner[_.dest]===t&&n.hostile(t,_.k)&&y.set(_.dest,(y.get(_.dest)||0)+n.colAtk(_,_.dest));let{front:g,wildFront:f}=Gl(n,t,i,a),p=_=>c.has(_)?Math.ceil(n.army[_]*.55):_===e.capital?Math.ceil(n.army[_]*.25):0;for(let[_,z]of y){let E=Math.ceil((z*1.25-n.defense(_))/Math.max(.1,n.quality(t)*n.defMods(_)))-(m.get(_)||0);if(E<=0)continue;let M=n.adj[_].filter(U=>n.owner[U]===t&&!y.has(U)&&n.movable(U)>0).sort((U,w)=>n.movable(w)-n.movable(U));for(let U of M){if(E<=0)break;let w=Math.min(n.movable(U)-p(U),E+2);w<=0||n.marchOut(t,U,w,[],{node:_})&&(E-=w,m.set(_,(m.get(_)||0)+w))}}let x=[...g,...f].sort((_,z)=>n.movable(z)-n.movable(_));for(let _ of x){if(n.owner[_]!==t||y.has(_))continue;let z=n.adj[_].filter(E=>n.hostile(t,n.owner[E])&&(a.has(n.owner[E])||n.owner[E]===n.WILD)&&!n.graceFor(t,n.owner[E])).map(E=>[(zm(n,E,t,c,h,d)+(u?6/(1+u[E]):0))/Math.max(n.defense(E),.5),E]).sort((E,M)=>M[0]-E[0]);for(let[,E]of z){if(n.owner[_]!==t)break;let M=n.movable(_)-Em(n,_,t,a,c);if(M<=0)break;let U=n.owner[E]===n.WILD,w=n.heroesAt(_,t).filter(D=>!n.wounded(D)&&n.H(D).type!=="assassin"&&n.H(D).type!=="schemer"),T=U?1.15:n.owner[E]===n.player?(Je[n.diff]||Je[1]).margin:1.25,k=Mm(n,_,E,w,T),I=m.get(E)||0;if(I>=k||k-I>M)continue;let X=Math.min(M,Math.ceil((k-I)*(U?1.8:1.5))),P=X>=n.army[_]*.5?w.map(D=>D.key):[];n.marchOut(t,_,X,P,{node:E})&&m.set(E,I+X)}}for(let _ of n.battles){if(_.done)continue;let z=_.side[0].k===t?0:_.side[1].k===t?1:-1;if(z<0)continue;let E=z===0?_.sa:_.sd,M=z===0?_.sd:_.sa,U=_.end-n.time;if(E>M*1.25||E<M*.45||U<25)continue;let w=[];for(let k of i){if(k===_.prov||n.movable(k)<3||y.has(k))continue;let I=n.P[k].l,X=Math.hypot(I[0]-_.x,I[1]-_.y);X<12&&w.push([X,k])}w.sort((k,I)=>k[0]-I[0]);let T=0;for(let[,k]of w.slice(0,4)){let I=Math.floor((n.movable(k)-p(k))*.75);if(I<2)continue;let X=n.route(t,{a:k,b:-1,t:0},_.at,{});if(!(!X||n.routeTime({a:k,b:-1,t:0},X,1)>U-5)&&n.marchOut(t,k,I,[],_.at)&&++T>=2)break}}let v=g.filter(_=>n.owner[_]===t);if(v.length||(v=f.filter(_=>n.owner[_]===t)),v.length||(v=Xl(n,t,i)),u&&v.length>1){let _=Math.min(...v.map(z=>u[z]));v=v.filter(z=>u[z]<=_+1)}for(let _ of c)n.owner[_]===t&&!v.includes(_)&&v.push(_);if(v.length){let _=new Int32Array(n.N).fill(-1),z=new Int32Array(n.N).fill(-1),E=[];for(let M of v)_[M]=0,z[M]=M,E.push(M);for(let M=0;M<E.length;M++){let U=E[M];for(let w of n.adj[U])_[w]<0&&n.owner[w]===t&&(_[w]=_[U]+1,z[w]=z[U],E.push(w))}for(let M of i){if(_[M]<=0||n.time-n.aiSent[M]<60||y.has(M))continue;let U=n.movable(M),w=M===e.capital?Math.ceil(n.army[M]*.3):o?0:Math.floor(n.army[M]*.5),T=U-w,k=n.heroesAt(M,t);if(T<Math.max(2,n.army[M]*.2)){T<=0&&k.length&&n.army[M]===0&&n.marchOut(t,M,0,k.map(X=>X.key),{node:z[M]})&&(n.aiSent[M]=n.time);continue}if(n.rng()>(o?.7:.1))continue;let I=T>=n.army[M]*.5?k.map(X=>X.key):[];n.marchOut(t,M,T,I,{node:z[M]})&&(n.aiSent[M]=n.time)}}for(let _ of s)!_.gone&&_.state==="halt"&&n.orderCol(_,{pred:z=>n.owner[z]===t});l&&l.type==="reach"&&Sm(n,t,l)}function Mm(n,t,e,i,s){let r=n.attack(t,e,1,i),a=n.attack(t,e,2,i),o=Math.max(.01,a-r),c=r-o;return Math.max(1,Math.ceil((n.defense(e,i)*s-c)/o)+1)}function Sm(n,t,e){let i=n.heroByKey(e.hero),s=n.placeProv(e.place);if(!n.heroUp(i)||i.f!==t||s<0)return;if(i.col){let h=n.colById(i.col);h&&h.state==="halt"&&n.orderCol(h,{node:s});return}if(i.loc===s)return;let r=i.loc,a=n.route(t,{a:r,b:-1,t:0},{node:s},{});if(!a)return;let o=n.heroesAt(r,t),c=Math.floor(n.movable(r)*.85),l=a.nodes.find(h=>n.hostile(t,n.owner[h]));l!==void 0&&(n.graceFor(t,n.owner[l])||n.winChance(r,l,c,o)<.6)||n.marchOut(t,r,c,o.map(h=>h.key),{node:s})}function Tm(n,t){let e=n.H(t);return .4+(e.atk||0)+(e.def||0)+(e.magic||0)/8+(e.type==="ascendant"?.6:0)}function Am(n,t,e){for(let i of n.adj[t])if(n.owner[i]===e)return!0;return!1}function Em(n,t,e,i,s){let r=0;for(let o of n.adj[t])i.has(n.owner[o])&&(r=Math.max(r,n.army[o]));let a=s.has(t)?Math.max(Math.ceil(r*.8)+3,Math.ceil(n.army[t]*.55)):Math.ceil(r*.3);return Math.min(n.army[t],a+(t===n.cs[e].capital?2:0))}function Qs(n,t,e){let i=0;for(let s of n.adj[t]){let r=n.owner[s];r!==e&&r!==n.WILD&&(i+=n.army[s]*(n.atWar(e,r)?3:.4))}return i+(t===n.cs[e].capital?5:0)}function zm(n,t,e,i,s,r){let a=n.owner[t],o=n.P[t],c=1+o.w/120+(o.kind==="city"?2:o.kind==="town"?.8:0)+(a!==n.WILD&&n.cs[a].capital===t?5:0);return i.has(t)&&(c+=8),a===s&&(c+=3),r&&n.heroesAt(t).some(l=>l.key===r)&&(c+=6),a===n.WILD&&(c*=.6),c}function Xl(n,t,e){let i=[];for(let s of e)for(let r of n.adj[s])if(n.owner[r]!==t){i.push(s);break}return i}function km(n,t){let e=n.cs[t],i=n.rng,s=n.enemiesOf(t);for(let a of s)!n.cs[a].alive||n.peaceImpossible(t,a)||!n.acceptsPeace(t,a)||(a===n.player?!n.offers.some(o=>o.type==="peace"&&o.from===t)&&i()<.5&&n.offers.push({type:"peace",from:t}):n.acceptsPeace(a,t)&&n.makePeace(t,a));let r=s.filter(a=>n.cs[a].alive&&!n.cs[a].monster);if(n.turn>=3&&r.length===0&&i()<e.aggr*.006){let a=n.power(t),c=[...n.countryNeighbours()[t]].filter(l=>l!==n.WILD&&l!==n.INACTIVE&&n.cs[l].alive&&!n.passive(l)&&!n.cs[l].monster&&!n.allied(t,l)&&n.truceLeft(t,l)===0&&!n.atWar(t,l)&&!(l===n.player&&n.turn<10)).map(l=>[Cm(n,l)/Math.max(a,1),n.relation(t,l),l]).filter(([l,h])=>l<.6&&h<5).sort((l,h)=>l[0]+l[1]/150-(h[0]+h[1]/150));c.length&&n.declareWar(t,c[0][2])}if(e.allies.length<3&&i()<.04){let c=[...n.countryNeighbours()[t]].filter(l=>l!==n.WILD&&l!==n.INACTIVE&&n.cs[l].alive&&!n.passive(l)&&!n.cs[l].monster&&!n.allied(t,l)&&!n.atWar(t,l)).sort((l,h)=>n.relation(t,h)-n.relation(t,l))[0];c!==void 0&&n.relation(t,c)>25&&(c===n.player?n.offers.some(l=>l.type==="alliance"&&l.from===t)||n.offers.push({type:"alliance",from:t}):n.acceptsAlliance(c,t)&&n.formAlliance(t,c))}}function Cm(n,t){let e=n.power(t);for(let i of n.cs[t].allies)e+=n.power(i)*.6;return e}var qn={swords:n=>`<g stroke="${n}" stroke-width="4.2" stroke-linecap="round"><path d="M18 18 L46 50 M46 18 L18 50"/></g>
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
    <path stroke="#0007" stroke-width="1.4" fill="none" d="M32 12 L29 20 L34 26 L29 33 L34 39 M28 46 H36"/>`},tr={inf:n=>`<circle cx="24" cy="38" r="12" fill="none" stroke="${n}" stroke-width="4"/><circle cx="24" cy="38" r="3.5" fill="${n}"/>
    <path stroke="${n}" stroke-width="4.5" stroke-linecap="round" d="M30 32 L50 12"/><path stroke="${n}" stroke-width="3.5" stroke-linecap="round" d="M33 23 L41 31"/>`,hvy:n=>`<path fill="${n}" d="M16 14 H48 V34 C48 46 40 53 32 57 C24 53 16 46 16 34 Z"/><path fill="#000a" d="M30 14 H34 V56 L32 57 L30 56 Z M16 28 H48 V32 H16 Z"/>`,war:n=>`<path stroke="${n}" stroke-width="4.5" stroke-linecap="round" d="M22 56 L40 14"/>
    <path fill="${n}" d="M36 10 C44 10 52 16 54 26 C48 24 43 25 39 28 L35 24 C37 19 37 14 36 10 Z"/>`,rng:n=>`<path fill="none" stroke="${n}" stroke-width="4" stroke-linecap="round" d="M20 10 C38 20 38 44 20 54"/><path stroke="${n}" stroke-width="1.8" d="M20 10 L20 54"/>
    <path stroke="${n}" stroke-width="3.2" stroke-linecap="round" d="M14 32 H50"/><path fill="${n}" d="M50 26 L58 32 L50 38 Z"/><path stroke="${n}" stroke-width="2.4" d="M14 32 L9 27 M14 32 L9 37"/>`,cav:n=>`<path fill="${n}" d="M20 56 C19 46 21 38 26 31 C22 30 18 28 16 24 C21 25 24 24 27 21 L30 12 L34 18 C42 18 49 24 50 34 L52 44 C50 47 46 47 44 44 L41 37 C39 42 39 48 41 56 Z"/><circle cx="36" cy="25" r="2" fill="#000b"/>`,sap:n=>`<circle cx="30" cy="40" r="15" fill="${n}"/><rect x="25" y="20" width="10" height="7" rx="1.5" fill="${n}"/>
    <path fill="none" stroke="${n}" stroke-width="2.6" stroke-linecap="round" d="M30 21 C32 14 38 12 42 14"/><path fill="${n}" d="M45 6 L47 12 L53 10 L48 14 L52 19 L46 16 L43 21 L43 15 L37 14 L43 12 Z"/>`,mag:n=>`<path fill="${n}" d="M32 6 L36 26 L56 30 L36 34 L32 56 L28 34 L8 30 L28 26 Z"/><circle cx="48" cy="12" r="3" fill="${n}"/><circle cx="15" cy="48" r="2.4" fill="${n}"/>`,eli:n=>`<path fill="${n}" d="M16 40 C16 26 22 18 32 18 C42 18 48 26 48 40 V50 H40 V42 H24 V50 H16 Z"/><path fill="#000a" d="M22 32 H42 V36 H34 V44 H30 V36 H22 Z"/>
    <path fill="${n}" d="M30 18 C28 12 31 7 38 6 C44 6 50 9 52 15 C47 13 41 13 34 18 Z"/>`,hor:n=>`<path stroke="${n}" stroke-width="4" stroke-linecap="round" d="M32 58 V24"/><path fill="none" stroke="${n}" stroke-width="3.6" stroke-linecap="round" d="M20 8 V18 C20 24 25 26 32 26 C39 26 44 24 44 18 V8 M32 8 V26"/>`,fly:n=>`<ellipse cx="32" cy="34" rx="3.5" ry="16" fill="${n}"/><path fill="${n}" d="M30 28 C22 18 12 16 6 20 C10 26 20 30 30 31 Z M34 28 C42 18 52 16 58 20 C54 26 44 30 34 31 Z"/>
    <path fill="${n}" opacity=".75" d="M30 35 C22 38 14 44 12 50 C20 50 27 44 30 38 Z M34 35 C42 38 50 44 52 50 C44 50 37 44 34 38 Z"/>`,mon:n=>qn.claw(n)};function ql(n,t="#f1e4c4",e=20){let i=tr[n]||tr.inf;return`<svg width="${e}" height="${e}" viewBox="4 4 56 56" xmlns="http://www.w3.org/2000/svg">${i(t)}</svg>`}function ji(n,t=22){let e=tr[n]||tr.inf;return`<svg class="ctile" width="${t}" height="${t}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="62" height="62" rx="12" fill="#1c1610" stroke="#d6ac5c" stroke-opacity=".55" stroke-width="2"/>
    <g transform="translate(32 32) scale(.8) translate(-32 -32)">${e("#f1e4c4")}</g></svg>`}function Zl(n,t,e=40){let i=qn[n]||qn.star;return`<svg width="${e}" height="${e}" viewBox="4 6 56 56" xmlns="http://www.w3.org/2000/svg">${i(t)}</svg>`}function Zn(n,t=28,e){let[i,s,r]=n||["star","#222","#ccc"],a=qn[i]||qn.star,o=t,c=Math.round(t*1.12);return`<svg class="shield" width="${o}" height="${c}" viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 5 H60 V34 C60 53 47 63 32 70 C17 63 4 53 4 34 Z" fill="${s}" stroke="${e||r}" stroke-width="3.5"/>
    <path d="M9 9.5 H55 V34 C55 50 44 58.5 32 64.5 C20 58.5 9 50 9 34 Z" fill="none" stroke="${e||r}" stroke-opacity=".35" stroke-width="1.5"/>
    <g transform="translate(32 35) scale(.78) translate(-32 -34)">${a(r)}</g></svg>`}var C=n=>document.getElementById(n),_t=n=>Math.round(n).toLocaleString("pl-PL"),G=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Yl=n=>(n>0?"+":n<0?"\u2212":"")+_t(Math.abs(n)),ge=n=>{n=Math.max(0,Math.round(n));let t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60;return(t?`${t}:${String(e).padStart(2,"0")}`:`${e}`)+":"+String(i).padStart(2,"0")},Jl=[.25,.5,1,2,4,8,16],Lm='<svg viewBox="0 0 12 12" width="15" height="15" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx=".7" fill="currentColor"/><rect x="7" y="1.5" width="3" height="9" rx=".7" fill="currentColor"/></svg>',Im='<svg viewBox="0 0 12 12" width="15" height="15" aria-hidden="true"><path d="M3 1.3v9.4l7.6-4.7z" fill="currentColor"/></svg>',er=n=>n===.25?"\xBC\xD7":n===.5?"\xBD\xD7":`${n}\xD7`,ir="malazan_save_v1",Ql="malazan_progress_v1",tc="malazan_diff_v1",ec="malazan_reports_v1",ic="malazan_speed_v1",Dm={city:"miasto",town:"osada",land:"kraina",region:"kraina",island:"wyspa"},$i={commander:"\u2694\uFE0F",mage:"\u2728",assassin:"\u{1F5E1}\uFE0F",ascendant:"\u{1F451}",schemer:"\u{1F3AD}"},Um={commander:"dow\xF3dca",mage:"mag",assassin:"skrytob\xF3jca",ascendant:"ascendent",schemer:"intrygant"},nc=(n,t)=>t==="dead"?We(n,"poleg\u0142","poleg\u0142a","polegli"):t==="wounded"?We(n,"ranny","ranna","ranni"):t==="reborn"?We(n,"zgin\u0105\u0142 i powsta\u0142 zn\xF3w","zgin\u0119\u0142a i powsta\u0142a zn\xF3w","zgin\u0119li i powstali zn\xF3w"):t,nr=n=>We(n,"ranny","ranna","ranni");function Nm(n){return n>=1e6?(n/1e6).toFixed(1).replace(".",",")+" mln":n>=1e3?Math.round(n/1e3)+" tys.":_t(n)}function En(n){try{return localStorage.getItem(n)}catch{return null}}function Kn(n,t){try{localStorage.setItem(n,t)}catch{}}function Om(n){try{localStorage.removeItem(n)}catch{}}var sr=class{constructor(t,e){this.G=t,this.V=e,this.mode="menu",this.mapMode="pol",this.sel=-1,this.selCol=0,this.mv=null,this.target=null,this.queue=[],this.turnEvents=[],this.recording=!1,this.busy=!1,this.btRef=null,this.btView="",this.btSide=new Map,this.marching=new Set,this.warned=new Set,this.sheetKind=null,this.sheetSig="",this.roadSegs=[],this.chipSig="",this.paused=!1,this.ownersDirty=!1,this.lastOv=0,this.lastUi=0,this.lastHud=0,this.lastWarn=0,this.lastSave=0;let i=parseFloat(En(ic));this.speed=Jl.includes(i)?i:1,this.diff=Math.max(0,Math.min(2,parseInt(En(tc)||"1",10)||0)),this.reports=En(ec)!=="0",t.ai={month:Wl,tactics:$l},e.setIcons(t.F.map(s=>Zn(s.emblem,30)),Object.fromEntries(Object.keys(jn).map(s=>[s,ql(s,"#f1e4c4",26)]))),t.on((s,r)=>this.onGame(s,r)),C("mNew").onclick=()=>this.showChapters(),C("mCont").onclick=()=>this.continueGame(),C("mCodex").onclick=()=>this.codex(),C("mHelp").onclick=()=>this.help(),C("mCred").onclick=()=>this.credits(),C("bEnd").onclick=()=>this.skip(),C("tPause").onclick=()=>this.togglePause(),C("tSpeed").onclick=()=>this.speedMenu(),C("bDip").onclick=()=>this.openDiplomacy(),C("bHero").onclick=()=>this.openHeroes(),C("bGoal").onclick=()=>this.goalModal(),C("bMode").onclick=()=>this.cycleMapMode(),C("bMenu").onclick=()=>this.gameMenu(),C("modal").onclick=s=>{s.target.id==="modal"&&this.modalDismiss&&performance.now()-this.modalAt>400&&this.closeModal()},window.onBack=()=>this.back(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="play"&&this.save()}),C("mCont").classList.toggle("hidden",!this.hasSave()),this.updTime(),this.menuMap()}hasSave(){return!!En(ir)}progress(){try{return JSON.parse(En(Ql)||"{}")}catch{return{}}}markWon(t,e){let i=this.progress();i[t]=i[t]||[],i[t].includes(e)||i[t].push(e),Kn(Ql,JSON.stringify(i))}shield(t,e=26){let i=this.G.F[t];return Zn(i.emblem,e)}fshield(t,e=26){return Zn(Ai[t].emblem,e)}modalOpen(){return!C("modal").classList.contains("hidden")}menuMap(){let t=this.G,e=this.V;e.setColors(t.F.map(i=>i.color)),e.setInactive(1023),e.setMode("ter"),e.setOwners(new Int16Array(t.N).fill(t.WILD)),e.setLabels(this.continentLabels()),e.setPlaces(t.D.places,null),e.setBadges([]),e.setRoutes([]),e.setBattles([]),e.setRoads(null)}continentLabels(){let t=this.G,e=this.V,i=[];for(let[s,r]of Object.entries(t.D.continents)){let a=0,o=0,c=0,l=[];if(t.P.forEach((d,u)=>{d.k===s&&(a+=e.areas[u],o+=d.l[0]*e.areas[u],c+=d.l[1]*e.areas[u],l.push(u))}),!a)continue;o/=a,c/=a;let h=Math.sqrt(a);i.push({text:r,x:o,y:c,size:Math.min(1.3*h/Math.max(r.length,4),.32*h)})}return i}showMenu(){this.mode="menu",this.hideAll(),C("chapters").classList.add("hidden"),C("menu").classList.remove("hidden"),C("mCont").classList.toggle("hidden",!this.hasSave()),this.menuMap()}hideAll(){["top","bottom","banner","sheet","side","battle","speeds"].forEach(t=>C(t).classList.add("hidden")),C("bchips").innerHTML="",this.chipSig="",this.closeModal(),this.sel=-1,this.V.sel=-1,this.selCol=0,this.mv=null,this.target=null,this.btRef=null,this.sheetKind=null}showChapters(){this.mode="chapters",this.hideAll(),C("menu").classList.add("hidden");let t=this.progress(),e=C("chapters");e.innerHTML=`<header><h2>Kampania \xB7 10 tom\xF3w sagi</h2><button class="btn small" id="chBack">Wr\xF3\u0107</button></header>
      <div class="grid">${Tn.map(i=>{let s=t[i.id]||[];return`<div class="ch" data-c="${i.id}"><div class="bk">${G(i.book)}</div><h4>${G(i.title)}</h4><p>${G(i.intro)}</p>
          <div class="won">${s.length?s.map(r=>this.fshield(r,18)).join("")+`<span>&nbsp;uko\u0144czono ${s.length}/${i.playable.length}</span>`:`<span>${i.playable.length} frakcje do wyboru</span>`}</div></div>`}).join("")}</div>`,e.classList.remove("hidden"),C("chBack").onclick=()=>this.showMenu(),e.querySelectorAll("[data-c]").forEach(i=>i.onclick=()=>this.chapterIntro(i.dataset.c)),this.menuMap()}chapterIntro(t){let e=this.G,i=e.chapter(t);this.mode="chapter",C("chapters").classList.add("hidden"),e.newGame(i.id,i.playable[0],1),this.previewMap();let[s,r,a]=i.view;this.V.focus(s,r,this.V.worldZoom(a));let o=this.progress()[i.id]||[];this.modal(`<h3>${G(i.book)}: ${G(i.title)}</h3><p class="lore">${G(i.intro)}</p>
      <p style="color:var(--mut);margin:10px 0 0">Poziom trudno\u015Bci:</p>
      <div class="row" id="ciDiff">${Je.map((h,d)=>`<button class="btn small ${d===this.diff?"primary":""}" data-d="${d}">${h.name}</button>`).join("")}</div>
      <p style="color:var(--mut);font-size:12.5px;margin:4px 0 0" id="ciDiffTxt"></p>
      <p style="color:var(--mut);margin-top:10px">Wybierz stron\u0119 konfliktu:</p>
      ${i.playable.map(h=>`<div class="fac">${this.fshield(h,34)}<div style="flex:1"><b>${G(i.names&&i.names[h]||Ai[h].name)}</b>${o.includes(h)?' <span class="tag ally">UKO\u0143CZONO</span>':""}
        <div class="g">\u{1F3AF} ${G(i.goals[h].text)}</div><div class="d">${G(Ai[h].desc)}</div>
        <div class="row"><button class="btn primary small" data-f="${h}">Graj t\u0105 frakcj\u0105</button></div></div></div>`).join("")}
      <div class="row"><button class="btn" id="ciBack">Wr\xF3\u0107 do listy</button><button class="btn" id="ciMap">Obejrzyj map\u0119</button></div>`,!1),document.querySelectorAll("#mbox [data-f]").forEach(h=>h.onclick=()=>this.startGame(i.id,h.dataset.f));let c=["Wi\u0119cej z\u0142ota i poboru, a wrogowie daj\u0105 Ci trzy miesi\u0105ce na przygotowanie.","Zalecany: miesi\u0105c spokoju na start, potem pe\u0142na wojna.","Mniej z\u0142ota, wr\xF3g atakuje od pierwszego dnia i ch\u0119tniej ryzykuje."],l=h=>{this.diff=h,Kn(tc,String(h)),document.querySelectorAll("#ciDiff [data-d]").forEach(d=>d.classList.toggle("primary",+d.dataset.d===h)),C("ciDiffTxt").textContent=c[h]};document.querySelectorAll("#ciDiff [data-d]").forEach(h=>h.onclick=()=>l(+h.dataset.d)),l(this.diff),C("ciBack").onclick=()=>this.showChapters(),C("ciMap").onclick=()=>{this.closeModal(),this.banner(`<b>${G(i.title)}</b> \u2013 podgl\u0105d mapy`,'<button class="btn small primary" id="bkCh">Wyb\xF3r frakcji</button>'),C("bkCh").onclick=()=>{C("banner").classList.add("hidden"),this.chapterIntro(t)}}}previewMap(){let t=this.G,e=this.V;e.setColors(t.F.map(i=>i.color)),e.setInactive(t.INACTIVE),e.setMode("pol"),e.setOwners(t.owner),e.setLabels(this.computeLabels(t.owner)),e.setPlaces(t.D.places,t.active),e.setBadges([]),e.setRoutes([]),e.setBattles([]),e.setRoads(null)}startGame(t,e){let i=this.G;i.newGame(t,e,Date.now()%1e9|0,this.diff),this.lastStart=[t,e],this.enterPlay();let s=i.cs[i.player].capital,r=s>=0?i.P[s].l:[i.ch.view[0],i.ch.view[1]];this.V.focus(r[0],r[1],Math.max(this.V.worldZoom(i.ch.view[2])*1.6,9)),this.save(),this.goalModal(!0)}continueGame(){let t=En(ir),e=!1;try{e=!!t&&this.G.load(t)}catch(s){console.error(s),e=!1}if(!e){this.toast("Nie uda\u0142o si\u0119 wczyta\u0107 zapisu","bad");return}this.lastStart=[this.G.chId,this.G.F[this.G.player].key],this.enterPlay();let i=this.G.cs[this.G.player].capital;if(i>=0){let s=this.G.P[i].l;this.V.focus(s[0],s[1],Math.max(this.V.worldZoom(this.G.ch.view[2])*1.6,9))}this.paused=!0,this.updTime(),this.toast("Gra wczytana \u2013 czas stoi. Naci\u015Bnij \u25B6, aby go wznowi\u0107.")}enterPlay(){let t=this.G;this.mode="play",this.hideAll(),C("menu").classList.add("hidden"),C("chapters").classList.add("hidden"),C("top").classList.remove("hidden"),C("bottom").classList.remove("hidden"),this.queue=[],this.turnEvents=[],this.btSide.clear(),this.marching.clear(),this.warned.clear(),this.paused=!1,this.ownersDirty=!1,t.pending=[],t.offers=[];for(let e of t.battles)for(let i=0;i<2;i++)(e.side[i].k===t.player||t.sideCols(e,i).some(s=>s.k===t.player))&&this.btSide.set(e.id,i);for(let e of t.cols)e.k===t.player&&e.state==="march"&&this.marching.add(e.id);this.buildRoads(),this.V.setMode(this.mapMode==="ter"?"ter":"pol"),this.updTime(),this.refresh()}buildRoads(){let t=this.G,e=[];for(let i=0;i<t.N;i++)if(t.active[i]){for(let s of t.adj[i])if(s>i||!t.adj[s].includes(i)){let r=t.P[i].l,a=t.P[s].l;e.push([r[0],r[1],a[0],a[1],t.isSea(i,s)?1:0,i,s])}}this.roadSegs=e}tick(t,e){if(this.mode!=="play")return;let i=this.G,s=this.V;s.anim=e/1e3;let r=!this.paused&&!this.busy&&!this.modalOpen()&&i.result!=="lose";if(r){let o=Math.min(t,.1)*this.speed,c=0;for(;o>1e-6&&c++<40;){let l=Math.min(.5,o);i.step(l),o-=l}this.afterTime()}let a=r?Math.max(60,Math.min(400,250/this.speed)):400;e-this.lastOv>a&&(this.lastOv=e,this.refreshBadges()),e-this.lastUi>300&&(this.lastUi=e,this.liveUpdate(e)),r&&e-this.lastSave>6e4&&(this.lastSave=e,this.save())}afterTime(){let t=this.G;this.ownersDirty&&(this.ownersDirty=!1,this.refreshOwners(),this.refreshHUD(),this.checkEnd())||(t.pending.length?this.monthDone():this.queue.length&&!this.modalOpen()&&!this.recording&&this.next())}monthDone(){let t=this.G;for(let e of t.pending){for(let i of e.evs)this.queue.push({type:"event",...i});e.card&&this.queue.push({type:"card",...e.card})}t.pending=[];for(let e of t.offers||[])this.queue.push(e);t.offers=[],this.save(),this.refresh(),this.recording||(this.toast(`\u{1F4C5} ${t.date()}`,"","month"),this.next())}liveUpdate(t){let e=this.G;if(this.updClock(),this.mv){let i=this.mv.src,s=i.col?e.colById(i.col):null;i.col&&(!s||s.state!=="march"&&s.state!=="halt")?(this.cancelMove(!1),this.toast(s?s.state==="battle"?"\u2694\uFE0F Armia wesz\u0142a do bitwy \u2013 rozkaz przerwany":"Armia ucieka \u2013 rozkaz przerwany":"Tej armii ju\u017C nie ma \u2013 rozkaz przerwany","bad")):!i.col&&e.owner[i.prov]!==e.player&&(this.cancelMove(!1),this.toast(`\u{1F525} ${e.P[i.prov].n} utracona \u2013 rozkaz przerwany`,"bad"))}if(t-this.lastHud>1e3&&this.refreshHUD(),this.selCol){let i=e.colById(this.selCol);!i||!e.colSeen(i,e.player,e.vision(e.player))?this.selectCol(0):this.sheetKind==="col"&&this.showColumn(i)}else this.sel>=0&&this.sheetKind==="prov"&&this.showProvince(this.sel,!1);this.btRef&&this.renderBattle(!1),this.renderChips(),t-this.lastWarn>1e3&&(this.lastWarn=t,this.warnEnemies())}warnEnemies(){let t=this.G,e=t.player;if(this.recording)return;let i=new Set;for(let s of t.cols){if(i.add(s.id),s.k===e||this.warned.has(s.id)||!t.hostile(e,s.k)||!Yt(s.list)||s.state==="rout")continue;let r=t.colProv(s);t.owner[r]!==e&&!(s.state==="march"&&s.dest>=0&&t.owner[s.dest]===e&&t.friend(e,t.owner[r]))||(this.warned.add(s.id),this.toast(`\u26A0\uFE0F ${t.sname(s.k)}: wroga armia (${_t(Yt(s.list))} oddz.) w: ${t.P[r].n}`,"bad"))}if(this.warned.size>200)for(let s of[...this.warned])i.has(s)||this.warned.delete(s)}togglePause(){this.paused=!this.paused,C("speeds").classList.add("hidden"),this.updTime()}speedMenu(){let t=C("speeds");if(!t.classList.contains("hidden")){t.classList.add("hidden");return}t.innerHTML="<span>Tempo czasu</span>"+Jl.map(e=>`<button class="btn small ${e===this.speed?"primary":""}" data-v="${e}">${er(e)}</button>`).join(""),t.querySelectorAll("[data-v]").forEach(e=>e.onclick=()=>{this.setSpeed(+e.dataset.v),t.classList.add("hidden")}),t.classList.remove("hidden")}setSpeed(t){this.speed=t,Kn(ic,String(t)),this.paused=!1,this.updTime(),this.toast(`Tempo czasu: ${er(t)} \u2013 miesi\u0105c trwa ${ge(240/t)}`)}updTime(){C("tPause").innerHTML=this.paused?Im:Lm,C("tPause").title=this.paused?"Wzn\xF3w czas":"Zatrzymaj czas",C("tPause").classList.toggle("primary",this.paused),C("tSpeed").textContent=er(this.speed),this.updClock()}updClock(){let t=C("hClock");if(!t)return;let e=this.G;t.classList.toggle("paused",this.paused),C("hBar").style.width=(e.monthFrac()*100).toFixed(1)+"%",C("hLeft").textContent=this.paused?"pauza":ge((e.turn+1)*240-e.time)}skip(){let t=this.G;this.busy||t.result==="lose"||this.mode!=="play"||(this.mv&&this.cancelMove(!1),this.target&&this.cancelTarget(),C("speeds").classList.add("hidden"),this.busy=!0,C("busy").innerHTML="<span>Mija miesi\u0105c\u2026</span>",C("busy").classList.remove("hidden"),this.turnEvents=[],this.recording=!0,setTimeout(()=>{try{t.skipMonth()}catch(i){console.error(i)}this.recording=!1,this.busy=!1,C("busy").classList.add("hidden"),this.ownersDirty=!1,this.refreshOwners(),this.report();let e=t.battles.find(i=>!i.done&&this.involved(i));e&&this.reports&&!this.btRef&&this.openBattle(e),t.pending.length?this.monthDone():(this.refresh(),this.next())},40))}onTap(t,e){let i=this.G,s=this.V;if(this.mode!=="play")return;if(C("speeds").classList.add("hidden"),this.target){let o=s.pick(t,e);o>=0&&this.target.list.includes(o)?this.spellAt(o):this.cancelTarget();return}let r=s.hitTest(t,e);if(this.mv){let o=this.goalAt(t,e,r);o?this.moveDialog(this.mv.src,o):this.toast("Tam nie da si\u0119 pomaszerowa\u0107");return}if(r){if(r.kind==="battle"){let o=i.battles.find(c=>c.id===r.id);if(o){this.openBattle(o);return}}if(r.kind==="col"&&i.colById(r.id)){this.selectCol(r.id);return}if(r.kind==="gar"&&r.prov>=0){this.select(r.prov);return}}let a=s.pick(t,e);if(a<0){this.select(-1);return}if(!i.active[a]){this.select(-1),this.toast(`${i.P[a].n} \u2013 poza obszarem tego rozdzia\u0142u`);return}this.select(a)}goalAt(t,e,i){let s=this.G,r=this.V,a=this.mv.src;if(i&&i.kind==="battle"){let c=s.battles.find(l=>l.id===i.id&&!l.done);if(c)return{kind:"battle",bt:c,goal:this.atGoal(c.at)}}if(i&&i.kind==="col"){let c=s.colById(i.id);if(c&&c.id!==a.col)return{kind:"col",col:c,goal:c.b<0?{node:c.a}:{a:c.a,b:c.b,t:c.t}}}if(r.zoom>=3){let c=-1,l=18,h=null,d=12;for(let u of this.roadSegs){let[m,y]=r.mapToScreen(u[0],u[1]),[g,f]=r.mapToScreen(u[2],u[3]);if(Math.max(m,g)<t-20||Math.min(m,g)>t+20||Math.max(y,f)<e-20||Math.min(y,f)>e+20)continue;let p=Math.hypot(t-m,e-y),x=Math.hypot(t-g,e-f);p<l&&(l=p,c=u[5]),x<l&&(l=x,c=u[6]);let v=g-m,_=f-y,z=v*v+_*_;if(z<1)continue;let E=Math.max(0,Math.min(1,((t-m)*v+(e-y)*_)/z)),M=Math.hypot(t-(m+v*E),e-(y+_*E));M<d&&(d=M,h={a:u[5],b:u[6],t:E})}if(c>=0&&l<=10)return{kind:"node",prov:c,goal:{node:c}};if(h)return h.t<.06?{kind:"node",prov:h.a,goal:{node:h.a}}:h.t>.94?{kind:"node",prov:h.b,goal:{node:h.b}}:{kind:"edge",goal:{a:h.a,b:h.b,t:h.t}};if(c>=0)return{kind:"node",prov:c,goal:{node:c}}}if(i&&i.kind==="gar"&&i.prov>=0)return{kind:"node",prov:i.prov,goal:{node:i.prov}};let o=r.pick(t,e);return o>=0&&s.active[o]?{kind:"node",prov:o,goal:{node:o}}:null}atGoal(t){return t.b<0?{node:t.a}:{a:t.a,b:t.b,t:t.t}}back(){if(!C("speeds").classList.contains("hidden"))return C("speeds").classList.add("hidden"),!0;if(this.modalOpen()){if(this.modalUp){let t=this.modalUp;return this.modalUp=null,t(),!0}return this.modalDismiss!==!1&&this.closeModal(),!0}return C("side").classList.contains("hidden")?this.target?(this.cancelTarget(),!0):this.mv?(this.cancelMove(),!0):this.btRef?(this.closeBattle(),!0):C("sheet").classList.contains("hidden")?this.mode==="chapter"?(C("banner").classList.add("hidden"),this.showChapters(),!0):this.mode==="chapters"?(this.showMenu(),!0):this.mode==="play"?(this.gameMenu(),!0):!1:(this.select(-1),this.selectCol(0),!0):(C("side").classList.add("hidden"),!0)}select(t){if(this.sel=t,this.V.sel=t,this.V.dirty=!0,t>=0&&this.selCol&&(this.selCol=0,this.refreshBadges()),t<0){this.sheetKind==="prov"&&(C("sheet").classList.add("hidden"),this.sheetKind=null);return}!this.fitsBoth()&&this.btRef&&this.closeBattle(),this.showProvince(t),this.ensureVisible(t,!0)}status(t){let e=this.G,i=e.player;if(t===i)return"";if(t===e.WILD)return'<span class="tag truce">DZICZ</span>';let s="";return e.cs[t].monster&&(s+='<span class="tag mon">POTW\xD3R</span> '),e.atWar(i,t)?s+='<span class="tag war">WOJNA</span> ':e.allied(i,t)?s+='<span class="tag ally">SOJUSZ</span> ':e.truceLeft(i,t)&&(s+=`<span class="tag truce">ROZEJM ${e.truceLeft(i,t)}</span> `),s}heroChips(t,e){return t.map(i=>`<span class="hchip ${this.G.wounded(i)?"wnd":""} ${i.f!==e?"enemy":""}" data-h="${i.key}">${$i[$t[i.key].type]} ${G($t[i.key].name)}${this.G.wounded(i)?` (${nr(i.key)})`:""}</span>`).join("")}bindChips(t){t.querySelectorAll("[data-h]").forEach(e=>e.onclick=i=>{i.stopPropagation(),this.heroCard(e.dataset.h)})}canStartMove(t){let e=this.G;return e.movable(t)>0||e.heroesAt(t,e.player).some(i=>e.canHeroMove(i))}sigil(t,e=18){let i=Ai[t.f].emblem;return Zn([t.sym||i[0],i[1],i[2]],e)}troopChips(t,e,i,s=!1){let r=this.G;return`<div class="troops">${e.map(([a,o])=>{let c=r.U[a],l=i?i(a):0;return`<span class="tchip" data-u="${a}" data-k="${r.fidx[c.f]}">${ji(c.c,22)}${s?"":`<b>${_t(o)}</b>`}<span>${G(c.n)}</span>${l?`<i title="szkol\u0105 si\u0119 lub odpoczywaj\u0105">\u23F3${_t(l)}</i>`:""}</span>`}).join("")}</div>`}bindTroops(t){t.querySelectorAll(".tchip[data-u]").forEach(e=>e.onclick=i=>{i.stopPropagation(),this.unitInfo(+e.dataset.u,+e.dataset.k)})}unitInfo(t,e){let i=this.G,s=i.U[t],r=i.unitStr(e,t),a=this.modalBack,o=e===i.player&&!i.T(e).noRecruit&&s.c!=="mon";this.modal(`<h3>${this.sigil(s,30)}${ji(s.c,30)} ${G(s.n)}</h3>
      <p style="color:var(--gold2)">${G(s.C.name)} \xB7 ${G(i.F[e].name)}</p>
      <p class="lore" style="font-size:15px">${G(s.d)}</p>
      <div class="stats">
        <div class="stat"><b>${r.atk.toFixed(2).replace(".",",")}</b><span>atak oddzia\u0142u</span></div>
        <div class="stat"><b>${r.def.toFixed(2).replace(".",",")}</b><span>obrona oddzia\u0142u</span></div>
        ${o?`<div class="stat"><b>${i.unitCost(e,t).toFixed(1).replace(".",",")}</b><span>koszt (z\u0142oto)</span></div>`:""}
        <div class="stat"><b>${i.unitUpkeep(e,t).toFixed(2).replace(".",",")}</b><span>\u017Co\u0142d / miesi\u0105c</span></div>
        <div class="stat"><b>${Math.round(i.speedOf([[t,1]],0)*100)}%</b><span>tempo marszu</span></div>
      </div>
      <p style="color:var(--mut);font-size:13.5px">${G(s.C.info)}</p>
      <div class="row"><button class="btn" id="uiOk">${a?"Wr\xF3\u0107":"Zamknij"}</button></div>`),this.modalUp=a,C("uiOk").onclick=()=>{a?a():this.closeModal()}}liveBattleAt(t){return this.G.battles.find(e=>!e.done&&e.prov===t&&(this.btSide.has(e.id)||this.G.vision(this.G.player)[t]))}showProvince(t,e=!0){let i=this.G,s=i.P[t],r=i.owner[t],a=i.player,o=r===a,c=!!i.vision(a)[t],l=c?i.heroesAt(t):[],h=o&&i.locked[t]>0?Math.max(0,i.trainUntil[t]-i.time):0,d=this.liveBattleAt(t),u=[t,r,i.army[t],i.locked[t],l.map(_=>_.key+i.wounded(_)).join(),i.fort[t],c,i.turn,Math.floor(i.cs[a].gold),d?d.id:0].join("|");if(!e&&u===this.sheetSig){let _=C("pTrain");_&&(_.textContent=ge(h));let z=C("pBt");z&&d&&(z.textContent=ge(d.end-i.time));return}this.sheetSig=u,this.sheetKind="prov";let m=C("sheet");m.classList.remove("hidden");let y=r!==i.WILD&&i.cs[r].capital===t,g=o?i.heroesAt(t,a).filter(_=>i.mageOk(_)):[],f=o?i.heroesAt(t,a).filter(_=>i.assassinReady(_)&&i.assassinTargets(_).length):[],p=c?i.comp(t):[];m.innerHTML=`<h2>${this.shield(r,26)}${G(s.n)}${y?' <span title="siedziba w\u0142adzy">\u2605</span>':""}<button class="x" id="sx">\xD7</button></h2>
      <div class="sub">${G(i.fname(r))} ${this.status(r)}\xB7 ${La[s.t]||s.t}, ${Dm[s.kind]||""}${i.fort[t]?` \xB7 \u{1F3F0} umocnienia ${i.fort[t]}/${$n}`:""}${s.ot?' \xB7 <span style="color:#e3b26b">otataral \u2013 magia nie dzia\u0142a</span>':""}${i.held[t]<24?' \xB7 <span style="color:#e3b26b">ziemia \u015Bwie\u017Co zdobyta</span>':""}</div>
      <div class="stats">
        <div class="stat"><b>${Nm(s.p)}</b><span>ludno\u015B\u0107</span></div>
        <div class="stat"><b>${r===i.WILD?"\u2014":i.provIncome(t).toFixed(1).replace(".",",")}</b><span>z\u0142oto / mies.</span></div>
        <div class="stat"><b>${c?_t(i.army[t]):"?"}</b><span>oddzia\u0142y${o&&i.locked[t]?` (${i.movable(t)} gotowe)`:""}</span></div>
        <div class="stat"><b>${c?_t(i.defense(t)):"?"}</b><span>si\u0142a obrony</span></div>
      </div>
      ${h>0?`<div class="sub">\u23F3 Rekruci i wojska po walce b\u0119d\u0105 gotowe do marszu za <b id="pTrain">${ge(h)}</b></div>`:""}
      ${d?`<div class="sub" style="color:#ef8a73">\u2694\uFE0F Trwa ${d.kind==="assault"?"szturm":"bitwa"} \u2013 jeszcze <b id="pBt">${ge(d.end-i.time)}</b></div>`:""}
      ${p.length?this.troopChips(t,p,o?_=>i.lockT[t*i.UT+_]:null):""}
      ${c?"":'<div class="sub">\u{1F32B}\uFE0F Wojska nieznane \u2013 nie masz tu oczu. Zobaczysz je, gdy dotrze tu Twoja armia.</div>'}
      ${l.length?`<div class="row">${this.heroChips(l,a)}</div>`:""}
      <div class="row" id="pAct"></div>`,C("sx").onclick=()=>this.select(-1),this.bindChips(m),this.bindTroops(m);let x=C("pAct"),v=d?'<button class="btn danger" id="pBattle">\u2694\uFE0F Bitwa</button>':"";if(o){let _=i.fort[t],z=_>=$n?"\u{1F3F0} Mury: maks.":`\u{1F3F0} ${_?"Rozbuduj mury":"Umocnij"} (${Ia[_]} z\u0142)`;x.innerHTML=`${v}<button class="btn" id="bRec" ${i.T(a).noRecruit?"disabled":""}>\u{1F6E1}\uFE0F Rekrutuj</button>
        <button class="btn primary" id="bMove" ${this.canStartMove(t)?"":"disabled"}>\u{1F9ED} Wymarsz</button>
        ${g.length?'<button class="btn magic" id="bSpell">\u2728 Czary</button>':""}
        ${f.length?'<button class="btn danger" id="bAss">\u{1F5E1}\uFE0F Zamach</button>':""}
        <button class="btn" id="bFort" ${i.canFort(a,t)?"":"disabled"}>${z}</button>`,C("bRec").onclick=()=>this.recruitDialog(t),C("bMove").onclick=()=>this.startMove({prov:t}),C("bSpell")&&(C("bSpell").onclick=()=>this.spellDialog(t)),C("bAss")&&(C("bAss").onclick=()=>this.assassinDialog(f[0])),C("bFort").onclick=()=>{i.buildFort(a,t)&&this.toast(`${s.n}: umocnienia poziom ${i.fort[t]} \u2013 obrona +${Math.round(Da*100*i.fort[t])}%`,"good"),this.refresh(),this.showProvince(t)}}else x.innerHTML=v+(r!==i.WILD?`<button class="btn" id="bCt">${this.shield(r,18)} ${G(i.sname(r))}</button>`:"")+(i.hostile(a,r)?'<button class="btn danger" id="bAtt">\u2694\uFE0F Atakuj</button>':""),C("bCt")&&(C("bCt").onclick=()=>this.factionCard(r)),C("bAtt")&&(C("bAtt").onclick=()=>this.pickSource({kind:"node",prov:t,goal:{node:t}},`Atak: ${s.n}`));C("pBattle")&&(C("pBattle").onclick=()=>this.openBattle(d))}selectCol(t){let e=this.G,i=t?e.colById(t):null;if(this.selCol=i?i.id:0,!i)this.sheetKind==="col"&&(C("sheet").classList.add("hidden"),this.sheetKind=null);else{this.sel=-1,this.V.sel=-1,this.V.dirty=!0,!this.fitsBoth()&&this.btRef&&this.closeBattle(),this.showColumn(i,!0);let[s,r]=e.colPos(i);this.aim(s,r,!0)}this.refreshBadges()}colWhere(t){let e=this.G;return t.b<0?e.P[t.a].n:`${e.P[t.a].n} \u2013 ${e.P[t.b].n}`}destName(t){let e=this.G;return t.dest>=0?e.P[t.dest].n:t.stop?`droga ${e.P[t.stop.a].n} \u2013 ${e.P[t.stop.b].n}`:this.colWhere(t)}colStatus(t){let e=this.G,i=t.k===e.player;if(t.state==="battle"){let s=e.battles.find(r=>r.id===t.bt);return`\u2694\uFE0F W bitwie: ${G(e.P[s?s.prov:e.colProv(t)].n)}${s?` \xB7 jeszcze <b>${ge(s.end-e.time)}</b>`:""}`}return i?t.state==="march"?`\u{1F9ED} Cel: <b>${G(this.destName(t))}</b> \xB7 dotrze za <b>${ge(e.colETA(t))}</b>`:t.state==="rout"?`\u{1F3F3}\uFE0F Odwr\xF3t do: <b>${G(this.destName(t))}</b> \xB7 ${ge(e.colETA(t))} \u2013 w odwrocie armia nie s\u0142ucha rozkaz\xF3w`:`\u270B Stoi i czeka: ${G(this.colWhere(t))}${t.b>=0?" (na drodze)":""}`:t.state==="halt"?`Stoi: ${G(this.colWhere(t))}`:t.state==="rout"?`Ucieka: ${G(this.colWhere(t))}`:`W marszu: ${G(this.colWhere(t))}`}showColumn(t,e=!1){let i=this.G,s=i.player,r=t.k===s,a=Yt(t.list),o=i.colHeroes(t),c=[t.id,t.state,a,o.map(d=>d.key).join(),t.dest,t.stop?`${t.stop.a}-${t.stop.b}`:""].join("|");if(!e&&c===this.sheetSig){let d=C("cSt");d&&(d.innerHTML=this.colStatus(t));return}this.sheetSig=c,this.sheetKind="col";let l=C("sheet");l.classList.remove("hidden"),l.innerHTML=`<h2>${this.shield(t.k,26)}${r?"Twoja armia":`Armia: ${G(i.sname(t.k))}`} ${this.status(t.k)}<button class="x" id="sx">\xD7</button></h2>
      <div class="sub" id="cSt">${this.colStatus(t)}</div>
      <div class="stats">
        <div class="stat"><b>${_t(a)}</b><span>oddzia\u0142y</span></div>
        <div class="stat"><b>${Math.round(t.sp*100)}%</b><span>tempo marszu</span></div>
        <div class="stat"><b>${G(i.P[i.colProv(t)].n)}</b><span>po\u0142o\u017Cenie</span></div>
      </div>
      ${t.list.length?this.troopChips(-1,t.list.slice().sort((d,u)=>u[1]-d[1])):'<div class="sub">sami bohaterowie, bez wojska</div>'}
      ${o.length?`<div class="row">${this.heroChips(o,s)}</div>`:""}
      <div class="row" id="pAct"></div>`,C("sx").onclick=()=>this.selectCol(0),this.bindChips(l),this.bindTroops(l);let h=C("pAct");r?t.state==="march"||t.state==="halt"?(h.innerHTML=`<button class="btn primary" id="cGo">\u{1F9ED} Nowy cel</button>
          ${t.state==="march"?'<button class="btn" id="cStop">\u270B St\xF3j</button>':""}
          <button class="btn" id="cHome">\u{1F3E0} Do prowincji</button>`,C("cGo").onclick=()=>this.startMove({col:t.id}),C("cStop")&&(C("cStop").onclick=()=>{i.haltCol(t),this.marching.delete(t.id),this.toast("\u270B Armia staje i czeka"),this.refreshBadges(),this.afterOrder(t)}),C("cHome").onclick=()=>{let d=i.orderCol(t,{pred:u=>i.owner[u]===s});if(!d){this.toast("Nie ma drogi do \u017Cadnej Twojej prowincji","bad");return}this.marching.add(d.id),this.toast(`\u{1F3E0} Armia wraca: ${this.destName(d)} \xB7 ${ge(i.colETA(d))}`),this.refreshBadges(),this.afterOrder(d)}):t.state==="battle"?h.innerHTML='<button class="btn danger" id="cBt">\u2694\uFE0F Bitwa</button>':h.innerHTML='<span class="sub">Armia w odwrocie wykona rozkazy dopiero w bezpiecznej prowincji.</span>':(h.innerHTML=`<button class="btn" id="cFac">${this.shield(t.k,18)} ${G(i.sname(t.k))}</button>`+(t.state==="battle"?'<button class="btn danger" id="cBt">\u2694\uFE0F Bitwa</button>':i.hostile(s,t.k)?'<button class="btn danger" id="cAtt">\u2694\uFE0F Atakuj</button>':""),C("cFac").onclick=()=>this.factionCard(t.k),C("cAtt")&&(C("cAtt").onclick=()=>this.pickSource({kind:"col",col:t,goal:t.b<0?{node:t.a}:{a:t.a,b:t.b,t:t.t}},`Atak na armi\u0119: ${i.sname(t.k)}`))),C("cBt")&&(C("cBt").onclick=()=>{let d=i.battles.find(u=>u.id===t.bt);d&&this.openBattle(d)})}afterOrder(t){t&&!t.gone&&this.G.colById(t.id)?this.selectCol(t.id):this.selectCol(0)}recruitDialog(t,e){let i=this.G,s=i.player,r=i.cs[s],a=i.recruitable(s);if(!a.length){this.toast("Ta frakcja nie mo\u017Ce werbowa\u0107 wojsk");return}(e===void 0||!a.includes(e))&&(e=a.includes(this.lastRec)?this.lastRec:a[0]),this.lastRec=e;let o=i.U[e],c=i.unitCost(s,e),l=Math.max(0,Math.min(Math.floor(r.gold/c),Math.floor(r.manpower))),h=[1,5,10,20].filter(m=>m<l);this.modal(`<h3>\u{1F6E1}\uFE0F Rekrutacja: ${G(i.P[t].n)}</h3>
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Skarb: <b style="color:var(--txt)">${_t(r.gold)}</b> z\u0142ota \xB7 pob\xF3r: <b style="color:var(--txt)">${_t(r.manpower)}</b>. Rekruci szkol\u0105 si\u0119 przez minut\u0119 (przy tempie 1\xD7), potem mog\u0105 wyruszy\u0107. Od razu broni\u0105 prowincji.</p>
      <div class="dgrid"><div class="dl"><div class="ulist">${a.map(m=>{let y=i.U[m],g=i.unitStr(s,m);return`<div class="urow ${m===e?"on":""}" data-u="${m}">${ji(y.c,30)}${this.sigil(y,22)}<span class="tn">${G(y.n)}<small>${G(y.C.name)} \xB7 atak ${g.atk.toFixed(1).replace(".",",")} \xB7 obrona ${g.def.toFixed(1).replace(".",",")}</small></span><b>${i.unitCost(s,m).toFixed(1).replace(".",",")}</b></div>`}).join("")}</div></div><div class="dr">
      <p class="lore" style="font-size:14px;margin:8px 0 2px">${G(o.d)}</p>
      <p style="color:var(--mut);font-size:12.5px;margin:2px 0 6px">${G(o.C.info)} \u017Bo\u0142d ${i.unitUpkeep(s,e).toFixed(2).replace(".",",")} z\u0142 / mies. Tempo marszu ${Math.round(i.speedOf([[e,1]],0)*100)}%.</p>
      <input type="range" id="rN" min="1" max="${Math.max(1,l)}" value="${Math.max(1,Math.min(10,l))}" ${l?"":"disabled"}>
      <div class="row" style="margin-top:2px">${h.map(m=>`<button class="btn small" data-n="${m}">${m}</button>`).join("")}${l?`<button class="btn small" data-n="${l}">Maks. ${l}</button>`:'<span style="color:#ef8a73">Brak z\u0142ota lub poboru</span>'}</div>
      <p id="rInfo"></p>
      <div class="row stick"><button class="btn primary" id="rGo" ${l?"":"disabled"}>Rekrutuj</button><button class="btn" id="rNo">Anuluj</button></div></div></div>`,!0,!0);let d=document.querySelector("#mbox .urow.on");d&&d.scrollIntoView({block:"nearest"});let u=()=>{let m=+C("rN").value;C("rInfo").innerHTML=`${_t(m)} \xD7 ${G(o.n)} \xB7 koszt <b>${_t(m*c)}</b> z\u0142ota \xB7 \u017Co\u0142d +${(m*i.unitUpkeep(s,e)).toFixed(1).replace(".",",")} / mies.`};C("rN").oninput=u,u(),document.querySelectorAll("#mbox [data-n]").forEach(m=>m.onclick=()=>{C("rN").value=m.dataset.n,u()}),document.querySelectorAll("#mbox .urow").forEach(m=>m.onclick=()=>this.recruitDialog(t,+m.dataset.u)),C("rNo").onclick=()=>this.closeModal(),C("rGo").onclick=()=>{let m=i.recruit(s,t,+C("rN").value,e);this.closeModal(),m&&this.toast(`Zrekrutowano ${_t(m)} \xD7 ${o.n} w: ${i.P[t].n} \u2013 szkolenie potrwa minut\u0119`,"good"),this.refresh(),this.showProvince(t)}}startMove(t){let e=this.G,i=e.player;this.target&&this.cancelTarget();let s;if(t.col){let r=e.colById(t.col);if(!r)return;this.selCol=r.id,s=`\u{1F9ED} Nowy cel dla armii (${_t(Yt(r.list))} oddz.)`}else{let r=t.prov,a=e.movable(r),o=e.heroesAt(r,i).filter(c=>e.canHeroMove(c)).length;this.sel=r,this.V.sel=r,s=`\u{1F9ED} Wymarsz z <b>${G(e.P[r].n)}</b> (${_t(a)} oddz.${o?`, bohaterowie: ${o}`:""})`}if(this.mv={src:t},C("sheet").classList.add("hidden"),this.sheetKind=null,!this.fitsBoth()&&this.btRef&&this.closeBattle(),this.banner(`${s} \u2013 wska\u017C cel: prowincj\u0119, miejsce na drodze, armi\u0119 albo bitw\u0119`,'<button class="btn small" id="bCan">Anuluj</button>'),C("bCan").onclick=()=>this.cancelMove(),this.V.setRoads(this.roadSegs),t.col){let[r,a]=e.colPos(e.colById(t.col));this.aim(r,a,!0)}else this.ensureVisible(t.prov);this.refreshMap()}cancelMove(t=!0){if(!this.mv)return;let e=this.mv.src;this.mv=null,C("banner").classList.add("hidden"),this.V.setRoads(null),this.V.dirty=!0,this.refreshMap(),t&&(e.col?this.G.colById(e.col)&&this.selectCol(e.col):this.G.owner[e.prov]===this.G.player&&this.select(e.prov))}sideLayout(){return window.matchMedia("(orientation: landscape) and (max-height: 560px)").matches}fitsBoth(){let t=this.V.w;return this.sideLayout()&&t-Math.min(t*.5,460)-Math.min(t*.42,400)-32>=260}aim(t,e,i=!0){let s=this.V,r=0,a=s.w,o=70,c=s.h-70,l=this.sideLayout(),h=C("sheet"),d=C("battle");h.classList.contains("hidden")||(l?r=Math.min(s.w*.5,460)+16:c=Math.min(c,h.getBoundingClientRect().top)),d.classList.contains("hidden")||(l?a=s.w-Math.min(s.w*.42,400)-16:c=Math.min(c,d.getBoundingClientRect().top)),c-o<80&&(c=o+80);let[u,m]=s.mapToScreen(t,e),y=(a-r)*.12,g=(c-o)*.12;u>=r+y&&u<=a-y&&m>=o+g&&m<=c-g||(i||(s.zoom=Math.max(s.zoom,9)),s.clamp(),s.cx=t-((r+a)/2-s.w/2)/s.zoom,s.cy=e-((o+c)/2-s.h/2)/s.zoom,s.clamp(),s.dirty=!0)}ensureVisible(t,e=!1){let i=this.G.P[t].l;this.aim(i[0],i[1],e)}pickSource(t,e,i={}){let s=this.G,r=s.player,a=[],o=t.kind==="battle"?t.bt.end-s.time:0;for(let l=0;l<s.N;l++){if(s.owner[l]!==r||t.kind==="node"&&t.prov===l)continue;let h=s.movComp(l),d=Yt(h);if(!d)continue;let u=s.heroesAt(l,r).filter(f=>s.canHeroMove(f)).length,m={a:l,b:-1,t:0},y=s.speedOf(h,u),g=s.route(r,m,t.goal,{mul:y});g&&a.push({src:{prov:l},name:s.P[l].n,sub:`${_t(d)} oddz. gotowych${u?` \xB7 bohaterowie: ${u}`:""}`,eta:s.routeTime(m,g,y)})}for(let l of s.cols){if(l.k!==r||l.state!=="march"&&l.state!=="halt"||t.kind==="col"&&t.col===l||!Yt(l.list))continue;let h=s.route(r,l,t.goal,{mul:l.sp});h&&a.push({src:{col:l.id},name:`Armia: ${this.colWhere(l)}`,sub:`${_t(Yt(l.list))} oddz. \xB7 ${l.state==="march"?"w marszu":"czeka"}`,eta:s.routeTime(l,h,l.sp)})}a.sort((l,h)=>l.eta-h.eta);let c=a.slice(0,14);this.modal(`<h3>${t.kind==="battle"?"\u2795":"\u2694\uFE0F"} ${G(e)}</h3>
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Sk\u0105d wyruszy\u0107? Czas marszu przy tempie 1\xD7${o?` \xB7 bitwa potrwa jeszcze <b style="color:var(--txt)">${ge(o)}</b>`:""}.</p>
      <div>${c.map((l,h)=>`<div class="item" data-x="${h}"><span class="nm">${G(l.name)}<small>${l.sub}</small></span>${o?l.eta<=o?'<span class="tag ally">ZD\u0104\u017BY</span>':'<span class="tag truce">ZA DALEKO</span>':""}<b class="eta">${ge(l.eta)}</b></div>`).join("")||'<p style="color:var(--mut)">\u017Badne Twoje gotowe wojska nie mog\u0105 tam dotrze\u0107.</p>'}</div>
      <div class="row"><button class="btn" id="psNo">Anuluj</button></div>`),C("psNo").onclick=()=>this.closeModal(),document.querySelectorAll("#mbox [data-x]").forEach(l=>l.onclick=()=>{let h=c[+l.dataset.x];this.moveDialog(h.src,t,i)})}assaultOdds(t,e,i,s,r){let a=this.G,o=a.P[s],c=o.kind==="city"||o.kind==="town",l=a.owner[s],h=a.noMagicAt(s,i.concat(a.heroesAt(s,l))),d=a.heroBonus(i,"atk",c,h),u=a.troopAtk(t,e,s,h,r)*a.quality(t)*(1+d.pct)+(Yt(e)>0?d.flat:0);c&&a.T(t).munitions&&(u*=1+a.T(t).munitions);let m=a.defense(s,i);return{a:u,d:m,quick:a.army[s]<=0&&u>=2*m,p:a.oddsRatio(u/Math.max(m,.01))}}fieldStr(t,e,i,s,r,a){let o=this.G,c=o.noMagicAt(s,i),l=(o.troopAtk(t,e,s,c,!1,!0)+o.troopDefL(t,e,s,c))*.5*o.quality(t),h=o.heroBonus(i,a?"atk":"def",!1,c);return l=l*(1+h.pct)+(Yt(e)>0?h.flat:0),r&&(l*=Js[o.P[s].t]||1),l}moveDialog(t,e,i={}){let s=this.G,r=s.player,a=t.col?s.colById(t.col):null,o=a?-1:t.prov;if(t.col&&(!a||a.state!=="march"&&a.state!=="halt")){this.toast("Ta armia nie przyjmuje teraz rozkaz\xF3w"),this.cancelMove();return}if(!a&&s.owner[o]!==r){this.toast("Ta prowincja nie jest ju\u017C Twoja"),this.cancelMove();return}if(!a&&e.kind==="node"&&e.prov===o){this.toast("Wojska ju\u017C tu stoj\u0105 \u2013 wska\u017C inny cel");return}a&&s.pruneHeroes(a);let c=a?a.list.map(k=>k.slice()).sort((k,I)=>I[1]-k[1]):s.movComp(o),l=a?s.colHeroes(a):s.heroesAt(o,r).filter(k=>s.canHeroMove(k));if(!Yt(c)&&!l.length){this.toast(a?"Ta armia nie ma ju\u017C \u017Co\u0142nierzy":"Brak gotowych oddzia\u0142\xF3w w tej prowincji \u2013 rekruci jeszcze si\u0119 szkol\u0105");return}let h=a?{a:a.a,b:a.b,t:a.t}:{a:o,b:-1,t:0},d=s.vision(r),u=e.kind,m="\u{1F9ED}",y="",g="",f=!1,p=-1,x="Wymarsz",v=!1;if(u==="node"){p=e.prov;let k=s.owner[p],I=s.P[p];if(k===r)m="\u27A1\uFE0F",y=`Przemarsz: ${I.n}`;else if(s.friend(r,k))m="\u27A1\uFE0F",y=`Marsz do: ${I.n} (sojusznik)`;else if(s.hostile(r,k)){f=!0,m="\u2694\uFE0F",y=`Atak: ${I.n}`,x="Atakuj";let X=`${La[I.t]||I.t}${I.kind==="city"?", miasto":I.kind==="town"?", osada":""}${s.fort[p]?`, umocnienia ${s.fort[p]}`:""}`;if(d[p]){let P=s.comp(p),D=s.heroesAt(p,k);v=!0,g=`<div class="foe">${this.shield(k,20)} <b>${G(s.fname(k))}</b> \xB7 ${_t(s.army[p])} oddz. \xB7 ${X}
            ${P.length?this.troopChips(p,P):'<div style="color:var(--mut);font-size:13px">bez wojska \u2013 broni si\u0119 tylko miejscowa ludno\u015B\u0107</div>'}
            ${D.length?`<div class="row" style="margin-top:4px">${this.heroChips(D,r)}</div>`:""}</div>`}else g=`<div class="foe">${this.shield(k,20)} <b>${G(s.fname(k))}</b> \xB7 ${X}<div style="color:var(--mut);font-size:13px">\u{1F32B}\uFE0F Si\u0142y obro\u0144c\xF3w s\u0105 nieznane \u2013 zobaczysz je, gdy Twoja armia stanie u bram.</div></div>`}else{this.toast(`${I.n}: ziemie neutralne \u2013 najpierw wypowiedz wojn\u0119`);return}}else if(u==="edge")m="\u{1F6A9}",y=`Post\xF3j na drodze: ${s.P[e.goal.a].n} \u2013 ${s.P[e.goal.b].n}`,x="Wymarsz";else if(u==="battle"){let k=e.bt;if(s.sideFor(k,r)<0){this.toast("Ta bitwa Ci\u0119 nie dotyczy");return}m="\u2795",y=`Posi\u0142ki: ${s.P[k.prov].n}`,x="Wy\u015Blij posi\u0142ki",g=`<div class="foe">\u2694\uFE0F ${this.shield(k.side[0].k,18)} ${_t(s.sideUnits(k,0))} oddz. przeciw ${this.shield(k.side[1].k,18)} ${_t(s.sideUnits(k,1))} oddz. \xB7 bitwa potrwa jeszcze ${ge(k.end-s.time)}</div>`}else if(u==="col"){let k=e.col;if(k.k===r)m="\u{1F91D}",y="Do\u0142\u0105cz do armii";else if(s.hostile(r,k.k))f=!0,v=!0,m="\u2694\uFE0F",y=`Atak na armi\u0119: ${s.sname(k.k)}`,x="Atakuj",g=`<div class="foe">${this.shield(k.k,20)} <b>${G(s.fname(k.k))}</b> \xB7 ${_t(Yt(k.list))} oddz. \xB7 ${k.state==="halt"?"stoi na pozycji":"w marszu"}${this.troopChips(-1,k.list)}</div>`;else{this.toast("Nie jeste\u015Bcie w stanie wojny");return}}let _=f||u==="battle",z=_||a?1:.5,E=a?`armia (${G(this.colWhere(a))})`:G(s.P[o].n);this.modal(`<h3>${m} ${G(y)}</h3>
      <p style="margin-top:0">Z: <b>${E}</b> \xB7 gotowe: <b>${_t(Yt(c))}</b></p>
      <div class="dgrid"><div class="dl">${g}
      ${c.length?`<div class="mvl">${c.map(([k,I])=>`<div class="mrow">${ji(s.U[k].c,26)}<span class="tn">${G(s.U[k].n)}</span><input type="range" min="0" max="${I}" value="${Math.round(I*z)}" data-mu="${k}"><b id="mc${k}"></b></div>`).join("")}</div>`:""}</div><div class="dr">
      ${c.length?'<div class="row" style="margin-top:4px"><button class="btn small" data-f="0">Nikt</button><button class="btn small" data-f=".25">25%</button><button class="btn small" data-f=".5">50%</button><button class="btn small" data-f=".75">75%</button><button class="btn small" data-f="1">Wszyscy</button></div>':""}
      <p id="mRoute"></p><p id="mInfo"></p>${v?'<div class="odds"><i id="mOdds"></i></div>':""}
      ${l.length?`<p style="margin:10px 0 0;color:var(--mut)">Bohaterowie id\u0105cy z armi\u0105:</p><div class="hchecks">${l.map(k=>`<label class="check"><input type="checkbox" data-hk="${k.key}" ${a||$t[k.key].type!=="assassin"&&$t[k.key].type!=="schemer"?"checked":""}> ${$i[$t[k.key].type]} ${G($t[k.key].name)}${s.wounded(k)?` (${nr(k.key)})`:""}</label>`).join("")}</div>`:""}
      <div class="row stick"><button class="btn ${_?"danger":"primary"}" id="mGo">${x}</button><button class="btn" id="mNo">Anuluj</button></div></div></div>`,!0,!0),this.bindTroops(C("mbox")),this.modalBack=()=>{this.modalBack=null,this.moveDialog(t,e,i)};let M=()=>[...document.querySelectorAll("#mbox [data-mu]")],U=()=>M().map(k=>[+k.dataset.mu,+k.value]).filter(([,k])=>k>0),w=()=>[...document.querySelectorAll("#mbox [data-hk]")].filter(k=>k.checked).map(k=>k.dataset.hk),T=()=>{let k=U(),I=Yt(k),X=w(),P=X.map(W=>s.heroByKey(W));for(let W of M())C("mc"+W.dataset.mu).textContent=`${W.value}/${W.max}`;let D=s.speedOf(k,X.length),$=I||X.length?s.route(r,h,e.goal,{mul:D,solo:!I}):null,Z="";if(I||X.length)if(!$)Z=`<span class="neg">Nie ma drogi do celu${I?"":" \u2013 bohaterowie bez wojska id\u0105 tylko przez w\u0142asne i sojusznicze ziemie"}.</span>`;else{let W=s.routeTime(h,$,D),Y=$.nodes.filter(K=>K!==p&&K!==h.a&&s.owner[K]!==r&&!s.friend(r,s.owner[K])).length;Z=`\u{1F9ED} Marsz: <b>${ge(W)}</b>${this.speed!==1?` <span style="color:var(--mut)">(\u2248 ${ge(W/this.speed)} przy ${er(this.speed)})</span>`:""} \xB7 tempo ${Math.round(D*100)}%${Y?` \xB7 <span class="neg">wrogie prowincje po drodze: ${Y}</span>`:""}`}C("mRoute").innerHTML=Z;let q=-1;if(v&&I>0&&$&&u==="node"){let W=$.nodes,Y=W.length>=2?W[W.length-2]:h.b>=0&&W[0]===h.a?h.b:h.a,K=this.assaultOdds(r,k,P,p,Y!==p&&s.isSea(Y,p));q=K.quick?1:K.p,C("mInfo").innerHTML=`${_t(I)} oddz. \xB7 si\u0142a ataku <b>${_t(K.a)}</b> wobec obrony <b>${_t(K.d)}</b> \xB7 ${K.quick?"prowincja bez wojska podda si\u0119 od razu":`szansa zwyci\u0119stwa <b>${Math.round(K.p*100)}%</b>`}`}else if(v&&I>0&&u==="col"){let W=e.col,Y=s.colProv(W),K=this.fieldStr(r,k,P,Y,!1,!0),lt=this.fieldStr(W.k,W.list,s.colHeroes(W),Y,W.state==="halt",!1);q=s.oddsRatio(K/Math.max(lt,.01)),C("mInfo").innerHTML=`${_t(I)} oddz. \xB7 si\u0142a <b>${_t(K)}</b> wobec <b>${_t(lt)}</b>${W.state==="halt"?" (wr\xF3g broni pozycji)":""} \xB7 szansa zwyci\u0119stwa <b>${Math.round(q*100)}%</b>`}else C("mInfo").innerHTML=`${_t(I)} oddz.${X.length?` i bohaterowie: ${X.length}`:""}`;C("mOdds")&&(C("mOdds").style.width=Math.max(0,Math.round(q*100))+"%"),C("mGo").disabled=!$||I<1&&!X.length||_&&I<1};M().forEach(k=>k.oninput=T),document.querySelectorAll("#mbox [data-hk]").forEach(k=>k.onchange=T),document.querySelectorAll("#mbox [data-f]").forEach(k=>k.onclick=()=>{for(let I of M())I.value=Math.round(+I.max*+k.dataset.f);T()}),T(),C("mNo").onclick=()=>{this.modalBack=null,this.closeModal()},C("mGo").onclick=()=>{let k=U(),I=w();this.modalBack=null,this.closeModal();let X=null;if(a){if(a.gone||a.state!=="march"&&a.state!=="halt"){this.toast("Ta armia nie przyjmuje teraz rozkaz\xF3w"),this.cancelMove();return}s.pruneHeroes(a),X=Yt(k)>=Yt(a.list)&&I.length===a.heroes.length?s.orderCol(a,e.goal):s.orderCol(a,e.goal,k,I)}else X=s.marchOut(r,o,k,I,e.goal);if(!X){this.toast("Nie uda\u0142o si\u0119 wyda\u0107 rozkazu \u2013 nie ma drogi do celu","bad"),this.refresh();return}this.cancelMove(!1),this.marching.add(X.id);let P=Yt(X.list);this.toast(`\u{1F9ED} ${P?`${_t(P)} oddz.`:"Bohaterowie"} w drodze \xB7 ${X.state==="march"?`dotr\u0105 za ${ge(s.colETA(X))}`:"na miejscu"}`,"good"),i.keep||this.afterOrder(X),this.refresh()}}involved(t){return this.btSide.has(t.id)}battleTitle(t,e){let i=this.G,s=i.P[t.prov].n,r=t.win,a=t.side[0],o=t.side[1];if(!t.done)return{icon:"\u2694\uFE0F",text:t.kind==="assault"?`Szturm na ${s}`:`Bitwa w polu: ${s}`,good:!1};if(r<0)return{icon:"\u2696\uFE0F",text:`Walka przerwana: ${s}`,good:!1};if(e===void 0||e<0)return{icon:"\u2694\uFE0F",text:t.kind==="assault"?r===0?`${s} zdobyte: ${i.sname(a.k)}`:`${s} obronione`:`Zwyci\u0119stwo: ${i.sname(t.side[r].k)}`,good:!1};let c=r===e;return t.kind==="assault"?e===0?c?{icon:"\u{1F3C6}",text:`Zdobyto: ${s}`,good:!0}:{icon:"\u{1F4A5}",text:`Szturm odparty: ${s}`,good:!1}:c?{icon:"\u{1F6E1}\uFE0F",text:`Obrona utrzymana: ${s}`,good:!0}:{icon:"\u{1F525}",text:`Utracono: ${s}`,good:!1}:c?{icon:"\u{1F3C6}",text:`Zwyci\u0119stwo: ${s}`,good:!0}:{icon:"\u{1F4A5}",text:`Kl\u0119ska: ${s}`,good:!1}}battleAlarm(t){let e=this.G,i=this.btSide.get(t.id),s=e.P[t.prov],r=t.kind==="assault"&&i===0&&e.army[t.prov]<=0&&!t.side[1].cols.length;this.toast(t.kind==="assault"?i===1?`\u2694\uFE0F Wr\xF3g szturmuje: ${s.n}!`:`\u2694\uFE0F Szturm na: ${s.n}`:`\u2694\uFE0F Bitwa w polu: ${s.n}`,i===1?"bad":""),this.reports&&!r&&!this.btRef&&!this.mv&&!this.target?this.openBattle(t):this.renderChips(!0)}battleOver(t){let e=this.G,i=e.player;if(this.recording){this.turnEvents.push({bt:t});return}if(this.btRef===t)this.renderBattle(!0);else{let s=this.battleTitle(t,this.btSide.get(t.id));this.toast(`${s.icon} ${s.text}`,s.good?"good":"bad")}if(this.btRef!==t){let s=(t.res&&t.res.fates||[]).filter(([r])=>{let a=e.heroByKey(r);return a&&a.f===i});s.length&&this.toast(s.map(([r,a])=>`${$t[r].name}: ${nc(r,a)}`).join(" \xB7 "),"bad")}this.renderChips(!0)}openBattle(t){t&&(this.btRef=t,this.btView="",!this.fitsBoth()&&this.sheetKind&&(C("sheet").classList.add("hidden"),this.sheetKind=null,this.sel=-1,this.V.sel=-1,this.selCol=0,this.V.dirty=!0),C("battle").classList.remove("hidden"),this.renderBattle(!0),this.renderChips(!0),this.aim(t.x,t.y,!0))}closeBattle(){this.btRef=null,this.btView="",C("battle").classList.add("hidden"),C("battle").innerHTML="",this.renderChips(!0)}btComp(t,e){let i=this.G,s=new Map;if(t.done&&t.fin){for(let[r,a]of Object.entries(t.fin[e]))s.set(+r,a);return s}for(let r of i.sideCols(t,e))for(let[a,o]of r.list)s.set(a,(s.get(a)||0)+o);if(t.kind==="assault"&&e===1&&i.owner[t.prov]===t.side[1].k)for(let[r,a]of i.comp(t.prov))s.set(r,(s.get(r)||0)+a);return s}sideHTML(t,e,i){let s=this.G,r=t.side[e],a=this.btComp(t,e),c=[...new Set([...a.keys(),...Object.keys(r.lostU).map(Number)])].map(d=>[d,a.get(d)||0,r.lostU[d]||0]).sort((d,u)=>u[1]-d[1]||u[2]-d[2]),l=t.done?Yt(c.map(d=>[d[0],d[1]])):s.sideUnits(t,e),h=t.kind==="assault"?e===0?"szturmuj\u0105cy":"obro\u0144cy":e===0?"atakuj\u0105cy":r.hold?"broni\u0105 pozycji":"zaatakowani";return`<div class="bside ${e===i?"me":""}"><div class="bh">${this.shield(r.k,22)}<span><b>${G(s.sname(r.k))}</b><small>${h} \xB7 ${_t(l)} oddz. \xB7 straty ${_t(r.lost)}</small></span></div>
      ${c.map(([d,u,m])=>`<div class="brow">${ji(s.U[d].c,20)}<span>${G(s.U[d].n)}</span><b>${_t(u)}</b>${m?`<i class="neg">\u2212${_t(m)}</i>`:"<i></i>"}</div>`).join("")||'<div class="brow"><span style="grid-column:1/5;color:var(--mut)">bez wojska</span></div>'}
      ${t.kind==="assault"&&e===1&&r.mil0>0?`<div class="brow"><span style="grid-column:1/5;color:var(--mut)">miejscowa ludno\u015B\u0107: ${t.done?"walczy\u0142a":`${Math.round(100*r.mil/r.mil0)}% si\u0142`}</span></div>`:""}
      ${r.hk.length?`<div class="bhero">${r.hk.map(d=>`${$i[$t[d].type]} ${G($t[d].name)}`).join(", ")}</div>`:""}</div>`}renderBattle(t){let e=this.G,i=this.btRef,s=C("battle"),r=e.player;if(!i)return;let a=this.btSide.has(i.id)?this.btSide.get(i.id):e.sideFor(i,r),o=i.side[0],c=i.side[1];if(i.done){if(this.btView==="done")return;this.btView="done",s.scrollTop=0;let h=this.battleTitle(i,this.btSide.get(i.id)),d=i.res&&i.res.fates||[];s.innerHTML=`<header><b>${h.icon} ${G(h.text)}</b><button class="x" id="btX">\xD7</button></header>
        <p style="margin:6px 0">Straty: ${this.shield(o.k,16)} <b>${_t(o.lost)}</b> \xB7 ${this.shield(c.k,16)} <b>${_t(c.lost)}</b>.${i.res&&i.res.took?` ${G(e.P[i.prov].n)} przechodzi w r\u0119ce: ${G(e.fname(o.k))}.`:""}</p>
        ${d.length?`<p style="margin:4px 0">${d.map(([u,m])=>`${G($t[u].name)}: <b class="${m==="dead"?"neg":""}">${nc(u,m)}</b>`).join(" \xB7 ")}</p>`:""}
        <div class="bgrid">${this.sideHTML(i,0,a)}${this.sideHTML(i,1,a)}</div>
        <div class="blog">${i.log.slice(-6).map(u=>`<div>${G(u)}</div>`).join("")}</div>
        <div class="row"><button class="btn primary" id="btOk">Zamknij</button></div>`,C("btX").onclick=()=>this.closeBattle(),C("btOk").onclick=()=>this.closeBattle();return}(t||this.btView!=="live")&&(this.btView!=="live"&&(s.scrollTop=0),this.btView="live",s.innerHTML=`<header><b>\u2694\uFE0F ${G(this.battleTitle(i).text)}</b><span class="bclock" id="btClock"></span><button class="x" id="btMin" title="Zwi\u0144">\u25BE</button></header>
        <div class="bstr"><i id="btBarA" style="background:${e.F[o.k].color}"></i><i id="btBarB" style="background:${e.F[c.k].color}"></i></div>
        <div class="bgrid" id="btSides"></div>
        <div class="blog" id="btLog"></div>
        <div class="row" id="btAct">${e.sideFor(i,r)>=0?'<button class="btn small primary" id="btReinf">\u2795 Posi\u0142ki</button>':""}${this.btSide.has(i.id)?'<button class="btn small danger" id="btRet">\u{1F3F3}\uFE0F Odwr\xF3t</button>':""}<button class="btn small" id="btMin2">\u25BE Zwi\u0144</button></div>`,C("btMin").onclick=()=>this.closeBattle(),C("btMin2").onclick=()=>this.closeBattle(),C("btReinf")&&(C("btReinf").onclick=()=>this.pickSource({kind:"battle",bt:i,goal:this.atGoal(i.at)},`Posi\u0142ki: ${e.P[i.prov].n}`,{keep:!0})),C("btRet")&&(C("btRet").onclick=()=>this.retreatAsk(i)));let l=i.sa+i.sd>0?i.sa/(i.sa+i.sd):.5;C("btBarA").style.width=(l*100).toFixed(1)+"%",C("btBarB").style.width=((1-l)*100).toFixed(1)+"%",C("btClock").textContent=ge(i.end-e.time),C("btSides").innerHTML=this.sideHTML(i,0,a)+this.sideHTML(i,1,a),C("btLog").innerHTML=i.log.slice(-5).map(h=>`<div>${G(h)}</div>`).join("")}retreatAsk(t){let e=this.G,i=e.player,s=t.kind==="assault"&&t.side[1].k===i;this.confirm(s?`Wycofa\u0107 za\u0142og\u0119? ${e.P[t.prov].n} przejdzie w r\u0119ce wroga, a po\u015Bcig zabierze dziesi\u0105t\u0105 cz\u0119\u015B\u0107 wojska.`:"Wycofa\u0107 wojska z bitwy? Po\u015Bcig zabierze dziesi\u0105t\u0105 cz\u0119\u015B\u0107 \u017Co\u0142nierzy, a reszta wr\xF3ci do najbli\u017Cszej w\u0142asnej prowincji.",()=>{e.retreat(t,i)||this.toast("Nie ma ju\u017C kogo wycofa\u0107"),this.refresh(),this.btRef===t&&this.renderBattle(!0)})}renderChips(t=!1){let e=this.G,i=C("bchips"),s=this.mode==="play"&&!this.btRef?e.battles.filter(a=>!a.done&&this.involved(a)):[],r=s.map(a=>a.id).join();if(t||r!==this.chipSig){this.chipSig=r,i.innerHTML=s.map(l=>`<button class="bchip" data-b="${l.id}">\u2694\uFE0F ${G(e.P[l.prov].n)} <span id="bc${l.id}"></span></button>`).join(""),i.querySelectorAll("[data-b]").forEach(l=>l.onclick=()=>{let h=e.battles.find(d=>d.id===+l.dataset.b);h&&this.openBattle(h)});let a=0,o=C("top"),c=C("banner");o.classList.contains("hidden")||(a=o.getBoundingClientRect().bottom+4),c.classList.contains("hidden")||(a=Math.max(a,c.getBoundingClientRect().bottom+6)),i.style.top=a?a+"px":""}for(let a of s){let o=C("bc"+a.id);o&&(o.textContent=ge(a.end-e.time))}}strikeTargets(t){let e=this.G.vision(this.G.player);return this.G.spellTargets(t,"strike").filter(i=>e[i])}spellDialog(t){let e=this.G,i=e.player,s=e.cs[i],r=e.heroesAt(t,i).filter(a=>e.mageOk(a));this.modal(`<h3>\u2728 Magia grot</h3><p>Moc frakcji: <b>${Math.floor(s.moc)}</b> / ${Ys} (+${e.economy(i).mocRegen.toFixed(1).replace(".",",")} / mies.)</p>
      ${r.map(a=>{let o=$t[a.key],c=e.spellBlocked(a);return`<div class="fac"><div style="font-size:24px">${$i[o.type]}</div><div style="flex:1"><b>${G(o.name)}</b> <span style="color:var(--mut)">\xB7 magia ${o.magic}</span>
          ${c?`<div class="d">${G(c)}</div>`:""}
          <div class="row">${Object.entries(Fe).map(([l,h])=>{let d=c?0:l==="strike"?this.strikeTargets(a).length:e.spellTargets(a,l).length;return`<button class="btn small magic" data-h="${a.key}" data-sp="${l}" ${c||s.moc<h.cost||!d?"disabled":""}>${h.icon} ${h.name} (${h.cost})</button>`}).join("")}</div></div></div>`}).join("")}
      <p style="color:var(--mut);font-size:13px">${Object.values(Fe).map(a=>`<b>${a.name}</b>: ${a.desc}`).join("<br>")} Uderzy\u0107 mo\u017Cna tylko w wojska, kt\xF3re widzisz.</p>
      <div class="row"><button class="btn" id="spNo">Zamknij</button></div>`),C("spNo").onclick=()=>this.closeModal(),document.querySelectorAll("#mbox [data-sp]").forEach(a=>a.onclick=()=>{let o=e.heroByKey(a.dataset.h),c=a.dataset.sp;if(this.closeModal(),c==="heal"){let l=e.cast(o,"heal",o.loc);l&&this.toast(`${$t[o.key].name}: ${l.healed.length?`uleczono bohater\xF3w (${l.healed.length}), `:""}+${l.add} oddz.`,"good"),this.refresh(),this.showProvince(o.loc);return}this.startTarget(o,c)})}startTarget(t,e){this.mv&&this.cancelMove(!1),this.target={h:t.key,sp:e,list:e==="strike"?this.strikeTargets(t):this.G.spellTargets(t,e)},C("sheet").classList.add("hidden"),this.sheetKind=null,this.banner(`${Fe[e].icon} <b>${Fe[e].name}</b> \u2013 wska\u017C ${e==="strike"?"wrog\u0105 armi\u0119":"w\u0142asn\u0105 prowincj\u0119"}`,'<button class="btn small" id="bCanT">Anuluj</button>'),C("bCanT").onclick=()=>this.cancelTarget(),this.ensureVisible(t.loc),this.refreshMap()}cancelTarget(){this.target=null,C("banner").classList.add("hidden"),this.V.dirty=!0,this.refreshMap()}spellAt(t){let e=this.G,i=e.player,s=this.target,r=e.heroByKey(s.h),a=$t[r.key];if(s.sp==="strike"){let h=Math.min(Math.floor(e.army[t]*.5),Math.round(2+.9*a.magic));this.modal(`<h3>\u26A1 Uderzenie grot\u0105</h3><p>${G(a.name)} uderzy w ${G(e.P[t].n)} (${_t(e.army[t])} oddz., ${G(e.fname(e.owner[t]))}). Zginie oko\u0142o <b>${h}</b> oddz.</p>
        <div class="row"><button class="btn magic" id="sGo">Uderz (${Fe.strike.cost} Mocy)</button><button class="btn" id="sNo">Anuluj</button></div>`),C("sNo").onclick=()=>{this.closeModal(),this.cancelTarget()},C("sGo").onclick=()=>{let d=e.cast(r,"strike",t);this.closeModal(),this.cancelTarget(),d&&this.toast(`Grota rozdziera szeregi wroga: \u2212${d.kill} oddz.`,"good"),this.refresh()};return}let o=Math.min(e.movable(r.loc),8+2*a.magic),c=e.heroesAt(r.loc,i).filter(h=>h!==r&&e.canHeroMove(h));this.modal(`<h3>\u{1F300} Podr\xF3\u017C grot\u0105: ${G(e.P[t].n)}</h3><p>${G(a.name)} mo\u017Ce przenie\u015B\u0107 w jednej chwili do <b>${8+2*a.magic}</b> oddz. (gotowych: ${_t(e.movable(r.loc))}).</p>
      ${o>0?`<input type="range" id="tN" min="0" max="${o}" value="${o}">`:'<input type="hidden" id="tN" value="0">'}<p id="tInfo"></p>
      ${c.map(h=>`<label class="check"><input type="checkbox" data-hk="${h.key}" checked> ${$i[$t[h.key].type]} ${G($t[h.key].name)}</label>`).join("")}
      <div class="row"><button class="btn magic" id="tGo">Otw\xF3rz grot\u0119 (${Fe.travel.cost} Mocy)</button><button class="btn" id="tNo">Anuluj</button></div>`);let l=()=>{C("tInfo").textContent=`${C("tN").value} oddz.`};C("tN").type==="range"&&(C("tN").oninput=l),l(),C("tNo").onclick=()=>{this.closeModal(),this.cancelTarget()},C("tGo").onclick=()=>{let h=[...document.querySelectorAll("#mbox [data-hk]")].filter(u=>u.checked).map(u=>u.dataset.hk),d=e.cast(r,"travel",t,{n:+C("tN").value,heroes:h});this.closeModal(),this.cancelTarget(),d&&(this.toast(`Przej\u015Bcie przez grot\u0119: ${d.n} oddz. w ${e.P[t].n}`,"good"),this.select(t)),this.refresh()}}assassinDialog(t){let e=this.G,i=$t[t.key],s=e.assassinTargets(t);this.modal(`<h3>\u{1F5E1}\uFE0F Zamach</h3><p>${G(i.name)} mo\u017Ce dosi\u0119gn\u0105\u0107 wrog\xF3w w promieniu 2 prowincji. Po pr\xF3bie musi odczeka\u0107 4 miesi\u0105ce. Pora\u017Cka grozi ran\u0105 lub \u015Bmierci\u0105.</p>
      ${s.map(r=>`<div class="item" data-t="${r.key}">${this.shield(r.f,22)}<span class="nm">${G($t[r.key].name)}<small>${G($t[r.key].title)} \xB7 ${G(e.P[r.loc].n)}</small></span><b>${Math.round(e.assassinChance(t,r)*100)}%</b></div>`).join("")}
      <div class="row"><button class="btn" id="aNo">Anuluj</button></div>`),C("aNo").onclick=()=>this.closeModal(),document.querySelectorAll("#mbox [data-t]").forEach(r=>r.onclick=()=>{let a=e.heroByKey(r.dataset.t),o=e.assassinate(t,a);this.closeModal(),o&&(o.ok?this.toast(`${$t[a.key].name}: ${o.fate==="dead"?We(a.key,"nie \u017Cyje!","nie \u017Cyje!","nie \u017Cyj\u0105!"):"ci\u0119\u017Cko "+nr(a.key)}`,"good"):this.toast(`Zamach si\u0119 nie uda\u0142${o.self==="dead"?` \u2013 ${i.name} ginie`:o.self==="wounded"?` \u2013 ${i.name} ${We(t.key,"jest ranny","jest ranna","s\u0105 ranni")}`:""}`,"bad"),this.refresh(),this.sel>=0&&this.showProvince(this.sel),this.checkEnd())})}heroSeen(t){let e=this.G,i=e.player;if(e.friend(i,t.f))return!0;if(t.col){let s=e.colById(t.col);return!!s&&e.colSeen(s,i,e.vision(i))}return!!e.vision(i)[t.loc]}heroWhere(t){let e=this.G;return this.heroSeen(t)?t.col?`w marszu z armi\u0105 (${e.P[t.loc].n})`:e.P[t.loc].n:"miejsce pobytu nieznane"}openHeroes(t="mine"){let e=this.G,i=e.player,s=C("side");s.classList.remove("hidden");let r=e.heroes.filter(a=>t==="mine"?a.f===i:a.f!==i&&!a.gone).sort((a,o)=>(o.dead?-1:0)-(a.dead?-1:0)||a.f-o.f);s.innerHTML=`<header><h3>\u2B50 Bohaterowie</h3><button class="x" id="hx">\xD7</button></header>
      <div class="tabs"><button class="btn small ${t==="mine"?"primary":""}" data-t="mine">Twoi</button><button class="btn small ${t==="foes"?"primary":""}" data-t="foes">Pozostali</button></div>
      <div class="list">${r.map(a=>{let o=$t[a.key],c=a.dead?'<span class="tag dead">POLEG\u0141</span>':a.gone?'<span class="tag dead">ODSZED\u0141</span>':e.wounded(a)?`<span class="tag wnd">RANNY ${a.wound-e.turn}</span>`:"";return`<div class="item" data-h="${a.key}">${this.shield(a.f,22)}<span style="font-size:18px">${$i[o.type]}</span><span class="nm">${G(o.name)}<small>${G(o.title)}${a.dead||a.gone?"":" \xB7 "+G(this.heroWhere(a))}</small></span>${c}</div>`}).join("")||'<p style="color:var(--mut);padding:12px">Brak bohater\xF3w</p>'}</div>`,C("hx").onclick=()=>s.classList.add("hidden"),s.querySelectorAll("[data-t]").forEach(a=>a.onclick=()=>this.openHeroes(a.dataset.t)),s.querySelectorAll("[data-h]").forEach(a=>a.onclick=()=>this.heroCard(a.dataset.h))}heroCard(t){let e=this.G,i=e.player,s=e.heroByKey(t),r=$t[t],a=[];r.atk&&a.push(`Atak ${r.atk>0?"+":""}${Math.round((r.atk+(s?s.atkB:0))*100)}%`),r.def&&a.push(`Obrona +${Math.round(r.def*100)}%`),r.magic&&a.push(`Magia ${r.magic} (w bitwie +${r.magic*2}% i ${(r.magic*.8).toFixed(1).replace(".",",")} si\u0142y; Moc +${(r.magic*.3).toFixed(1).replace(".",",")}/mies.)`),r.siege&&a.push(`Szturm na miasta +${Math.round(r.siege*100)}%`),r.skill&&a.push(`Skrytob\xF3jstwo ${Math.round(r.skill*100)}`);let o=[r.immortal&&"nie mo\u017Ce zgin\u0105\u0107",r.hardy&&"twardy (mniejsza szansa \u015Bmierci)",r.otataral&&"otataral \u2013 gasi magi\u0119 w swoich bitwach",r.dragnipur&&"Dragnipur \u2013 wr\xF3g traci wi\u0119cej",r.reborn&&"powraca silniejszy po \u015Bmierci"].filter(Boolean),c=s?s.dead?We(s.key,"poleg\u0142","poleg\u0142a","polegli"):s.gone?We(s.key,"odszed\u0142","odesz\u0142a","odeszli"):e.wounded(s)?`${nr(s.key)} (jeszcze ${s.wound-e.turn} mies.)`:We(s.key,"got\xF3w do walki","gotowa do walki","gotowi do walki"):"",l=s&&s.f===i&&e.heroUp(s),h=s&&e.heroUp(s)&&this.heroSeen(s);this.modal(`<h3>${s?this.shield(s.f,26):""}${G(r.name)}</h3>
      <p style="color:var(--gold2)">${G(r.title)} \xB7 ${$i[r.type]} ${Um[r.type]}</p>
      <p class="lore">${G(r.desc)}</p>
      ${a.length?`<p>${a.join(" \xB7 ")}</p>`:""}${o.length?`<p style="color:var(--mut)">${o.join(" \xB7 ")}</p>`:""}
      ${s?`<p>Stan: <b>${c}</b>${e.heroUp(s)?` \xB7 ${G(this.heroWhere(s))}`:""}</p>`:""}
      <div class="row">${h?'<button class="btn" id="hcShow">\u{1F5FA}\uFE0F Poka\u017C</button>':""}
        ${l&&e.mageOk(s)&&!s.col?'<button class="btn magic" id="hcSp">\u2728 Czary</button>':""}
        ${l&&e.assassinReady(s)&&e.assassinTargets(s).length?'<button class="btn danger" id="hcAs">\u{1F5E1}\uFE0F Zamach</button>':""}
        <button class="btn" id="hcNo">Zamknij</button></div>`),C("hcNo").onclick=()=>this.closeModal(),C("hcShow")&&(C("hcShow").onclick=()=>{this.closeModal(),C("side").classList.add("hidden");let d=s.col?e.colById(s.col):null;if(d){let[u,m]=e.colPos(d);this.V.focus(u,m,Math.max(this.V.zoom,9)),this.selectCol(d.id)}else{let u=e.P[s.loc].l;this.V.focus(u[0],u[1],Math.max(this.V.zoom,9)),this.select(s.loc)}}),C("hcSp")&&(C("hcSp").onclick=()=>{C("side").classList.add("hidden"),this.spellDialog(s.loc)}),C("hcAs")&&(C("hcAs").onclick=()=>{C("side").classList.add("hidden"),this.assassinDialog(s)})}openDiplomacy(){let t=this.G,e=t.player,i=C("side");i.classList.remove("hidden");let s=[];for(let r=0;r<t.K;r++)r===e||r===t.WILD||r===t.INACTIVE||!t.cs[r].alive||s.push({k:r,war:t.atWar(e,r),ally:t.allied(e,r),pow:t.power(r)});s.sort((r,a)=>a.war-r.war||a.ally-r.ally||a.pow-r.pow),i.innerHTML=`<header><h3>\u{1F91D} Dyplomacja</h3><button class="x" id="dx">\xD7</button></header>
      <div class="list">${s.map(r=>{let a=Math.round(t.relation(e,r.k)),o=t.truceLeft(e,r.k);return`<div class="item" data-k="${r.k}">${this.shield(r.k,24)}<span class="nm">${G(t.fname(r.k))}<small>${t.provincesCount(r.k)} prow. \xB7 ${r.ally?`${_t(t.economy(r.k).units)} oddz.`:"si\u0142y nieznane"}</small></span>
          ${t.cs[r.k].monster?'<span class="tag mon">POTW\xD3R</span>':""}${r.war?'<span class="tag war">WOJNA</span>':""}${r.ally?'<span class="tag ally">SOJUSZ</span>':""}${o?'<span class="tag truce">ROZEJM</span>':""}
          ${t.passive(r.k)?"":`<span class="rel ${a>0?"pos":a<0?"neg":""}">${a>0?"+":""}${a}</span>`}</div>`}).join("")||'<p style="color:var(--mut);padding:12px">Brak innych frakcji</p>'}</div>`,C("dx").onclick=()=>i.classList.add("hidden"),i.querySelectorAll("[data-k]").forEach(r=>r.onclick=()=>this.factionCard(+r.dataset.k))}armyOf(t){let e=this.G,i=new Map;for(let s=0;s<e.N;s++)if(e.owner[s]===t&&e.army[s])for(let[r,a]of e.comp(s))i.set(r,(i.get(r)||0)+a);for(let s of e.cols)if(s.k===t)for(let[r,a]of s.list)i.set(r,(i.get(r)||0)+a);if(!i.size)for(let[s]of e.cs[t].mix)i.set(s,0);return[...i.entries()].sort((s,r)=>r[1]-s[1])}factionCard(t){let e=this.G,i=e.player,s=e.F[t],r=e.cs[t],a=e.economy(t),o=e.atWar(i,t),c=e.allied(i,t),l=e.truceLeft(i,t),h=Math.round(e.relation(i,t)),d=e.power(t)/Math.max(e.power(i),1),u=e.enemiesOf(t).filter(v=>e.cs[v].alive).map(v=>e.fname(v)),m=r.allies.map(v=>e.fname(v)),y=o&&e.peaceImpossible(i,t),g=e.heroesOf(t),f=e.friend(i,t),p=f?this.armyOf(t):[...new Set(this.armyOf(t).map(([v])=>v).concat(r.mix.map(([v])=>v)))].map(v=>[v,0]);this.modal(`<h3>${this.shield(t,30)}${G(e.fname(t))}</h3>
      <p class="lore" style="font-size:14.5px">${G(s.desc)}</p>
      <div class="stats">
        <div class="stat"><b>${a.provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${f?_t(a.units):"?"}</b><span>oddzia\u0142y</span></div>
        <div class="stat"><b>${d<.5?"du\u017Co s\u0142absza":d<.9?"s\u0142absza":d<1.15?"podobna":d<2?"silniejsza":"du\u017Co silniejsza"}</b><span>si\u0142a wobec Ciebie${f?"":" (wie\u015Bci)"}</span></div>
        ${e.passive(t)?"":`<div class="stat"><b class="${h>0?"pos":h<0?"neg":""}">${h>0?"+":""}${h}</b><span>stosunki</span></div>`}
      </div>
      ${g.length?`<div class="row">${this.heroChips(g,i)}</div>`:""}
      <p style="margin:10px 0 2px;color:var(--mut)">${f?"Wojska:":"Rodzaje wojsk (liczebno\u015B\u0107 nieznana):"}</p>${this.troopChips(-1,p,null,!f)}
      ${m.length?`<p>Sojusznicy: ${G(m.join(", "))}</p>`:""}${u.length?`<p>W wojnie z: ${G(u.join(", "))}</p>`:""}
      ${o?`<p>Wynik wojny (prowincje): <b>${Yl(e.warScore(i,t))}</b></p>`:""}
      ${y?`<p style="color:#e3b26b">${r.monster?"Z tym wrogiem nie da si\u0119 pertraktowa\u0107.":e.isSworn(i,t)?"Wojna na \u015Bmier\u0107 i \u017Cycie \u2013 pok\xF3j jest niemo\u017Cliwy.":"Na pok\xF3j jest jeszcze za wcze\u015Bnie."}</p>`:""}
      ${l?`<p>Rozejm jeszcze przez ${l} mies.</p>`:""}
      <div class="row">
        ${r.monster||e.passive(t)&&!o&&t!==e.fidx.seguleh?"":o?`<button class="btn primary" id="cPeace" ${y?"disabled":""}>\u{1F54A}\uFE0F Zaproponuj pok\xF3j</button>`:`<button class="btn danger" id="cWar" ${l?"disabled":""}>\u2694\uFE0F Wypowiedz wojn\u0119</button>`}
        ${e.passive(t)||r.monster?"":c?'<button class="btn" id="cBreak">Zerwij sojusz</button>':o?"":'<button class="btn blue" id="cAlly">\u{1F91D} Zaproponuj sojusz</button>'}
        ${o||e.passive(t)||r.monster?"":`<button class="btn" id="cGift">\u{1F381} Podaruj ${_t(Math.max(1,e.cs[i].gold*.1))} z\u0142ota</button>`}
        <button class="btn" id="cShow">\u{1F5FA}\uFE0F Poka\u017C</button><button class="btn" id="cNo">Zamknij</button>
      </div>`),this.bindChips(C("mbox")),this.bindTroops(C("mbox")),this.modalBack=()=>{this.modalBack=null,this.factionCard(t)};let x=()=>{this.modalBack=null,this.closeModal(),this.refresh(),C("side").classList.contains("hidden")||this.openDiplomacy()};C("cWar")&&(C("cWar").onclick=()=>{this.confirm(`Wypowiedzie\u0107 wojn\u0119: ${e.fname(t)}?${r.allies.length?` Sojusznicy (${m.join(", ")}) mog\u0105 przyst\u0105pi\u0107 do wojny.`:""}`,()=>{e.declareWar(i,t),this.toast(`Wypowiedziano wojn\u0119: ${e.fname(t)}`,"bad"),x()})}),C("cPeace")&&(C("cPeace").onclick=()=>{e.acceptsPeace(t,i)?(e.makePeace(i,t),this.toast(`${e.fname(t)}: pok\xF3j przyj\u0119ty`,"good")):this.toast(`${e.fname(t)} odrzuca pok\xF3j`,"bad"),x()}),C("cAlly")&&(C("cAlly").onclick=()=>{e.acceptsAlliance(t,i)?(e.formAlliance(i,t),this.toast(`${e.fname(t)} zawiera z Tob\u0105 sojusz!`,"good")):this.toast(`${e.fname(t)} odrzuca sojusz (potrzebne lepsze stosunki)`,"bad"),x()}),C("cBreak")&&(C("cBreak").onclick=()=>{e.breakAlliance(i,t),x()}),C("cGift")&&(C("cGift").onclick=()=>{let v=e.gift(i,t,Math.max(1,Math.round(e.cs[i].gold*.1)));v&&this.toast(`Podarowano ${_t(v)} z\u0142ota \u2013 stosunki si\u0119 poprawi\u0142y`,"good"),x()}),C("cShow").onclick=()=>{this.closeModal(),C("side").classList.add("hidden");let v=r.capital;if(v>=0){let _=e.P[v].l;this.V.focus(_[0],_[1],Math.max(this.V.zoom,7)),this.select(v)}},C("cNo").onclick=()=>this.closeModal()}goalModal(t=!1){let e=this.G,i=e.ch,s=e.player,r=e.goalOf(s),a=e.goalStatus(s);this.modal(`<h3>${t?"\u{1F4D6}":"\u{1F3AF}"} ${G(i.book)}: ${G(i.title)}</h3>
      ${t?`<p class="lore">${G(i.intro)}</p>`:""}
      <div class="fac">${this.shield(s,34)}<div style="flex:1"><b>${G(e.fname(s))}</b><div class="g">\u{1F3AF} ${G(r.text)}</div>
        <div style="margin-top:6px">${a.lines.map(o=>`<div class="goal"><i>${o.ok?"\u2705":"\u25AB\uFE0F"}</i>${G(o.text)}</div>`).join("")}</div></div></div>
      ${t?'<p style="color:var(--mut);font-size:13.5px">Czas p\u0142ynie sam: miesi\u0105c trwa 4 minuty przy tempie 1\xD7. Na dolnym pasku zatrzymasz go (\u23F8), zmienisz tempo albo od razu przejdziesz do nast\u0119pnego miesi\u0105ca (\u23ED). Dotknij swojej prowincji, aby rekrutowa\u0107 albo wyprowadzi\u0107 armi\u0119 (\u{1F9ED} Wymarsz), a potem wska\u017C cel na mapie. Widzisz tylko armie na swoich ziemiach i tam, dok\u0105d dotr\u0105 Twoje wojska. Szczeg\xF3\u0142y w \u201EJak gra\u0107\u201D.</p>':""}
      <div class="row"><button class="btn primary" id="gOk">${t?"Do dzie\u0142a":"Zamknij"}</button>${t?'<button class="btn" id="gHelp">\u2754 Jak gra\u0107</button>':""}</div>`),C("gOk").onclick=()=>this.closeModal(),C("gHelp")&&(C("gHelp").onclick=()=>this.help())}onGame(t,e){let i=this.G;if(this.mode!=="play")return;let s=i.player;if(t==="note"){if(!e.who.includes(s)||e.important)return;this.recording?this.turnEvents.push({note:e.text}):this.toast(e.text)}else if(t==="allyCall")this.queue.push({type:"allyCall",...e});else if(t==="owner")this.ownersDirty=!0;else if(t==="captured")e.k===s?this.recording?this.turnEvents.push({took:e.j}):this.toast(`\u{1F3F4} Zdobyto: ${i.P[e.j].n}`,"good"):e.from===s&&(this.recording?this.turnEvents.push({lost:e.j,by:e.k}):this.toast(`\u{1F525} Utracono: ${i.P[e.j].n} (${i.fname(e.k)})`,"bad"));else if(t==="battleStart"){for(let r=0;r<2;r++)(e.side[r].k===s||i.sideCols(e,r).some(a=>a.k===s))&&this.btSide.set(e.id,r);this.btSide.has(e.id)&&!this.recording&&this.battleAlarm(e)}else if(t==="battleJoin")e.c.k===s&&(this.btSide.set(e.bt.id,e.s),this.recording||this.toast(`\u2795 Posi\u0142ki do\u0142\u0105czaj\u0105 do bitwy: ${i.P[e.bt.prov].n}`,"good"));else if(t==="battleEnd")this.btSide.has(e.id)&&this.battleOver(e);else if(t==="march")e.k===s&&this.marching.add(e.id);else if(t==="merge"){if(e.c.k===s){let r=e.o?{col:e.o.id}:{prov:e.j};this.mv&&this.mv.src.col===e.c.id?(this.mv.src=r,this.refreshOwners()):this.selCol===e.c.id&&this.sheetKind==="col"&&!this.recording&&(e.o?this.selectCol(e.o.id):this.select(e.j))}e.c.k===s&&this.marching.delete(e.c.id)&&e.j!==void 0&&!this.recording&&!(e.c.tired&&i.time-e.c.tired<1)&&this.toast(`\u{1F3C1} Armia dotar\u0142a: ${i.P[e.j].n}`)}else t==="halt"?e.k===s&&this.marching.delete(e.id)&&!this.recording&&this.toast(`\u{1F6A9} Armia stan\u0119\u0142a: ${this.colWhere(e)}`):t==="blocked"&&e.k===s&&!this.recording&&this.toast(`\u270B Armia zatrzymana \u2013 dalsza droga jest zamkni\u0119ta (${this.colWhere(e)})`,"bad")}report(){let t=this.G,e=this.turnEvents,i=[];for(let s of e)if(s.bt){let r=s.bt,a=this.btSide.get(r.id),o=this.battleTitle(r,a);if(r.res&&r.res.took&&a!==void 0)continue;let c=a===void 0?0:r.side[a].lost,l=a===void 0?0:r.side[1-a].lost;i.push(`<p class="${o.good?"pos":"neg"}">${o.icon} ${G(o.text)}${a!==void 0?` \u2013 straty ${_t(c)}, wr\xF3g ${_t(l)}`:""}</p>`)}else s.took!==void 0?i.push(`<p class="pos">\u{1F3F4} Zdobyto: ${G(t.P[s.took].n)}</p>`):s.lost!==void 0?i.push(`<p class="neg">\u{1F525} Utracono: ${G(t.P[s.lost].n)} na rzecz: ${G(t.fname(s.by))}</p>`):s.note&&i.push(`<p>\u{1F4DC} ${G(s.note)}</p>`);this.turnEvents=[],i.length&&this.queue.push({type:"report",html:`<h3>\u{1F4C5} ${G(t.date())}</h3>${i.slice(-16).join("")}`})}next(){let t=this.G,e=t.player,i=this.queue.shift();if(!i){this.checkEnd();return}let s=(r,a="Dalej")=>{this.modal(`${r}<div class="row"><button class="btn primary" id="qOk">${a}</button></div>`,!1),C("qOk").onclick=()=>{this.closeModal(),this.next()}};if(i.type==="report")return s(i.html);if(i.type==="event")return s(`<h3>${i.f!==void 0?this.shield(i.f,28):"\u{1F4DC}"} Kronika: ${G(t.date())}</h3><p class="lore">${G(i.text)}</p>`);if(i.type==="card"){let r=i.card;return s(`<h3>\u{1F0A0} Talia Smok\xF3w</h3>
        <div class="card" style="background:radial-gradient(circle at 50% 40%, ${r.col}, #0d0b09)"><div class="h">${G(r.house)}</div>${Zl(r.sym,"#f3dfa6",110)}<div class="n">${G(r.name)}</div></div>
        <p class="lore" style="text-align:center">${G(r.text)}</p>
        <p style="text-align:center">${this.shield(i.f,18)} <b>${G(t.fname(i.f))}</b>${i.f===e?" (Ty)":""}: ${G(i.out)}</p>`)}if(i.type==="peace"&&t.atWar(e,i.from)){this.modal(`<h3>${this.shield(i.from,26)}Propozycja pokoju</h3><p>${G(t.fname(i.from))} proponuje zako\u0144czenie wojny. Wynik wojny: <b>${Yl(t.warScore(e,i.from))}</b> prowincji.</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzu\u0107</button></div>`,!1),C("qY").onclick=()=>{t.makePeace(e,i.from),this.closeModal(),this.refresh(),this.next()},C("qN").onclick=()=>{this.closeModal(),this.next()};return}if(i.type==="alliance"&&!t.allied(e,i.from)&&!t.atWar(e,i.from)){this.modal(`<h3>${this.shield(i.from,26)}Propozycja sojuszu</h3><p>${G(t.fname(i.from))} proponuje sojusz obronny: je\u015Bli kto\u015B Ci\u0119 zaatakuje, stanie po Twojej stronie (i odwrotnie). Sojusznicy widz\u0105 swoje wojska.</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzu\u0107</button></div>`,!1),C("qY").onclick=()=>{t.formAlliance(e,i.from),this.closeModal(),this.refresh(),this.next()},C("qN").onclick=()=>{t.addRelation(e,i.from,-5),this.closeModal(),this.next()};return}if(i.type==="allyCall"&&t.allied(e,i.ally)&&!t.atWar(e,i.attacker)){this.modal(`<h3>${this.shield(i.ally,26)}Wezwanie sojusznika</h3><p>${G(t.fname(i.attacker))} zaatakowa\u0142 Twojego sojusznika: ${G(t.fname(i.ally))}. Czy stajesz do wojny?</p>
        <div class="row"><button class="btn danger" id="qY">Do broni!</button><button class="btn" id="qN">Pozosta\u0144 z boku</button></div>`,!1),C("qY").onclick=()=>{t.joinWar(e,i.attacker),this.closeModal(),this.refresh(),this.next()},C("qN").onclick=()=>{t.addRelation(e,i.ally,-35),t.breakAlliance(i.ally,e),this.closeModal(),this.refresh(),this.next()};return}this.next()}checkEnd(){let t=this.G,e=t.player;if(t.result)return!!t.result&&t.result==="lose";let i=t.goalStatus(e).state;if(!i)return!1;t.result=i;let[s,r]=[t.chId,t.F[e].key];if(i==="win"){this.markWon(s,r),this.save();let a=Tn.findIndex(c=>c.id===s),o=Tn[a+1];this.modal(`<h3>\u{1F3C6} Zwyci\u0119stwo!</h3><p class="lore">${G(t.fname(e))} osi\u0105ga sw\xF3j cel w rozdziale \u201E${G(t.ch.title)}\u201D (${G(t.date())}). Kronikarze Imperium \u2013 i jego wrog\xF3w \u2013 zapisz\u0105 to imi\u0119.</p>
        <div class="row"><button class="btn primary" id="eNext">${o?`Dalej: ${G(o.title)}`:"Wyb\xF3r rozdzia\u0142u"}</button><button class="btn" id="ePlay">Graj dalej</button></div>`,!1),C("eNext").onclick=()=>{this.closeModal(),o?(this.mode="chapters",this.hideAll(),this.chapterIntro(o.id)):this.showChapters()},C("ePlay").onclick=()=>this.closeModal()}else Om(ir),this.modal(`<h3>\u{1F56F}\uFE0F Kl\u0119ska</h3><p class="lore">${G(t.fname(e))} nie osi\u0105ga celu: ${G(t.goalOf(e).text)} (${G(t.date())}). Kaptur zbiera swoje \u017Cniwo \u2013 ale Talia Smok\xF3w zawsze daje drug\u0105 szans\u0119.</p>
        <div class="row"><button class="btn primary" id="eAgain">Spr\xF3buj ponownie</button><button class="btn" id="eCh">Wyb\xF3r rozdzia\u0142u</button></div>`,!1),C("eAgain").onclick=()=>{this.diff=t.diff,this.startGame(s,r)},C("eCh").onclick=()=>this.showChapters();return!0}save(){this.mode==="play"&&this.G.result!=="lose"&&Kn(ir,this.G.save())}gameMenu(){let t=this.G;this.modal(`<h3>\u2630 Menu</h3><p>${this.shield(t.player,20)} ${G(t.fname(t.player))} \xB7 ${G(t.ch.title)} \xB7 ${G(t.date())} \xB7 poziom: ${G((Je[t.diff]||Je[1]).name.toLowerCase())}</p>
      <label class="check"><input type="checkbox" id="gBat" ${this.reports?"checked":""}> Otwieraj okno bitwy, gdy Twoje wojska staj\u0105 do walki</label>
      <div class="row"><button class="btn" id="gLog">\u{1F4DC} Kronika</button><button class="btn" id="gCodex">\u{1F4D6} Kodeks</button><button class="btn" id="gHelp">\u2754 Jak gra\u0107</button></div>
      <div class="row"><button class="btn" id="gSave">\u{1F4BE} Zapisz</button><button class="btn" id="gRestart">\u21BA Od nowa</button><button class="btn danger" id="gQuit">Menu g\u0142\xF3wne</button></div>
      <div class="row"><button class="btn primary" id="gNo">Wr\xF3\u0107 do gry</button></div>`),C("gBat").onchange=()=>{this.reports=C("gBat").checked,Kn(ec,this.reports?"1":"0")},C("gLog").onclick=()=>this.chronicle(),C("gCodex").onclick=()=>this.codex(),C("gHelp").onclick=()=>this.help(),C("gSave").onclick=()=>{this.save(),this.toast("Zapisano gr\u0119","good"),this.closeModal()},C("gRestart").onclick=()=>this.confirm("Zacz\u0105\u0107 ten rozdzia\u0142 od nowa?",()=>{this.diff=t.diff,this.startGame(t.chId,t.F[t.player].key)}),C("gQuit").onclick=()=>{this.save(),this.showMenu()},C("gNo").onclick=()=>this.closeModal()}chronicle(){let e=this.G.log.slice(-80).reverse().map(i=>`<p style="margin:5px 0"><span style="color:var(--mut)">Mies. ${i.turn+1}</span> ${G(i.text)}</p>`).join("");this.modal(`<h3>\u{1F4DC} Kronika</h3>${e||"<p>Na razie spokojnie\u2026</p>"}<div class="row"><button class="btn" id="cOk">Zamknij</button></div>`),C("cOk").onclick=()=>this.closeModal()}codex(){this.modal(`<h3>\u{1F4D6} Kodeks</h3>
      <details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">Klasy jednostek</summary>
        ${Object.entries(jn).map(([t,e])=>`<div class="urow" style="cursor:default">${ji(t,30)}<span class="tn">${G(e.name)}<small>atak \xD7${e.atk} \xB7 obrona \xD7${e.def}${e.upk?` \xB7 koszt \xD7${e.cost}`:""} \xB7 tempo marszu ${Math.round((Ca[t]||1)*100)}%</small><small>${G(e.info)}</small></span></div>`).join("")}
      </details>${Il.map(([t,e])=>`<details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">${G(t)}</summary><p class="lore" style="font-size:15px">${G(e)}</p></details>`).join("")}
      <div class="row"><button class="btn" id="cxOk">Zamknij</button></div>`),C("cxOk").onclick=()=>this.closeModal()}credits(){this.modal(`<h3>Tw\xF3rcy i \u017Ar\xF3d\u0142a</h3><p class="lore" style="font-size:15px">${G(Dl)}</p>
      <p style="color:var(--mut);font-size:13px">Mapa \u017Ar\xF3d\u0142owa: \u201EThe World of the Malazan Empire\u201D, Adam Whitehead (blog The Atlas of Ice and Fire), opracowana na podstawie map z ksi\u0105\u017Cek Stevena Eriksona i Iana C. Esslemonta oraz map Neila Gowera. Z mapy przej\u0119to uk\u0142ad l\u0105d\xF3w, miast i krain; tekstura terenu i prowincje zosta\u0142y wygenerowane dla tej gry.</p>
      <p style="color:var(--mut);font-size:13px">Grafika 3D: three.js (licencja MIT).</p>
      <div class="row"><button class="btn" id="crOk">Zamknij</button></div>`),C("crOk").onclick=()=>this.closeModal()}help(){this.modal(`<h3>\u2754 Jak gra\u0107</h3>
      <p><b>Rozdzia\u0142y:</b> kampania obejmuje dziesi\u0119\u0107 tom\xF3w sagi. Ka\u017Cdy rozdzia\u0142 to inna wojna z w\u0142asnymi frakcjami, bohaterami i celem.</p>
      <p><b>Czas:</b> gra toczy si\u0119 w czasie ci\u0105g\u0142ym. Miesi\u0105c trwa 4 minuty przy tempie 1\xD7. Na pocz\u0105tku miesi\u0105ca wp\u0142ywa z\u0142oto i pob\xF3r, frakcje prowadz\u0105 dyplomacj\u0119 i dziej\u0105 si\u0119 wydarzenia z sagi. Na dolnym pasku: \u23F8 / \u25B6 zatrzymuje i wznawia czas, przycisk tempa (od \xBC\xD7 do 16\xD7) zwalnia albo przyspiesza gr\u0119, a \u23ED od razu rozgrywa reszt\u0119 miesi\u0105ca i przenosi do nast\u0119pnego. Gdy otwarte jest okno dialogowe, czas stoi.</p>
      <p><b>Mapa:</b> przeci\u0105gaj jednym palcem, przybli\u017Caj dwoma. Dotknij prowincji albo armii, by zobaczy\u0107 szczeg\xF3\u0142y. Szare ziemie le\u017C\u0105 poza rozdzia\u0142em. Przycisk \u{1F5FA}\uFE0F zmienia map\u0119: polityczna, dyplomatyczna, teren.</p>
      <p><b>Marsz:</b> w swojej prowincji wybierz <i>\u{1F9ED} Wymarsz</i> i wska\u017C cel: prowincj\u0119, dowolne miejsce na drodze (armia stanie tam i b\u0119dzie czeka\u0107), inn\u0105 armi\u0119 albo bitw\u0119. Armie maszeruj\u0105 po drogach \u0142\u0105cz\u0105cych prowincje. Przej\u015Bcie do s\u0105siedniej prowincji trwa od jednej do pi\u0119ciu minut (przy 1\xD7) zale\u017Cnie od odleg\u0142o\u015Bci, a d\u0142u\u017Csze trasy sk\u0142adaj\u0105 si\u0119 z kolejnych odcink\xF3w. Kolumna idzie tempem najwolniejszego oddzia\u0142u: jazda i lataj\u0105cy s\u0105 szybsi, ci\u0119\u017Cka piechota i hordy wolniejsze. Dotknij swojej armii na mapie, by j\u0105 zatrzyma\u0107, zmieni\u0107 cel albo zawr\xF3ci\u0107 do prowincji. Rekruci szkol\u0105 si\u0119 minut\u0119, a wojska po walce minut\u0119 odpoczywaj\u0105. Ziemie niczyje (dzicz) mo\u017Cna zajmowa\u0107 bez wojny, a do ziem neutralnych nie wejdziesz bez wypowiedzenia wojny.</p>
      <p><b>Mg\u0142a wojny:</b> widzisz tylko wojska we w\u0142asnych i sojuszniczych prowincjach oraz tam, gdzie stoj\u0105 Twoje armie. Obce armie poznajesz, gdy wkrocz\u0105 na Twoje ziemie albo gdy dojdzie do walki. Si\u0142y wroga w obcej prowincji zobaczysz, gdy Twoja armia stanie u jej bram.</p>
      <p><b>Bitwy:</b> gdy wrogie armie spotkaj\u0105 si\u0119 na drodze albo armia dotrze do wrogiego miasta, zaczyna si\u0119 bitwa, kt\xF3ra trwa 2 minuty (przy 1\xD7). Panel bitwy pokazuje obie strony, straty i przebieg starcia. Mo\u017Cesz go zwin\u0105\u0107 (\u25BE) i w tym czasie wys\u0142a\u0107 posi\u0142ki z innych prowincji: przyciskiem <i>\u2795 Posi\u0142ki</i> albo wskazuj\u0105c bitw\u0119 jako cel marszu. Armie, kt\xF3re dotr\u0105 przed ko\u0144cem, do\u0142\u0105czaj\u0105 do walki. <i>\u{1F3F3}\uFE0F Odwr\xF3t</i> ratuje wojsko, ale po\u015Bcig zabiera dziesi\u0105t\u0105 cz\u0119\u015B\u0107. Po dw\xF3ch minutach wygrywa silniejsza strona, a pokonani uciekaj\u0105 do najbli\u017Cszej w\u0142asnej prowincji. Prowincja bez wojska poddaje si\u0119 od razu dostatecznie silnej armii.</p>
      <p><b>Si\u0142a wojsk:</b> licz\u0105 si\u0119 liczebno\u015B\u0107 i klasy wojsk, jako\u015B\u0107 frakcji, teren (g\xF3ry, wzg\xF3rza, lasy, l\xF3d), mury i umocnienia oraz bohaterowie. Jazda b\u0142yszczy na r\xF3wninach, saperzy przy szturmie na miasta, strzelcy i ci\u0119\u017Cka piechota w obronie, a magowie trac\u0105 po\u0142ow\u0119 si\u0142y przy otataralu. Armia, kt\xF3ra czeka na pozycji, broni si\u0119 lepiej ni\u017C ta, kt\xF3ra na ni\u0105 naciera. W oknie marszu sam wybierasz oddzia\u0142y i bohater\xF3w, a przy znanych si\u0142ach wroga od razu widzisz szans\u0119 zwyci\u0119stwa.</p>
      <p><b>Umocnienia:</b> w swojej prowincji mo\u017Cesz zbudowa\u0107 mury (do 3 poziom\xF3w, ka\u017Cdy +20% obrony). Zdobycie prowincji szturmem niszczy jeden poziom.</p>
      <p><b>Magia:</b> magowie daj\u0105 premi\u0119 w bitwie i zasilaj\u0105 Moc frakcji (\u2728). Za Moc rzucaj\u0105 czary: <i>Uderzenie grot\u0105</i>, <i>Podr\xF3\u017C grot\u0105</i> i <i>Uzdrowienie</i> \u2013 raz w miesi\u0105cu i tylko z prowincji, nie w marszu. Otataral \u2013 w prowincjach i przy bohaterach takich jak Przyboczna \u2013 gasi wszelk\u0105 magi\u0119.</p>
      <p><b>Skrytob\xF3jcy:</b> mog\u0105 zaatakowa\u0107 wrogiego bohatera w promieniu 2 prowincji. Ascendent\xF3w da si\u0119 co najwy\u017Cej zrani\u0107.</p>
      <p><b>Talia Smok\xF3w:</b> co pi\u0119\u0107 miesi\u0119cy odkrywa si\u0119 karta. Jej moc spada na wybran\u0105 frakcj\u0119 \u2013 mo\u017Ce pom\xF3c albo zaszkodzi\u0107.</p>
      <p><b>Dyplomacja:</b> wojny, pok\xF3j, sojusze i podarunki. Sojusznicy dziel\u0105 si\u0119 widokiem swoich ziem. Niekt\xF3re wojny rozdzia\u0142u s\u0105 przysi\u0119g\u0105 na \u015Bmier\u0107 i \u017Cycie, a potwory nie pertraktuj\u0105.</p>
      <p><b>Cel:</b> przycisk \u{1F3AF} pokazuje zadanie rozdzia\u0142u i post\u0119p. Osi\u0105gnij je, by uko\u0144czy\u0107 rozdzia\u0142 t\u0105 frakcj\u0105.</p>
      <div class="row"><button class="btn primary" id="hOk">Rozumiem</button></div>`),C("hOk").onclick=()=>this.closeModal()}cycleMapMode(){this.mapMode=this.mapMode==="pol"?"dip":this.mapMode==="dip"?"ter":"pol",this.V.setMode(this.mapMode==="ter"?"ter":"pol"),this.refreshMap(),this.toast(this.mapMode==="pol"?"Mapa polityczna":this.mapMode==="dip"?"Mapa dyplomatyczna: z\u0142oty \u2013 Ty, niebieski \u2013 sojusznicy, czerwony \u2013 wrogowie":"Mapa terenu")}refresh(){this.mode==="play"&&(this.refreshHUD(),this.refreshMap())}refreshHUD(){let t=this.G,e=t.player,i=t.cs[e],s=t.economy(e);this.lastHud=performance.now(),C("top").innerHTML=`<div class="who">${this.shield(e,22)}<span>${G(t.sname(e))}</span></div>
      <span class="chip" title="skarb">\u{1F4B0} ${_t(i.gold)} <small class="${s.net>=0?"pos":"neg"}">${s.net>=0?"+":"\u2212"}${_t(Math.abs(s.net))}</small></span>
      <span class="chip" title="pob\xF3r">\u{1F465} ${_t(i.manpower)}</span>
      <span class="chip" title="Moc mag\xF3w">\u2728 ${Math.floor(i.moc)}</span>
      <span class="chip" title="oddzia\u0142y">\u2694\uFE0F ${_t(s.units)}</span>
      <span class="chip" title="prowincje">\u{1F3F0} ${s.provs}</span>
      <span class="chip clock" id="hClock" title="miesi\u0105c i czas do nast\u0119pnego">\u{1F4C5} ${t.month()} <small id="hLeft"></small><span class="mbar"><i id="hBar"></i></span></span>`,this.updClock()}diplomaticColors(){let t=this.G,e=t.player;return t.F.map((i,s)=>{if(s===e)return"#d6ac5c";if(s===t.WILD)return"#6d6a5c";if(s===t.INACTIVE)return"#3b3a35";if(t.cs[s].monster)return"#7a3f86";if(t.atWar(e,s))return"#b8402c";if(t.allied(e,s))return"#3f7cc2";if(t.truceLeft(e,s))return"#7c8a94";let r=Math.max(-1,Math.min(1,t.relation(e,s)/60)),a=[110,104,92],o=[96,150,96],c=[150,96,82],l=r>=0?o:c,h=Math.abs(r);return"#"+a.map((d,u)=>Math.round(d+(l[u]-d)*h).toString(16).padStart(2,"0")).join("")})}refreshMap(){this.mode==="play"&&(this.refreshOwners(),this.refreshBadges())}refreshOwners(){let t=this.G,e=this.V;e.setColors(this.mapMode==="dip"?this.diplomaticColors():t.F.map(s=>s.color)),e.setInactive(t.INACTIVE);let i=null;if(this.mv&&this.mv.src.prov!==void 0)i=new Uint8Array(t.N),i[this.mv.src.prov]=255;else if(this.target){i=new Uint8Array(t.N);for(let s of this.target.list)i[s]=this.target.sp==="strike"?128:64}e.setOwners(t.owner,i),e.setLabels(this.computeLabels(t.owner)),e.setPlaces(t.D.places,t.active)}pulse(){return!!(this.target||this.mv&&this.mv.src.prov!==void 0)}colMain(t){let e=-1,i=0;for(let[s,r]of t.list){let a=r*(1+.15*this.G.U[s].C.atk);a>i&&(i=a,e=s)}return e>=0?this.G.U[e].c:"inf"}refreshBadges(){let t=this.G,e=this.V,i=t.player;if(this.mode!=="play")return;let s=t.vision(i),r=[],a=[],o=[],c=new Map;for(let l of t.heroes)if(t.heroUp(l)&&!l.col){let h=c.get(l.loc)||[];h.push(l),c.set(l.loc,h)}for(let l=0;l<t.N;l++){if(!s[l])continue;let h=c.get(l),d=t.owner[l];if(t.army[l]<=0&&!h||d===t.INACTIVE)continue;let u=t.P[l].l,m=t.army[l]>0?t.mainUnit(l):-1;r.push({kind:"gar",prov:l,x:u[0],y:u[1],text:_t(t.army[l]),color:t.F[d].color,mine:d===i,hero:!!h,wounded:!!h&&h.every(y=>t.wounded(y)),f:d,cls:m>=0?t.U[m].c:"inf"})}for(let l of t.cols){if(!t.colSeen(l,i,s))continue;let[h,d]=t.colPos(l),u=Yt(l.list),m=t.colHeroes(l),y=null;if((l.state==="march"||l.state==="rout")&&l.b>=0){let g=t.P[l.a].l,f=t.P[l.b].l;y=[f[0]-g[0],f[1]-g[1]]}r.push({kind:"col",id:l.id,x:h,y:d,text:u?_t(u):"",color:t.F[l.k].color,mine:l.k===i,hero:m.length>0,wounded:m.length>0&&m.every(g=>t.wounded(g)),f:l.k,cls:this.colMain(l),state:l.state,dir:y,sel:l.id===this.selCol}),l.k===i&&(l.state==="march"||l.state==="rout")&&a.push({pts:t.colRoute(l),sel:l.id===this.selCol,rout:l.state==="rout"})}for(let l of t.battles){let h=this.involved(l);(l.done?!(h&&t.time-l.endAt<30):!(h||s[l.prov]||t.friend(i,l.side[0].k)||t.friend(i,l.side[1].k)))||o.push({id:l.id,x:l.x,y:l.y,frac:l.done?0:Math.max(0,Math.min(1,(l.end-t.time)/120)),mine:h,done:l.done})}e.setBadges(r),e.setRoutes(a),e.setBattles(o)}computeLabels(t){let e=this.G,i=this.V,s=e.N,r=i.areas,a=new Uint8Array(s),o=Array.from({length:e.K},()=>[]),c=[];for(let l=0;l<s;l++){if(a[l]||!e.active[l])continue;let h=t[l],d=[l],u=[];for(a[l]=1;d.length;){let f=d.pop();u.push(f);for(let p of e.P[f].nb)!a[p]&&e.active[p]&&t[p]===h&&(a[p]=1,d.push(p))}let m=0,y=0,g=0;for(let f of u)m+=r[f],y+=e.P[f].l[0]*r[f],g+=e.P[f].l[1]*r[f];o[h].push({mem:u,A:m,cx:y/m,cy:g/m})}for(let l=0;l<e.K;l++){if(l===e.WILD||l===e.INACTIVE)continue;let h=o[l].sort((m,y)=>y.A-m.A);if(!h.length)continue;let d=e.fname(l),u=e.sname(l);for(let m of h){if(m.A<h[0].A*.3||m.A<1)break;let y=d.length>u.length&&1.45*Math.sqrt(m.A)/d.length<1.3?u:d,g=m.mem[0],f=1e9;for(let v of m.mem){let _=(e.P[v].l[0]-m.cx)**2+(e.P[v].l[1]-m.cy)**2-r[v]*.02;_<f&&(f=_,g=v)}let p=e.P[g].l,x=Math.sqrt(m.A);c.push({text:y,x:(p[0]+m.cx)/2,y:(p[1]+m.cy)/2,size:Math.min(1.45*x/Math.max(y.length,3),.42*x)})}}return c}banner(t,e=""){let i=C("banner");i.innerHTML=`<span class="bt">${t}</span>${e}`,i.classList.remove("hidden"),this.chipSig="-"}modal(t,e=!0,i=!1){this.modalUp=null,C("speeds").classList.add("hidden"),C("mbox").innerHTML=t,C("mbox").classList.toggle("wide",i),C("modal").classList.remove("hidden"),C("mbox").scrollTop=0,this.modalDismiss=e,this.modalAt=performance.now(),C("toasts").innerHTML=""}closeModal(){C("modal").classList.add("hidden"),C("mbox").innerHTML="",this.modalBack=null}confirm(t,e){this.modal(`<h3>Na pewno?</h3><p>${G(t)}</p><div class="row"><button class="btn danger" id="yY">Tak</button><button class="btn" id="yN">Nie</button></div>`),C("yY").onclick=()=>{this.closeModal(),e()},C("yN").onclick=()=>this.closeModal()}toast(t,e="",i=""){if(this.modalOpen())return;let s=C("top"),r=C("banner"),a=0;s.classList.contains("hidden")||(a=Math.max(a,s.getBoundingClientRect().bottom-6)),r.classList.contains("hidden")||(a=Math.max(a,r.getBoundingClientRect().bottom+6)),C("toasts").style.top=a?a+"px":"";let o=0,c=window.innerWidth;this.sideLayout()&&(C("sheet").classList.contains("hidden")||(o=C("sheet").getBoundingClientRect().right+8),C("battle").classList.contains("hidden")||(c=C("battle").getBoundingClientRect().left-8));let l=c-o>=240;C("toasts").style.left=l&&(o>0||c<window.innerWidth)?(o+c)/2+"px":"",C("toasts").style.width=l&&(o>0||c<window.innerWidth)?Math.min(520,c-o-12)+"px":"";let h=document.createElement("div");h.className="toast "+e,h.textContent=t;let d=C("toasts");if(i){for(let u of[...d.children])u.dataset.key===i&&u.remove();h.dataset.key=i}for(d.appendChild(h);d.children.length>3;)d.removeChild(d.firstChild);setTimeout(()=>h.remove(),3800)}};function Fm(){let n=window.__MAP,t=window.__MESH,e=atob(t),i=new Uint8Array(e.length);for(let u=0;u<e.length;u++)i[u]=e.charCodeAt(u);let s=new DataView(i.buffer),r=s.getUint32(0,!0),a=s.getUint32(4,!0),o=12,c=new Uint16Array(i.buffer.slice(o,o+r*4));o+=r*4;let l=new Uint16Array(i.buffer.slice(o,o+r*2));o+=r*2;let h=r>65535?new Uint32Array(i.buffer.slice(o,o+a*4)):new Uint16Array(i.buffer.slice(o,o+a*2));window.__MESH=null;let d=window.__TEX;return window.__TEX=null,Object.assign(n,{pos:c,pid:l,idx:h,tex:d})}var rr=document.getElementById("loading"),sc=()=>{rr&&rr.classList.add("hidden")},Xi;try{let h=function(){let[g,f]=[...r.values()];return{x:(g.x+f.x)/2,y:(g.y+f.y)/2,d:Math.max(10,Math.hypot(g.x-f.x,g.y-f.y))}},y=function(g){requestAnimationFrame(y);let f=Math.min(.1,(g-d)/1e3);if(d=g,(Xi.mode==="menu"||Xi.mode==="chapters")&&g-m>4e3){let p=i.w/2/i.zoom,x=i.bounds.X0+p,v=i.bounds.X1-p;i.cx+=f*2.2*u,i.cx>=v?(i.cx=v,u=-1):i.cx<=x&&(i.cx=x,u=1),i.clamp(),i.dirty=!0}Xi.tick(f,g),i.dirty||Xi.pulse()?i.render(g/1e3):i.odirty&&(i.drawOverlay(),i.odirty=!1)},n=Fm(),t=document.getElementById("gl"),e=document.getElementById("labels"),i=new Xs(t,e,n);i.onTexture=sc,setTimeout(sc,6e3);let s=new Xn(n);Xi=new sr(s,i),window.__mal={G:s,V:i,ui:Xi};let r=new Map,a=null,o=!1,c=null;e.addEventListener("pointerdown",g=>{try{e.setPointerCapture(g.pointerId)}catch{}r.set(g.pointerId,{x:g.clientX,y:g.clientY}),r.size===1?(a={x:g.clientX,y:g.clientY},o=!1):r.size===2&&(o=!0,c=h()),m=performance.now()}),e.addEventListener("pointermove",g=>{if(!r.has(g.pointerId))return;let f=r.get(g.pointerId),p={x:g.clientX,y:g.clientY};if(r.set(g.pointerId,p),r.size===1)!o&&Math.hypot(p.x-a.x,p.y-a.y)>8&&(o=!0),o&&i.pan(p.x-f.x,p.y-f.y);else if(r.size===2&&c){let x=h();i.zoomAt(x.d/c.d,x.x,x.y),i.pan(x.x-c.x,x.y-c.y),c=x}});let l=g=>{if(r.has(g.pointerId)){if(r.delete(g.pointerId),r.size===0)!o&&a&&Xi.onTap(g.clientX,g.clientY),a=null,c=null;else if(r.size===1){c=null;let[f]=r.values();a={...f}}}};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("wheel",g=>{g.preventDefault(),i.zoomAt(Math.exp(-g.deltaY*.0015),g.clientX,g.clientY),m=performance.now()},{passive:!1}),window.addEventListener("resize",()=>{i.resize(),i.dirty=!0});let d=performance.now(),u=1,m=-1e9;i.focus(95,85,i.worldZoom(2.2)),requestAnimationFrame(y)}catch(n){console.error(n),rr&&(rr.innerHTML=`<div style="padding:24px;color:#e9dcc0;font:16px Georgia,serif">Nie uda\u0142o si\u0119 uruchomi\u0107 gry: ${String(n&&n.message||n)}</div>`)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
