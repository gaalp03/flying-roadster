(()=>{var uf=0,Xh=1,df=2;var rd=1,oh=2,gn=3,On=0,Xe=1,ie=2,en=0,kn=1,le=2,Yh=3,qh=4,ah=5,yn=100,ff=101,pf=102,mf=103,gf=104,xf=200,lh=201,yf=202,vf=203,Fl=204,Ir=205,_f=206,Mf=207,bf=208,wf=209,Ef=210,Sf=211,Tf=212,Af=213,Rf=214,kl=0,Bl=1,Ol=2,Fs=3,Hl=4,Vl=5,Gl=6,Wl=7,na=0,Cf=1,Pf=2,Bn=0,ch=1,hh=2,uh=3,Hr=4,If=5,dh=6,fh=7;var od=300,ks=301,Bs=302,Xl=303,Yl=304,sa=306,Vi=1e3,vn=1001,ql=1002,Mi=1003,Lf=1004;var Qr=1005;var Pi=1006,el=1007;var rs=1008;var Gi=1009,ad=1010,ld=1011,Lr=1012,ph=1013,os=1014,tn=1015,bi=1016,mh=1017,gh=1018,Os=1020,cd=35902,hd=1021,ud=1022,Hi=1023,dd=1024,fd=1025,Us=1026,Hs=1027,Vr=1028,xh=1029,pd=1030,yh=1031;var vh=1033,Ro=33776,Co=33777,Po=33778,Io=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,tc=37496,ec=37808,ic=37809,nc=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,Lo=36492,mc=36494,gc=36495,md=36283,xc=36284,yc=36285,vc=36286;var Do=2300,_c=2301,il=2302,$h=2400,Zh=2401,Jh=2402;var Df=3200,Uf=3201;var ra=0,zf=1,Fn="",ze="srgb",js="srgb-linear",oa="linear",xe="srgb";var ys=7680;var Kh=519,Nf=512,Ff=513,kf=514,gd=515,Bf=516,Of=517,Hf=518,Vf=519,jh=35044,wi=35048;var Qh="300 es",_n=2e3,Uo=2001,Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Mc=180/Math.PI;function Gr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Ze(s,t,e){return Math.max(t,Math.min(e,s))}function Gf(s,t){return(s%t+t)%t}function sl(s,t,e){return(1-e)*s+e*t}function xr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var wt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],_=n[1],v=n[4],y=n[7],R=n[2],E=n[5],S=n[8];return r[0]=o*x+a*_+l*R,r[3]=o*m+a*v+l*E,r[6]=o*p+a*y+l*S,r[1]=c*x+h*_+u*R,r[4]=c*m+h*v+u*E,r[7]=c*p+h*y+u*S,r[2]=d*x+f*_+g*R,r[5]=d*m+f*v+g*E,r[8]=d*p+f*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rl.makeScale(t,e)),this}rotate(t){return this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Yt;function xd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wf(){let s=zo("canvas");return s.style.display="block",s}var tu={};function Tr(s){s in tu||(tu[s]=!0,console.warn(s))}function Xf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Yf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],nu=[.3127,.329],su=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[js]:{primaries:eu,whitePoint:nu,transfer:oa,toXYZ:su,fromXYZ:ru,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:eu,whitePoint:nu,transfer:xe,toXYZ:su,fromXYZ:ru,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var vs,bc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=zo("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Mn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,No=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(ol(n[o].image)):r.push(ol(n[o]))}else r=ol(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zf=0,xi=class s extends Hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vn,n=vn,r=Pi,o=rs,a=Hi,l=Gi,c=s.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Gr(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=od;xi.DEFAULT_ANISOTROPY=1;var Me=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,R=(p+1)/2,E=(h+d)/4,S=(u+x)/4,A=(g+m)/4;return v>y&&v>R?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):y>R?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=E/n,r=A/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=S/r,n=A/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Hn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new No(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ce=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),E=Math.atan2(R,p*_);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let y=a*_;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new I,ou=new ce,bn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),eo.subVectors(this.max,yr),_s.subVectors(t.a,yr),Ms.subVectors(t.b,yr),bs.subVectors(t.c,yr),In.subVectors(Ms,_s),Ln.subVectors(bs,Ms),Jn.subVectors(_s,bs);let e=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-Jn.z,Jn.y,In.z,0,-In.x,Ln.z,0,-Ln.x,Jn.z,0,-Jn.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-Jn.y,Jn.x,0];return!ll(e,_s,Ms,bs,eo)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,_s,Ms,bs,eo))?!1:(io.crossVectors(In,Ln),e=[io.x,io.y,io.z],ll(e,_s,Ms,bs,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},un=[new I,new I,new I,new I,new I,new I,new I,new I],ki=new I,to=new bn,_s=new I,Ms=new I,bs=new I,In=new I,Ln=new I,Jn=new I,yr=new I,eo=new I,io=new I,Kn=new I;function ll(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Kn.fromArray(s,r);let a=n.x*Math.abs(Kn.x)+n.y*Math.abs(Kn.y)+n.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),h=i.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Jf=new bn,vr=new I,cl=new I,wn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(vr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(cl)),this.expandByPoint(vr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},dn=new I,hl=new I,no=new I,Dn=new I,ul=new I,so=new I,dl=new I,Vs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hl.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Dn.dot(this.direction),l=-Dn.dot(no),c=Dn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(hl).addScaledVector(no,d),f}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),n=dn.dot(dn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,n,r){ul.subVectors(e,t),so.subVectors(i,t),dl.crossVectors(ul,so);let o=this.direction.dot(dl),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Dn.subVectors(this.origin,t);let l=a*this.direction.dot(so.crossVectors(Dn,so));if(l<0)return null;let c=a*this.direction.dot(ul.cross(Dn));if(c<0||l+c>o)return null;let h=-a*Dn.dot(dl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,jf)}lookAt(t,e,i){let n=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Un.crossVectors(i,vi),Un.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Un.crossVectors(i,vi)),Un.normalize(),ro.crossVectors(vi,Un),n[0]=Un.x,n[4]=ro.x,n[8]=vi.x,n[1]=Un.y,n[5]=ro.y,n[9]=vi.y,n[2]=Un.z,n[6]=ro.z,n[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],R=i[15],E=n[0],S=n[4],A=n[8],b=n[12],M=n[1],L=n[5],N=n[9],z=n[13],B=n[2],q=n[6],V=n[10],j=n[14],H=n[3],ht=n[7],dt=n[11],_t=n[15];return r[0]=o*E+a*M+l*B+c*H,r[4]=o*S+a*L+l*q+c*ht,r[8]=o*A+a*N+l*V+c*dt,r[12]=o*b+a*z+l*j+c*_t,r[1]=h*E+u*M+d*B+f*H,r[5]=h*S+u*L+d*q+f*ht,r[9]=h*A+u*N+d*V+f*dt,r[13]=h*b+u*z+d*j+f*_t,r[2]=g*E+x*M+m*B+p*H,r[6]=g*S+x*L+m*q+p*ht,r[10]=g*A+x*N+m*V+p*dt,r[14]=g*b+x*z+m*j+p*_t,r[3]=_*E+v*M+y*B+R*H,r[7]=_*S+v*L+y*q+R*ht,r[11]=_*A+v*N+y*V+R*dt,r[15]=_*b+v*z+y*j+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*_+i*v+n*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=_*S,t[1]=(x*d*r-u*m*r-x*n*f+i*m*f+u*n*p-i*d*p)*S,t[2]=(a*m*r-x*l*r+x*n*c-i*m*c-a*n*p+i*l*p)*S,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*S,t[4]=v*S,t[5]=(h*m*r-g*d*r+g*n*f-e*m*f-h*n*p+e*d*p)*S,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*p-e*l*p)*S,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*S,t[8]=y*S,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*S,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*S,t[12]=R*S,t[13]=(h*x*n-g*u*n+g*i*d-e*x*d-h*i*m+e*u*m)*S,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*S,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*S,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=l*c,v=l*h,y=l*u,R=i.x,E=i.y,S=i.z;return n[0]=(1-(x+p))*R,n[1]=(f+y)*R,n[2]=(g-v)*R,n[3]=0,n[4]=(f-y)*E,n[5]=(1-(d+p))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(g+v)*S,n[9]=(m-_)*S,n[10]=(1-(d+x))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),a=ws.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Bi.copy(this);let c=1/r,h=1/o,u=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=_n){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===_n)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=_n){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h,g,x;if(a===_n)g=(o+r)*u,x=-2*u;else if(a===Uo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new I,Bi=new Gt,Kf=new I(0,0,0),jf=new I(1,1,1),Un=new I,ro=new I,vi=new I,au=new Gt,lu=new ce,Se=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Se.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,cu=new I,Es=new ce,fn=new Gt,oo=new I,_r=new I,tp=new I,ep=new ce,hu=new I(1,0,0),uu=new I(0,1,0),du=new I(0,0,1),fu={type:"added"},ip={type:"removed"},Ss={type:"childadded",child:null},fl={type:"childremoved",child:null},Qe=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Se,i=new ce,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(_r,oo,this.up):fn.lookAt(oo,_r,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),Es.setFromRotationMatrix(fn),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Qe.DEFAULT_UP=new I(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new I,pn=new I,pl=new I,mn=new I,Ts=new I,As=new I,pu=new I,ml=new I,gl=new I,xl=new I,yl=new Me,vl=new Me,_l=new Me,ns=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Oi.subVectors(n,e),pn.subVectors(i,e),pl.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(pn),l=Oi.dot(pl),c=pn.dot(pn),h=pn.dot(pl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(o,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return yl.setScalar(0),vl.setScalar(0),_l.setScalar(0),yl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,i),_l.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(vl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),pn.subVectors(t,e),Oi.cross(pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Oi.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ts.subVectors(n,i),As.subVectors(r,i),ml.subVectors(t,i);let l=Ts.dot(ml),c=As.dot(ml);if(l<=0&&c<=0)return e.copy(i);gl.subVectors(t,n);let h=Ts.dot(gl),u=As.dot(gl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ts,o);xl.subVectors(t,r);let f=Ts.dot(xl),g=As.dot(xl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(As,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pu.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(pu,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ae.workingColorSpace){if(t=Gf(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ml(o,r,t+1/3),this.g=Ml(o,r,t),this.b=Ml(o,r,t-1/3)}return ae.toWorkingColorSpace(this,n),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=yd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ae.fromWorkingColorSpace(si.copy(this),t),Math.round(Ze(si.r*255,0,255))*65536+Math.round(Ze(si.g*255,0,255))*256+Math.round(Ze(si.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(si.copy(this),e);let i=si.r,n=si.g,r=si.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=ze){ae.fromWorkingColorSpace(si.copy(this),t);let e=si.r,i=si.g,n=si.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(ao);let i=sl(zn.h,ao.h,e),n=sl(zn.s,ao.s,e),r=sl(zn.l,ao.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new it;it.NAMES=yd;var np=0,Wi=class extends Hn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Gr(),this.name="",this.blending=kn,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ir,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ir&&(i.blendDst=this.blendDst),this.blendEquation!==yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Lt=class extends Wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Se,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new I,lo=new wt,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gi(e,this.array),i=gi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=gi(e,this.array),i=gi(i,this.array),n=gi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=gi(e,this.array),i=gi(i,this.array),n=gi(n,this.array),r=gi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jh&&(t.usage=this.usage),t}};var ko=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bo=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Rt=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},sp=0,Ci=new Gt,bl=new Qe,Rs=new I,_i=new bn,Mr=new bn,$e=new I,Ht=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Bo:ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(_i.min,Mr.min),_i.expandByPoint($e),$e.addVectors(_i.max,Mr.max),_i.expandByPoint($e)):(_i.expandByPoint(Mr.min),_i.expandByPoint(Mr.max))}_i.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),$e.add(Rs)),n=Math.max(n,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,d=new wt,f=new wt,g=new wt,x=new I,m=new I;function p(A,b,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[A].add(x),a[b].add(x),a[M].add(x),l[A].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let M=_[A],L=M.start,N=M.count;for(let z=L,B=L+N;z<B;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new I,y=new I,R=new I,E=new I;function S(A){R.fromBufferAttribute(n,A),E.copy(R);let b=a[A];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(E,b);let L=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,L)}for(let A=0,b=_.length;A<b;++A){let M=_[A],L=M.start,N=M.count;for(let z=L,B=L+N;z<B;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Gt,jn=new Vs,co=new wn,gu=new I,ho=new I,uo=new I,fo=new I,wl=new I,po=new I,xu=new I,mo=new I,lt=class extends Qe{constructor(t=new Ht,e=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wl.fromBufferAttribute(u,t),o?po.addScaledVector(wl,h):po.addScaledVector(wl.sub(e),h))}e.add(po)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(co.containsPoint(jn.origin)===!1&&(jn.intersectSphere(co,gu)===null||jn.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),jn.copy(t.ray).applyMatrix4(mu),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=v;y<R;y+=3){let E=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);n=go(this,p,t,i,c,h,u,E,S,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);n=go(this,o,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=v;y<R;y+=3){let E=y,S=y+1,A=y+2;n=go(this,p,t,i,c,h,u,E,S,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;n=go(this,o,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function rp(s,t,e,i,n,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===On,a),l===null)return null;mo.copy(a),mo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:s}}function go(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ho),s.getVertexPosition(l,uo),s.getVertexPosition(c,fo);let h=rp(s,t,e,i,ho,uo,fo,xu);if(h){let u=new I;ns.getBarycoord(xu,ho,uo,fo,u),n&&(h.uv=ns.getInterpolatedAttribute(n,a,l,c,u,new wt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};ns.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var Te=class s extends Ht{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function g(x,m,p,_,v,y,R,E,S,A,b){let M=y/S,L=R/A,N=y/2,z=R/2,B=E/2,q=S+1,V=A+1,j=0,H=0,ht=new I;for(let dt=0;dt<V;dt++){let _t=dt*L-z;for(let xt=0;xt<q;xt++){let yt=xt*M-N;ht[x]=yt*_,ht[m]=_t*v,ht[p]=B,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[p]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(xt/S),u.push(1-dt/A),j+=1}}for(let dt=0;dt<A;dt++)for(let _t=0;_t<S;_t++){let xt=d+_t+q*dt,yt=d+_t+q*(dt+1),K=d+(_t+1)+q*(dt+1),mt=d+(_t+1)+q*dt;l.push(xt,yt,mt),l.push(yt,K,mt),H+=6}a.addGroup(f,H,b),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=Gs(s[e]);for(let n in i)t[n]=i[n]}return t}function op(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Wn={clone:Gs,merge:li},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Oo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new I,yu=new wt,vu=new wt,ri=class extends Oo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,yu,vu),e.subVectors(vu,yu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,Sc=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ri(Cs,Ps,t,e);n.layers=this.layers,this.add(n);let r=new ri(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let o=new ri(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let a=new ri(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let l=new ri(Cs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new ri(Cs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_n)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ho=class extends xi{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tc=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ho(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Te(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:en});r.uniforms.tEquirect.value=e;let o=new lt(n,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Pi),new Sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},El=new I,cp=new I,hp=new Yt,xn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=El.subVectors(i,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(El),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hp.getNormalMatrix(t),n=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new wn,xo=new I,Ur=class{constructor(t=new xn,e=new xn,i=new xn,n=new xn,r=new xn,o=new xn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_n){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],_=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-r,d-c,m-f,y-p).normalize(),i[1].setComponents(l+r,d+c,m+f,y+p).normalize(),i[2].setComponents(l+o,d+h,m+g,y+_).normalize(),i[3].setComponents(l-o,d-h,m-g,y-_).normalize(),i[4].setComponents(l-a,d-u,m-x,y-v).normalize(),e===_n)i[5].setComponents(l+a,d+u,m+x,y+v).normalize();else if(e===Uo)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(xo.x=n.normal.x>0?t.max.x:t.min.x,xo.y=n.normal.y>0?t.max.y:t.min.y,xo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _d(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function up(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Je=class s extends Ht{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),R=_+1+c*(p+1),E=_+1+c*p;f.push(v,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,hm=`struct PhysicalMaterial {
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
}`,um=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,k0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:dp,alphahash_pars_fragment:fp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:xp,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:Mp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Sp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Ip,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Up,common:zp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:kp,displacementmap_vertex:Bp,emissivemap_fragment:Op,emissivemap_pars_fragment:Hp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:Yp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:sm,envmap_vertex:$p,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:Kp,fog_pars_fragment:jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:im,lights_pars_begin:nm,lights_toon_fragment:rm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:dm,lights_fragment_end:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:_m,map_particle_pars_fragment:Mm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Sm,morphnormal_vertex:Tm,morphtarget_pars_vertex:Am,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Im,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:km,opaque_fragment:Bm,packing:Om,premultiplied_alpha_fragment:Hm,project_vertex:Vm,dithering_fragment:Gm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:$m,shadowmap_vertex:Zm,shadowmask_pars_fragment:Jm,skinbase_vertex:Km,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:i0,tonemapping_fragment:n0,tonemapping_pars_fragment:s0,transmission_fragment:r0,transmission_pars_fragment:o0,uv_pars_fragment:a0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:x0,depth_frag:y0,distanceRGBA_vert:v0,distanceRGBA_frag:_0,equirect_vert:M0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:S0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:z0,meshphysical_frag:N0,meshtoon_vert:F0,meshtoon_frag:k0,points_vert:B0,points_frag:O0,shadow_vert:H0,shadow_frag:V0,sprite_vert:G0,sprite_frag:W0},St={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Qi={basic:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:li([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:li([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new it(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:li([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:li([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:li([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:li([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:li([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:li([St.lights,St.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Qi.physical={uniforms:li([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var yo={r:0,b:0,g:0},ts=new Se,X0=new Gt;function Y0(s,t,e,i,n,r,o){let a=new it(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=g(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===sa)?(h===void 0&&(h=new lt(new Te(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Gs(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(ts)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new lt(new Je(2,2),new Ae({name:"BackgroundMaterial",uniforms:Gs(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(yo,vd(s)),i.buffers.color.setClear(yo.r,yo.g,yo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m}}function q0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(M,L,N,z,B){let q=!1,V=u(z,N,L);r!==V&&(r=V,c(r.object)),q=f(M,z,N,B),q&&g(M,z,N,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,L,N,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,N){let z=N.wireframe===!0,B=i[M.id];B===void 0&&(B={},i[M.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let V=q[z];return V===void 0&&(V=d(l()),q[z]=V),V}function d(M){let L=[],N=[],z=[];for(let B=0;B<e;B++)L[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,L,N,z){let B=r.attributes,q=L.attributes,V=0,j=N.getAttributes();for(let H in j)if(j[H].location>=0){let dt=B[H],_t=q[H];if(_t===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(M,L,N,z){let B={},q=L.attributes,V=0,j=N.getAttributes();for(let H in j)if(j[H].location>=0){let dt=q[H];dt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),B[H]=_t,V++}r.attributes=B,r.attributesNum=V,r.index=z}function x(){let M=r.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let N=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;N[M]=1,z[M]===0&&(s.enableVertexAttribArray(M),z[M]=1),B[M]!==L&&(s.vertexAttribDivisor(M,L),B[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let N=0,z=L.length;N<z;N++)L[N]!==M[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function v(M,L,N,z,B,q,V){V===!0?s.vertexAttribIPointer(M,L,N,B,q):s.vertexAttribPointer(M,L,N,z,B,q)}function y(M,L,N,z){x();let B=z.attributes,q=N.getAttributes(),V=L.defaultAttributeValues;for(let j in q){let H=q[j];if(H.location>=0){let ht=B[j];if(ht===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let dt=ht.normalized,_t=ht.itemSize,xt=t.get(ht);if(xt===void 0)continue;let yt=xt.buffer,K=xt.type,mt=xt.bytesPerElement,Pt=K===s.INT||K===s.UNSIGNED_INT||ht.gpuType===ph;if(ht.isInterleavedBufferAttribute){let gt=ht.data,It=gt.stride,Vt=ht.offset;if(gt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<H.locationSize;Xt++)p(H.location+Xt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Xt=0;Xt<H.locationSize;Xt++)m(H.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let Xt=0;Xt<H.locationSize;Xt++)v(H.location+Xt,_t/H.locationSize,K,dt,It*mt,(Vt+_t/H.locationSize*Xt)*mt,Pt)}else{if(ht.isInstancedBufferAttribute){for(let gt=0;gt<H.locationSize;gt++)p(H.location+gt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let gt=0;gt<H.locationSize;gt++)m(H.location+gt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let gt=0;gt<H.locationSize;gt++)v(H.location+gt,_t/H.locationSize,K,dt,_t*mt,_t/H.locationSize*gt*mt,Pt)}}else if(V!==void 0){let dt=V[j];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(H.location,dt);break;case 3:s.vertexAttrib3fv(H.location,dt);break;case 4:s.vertexAttrib4fv(H.location,dt);break;default:s.vertexAttrib1fv(H.location,dt)}}}}_()}function R(){A();for(let M in i){let L=i[M];for(let N in L){let z=L[N];for(let B in z)h(z[B].object),delete z[B];delete L[N]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let N in L){let z=L[N];for(let B in z)h(z[B].object),delete z[B];delete L[N]}delete i[M.id]}function S(M){for(let L in i){let N=i[L];if(N[M.id]===void 0)continue;let z=N[M.id];for(let B in z)h(z[B].object),delete z[B];delete N[M.id]}}function A(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function $0(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(S){return!(S!==Hi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Gi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==tn&&!A)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function J0(s){let t=this,e=null,i=0,n=!1,r=!1,o=new xn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,f);for(let R=0;R!==v;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function K0(s){let t=new WeakMap;function e(o,a){return a===Xl?o.mapping=ks:a===Yl&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===Yl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Tc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ws=class extends Oo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,_u=[.125,.215,.35,.446,.526,.582],ss=20,Sl=new Ws,Mu=new it,Tl=null,Al=0,Rl=0,Cl=!1,is=(1+Math.sqrt(5))/2,Is=1/is,bu=[new I(-is,Is,0),new I(is,Is,0),new I(-Is,0,is),new I(Is,0,is),new I(0,is,-Is),new I(0,is,Is),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tl,Al,Rl),this._renderer.xr.enabled=Cl,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:bi,format:Hi,colorSpace:js,depthBuffer:!1},n=wu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(r)),this._blurMaterial=Q0(r,t,e)}return n}_compileMaterial(t){let e=new lt(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,n){let a=new ri(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Bn,h.autoClear=!1;let f=new Lt({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new lt(new Te,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Mu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;vo(n,_*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ks||t.mapping===Bs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(n-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new lt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let p=[],_=0;for(let S=0;S<ss;++S){let A=S/x,b=Math.exp(-A*A/2);p.push(b),S===0?_+=b:S<m&&(_+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[n],R=3*y*(n>v-Ds?n-v+Ds:0),E=4*(this._cubeSize-y);vo(e,R,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Sl)}};function j0(s){let t=[],e=[],i=[],n=s,r=s-Ds+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Ds?l=_u[o-s+Ds-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,A=E>2?0:-1,b=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(b,x*g*E),v.set(d,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let R=new Ht;R.setAttribute("position",new ye(_,x)),R.setAttribute("uv",new ye(v,m)),R.setAttribute("faceIndex",new ye(y,p)),t.push(R),n>Ds&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wu(s,t,e){let i=new je(s,t,e);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Q0(s,t,e){let i=new Float32Array(ss),n=new I(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:_h(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Eu(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Su(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function tg(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xl||l===Yl,h=l===ks||l===Bs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Xs(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Xs(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function eg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ig(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let R=_[v+0],E=_[v+1],S=_[v+2];d.push(R,E,E,S,S,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let R=v+0,E=v+1,S=v+2;d.push(R,E,E,S,S,R)}}else return;let m=new(xd(d)?Bo:ko)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ng(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function rg(s,t,e){let i=new WeakMap,n=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*R*4*u),S=new Fo(E,y,R,u);S.type=tn,S.needsUpdate=!0;let A=v*4;for(let M=0;M<u;M++){let L=m[M],N=p[M],z=_[M],B=y*R*4*M;for(let q=0;q<L.count;q++){let V=q*A;f===!0&&(n.fromBufferAttribute(L,q),E[B+V+0]=n.x,E[B+V+1]=n.y,E[B+V+2]=n.z,E[B+V+3]=0),g===!0&&(n.fromBufferAttribute(N,q),E[B+V+4]=n.x,E[B+V+5]=n.y,E[B+V+6]=n.z,E[B+V+7]=0),x===!0&&(n.fromBufferAttribute(z,q),E[B+V+8]=n.x,E[B+V+9]=n.y,E[B+V+10]=n.z,E[B+V+11]=z.itemSize===4?n.w:1)}}d={count:u,texture:S,size:new wt(y,R)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function og(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Vo=class extends xi{constructor(t,e,i,n,r,o,a,l,c,h=Us){if(h!==Us&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Us&&(i=os),i===void 0&&h===Hs&&(i=Os),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new xi,Tu=new Vo(1,1),bd=new Fo,wd=new Ec,Ed=new Ho,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Qs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Au[n];if(r===void 0&&(r=new Float32Array(n),Au[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function aa(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ag(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function ug(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Iu.set(i),s.uniformMatrix2fv(this.addr,!1,Iu),qe(e,i)}}function dg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Pu.set(i),s.uniformMatrix3fv(this.addr,!1,Pu),qe(e,i)}}function fg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Cu.set(i),s.uniformMatrix4fv(this.addr,!1,Cu),qe(e,i)}}function pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function bg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Tu.compareFunction=gd,r=Tu):r=Md,e.setTexture2D(t||r,n)}function wg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||wd,n)}function Eg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ed,n)}function Sg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||bd,n)}function Tg(s){switch(s){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return vg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Ag(s,t){s.uniform1fv(this.addr,t)}function Rg(s,t){let e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Cg(s,t){let e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Pg(s,t){let e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Ig(s,t){let e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lg(s,t){let e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dg(s,t){let e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ug(s,t){s.uniform1iv(this.addr,t)}function zg(s,t){s.uniform2iv(this.addr,t)}function Ng(s,t){s.uniform3iv(this.addr,t)}function Fg(s,t){s.uniform4iv(this.addr,t)}function kg(s,t){s.uniform1uiv(this.addr,t)}function Bg(s,t){s.uniform2uiv(this.addr,t)}function Og(s,t){s.uniform3uiv(this.addr,t)}function Hg(s,t){s.uniform4uiv(this.addr,t)}function Vg(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Md,r[o])}function Gg(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||wd,r[o])}function Wg(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Ed,r[o])}function Xg(s,t,e){let i=this.cache,n=t.length,r=aa(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||bd,r[o])}function Yg(s){switch(s){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return zg;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return Bg;case 36295:return Og;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}},Rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function qg(s,t,e){let i=s.name,n=i.length;for(Pl.lastIndex=0;;){let r=Pl.exec(i),o=Pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Lu(e,c===void 0?new Ac(a,s,t):new Rc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Cc(a),Lu(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);qg(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Du(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var $g=37297,Zg=0;function Jg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Uu=new Yt;function Kg(s){ae._getMatrix(Uu,ae.workingColorSpace,s);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Jg(s.getShaderSource(t),o)}else return n}function jg(s,t){let e=Kg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qg(s,t){let e;switch(t){case ch:e="Linear";break;case hh:e="Reinhard";break;case uh:e="Cineon";break;case Hr:e="ACESFilmic";break;case dh:e="AgX";break;case fh:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new I;function tx(){ae.getLuminanceCoefficients(_o);let s=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function ix(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ar(s){return s!==""}function Nu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(s){return s.replace(sx,ox)}var rx=new Map;function ox(s,t){let e=Kt[t];if(e===void 0){let i=rx.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pc(e)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(s){return s.replace(ax,lx)}function lx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function cx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function hx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Bs:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ux(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function dx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case na:t="ENVMAP_BLENDING_MULTIPLY";break;case Cf:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function fx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function px(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=cx(e),c=hx(e),h=ux(e),u=dx(e),d=fx(e),f=ex(e),g=ix(r),x=n.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=Pc(o),o=Nu(o,e),o=Fu(o,e),a=Pc(a),a=Nu(a,e),a=Fu(a,e),o=ku(o),a=ku(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,R=Du(n,n.VERTEX_SHADER,v),E=Du(n,n.FRAGMENT_SHADER,y);n.attachShader(x,R),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function S(L){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(x).trim(),z=n.getShaderInfoLog(R).trim(),B=n.getShaderInfoLog(E).trim(),q=!0,V=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,R,E);else{let j=zu(n,R,"vertex"),H=zu(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+j+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||B==="")&&(V=!1);V&&(L.diagnostics={runnable:q,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:B,prefix:p}})}n.deleteShader(R),n.deleteShader(E),A=new Ns(n,x),b=nx(n,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,$g)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var mx=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lc(t),e.set(t,i)),i}},Lc=class{constructor(t){this.id=mx++,this.code=t,this.usedTimes=0}};function gx(s,t,e,i,n,r,o){let a=new Dr,l=new Ic,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,N,z){let B=N.fog,q=z.geometry,V=b.isMeshStandardMaterial?N.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),H=j&&j.mapping===sa?j.image.height:null,ht=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=dt!==void 0?dt.length:0,xt=0;q.morphAttributes.position!==void 0&&(xt=1),q.morphAttributes.normal!==void 0&&(xt=2),q.morphAttributes.color!==void 0&&(xt=3);let yt,K,mt,Pt;if(ht){let ve=Qi[ht];yt=ve.vertexShader,K=ve.fragmentShader}else yt=b.vertexShader,K=b.fragmentShader,l.update(b),mt=l.getVertexShaderID(b),Pt=l.getFragmentShaderID(b);let gt=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),Vt=z.isInstancedMesh===!0,Xt=z.isBatchedMesh===!0,pe=!!b.map,oe=!!b.matcap,Ce=!!j,O=!!b.aoMap,pi=!!b.lightMap,Qt=!!b.bumpMap,ee=!!b.normalMap,Ot=!!b.displacementMap,_e=!!b.emissiveMap,P=!!b.metalnessMap,T=!!b.roughnessMap,w=b.anisotropy>0,D=b.clearcoat>0,W=b.dispersion>0,Y=b.iridescence>0,X=b.sheen>0,ut=b.transmission>0,Q=w&&!!b.anisotropyMap,ot=D&&!!b.clearcoatMap,Ct=D&&!!b.clearcoatNormalMap,nt=D&&!!b.clearcoatRoughnessMap,at=Y&&!!b.iridescenceMap,ft=Y&&!!b.iridescenceThicknessMap,rt=X&&!!b.sheenColorMap,et=X&&!!b.sheenRoughnessMap,zt=!!b.specularMap,Ut=!!b.specularColorMap,J=!!b.specularIntensityMap,U=ut&&!!b.transmissionMap,st=ut&&!!b.thicknessMap,G=!!b.gradientMap,tt=!!b.alphaMap,Mt=b.alphaTest>0,Tt=!!b.alphaHash,$t=!!b.extensions,Fe=Bn;b.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Fe=s.toneMapping);let ii={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:yt,fragmentShader:K,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:Pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&z._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&z.instanceColor!==null,instancingMorph:Vt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:js,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:oe,envMap:Ce,envMapMode:Ce&&j.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:pi,bumpMap:Qt,normalMap:ee,displacementMap:d&&Ot,emissiveMap:_e,normalMapObjectSpace:ee&&b.normalMapType===zf,normalMapTangentSpace:ee&&b.normalMapType===ra,metalnessMap:P,roughnessMap:T,anisotropy:w,anisotropyMap:Q,clearcoat:D,clearcoatMap:ot,clearcoatNormalMap:Ct,clearcoatRoughnessMap:nt,dispersion:W,iridescence:Y,iridescenceMap:at,iridescenceThicknessMap:ft,sheen:X,sheenColorMap:rt,sheenRoughnessMap:et,specularMap:zt,specularColorMap:Ut,specularIntensityMap:J,transmission:ut,transmissionMap:U,thicknessMap:st,gradientMap:G,opaque:b.transparent===!1&&b.blending===kn&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:Tt,combine:b.combine,mapUv:pe&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:pi&&x(b.lightMap.channel),bumpMapUv:Qt&&x(b.bumpMap.channel),normalMapUv:ee&&x(b.normalMap.channel),displacementMapUv:Ot&&x(b.displacementMap.channel),emissiveMapUv:_e&&x(b.emissiveMap.channel),metalnessMapUv:P&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:Q&&x(b.anisotropyMap.channel),clearcoatMapUv:ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(b.sheenRoughnessMap.channel),specularMapUv:zt&&x(b.specularMap.channel),specularColorMapUv:Ut&&x(b.specularColorMap.channel),specularIntensityMapUv:J&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:st&&x(b.thicknessMap.channel),alphaMapUv:tt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ee||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(pe||tt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ie,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ii.vertexUv1s=c.has(1),ii.vertexUv2s=c.has(2),ii.vertexUv3s=c.has(3),c.clear(),ii}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],L;if(M){let N=Qi[M];L=Wn.clone(N.uniforms)}else L=b.uniforms;return L}function R(b,M){let L;for(let N=0,z=h.length;N<z;N++){let B=h[N];if(B.cacheKey===M){L=B,++L.usedTimes;break}}return L===void 0&&(L=new px(s,M,b,r),h.push(L)),L}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:A}}function xx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ou(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||yx),i.length>1&&i.sort(d||Ou),n.length>1&&n.sort(d||Ou)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function vx(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Hu,s.set(i,[o])):n>=r.length?(o=new Hu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new it};break;case"SpotLight":e={position:new I,direction:new I,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bx=0;function wx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ex(s){let t=new _x,e=Mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,R=0,E=0,S=0;c.sort(wx);for(let b=0,M=c.length;b<M;b++){let L=c[b],N=L.color,z=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*z,u+=N.g*z,d+=N.b*z;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],z);S++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,H=e.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=L.shadow.matrix,_++}i.directional[f]=V,f++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(N).multiplyScalar(z),V.distance=B,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;let j=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,j.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=j.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=q,y++}x++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(N).multiplyScalar(z),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=V,m++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let j=L.shadow,H=e.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(z),V.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=S,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=S,i.version=bx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Vu(s){let t=new Ex(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sx(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Vu(s),t.set(n,[a])):r>=o.length?(a=new Vu(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Dc=class extends Wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`;function Rx(s,t,e){let i=new Ur,n=new wt,r=new wt,o=new Me,a=new Dc({depthPacking:Uf}),l=new Uc,c={},h=e.maxTextureSize,u={[On]:Xe,[Xe]:On,[ie]:ie},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let p=this.type;this.render=function(E,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(en),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==gn&&this.type===gn,B=p===gn&&this.type!==gn;for(let q=0,V=E.length;q<V;q++){let j=E[q],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let ht=H.getFrameExtents();if(n.multiply(ht),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ht.x),n.x=r.x*ht.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ht.y),n.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||z===!0||B===!0){let _t=this.type!==gn?{minFilter:Mi,magFilter:Mi}:{};H.map!==null&&H.map.dispose(),H.map=new je(n.x,n.y,_t),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let dt=H.getViewportCount();for(let _t=0;_t<dt;_t++){let xt=H.getViewport(_t);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),N.viewport(o),H.updateMatrices(j,_t),i=H.getFrustum(),y(S,A,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===gn&&_(H,A),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,L)};function _(E,S){let A=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new je(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(S,null,A,f,x,null)}function v(E,S,A,b){let M=null,L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=A.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=M.uuid,z=S.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let q=B[z];q===void 0&&(q=M.clone(),B[z]=q,S.addEventListener("dispose",R)),M=q}if(M.visible=S.visible,M.wireframe=S.wireframe,b===gn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=A}return M}function y(E,S,A,b,M){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===gn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let z=t.update(E),B=E.material;if(Array.isArray(B)){let q=z.groups;for(let V=0,j=q.length;V<j;V++){let H=q[V],ht=B[H.materialIndex];if(ht&&ht.visible){let dt=v(E,ht,b,M);E.onBeforeShadow(s,E,S,A,z,dt,H),s.renderBufferDirect(A,null,z,dt,E,H),E.onAfterShadow(s,E,S,A,z,dt,H)}}}else if(B.visible){let q=v(E,B,b,M);E.onBeforeShadow(s,E,S,A,z,q,null),s.renderBufferDirect(A,null,z,q,E,null),E.onAfterShadow(s,E,S,A,z,q,null)}}let N=E.children;for(let z=0,B=N.length;z<B;z++)y(N[z],S,A,b,M)}function R(E){E.target.removeEventListener("dispose",R);for(let A in c){let b=c[A],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Cx={[kl]:Bl,[Ol]:Gl,[Hl]:Wl,[Fs]:Vl,[Bl]:kl,[Gl]:Ol,[Wl]:Hl,[Vl]:Fs};function Px(s,t){function e(){let U=!1,st=new Me,G=null,tt=new Me(0,0,0,0);return{setMask:function(Mt){G!==Mt&&!U&&(s.colorMask(Mt,Mt,Mt,Mt),G=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,Tt,$t,Fe,ii){ii===!0&&(Mt*=Fe,Tt*=Fe,$t*=Fe),st.set(Mt,Tt,$t,Fe),tt.equals(st)===!1&&(s.clearColor(Mt,Tt,$t,Fe),tt.copy(st))},reset:function(){U=!1,G=null,tt.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,G=null,tt=null,Mt=null;return{setReversed:function(Tt){if(st!==Tt){let $t=t.get("EXT_clip_control");st?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Fe=Mt;Mt=null,this.setClear(Fe)}st=Tt},getReversed:function(){return st},setTest:function(Tt){Tt?gt(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(Tt){G!==Tt&&!U&&(s.depthMask(Tt),G=Tt)},setFunc:function(Tt){if(st&&(Tt=Cx[Tt]),tt!==Tt){switch(Tt){case kl:s.depthFunc(s.NEVER);break;case Bl:s.depthFunc(s.ALWAYS);break;case Ol:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case Hl:s.depthFunc(s.EQUAL);break;case Vl:s.depthFunc(s.GEQUAL);break;case Gl:s.depthFunc(s.GREATER);break;case Wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){Mt!==Tt&&(st&&(Tt=1-Tt),s.clearDepth(Tt),Mt=Tt)},reset:function(){U=!1,G=null,tt=null,Mt=null,st=!1}}}function n(){let U=!1,st=null,G=null,tt=null,Mt=null,Tt=null,$t=null,Fe=null,ii=null;return{setTest:function(ve){U||(ve?gt(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ve){st!==ve&&!U&&(s.stencilMask(ve),st=ve)},setFunc:function(ve,Ni,cn){(G!==ve||tt!==Ni||Mt!==cn)&&(s.stencilFunc(ve,Ni,cn),G=ve,tt=Ni,Mt=cn)},setOp:function(ve,Ni,cn){(Tt!==ve||$t!==Ni||Fe!==cn)&&(s.stencilOp(ve,Ni,cn),Tt=ve,$t=Ni,Fe=cn)},setLocked:function(ve){U=ve},setClear:function(ve){ii!==ve&&(s.clearStencil(ve),ii=ve)},reset:function(){U=!1,st=null,G=null,tt=null,Mt=null,Tt=null,$t=null,Fe=null,ii=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,R=null,E=null,S=new it(0,0,0),A=0,b=!1,M=null,L=null,N=null,z=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let ht=null,dt={},_t=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),yt=new Me().fromArray(_t),K=new Me().fromArray(xt);function mt(U,st,G,tt){let Mt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(U,Tt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<G;$t++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(st+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return Tt}let Pt={};Pt[s.TEXTURE_2D]=mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(s.DEPTH_TEST),o.setFunc(Fs),Qt(!1),ee(Xh),gt(s.CULL_FACE),O(en);function gt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function It(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Vt(U,st){return u[U]!==st?(s.bindFramebuffer(U,st),u[U]=st,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=st),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Xt(U,st){let G=f,tt=!1;if(U){G=d.get(st),G===void 0&&(G=[],d.set(st,G));let Mt=U.textures;if(G.length!==Mt.length||G[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,$t=Mt.length;Tt<$t;Tt++)G[Tt]=s.COLOR_ATTACHMENT0+Tt;G.length=Mt.length,tt=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,tt=!0);tt&&s.drawBuffers(G)}function pe(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let oe={[yn]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[pf]:s.FUNC_REVERSE_SUBTRACT};oe[mf]=s.MIN,oe[gf]=s.MAX;let Ce={[xf]:s.ZERO,[lh]:s.ONE,[yf]:s.SRC_COLOR,[Fl]:s.SRC_ALPHA,[Ef]:s.SRC_ALPHA_SATURATE,[bf]:s.DST_COLOR,[_f]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[Ir]:s.ONE_MINUS_SRC_ALPHA,[wf]:s.ONE_MINUS_DST_COLOR,[Mf]:s.ONE_MINUS_DST_ALPHA,[Sf]:s.CONSTANT_COLOR,[Tf]:s.ONE_MINUS_CONSTANT_COLOR,[Af]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function O(U,st,G,tt,Mt,Tt,$t,Fe,ii,ve){if(U===en){x===!0&&(It(s.BLEND),x=!1);return}if(x===!1&&(gt(s.BLEND),x=!0),U!==ah){if(U!==m||ve!==b){if((p!==yn||y!==yn)&&(s.blendEquation(s.FUNC_ADD),p=yn,y=yn),ve)switch(U){case kn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case le:s.blendFunc(s.ONE,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case le:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,R=null,E=null,S.set(0,0,0),A=0,m=U,b=ve}return}Mt=Mt||st,Tt=Tt||G,$t=$t||tt,(st!==p||Mt!==y)&&(s.blendEquationSeparate(oe[st],oe[Mt]),p=st,y=Mt),(G!==_||tt!==v||Tt!==R||$t!==E)&&(s.blendFuncSeparate(Ce[G],Ce[tt],Ce[Tt],Ce[$t]),_=G,v=tt,R=Tt,E=$t),(Fe.equals(S)===!1||ii!==A)&&(s.blendColor(Fe.r,Fe.g,Fe.b,ii),S.copy(Fe),A=ii),m=U,b=!1}function pi(U,st){U.side===ie?It(s.CULL_FACE):gt(s.CULL_FACE);let G=U.side===Xe;st&&(G=!G),Qt(G),U.blending===kn&&U.transparent===!1?O(en):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function ee(U){U!==uf?(gt(s.CULL_FACE),U!==L&&(U===Xh?s.cullFace(s.BACK):U===df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),L=U}function Ot(U){U!==N&&(V&&s.lineWidth(U),N=U)}function _e(U,st,G){U?(gt(s.POLYGON_OFFSET_FILL),(z!==st||B!==G)&&(s.polygonOffset(st,G),z=st,B=G)):It(s.POLYGON_OFFSET_FILL)}function P(U){U?gt(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function T(U){U===void 0&&(U=s.TEXTURE0+q-1),ht!==U&&(s.activeTexture(U),ht=U)}function w(U,st,G){G===void 0&&(ht===null?G=s.TEXTURE0+q-1:G=ht);let tt=dt[G];tt===void 0&&(tt={type:void 0,texture:void 0},dt[G]=tt),(tt.type!==U||tt.texture!==st)&&(ht!==G&&(s.activeTexture(G),ht=G),s.bindTexture(U,st||Pt[U]),tt.type=U,tt.texture=st)}function D(){let U=dt[ht];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function W(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(U){yt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function et(U){K.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function zt(U,st){let G=c.get(st);G===void 0&&(G=new WeakMap,c.set(st,G));let tt=G.get(U);tt===void 0&&(tt=s.getUniformBlockIndex(st,U.name),G.set(U,tt))}function Ut(U,st){let tt=c.get(st).get(U);l.get(st)!==tt&&(s.uniformBlockBinding(st,tt,U.__bindingPointIndex),l.set(st,tt))}function J(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,dt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,R=null,E=null,S=new it(0,0,0),A=0,b=!1,M=null,L=null,N=null,z=null,B=null,yt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:It,bindFramebuffer:Vt,drawBuffers:Xt,useProgram:pe,setBlending:O,setMaterial:pi,setFlipSided:Qt,setCullFace:ee,setLineWidth:Ot,setPolygonOffset:_e,setScissorTest:P,activeTexture:T,bindTexture:w,unbindTexture:D,compressedTexImage2D:W,compressedTexImage3D:Y,texImage2D:at,texImage3D:ft,updateUBOMapping:zt,uniformBlockBinding:Ut,texStorage2D:Ct,texStorage3D:nt,texSubImage2D:X,texSubImage3D:ut,compressedTexSubImage2D:Q,compressedTexSubImage3D:ot,scissor:rt,viewport:et,reset:J}}function Gu(s,t,e,i){let n=Ix(i);switch(e){case hd:return s*t;case dd:return s*t;case fd:return s*t*2;case Vr:return s*t/n.components*n.byteLength;case xh:return s*t/n.components*n.byteLength;case pd:return s*t*2/n.components*n.byteLength;case yh:return s*t*2/n.components*n.byteLength;case ud:return s*t*3/n.components*n.byteLength;case Hi:return s*t*4/n.components*n.byteLength;case vh:return s*t*4/n.components*n.byteLength;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(s,16)*Math.max(t,8)/4;case $l:case Jl:return Math.max(s,8)*Math.max(t,8)/2;case jl:case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Lo:case mc:case gc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case md:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yc:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ix(s){switch(s){case Gi:case ad:return{byteLength:1,components:1};case Lr:case ld:case bi:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case os:case ph:case tn:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Lx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return f?new OffscreenCanvas(T,w):zo("canvas")}function x(T,w,D){let W=1,Y=P(T);if((Y.width>D||Y.height>D)&&(W=D/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(W*Y.width),ut=Math.floor(W*Y.height);u===void 0&&(u=g(X,ut));let Q=w?g(X,ut):u;return Q.width=X,Q.height=ut,Q.getContext("2d").drawImage(T,0,0,X,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+X+"x"+ut+")."),Q}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(T,w,D,W,Y=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=w;if(w===s.RED&&(D===s.FLOAT&&(X=s.R32F),D===s.HALF_FLOAT&&(X=s.R16F),D===s.UNSIGNED_BYTE&&(X=s.R8)),w===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.R8UI),D===s.UNSIGNED_SHORT&&(X=s.R16UI),D===s.UNSIGNED_INT&&(X=s.R32UI),D===s.BYTE&&(X=s.R8I),D===s.SHORT&&(X=s.R16I),D===s.INT&&(X=s.R32I)),w===s.RG&&(D===s.FLOAT&&(X=s.RG32F),D===s.HALF_FLOAT&&(X=s.RG16F),D===s.UNSIGNED_BYTE&&(X=s.RG8)),w===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RG8UI),D===s.UNSIGNED_SHORT&&(X=s.RG16UI),D===s.UNSIGNED_INT&&(X=s.RG32UI),D===s.BYTE&&(X=s.RG8I),D===s.SHORT&&(X=s.RG16I),D===s.INT&&(X=s.RG32I)),w===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RGB8UI),D===s.UNSIGNED_SHORT&&(X=s.RGB16UI),D===s.UNSIGNED_INT&&(X=s.RGB32UI),D===s.BYTE&&(X=s.RGB8I),D===s.SHORT&&(X=s.RGB16I),D===s.INT&&(X=s.RGB32I)),w===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),D===s.UNSIGNED_INT&&(X=s.RGBA32UI),D===s.BYTE&&(X=s.RGBA8I),D===s.SHORT&&(X=s.RGBA16I),D===s.INT&&(X=s.RGBA32I)),w===s.RGB&&D===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),w===s.RGBA){let ut=Y?oa:ae.getTransfer(W);D===s.FLOAT&&(X=s.RGBA32F),D===s.HALF_FLOAT&&(X=s.RGBA16F),D===s.UNSIGNED_BYTE&&(X=ut===xe?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(T,w){let D;return T?w===null||w===os||w===Os?D=s.DEPTH24_STENCIL8:w===tn?D=s.DEPTH32F_STENCIL8:w===Lr&&(D=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===Os?D=s.DEPTH_COMPONENT24:w===tn?D=s.DEPTH_COMPONENT32F:w===Lr&&(D=s.DEPTH_COMPONENT16),D}function R(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Mi&&T.minFilter!==Pi?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){let w=T.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function S(T){let w=T.target;w.removeEventListener("dispose",S),M(w)}function A(T){let w=i.get(T);if(w.__webglInit===void 0)return;let D=T.source,W=d.get(D);if(W){let Y=W[w.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(T),Object.keys(W).length===0&&d.delete(D)}i.remove(T)}function b(T){let w=i.get(T);s.deleteTexture(w.__webglTexture);let D=T.source,W=d.get(D);delete W[w.__cacheKey],o.memory.textures--}function M(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let Y=0;Y<w.__webglFramebuffer[W].length;Y++)s.deleteFramebuffer(w.__webglFramebuffer[W][Y]);else s.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)s.deleteFramebuffer(w.__webglFramebuffer[W]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let D=T.textures;for(let W=0,Y=D.length;W<Y;W++){let X=i.get(D[W]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(D[W])}i.remove(T)}let L=0;function N(){L=0}function z(){let T=L;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),L+=1,T}function B(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function q(T,w){let D=i.get(T);if(T.isVideoTexture&&Ot(T),T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(D,T,w);return}}e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+w)}function V(T,w){let D=i.get(T);if(T.version>0&&D.__version!==T.version){K(D,T,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+w)}function j(T,w){let D=i.get(T);if(T.version>0&&D.__version!==T.version){K(D,T,w);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+w)}function H(T,w){let D=i.get(T);if(T.version>0&&D.__version!==T.version){mt(D,T,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+w)}let ht={[Vi]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[ql]:s.MIRRORED_REPEAT},dt={[Mi]:s.NEAREST,[Lf]:s.NEAREST_MIPMAP_NEAREST,[Qr]:s.NEAREST_MIPMAP_LINEAR,[Pi]:s.LINEAR,[el]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},_t={[Nf]:s.NEVER,[Vf]:s.ALWAYS,[Ff]:s.LESS,[gd]:s.LEQUAL,[kf]:s.EQUAL,[Hf]:s.GEQUAL,[Bf]:s.GREATER,[Of]:s.NOTEQUAL};function xt(T,w){if(w.type===tn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pi||w.magFilter===el||w.magFilter===Qr||w.magFilter===rs||w.minFilter===Pi||w.minFilter===el||w.minFilter===Qr||w.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ht[w.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ht[w.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ht[w.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,dt[w.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mi||w.minFilter!==Qr&&w.minFilter!==rs||w.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function yt(T,w){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));let W=w.source,Y=d.get(W);Y===void 0&&(Y={},d.set(W,Y));let X=B(w);if(X!==T.__cacheKey){Y[X]===void 0&&(Y[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Y[X].usedTimes++;let ut=Y[T.__cacheKey];ut!==void 0&&(Y[T.__cacheKey].usedTimes--,ut.usedTimes===0&&b(w)),T.__cacheKey=X,T.__webglTexture=Y[X].texture}return D}function K(T,w,D){let W=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=s.TEXTURE_3D);let Y=yt(T,w),X=w.source;e.bindTexture(W,T.__webglTexture,s.TEXTURE0+D);let ut=i.get(X);if(X.version!==ut.__version||Y===!0){e.activeTexture(s.TEXTURE0+D);let Q=ae.getPrimaries(ae.workingColorSpace),ot=w.colorSpace===Fn?null:ae.getPrimaries(w.colorSpace),Ct=w.colorSpace===Fn||Q===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let nt=x(w.image,!1,n.maxTextureSize);nt=_e(w,nt);let at=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),rt=v(w.internalFormat,at,ft,w.colorSpace,w.isVideoTexture);xt(W,w);let et,zt=w.mipmaps,Ut=w.isVideoTexture!==!0,J=ut.__version===void 0||Y===!0,U=X.dataReady,st=R(w,nt);if(w.isDepthTexture)rt=y(w.format===Hs,w.type),J&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,rt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,rt,nt.width,nt.height,0,at,ft,null));else if(w.isDataTexture)if(zt.length>0){Ut&&J&&e.texStorage2D(s.TEXTURE_2D,st,rt,zt[0].width,zt[0].height);for(let G=0,tt=zt.length;G<tt;G++)et=zt[G],Ut?U&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,et.width,et.height,at,ft,et.data):e.texImage2D(s.TEXTURE_2D,G,rt,et.width,et.height,0,at,ft,et.data);w.generateMipmaps=!1}else Ut?(J&&e.texStorage2D(s.TEXTURE_2D,st,rt,nt.width,nt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,at,ft,nt.data)):e.texImage2D(s.TEXTURE_2D,0,rt,nt.width,nt.height,0,at,ft,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&J&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,rt,zt[0].width,zt[0].height,nt.depth);for(let G=0,tt=zt.length;G<tt;G++)if(et=zt[G],w.format!==Hi)if(at!==null)if(Ut){if(U)if(w.layerUpdates.size>0){let Mt=Gu(et.width,et.height,w.format,w.type);for(let Tt of w.layerUpdates){let $t=et.data.subarray(Tt*Mt/et.data.BYTES_PER_ELEMENT,(Tt+1)*Mt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,Tt,et.width,et.height,1,at,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,et.width,et.height,nt.depth,at,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,rt,et.width,et.height,nt.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,et.width,et.height,nt.depth,at,ft,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,rt,et.width,et.height,nt.depth,0,at,ft,et.data)}else{Ut&&J&&e.texStorage2D(s.TEXTURE_2D,st,rt,zt[0].width,zt[0].height);for(let G=0,tt=zt.length;G<tt;G++)et=zt[G],w.format!==Hi?at!==null?Ut?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,et.width,et.height,at,et.data):e.compressedTexImage2D(s.TEXTURE_2D,G,rt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?U&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,et.width,et.height,at,ft,et.data):e.texImage2D(s.TEXTURE_2D,G,rt,et.width,et.height,0,at,ft,et.data)}else if(w.isDataArrayTexture)if(Ut){if(J&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,rt,nt.width,nt.height,nt.depth),U)if(w.layerUpdates.size>0){let G=Gu(nt.width,nt.height,w.format,w.type);for(let tt of w.layerUpdates){let Mt=nt.data.subarray(tt*G/nt.data.BYTES_PER_ELEMENT,(tt+1)*G/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,at,ft,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,at,ft,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,nt.width,nt.height,nt.depth,0,at,ft,nt.data);else if(w.isData3DTexture)Ut?(J&&e.texStorage3D(s.TEXTURE_3D,st,rt,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,at,ft,nt.data)):e.texImage3D(s.TEXTURE_3D,0,rt,nt.width,nt.height,nt.depth,0,at,ft,nt.data);else if(w.isFramebufferTexture){if(J)if(Ut)e.texStorage2D(s.TEXTURE_2D,st,rt,nt.width,nt.height);else{let G=nt.width,tt=nt.height;for(let Mt=0;Mt<st;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,rt,G,tt,0,at,ft,null),G>>=1,tt>>=1}}else if(zt.length>0){if(Ut&&J){let G=P(zt[0]);e.texStorage2D(s.TEXTURE_2D,st,rt,G.width,G.height)}for(let G=0,tt=zt.length;G<tt;G++)et=zt[G],Ut?U&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,at,ft,et):e.texImage2D(s.TEXTURE_2D,G,rt,at,ft,et);w.generateMipmaps=!1}else if(Ut){if(J){let G=P(nt);e.texStorage2D(s.TEXTURE_2D,st,rt,G.width,G.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,ft,nt)}else e.texImage2D(s.TEXTURE_2D,0,rt,at,ft,nt);m(w)&&p(W),ut.__version=X.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function mt(T,w,D){if(w.image.length!==6)return;let W=yt(T,w),Y=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+D);let X=i.get(Y);if(Y.version!==X.__version||W===!0){e.activeTexture(s.TEXTURE0+D);let ut=ae.getPrimaries(ae.workingColorSpace),Q=w.colorSpace===Fn?null:ae.getPrimaries(w.colorSpace),ot=w.colorSpace===Fn||ut===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,at=[];for(let tt=0;tt<6;tt++)!Ct&&!nt?at[tt]=x(w.image[tt],!0,n.maxCubemapSize):at[tt]=nt?w.image[tt].image:w.image[tt],at[tt]=_e(w,at[tt]);let ft=at[0],rt=r.convert(w.format,w.colorSpace),et=r.convert(w.type),zt=v(w.internalFormat,rt,et,w.colorSpace),Ut=w.isVideoTexture!==!0,J=X.__version===void 0||W===!0,U=Y.dataReady,st=R(w,ft);xt(s.TEXTURE_CUBE_MAP,w);let G;if(Ct){Ut&&J&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,zt,ft.width,ft.height);for(let tt=0;tt<6;tt++){G=at[tt].mipmaps;for(let Mt=0;Mt<G.length;Mt++){let Tt=G[Mt];w.format!==Hi?rt!==null?Ut?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,Tt.width,Tt.height,rt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,zt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,Tt.width,Tt.height,rt,et,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,zt,Tt.width,Tt.height,0,rt,et,Tt.data)}}}else{if(G=w.mipmaps,Ut&&J){G.length>0&&st++;let tt=P(at[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,at[tt].width,at[tt].height,rt,et,at[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,zt,at[tt].width,at[tt].height,0,rt,et,at[tt].data);for(let Mt=0;Mt<G.length;Mt++){let $t=G[Mt].image[tt].image;Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,$t.width,$t.height,rt,et,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,zt,$t.width,$t.height,0,rt,et,$t.data)}}else{Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,rt,et,at[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,zt,rt,et,at[tt]);for(let Mt=0;Mt<G.length;Mt++){let Tt=G[Mt];Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,rt,et,Tt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,zt,rt,et,Tt.image[tt])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),X.__version=Y.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Pt(T,w,D,W,Y,X){let ut=r.convert(D.format,D.colorSpace),Q=r.convert(D.type),ot=v(D.internalFormat,ut,Q,D.colorSpace),Ct=i.get(w),nt=i.get(D);if(nt.__renderTarget=w,!Ct.__hasExternalTextures){let at=Math.max(1,w.width>>X),ft=Math.max(1,w.height>>X);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,X,ot,at,ft,w.depth,0,ut,Q,null):e.texImage2D(Y,X,ot,at,ft,0,ut,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ee(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,Y,nt.__webglTexture,0,Qt(w)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,Y,nt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(T,w,D){if(s.bindRenderbuffer(s.RENDERBUFFER,T),w.depthBuffer){let W=w.depthTexture,Y=W&&W.isDepthTexture?W.type:null,X=y(w.stencilBuffer,Y),ut=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=Qt(w);ee(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,X,w.width,w.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,X,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,X,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,T)}else{let W=w.textures;for(let Y=0;Y<W.length;Y++){let X=W[Y],ut=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ot=v(X.internalFormat,ut,Q,X.colorSpace),Ct=Qt(w);D&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,ot,w.width,w.height):ee(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,ot,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ot,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(w.depthTexture);W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let Y=W.__webglTexture,X=Qt(w);if(w.depthTexture.format===Us)ee(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(w.depthTexture.format===Hs)ee(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Vt(T){let w=i.get(T),D=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){let Y=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),w.__depthDisposeCallback=Y}w.__boundDepthTexture=W}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,T)}else if(D){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=s.createRenderbuffer(),gt(w.__webglDepthbuffer[W],T,!1);else{let Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),gt(w.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,Y)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(T,w,D){let W=i.get(T);w!==void 0&&Pt(W.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Vt(T)}function pe(T){let w=T.texture,D=i.get(T),W=i.get(w);T.addEventListener("dispose",S);let Y=T.textures,X=T.isWebGLCubeRenderTarget===!0,ut=Y.length>1;if(ut||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=w.version,o.memory.textures++),X){D.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps&&w.mipmaps.length>0){D.__webglFramebuffer[Q]=[];for(let ot=0;ot<w.mipmaps.length;ot++)D.__webglFramebuffer[Q][ot]=s.createFramebuffer()}else D.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){D.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)D.__webglFramebuffer[Q]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Q=0,ot=Y.length;Q<ot;Q++){let Ct=i.get(Y[Q]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ee(T)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let ot=Y[Q];D.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[Q]);let Ct=r.convert(ot.format,ot.colorSpace),nt=r.convert(ot.type),at=v(ot.internalFormat,Ct,nt,ot.colorSpace,T.isXRRenderTarget===!0),ft=Qt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,at,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,D.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(D.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),xt(s.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps&&w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Pt(D.__webglFramebuffer[Q][ot],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ot);else Pt(D.__webglFramebuffer[Q],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let Q=0,ot=Y.length;Q<ot;Q++){let Ct=Y[Q],nt=i.get(Ct);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),xt(s.TEXTURE_2D,Ct),Pt(D.__webglFramebuffer,T,Ct,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),m(Ct)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,W.__webglTexture),xt(Q,w),w.mipmaps&&w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Pt(D.__webglFramebuffer[ot],T,w,s.COLOR_ATTACHMENT0,Q,ot);else Pt(D.__webglFramebuffer,T,w,s.COLOR_ATTACHMENT0,Q,0);m(w)&&p(Q),e.unbindTexture()}T.depthBuffer&&Vt(T)}function oe(T){let w=T.textures;for(let D=0,W=w.length;D<W;D++){let Y=w[D];if(m(Y)){let X=_(T),ut=i.get(Y).__webglTexture;e.bindTexture(X,ut),p(X),e.unbindTexture()}}}let Ce=[],O=[];function pi(T){if(T.samples>0){if(ee(T)===!1){let w=T.textures,D=T.width,W=T.height,Y=s.COLOR_BUFFER_BIT,X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(T),Q=w.length>1;if(Q)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let Ct=i.get(w[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,D,W,0,0,D,W,Y,s.NEAREST),l===!0&&(Ce.length=0,O.length=0,Ce.push(s.COLOR_ATTACHMENT0+ot),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ce.push(X),O.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let Ct=i.get(w[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Qt(T){return Math.min(n.maxSamples,T.samples)}function ee(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ot(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function _e(T,w){let D=T.colorSpace,W=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==js&&D!==Fn&&(ae.getTransfer(D)===xe?(W!==Hi||Y!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),w}function P(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Xt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=pi,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ee}function Dx(s,t){function e(i,n=Fn){let r,o=ae.getTransfer(n);if(i===Gi)return s.UNSIGNED_BYTE;if(i===mh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return s.BYTE;if(i===ld)return s.SHORT;if(i===Lr)return s.UNSIGNED_SHORT;if(i===ph)return s.INT;if(i===os)return s.UNSIGNED_INT;if(i===tn)return s.FLOAT;if(i===bi)return s.HALF_FLOAT;if(i===hd)return s.ALPHA;if(i===ud)return s.RGB;if(i===Hi)return s.RGBA;if(i===dd)return s.LUMINANCE;if(i===fd)return s.LUMINANCE_ALPHA;if(i===Us)return s.DEPTH_COMPONENT;if(i===Hs)return s.DEPTH_STENCIL;if(i===Vr)return s.RED;if(i===xh)return s.RED_INTEGER;if(i===pd)return s.RG;if(i===yh)return s.RG_INTEGER;if(i===vh)return s.RGBA_INTEGER;if(i===Ro||i===Co||i===Po||i===Io)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Zl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ec||i===ic||i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lo||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lo)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===xc||i===yc||i===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var zc=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jt=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new xi,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ae({vertexShader:zx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Hn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Nc,m=e.getContextAttributes(),p=null,_=null,v=[],y=[],R=new wt,E=null,S=new ri;S.viewport=new Me;let A=new ri;A.viewport=new Me;let b=[S,A],M=new zc,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=v[K];return mt===void 0&&(mt=new Rr,v[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=v[K];return mt===void 0&&(mt=new Rr,v[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=v[K];return mt===void 0&&(mt=new Rr,v[K]=mt),mt.getHandSpace()};function z(K){let mt=y.indexOf(K.inputSource);if(mt===-1)return;let Pt=v[mt];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,c||o),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",q);for(let K=0;K<v.length;K++){let mt=y[K];mt!==null&&(y[K]=null,v[K].disconnect(mt))}L=null,N=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,_=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",B),n.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new je(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Pt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?Hs:Us,Pt=m.stencil?Os:os);let It={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(It),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new je(d.textureWidth,d.textureHeight,{format:Hi,type:Gi,depthTexture:new Vo(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),yt.setContext(n),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(K){for(let mt=0;mt<K.removed.length;mt++){let Pt=K.removed[mt],gt=y.indexOf(Pt);gt>=0&&(y[gt]=null,v[gt].disconnect(Pt))}for(let mt=0;mt<K.added.length;mt++){let Pt=K.added[mt],gt=y.indexOf(Pt);if(gt===-1){for(let Vt=0;Vt<v.length;Vt++)if(Vt>=y.length){y.push(Pt),gt=Vt;break}else if(y[Vt]===null){y[Vt]=Pt,gt=Vt;break}if(gt===-1)break}let It=v[gt];It&&It.connect(Pt)}}let V=new I,j=new I;function H(K,mt,Pt){V.setFromMatrixPosition(mt.matrixWorld),j.setFromMatrixPosition(Pt.matrixWorld);let gt=V.distanceTo(j),It=mt.projectionMatrix.elements,Vt=Pt.projectionMatrix.elements,Xt=It[14]/(It[10]-1),pe=It[14]/(It[10]+1),oe=(It[9]+1)/It[5],Ce=(It[9]-1)/It[5],O=(It[8]-1)/It[0],pi=(Vt[8]+1)/Vt[0],Qt=Xt*O,ee=Xt*pi,Ot=gt/(-O+pi),_e=Ot*-O;if(mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(_e),K.translateZ(Ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let P=Xt+Ot,T=pe+Ot,w=Qt-_e,D=ee+(gt-_e),W=oe*pe/T*P,Y=Ce*pe/T*P;K.projectionMatrix.makePerspective(w,D,W,Y,P,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let mt=K.near,Pt=K.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Pt=x.depthFar)),M.near=A.near=S.near=mt,M.far=A.far=S.far=Pt,(L!==M.near||N!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,N=M.far),S.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,M.layers.mask=S.layers.mask|A.layers.mask;let gt=K.parent,It=M.cameras;ht(M,gt);for(let Vt=0;Vt<It.length;Vt++)ht(It[Vt],gt);It.length===2?H(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),dt(K,M,gt)};function dt(K,mt,Pt){Pt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _t=null;function xt(K,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let gt=!1;Pt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let Vt=0;Vt<Pt.length;Vt++){let Xt=Pt[Vt],pe=null;if(f!==null)pe=f.getViewport(Xt);else{let Ce=u.getViewSubImage(d,Xt);pe=Ce.viewport,Vt===0&&(t.setRenderTargetTextures(_,Ce.colorTexture,d.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(_))}let oe=b[Vt];oe===void 0&&(oe=new ri,oe.layers.enable(Vt),oe.viewport=new Me,b[Vt]=oe),oe.matrix.fromArray(Xt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Xt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(pe.x,pe.y,pe.width,pe.height),Vt===0&&(M.matrix.copy(oe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(oe)}let It=n.enabledFeatures;if(It&&It.includes("depth-sensing")){let Vt=u.getDepthInformation(Pt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,n.renderState)}}for(let Pt=0;Pt<v.length;Pt++){let gt=y[Pt],It=v[Pt];gt!==null&&It!==void 0&&It.update(gt,mt,c||o)}_t&&_t(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let yt=new _d;yt.setAnimationLoop(xt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}},es=new Se,Fx=new Gt;function kx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,vd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(es)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Bx(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=n[_.id];y===void 0&&(g(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",m));let R=v.program;i.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),R=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=n[_.id],y=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,S=y.length;E<S;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=A.length;b<M;b++){let L=A[b];if(f(L,E,b,R)===!0){let N=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],B=0;for(let q=0;q<z.length;q++){let V=z[q],j=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+B,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,R){let E=_.value,S=v+"_"+y;if(R[S]===void 0)return typeof E=="number"||typeof E=="boolean"?R[S]=E:R[S]=E.clone(),!0;{let A=R[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){let v=_.uniforms,y=0,R=16;for(let S=0,A=v.length;S<A;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,L=b.length;M<L;M++){let N=b[M],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,q=z.length;B<q;B++){let V=z[B],j=x(V),H=y%R,ht=H%j.boundary,dt=H+ht;y+=ht,dt!==0&&R-dt<j.storage&&(y+=R-dt),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=j.storage}}}let E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function p(){for(let _ in n)s.deleteBuffer(n[_]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var Go=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Bn,this.toneMappingExposure=1;let y=this,R=!1,E=0,S=0,A=null,b=-1,M=null,L=new Me,N=new Me,z=null,B=new it(0),q=0,V=e.width,j=e.height,H=1,ht=null,dt=null,_t=new Me(0,0,V,j),xt=new Me(0,0,V,j),yt=!1,K=new Ur,mt=!1,Pt=!1,gt=new Gt,It=new Gt,Vt=new I,Xt=new Me,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Ce(){return A===null?H:1}let O=i;function pi(C,F){return e.getContext(C,F)}try{let C={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){let F="webgl2";if(O=pi(F,C),O===null)throw pi(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Qt,ee,Ot,_e,P,T,w,D,W,Y,X,ut,Q,ot,Ct,nt,at,ft,rt,et,zt,Ut,J,U;function st(){Qt=new eg(O),Qt.init(),Ut=new Dx(O,Qt),ee=new Z0(O,Qt,t,Ut),Ot=new Px(O,Qt),ee.reverseDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),_e=new sg(O),P=new xx,T=new Lx(O,Qt,Ot,P,ee,Ut,_e),w=new K0(y),D=new tg(y),W=new up(O),J=new q0(O,W),Y=new ig(O,W,_e,J),X=new og(O,Y,W,_e),rt=new rg(O,ee,T),nt=new J0(P),ut=new gx(y,w,D,Qt,ee,J,nt),Q=new kx(y,P),ot=new vx,Ct=new Sx(Qt),ft=new Y0(y,w,D,Ot,X,f,l),at=new Rx(y,X,ee),U=new Bx(O,_e,ee,Ot),et=new $0(O,Qt,_e),zt=new ng(O,Qt,_e),_e.programs=ut.programs,y.capabilities=ee,y.extensions=Qt,y.properties=P,y.renderLists=ot,y.shadowMap=at,y.state=Ot,y.info=_e}st();let G=new Fc(y,O);this.xr=G,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Qt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Qt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(V,j,!1))},this.getSize=function(C){return C.set(V,j)},this.setSize=function(C,F,$=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,j=F,e.width=Math.floor(C*H),e.height=Math.floor(F*H),$===!0&&(e.style.width=C+"px",e.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(V*H,j*H).floor()},this.setDrawingBufferSize=function(C,F,$){V=C,j=F,H=$,e.width=Math.floor(C*$),e.height=Math.floor(F*$),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,F,$,Z){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,F,$,Z),Ot.viewport(L.copy(_t).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(xt)},this.setScissor=function(C,F,$,Z){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,F,$,Z),Ot.scissor(N.copy(xt).multiplyScalar(H).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Ot.setScissorTest(yt=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(C=!0,F=!0,$=!0){let Z=0;if(C){let k=!1;if(A!==null){let vt=A.texture.format;k=vt===vh||vt===yh||vt===xh}if(k){let vt=A.texture.type,At=vt===Gi||vt===os||vt===Lr||vt===Os||vt===mh||vt===gh,Nt=ft.getClearColor(),Ft=ft.getClearAlpha(),Wt=Nt.r,Zt=Nt.g,kt=Nt.b;At?(g[0]=Wt,g[1]=Zt,g[2]=kt,g[3]=Ft,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Wt,x[1]=Zt,x[2]=kt,x[3]=Ft,O.clearBufferiv(O.COLOR,0,x))}else Z|=O.COLOR_BUFFER_BIT}F&&(Z|=O.DEPTH_BUFFER_BIT),$&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ot.dispose(),Ct.dispose(),P.dispose(),w.dispose(),D.dispose(),X.dispose(),J.dispose(),U.dispose(),ut.dispose(),G.dispose(),G.removeEventListener("sessionstart",Fh),G.removeEventListener("sessionend",kh),Zn.stop()};function tt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=_e.autoReset,F=at.enabled,$=at.autoUpdate,Z=at.needsUpdate,k=at.type;st(),_e.autoReset=C,at.enabled=F,at.autoUpdate=$,at.needsUpdate=Z,at.type=k}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){let F=C.target;F.removeEventListener("dispose",$t),Fe(F)}function Fe(C){ii(C),P.remove(C)}function ii(C){let F=P.get(C).programs;F!==void 0&&(F.forEach(function($){ut.releaseProgram($)}),C.isShaderMaterial&&ut.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,$,Z,k,vt){F===null&&(F=pe);let At=k.isMesh&&k.matrixWorld.determinant()<0,Nt=lf(C,F,$,Z,k);Ot.setMaterial(Z,At);let Ft=$.index,Wt=1;if(Z.wireframe===!0){if(Ft=Y.getWireframeAttribute($),Ft===void 0)return;Wt=2}let Zt=$.drawRange,kt=$.attributes.position,he=Zt.start*Wt,Ee=(Zt.start+Zt.count)*Wt;vt!==null&&(he=Math.max(he,vt.start*Wt),Ee=Math.min(Ee,(vt.start+vt.count)*Wt)),Ft!==null?(he=Math.max(he,0),Ee=Math.min(Ee,Ft.count)):kt!=null&&(he=Math.max(he,0),Ee=Math.min(Ee,kt.count));let Pe=Ee-he;if(Pe<0||Pe===1/0)return;J.setup(k,Z,Nt,$,Ft);let mi,me=et;if(Ft!==null&&(mi=W.get(Ft),me=zt,me.setIndex(mi)),k.isMesh)Z.wireframe===!0?(Ot.setLineWidth(Z.wireframeLinewidth*Ce()),me.setMode(O.LINES)):me.setMode(O.TRIANGLES);else if(k.isLine){let Bt=Z.linewidth;Bt===void 0&&(Bt=1),Ot.setLineWidth(Bt*Ce()),k.isLineSegments?me.setMode(O.LINES):k.isLineLoop?me.setMode(O.LINE_LOOP):me.setMode(O.LINE_STRIP)}else k.isPoints?me.setMode(O.POINTS):k.isSprite&&me.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,hn=k._multiDrawCounts,ge=k._multiDrawCount,Fi=Ft?W.get(Ft).bytesPerElement:1,xs=P.get(Z).currentProgram.getUniforms();for(let yi=0;yi<ge;yi++)xs.setValue(O,"_gl_DrawID",yi),me.render(Bt[yi]/Fi,hn[yi])}else if(k.isInstancedMesh)me.renderInstances(he,Pe,k.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,hn=Math.min($.instanceCount,Bt);me.renderInstances(he,Pe,hn)}else me.render(he,Pe)};function ve(C,F,$){C.transparent===!0&&C.side===ie&&C.forceSinglePass===!1?(C.side=Xe,C.needsUpdate=!0,jr(C,F,$),C.side=On,C.needsUpdate=!0,jr(C,F,$),C.side=ie):jr(C,F,$)}this.compile=function(C,F,$=null){$===null&&($=C),p=Ct.get($),p.init(F),v.push(p),$.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==$&&C.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Z=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let Nt=vt[At];ve(Nt,$,k),Z.add(Nt)}else ve(vt,$,k),Z.add(vt)}),v.pop(),p=null,Z},this.compileAsync=function(C,F,$=null){let Z=this.compile(C,F,$);return new Promise(k=>{function vt(){if(Z.forEach(function(At){P.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){k(C);return}setTimeout(vt,10)}Qt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ni=null;function cn(C){Ni&&Ni(C)}function Fh(){Zn.stop()}function kh(){Zn.start()}let Zn=new _d;Zn.setAnimationLoop(cn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(C){Ni=C,G.setAnimationLoop(C),C===null?Zn.stop():Zn.start()},G.addEventListener("sessionstart",Fh),G.addEventListener("sessionend",kh),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(F),F=G.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,F,A),p=Ct.get(C,v.length),p.init(F),v.push(p),It.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(It),Pt=this.localClippingEnabled,mt=nt.init(this.clippingPlanes,Pt),m=ot.get(C,_.length),m.init(),_.push(m),G.enabled===!0&&G.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&tl(vt,F,-1/0,y.sortObjects)}tl(C,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ht,dt),oe=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,oe&&ft.addToRenderList(m,C),this.info.render.frame++,mt===!0&&nt.beginShadows();let $=p.state.shadowsArray;at.render($,C,F),mt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){let vt=F.cameras;if(k.length>0)for(let At=0,Nt=vt.length;At<Nt;At++){let Ft=vt[At];Oh(Z,k,C,Ft)}oe&&ft.render(C);for(let At=0,Nt=vt.length;At<Nt;At++){let Ft=vt[At];Bh(m,C,Ft,Ft.viewport)}}else k.length>0&&Oh(Z,k,C,F),oe&&ft.render(C),Bh(m,C,F);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,F),J.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],mt===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function tl(C,F,$,Z){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){Z&&Xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);let At=X.update(C),Nt=C.material;Nt.visible&&m.push(C,At,Nt,$,Xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let At=X.update(C),Nt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Xt.copy(At.boundingSphere.center)),Xt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(Nt)){let Ft=At.groups;for(let Wt=0,Zt=Ft.length;Wt<Zt;Wt++){let kt=Ft[Wt],he=Nt[kt.materialIndex];he&&he.visible&&m.push(C,At,he,$,Xt.z,kt)}}else Nt.visible&&m.push(C,At,Nt,$,Xt.z,null)}}let vt=C.children;for(let At=0,Nt=vt.length;At<Nt;At++)tl(vt[At],F,$,Z)}function Bh(C,F,$,Z){let k=C.opaque,vt=C.transmissive,At=C.transparent;p.setupLightsView($),mt===!0&&nt.setGlobalState(y.clippingPlanes,$),Z&&Ot.viewport(L.copy(Z)),k.length>0&&Kr(k,F,$),vt.length>0&&Kr(vt,F,$),At.length>0&&Kr(At,F,$),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Oh(C,F,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new je(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?bi:Gi,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let vt=p.state.transmissionRenderTarget[Z.id],At=Z.viewport||L;vt.setSize(At.z,At.w);let Nt=y.getRenderTarget();y.setRenderTarget(vt),y.getClearColor(B),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),oe&&ft.render($);let Ft=y.toneMapping;y.toneMapping=Bn;let Wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),mt===!0&&nt.setGlobalState(y.clippingPlanes,Z),Kr(C,$,Z),T.updateMultisampleRenderTarget(vt),T.updateRenderTargetMipmap(vt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let kt=0,he=F.length;kt<he;kt++){let Ee=F[kt],Pe=Ee.object,mi=Ee.geometry,me=Ee.material,Bt=Ee.group;if(me.side===ie&&Pe.layers.test(Z.layers)){let hn=me.side;me.side=Xe,me.needsUpdate=!0,Hh(Pe,$,Z,mi,me,Bt),me.side=hn,me.needsUpdate=!0,Zt=!0}}Zt===!0&&(T.updateMultisampleRenderTarget(vt),T.updateRenderTargetMipmap(vt))}y.setRenderTarget(Nt),y.setClearColor(B,q),Wt!==void 0&&(Z.viewport=Wt),y.toneMapping=Ft}function Kr(C,F,$){let Z=F.isScene===!0?F.overrideMaterial:null;for(let k=0,vt=C.length;k<vt;k++){let At=C[k],Nt=At.object,Ft=At.geometry,Wt=Z===null?At.material:Z,Zt=At.group;Nt.layers.test($.layers)&&Hh(Nt,F,$,Ft,Wt,Zt)}}function Hh(C,F,$,Z,k,vt){C.onBeforeRender(y,F,$,Z,k,vt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(y,F,$,Z,C,vt),k.transparent===!0&&k.side===ie&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,y.renderBufferDirect($,F,Z,k,C,vt),k.side=On,k.needsUpdate=!0,y.renderBufferDirect($,F,Z,k,C,vt),k.side=ie):y.renderBufferDirect($,F,Z,k,C,vt),C.onAfterRender(y,F,$,Z,k,vt)}function jr(C,F,$){F.isScene!==!0&&(F=pe);let Z=P.get(C),k=p.state.lights,vt=p.state.shadowsArray,At=k.state.version,Nt=ut.getParameters(C,k.state,vt,F,$),Ft=ut.getProgramCacheKey(Nt),Wt=Z.programs;Z.environment=C.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(C.isMeshStandardMaterial?D:w).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",$t),Wt=new Map,Z.programs=Wt);let Zt=Wt.get(Ft);if(Zt!==void 0){if(Z.currentProgram===Zt&&Z.lightsStateVersion===At)return Gh(C,Nt),Zt}else Nt.uniforms=ut.getUniforms(C),C.onBeforeCompile(Nt,y),Zt=ut.acquireProgram(Nt,Ft),Wt.set(Ft,Zt),Z.uniforms=Nt.uniforms;let kt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Gh(C,Nt),Z.needsLights=hf(C),Z.lightsStateVersion=At,Z.needsLights&&(kt.ambientLightColor.value=k.state.ambient,kt.lightProbe.value=k.state.probe,kt.directionalLights.value=k.state.directional,kt.directionalLightShadows.value=k.state.directionalShadow,kt.spotLights.value=k.state.spot,kt.spotLightShadows.value=k.state.spotShadow,kt.rectAreaLights.value=k.state.rectArea,kt.ltc_1.value=k.state.rectAreaLTC1,kt.ltc_2.value=k.state.rectAreaLTC2,kt.pointLights.value=k.state.point,kt.pointLightShadows.value=k.state.pointShadow,kt.hemisphereLights.value=k.state.hemi,kt.directionalShadowMap.value=k.state.directionalShadowMap,kt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,kt.spotShadowMap.value=k.state.spotShadowMap,kt.spotLightMatrix.value=k.state.spotLightMatrix,kt.spotLightMap.value=k.state.spotLightMap,kt.pointShadowMap.value=k.state.pointShadowMap,kt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=Zt,Z.uniformsList=null,Zt}function Vh(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=Ns.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Gh(C,F){let $=P.get(C);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function lf(C,F,$,Z,k){F.isScene!==!0&&(F=pe),T.resetTextureUnits();let vt=F.fog,At=Z.isMeshStandardMaterial?F.environment:null,Nt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:js,Ft=(Z.isMeshStandardMaterial?D:w).get(Z.envMap||At),Wt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,Ee=!!$.morphAttributes.color,Pe=Bn;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=y.toneMapping);let mi=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=mi!==void 0?mi.length:0,Bt=P.get(Z),hn=p.state.lights;if(mt===!0&&(Pt===!0||C!==M)){let Ri=C===M&&Z.id===b;nt.setState(Z,C,Ri)}let ge=!1;Z.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==hn.state.version||Bt.outputColorSpace!==Nt||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==Ft||Z.fog===!0&&Bt.fog!==vt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==Zt||Bt.morphTargets!==kt||Bt.morphNormals!==he||Bt.morphColors!==Ee||Bt.toneMapping!==Pe||Bt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Bt.__version=Z.version);let Fi=Bt.currentProgram;ge===!0&&(Fi=jr(Z,F,k));let xs=!1,yi=!1,mr=!1,Ie=Fi.getUniforms(),ji=Bt.uniforms;if(Ot.useProgram(Fi.program)&&(xs=!0,yi=!0,mr=!0),Z.id!==b&&(b=Z.id,yi=!0),xs||M!==C){Ot.buffers.depth.getReversed()?(gt.copy(C.projectionMatrix),Yf(gt),qf(gt),Ie.setValue(O,"projectionMatrix",gt)):Ie.setValue(O,"projectionMatrix",C.projectionMatrix),Ie.setValue(O,"viewMatrix",C.matrixWorldInverse);let Cn=Ie.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,Vt.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&Ie.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ie.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,yi=!0,mr=!0)}if(k.isSkinnedMesh){Ie.setOptional(O,k,"bindMatrix"),Ie.setOptional(O,k,"bindMatrixInverse");let Ri=k.skeleton;Ri&&(Ri.boneTexture===null&&Ri.computeBoneTexture(),Ie.setValue(O,"boneTexture",Ri.boneTexture,T))}k.isBatchedMesh&&(Ie.setOptional(O,k,"batchingTexture"),Ie.setValue(O,"batchingTexture",k._matricesTexture,T),Ie.setOptional(O,k,"batchingIdTexture"),Ie.setValue(O,"batchingIdTexture",k._indirectTexture,T),Ie.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&Ie.setValue(O,"batchingColorTexture",k._colorsTexture,T));let gr=$.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&rt.update(k,$,Fi),(yi||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Ie.setValue(O,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ji.envMap.value=Ft,ji.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(ji.envMapIntensity.value=F.environmentIntensity),yi&&(Ie.setValue(O,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&cf(ji,mr),vt&&Z.fog===!0&&Q.refreshFogUniforms(ji,vt),Q.refreshMaterialUniforms(ji,Z,H,j,p.state.transmissionRenderTarget[C.id]),Ns.upload(O,Vh(Bt),ji,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ns.upload(O,Vh(Bt),ji,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ie.setValue(O,"center",k.center),Ie.setValue(O,"modelViewMatrix",k.modelViewMatrix),Ie.setValue(O,"normalMatrix",k.normalMatrix),Ie.setValue(O,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Ri=Z.uniformsGroups;for(let Cn=0,Pn=Ri.length;Cn<Pn;Cn++){let Wh=Ri[Cn];U.update(Wh,Fi),U.bind(Wh,Fi)}}return Fi}function cf(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function hf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,F,$){P.get(C.texture).__webglTexture=F,P.get(C.depthTexture).__webglTexture=$;let Z=P.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,F){let $=P.get(C);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,$=0){A=C,E=F,S=$;let Z=!0,k=null,vt=!1,At=!1;if(C){let Ft=P.get(C);if(Ft.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(O.FRAMEBUFFER,null),Z=!1;else if(Ft.__webglFramebuffer===void 0)T.setupRenderTarget(C);else if(Ft.__hasExternalTextures)T.rebindTextures(C,P.get(C.texture).__webglTexture,P.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let kt=C.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&P.has(kt)&&(C.width!==kt.image.width||C.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);let Zt=P.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?k=Zt[F][$]:k=Zt[F],vt=!0):C.samples>0&&T.useMultisampledRTT(C)===!1?k=P.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?k=Zt[$]:k=Zt,L.copy(C.viewport),N.copy(C.scissor),z=C.scissorTest}else L.copy(_t).multiplyScalar(H).floor(),N.copy(xt).multiplyScalar(H).floor(),z=yt;if(Ot.bindFramebuffer(O.FRAMEBUFFER,k)&&Z&&Ot.drawBuffers(C,k),Ot.viewport(L),Ot.scissor(N),Ot.setScissorTest(z),vt){let Ft=P.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ft.__webglTexture,$)}else if(At){let Ft=P.get(C.texture),Wt=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,$||0,Wt)}b=-1},this.readRenderTargetPixels=function(C,F,$,Z,k,vt,At){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){Ot.bindFramebuffer(O.FRAMEBUFFER,Nt);try{let Ft=C.texture,Wt=Ft.format,Zt=Ft.type;if(!ee.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-Z&&$>=0&&$<=C.height-k&&O.readPixels(F,$,Z,k,Ut.convert(Wt),Ut.convert(Zt),vt)}finally{let Ft=A!==null?P.get(A).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,F,$,Z,k,vt,At){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){let Ft=C.texture,Wt=Ft.format,Zt=Ft.type;if(!ee.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=C.width-Z&&$>=0&&$<=C.height-k){Ot.bindFramebuffer(O.FRAMEBUFFER,Nt);let kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(F,$,Z,k,Ut.convert(Wt),Ut.convert(Zt),0);let he=A!==null?P.get(A).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,he);let Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xf(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.deleteBuffer(kt),O.deleteSync(Ee),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,F=null,$=0){C.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1]);let Z=Math.pow(2,-$),k=Math.floor(C.image.width*Z),vt=Math.floor(C.image.height*Z),At=F!==null?F.x:0,Nt=F!==null?F.y:0;T.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,At,Nt,k,vt),Ot.unbindTexture()},this.copyTextureToTexture=function(C,F,$=null,Z=null,k=0){C.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],F=arguments[2],k=arguments[3]||0,$=null);let vt,At,Nt,Ft,Wt,Zt,kt,he,Ee,Pe=C.isCompressedTexture?C.mipmaps[k]:C.image;$!==null?(vt=$.max.x-$.min.x,At=$.max.y-$.min.y,Nt=$.isBox3?$.max.z-$.min.z:1,Ft=$.min.x,Wt=$.min.y,Zt=$.isBox3?$.min.z:0):(vt=Pe.width,At=Pe.height,Nt=Pe.depth||1,Ft=0,Wt=0,Zt=0),Z!==null?(kt=Z.x,he=Z.y,Ee=Z.z):(kt=0,he=0,Ee=0);let mi=Ut.convert(F.format),me=Ut.convert(F.type),Bt;F.isData3DTexture?(T.setTexture3D(F,0),Bt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Bt=O.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Bt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let hn=O.getParameter(O.UNPACK_ROW_LENGTH),ge=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fi=O.getParameter(O.UNPACK_SKIP_PIXELS),xs=O.getParameter(O.UNPACK_SKIP_ROWS),yi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ft),O.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let mr=C.isDataArrayTexture||C.isData3DTexture,Ie=F.isDataArrayTexture||F.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ji=P.get(C),gr=P.get(F),Ri=P.get(ji.__renderTarget),Cn=P.get(gr.__renderTarget);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let Pn=0;Pn<Nt;Pn++)mr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,P.get(C).__webglTexture,k,Zt+Pn),C.isDepthTexture?(Ie&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,P.get(F).__webglTexture,k,Ee+Pn),O.blitFramebuffer(Ft,Wt,vt,At,kt,he,vt,At,O.DEPTH_BUFFER_BIT,O.NEAREST)):Ie?O.copyTexSubImage3D(Bt,k,kt,he,Ee+Pn,Ft,Wt,vt,At):O.copyTexSubImage2D(Bt,k,kt,he,Ee+Pn,Ft,Wt,vt,At);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Bt,k,kt,he,Ee,vt,At,Nt,mi,me,Pe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Bt,k,kt,he,Ee,vt,At,Nt,mi,Pe.data):O.texSubImage3D(Bt,k,kt,he,Ee,vt,At,Nt,mi,me,Pe):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,kt,he,vt,At,mi,me,Pe.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,kt,he,Pe.width,Pe.height,mi,Pe.data):O.texSubImage2D(O.TEXTURE_2D,k,kt,he,vt,At,mi,me,Pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,hn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fi),O.pixelStorei(O.UNPACK_SKIP_ROWS,xs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yi),k===0&&F.generateMipmaps&&O.generateMipmap(Bt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(C,F,$=null,Z=null,k=0){return C.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],F=arguments[3],k=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,F,$,Z,k)},this.initRenderTarget=function(C){P.get(C).__webglFramebuffer===void 0&&T.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?T.setTextureCube(C,0):C.isData3DTexture?T.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?T.setTexture2DArray(C,0):T.setTexture2D(C,0),Ot.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,Ot.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},Wo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Se,this.environmentIntensity=1,this.environmentRotation=new Se,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zr=class extends xi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Mi,h=Mi,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Gt,Wu=new Gt,Mo=[],Xu=new bn,Ox=new Gt,br=new lt,wr=new wn,ci=class extends lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Xu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),wr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ls),Wu.multiplyMatrices(i,Ls),br.matrixWorld=Wu,br.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=r,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(n*this.count),n,this.count,Vr,tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var En=class extends Wi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xo=new I,Yo=new I,Yu=new Gt,Er=new Vs,bo=new wn,Il=new I,qu=new I,kc=class extends Qe{constructor(t=new Ht,e=new En){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Xo.fromBufferAttribute(e,n-1),Yo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Xo.distanceTo(Yo);t.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(n),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Yu.copy(n).invert(),Er.copy(t.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),v=wo(this,t,Er,l,p,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=wo(this,t,Er,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=wo(this,t,Er,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=wo(this,t,Er,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wo(s,t,e,i,n,r){let o=s.geometry.attributes.position;if(Xo.fromBufferAttribute(o,n),Yo.fromBufferAttribute(o,r),e.distanceSqToSegment(Xo,Yo,Il,qu)>i)return;Il.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Il);if(!(l<t.near||l>t.far))return{distance:l,point:qu.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var $u=new I,Zu=new I,Gn=class extends kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)$u.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+$u.distanceTo(Zu);t.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fr=class extends Wi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ju=new Gt,Bc=new Vs,Eo=new wn,So=new I,Ys=class extends Qe{constructor(t=new Ht,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(n),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Ju.copy(n).invert(),Bc.copy(t.ray).applyMatrix4(Ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);So.fromBufferAttribute(u,m),Ku(So,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)So.fromBufferAttribute(u,g),Ku(So,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ku(s,t,e,i,n,r,o){let a=Bc.distanceSqToPoint(s);if(a<e){let l=new I;Bc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hi=class extends xi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new wt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,n=[],r=[],o=[],a=new I,l=new Gt;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Ze(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends Xi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends qo{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var To=new I,Ll=new Mh,Dl=new Mh,Ul=new Mh,nn=class extends Xi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(To.subVectors(n[0],n[1]).add(n[0]),c=To);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(To.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ll.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Dl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ul.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Dl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ul.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ll.calc(l),Dl.calc(l),Ul.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Hx(s,t){let e=1-s;return e*e*t}function Vx(s,t){return 2*(1-s)*s*t}function Gx(s,t){return s*s*t}function Cr(s,t,e,i){return Hx(s,t)+Vx(s,e)+Gx(s,i)}function Wx(s,t){let e=1-s;return e*e*e*t}function Xx(s,t){let e=1-s;return 3*e*e*s*t}function Yx(s,t){return 3*(1-s)*s*s*t}function qx(s,t){return s*s*s*t}function Pr(s,t,e,i,n){return Wx(s,t)+Xx(s,e)+Yx(s,i)+qx(s,n)}var Hc=class extends Xi{constructor(t=new wt,e=new wt,i=new wt,n=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new wt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(t,n.x,r.x,o.x,a.x),Pr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends Xi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(t,n.x,r.x,o.x,a.x),Pr(t,n.y,r.y,o.y,a.y),Pr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends Xi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wc=class extends Xi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends Xi{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Cr(t,n.x,r.x,o.x),Cr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Xi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Cr(t,n.x,r.x,o.x),Cr(t,n.y,r.y,o.y),Cr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(ju(a,l.x,c.x,h.x,u.x),ju(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new wt().fromArray(n))}return this}},$x=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:nn,CubicBezierCurve:Hc,CubicBezierCurve3:Vc,EllipseCurve:qo,LineCurve:Gc,LineCurve3:Wc,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:$o,SplineCurve:Yc});var kr=class s extends Ht{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ze(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new wt,f=new I,g=new I,x=new I,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let v=i+_*h*n,y=Math.sin(v),R=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),a.push(d.x,d.y);let S=l[3*E+0]*y,A=l[3*E+1],b=l[3*E+0]*R;c.push(S,A,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,R=y,E=y+t.length,S=y+t.length+1,A=y+1;r.push(R,E,A),r.push(S,A,E)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ii=class s extends Ht{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class s extends Ht{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function _(){let y=new I,R=new I,E=0,S=(e-t)/i;for(let A=0;A<=r;A++){let b=[],M=A/r,L=M*(e-t)+t;for(let N=0;N<=n;N++){let z=N/n,B=z*l+a,q=Math.sin(B),V=Math.cos(B);R.x=L*q,R.y=-M*i+m,R.z=L*V,u.push(R.x,R.y,R.z),y.set(q,S,V).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-M),b.push(g++)}x.push(b)}for(let A=0;A<n;A++)for(let b=0;b<r;b++){let M=x[b][A],L=x[b+1][A],N=x[b+1][A+1],z=x[b][A+1];(t>0||b!==0)&&(h.push(M,L,z),E+=3),(e>0||b!==r-1)&&(h.push(L,N,z),E+=3)}c.addGroup(p,E,0),p+=E}function v(y){let R=g,E=new wt,S=new I,A=0,b=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let L=g;for(let N=0;N<=n;N++){let B=N/n*l+a,q=Math.cos(B),V=Math.sin(B);S.x=b*V,S.y=m*M,S.z=b*q,u.push(S.x,S.y,S.z),d.push(0,M,0),E.x=q*.5+.5,E.y=V*.5*M+.5,f.push(E.x,E.y),g++}for(let N=0;N<n;N++){let z=R+N,B=L+N;y===!0?h.push(B,B+1,z):h.push(B+1,B,z),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class s extends fe{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class s extends Ht{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new I,y=new I,R=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],y),f(e[E+2],R),l(v,y,R,_)}function l(_,v,y,R){let E=R+1,S=[];for(let A=0;A<=E;A++){S[A]=[];let b=_.clone().lerp(y,A/E),M=v.clone().lerp(y,A/E),L=E-A;for(let N=0;N<=L;N++)N===0&&A===E?S[A][N]=b:S[A][N]=b.clone().lerp(M,N/L)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let M=Math.floor(b/2);b%2===0?(d(S[A][M+1]),d(S[A+1][M]),d(S[A][M])):(d(S[A][M+1]),d(S[A+1][M+1]),d(S[A+1][M]))}}function c(_){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;o.push(y,1-R)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],R=o[_+4],E=Math.max(v,y,R),S=Math.min(v,y,R);E>.9&&S<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let _=new I,v=new I,y=new I,R=new I,E=new wt,S=new wt,A=new wt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),R.copy(_).add(v).add(y).divideScalar(3);let L=m(R);x(E,M+0,_,L),x(S,M+2,v,L),x(A,M+4,y,L)}}function x(_,v,y,R){R<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Sn=class s extends Zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qs=class s extends Zo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},sn=class s extends Ht{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,g=new wt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,R=_+i+2,E=_+1;a.push(v,y,E),a.push(y,R,E)}}this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rn=class s extends Ht{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(n+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(n+E*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],R=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,E),(p!==i-1||l<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class s extends Ht{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let x=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let x=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,_=(n+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $s=class s extends Ht{constructor(t=new $o(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new wt,h=new I,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),p()}function m(v){h=t.getPointAt(v/e,h);let y=o.normals[v],R=o.binormals[v];for(let E=0;E<=n;E++){let S=E/n*Math.PI*2,A=Math.sin(S),b=-Math.cos(S);l.x=b*y.x+A*R.x,l.y=b*y.y+A*R.y,l.z=b*y.z+A*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=n;y++){let R=(n+1)*(v-1)+(y-1),E=(n+1)*v+(y-1),S=(n+1)*v+y,A=(n+1)*(v-1)+y;g.push(R,E,A),g.push(E,S,A)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=n;y++)c.x=v/e,c.y=y/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new $x[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Jo=class extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ne=class extends Wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Se,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends Ne{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Br=class extends Wi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Se,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Le=class extends Wi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Se,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ao(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Js=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let o;i:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break e}o=e.length;break i}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}o=i,i=0;break i}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends Js{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case Jh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*i-e;break;case Jh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+_*o[c+R]+v*o[l+R]+y*o[u+R];return r}},$c=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zc=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Zx(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=_c;var as=class extends Yi{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Do;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Yi{};Jc.prototype.ValueTypeName="color";var Kc=class extends Yi{};Kc.prototype.ValueTypeName="number";var jc=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)ce.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends Yi{InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Yi{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Do;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Yi{};Qc.prototype.ValueTypeName="vector";var th=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Jx=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jo=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new Gt,Qu=new I,td=new I,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ed=new Gt,Sr=new I,Nl=new I,ih=class extends Qo{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Sr),Nl.copy(i.position),Nl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Nl),i.updateMatrixWorld(),n.makeTranslation(-Sr.x,-Sr.y,-Sr.z),ed.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed)}},Ks=class extends Or{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},nh=class extends Qo{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ea=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=id(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=id();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function id(){return performance.now()}var bh="\\[\\]\\.:\\/",Kx=new RegExp("["+bh+"]","g"),wh="[^"+bh+"]",jx="[^"+bh.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",wh),ty=/(WCOD+)?/.source.replace("WCOD",jx),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),ny=new RegExp("^"+Qx+ty+ey+iy+"$"),sy=["material","materials","bones","map"],sh=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(t){let e=ny.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);sy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=sh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var nd=new Gt,ia=class{constructor(t,e,i=0,n=1/0){this.ray=new Vs(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(t,e=!0,i=[]){return rh(t,this,i,e),i.sort(sd),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)rh(t[n],this,i,e);return i.sort(sd),i}};function sd(s,t){return s.distance-t.distance}function rh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Et=(s,t,e)=>s<t?t:s>e?e:s,ry=s=>s<0?0:s>1?1:s,bt=(s,t,e)=>s+(t-s)*e,qt=(s,t,e)=>{let i=ry((e-s)/(t-s));return i*i*(3-2*i)},te=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),oy=s=>(s=(s+Math.PI)%(Math.PI*2),s<0&&(s+=Math.PI*2),s-Math.PI),Xn=(s,t,e,i)=>s+oy(t-s)*(1-Math.exp(-e*i)),Sd=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2;function cs(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function la(s,t,e){let i=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function ca(s,t,e=0){let i=Math.floor(s),n=Math.floor(t),r=s-i,o=t-n,a=r*r*(3-2*r),l=o*o*(3-2*o),c=la(i,n,e),h=la(i+1,n,e),u=la(i,n+1,e),d=la(i+1,n+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+d)*a*l}function hs(s,t,e=4,i=0){let n=0,r=.5,o=1,a=0;for(let l=0;l<e;l++)n+=r*ca(s*o,t*o,i+l*17),a+=r,r*=.5,o*=2.03;return n/a}function Td(s){let t=s.length,e=new Array(t);for(let i=0;i<t;i++){let n=s[Math.max(0,i-1)],r=s[Math.min(t-1,i+1)];e[i]=r[0]===n[0]?0:(r[1]-n[1])/(r[0]-n[0])}return i=>{if(i<=s[0][0])return s[0][1];if(i>=s[t-1][0])return s[t-1][1];let n=0;for(;i>s[n+1][0];)n++;let r=s[n][0],o=s[n+1][0],a=o-r,l=(i-r)/a,c=l*l,h=c*l;return(2*h-3*c+1)*s[n][1]+(h-2*c+l)*a*e[n]+(-2*h+3*c)*s[n+1][1]+(h-c)*a*e[n+1]}}var ne=s=>Math.round(s).toLocaleString("en-US");var ay="https://sdk.crazygames.com/crazygames-sdk-v3.js",Ad=s=>new Promise(t=>setTimeout(t,s));function ly(){let s=/(^|\.)crazygames\.[a-z.]+$/i;try{if(s.test(location.hostname))return!0}catch{}try{let t=location.ancestorOrigins;if(t){for(let e=0;e<t.length;e++)if(s.test(new URL(t[e]).hostname))return!0}}catch{}try{if(document.referrer&&s.test(new URL(document.referrer).hostname))return!0}catch{}return!1}function cy(){return new Promise(s=>{let t=document.createElement("script");t.src=ay,t.onload=()=>s(!0),t.onerror=()=>{t.remove(),s(!1)},document.head.appendChild(t)})}var ke={api:null,active:!1,platform:ly(),environment:"none",playing:!1,loading:!1,muted:!1,onMute:null,device:null,async init(){if(this.platform)for(let s=0;;s++){try{if(window.CrazyGames&&window.CrazyGames.SDK||await cy(),window.CrazyGames&&window.CrazyGames.SDK)return await window.CrazyGames.SDK.init(),this.finish(window.CrazyGames.SDK)}catch{}this.onRetry&&this.onRetry(s+1),await Ad(Math.min(1e3*2**Math.min(s,4),15e3))}try{if(!(window.CrazyGames&&window.CrazyGames.SDK))return this.finish(null);let s=await Promise.race([window.CrazyGames.SDK.init().then(()=>!0,()=>!1),Ad(3500).then(()=>!1)]);return this.finish(s?window.CrazyGames.SDK:null)}catch{return this.finish(null)}},finish(s){if(this.api=s,this.environment=s?s.environment:"none",this.active=!!s&&(this.environment==="crazygames"||this.environment==="local"),this.active){try{this.muted=!!s.game.settings.muteAudio,s.game.addSettingsChangeListener(t=>{this.muted=!!t.muteAudio,this.onMute&&this.onMute(this.muted)})}catch{}try{this.device=s.info.systemInfo.device.type||null}catch{this.device=null}}return this.active},call(s){if(this.active)try{s(this.api)}catch{}},loadingStart(){this.loading||(this.loading=!0,this.call(s=>s.game.loadingStart()))},loadingStop(){this.loading&&(this.loading=!1,this.call(s=>s.game.loadingStop()))},gameplayStart(){this.playing||(this.playing=!0,this.call(s=>s.game.gameplayStart()))},gameplayStop(){this.playing&&(this.playing=!1,this.call(s=>s.game.gameplayStop()))},happytime(){this.call(s=>s.game.happytime())},getItem(s){if(this.active)try{let t=this.api.data.getItem(s);if(t!=null)return t}catch{}try{return localStorage.getItem(s)}catch{return null}},setItem(s,t){if(this.active)try{this.api.data.setItem(s,t);return}catch{}try{localStorage.setItem(s,t)}catch{}}};var Rd=[["forward","Accelerate"],["back","Brake / Reverse"],["left","Steer left"],["right","Steer right"],["boost","Boost / Climb"],["shift","Drift / Descend"],["fly","Flight on / off"],["rollL","Roll left"],["rollR","Roll right"],["reset","Reset car"],["look","Look back"],["photo","Photo mode"],["pause","Pause"]],Wr={forward:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],boost:["Space"],shift:["ShiftLeft","ShiftRight"],fly:["KeyF"],rollL:["KeyQ"],rollR:["KeyE"],reset:["KeyR"],look:["KeyC"],photo:["KeyP"],pause:["Escape"]};function us(s){if(!s)return"\u2014";let t={Space:"Space",ShiftLeft:"Shift",ShiftRight:"R Shift",ControlLeft:"Ctrl",ControlRight:"R Ctrl",AltLeft:"Alt",AltRight:"R Alt",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Enter:"Enter",Backspace:"Backspace",Tab:"Tab"};return t[s]?t[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?"Num "+s.slice(6):s}var ha=class{constructor(t,e){this.canvas=t,this.keys=e,this.down=new Set,this.pressed=new Set,this.state={steer:0,throttle:0,boost:!1,shift:!1,roll:0,fly:!1,boostPressed:!1,look:!1},this.dragX=0,this.dragY=0,this.zoom=0,this.pinch=0,this.touch={active:!1,joy:null,jx:0,jy:0,boost:!1,shift:!1,fly:!1,roll:!1,drag:null},this.isTouch=!1,this.device="kb",this.onDevice=null,this.nav={t:0,held:""},this.pad=null,this.capture=null,this.enabled=!0,this.padPrev=[],this.onTouchMode=null,addEventListener("keydown",l=>{if(this.capture){l.preventDefault();let c=this.capture;this.capture=null,c(l.code);return}l.target&&/INPUT|SELECT|TEXTAREA/.test(l.target.tagName)&&l.target.offsetParent!==null||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(l.code)&&l.preventDefault(),l.repeat||this.pressed.add(l.code),this.down.add(l.code),this.setDevice("kb"))}),addEventListener("keyup",l=>this.down.delete(l.code)),addEventListener("blur",()=>{this.down.clear(),this.touch.boost=this.touch.shift=!1,this.touch.joy=null});let i=!1;t.addEventListener("mousedown",l=>{(l.button===0||l.button===2)&&(i=!0),this.setDevice("kb")}),addEventListener("mouseup",()=>{i=!1}),addEventListener("mousemove",l=>{i&&(this.dragX+=l.movementX,this.dragY+=l.movementY)}),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom+=Math.sign(l.deltaY)},{passive:!1}),t.addEventListener("contextmenu",l=>l.preventDefault());let n=this.touch,r=l=>{this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode(!0)),this.setDevice("touch");for(let c of l.changedTouches)this.joyEnabled&&!n.joy&&c.clientX<innerWidth*.46&&c.clientY>innerHeight*.25?(n.joy={id:c.identifier,x:c.clientX,y:c.clientY},n.jx=n.jy=0,this.onJoy&&this.onJoy(n.joy,0,0,!0)):n.drag?n.drag2||(n.drag2={id:c.identifier,x:c.clientX,y:c.clientY},n.pinchD=Math.hypot(n.drag.x-c.clientX,n.drag.y-c.clientY)):n.drag={id:c.identifier,x:c.clientX,y:c.clientY};l.preventDefault()},o=l=>{for(let c of l.changedTouches){if(n.joy&&c.identifier===n.joy.id){let u=(c.clientX-n.joy.x)/58,d=(c.clientY-n.joy.y)/58,f=Math.hypot(u,d);f>1&&(u/=f,d/=f),n.jx=u,n.jy=-d,this.onJoy&&this.onJoy(n.joy,u,d,!0)}else n.drag&&c.identifier===n.drag.id?(n.drag2||(this.dragX+=(c.clientX-n.drag.x)*1.4,this.dragY+=(c.clientY-n.drag.y)*1.4),n.drag.x=c.clientX,n.drag.y=c.clientY):n.drag2&&c.identifier===n.drag2.id&&(n.drag2.x=c.clientX,n.drag2.y=c.clientY);if(n.drag&&n.drag2){let h=Math.hypot(n.drag.x-n.drag2.x,n.drag.y-n.drag2.y);this.pinch+=(n.pinchD-h)*.02,n.pinchD=h}}l.preventDefault()},a=l=>{for(let c of l.changedTouches)n.joy&&c.identifier===n.joy.id&&(n.joy=null,n.jx=n.jy=0,this.onJoy&&this.onJoy(null,0,0,!1)),n.drag&&c.identifier===n.drag.id?(n.drag=n.drag2||null,n.drag2=null):n.drag2&&c.identifier===n.drag2.id&&(n.drag2=null)};t.addEventListener("touchstart",r,{passive:!1}),t.addEventListener("touchmove",o,{passive:!1}),t.addEventListener("touchend",a),t.addEventListener("touchcancel",a),this.joyEnabled=!0}bindButton(t,e){let i=this.touch,n=o=>{o.preventDefault(),this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode(!0)),i[e]=!0,(e==="fly"||e==="roll")&&(i[e+"Edge"]=!0),t.classList.add("on")},r=o=>{o.preventDefault(),i[e]=!1,t.classList.remove("on")};t.addEventListener("touchstart",n,{passive:!1}),t.addEventListener("touchend",r,{passive:!1}),t.addEventListener("touchcancel",r,{passive:!1}),t.addEventListener("mousedown",n),t.addEventListener("mouseup",r),t.addEventListener("mouseleave",o=>{i[e]&&r(o)})}setDevice(t){t!==this.device&&(this.device=t,this.onDevice&&this.onDevice(t))}rumble(t,e=120){try{this.device==="pad"&&this.pad&&this.pad.vibrationActuator?this.pad.vibrationActuator.playEffect("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*.7)}):this.device==="touch"&&navigator.vibrate&&t>.35&&navigator.vibrate(Math.round(e*.6))}catch{}}held(t){let e=this.keys[t];if(!e)return!1;for(let i of e)if(i&&this.down.has(i))return!0;return!1}hit(t){let e=this.keys[t];if(!e)return!1;for(let i of e)if(i&&this.pressed.has(i))return!0;return!1}poll(t){let e=this.state,i=this.touch,n=(this.held("right")?1:0)-(this.held("left")?1:0),r=(this.held("forward")?1:0)-(this.held("back")?1:0),o=this.held("boost"),a=this.held("shift"),l=(this.held("rollR")?1:0)-(this.held("rollL")?1:0),c=this.hit("fly"),h=this.hit("boost"),u={pause:this.hit("pause"),photo:this.hit("photo"),reset:this.hit("reset")};if(e.look=this.held("look"),i.joy){let m=(p,_)=>Math.abs(p)<_?0:(p-Math.sign(p)*_)/(1-_);n=Et(n+m(i.jx,.12),-1,1),r=Et(r+m(i.jy,.2)*1.25,-1,1)}i.boost&&(o=!0,i.boostWas||(h=!0)),i.boostWas=i.boost,i.shift&&(a=!0),i.flyEdge&&(t?this.rollHold={dir:n<-.1?-1:1,t:6}:c=!0,i.flyEdge=!1),this.rollHold&&(l=this.rollHold.dir,--this.rollHold.t<=0&&(this.rollHold=null));let d={up:this.pressed.has("ArrowUp"),down:this.pressed.has("ArrowDown"),left:this.pressed.has("ArrowLeft"),right:this.pressed.has("ArrowRight"),ok:this.pressed.has("Enter")||this.pressed.has("NumpadEnter"),back:!1},f="",g=navigator.getGamepads?navigator.getGamepads():[];this.pad=null;for(let m of g){if(!m||!m.connected)continue;this.pad=m;let p=A=>m.buttons[A]&&m.buttons[A].pressed,_=A=>m.buttons[A]?m.buttons[A].value:0,v=this.padPrev,y=A=>p(A)&&!v[A],R=Math.abs(m.axes[0]||0)>.15?m.axes[0]:0,E=Math.abs(m.axes[1]||0)>.35?m.axes[1]:0;(m.buttons.some((A,b)=>A.pressed&&b!==16)||m.axes.some(A=>Math.abs(A)>.5))&&this.setDevice("pad"),n=Et(n+R,-1,1);let S=_(7)-_(6);r=Et(r+(Math.abs(S)>.05?S:-E),-1,1),p(0)&&(o=!0,v[0]||(h=!0)),p(1)&&(a=!0),y(2)&&(c=!0),p(3)&&(e.look=!0),l=Et(l+(p(5)?1:0)-(p(4)?1:0),-1,1),y(9)&&(u.pause=!0),y(8)&&(u.photo=!0),y(10)&&(u.reset=!0),Math.abs(m.axes[2]||0)>.2&&(this.dragX+=m.axes[2]*14),Math.abs(m.axes[3]||0)>.2&&(this.dragY+=m.axes[3]*10),y(0)&&(d.ok=!0),y(1)&&(d.back=!0),f=p(12)||(m.axes[1]||0)<-.6?"up":p(13)||(m.axes[1]||0)>.6?"down":p(14)||(m.axes[0]||0)<-.6?"left":p(15)||(m.axes[0]||0)>.6?"right":"",this.padPrev=m.buttons.map(A=>A.pressed);break}let x=performance.now();return f?f!==this.nav.held?(this.nav.held=f,this.nav.t=x+380,d[f]=!0):x>this.nav.t&&(this.nav.t=x+150,d[f]=!0):this.nav.held="",(d.up||d.down||d.left||d.right||d.ok||d.back)&&(u.nav=d),e.steer=n,e.throttle=r,e.boost=o,e.shift=a,e.roll=l,e.fly=c,e.boostPressed=h,this.pressed.clear(),u}takeDrag(){let t={x:this.dragX,y:this.dragY,zoom:this.zoom+this.pinch};return this.dragX=this.dragY=this.zoom=this.pinch=0,t}};var Cd="flying-roadster-save-v1",tr=()=>({points:0,paint:"white",unlocked:["white"],stats:{bestCombo:0,topSpeed:0,longestAir:0,rings:0,launches:0,pads:[],flips:0,spins:0,rolls:0,near:0,under:0,chains:[],driftBest:0,skim:0,maxAlt:0},done:[],hints:{},settings:{mute:!1,weather:"auto",master:.8,music:.55,sfx:.9,quality:"auto",cinematic:!0,units:"kmh",time:"sunset",sens:1,shake:!0},keys:JSON.parse(JSON.stringify(Wr))}),ct={data:tr(),timer:null,load(){let s=tr();try{let t=ke.getItem(Cd);if(t){let e=JSON.parse(t);Object.assign(s,e),s.stats=Object.assign(tr().stats,e.stats),s.settings=Object.assign(tr().settings,e.settings),s.keys=Object.assign(tr().keys,e.keys),s.hints=e.hints||{},Array.isArray(s.done)||(s.done=[]),Array.isArray(s.stats.chains)||(s.stats.chains=[]),(!Array.isArray(s.unlocked)||!s.unlocked.includes("white"))&&(s.unlocked=["white"])}}catch{}return this.data=s,s},flush(){clearTimeout(this.timer),this.timer=null;try{ke.setItem(Cd,JSON.stringify(this.data))}catch{}},touch(){this.timer||(this.timer=setTimeout(()=>this.flush(),1500))},reset(){let s={settings:this.data.settings,keys:this.data.keys};this.data=Object.assign(tr(),s),this.flush()}};var ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hy=new Ws(-1,1,1,-1,0,1),Eh=class extends Ht{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},uy=new Eh,Yn=class{constructor(t){this._mesh=new lt(uy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var er=class extends Ei{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wn.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xr=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},da=class extends Ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new wt);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new er(ua),this.copyPass.material.blending=en,this.clock=new ea}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xr!==void 0&&(o instanceof Xr?i=!0:o instanceof da&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pa=class extends Ei{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Pd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ir=class s extends Ei{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new it(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new je(r,o,{type:bi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new je(r,o,{type:bi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Pd;this.highPassUniforms=Wn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ua;this.copyUniforms=Wn.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:le,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new it,this.oldClearAlpha=1,this.basic=new Lt,this.fsQuad=new Yn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ir.BlurDirectionX=new wt(1,0);ir.BlurDirectionY=new wt(0,1);var Id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ma=class extends Ei{constructor(){super();let t=Id;this.uniforms=Wn.clone(t.uniforms),this.material=new Jo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ch?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dy={low:{ratio:1,bloom:!1,shadows:0,msaa:0,treeShadows:!1,trees:.4},medium:{ratio:1.5,bloom:!0,shadows:1024,msaa:0,treeShadows:!1,trees:.7},high:{ratio:2,bloom:!0,shadows:2048,msaa:4,treeShadows:!0,trees:1}},fy={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uStrength; varying vec2 vUv;
    void main() {
      vec2 d = vUv - vec2(0.5, 0.52);
      float r = length(d);
      vec4 acc = vec4(0.0);
      float amt = uStrength * 0.11 * smoothstep(0.08, 0.6, r);
      for (int i = 0; i < 10; i++) acc += texture2D(tDiffuse, vUv - d * amt * (float(i) / 9.0));
      acc /= 10.0;
            gl_FragColor = acc;
    }`},ga=class{constructor(t){this.canvas=t;let e=this.renderer=new Go({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});e.toneMapping=Hr,e.outputColorSpace=ze,e.shadowMap.enabled=!0,e.shadowMap.type=oh,this.mobile=matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),this.setting="auto",this.tierName=this.mobile?"medium":"high",this.scale=1,this.composer=null,this.frameAcc=0,this.frameN=0,this.slowStreak=0,this.fastStreak=0,this.bloomStrength=.5,this.radial=0,this.w=1,this.h=1}get tier(){return dy[this.tierName]}init(t,e,i){this.scene=t,this.camera=e,this.world=i,this.apply()}setQuality(t){this.setting=t,this.tierName=t==="auto"?this.mobile?"medium":"high":t,this.scale=1,this.slowStreak=this.fastStreak=0,this.scene&&this.apply()}apply(){let t=this.tier,e=this.renderer,i=this.world.sky.sun;e.shadowMap.enabled=t.shadows>0,i.castShadow=t.shadows>0,t.shadows&&i.shadow.mapSize.x!==t.shadows&&(i.shadow.mapSize.set(t.shadows,t.shadows),i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null));for(let n of this.world.props.group.userData.trees||[])n.castShadow=t.treeShadows,n.count=Math.round(n.userData.full*t.trees);if(this.scene.traverse(n=>{if(n.material){let r=Array.isArray(n.material)?n.material:[n.material];for(let o of r)o.needsUpdate=!0}}),this.onTier&&this.onTier(this.tierName),this.composer&&(this.composer.dispose(),this.composer=null),t.bloom){let n=new je(4,4,{type:bi,samples:t.msaa}),r=this.composer=new fa(e,n);r.addPass(new pa(this.scene,this.camera)),this.bloom=new ir(new wt(256,256),this.bloomStrength,.6,1);let o=this.bloom.materialHighPassFilter;o.fragmentShader=o.fragmentShader.replace("gl_FragColor = mix( outputColor, texel, alpha );","vec4 safe = mix( outputColor, texel, alpha ); if ( any( isnan( safe ) ) || any( isinf( safe ) ) ) safe = vec4( 0.0 ); gl_FragColor = min( safe, vec4( 4.5 ) );"),o.needsUpdate=!0,r.addPass(this.bloom),this.radialPass=new er(fy),this.radialPass.enabled=!1,r.addPass(this.radialPass),r.addPass(new ma)}this.resize(!0)}resize(t){let e=this.canvas.clientWidth||innerWidth,i=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,this.tier.ratio)*this.scale;!t&&e===this.w&&i===this.h&&n===this.ratio||(this.w=e,this.h=i,this.ratio=n,this.renderer.setPixelRatio(n),this.renderer.setSize(e,i,!1),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(e,i)),this.camera.aspect=e/i,this.camera.updateProjectionMatrix())}benchmark(){if(this.setting!=="auto")return;let t=this.renderer.getContext();for(let e=0;e<2;e++){let i=0;for(let n=0;n<3;n++){let r=performance.now();this.render(),t.finish();let o=performance.now()-r;n>0&&(i=Math.max(i,o))}if(i>30&&this.tierName==="high")this.tierName="medium",this.apply();else if(i>40&&this.tierName==="medium")this.tierName="low",this.apply();else break}}adapt(t){if(this.setting!=="auto"||t>.25||(this.frameAcc+=t,this.frameN++,this.frameAcc<.9))return;let e=this.frameAcc/this.frameN;this.frameAcc=0,this.frameN=0,e>1/48?(this.slowStreak+=e>1/28?2:1,this.fastStreak=0):e<1/57?(this.fastStreak++,this.slowStreak=0):this.slowStreak=this.fastStreak=0,this.slowStreak>=2?(this.slowStreak=0,this.scale>.72?(this.scale=Math.max(.7,this.scale-.15),this.resize(!0)):this.tierName==="high"?(this.tierName="medium",this.scale=1,this.apply()):this.tierName==="medium"?(this.tierName="low",this.scale=1,this.apply()):this.scale>.55&&(this.scale=.55,this.resize(!0))):this.fastStreak>=10&&this.scale<1&&(this.fastStreak=0,this.scale=Math.min(1,this.scale+.15),this.resize(!0))}render(){if(this.resize(!1),this.composer){let t=this.world.sky;this.bloom.strength=t.studio?.38:t.v.bloom,this.bloom.threshold=t.studio?1.6:t.v.bloomT,this.bloom.radius=t.studio?.35:.6,this.radialPass.enabled=this.radial>.01,this.radialPass.uniforms.uStrength.value=this.radial,this.composer.render()}else this.renderer.render(this.scene,this.camera)}snapshot(){this.render();let t=document.createElement("canvas");return t.width=this.canvas.width,t.height=this.canvas.height,t.getContext("2d").drawImage(this.canvas,0,0),t}};var se={x:-200,z:-820,r:780,h:300,summitY:262,summitR:46},Ue={x:-40,z:840,rx:330,rz:640},di={x:-900,z:1430,r:190,h:20},Li={x:1010,z:-990,r:430,h:62},ue={x0:-1640,x1:-510,z0:240,z1:520,y:14},re={x0:-1604,x1:-598,z:380,halfW:20},Tn={x:-569,z:380,yaw:Math.PI/2,len:54,halfW:9,h:10.5,curve:1.85},Dt={x0:511,z0:101,n:9,pitch:82,street:18,y:7};Dt.x1=Dt.x0+Dt.n*Dt.pitch;Dt.z1=Dt.z0+Dt.n*Dt.pitch;var Be={x:-1150,z:380,yaw:Math.PI/2},xa=Math.atan2(.5,.82);var Sh=(s,t,e,i,n,r)=>Math.hypot(Math.max(e-s,0,s-n),Math.max(i-t,0,t-r));function Ld(s,t,e,i,n,r,o,a,l){let c=Sh(t,e,i,n,r,o);return c>=l?s:bt(a,s,qt(0,l,c))}function va(s,t){let e=Math.hypot(s,t),i=(hs(s*.0011+3.1,t*.0011-7.7,3,11)-.5)*520,n=qt(1800,1180,e+i),r=-30+n*44;r+=n*n*(hs(s*.0021+20,t*.0021+9,4,5)-.42)*85,r+=n*(hs(s*.012,t*.012,2,31)-.5)*5;let o=Math.hypot(s-se.x,t-se.z)/se.r;if(o<1){let u=1-o,d=u*u*(3-2*u),f=1-Math.abs(hs(s*.0042+50,t*.0042-20,3,77)*2-1);r+=d*se.h*(.8+.2*f)}let a=Math.hypot(s-Li.x,t-Li.z)/Li.r;if(a<1){let u=1-a;r+=u*u*(3-2*u)*Li.h*(.4+.6*n)}let l=Math.hypot((s-Ue.x)/Ue.rx,(t-Ue.z)/Ue.rz);r=bt(r,-16,qt(1.22,.8,l));let c=Math.hypot(s-di.x,t-di.z);c<di.r&&(r=Math.max(r,-6+(di.h+6)*qt(di.r,di.r*.3,c))),r>0&&r<7&&(r=7*Math.pow(r/7,1.9)),r=Ld(r,s,t,ue.x0,ue.z0,ue.x1,ue.z1,ue.y,80),r=Ld(r,s,t,Dt.x0-24,Dt.z0-24,Dt.x1+24,Dt.z1+24,Dt.y,90);let h=Math.hypot(s-se.x,t-se.z);return h<se.summitR+70&&(r=bt(se.summitY,r,qt(se.summitR,se.summitR+70,h))),r}var on=s=>new it(s),Si={seabed:on("#1d5e6b"),wetSand:on("#c9b083"),sand:on("#e6cf9f"),grassA:on("#86a75a"),grassB:on("#5f9150"),dry:on("#b3ab66"),rock:on("#8d8176"),rockDark:on("#6f6660"),peak:on("#c4b8aa"),pave:on("#878b92")},ya=class{constructor(t){let e=this.n=320;this.size=4e3,this.half=4e3/2,this.cell=4e3/e;let i=e+1,n=this.h=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++)n[r*i+o]=va(-this.half+o*this.cell,-this.half+r*this.cell);this.flatten(t)}flatten(t){let e=this.n+1,i=this.h,n=new Float32Array(i.length).fill(9),r=new Float32Array(i.length);for(let o of t){let a=o.halfW+9,l=o.halfW+44;for(let c of o.pts){if(c.bridge)continue;let h=Math.max(0,Math.floor((c.x-l+this.half)/this.cell)),u=Math.min(e-1,Math.ceil((c.x+l+this.half)/this.cell)),d=Math.max(0,Math.floor((c.z-l+this.half)/this.cell)),f=Math.min(e-1,Math.ceil((c.z+l+this.half)/this.cell));for(let g=d;g<=f;g++)for(let x=h;x<=u;x++){let m=(Math.hypot(-this.half+x*this.cell-c.x,-this.half+g*this.cell-c.z)-a)/(l-a),p=g*e+x;m<n[p]&&(n[p]=m,r[p]=c.y)}}}for(let o=0;o<i.length;o++)n[o]<1&&(i[o]=bt(r[o],i[o],qt(0,1,n[o])))}heightAt(t,e){let i=this.n,n=i+1,r=(t+this.half)/this.cell,o=(e+this.half)/this.cell;if(r<0||o<0||r>=i||o>=i)return-30;let a=r|0,l=o|0,c=r-a,h=o-l,u=l*n+a,d=this.h,f=d[u],g=d[u+1],x=d[u+n],m=d[u+n+1];return c+h<=1?f+(g-f)*c+(x-f)*h:m+(x-m)*(1-c)+(g-m)*(1-h)}normalAt(t,e,i){return i.set(this.heightAt(t-2.5,e)-this.heightAt(t+2.5,e),2*2.5,this.heightAt(t,e-2.5)-this.heightAt(t,e+2.5)),i.normalize()}buildMesh(){let t=this.n,e=t+1,i=this.h,n=new Float32Array(e*e*3),r=new Float32Array(e*e*3),o=new it,a=new it;for(let d=0;d<e;d++)for(let f=0;f<e;f++){let g=d*e+f,x=-this.half+f*this.cell,m=-this.half+d*this.cell,p=i[g];n[g*3]=x,n[g*3+1]=p,n[g*3+2]=m;let _=i[d*e+Math.max(0,f-1)],v=i[d*e+Math.min(t,f+1)],y=i[Math.max(0,d-1)*e+f],R=i[Math.min(t,d+1)*e+f],E=Math.hypot(v-_,R-y)/(2*this.cell),S=ca(x*.006,m*.006,3),A=ca(x*.031,m*.031,9);p<.4?o.copy(Si.wetSand).lerp(Si.seabed,qt(.4,-7,p)):p<3.4+S*1.5?o.copy(Si.sand).lerp(Si.wetSand,qt(1.4,.4,p)):(o.copy(Si.grassA).lerp(Si.grassB,qt(.3,.7,S)).lerp(Si.dry,qt(.55,.95,A)*.6),o.lerp(Si.sand,qt(6.5,3.4,p)*.7),a.copy(Si.rock).lerp(Si.rockDark,A),o.lerp(a,qt(.34,.58,E+A*.08)),o.lerp(Si.peak,qt(170,255,p+S*40)*.85));let b=Sh(x,m,Dt.x0-10,Dt.z0-10,Dt.x1+10,Dt.z1+10);b<30&&o.lerp(Si.pave,qt(30,0,b));let M=Sh(x,m,ue.x0+10,ue.z0+10,ue.x1-10,ue.z1-10);M<40&&p>6&&o.lerp(Si.dry,qt(40,0,M)*.75),o.multiplyScalar(.94+A*.12),r[g*3]=o.r,r[g*3+1]=o.g,r[g*3+2]=o.b}let l=new Uint32Array(t*t*6),c=0;for(let d=0;d<t;d++)for(let f=0;f<t;f++){let g=d*e+f,x=g+1,m=g+e,p=m+1;l[c++]=g,l[c++]=m,l[c++]=x,l[c++]=x,l[c++]=m,l[c++]=p}let h=new Ht;h.setAttribute("position",new ye(n,3)),h.setAttribute("color",new ye(r,3)),h.setIndex(new ye(l,1)),h.computeVertexNormals(),this.colors=r;let u=new lt(h,new Le({vertexColors:!0,flatShading:!0}));return u.receiveShadow=!0,u.matrixAutoUpdate=!1,u}buildHeightTexture(){let t=this.n+1,e=new Uint8Array(t*t);for(let n=0;n<e.length;n++)e[n]=Et(Math.round((this.h[n]+16)/32*255),0,255);let i=new zr(e,t,t,Vr,Gi);return i.magFilter=i.minFilter=Pi,i.needsUpdate=!0,i}};var oi=.15;function py(){let s=[[-100,-60],[-112,-150]],t=1.42,e=1.62,i=24;for(let n=0;n<=i;n++){let r=n/i,o=t+r*e*Math.PI*2,a=bt(640,se.summitR-10,Math.pow(r,.92));s.push([se.x+Math.cos(o)*a,se.z+Math.sin(o)*a])}return s}var my=[{id:"coast",closed:!0,halfW:9,lanes:4,deck:15,pts:[[-440,150],[-405,430],[-470,760],[-545,1040],[-380,1172],[-40,1178],[300,1172],[560,1050],[900,945],[1230,935],[1345,700],[1345,300],[1290,-150],[1140,-600],[820,-800],[500,-560],[250,-250],[-100,-60],[-330,40]]},{id:"summit",halfW:6.5,lanes:2,deck:8,join:"coast",endY:se.summitY,pts:py()},{id:"cape",halfW:6.5,lanes:2,deck:7,join:"coast",pts:[[-545,1040],[-660,1180],[-790,1320],[di.x+26,di.z-34]]},{id:"airlink",halfW:6.5,lanes:2,deck:8,join:"coast",pts:[[-440,150],[-505,196],[-572,246],[-606,300]]}];function gy(s,t,e){let i=new nn(s.pts.map(f=>new I(f[0],0,f[1])),!!s.closed,"centripetal"),n=Math.ceil(i.getLength()/5),r=i.getSpacedPoints(n);s.closed&&r.pop();let o=r.length,a=r.map(f=>({x:f.x,z:f.z,y:0,base:t(f.x,f.z),bridge:!1,nx:0,nz:0,s:0})),l=a.map(f=>f.base<-.6?Math.max(s.deck,f.base):Math.max(f.base,3.2)),c=null,h=s.endY??null;if(s.join){let f=e.find(x=>x.id===s.join),g=1e9;for(let x of f.pts){let m=Math.hypot(x.x-a[0].x,x.z-a[0].z);m<g&&(g=m,c=x.y)}}let u=8;for(let f=0;f<9;f++){let g=new Array(o);for(let x=0;x<o;x++){let m=0;for(let p=-u;p<=u;p++){let _=s.closed?(x+p+o)%o:Math.min(o-1,Math.max(0,x+p));m+=l[_]}g[x]=m/(2*u+1)}if(l=g,c!==null)for(let x=0;x<10;x++)l[x]=bt(c,l[x],qt(0,10,x));if(h!==null)for(let x=0;x<10;x++)l[o-1-x]=bt(h,l[o-1-x],qt(0,10,x))}let d=0;for(let f=0;f<o;f++){let g=a[f],x=a[s.closed?(f-1+o)%o:Math.max(0,f-1)],m=a[s.closed?(f+1)%o:Math.min(o-1,f+1)],p=m.x-x.x,_=m.z-x.z,v=Math.hypot(p,_)||1;g.tx=p/v,g.tz=_/v,g.nx=_/v,g.nz=-p/v,g.y=l[f],g.bridge=g.y-g.base>4.2&&g.base<2.5,f>0&&(d+=Math.hypot(g.x-a[f-1].x,g.z-a[f-1].z)),g.s=d}return{id:s.id,halfW:s.halfW,lanes:s.lanes,closed:!!s.closed,pts:a}}function xy(s){let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d");e.fillStyle="#3b3e46",e.fillRect(0,0,256,256);for(let n=0;n<2600;n++){let r=50+Math.random()*30;e.fillStyle=`rgba(${r},${r+2},${r+8},0.35)`,e.fillRect(Math.random()*256,Math.random()*256,2,2)}e.fillStyle="#e9e6dc",e.fillRect(12,0,5,256),e.fillRect(239,0,5,256),s===4?(e.fillStyle="#e8b64a",e.fillRect(123,0,3.5,256),e.fillRect(130,0,3.5,256),e.fillStyle="#e9e6dc",e.fillRect(68,20,4,96),e.fillRect(184,20,4,96),e.fillRect(68,148,4,96),e.fillRect(184,148,4,96)):(e.fillStyle="#e8b64a",e.fillRect(125,16,6,100),e.fillRect(125,144,6,100));let i=new hi(t);return i.wrapS=vn,i.wrapT=Vi,i.colorSpace=ze,i.anisotropy=8,i}var _a=class{constructor(t,e){this.roads=[];let i=my.slice();e&&e-44>1010&&i.push({id:"pier",halfW:6.5,lanes:2,deck:7,join:"coast",pts:[[900,945],[893,990],[884,(990+e-44)/2],[880,e-44]]});for(let n of i)this.roads.push(gy(n,t,this.roads));this.cell=32,this.hash=new Map;for(let n of this.roads){let r=n.pts,o=r.length,a=n.closed?o:o-1;for(let l=0;l<a;l++){let c=r[l],h=r[(l+1)%o];if(c.bridge&&h.bridge)continue;let u=n.halfW+2,d=Math.floor((Math.min(c.x,h.x)-u)/this.cell),f=Math.floor((Math.max(c.x,h.x)+u)/this.cell),g=Math.floor((Math.min(c.z,h.z)-u)/this.cell),x=Math.floor((Math.max(c.z,h.z)+u)/this.cell),m={ax:c.x,az:c.z,bx:h.x,bz:h.z,w:n.halfW};for(let p=g;p<=x;p++)for(let _=d;_<=f;_++){let v=_*4096+p,y=this.hash.get(v);y||this.hash.set(v,y=[]),y.push(m)}}}}surfaceAt(t,e){let i=this.hash.get(Math.floor(t/this.cell)*4096+Math.floor(e/this.cell));if(!i)return 0;let n=0;for(let r=0;r<i.length;r++){let o=i[r],a=o.bx-o.ax,l=o.bz-o.az,c=((t-o.ax)*a+(e-o.az)*l)/(a*a+l*l);c=c<0?0:c>1?1:c;let h=Math.hypot(t-o.ax-a*c,e-o.az-l*c);if(h<o.w+.9){let u=h<o.w-.3?1:(o.w+.9-h)/1.2;u>n&&(n=u)}}return n}buildMeshes(t){let e=new Jt,i={2:[],4:[]};for(let n of this.roads)i[n.lanes].push(n);for(let n of[4,2]){let r=[],o=[],a=[];for(let u of i[n]){let d=u.pts,f=d.length,g=u.closed?f+1:f,x=r.length/3,m=d[f-1].s+5;for(let p=0;p<g;p++){let _=d[p%f],v=p===f?m:_.s;for(let y=0;y<5;y++){let R=(y-2)/2,E=_.x+_.nx*R*u.halfW,S=_.z+_.nz*R*u.halfW,A=_.bridge?_.y+oi:Math.max(t.heightAt(E,S),_.y-.4)+oi;r.push(E,A,S),o.push(y/4,v/24)}if(p>0){let y=x+(p-1)*5,R=x+p*5;for(let E=0;E<4;E++)a.push(y+E,y+E+1,R+E,R+E,y+E+1,R+E+1)}}}let l=new Ht;l.setAttribute("position",new Rt(r,3)),l.setAttribute("uv",new Rt(o,2)),l.setIndex(a),l.computeVertexNormals();let c=new Le({map:xy(n),polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),h=new lt(l,c);h.receiveShadow=!0,h.matrixAutoUpdate=!1,e.add(h)}return e}buildBridges(t,e){let i=[],a=[],l=null;for(let u of this.roads){let d=u.pts,f=d.length,g=[],x=()=>{if(g.length>1){let m=g[g.length-1].s-g[0].s,p=g[g.length>>1],_=Math.hypot(p.x-Ue.x,p.z-(Ue.z+Ue.rz*.52));u.id==="coast"&&m>200&&(!l||_<l.dist)&&(l={run:g.slice(),len:m,road:u,dist:_});let v=1e9;for(let y=0;y<g.length-1;y++){let R=g[y],E=g[y+1],S=(R.x+E.x)/2,A=(R.z+E.z)/2,b=Math.hypot(E.x-R.x,E.z-R.z),M=Math.atan2(E.x-R.x,E.z-R.z),L=R.y+oi,N=E.y+oi,z=u.halfW+.9;t.add({x:S,z:A,hx:z,hz:b/2+.35,yaw:M,y0:Math.min(L,N)-1.5,y1:L,y2:N,kind:"deck",quiet:!0});let B=-Math.atan2(N-L,b);i.push({x:S,y:(L+N)/2-1,z:A,sx:z*2,sy:1.5,sz:b+.5,yaw:M,pitch:B,color:12170410});for(let V of[-1,1]){let j=Math.cos(M)*V*(z-.3),H=-Math.sin(M)*V*(z-.3);t.add({x:S+j,z:A+H,hx:.32,hz:b/2+.35,yaw:M,y0:Math.min(L,N)-1.5,y1:L+.95,y2:N+.95,kind:"rail",quiet:!0}),i.push({x:S+j,y:(L+N)/2+.47,z:A+H,sx:.5,sy:.95,sz:b+.5,yaw:M,pitch:B,color:14209734})}v+=b;let q=e.heightAt(S,A);if(v>44&&(L+N)/2-q>3){v=0;let V=(L+N)/2-1.5,j=q-2;i.push({x:S,y:(V+j)/2,z:A,sx:z*1.3,sy:V-j,sz:2.6,yaw:M,pitch:0,color:5593183}),t.add({x:S,z:A,hx:z*.65,hz:1.3,yaw:M,y0:j,y1:V,kind:"pier"})}}}g=[]};for(let m=0;m<f;m++)d[m].bridge?g.push(d[m]):x();x()}let c=[];if(this.bayBridge=null,l){let u=l.run,d=l.road.halfW+2.6,f=v=>u[Math.round(v*(u.length-1))],g=78,x=[f(.27),f(.73)];for(let v of x){let y=Math.atan2(v.tx,v.tz),R=e.heightAt(v.x,v.z)-2;for(let E of[-1,1]){let S=v.x+v.nx*E*d,A=v.z+v.nz*E*d;i.push({x:S,y:(g+R)/2,z:A,sx:3.2,sy:g-R,sz:4.4,yaw:y,pitch:0,color:13191226}),t.add({x:S,z:A,hx:1.6,hz:2.2,yaw:y,y0:R,y1:g,kind:"tower"}),a.push([S,g+1.2,A])}for(let E of[g-3,v.y+30,v.y-4])i.push({x:v.x,y:E,z:v.z,sx:d*2,sy:E<v.y?3:2.4,sz:3.2,yaw:y,pitch:0,color:13191226}),E>v.y&&t.add({x:v.x,z:v.z,hx:d,hz:1.6,yaw:y,y0:E-1.2,y1:E+1.2,kind:"tower"})}let m=Math.round(.27*(u.length-1)),p=Math.round(.73*(u.length-1));for(let v of[-1,1]){let y=[];for(let R=0;R<u.length;R++){let E=u[R],S;if(R<=m)S=bt(E.y+2,g-2,Math.pow(R/m,1.7));else if(R>=p)S=bt(E.y+2,g-2,Math.pow((u.length-1-R)/(u.length-1-p),1.7));else{let A=(R-m)/(p-m)*2-1;S=bt(E.y+7,g-2,A*A)}y.push(new I(E.x+E.nx*v*d,S,E.z+E.nz*v*d))}c.push(y)}let _=f(.5);this.bayBridge={x:_.x,z:_.z,y:_.y,yaw:Math.atan2(_.tx,_.tz),halfW:l.road.halfW,len:l.len}}let h=new Jt;if(i.length){let u=new Te(1,1,1).toNonIndexed(),d=[],f=[],g=[],x=new Gt,m=new ce,p=new Se,_=new I,v=new I,y=new it,R=u.attributes.position,E=u.attributes.normal;for(let b of i){p.set(b.pitch,b.yaw,0,"YXZ"),m.setFromEuler(p),x.compose(_.set(b.x,b.y,b.z),m,v.set(b.sx,b.sy,b.sz)),y.set(b.color);for(let M=0;M<R.count;M++)_.fromBufferAttribute(R,M).applyMatrix4(x),v.fromBufferAttribute(E,M).applyQuaternion(m),d.push(_.x,_.y,_.z),f.push(v.x,v.y,v.z),g.push(y.r,y.g,y.b)}let S=new Ht;S.setAttribute("position",new Rt(d,3)),S.setAttribute("normal",new Rt(f,3)),S.setAttribute("color",new Rt(g,3));let A=new lt(S,new Le({vertexColors:!0}));A.castShadow=A.receiveShadow=!0,A.matrixAutoUpdate=!1,h.add(A)}if(c.length){let u=new Le({color:13191226}),d=[];for(let p of c){let _=new lt(new $s(new nn(p),90,.38,5,!1),u);_.matrixAutoUpdate=!1,h.add(_)}let f=l.run,g=l.road.halfW+2.6;for(let p=3;p<f.length-3;p+=3)for(let _=0;_<2;_++){let v=c[_][p],y=_?1:-1;d.push(v.x,v.y,v.z,f[p].x+f[p].nx*y*(g-1.6),f[p].y+1,f[p].z+f[p].nz*y*(g-1.6))}let x=new Ht;x.setAttribute("position",new Rt(d,3));let m=new Gn(x,new En({color:14198684,transparent:!0,opacity:.75}));m.matrixAutoUpdate=!1,h.add(m)}return this.beaconPositions=a,h}};var ds=class{constructor(){this.boxes=[],this.cell=64,this.grid=new Map}add(t){t.yaw=t.yaw||0,t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw),t.y2===void 0&&(t.y2=t.y1),t.curve=t.curve||1,t.top=Math.max(t.y1,t.y2),t.id=this.boxes.length,this.boxes.push(t);let e=Math.abs(t.c)*t.hx+Math.abs(t.s)*t.hz,i=Math.abs(t.s)*t.hx+Math.abs(t.c)*t.hz,n=6,r=Math.floor((t.x-e-n)/this.cell),o=Math.floor((t.x+e+n)/this.cell),a=Math.floor((t.z-i-n)/this.cell),l=Math.floor((t.z+i+n)/this.cell);for(let c=a;c<=l;c++)for(let h=r;h<=o;h++){let u=h*4096+c,d=this.grid.get(u);d||this.grid.set(u,d=[]),d.push(t)}return t}near(t,e){return this.grid.get(Math.floor(t/this.cell)*4096+Math.floor(e/this.cell))}static topAt(t,e){if(t.y1===t.y2)return t.y1;let i=(e+t.hz)/(2*t.hz);return i=i<0?0:i>1?1:i,t.y1+(t.y2-t.y1)*(t.curve===1?i:Math.pow(i,t.curve))}};var sr={clear:{label:"Clear",fog:1,sun:1,hemi:1,exp:1,cover:0,rain:0},rain:{label:"Rain",fog:3.2,sun:.32,hemi:.85,exp:.95,cover:.7,rain:1},fog:{label:"Fog",fog:8.5,sun:.5,hemi:1.05,exp:1.02,cover:.55,rain:0}};function Dd(s=Date.now()){let t=Math.floor(s/108e5),e=(Math.imul(t^1540483477,2654435761)>>>0)%100;return e<22?"rain":e<34?"fog":"clear"}var Ma=1500,nr={x:34,y:26,z:34},ba=class{constructor(t){this.p=new Float32Array(Ma*3);for(let i=0;i<Ma;i++)this.p[i*3]=(Math.random()-.5)*2*nr.x,this.p[i*3+1]=(Math.random()-.5)*2*nr.y,this.p[i*3+2]=(Math.random()-.5)*2*nr.z;let e=new Ht;this.pos=new ye(new Float32Array(Ma*6),3).setUsage(wi),e.setAttribute("position",this.pos),this.mat=new En({color:new it(.72,.78,.86),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new Gn(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.last=new I,this.amount=0,t.add(this.mesh)}update(t,e,i,n){if(this.amount=n?i:this.amount+(i-this.amount)*Math.min(1,t*1.5),this.mesh.visible=this.amount>.02,!this.mesh.visible){this.last.copy(e.position);return}this.mat.opacity=.42*this.amount;let r=e.position,o=r.x-this.last.x,a=r.y-this.last.y,l=r.z-this.last.z,c=o*o+a*a+l*l>400;this.last.copy(r);let h=34*t,u=this.p,d=this.pos.array,f=c||t<=0?0:o/t,g=c||t<=0?0:a/t,x=c||t<=0?0:l/t,m=-f*.012,p=1.3-g*.012,_=-x*.012,v=(y,R)=>y>R?y-2*R:y<-R?y+2*R:y;for(let y=0;y<Ma;y++){let R=y*3;u[R]=v(u[R]-(c?0:o),nr.x),u[R+1]=v(u[R+1]-h-(c?0:a),nr.y),u[R+2]=v(u[R+2]-(c?0:l),nr.z);let E=r.x+u[R],S=r.y+u[R+1],A=r.z+u[R+2],b=y*6;d[b]=E,d[b+1]=S,d[b+2]=A,d[b+3]=E+m,d[b+4]=S+p,d[b+5]=A+_}this.pos.needsUpdate=!0}};var wa=class extends Vn{constructor(){super();let t=new Te;t.deleteAttribute("uv");let e=new Ne({side:Xe}),i=new Ne,n=new Ks(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new lt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new lt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new lt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new lt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new lt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new lt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new lt(t,rr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new lt(t,rr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new lt(t,rr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new lt(t,rr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new lt(t,rr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new lt(t,rr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rr(s){let t=new Lt;return t.color.setScalar(s),t}var Ta={sunset:{label:"Golden hour",elev:.2,az:xa,sun:"#ffae6b",sunI:2.9,hemiSky:"#b4c0ee",hemiGround:"#c79a78",hemiI:1.7,zenith:"#25427f",mid:"#e88f78",horizon:"#ffcf96",glow:"#ff9a4d",disc:9,fog:"#eeb48e",fogD:205e-6,deep:"#144a63",shallow:"#3fa7a3",foam:"#ffe9d6",cloud:"#ffd9c2",cloudDark:"#c97f86",exposure:1,windows:.85,stars:0,bloom:.5,bloomT:2.3,lamps:1},day:{label:"Clear day",elev:.86,az:xa-.5,sun:"#fff3de",sunI:2.7,hemiSky:"#bcd4ff",hemiGround:"#a39d84",hemiI:1.2,zenith:"#2a66c4",mid:"#78b1ea",horizon:"#d3e9f7",glow:"#fff1cf",disc:9,fog:"#cfe3f3",fogD:15e-5,deep:"#0f5c8a",shallow:"#3fc2bb",foam:"#ffffff",cloud:"#ffffff",cloudDark:"#b9c8de",exposure:.95,windows:.12,stars:0,bloom:.32,bloomT:2.8,lamps:0},night:{label:"Night flight",elev:.62,az:xa+2.1,sun:"#9fb6ff",sunI:.8,hemiSky:"#4a5c9c",hemiGround:"#232838",hemiI:.95,zenith:"#040817",mid:"#0c1736",horizon:"#263763",glow:"#5a6fb5",disc:3.5,fog:"#141d3a",fogD:19e-5,deep:"#050f24",shallow:"#123a55",foam:"#b7c8ee",cloud:"#3a4672",cloudDark:"#1a2140",exposure:1.15,windows:2.3,stars:1,bloom:.75,bloomT:1,lamps:1.6}},or=["sunset","day","night"],Ea=["sun","hemiSky","hemiGround","zenith","mid","horizon","glow","fog","deep","shallow","foam","cloud","cloudDark"],Th=["elev","az","sunI","hemiI","disc","fogD","exposure","windows","stars","bloom","bloomT","lamps"],yy=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,vy=`
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSunDir, uSunColor, uFog;
uniform float uDisc, uStars, uCover;
uniform vec3 uOver;
varying vec3 vDir;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.0);
  float t = pow(y, 0.52);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.34, t));
  col = mix(col, uZenith, smoothstep(0.22, 0.95, t));
  float sd = max(dot(d, uSunDir), 0.0);
  float horizonBand = 1.0 - smoothstep(0.0, 0.38, y);
  col += uGlow * (pow(sd, 5.0) * 0.42 * (0.35 + horizonBand) + pow(sd, 40.0) * 0.5);
  col += uSunColor * (smoothstep(0.99935, 0.9997, sd) * uDisc + pow(sd, 900.0) * 1.6);
  if (uStars > 0.01) {
    vec3 sp = d * 170.0, g = floor(sp), f = fract(sp) - 0.5;
    float h = hash(g);
    float tw = step(0.9968, h) * smoothstep(0.4, 0.04, length(f)) * smoothstep(0.02, 0.25, d.y);
    col += vec3(0.85, 0.92, 1.0) * tw * uStars * (1.2 + 2.6 * hash(g + 7.0));
  }
  col = mix(col, uOver, uCover * (0.75 + 0.25 * t));
  col = mix(col, uFog, smoothstep(0.0, -0.06, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Sa=class{constructor(t,e){this.scene=t,this.renderer=e,this.v={sunDir:new I};for(let o of Ea)this.v[o]=new it;this.from=null,this.to=null,this.t=1,this.name="sunset",this.weather=sr.clear,this.wname="clear",this.uniforms={uZenith:{value:this.v.zenith},uMid:{value:this.v.mid},uHorizon:{value:this.v.horizon},uGlow:{value:this.v.glow},uSunDir:{value:this.v.sunDir},uSunColor:{value:this.v.sun},uFog:{value:new it},uDisc:{value:8},uStars:{value:0},uCover:{value:0},uOver:{value:new it}};let i=new Ae({vertexShader:yy,fragmentShader:vy,uniforms:this.uniforms,side:Xe,depthWrite:!1,depthTest:!0,fog:!1});this.dome=new lt(new rn(1,32,16),i),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.sun=new ta(16777215,3),this.sun.castShadow=!0;let n=this.sun.shadow;n.mapSize.set(2048,2048),n.camera.near=1,n.camera.far=520,n.bias=-5e-4,n.normalBias=.06,this.setShadowRange(70),t.add(this.sun,this.sun.target),this.hemi=new jo(16777215,8947848,1),t.add(this.hemi),t.fog=new Wo(16777215,2e-4),this.clouds=this.buildClouds(),t.add(this.clouds),this.pmrem=new Xs(e),this.envScene=new Vn;let r=new lt(this.dome.geometry,i);r.scale.setScalar(900),this.envScene.add(r),this.envRT=null,this.setTime("sunset",!0)}setShadowRange(t){let e=this.sun.shadow.camera;e.left=-t,e.right=t,e.top=t,e.bottom=-t,e.updateProjectionMatrix(),this.shadowRange=t}buildClouds(){let t=cs(77),e=new Sn(1,1);this.cloudMat=new Le({color:16777215,emissive:0,flatShading:!0,fog:!1});let i=[];for(let l=0;l<46;l++){let c=t()*Math.PI*2,h=500+t()*3600,u=Math.cos(c)*h,d=Math.sin(c)*h,f=380+t()*380,g=40+t()*70,x=4+Math.floor(t()*4);for(let m=0;m<x;m++)i.push({x:u+(t()-.5)*g*3.4,y:f+(t()-.3)*g*.4,z:d+(t()-.5)*g*1.6,sx:g*(.7+t()*.8),sy:g*(.32+t()*.25),sz:g*(.6+t()*.6),r:t()*3})}let n=new ci(e,this.cloudMat,i.length),r=new Gt,o=new ce,a=new Se;return i.forEach((l,c)=>{o.setFromEuler(a.set(0,l.r,0)),r.compose(new I(l.x,l.y,l.z),o,new I(l.sx,l.sy,l.sz)),n.setMatrixAt(c,r)}),n.frustumCulled=!1,n}setTime(t,e=!1){let i=Ta[t];if(i){this.name=t,this.to={},this.from={};for(let n of Ea)this.to[n]=new it(i[n]),this.from[n]=this.v[n].clone();for(let n of Th)this.to[n]=i[n],this.from[n]=this.v[n]??i[n];if(this.t=e?1:0,this.studio){this.t=1;for(let n of Ea)this.v[n].copy(this.to[n]);for(let n of Th)this.v[n]=this.to[n];this.from=this.to,this.refreshEnv(),this.scene.environment=this.studioEnv.texture;return}this.apply(this.t),e&&this.refreshEnv()}}apply(t){let e=this.v,i=t*t*(3-2*t);for(let l of Ea)e[l].copy(this.from[l]).lerp(this.to[l],i);for(let l of Th)e[l]=bt(this.from[l],this.to[l],i);let n=Math.cos(e.elev);e.sunDir.set(n*Math.cos(e.az),Math.sin(e.elev),n*Math.sin(e.az)).normalize();let r=this.weather,o=r.cover,a=e.fog.r*.3+e.fog.g*.55+e.fog.b*.15;this.uniforms.uOver.value.setRGB(a*.82,a*.86,a*.92),this.uniforms.uCover.value=o,this.uniforms.uDisc.value=e.disc*(1-o),this.uniforms.uStars.value=e.stars*(1-o),this.uniforms.uFog.value.copy(e.fog).lerp(this.uniforms.uOver.value,o*.8),this.sun.color.copy(e.sun),this.sun.intensity=e.sunI*r.sun,this.hemi.color.copy(e.hemiSky),this.hemi.groundColor.copy(e.hemiGround),this.hemi.intensity=e.hemiI*r.hemi,this.scene.fog.color.copy(this.uniforms.uFog.value),this.scene.fog.density=e.fogD*r.fog,this.cloudMat.color.copy(e.cloud).multiplyScalar(1-o*.45),this.cloudMat.emissive.copy(e.cloudDark).multiplyScalar(.55*(1-o*.5)),this.renderer.toneMappingExposure=e.exposure*r.exp}refreshEnv(){let t=this.envRT,e=this.uniforms.uDisc.value;this.uniforms.uDisc.value=Math.min(e,4),this.envRT=this.pmrem.fromScene(this.envScene,.02,1,2e3),this.uniforms.uDisc.value=e,this.scene.environment=this.envRT.texture,t&&t.dispose()}setWeather(t){let e=sr[t]||sr.clear;e!==this.weather&&(this.weather=e,this.wname=t,!this.studio&&(this.apply(this.t),this.t>=1&&this.refreshEnv()))}setStudio(t){t!==this.studio&&(this.studio=t,t?(this.studioEnv||(this.studioEnv=this.pmrem.fromScene(new wa,.04)),this.scene.environment=this.studioEnv.texture,this.scene.environmentIntensity=.5,this.sun.color.set(16777215),this.sun.intensity=.5,this.hemi.color.set(14673650),this.hemi.groundColor.set(1447708),this.hemi.intensity=.45,this.renderer.toneMappingExposure=.92):(this.apply(this.t),this.scene.environmentIntensity=1,this.envRT&&(this.scene.environment=this.envRT.texture)))}update(t,e,i){this.t<1&&!this.studio&&(this.t=Math.min(1,this.t+t/1.6),this.apply(this.t),this.t>=1&&this.refreshEnv()),this.dome.position.copy(e.position),this.dome.scale.setScalar(e.far*.9),this.clouds.rotation.y+=t*.0012;let n=this.shadowRange,r=2*n/this.sun.shadow.mapSize.x,o=Math.round(i.x/r)*r,a=Math.round(i.y/r)*r,l=Math.round(i.z/r)*r;this.sun.target.position.set(o,a,l),this.sun.position.set(o,a,l).addScaledVector(this.v.sunDir,260)}};var _y=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,My=`
uniform float uTime, uFogDensity, uSize;
uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uHorizon, uZenith, uFogColor, uFoam;
uniform sampler2D uHeight;
varying vec3 vWorld;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float waveH(vec2 p) {
  float t = uTime;
  float h = sin(dot(p, vec2(0.08, 0.05)) + t * 0.9) * 0.5;
  h += sin(dot(p, vec2(-0.045, 0.11)) + t * 1.2) * 0.35;
  h += sin(dot(p, vec2(0.21, -0.17)) + t * 1.9) * 0.14;
  h += (noise(p * 0.33 + vec2(t * 0.3, -t * 0.2)) - 0.5) * 0.4;
  return h;
}
void main() {
  vec2 p = vWorld.xz;
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float e = 0.4 + dist * 0.004;
  float h0 = waveH(p), hx = waveH(p + vec2(e, 0.)), hz = waveH(p + vec2(0., e));
  float bump = mix(0.16, 0.7, smoothstep(2600., 120., dist));
  vec3 n = normalize(vec3((h0 - hx) * bump / e, 1.0, (h0 - hz) * bump / e));
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 R = reflect(-V, n);
  R.y = abs(R.y);
  vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0., 1.), 0.5));
  float sd = max(dot(R, uSunDir), 0.);
  sky += uSunColor * pow(sd, 10.) * 0.28;

  vec2 uv = p / uSize + 0.5;
  float inside = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
  float th = texture2D(uHeight, uv).r * 32.0 - 16.0;
  float depth = mix(16.0, max(-th, 0.0), inside);
  vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 8.0, depth));
  vec3 col = mix(body, sky, fres);
  col += uSunColor * (pow(sd, 420.) * 7.0 + pow(sd, 60.) * 0.35);

  float fl = depth + sin(uTime * 1.25 + p.x * 0.11 + p.y * 0.09) * 0.32 - noise(p * 0.55 + uTime * 0.2) * 0.55;
  float foam = smoothstep(1.25, 0.15, fl) * inside;
  col = mix(col, uFoam, foam * 0.85);

  float f = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, f);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ud(s){let t=new Ae({vertexShader:_y,fragmentShader:My,uniforms:{uTime:{value:0},uSize:{value:4e3},uHeight:{value:s},uFogDensity:{value:2e-4},uSunDir:{value:new I(0,1,0)},uSunColor:{value:new it},uDeep:{value:new it},uShallow:{value:new it},uFoam:{value:new it},uHorizon:{value:new it},uZenith:{value:new it},uFogColor:{value:new it}}}),e=new lt(new Je(24e3,24e3,1,1).rotateX(-Math.PI/2),t);return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e}var Ke=class s{constructor(){this.pos=[],this.nor=[],this.col=[],this._m=new Gt,this._q=new ce,this._e=new Se,this._v=new I,this._s=new I,this._c=new it,this._n3=new Yt}addGeometry(t,e,i){let n=t.index?t.toNonIndexed():t;n.attributes.normal||n.computeVertexNormals();let r=n.attributes.position,o=n.attributes.normal,a=this._v,l=this._c;this._n3.getNormalMatrix(e);let c=typeof i=="function"?i:null;c||l.set(i);for(let h=0;h<r.count;h++)a.fromBufferAttribute(r,h),c&&l.set(c(a)),a.applyMatrix4(e),this.pos.push(a.x,a.y,a.z),a.fromBufferAttribute(o,h).applyMatrix3(this._n3).normalize(),this.nor.push(a.x,a.y,a.z),this.col.push(l.r,l.g,l.b);return this}matrix(t,e,i,n=1,r=1,o=1,a=0,l=0,c=0){return this._e.set(l,a,c,"YXZ"),this._q.setFromEuler(this._e),this._m.compose(this._v.set(t,e,i),this._q,this._s.set(n,r,o)).clone()}box(t,e,i,n,r,o,a,l=0,c=0,h=0){return this.addGeometry(s.unitBox,this.matrix(t,e,i,n,r,o,l,c,h),a)}cyl(t,e,i,n,r,o,a,l=8,c=0,h=0,u=0){let d=new fe(n,r,o,l);return this.addGeometry(d,this.matrix(t,e,i,1,1,1,c,h,u),a)}quad(t,e,i,n,r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],u=i[2]-t[2],d=a*u-l*h,f=l*c-o*u,g=o*h-a*c,x=Math.hypot(d,f,g)||1;d/=x,f/=x,g/=x;let m=this._c.set(r);for(let p of[t,e,i,t,i,n])this.pos.push(p[0],p[1],p[2]),this.nor.push(d,f,g),this.col.push(m.r,m.g,m.b);return this}build(t,e=!0){let i=new Ht;i.setAttribute("position",new Rt(this.pos,3)),i.setAttribute("normal",new Rt(this.nor,3)),i.setAttribute("color",new Rt(this.col,3));let n=new lt(i,t||new Le({vertexColors:!0}));return n.castShadow=n.receiveShadow=e,n.matrixAutoUpdate=!1,n}};Ke.unitBox=new Te(1,1,1).toNonIndexed();var by=3.2,wy=3.4,qi=16;function Ey(s,t){let e=cs(t),i=512,n=i/qi,r=document.createElement("canvas"),o=document.createElement("canvas");r.width=r.height=o.width=o.height=i;let a=r.getContext("2d"),l=o.getContext("2d");if(l.fillStyle="#000",l.fillRect(0,0,i,i),s==="A"){a.fillStyle="#ffffff",a.fillRect(0,0,i,i);for(let h=0;h<qi;h++){a.fillStyle="rgba(0,0,0,0.07)",a.fillRect(0,h*n+n-2,i,2);for(let u=0;u<qi;u++){let d=u*n+7,f=h*n+6,g=n-14,x=n-13;if(a.fillStyle="#26313f",a.fillRect(d,f,g,x),a.fillStyle="#51657c",a.fillRect(d,f,g,5),a.fillStyle="rgba(255,255,255,0.5)",a.fillRect(d-1,f+x,g+2,2),e()<.34){let m=e();l.fillStyle=m<.6?"#ffc778":m<.88?"#ffe3b8":"#bcd6ff",l.globalAlpha=.55+e()*.45,l.fillRect(d,f,g,x),l.globalAlpha=1}}}}else{a.fillStyle="#8fb0c9",a.fillRect(0,0,i,i);for(let h=0;h<qi;h++)for(let u=0;u<qi;u++){let d=u*n,f=h*n,g=.72+e()*.28;a.fillStyle=`rgb(${Math.round(150*g)},${Math.round(186*g)},${Math.round(214*g)})`,a.fillRect(d+1,f+1,n-2,n-8),a.fillStyle="#dfe9f0",a.fillRect(d,f+n-7,n,5),a.fillStyle="#31404f",a.fillRect(d,f,2,n),e()<.24&&(l.fillStyle=e()<.8?"#e8a85c":"#cfe0ff",l.globalAlpha=.3+e()*.4,l.fillRect(d+2,f+1,n-3,n-8),l.globalAlpha=1)}}let c=h=>{let u=new hi(h);return u.wrapS=u.wrapT=Vi,u.colorSpace=ze,u.anisotropy=4,u};return{map:c(r),emissiveMap:c(o)}}function Sy(){let t=document.createElement("canvas");t.width=512*2,t.height=512;let e=t.getContext("2d"),i=512/Dt.pitch,n=Dt.street/2*i,r=3.2*i;for(let a=0;a<2;a++){let l=a*512;e.save(),e.translate(l,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),e.fillStyle="#3b3e46",e.fillRect(0,0,512,512);for(let h=0;h<3e3;h++){let u=52+Math.random()*26;e.fillStyle=`rgba(${u},${u+2},${u+8},0.3)`,e.fillRect(Math.random()*512,Math.random()*512,2,2)}if(e.fillStyle="#b3aea4",e.fillRect(n,n,512-2*n,512-2*n),e.fillStyle=a===0?"#96938c":"#6f9a57",e.fillRect(n+r,n+r,512-2*(n+r),512-2*(n+r)),a===0){e.strokeStyle="rgba(0,0,0,0.08)",e.lineWidth=1;for(let h=n+r;h<512-n-r;h+=4*i)e.beginPath(),e.moveTo(h,n+r),e.lineTo(h,512-n-r),e.stroke(),e.beginPath(),e.moveTo(n+r,h),e.lineTo(512-n-r,h),e.stroke()}else{e.strokeStyle="#d8c9a3",e.lineWidth=3*i,e.beginPath(),e.moveTo(n+r,n+r),e.lineTo(512-n-r,512-n-r),e.stroke(),e.beginPath(),e.moveTo(512-n-r,n+r),e.lineTo(n+r,512-n-r),e.stroke(),e.fillStyle="#d8c9a3",e.beginPath(),e.arc(512/2,512/2,11*i,0,7),e.fill(),e.fillStyle="#7fa965";for(let h=0;h<60;h++)e.globalAlpha=.5,e.beginPath(),e.arc(n+r+Math.random()*(512-2*n-2*r),n+r+Math.random()*(512-2*n-2*r),4+Math.random()*9,0,7),e.fill();e.globalAlpha=1}e.fillStyle="#e8b64a";for(let h=n+14;h<512-n-14;h+=34)e.fillRect(0,h,2.5,18),e.fillRect(512-2.5,h,2.5,18),e.fillRect(h,0,18,2.5),e.fillRect(h,512-2.5,18,2.5);e.fillStyle="#e9e6dc";let c=4*i;for(let h=5;h<n-4;h+=9)e.fillRect(n+2,h,c,5),e.fillRect(512-n-2-c,h,c,5),e.fillRect(n+2,512-h-5,c,5),e.fillRect(512-n-2-c,512-h-5,c,5),e.fillRect(h,n+2,5,c),e.fillRect(h,512-n-2-c,5,c),e.fillRect(512-h-5,n+2,5,c),e.fillRect(512-h-5,512-n-2-c,5,c);e.restore()}let o=new hi(t);return o.colorSpace=ze,o.anisotropy=8,o}var Ty=["#efe3cf","#dccab2","#cdbcab","#e6d6c2","#bfae9d","#d9b99e","#d2d8da","#f3eadb","#c9906f","#e2c7a6"],Ay=["#b4d2e4","#9cc0d8","#bfdcd8","#d6c2a4","#a9b8d2","#cfe2ec","#94b6c8"];function zd(s){let t=cs(2026),e=new Jt,i={A:{pos:[],nor:[],uv:[],col:[]},B:{pos:[],nor:[],uv:[],col:[]}},n=new Ke,r=[],o=[],a=[],l=[],c=[],h=new it,u=Dt.y+oi;function d(S,A,b,M,L,N,z,B,q,V,j,H){let ht=Math.hypot(M-A,L-b),dt=Math.max(1,Math.round(ht/by))/qi,_t=Math.max(1,Math.round((z-N)/wy))/qi;S.pos.push(A,N,b,M,N,L,M,z,L,A,N,b,M,z,L,A,z,b),S.uv.push(j,H,j+dt,H,j+dt,H+_t,j,H,j+dt,H+_t,j,H+_t);for(let xt=0;xt<6;xt++)S.nor.push(B,0,q),S.col.push(V.r,V.g,V.b)}function f(S,A,b,M,L,N,z,B){let q=i[z];h.set(B);let V=Math.floor(t()*qi)/qi,j=Math.floor(t()*qi)/qi;d(q,S-b,A+M,S+b,A+M,L,N,0,1,h,V,j),d(q,S+b,A+M,S+b,A-M,L,N,1,0,h,V,j),d(q,S+b,A-M,S-b,A-M,L,N,0,-1,h,V,j),d(q,S-b,A-M,S-b,A+M,L,N,-1,0,h,V,j);let H=new it(B).multiplyScalar(.5).lerp(new it("#5c6068"),.5);n.box(S,N-.05,A,b*2,.1,M*2,H.getHex()),n.box(S,N-.03,A,b*2-3,.1,M*2-3,H.clone().multiplyScalar(1.25).getHex()),s.add({x:S,z:A,hx:b,hz:M,y0:L-3,y1:N,kind:"building"}),c.push({x:S,z:A,hx:b,hz:M,y:N})}function g(S,A,b,M,L,N){let z=L>70,B=z?t()<.7?"B":"A":t()<.16?"B":"A",q=B==="A"?Ty:Ay,V=q[Math.floor(t()*q.length)];if(z&&Math.min(b,M)>12&&t()<.75){let j=L*(.5+t()*.25);f(S,A,b,M,u,u+j,B,V);let H=4+t()*4;if(f(S,A,b-H,M-H,u+j,u+L,B,V),t()<.4){let ht=H+4+t()*3,dt=10+t()*22;if(Math.min(b,M)-ht>4)return f(S,A,b-ht,M-ht,u+L,u+L+dt,B,V),{x:S,z:A,hx:b-ht,hz:M-ht,top:u+L+dt}}return{x:S,z:A,hx:b-H,hz:M-H,top:u+L}}return f(S,A,b,M,u,u+L,B,V),{x:S,z:A,hx:b,hz:M,top:u+L}}let x=[],m={pos:[],uv:[],idx:[]},p=(Dt.pitch-Dt.street)/2-4;for(let S=0;S<Dt.n;S++)for(let A=0;A<Dt.n;A++){let b=Dt.x0+(A+.5)*Dt.pitch,M=Dt.z0+(S+.5)*Dt.pitch,L=Math.max(Math.abs(A-4),Math.abs(S-4)),N=`${A},${S}`,z=N==="2,6"||N==="7,3",B=N==="6,6"||N==="1,2",q=m.pos.length/3,V=Dt.pitch/2,j=z?.5:0;if(m.pos.push(b-V,u,M-V,b+V,u,M-V,b-V,u,M+V,b+V,u,M+V),m.uv.push(j+.001,1,j+.499,1,j+.001,0,j+.499,0),m.idx.push(q,q+2,q+1,q+1,q+2,q+3),z){l.push({x:b,z:M,r:p});continue}if(B){o.push({x:b,z:M,y:u,plaza:!0});continue}if(L===0){let yt="#8fb7cf";f(b,M,27,27,u,u+70,"B",yt),f(b,M,21,21,u+70,u+170,"B",yt),f(b,M,15,15,u+170,u+246,"B",yt),r.push({x:b,z:M,y:u+246,r:10,name:"Aurora Tower"}),a.push([b+14,u+248,M+14],[b-14,u+248,M-14]),x.push({x:b,z:M,hx:15,hz:15,top:u+246,ring:L});continue}let H=t(),ht=L===1?[88,190]:L===2?[34,92]:L===3?[11,34]:[8,20],dt=()=>ht[0]+t()*(ht[1]-ht[0]),_t=2.5,xt=[];if(L===1&&H<.5||L===2&&H<.25){let yt=p-t()*5;xt.push(g(b,M,yt,yt,dt()*1.1,L))}else if(L<=2&&H<.7||L>2&&H<.3){let yt=p/2-_t/2;t()<.5?xt.push(g(b-yt-_t,M,yt,p,dt(),L),g(b+yt+_t,M,yt,p,dt(),L)):xt.push(g(b,M-yt-_t,p,yt,dt(),L),g(b,M+yt+_t,p,yt,dt(),L))}else if(H<.86||L<=2){let yt=p/2-_t/2;for(let K of[-1,1])for(let mt of[-1,1])xt.push(g(b+K*(yt+_t),M+mt*(yt+_t),yt,yt,dt()*(.7+t()*.5),L))}else{let yt=p/2-_t/2;xt.push(g(b,M-yt-_t,p,yt,dt(),L));for(let K of[-1,1])xt.push(g(b+K*(yt+_t),M+yt+_t,yt,yt,dt()*.8,L))}for(let yt of xt)x.push({...yt,ring:L})}let _=x.filter(S=>S.ring>=1&&S.ring<=2&&Math.min(S.hx,S.hz)>=11).sort((S,A)=>A.top-S.top),v=["Skyline Deck","Harbor View","Midtown Roof"];[_[0],_[Math.floor(_.length/2)],_[_.length-2]].forEach((S,A)=>{S&&r.push({x:S.x,z:S.z,y:S.top,r:Math.min(9,Math.min(S.hx,S.hz)-1.5),name:v[A]})});for(let S of x)S.top>150&&S.ring>0&&a.push([S.x,S.top+1.5,S.z]);let y={};for(let S of["A","B"]){let A=i[S],b=new Ht;b.setAttribute("position",new Rt(A.pos,3)),b.setAttribute("normal",new Rt(A.nor,3)),b.setAttribute("uv",new Rt(A.uv,2)),b.setAttribute("color",new Rt(A.col,3));let M=Ey(S,S==="A"?5:9),L=new Le({map:M.map,emissiveMap:M.emissiveMap,emissive:16777215,emissiveIntensity:1,vertexColors:!0});y[S]=L;let N=new lt(b,L);N.castShadow=N.receiveShadow=!0,N.matrixAutoUpdate=!1,e.add(N)}e.add(n.build());let R=new Ht;R.setAttribute("position",new Rt(m.pos,3)),R.setAttribute("uv",new Rt(m.uv,2)),R.setIndex(m.idx),R.computeVertexNormals();let E=new lt(R,new Le({map:Sy(),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return E.receiveShadow=!0,E.matrixAutoUpdate=!1,e.add(E),{group:e,mats:y,pads:r,rampSpots:o,beacons:a,parks:l,tops:x,roofList:c}}function Fd(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ht,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Nd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Nd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ye(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}function Yr(s=8,t=.62,e=.045){let i=[],n=Math.PI*2/s;for(let o=0;o<s;o++){let a=new He(1,e,5,10,n*t);a.rotateZ(o*n),i.push(a)}let r=Fd(i);return i.forEach(o=>o.dispose()),r}var ar=6,Ry=new it(5,4.6,3.6);function kd(){let s=new Jt,t=ue.y+oi,e=Tn.z,i=Tn.x-Tn.len/2,n=[];for(let xt=0;xt<ar;xt++){let yt=Be.x+70+(i-90-Be.x-70)*xt/(ar-1);n.push({x:yt,y:t+6.6,z:e,r:6.2,pulse:0})}let r=Yr(10,.7,.05),o=Yr(5,.42,.075),a=new Lt({color:16777215,fog:!1,toneMapped:!0}),l=new ci(r,a,ar),c=new ci(o,a,ar);l.frustumCulled=c.frustumCulled=!1,s.add(l,c);let h=document.createElement("canvas");h.width=128,h.height=64;let u=h.getContext("2d");u.fillStyle="#fff",u.beginPath(),u.moveTo(34,6),u.lineTo(70,32),u.lineTo(34,58),u.lineTo(52,58),u.lineTo(88,32),u.lineTo(52,6),u.closePath(),u.fill();let d=new hi(h);d.wrapS=Vi,d.anisotropy=8;let f=i-8-(Be.x+30),g=6;d.repeat.set(f/(g*3),1);let x=new Lt({map:d,color:new it(1.5,.42,.1),transparent:!0,opacity:.85,blending:le,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2});x.onBeforeCompile=xt=>{xt.vertexShader=xt.vertexShader.replace("#include <common>",`#include <common>
varying float vDist;`).replace("#include <project_vertex>",`#include <project_vertex>
vDist = -mvPosition.z;`),xt.fragmentShader=xt.fragmentShader.replace("#include <common>",`#include <common>
varying float vDist;`).replace("#include <opaque_fragment>",`diffuseColor.a *= smoothstep(9.0, 32.0, vDist);
#include <opaque_fragment>`)};let m=new lt(new Je(f,g).rotateX(-Math.PI/2),x);m.position.set(Be.x+30+f/2,t+.05,e),s.add(m);let p=Tn.x,_=Tn.z,v=t+Tn.h+17,y=new Jt;y.position.set(p,v,_);let R=new Lt({color:new it(4.2,1.3,.5),fog:!1}),E=new lt(new ui(2.4,4.6,4,1).rotateX(Math.PI),R),S=new lt(Yr(12,.55,.04).rotateX(Math.PI/2),new Lt({color:new it(3.4,3.1,2.6),fog:!1}));S.scale.setScalar(5.2),y.add(E,S);let A=(()=>{let xt=document.createElement("canvas");xt.width=4,xt.height=128;let yt=xt.getContext("2d"),K=yt.createLinearGradient(0,0,0,128);return K.addColorStop(0,"rgba(255,255,255,0)"),K.addColorStop(.75,"rgba(255,255,255,0.55)"),K.addColorStop(1,"rgba(255,255,255,1)"),yt.fillStyle=K,yt.fillRect(0,0,4,128),new hi(xt)})(),b=new Lt({map:A,color:new it(1.5,.55,.25),transparent:!0,blending:le,depthWrite:!1,side:ie,fog:!1}),M=new lt(new fe(.9,1.6,220,12,1,!0),b);M.position.set(p,v+2+110,_),s.add(y,M);let L=new Gt,N=new ce,z=new ce,B=new I,q=new I,V=new it,j=new ce().setFromUnitVectors(new I(0,0,1),new I(1,0,0)),H=new I(0,0,1),ht=null,dt=0,_t={group:s,gates:n,passed:-1,update(xt,yt,K){if(dt+=xt,_t.passed=-1,yt&&ht!=null)for(let gt=0;gt<ar;gt++){let It=n[gt];(ht-It.x)*(yt.x-It.x)<=0&&ht!==yt.x&&Math.hypot(yt.y+.6-It.y,yt.z-It.z)<It.r&&(It.pulse=1,_t.passed=gt)}ht=yt?yt.x:null;let mt=1-K*.55;for(let gt=0;gt<ar;gt++){let It=n[gt];It.pulse=Math.max(0,It.pulse-xt*1.4);let Xt=(.6+Math.pow(Math.max(0,Math.sin(dt*3.1-gt*.85)),6)*1.6)*mt,pe=It.r*(1+It.pulse*.35);V.setRGB(2.6*Xt,.55*Xt,.16*Xt).lerp(Ry,It.pulse),q.set(It.x,It.y,It.z),N.copy(j).multiply(z.setFromAxisAngle(H,dt*.9+gt*.5)),l.setMatrixAt(gt,L.compose(q,N,B.set(pe,pe,pe))),l.setColorAt(gt,V),N.copy(j).multiply(z.setFromAxisAngle(H,-dt*1.7-gt*.5)),c.setMatrixAt(gt,L.compose(q,N,B.setScalar(pe*.86))),c.setColorAt(gt,V)}for(let gt of[l,c])gt.instanceMatrix.needsUpdate=!0;l.instanceColor.needsUpdate=c.instanceColor.needsUpdate=!0,d.offset.x=-(dt*.9)%1,x.opacity=.85*mt,E.rotation.y=dt*1.6,S.rotation.y=-dt*.7,y.position.y=v+Math.sin(dt*2.2)*.9;let Pt=.7+.3*Math.sin(dt*4.4);R.color.setRGB(4.2*Pt,1.3*Pt,.5*Pt),b.opacity=.75*mt}};return _t.update(0,null,0),_t}var Cy='"Barlow Condensed", "Arial Narrow", Arial, sans-serif';function fs(s,t,e,i={}){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let r=new hi(n);return r.colorSpace=ze,r.anisotropy=8,i.repeat&&(r.wrapS=r.wrapT=Vi),r}function Ah(s,t,e,i){s.beginPath(),s.moveTo(t-50*i,e+32*i),s.lineTo(t,e-18*i),s.lineTo(t+50*i,e+32*i),s.lineTo(t+50*i,e+6*i),s.lineTo(t,e-44*i),s.lineTo(t-50*i,e+6*i),s.closePath(),s.fill()}function Bd({terrain:s,roads:t,colliders:e,city:i,pierZ:n}){let r=new Jt,o=cs(4242),a=new Ke,l=new Ke,c=[],h=[...i.pads],u=[],d=[],f=[],g=[...i.beacons,...t.beaconPositions||[]],x={kicker:{pos:[],uv:[],idx:[]},launch:{pos:[],uv:[],idx:[]}};function m(P){P.curve=P.curve||1.6;let T=Math.cos(P.yaw),w=Math.sin(P.yaw),D=14,W=x[P.launch?"launch":"kicker"],Y=(nt,at,ft)=>[P.x+nt*T+ft*w,P.baseY+at,P.z-nt*w+ft*T],X=nt=>P.h*Math.pow(nt,P.curve),ut=W.pos.length/3,Q=P.halfW,ot=P.len,Ct=P.launch?4014410:3159100;for(let nt=0;nt<=D;nt++){let at=nt/D,ft=-ot/2+at*ot,rt=X(at);if(W.pos.push(...Y(-Q,rt,ft),...Y(Q,rt,ft)),W.uv.push(0,at*ot/8,1,at*ot/8),nt>0){let et=ut+(nt-1)*2,zt=ut+nt*2;W.idx.push(et,zt,et+1,et+1,zt,zt+1);let Ut=ft-ot/D,J=X((nt-1)/D);a.quad(Y(-Q,-3,Ut),Y(-Q,-3,ft),Y(-Q,rt,ft),Y(-Q,J,Ut),Ct),a.quad(Y(Q,-3,ft),Y(Q,-3,Ut),Y(Q,J,Ut),Y(Q,rt,ft),Ct);let U=-Math.atan2(rt-J,ot/D),st=Math.hypot(rt-J,ot/D)+.05;for(let G of[-1,1]){let tt=Y(G*(Q-.16),(rt+J)/2+.1,(ft+Ut)/2);(P.launch?l:a).box(tt[0],tt[1],tt[2],.3,.22,st,P.launch?nt%2?16769730:16730682:nt%2?16118246:2764083,P.yaw,U)}}}return a.quad(Y(-Q,-3,ot/2),Y(Q,-3,ot/2),Y(Q,P.h,ot/2),Y(-Q,P.h,ot/2),Ct),P.collider=e.add({x:P.x,z:P.z,hx:Q,hz:ot/2,yaw:P.yaw,y0:P.baseY-3,y1:P.baseY,y2:P.baseY+P.h,curve:P.curve,kind:"ramp",launch:!!P.launch,name:P.name}),P.lipX=P.x+w*ot/2,P.lipZ=P.z+T*ot/2,P.lipY=P.baseY+P.h,c.push(P),P}let p=ue.y+oi;m({...Tn,baseY:p,launch:!0,name:"Proving Ground Launch"}),m({x:-1400,z:462,yaw:Math.PI/2,len:14,halfW:5,h:3,baseY:p}),m({x:-1310,z:462,yaw:Math.PI/2,len:20,halfW:5.5,h:5.2,baseY:p}),m({x:-1196,z:462,yaw:Math.PI/2,len:22,halfW:6,h:6,baseY:p}),m({x:-1104,z:462,yaw:-Math.PI/2,len:22,halfW:6,h:6,baseY:p}),m({x:-960,z:470,yaw:Math.PI/2,len:12,halfW:4,h:2.4,curve:1.3,baseY:p}),m({x:-920,z:470,yaw:-Math.PI/2,len:12,halfW:4,h:2.4,curve:1.3,baseY:p}),m({x:-1500,z:300,yaw:.9,len:16,halfW:5,h:4,baseY:p});let _=t.roads[0];for(let[P,T,w]of[[.045,1,3.4],[.34,1,3.6],[.46,-1,3.2],[.58,1,4],[.72,-1,3.4],[.86,1,3.8],[.95,-1,3.2]]){let D=_.pts[Math.floor(P*_.pts.length)];if(D.bridge)continue;let W=Math.atan2(D.tx,D.tz)+(T<0?Math.PI:0);m({x:D.x+D.nx*4.6*T,z:D.z+D.nz*4.6*T,yaw:W,len:17,halfW:3.7,h:w,baseY:D.y+oi})}if(t.bayBridge){let P=t.bayBridge;m({x:P.x+Math.cos(P.yaw)*-4.6,z:P.z-Math.sin(P.yaw)*-4.6,yaw:P.yaw+Math.PI,len:15,halfW:3.6,h:3,baseY:P.y+oi})}let v=Dt.x0+300-se.x,y=Dt.z0+300-se.z,R=Math.hypot(v,y);m({x:se.x+v/R*17,z:se.z+y/R*17,yaw:Math.atan2(v,y),len:30,halfW:6.5,h:6.5,curve:1.8,baseY:se.summitY,launch:!0,name:"Summit Send"});for(let P of i.rampSpots){let T=Math.atan2(Dt.x0+4.5*Dt.pitch-P.x,Dt.z0+4.5*Dt.pitch-P.z);m({x:P.x,z:P.z,yaw:Math.round(T/(Math.PI/2))*(Math.PI/2),len:20,halfW:5.5,h:5,baseY:P.y}),h.push({x:P.x+18,z:P.z-18,y:P.y,r:7,name:"Plaza"})}let E=i.tops.filter(P=>P.ring>=2&&P.ring<=3&&Math.min(P.hx,P.hz)>=11&&!i.pads.some(T=>T.x===P.x&&T.z===P.z));for(let P=0;P<4&&P<E.length;P++){let T=E[Math.floor((P+.5)*E.length/4)],w=Math.atan2(Dt.x0+4.5*Dt.pitch-T.x,Dt.z0+4.5*Dt.pitch-T.z),D=Math.round(w/(Math.PI/2))*(Math.PI/2),W=Math.abs(Math.sin(D))>.5?T.hx:T.hz;m({x:T.x+Math.sin(D)*(W-8.5),z:T.z+Math.cos(D)*(W-8.5),yaw:D,len:15,halfW:4,h:3.2,baseY:T.top})}{let T=n-26,w=n+190,D=6.6;e.add({x:880,z:(T+w)/2,hx:8,hz:(w-T)/2,y0:D-1.2,y1:D,kind:"deck",quiet:!0}),a.box(880,D-.6,(T+w)/2,16,1.2,w-T,12160870),a.box(880,D+.03,(T+w)/2,12,.08,w-T-2,13280122);for(let rt=T+12;rt<w;rt+=24)for(let et of[-1,1])a.box(880+et*6.5,(D-8)/2-.6,rt,1.1,D+8,1.1,7232072);for(let rt=T+6;rt<w-30;rt+=12)for(let et of[-1,1])a.box(880+et*7.7,D+1.9,rt,.18,3.8,.18,3816772),l.box(880+et*7.7,D+3.9,rt,.5,.5,.5,16767392);let W=Math.max(s.heightAt(880,T-16),1);e.add({x:880,z:T-8,hx:8,hz:8.2,y0:W-3,y1:W,y2:D,kind:"ramp",quiet:!0}),a.box(880,(W+D)/2-.45,T-8,16,.9,16.6,12160870,0,-Math.atan2(D-W,16)),m({x:880,z:w-17,yaw:0,len:30,halfW:6,h:6.5,curve:1.8,baseY:D,launch:!0,name:"Pier Launch"});let Y=910,X=n+70,ut=27,Q=D+ut+5;e.add({x:Y,z:X,hx:22,hz:14,y0:D-1.2,y1:D,kind:"deck",quiet:!0}),a.box(Y,D-.6,X,44,1.2,28,12160870);for(let rt of[-1,1])for(let et of[-1,1])a.box(Y+et*8,(D+Q)/2,X+rt*3,.9,Math.hypot(Q-D,16)+1,.9,15920610,0,0,et*Math.atan2(16,Q-D));for(let rt of[-1,1])e.add({x:Y+rt*13,z:X,hx:3,hz:3.6,y0:D,y1:D+11,kind:"prop"});let ot=new Jt,Ct=new Ke,nt=new Ke;for(let rt of[-1.6,1.6])Ct.addGeometry(new He(ut,.35,5,40),Ct.matrix(0,0,rt),15920610),Ct.addGeometry(new He(ut*.55,.22,4,32),Ct.matrix(0,0,rt),15920610);let at=["#e5484d","#f2a33a","#3aa6c9","#f2ede2"];for(let rt=0;rt<16;rt++){let et=rt/16*Math.PI*2;Ct.box(Math.cos(et)*ut/2,Math.sin(et)*ut/2,0,ut,.2,.2,15920610,0,0,et),nt.box(Math.cos(et)*ut,Math.sin(et)*ut,0,.5,.5,3.6,rt%2?16761466:16738906)}ot.add(Ct.build(null,!1),nt.build(new Lt({vertexColors:!0}),!1)),ot.children.forEach(rt=>{rt.matrixAutoUpdate=!0});let ft=[];for(let rt=0;rt<16;rt++){let et=new lt(new Te(2.6,2.4,2.2),new Le({color:at[rt%4]}));ot.add(et),ft.push(et)}ot.position.set(Y,Q,X),r.add(ot),f.push((rt,et)=>{ot.rotation.z=et*.07;for(let zt=0;zt<16;zt++){let Ut=zt/16*Math.PI*2;ft[zt].position.set(Math.cos(Ut)*ut,Math.sin(Ut)*ut-1.9,0),ft[zt].rotation.z=-ot.rotation.z}}),d.push({x:Y,y:Q,z:X,r:3.5,name:"wheel hub"})}{let P=p,T=fs(4096,128,(J,U,st)=>{J.fillStyle="#454850",J.fillRect(0,0,U,st);for(let G=0;G<14e3;G++){let tt=62+Math.random()*30;J.fillStyle=`rgba(${tt},${tt+2},${tt+8},0.35)`,J.fillRect(Math.random()*U,Math.random()*st,3,2)}J.fillStyle="#ece9df",J.fillRect(0,5,U,3),J.fillRect(0,st-8,U,3);for(let G=240;G<U-700;G+=150)J.fillRect(G,st/2-2,80,4);for(let G=0;G<8;G++)J.fillRect(40,14+G*13.2,120,7);for(let G=0;G<7;G++)J.fillStyle=G%2?"#ece9df":"#ff4a3a",J.save(),J.translate(U-640+G*84,st/2),J.beginPath(),J.moveTo(0,-50),J.lineTo(34,0),J.lineTo(0,50),J.lineTo(26,50),J.lineTo(60,0),J.lineTo(26,-50),J.closePath(),J.fill(),J.restore()}),w=new lt(new Je(re.x1-re.x0,re.halfW*2).rotateX(-Math.PI/2),new Le({map:T,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));w.position.set((re.x0+re.x1)/2,P,re.z);let D=fs(256,256,J=>{J.fillStyle="#a9a69d",J.fillRect(0,0,256,256);for(let U=0;U<1500;U++){let st=150+Math.random()*40;J.fillStyle=`rgba(${st},${st},${st-8},0.25)`,J.fillRect(Math.random()*256,Math.random()*256,3,3)}J.strokeStyle="rgba(60,60,60,0.35)",J.lineWidth=2,J.strokeRect(0,0,256,256)},{repeat:!0}),W=new Le({map:D,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),Y=ue.x0+28,X=ue.x1-20;for(let[J,U]of[[ue.z0+10,re.z-re.halfW],[re.z+re.halfW,ue.z1-10]]){let st=new Je(X-Y,U-J).rotateX(-Math.PI/2),G=st.attributes.uv;for(let Mt=0;Mt<G.count;Mt++)G.setXY(Mt,G.getX(Mt)*(X-Y)/24,G.getY(Mt)*(U-J)/24);let tt=new lt(st,W);tt.position.set((Y+X)/2,P,(J+U)/2),tt.receiveShadow=!0,r.add(tt)}for(let[J,U]of[[Y,re.x0],[re.x1,X]]){let st=new Je(U-J,re.halfW*2).rotateX(-Math.PI/2),G=st.attributes.uv;for(let Mt=0;Mt<G.count;Mt++)G.setXY(Mt,G.getX(Mt)*(U-J)/24,G.getY(Mt)*re.halfW/12);let tt=new lt(st,W);tt.position.set((J+U)/2,P,re.z),tt.receiveShadow=!0,r.add(tt)}w.receiveShadow=!0,r.add(w);for(let J=re.x0+10;J<re.x1;J+=28)for(let U of[-1,1])l.box(J,P+.14,re.z+U*(re.halfW+1.2),.28,.28,.28,J>re.x1-200?16734780:16771e3);let ut=-1250,Q=296,ot=76,Ct=17,nt=15;for(let J of[-1,1])e.add({x:ut,z:Q+J*(Ct+.7),hx:ot/2,hz:.9,y0:P-2,y1:P+nt,kind:"building"}),a.box(ut,P+nt/2,Q+J*(Ct+.7),ot,nt,1.6,14275783),a.box(ut,P+1.1,Q+J*(Ct+1.56),ot,2.2,.12,13191226);e.add({x:ut,z:Q,hx:ot/2,hz:Ct+1.6,y0:P+nt,y1:P+nt+5.5,kind:"building"});let at=new fe(Ct+1.6,Ct+1.6,ot,14,1,!1,0,Math.PI);a.addGeometry(at,a.matrix(ut,P+nt,Q,.32,1,1,0,0,Math.PI/2),12568009);for(let J=-3;J<=3;J++)l.box(ut+J*10,P+nt-.3,Q,1.6,.25,.5,16773584);for(let J of[-1432,-1085])e.add({x:J,z:286,hx:30,hz:20,y0:P-2,y1:P+15,kind:"building"}),a.box(J,P+7.5,286,60,15,40,14275783),a.box(J,P+15.6,286,61,1.2,41,12568009),a.box(J,P+5.5,306.1,42,11,.3,9278620),a.box(J,P+12.6,306.15,60,1,.3,13191226);e.add({x:-985,z:282,hx:4,hz:4,y0:P-2,y1:P+30,kind:"building"}),e.add({x:-985,z:282,hx:6.5,hz:6.5,y0:P+30,y1:P+36.5,kind:"building"}),a.box(-985,P+15,282,8,30,8,15328472),a.box(-985,P+30.6,282,13.6,1.2,13.6,13191226),a.box(-985,P+33,282,12.4,3.6,12.4,8370633),a.box(-985,P+35.6,282,14,1.6,14,15328472),g.push([-985,P+39,282]),h.push({x:-915,z:300,y:P,r:9,name:"Proving Ground"});let ft=[13191226,3112858,15311419,5016666,15328472];for(let J=0;J<9;J++){let U=-820-J%3*22,st=450+Math.floor(J/3)*16,G=1+J*7%3;for(let tt=0;tt<G;tt++)a.box(U,P+1.45+tt*2.9,st,12.2,2.9,2.6,ft[(J+tt)%5]);e.add({x:U,z:st,hx:6.1,hz:1.3,y0:P-1,y1:P+G*2.9,kind:"prop"})}let rt=[15026253,15901498,3843785,15920610,8150212,3119738];for(let J of[-1,1]){let U=re.z+J*52;for(let st=0;st<5;st++){a.box(-700,P+.6+st*1.1,U+J*st*1.6,70,1.2,1.7,st%2?9278620:10988979);for(let G=0;G<34;G++)(G*7+st*3)%5!==0&&a.box(-733+G*2+(st*37+G*11)%7*.1,P+1.75+st*1.1,U+J*st*1.6,.55,1.1,.5,rt[(G*5+st*3)%6])}a.box(-700,P+9,U+J*9.5,72,.5,5,2434861,0,0,0);for(let st of[-34,0,34])a.box(-700+st,P+4.5,U+J*11.5,.6,9,.6,2434861);e.add({x:-700,z:U+J*4,hx:35,hz:5.6,y0:P-1,y1:P+6.4,kind:"building"});for(let st=-760;st<-600;st+=8)l.box(st,P+.08,re.z+J*10.5,4,.12,.25,16734784)}for(let J=0;J<4;J++){let U=-1560+J*16,st=262;a.cyl(U,P+9,st,5,5,18,15921644,14),a.addGeometry(new rn(5,14,6,0,Math.PI*2,0,Math.PI/2),a.matrix(U,P+18,st),15921644),e.add({x:U,z:st,hx:4.6,hz:4.6,y0:P-1,y1:P+22,kind:"building"})}for(let J=0;J<4;J++)a.box(-1575+J%2*6,P+20,298+Math.floor(J/2)*6,.5,40,.5,13191226);for(let J=0;J<5;J++)a.box(-1572,P+6+J*8,301,7,.4,7,13191226);e.add({x:-1572,z:301,hx:3.6,hz:3.6,y0:P-1,y1:P+40,kind:"building"}),g.push([-1572,P+41,301]);let et=-690;for(let J of[-1,1])a.box(et,P+9,re.z+J*25,1.4,18,1.4,2434861),e.add({x:et,z:re.z+J*25,hx:.9,hz:.9,y0:P-1,y1:P+18,kind:"prop"});a.box(et,P+17.2,re.z,2,3.6,52,2434861),e.add({x:et,z:re.z,hx:1,hz:26,y0:P+15.4,y1:P+19,kind:"prop"});let zt=fs(1024,96,(J,U,st)=>{J.fillStyle="#101115",J.fillRect(0,0,U,st),J.fillStyle="#ff4a3a",J.fillRect(0,0,U,6),J.fillRect(0,st-6,U,6),J.font=`italic 700 62px ${Cy}`,J.textAlign="center",J.textBaseline="middle",J.fillStyle="#fff3e0",J.fillText("FLIGHT  TEST   \u203A\u203A\u203A   FULL  THROTTLE   \u203A\u203A\u203A",U/2,st/2+3)}),Ut=new lt(new Je(40,3),new Lt({map:zt}));Ut.position.set(et-1.05,P+17.2,re.z),Ut.rotation.y=-Math.PI/2,r.add(Ut);for(let[J,U]of[[-610,344],[-610,416],[-545,348],[-545,412]])a.box(J,P+11,U,.7,22,.7,2434861),l.box(J,P+22.4,U,1,2.2,4.4,16773584,U<re.z?.5:-.5),e.add({x:J,z:U,hx:.6,hz:.6,y0:P-1,y1:P+23,kind:"prop"})}{let P=di.x,T=di.z,w=s.heightAt(P,T);for(let Q=0;Q<6;Q++)a.cyl(P,w+3+Q*6,T,3.6-Q*.28-.28,3.6-Q*.28,6,Q%2?13191226:15920610,10);a.cyl(P,w+36.4,T,3.4,3.4,.8,3159100,10),l.addGeometry(new fe(1.8,1.8,3,8),l.matrix(P,w+38.3,T),16773568),a.addGeometry(new ui(2.6,2.6,8),a.matrix(P,w+41.1,T),13191226),e.add({x:P,z:T,hx:3.4,hz:3.4,y0:w-3,y1:w+42,kind:"building"});let D=new fe(.6,9,150,10,1,!0).rotateX(Math.PI/2).translate(0,0,75),W=new Lt({color:16773568,transparent:!0,opacity:.1,blending:le,depthWrite:!1,side:ie,fog:!1}),Y=new Jt,X=new lt(D,W),ut=new lt(D,W);ut.rotation.y=Math.PI,Y.add(X,ut),Y.position.set(P,w+38.3,T),r.add(Y),f.push((Q,ot,Ct)=>{Y.rotation.y=ot*.5,W.opacity=.03+.1*Math.min(Ct,1.5),Y.visible=Ct>.05}),h.push({x:P+22,z:T+4,y:s.heightAt(P+22,T+4),r:7,name:"Lighthouse Cape"})}{let P=se.x-27,T=se.z+6,w=se.summitY;a.cyl(P,w+3,T,8,8.4,6,15328472,12),a.addGeometry(new rn(8,12,6,0,Math.PI*2,0,Math.PI/2),a.matrix(P,w+6,T),D=>Math.abs(D.x)<1.2&&D.z>0?3159100:16249834),e.add({x:P,z:T,hx:7.4,hz:7.4,y0:w-3,y1:w+13,kind:"building"}),a.box(se.x-6,w+14,se.z-36,.5,28,.5,13191226),e.add({x:se.x-6,z:se.z-36,hx:.5,hz:.5,y0:w-2,y1:w+28,kind:"prop"}),g.push([se.x-6,w+28.6,se.z-36]),h.push({x:se.x+2,z:se.z-22,y:w,r:8,name:"Mount Ember Summit"})}{let P=new Jt,T=new Le({color:16249834}),w=new Te(1.5,27,.4).translate(0,14.5,0);for(let W=0;W<7;W++){let Y=W*.9+.4,X=70+W*97%230,ut=Li.x+Math.cos(Y)*X,Q=Li.z+Math.sin(Y)*X,ot=s.heightAt(ut,Q);if(ot<4)continue;a.cyl(ut,ot+31,Q,1.1,2,62,16249834,8),e.add({x:ut,z:Q,hx:1.6,hz:1.6,y0:ot-3,y1:ot+62,kind:"prop"});let Ct=new Jt,nt=new lt(new Te(2.4,2.4,6),T);for(let rt=0;rt<3;rt++){let et=new lt(w,T);et.rotation.z=rt/3*Math.PI*2,Ct.add(et)}Ct.position.set(0,0,3.4);let at=new Jt;at.add(nt,Ct),at.position.set(ut,ot+62.5,Q),at.rotation.y=2.2,P.add(at);let ft=.7+W%3*.18;f.push((rt,et)=>{Ct.rotation.z=et*ft+W}),g.push([ut,ot+64.5,Q])}r.add(P);let D=s.heightAt(Li.x,Li.z);h.push({x:Li.x,z:Li.z,y:D,r:8,name:"Wind Farm"})}{let P=Ue.x+30,T=Ue.z-190,w=3.6;e.add({x:P,z:T,hx:30,hz:13,y0:-4,y1:w,kind:"deck",quiet:!0}),a.box(P,w/2-2,T,60,w+4,26,2829877),a.box(P,w+.02,T,58,.1,24,4014409);for(let D of[-1,1])for(let W of[-1,1])l.box(P+D*29,w+.5,T+W*12,.6,1,.6,16761466);h.push({x:P,z:T,y:w,r:10,name:"Bay Barge",bonus:1.5})}{let P=new Ke;P.box(0,.5,0,2.6,1.3,8,15920610),P.box(0,6.5,-.4,.2,11,.2,7232072),P.quad([0,1.8,-.7],[0,1.8,-4.4],[0,11.5,-.7],[0,11.5,-.7],16644334),P.quad([0,11.5,-.7],[0,1.8,-4.4],[0,1.8,-.7],[0,1.8,-.7],16644334),P.quad([0,1.8,-.1],[0,10.5,-.1],[0,1.8,3.6],[0,1.8,3.6],16747100),P.quad([0,1.8,3.6],[0,10.5,-.1],[0,1.8,-.1],[0,1.8,-.1],16747100);let T=P.build().geometry,w=new Le({vertexColors:!0});[[Ue.x-90,Ue.z+120],[Ue.x+120,Ue.z+330],[Ue.x-30,Ue.z-40],[Ue.x+60,Ue.z+560],[Ue.x-150,Ue.z+640],[1240,1500],[300,1640],[-1500,1100],[1640,200]].forEach(([X,ut],Q)=>{if(s.heightAt(X,ut)>-3)return;let ot=new lt(T,w);ot.position.set(X,0,ut),ot.rotation.y=Q*1.7,r.add(ot),f.push((Ct,nt)=>{ot.position.y=Math.sin(nt*.9+Q)*.25,ot.rotation.z=Math.sin(nt*.7+Q*2)*.05})});let W=[["#e5484d","#fdf3df"],["#f2a33a","#2f7f9a"],["#7c5cc4","#fdf3df"],["#2f9a7a","#f2d23a"],["#e5484d","#f2a33a"]];[[Ue.x+40,150,Ue.z-380],[640,210,60],[260,130,1300],[-620,170,-260],[1340,160,-480]].forEach(([X,ut,Q],ot)=>{let Ct=new Ke,[nt,at]=W[ot],ft=new rn(10,12,8);Ct.addGeometry(ft,Ct.matrix(0,0,0,1,1.15,1),zt=>Math.floor((Math.atan2(zt.z,zt.x)/(Math.PI*2)+.5)*12)%2?nt:at),Ct.addGeometry(new fe(5.2,1.6,6,12,1,!0),Ct.matrix(0,-12.4,0),zt=>Math.floor((Math.atan2(zt.z,zt.x)/(Math.PI*2)+.5)*12)%2?nt:at),Ct.box(0,-17.4,0,2.2,1.8,2.2,9071178);let rt=Ct.build(new Le({vertexColors:!0,side:ie}),!1);rt.matrixAutoUpdate=!0,rt.position.set(X,ut,Q),r.add(rt);let et={x:X,y:ut,z:Q,r:11.5,name:"balloon"};d.push(et),f.push((zt,Ut)=>{et.y=ut+Math.sin(Ut*.15+ot*2)*9,rt.position.y=et.y,rt.rotation.y=Ut*.03+ot})})}let S=[];function A(P,T,w=8){let D=S.length;S.push({name:P,count:T.length,id:D}),T.forEach((W,Y)=>{let X=T[Math.max(0,Y-1)],ut=T[Math.min(T.length-1,Y+1)],Q=new I(ut[0]-X[0],ut[1]-X[1],ut[2]-X[2]).normalize();u.push({pos:new I(W[0],W[1],W[2]),dir:Q,r:w,chain:D,index:Y,cooldown:0,pulse:0})})}A("Liftoff Line",[[-440,50,380],[-310,56,384],[-170,61,394],[-30,66,410],[120,64,430],[280,62,452],[430,70,470]],9);let b=P=>Dt.x0+P*Dt.pitch,M=P=>Dt.z0+P*Dt.pitch,L=Dt.y;if(A("Downtown Slalom",[[b(3),L+38,M(0)+30],[b(3),L+50,M(2)],[b(3),L+62,M(4)],[b(3)+28,L+66,M(5)-12],[b(4)+20,L+70,M(5)],[b(6)-20,L+74,M(5)],[b(6),L+68,M(5)-30],[b(6),L+56,M(3)],[b(6),L+44,M(1)]],7.5),t.bayBridge){let P=t.bayBridge,T=Math.sin(P.yaw),w=Math.cos(P.yaw);A("Bridge Thread",[-.44,-.23,0,.23,.44].map(X=>[P.x+T*X*P.len,P.y+14+(Math.abs(X)<.3?1:0),P.z+w*X*P.len]),7.5);let D=e.boxes.filter(X=>X.kind==="pier"&&Math.hypot(X.x-P.x,X.z-P.z)<140).sort((X,ut)=>Math.hypot(X.x-P.x,X.z-P.z)-Math.hypot(ut.x-P.x,ut.z-P.z)),W=D.length>1?(D[0].x+D[1].x)/2:P.x+T*22,Y=D.length>1?(D[0].z+D[1].z)/2:P.z+w*22;A("Under the Deck",[[W-w*150,6.5,Y+T*150],[W-w*60,6,Y+T*60],[W,6,Y],[W+w*70,6.5,Y-T*70],[W+w*160,9,Y-T*160]],5.6)}{let P=t.roads.find(w=>w.id==="summit"),T=[];for(let w=1;w<=9;w++){let D=P.pts[Math.floor(w/10*P.pts.length)];T.push([D.x,D.y+20,D.z])}T.push([se.x,se.summitY+34,se.z]),A("Summit Climb",T,9)}{let P=[];for(let T=0;T<8;T++){let w=.25+T*.2,D=900;for(;D<2100&&s.heightAt(Math.cos(w)*D,Math.sin(w)*D)>-1.5;)D+=15;P.push([Math.cos(w)*(D+70),7.5,Math.sin(w)*(D+70)])}A("Coast Skimmer",P,7)}A("Hangar Run",[[-1420,ue.y+26,330],[-1330,ue.y+9.5,296],[-1250,ue.y+8,296],[-1170,ue.y+9.5,296],[-1060,ue.y+30,330]],6.2);{let P=[];for(let T=0;T<9;T++){let w=T/9*Math.PI*2;P.push([260+Math.cos(w)*430,420+Math.sin(w*2)*40,60+Math.sin(w)*430])}A("Cloud Nine",P,10)}let N=new He(1,.055,6,36),z=new Lt({color:16777215,fog:!1}),B=new ci(N,z,u.length);B.frustumCulled=!1;let q=new sn(.72,1,36),V=new Lt({color:6744319,transparent:!0,opacity:.07,blending:le,depthWrite:!1,side:ie,fog:!1}),j=new ci(q,V,u.length);j.frustumCulled=!1;let H=new ci(Yr(6,.5,.04),new Lt({color:new it(.55,.55,.55),fog:!1}),u.length);H.frustumCulled=!1,r.add(B,j,H);let ht=new ce,dt=0,_t=new Gt,xt=new ce,yt=new I,K=new it,mt=new I(0,0,1),Pt=new it(.55,3,3.9),gt=new it(.1,.16,.22),It=new it(5,4.4,2.8);function Vt(P){dt+=P;for(let T=0;T<u.length;T++){let w=u[T];w.cooldown>0&&(w.cooldown-=P),w.pulse=Math.max(0,w.pulse-P*1.6);let D=w.r*(1+w.pulse*.5);xt.setFromUnitVectors(mt,w.dir),_t.compose(w.pos,xt,yt.set(D,D,D)),B.setMatrixAt(T,_t),j.setMatrixAt(T,_t),K.copy(w.cooldown>0?gt:Pt).lerp(It,w.pulse),B.setColorAt(T,K),j.setColorAt(T,w.cooldown>0?gt:Pt),xt.multiply(ht.setFromAxisAngle(mt,dt*(T%2?1.1:-1.1)+T)),_t.compose(w.pos,xt,yt.multiplyScalar(.84)),H.setMatrixAt(T,_t),H.setColorAt(T,K)}H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0,j.instanceColor.needsUpdate=!0}Vt(0);let Xt=fs(128,128,P=>{P.fillStyle="#f0702e",P.fillRect(0,0,128,128),P.fillStyle="#d95c20",P.fillRect(0,0,128,3),P.fillStyle="#fff3e0",Ah(P,64,70,.9)},{repeat:!0}),pe=fs(128,128,P=>{P.fillStyle="#17181d",P.fillRect(0,0,128,128),P.fillStyle="#24262d",P.fillRect(0,0,128,3),P.fillStyle="#7a2b25",Ah(P,64,70,.95)},{repeat:!0}),oe=fs(128,128,P=>{P.fillStyle="#000",P.fillRect(0,0,128,128),P.fillStyle="#ff5a40",Ah(P,64,70,.95)},{repeat:!0}),Ce=new Le({map:pe,emissiveMap:oe,emissive:16777215,emissiveIntensity:1.6});for(let[P,T]of[["kicker",new Le({map:Xt})],["launch",Ce]]){let w=x[P],D=new Ht;D.setAttribute("position",new Rt(w.pos,3)),D.setAttribute("uv",new Rt(w.uv,2)),D.setIndex(w.idx),D.computeVertexNormals();let W=new lt(D,T);W.castShadow=W.receiveShadow=!0,W.matrixAutoUpdate=!1,r.add(W)}let O=fs(256,256,P=>{P.clearRect(0,0,256,256),P.strokeStyle="#fff3e0",P.lineWidth=12,P.beginPath(),P.arc(128,128,116,0,7),P.stroke(),P.strokeStyle="#ff5a40",P.lineWidth=8,P.beginPath(),P.arc(128,128,74,0,7),P.stroke(),P.fillStyle="#fff3e0",P.beginPath(),P.arc(128,128,18,0,7),P.fill();for(let T=0;T<4;T++)P.save(),P.translate(128,128),P.rotate(T*Math.PI/2),P.fillRect(-5,-108,10,26),P.restore()}),pi=new Lt({map:O,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});for(let P of h){let T=new lt(new Ii(P.r,28).rotateX(-Math.PI/2),pi);T.position.set(P.x,P.y+.06,P.z),T.matrixAutoUpdate=!1,T.updateMatrix(),T.renderOrder=2,r.add(T),P.done=!1}{let P=new Set;for(let at of t.roads)for(let ft of at.pts){let rt=at.halfW+16;for(let et=Math.floor((ft.x-rt)/16);et<=Math.floor((ft.x+rt)/16);et++)for(let zt=Math.floor((ft.z-rt)/16);zt<=Math.floor((ft.z+rt)/16);zt++)P.add(et*4096+zt)}let T=new Ke,w=new Ke,D=new Ke;for(let at=0;at<4;at++)T.cyl(at*.22,1+at*1.9,0,.2-at*.02,.26-at*.02,2.1,at%2?9071178:8084801,5,0,0,-.12);for(let at=0;at<7;at++){let ft=at/7*Math.PI*2;T.box(.75+Math.sin(ft)*1.5,7.6,Math.cos(ft)*1.5,.9,.1,3.4,at%2?5216842:4163396,ft,.42)}w.cyl(0,.9,0,.22,.3,1.8,7032634,5),[[2.6,2,3,3107392],[4.3,1.5,2.6,3634503],[5.8,1,2.2,4162128]].forEach(([at,ft,rt,et])=>w.addGeometry(new ui(ft,rt,6),w.matrix(0,at,0),et)),D.cyl(0,1.2,0,.22,.3,2.4,7032634,5),D.addGeometry(new Sn(2.3,0),D.matrix(0,4,0,1,.9,1),6266188),D.addGeometry(new Sn(1.5,0),D.matrix(1.2,3.3,.6),6990165);let W={palm:[],pine:[],round:[]},Y=new I;for(let at=0;at<26e3;at++){let ft=(o()-.5)*3700,rt=(o()-.5)*3700,et=s.heightAt(ft,rt);if(et<2.4||et>215||ft>Dt.x0-34&&ft<Dt.x1+34&&rt>Dt.z0-34&&rt<Dt.z1+34||ft>ue.x0-6&&ft<ue.x1+14&&rt>ue.z0-6&&rt<ue.z1+6||P.has(Math.floor(ft/16)*4096+Math.floor(rt/16))||Math.hypot(ft-di.x,rt-di.z)<34||Math.hypot(ft-880,rt-n)<40||s.normalAt(ft,rt,Y).y<.84)continue;let zt=hs(ft*.0045+4,rt*.0045-2,3,91),Ut;if(et<8.5){if(o()>.2)continue;Ut="palm"}else if(et<42){if(o()>(zt-.38)*3.2)continue;Ut=o()<.12?"palm":"round"}else{if(o()>(zt-.3)*3.4)continue;Ut=et>70||o()<.6?"pine":"round"}W[Ut].push([ft,et,rt])}for(let at of i.parks)for(let ft=0;ft<22;ft++){let rt=at.x+(o()-.5)*2*(at.r-2),et=at.z+(o()-.5)*2*(at.r-2);Math.hypot(rt-at.x,et-at.z)<13||W.round.push([rt,Dt.y+oi,et])}let X=new Le({vertexColors:!0,flatShading:!0}),ut=new Gt,Q=new ce,ot=new Se,Ct=new it,nt=[];for(let[at,ft]of[["palm",T],["pine",w],["round",D]]){let rt=W[at],et=new ci(ft.build().geometry,X,rt.length);rt.forEach(([zt,Ut,J],U)=>{let st=(at==="palm"?.95:at==="pine"?1.25:1.05)*(.75+o()*.7);Q.setFromEuler(ot.set((o()-.5)*.08,o()*Math.PI*2,(o()-.5)*.08)),ut.compose(Y.set(zt,Ut-.15,J),Q,new I(st,st*(.85+o()*.35),st)),et.setMatrixAt(U,ut),et.setColorAt(U,Ct.setScalar(.82+o()*.36))}),et.userData.full=rt.length,et.castShadow=!0,et.receiveShadow=!1,et.frustumCulled=!1,r.add(et),nt.push(et)}r.userData.trees=nt}r.add(a.build());let Qt=new Lt({vertexColors:!0});r.add(l.build(Qt,!1));let ee=new Ht;ee.setAttribute("position",new Rt(g.flat(),3));let Ot=new Fr({color:16726570,size:7,sizeAttenuation:!0,transparent:!0,blending:le,depthWrite:!1,fog:!1}),_e=new Ys(ee,Ot);return _e.frustumCulled=!1,r.add(_e),{group:r,ramps:c,pads:h,rings:u,chains:S,spheres:d,launchMat:Ce,glowMat:Qt,update(P,T,w){for(let W of f)W(P,T,w);Vt(P);let D=Math.pow(Math.max(0,Math.sin(T*3.2)),6);Ot.opacity=(.25+.75*D)*Math.min(1,.35+w),Ot.color.setRGB(6,.8,.5),Qt.color.setScalar(.8+w*1.9),Ce.emissiveIntensity=.9+w*1.6}}}var Aa=class{constructor(t,e){let i=960;for(;i<1900&&va(880,i)>.3;)i+=4;this.pierZ=i,this.roads=new _a(va,i),this.terrain=new ya(this.roads.roads),this.colliders=new ds,this.terrainMesh=this.terrain.buildMesh(),t.add(this.terrainMesh),t.add(this.roads.buildMeshes(this.terrain)),t.add(this.roads.buildBridges(this.colliders,this.terrain)),this.city=zd(this.colliders),t.add(this.city.group),this.props=Bd({terrain:this.terrain,roads:this.roads,colliders:this.colliders,city:this.city,pierZ:i}),t.add(this.props.group),this.guide=kd(),t.add(this.guide.group),this.sky=new Sa(t,e),this.water=Ud(this.terrain.buildHeightTexture()),t.add(this.water),this.rings=this.props.rings,this.chains=this.props.chains,this.pads=this.props.pads,this.ramps=this.props.ramps,this.spheres=this.props.spheres,this.time=0}ground(t,e,i,n){let r=this.terrain.heightAt(t,i),o=r,a;if(t>Dt.x0&&t<Dt.x1&&i>Dt.z0&&i<Dt.z1||t>ue.x0+28&&t<ue.x1-20&&i>ue.z0+10&&i<ue.z1-10)o+=oi,a="road";else{let c=this.roads.surfaceAt(t,i);o+=oi*c,a=c>.5?"road":r<3.6?"sand":"grass"}n.box=null;let l=this.colliders.near(t,i);if(l)for(let c=0;c<l.length;c++){let h=l[c],u=t-h.x,d=i-h.z,f=u*h.c-d*h.s;if(f<-h.hx||f>h.hx)continue;let g=u*h.s+d*h.c;if(g<-h.hz||g>h.hz)continue;let x=ds.topAt(h,g);x<=e+.55&&x>o&&(o=x,n.box=h,a="road")}return n.h=o,n.surf=a,n.water=o<0,n}update(t,e,i){this.time+=t;let n=this.sky,r=n.v;n.update(t,e,i);let o=this.water.material.uniforms;o.uTime.value=this.time,o.uSunDir.value.copy(r.sunDir),o.uSunColor.value.copy(r.sun).multiplyScalar(Math.min(1.2,r.sunI/2.6)*n.weather.sun),o.uDeep.value.copy(r.deep),o.uShallow.value.copy(r.shallow),o.uFoam.value.copy(r.foam),o.uHorizon.value.copy(r.horizon),o.uZenith.value.copy(r.zenith),o.uFogColor.value.copy(n.scene.fog.color),o.uFogDensity.value=n.scene.fog.density,this.city.mats.A.emissiveIntensity=r.windows,this.city.mats.B.emissiveIntensity=r.windows*.8,this.props.update(t,this.time,r.lamps),this.guide.update(t,this.guideFocus||null,this.guideDim||0)}};var de={frontZ:1.38,rearZ:-1.34,wheelbase:2.72,trackHalf:.85,rFront:.34,rRear:.37,wFront:.27,wRear:.32,height:1.09,length:4.6},Ai=[{id:"white",name:"Stratus White",color:"#cfd1ce",metal:.12,rough:.36,coat:.7,cost:0},{id:"cherry",name:"Ember Red",color:"#a20d1c",metal:.55,rough:.3,coat:1,cost:1500},{id:"black",name:"Void Black",color:"#0b0b0d",metal:.4,rough:.22,coat:1,cost:4e3},{id:"silver",name:"Night Titanium",color:"#42464c",metal:.8,rough:.3,coat:1,cost:8e3},{id:"blue",name:"Abyss Blue",color:"#0f2f72",metal:.65,rough:.28,coat:1,cost:13e3},{id:"quick",name:"Mercury Flux",color:"#9a9fa6",metal:.95,rough:.2,coat:1,cost:2e4},{id:"stealth",name:"Graphite Shadow",color:"#55585d",metal:.3,rough:.5,coat:.4,cost:28e3},{id:"ultra",name:"Flare Red",color:"#d3101c",metal:.35,rough:.26,coat:1,cost:38e3},{id:"orange",name:"Sunset Orange",color:"#ee5a12",metal:.5,rough:.3,coat:1,cost:5e4},{id:"teal",name:"Aurora Teal",color:"#0f9d93",metal:.7,rough:.26,coat:1,cost:65e3},{id:"violet",name:"Ultraviolet",color:"#4a22b8",metal:.7,rough:.26,coat:1,cost:82e3},{id:"gold",name:"Solar Gold",color:"#c9961c",metal:.95,rough:.24,coat:1,cost:1e5},{id:"matte",name:"Carbon Matte",color:"#141416",metal:.2,rough:.78,coat:0,cost:125e3},{id:"chrome",name:"Liquid Chrome",color:"#c9ccd2",metal:1,rough:.06,coat:1,cost:15e4},{id:"aurum",name:"Aurum Leaf",color:"#d9b45c",metal:1,rough:.16,coat:1,cost:null,cores:!0}],qn=2.42,$i=-2.18,Ti=-.15,Zi=-2,ei=.14,ln=.27,$r=s=>ln-.045*qt(1.85,2.4,s)+.02*qt(-1.85,-2.18,s),lr=[{z:de.frontZ,r:de.rFront,a:de.rFront+.03},{z:de.rearZ,r:de.rRear,a:de.rRear+.035}],An=s=>Td(s.slice().sort((t,e)=>t[0]-e[0])),be={ySh:An([[-2.18,.735],[-1.95,.775],[-1.5,.82],[-1.2,.822],[-.75,.786],[-.15,.752],[.5,.742],[1,.742],[1.38,.745],[1.75,.69],[2.1,.57],[2.42,.4]]),wSh:An([[-2.18,.84],[-1.95,.93],[-1.5,.975],[-1.2,.97],[-.75,.92],[-.15,.875],[.5,.87],[1,.885],[1.38,.895],[1.65,.84],[1.95,.66],[2.2,.42],[2.42,.1]]),bulge:An([[-2.18,.03],[-1.7,.07],[-1.34,.08],[-.8,.055],[0,.045],[.8,.05],[1.38,.055],[2,.035],[2.42,.01]]),yHood:An([[Ti,.758],[.4,.738],[1,.712],[1.4,.69],[1.8,.635],[2.1,.56],[2.3,.475],[2.42,.4]]),yDeck:An([[$i,.73],[Zi,.755]]),fw:An([[-2.18,.2],[-1.3,.26],[Ti,.16],[.6,.22],[1.38,.26],[1.9,.18],[2.42,.03]]),wB:An([[Ti,.62],[-.4,.69],[-.9,.72],[-1.3,.7],[-1.65,.6],[-1.85,.46],[Zi,.3]]),yB:An([[Ti,.755],[-.6,.765],[-1.3,.775],[Zi,.755]]),yT:An([[Ti,.758],[-.35,.86],[-.62,.935],[-.9,.98],[-1.15,.992],[-1.42,.965],[-1.68,.9],[-1.88,.83],[Zi,.772]])},Od=s=>be.wSh(s)+be.bulge(s),qr=s=>Od(s)-.055;function Py(s){let t=0;for(let e of lr){let i=s-e.z;Math.abs(i)<e.a&&(t=Math.max(t,e.r+Math.sqrt(e.a*e.a-i*i)))}return t}var Iy=s=>lr.some(t=>Math.abs(s-t.z)<Math.sqrt(t.a*t.a-(t.r-ln)**2));function Ph(s,t){let e=$r(s),i=be.ySh(s),n=Et((t-e)/(i-e),0,1),r=qr(s),o=Od(s),a=be.wSh(s),l=.5,c=(n-l)*(n-1)/(l*1),h=n*(n-1)/(l*(l-1)),u=n*(n-l)/(1*(1-l));return r*c+o*h+a*u}var Ly=s=>s*s*(3-2*s);function Dy(){let s=[];for(let t=$i;t<qn-.02;t+=.055)s.push(t);s.push(qn);for(let t of lr)for(let e=0;e<=16;e++)s.push(t.z+t.a*Math.cos(e/16*Math.PI)*.999);return s.push(Ti,Ti-.06,Zi,Zi+.05),s.sort((t,e)=>t-e),s.filter((t,e)=>e===0||t-s[e-1]>.012)}function Ra(s,t){let e=[],i=[],n=s.length,r=s[0].length;for(let a of[1,-1]){let l=e.length/3;for(let h of s)for(let u of h)e.push(u[0]*a,u[1],u[2]);let c=!1;t:for(let h=Math.floor(n/2);h<n-1;h++)for(let u=0;u<r-1;u++){let d=s[h][u],f=s[h+1][u],g=s[h][u+1],x=[(f[0]-d[0])*a,f[1]-d[1],f[2]-d[2]],m=[(g[0]-d[0])*a,g[1]-d[1],g[2]-d[2]],p=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]];if(Math.hypot(p[0],p[1],p[2])<1e-7)continue;let v=t(d,a);c=p[0]*v[0]+p[1]*v[1]+p[2]*v[2]<0;break t}for(let h=0;h<n-1;h++)for(let u=0;u<r-1;u++){let d=l+h*r+u,f=d+r,g=f+1,x=d+1;c?i.push(d,g,f,d,x,g):i.push(d,f,g,d,g,x)}}let o=new Ht;return o.setAttribute("position",new Rt(e,3)),o.setIndex(i),o.computeVertexNormals(),o}function Ca(s,t,e){let i=[...t],n=[];for(let o of[1,-1]){let a=i.length/3;for(let l of s)i.push(l[0]*o,l[1],l[2]);for(let l=0;l<s.length-1;l++){let c=a+l,h=c+1,u=i[c*3]-t[0],d=i[c*3+1]-t[1],f=i[h*3]-t[0],g=i[h*3+1]-t[1],x=u*g-d*f;Math.abs(x)<1e-9||(x>0==e>0?n.push(0,c,h):n.push(0,h,c))}}let r=new Ht;return r.setAttribute("position",new Rt(i,3)),r.setIndex(n),r.computeVertexNormals(),r}function Hd(s){let t=be.ySh(s),e=be.wSh(s),i=[],n=s<Ti-.001&&s>Zi+.001,r=s<=Zi+.001,o=r?be.yDeck(s):be.yHood(s),a=g=>o+(r?.004:.014)-(r?.02:.035)*(g/.7),l=n?be.wB(s):0,c=n?be.yB(s):a(0),h=Math.max(l+.02,e-be.fw(s)),u=n?bt(c,t,.25):a(h),d=e-Math.min(.08,(e-h)*.35),f=Math.max(t,u)+.012*qt(0,.1,e-h);i.push([e,t,s],[bt(e,d,.55),bt(t,f,.8),s],[d,f,s]);for(let g=1;g<=4;g++){let x=Ly(g/4);i.push([bt(d,h,g/4),bt(f,u,x),s])}for(let g=1;g<=4;g++){let x=g/4,m=bt(h,l,x);i.push([m,n?bt(u,c,x):a(m),s])}return i}function Uy(s,t){let e=Hd(t);for(let i=0;i<e.length-1;i++){let n=e[i],r=e[i+1];if(s<=n[0]&&s>=r[0]||s>=n[0]&&s<=r[0])return bt(n[1],r[1],(s-n[0])/(r[0]-n[0]||1e-6))}return e[e.length-1][1]}function zy(s){let t=be.ySh(s),e=Math.max($r(s),Py(s)),i=[];for(let n=0;n<=10;n++){let r=n/10,o=bt(t,e,1-Math.pow(1-r,1.3));i.push([Ph(s,o),o,s])}return i}function Ch(s){let t=qr(s),e=$r(s);return[[t,e,s],[t-.012,bt(e,ei,.6),s],[t-.05,ei+.008,s],[t-.1,ei,s],[0,ei,s]]}function Ny(s){let t=be.wB(s),e=be.yB(s),i=Math.max(e+.004,be.yT(s)),n=[];for(let r=0;r<=12;r++){let o=r/12*Math.PI*.5;n.push([t*Math.pow(Math.cos(o),.72),e+(i-e)*Math.pow(Math.sin(o),.8),s])}return n}function Fy(){let s=Dy(),t=()=>[0,1,0],e=(c,h)=>[h,.25,0],i=s.map(Hd),n=s.map(zy),r={deck:Ra(i,t),side:Ra(n,e)},o=[[],[],[]];for(let c of s)Iy(c)||o[c<de.rearZ?0:c<de.frontZ?1:2].push(Ch(c));r.lower=o.filter(c=>c.length>1).map(c=>Ra(c,(h,u)=>[u,-.6,0]));let a=c=>{let h=n[s.indexOf(c)].slice().reverse();return[[0,h[0][1],c],...h,...i[s.indexOf(c)].slice(1)]};r.noseCap=Ca(a(qn),[0,.37,qn+.03],1),r.tailCap=Ca(a($i),[0,.5,$i-.012],-1),r.noseLow=Ca(Ch(qn),[0,($r(qn)+ei)/2,qn+.01],1),r.tailLow=Ca(Ch($i),[0,($r($i)+ei)/2,$i-.01],-1),r.floor=new Ht;{let c=[],h=[];for(let u of lr){let d=Math.sqrt(u.a*u.a-(u.r-ln)**2)+.03,f=c.length/3;c.push(-.43,ei,u.z-d,.43,ei,u.z-d,.43,ei,u.z+d,-.43,ei,u.z+d),h.push(f,f+1,f+2,f,f+2,f+3)}r.floor.setAttribute("position",new Rt(c,3)),r.floor.setIndex(h),r.floor.computeVertexNormals()}let l=s.filter(c=>c<=Ti+1e-4&&c>=Zi-1e-4);return r.canopy=Ra(l.map(Ny),(c,h)=>[h*.3,1,0]),r}function ky(s,t,e){let i=new Jt,n=[[s-.085,-t/2],[s-.025,-t/2],[s,-t/2+.03],[s,t/2-.03],[s-.025,t/2],[s-.085,t/2]],r=new lt(new kr(n.map(b=>new wt(b[0],b[1])),24).rotateZ(-Math.PI/2),e.tire),o=s-.08,a=t/2-.03,l=new Ke,c=new Gt;l.addGeometry(new Ii(o,24).rotateY(Math.PI/2),c.makeTranslation(t*.12,0,0),16777215);let h=new lt(new fe(o*.8,o*.8,.02,20).rotateZ(Math.PI/2).translate(t*.18,0,0),e.brake),u=new lt(new Te(.06,o*.5,.12).translate(t*.26,o*.55,-.05),e.caliper),d=[],f=[],g=(b,M,L,N)=>{let z=d.length/3;d.push(...b,...M,...L,...N),f.push(z,z+1,z+2,z,z+2,z+3)},x=(b,M,L)=>[L,Math.sin(M)*b,Math.cos(M)*b],m=.075,p=o-.012;for(let b=0;b<10;b++)for(let M of[-.075,.075]){let L=b/10*Math.PI*2+M,N=L+.24,z=.011/m,B=.017/p;g(x(m,L-z,a),x(p,N-B,a-.012),x(p,N+B,a-.012),x(m,L+z,a))}let _=new He(o-.006,.012,5,28).rotateY(Math.PI/2).translate(a-.01,0,0),v=new fe(.068,.078,.04,14).rotateZ(-Math.PI/2).translate(a+.004,0,0),y=new Ht;y.setAttribute("position",new Rt(d,3)),y.setIndex(f),y.computeVertexNormals();let R=new Ke;R.addGeometry(y,c.identity(),16777215),R.addGeometry(_,c.identity(),16777215);let E=l.build(e.rimDark,!1),S=R.build(e.rim,!1),A=new lt(v,e.rimDark);return E.matrixAutoUpdate=S.matrixAutoUpdate=!0,i.add(r,E,h,u,S,A),r.castShadow=!0,i}var Pa=new ia;function an(s,t,e,i,n,r=.005){let o=[],a=[],l=[];for(let h=0;h<e;h++)for(let u=0;u<t;u++){let d=i(u/(t-1),h/(e-1)),f=null;for(let g=0;g<4&&!f;g++)Pa.set(g?d.clone().add(Di((g&1?1:-1)*.002*g,(g&2?1:-1)*.002*g,.002*g)):d,n),f=Pa.intersectObjects(s,!1)[0]||null;if(f){let g=f.face.normal.clone();g.dot(n)>0&&g.negate();let x=f.point.addScaledVector(g,r);o.push(x.x,x.y,x.z),l.push(!0)}else o.push(d.x,d.y,d.z),l.push(!1)}for(let h=0;h<e-1;h++)for(let u=0;u<t-1;u++){let d=h*t+u,f=d+1,g=d+t+1,x=d+t;l[d]&&l[f]&&l[g]&&l[x]&&a.push(d,f,g,d,g,x)}let c=new Ht;return c.setAttribute("position",new Rt(o,3)),c.setIndex(a),c.computeVertexNormals(),c}var Di=(s,t,e)=>new I(s,t,e);function By(s){let t=new Jt,e=(u,d,f,g,x,m,p,_=0)=>{let v=new lt(new Te(u,d,f),p);return v.position.set(g,x,m),v.rotation.x=_,t.add(v),v},i=[],n=[],r=(u,d,f,g)=>{let x=i.length/3;i.push(...u,...d,...f,...g),n.push(x,x+1,x+2,x,x+2,x+3)},o=[];for(let u=Ti-.04;u>Zi+.06;u-=.08)o.push(u);for(let u=0;u<o.length-1;u++){let d=o[u],f=o[u+1],g=be.wB(d)-.012,x=be.wB(f)-.012;for(let m of[1,-1])r([m*g,.3,d],[m*x,.3,f],[m*x,be.yB(f)-.004,f],[m*g,be.yB(d)-.004,d]);r([-g,.3,d],[g,.3,d],[x,.3,f],[-x,.3,f])}let a=new Ht;a.setAttribute("position",new Rt(i,3)),a.setIndex(n),a.computeVertexNormals(),t.add(new lt(a,s.cabin));let l=be.wB(Ti-.05);e(l*2,.46,.03,0,.53,Ti-.05,s.cabin),e(1.3,.12,.3,0,.66,-.36,s.cabin,-.18),e(1.16,.015,.2,0,.725,-.39,s.trimSoft,-.18),e(.26,.13,.012,0,.69,-.5,s.screen,-.5),e(.18,.16,.95,0,.4,-.95,s.cabin),e(1.1,.5,.03,0,.56,-1.5,s.cabin),e(.84,.02,.44,0,.77,-1.72,s.cabin);for(let u of[1,-1]){let d=u*.33;e(.44,.08,.46,d,.34,-1,s.seat),e(.46,.05,.4,d,.385,-1,s.seatSide),e(.44,.5,.09,d,.58,-1.28,s.seat,-.42),e(.48,.46,.04,d,.56,-1.32,s.seatSide,-.42),e(.24,.13,.08,d,.83,-1.42,s.seat,-.42)}let c=new Jt,h=(u,d,f,g,x,m=s.trimSoft)=>{let p=new lt(new Te(u,d,f),m);p.position.set(g,x,0),c.add(p)};return h(.3,.028,.03,0,-.055),h(.034,.12,.034,-.15,-.005),h(.034,.12,.034,.15,-.005),h(.11,.06,.04,0,-.03,s.seatSide),h(.06,.012,.012,0,.01,s.screen),c.position.set(.33,.68,-.62),c.rotation.x=-.55,t.add(c),e(.05,.05,.16,.33,.65,-.54,s.trimSoft,-.55),e(.06,.04,.02,.33,.715,-.5,s.screen,-.6),t}var Ia=class{constructor(){this.root=new Jt,this.body=new Jt,this.root.add(this.body);let t=this.mats={paint:new Zs({color:13619662,metalness:.12,roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1}),glassT:new Zs({color:15661815,metalness:0,roughness:.03,transmission:.9,ior:1.5,thickness:.05,attenuationColor:new it(12116696),attenuationDistance:.9,specularIntensity:1,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.02}),glassF:new Zs({color:726548,metalness:0,roughness:.04,transparent:!0,opacity:.22,depthWrite:!1,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.03,blending:ah,blendSrc:lh,blendDst:Ir,blendEquation:yn}),black:new Ne({color:723982,metalness:.3,roughness:.55}),trim:new Ne({color:723982,metalness:.35,roughness:.5,side:ie}),liner:new Ne({color:526602,roughness:.9,metalness:0,side:ie}),lens:new Ne({color:329223,metalness:.6,roughness:.15,side:ie}),titan:new Ne({color:10132899,metalness:.95,roughness:.3,side:ie}),cabin:new Ne({color:1776672,roughness:.8,metalness:.1,side:ie}),trimSoft:new Ne({color:1382171,roughness:.28,metalness:.8}),seat:new Ne({color:15131354,roughness:.62,metalness:0}),seatSide:new Ne({color:1974051,roughness:.6,metalness:.1}),screen:new Lt({color:2773880}),tire:new Ne({color:1250327,roughness:.9,metalness:0}),rim:new Ne({color:11843775,metalness:.95,roughness:.26,side:ie}),rimDark:new Ne({color:1316120,metalness:.7,roughness:.5}),brake:new Ne({color:4869458,metalness:.8,roughness:.45}),caliper:new Ne({color:1908515,metalness:.5,roughness:.4}),head:new Lt({color:16777215,side:ie}),tail:new Lt({color:16719892,side:ie}),nozzle:new Lt({color:0})};t.head.color.setRGB(3.4,3.5,3.8),t.tail.color.setRGB(3.4,.07,.05);let e=Fy(),i=[],n=(p,_,v=!1)=>{let y=new lt(p,_);return y.castShadow=v,this.body.add(y),y};for(let p of["deck","side","noseCap","tailCap"])i.push(n(e[p],t.paint,!0));for(let p of e.lower)i.push(n(p,t.black,!0));i.push(n(e.noseLow,t.black),n(e.tailLow,t.black),n(e.floor,t.black)),this.body.add(By(t)),this.canopy=n(e.canopy,t.glassT),this.canopy.renderOrder=3,this.body.updateMatrixWorld(!0);let r=Di(0,0,-1),o=Di(0,0,1),a=p=>Di(-p,0,0),l=p=>(_,v)=>{let[y,R]=p(_,v);return Di(y,R,5)},c=p=>(_,v)=>{let[y,R]=p(_,v);return Di(y,R,-5)},h=(p,_)=>(v,y)=>{let[R,E]=_(v,y);return Di(p*3,E,R)},u=(p,_)=>{let v=_?1.2:$i,y=_?qn:-1.2;for(let R=0;R<30;R++){let E=(v+y)/2;be.wSh(E)>p===_?v=E:y=E}return(v+y)/2},d=.365;n(an(i,64,2,l((p,_)=>[bt(-.7,.7,p),d+bt(-.0055,.0055,_)]),r,.005),t.head);for(let p of[1,-1])n(an(i,14,3,l((_,v)=>{let y=Math.sin(Math.pow(_,.8)*Math.PI);return[p*bt(.6,.84,_),d+_*.035+bt(-1,1,v)*(.006+.022*y)]}),r,.003),t.lens),n(an(i,14,2,l((_,v)=>{let y=Math.sin(Math.pow(_,.8)*Math.PI);return[p*bt(.62,.82,_),d+.002+_*.035+bt(-1,1,v)*(.003+.01*y)]}),r,.006),t.head);n(an(i,30,2,l((p,_)=>[bt(-.6,.6,p),bt(.228,.248,_)]),r,.004),t.trim),n(an(i,60,2,c((p,_)=>{let v=bt(-.8,.8,p),y=be.ySh($i)-.03;return[v,y+bt(-.008,.008,_)]}),o,.005),t.tail);for(let p of[1,-1])n(an(i,12,2,h(p,(_,v)=>{let y=bt(-2.16,-1.9,_);return[y,be.ySh(y)-.03+bt(-1,1,v)*.008*(1-_*.6)]}),a(p),.005),t.tail);n(an(i,30,3,c((p,_)=>{let v=bt(-.74,.74,p),y=Math.abs(v)/.74;return[v,bt(.27,.37-y*y*.05,_)]}),o,.004),t.trim);for(let p of[-.62,-.5,.5,.62])n(new Te(.012,.07,.26).translate(p,.18,$i+.14),t.trim);let f=1/0;for(let[p,_]of[[-.24,.2],[.24,.2],[-.24,.31],[.24,.31],[0,.255]]){Pa.set(Di(p,_,-5),o);let v=Pa.intersectObjects(i,!1)[0];v&&(f=Math.min(f,v.point.z))}isFinite(f)||(f=$i),n(an(i,14,4,c((p,_)=>[bt(-.25,.25,p),bt(.19,.32,_)]),o,.006),t.lens),this.nozzles=[];let g=new kr([[.03,.03],[.036,.018],[.046,.006],[.052,0]].map(p=>new wt(p[0],p[1])),20).rotateX(Math.PI/2);for(let p of[-.15,0,.15])n(g.clone().translate(p,.255,f-.016),t.titan),n(new Ii(.031,16).rotateY(Math.PI).translate(p,.255,f-.008),t.nozzle),this.nozzles.push(Di(p,.255,f-.02));this.shutter=n(new Te(.52,.14,.008),t.black),this.shutterY=.255,this.shutter.position.set(0,this.shutterY,f-.024),this.flap=0;for(let p of[1,-1]){n(an(i,12,5,h(p,(v,y)=>{let R=bt(.98,.52,v),E=.15*Math.pow(1-v,.6)+.012;return[R,bt(.47-E*.5,.47+E*.5,y)]}),a(p),.004),t.trim);for(let[v,y]of[[.42,-.05],[-.62,.05]])n(an(i,2,12,h(p,(R,E)=>[v+bt(-.0025,.0025,R)+y*E,bt(.3,be.ySh(v)-.02,E)]),a(p),.003),t.trim);n(new fe(.022,.03,.1,10).rotateX(Math.PI/2).translate(p*(be.wB(-.3)+.06),be.yB(-.3)+.04,-.3),t.paint,!0).geometry.computeVertexNormals()}{let p=[],_=[],v=[];for(let R=Ti;R>=Zi;R-=.05)v.push(R);for(let R of[1,-1]){let E=p.length/3;v.forEach((S,A)=>{let b=be.wB(S),M=be.yB(S);p.push(R*(b+.012),M+.004,S,R*(b-.004),M+.016,S),A&&_.push(E+A*2-2,E+A*2,E+A*2+1,E+A*2-2,E+A*2+1,E+A*2-1)})}let y=new Ht;y.setAttribute("position",new Rt(p,3)),y.setIndex(_),y.computeVertexNormals(),n(y,t.trim)}for(let p of lr){let _=-Math.asin((p.r-ln)/p.a);for(let v of[1,-1]){let y=[];for(let z=0;z<=24;z++){let B=bt(_,Math.PI-_,z/24),q=p.z+p.a*Math.cos(B),V=p.r+p.a*Math.sin(B);y.push(Di(v*(Ph(q,V)-.006),V+.004,q))}n(new $s(new nn(y),40,.016,6,!1),t.paint,!0);let R=qr(p.z)-.02,E=.43,S=[],A=[],b=8,M=24;for(let z=0;z<=b;z++){let B=bt(E,R,z/b);for(let q=0;q<=M;q++){let V=q/M*Math.PI,j=p.z+(p.a+.01)*Math.cos(V),H=Math.min(p.r+(p.a+.01)*Math.sin(V),Uy(B,j)-.025);if(S.push(v*B,Math.max(ei,H),j),z&&q){let ht=(z-1)*(M+1)+q-1,dt=ht+M+1;A.push(ht,dt,dt+1,ht,dt+1,ht+1)}}}let L=S.length/3;for(let z=0;z<=M;z++){let B=z*3;S.push(v*E,ei,S[B+2])}for(let z=0;z<M;z++)A.push(z,z+1,L+z+1,z,L+z+1,L+z);let N=new Ht;N.setAttribute("position",new Rt(S,3)),N.setIndex(A),N.computeVertexNormals(),(this.liners=this.liners||{})[`${p.z}:${v}`]=n(N,t.liner)}}this.wheels=[],this.liftPoints=[],this.covers=[];let x=[{z:de.frontZ,s:1,r:de.rFront,w:de.wFront,front:!0},{z:de.frontZ,s:-1,r:de.rFront,w:de.wFront,front:!0},{z:de.rearZ,s:1,r:de.rRear,w:de.wRear},{z:de.rearZ,s:-1,r:de.rRear,w:de.wRear}],m=this.jetMat=new Lt({color:new it(1.2,2.6,3.4),transparent:!0,opacity:0,blending:le,depthWrite:!1,side:ie});for(let p of x){let _=new Jt,v=new Jt,y=new Jt,R=p.s*(de.trackHalf+(p.front?0:.012)-p.w/2+.13);_.position.set(R,p.r,p.z);let E=ky(p.r,p.w,t);p.s<0&&(E.rotation.y=Math.PI),y.add(E),v.add(y),_.add(v),this.body.add(_);let S=Di(p.s*.55,.45,p.z);this.wheels.push({pivot:_,steer:v,spin:y,home:_.position.clone(),tuck:S,...p}),this.liftPoints.push(Di(p.s*.64,ei-.012,p.z)),this.covers.push(this.buildCover(p,lr[p.front?0:1],t,m))}this.fold=-1,this.spinAngle=0,this.setPaint(Ai[0]),this.pose(0,0,0,0)}setGlassQuality(t){this.canopy.material=t?this.mats.glassT:this.mats.glassF}buildCover(t,e,i,n){let a=(f,g)=>{let x=new Ht;x.setAttribute("position",new ye(new Float32Array(f*3),3).setUsage(wi));let m=[];for(let _=0;_<f/18-1;_++)for(let v=0;v<17;v++){let y=_*18+v,R=y+1,E=y+18+1,S=y+18;t.s>0?m.push(y,R,E,y,E,S):m.push(y,E,R,y,S,E)}x.setIndex(m);let p=new lt(x,g);return p.frustumCulled=!1,p.castShadow=!0,this.body.add(p),{geo:x,mesh:p}},l=qr(e.z)-.01,c=.42,h=Math.sqrt(e.a*e.a-(e.r-ln)**2)+.012,u=new lt(new Je(1,h*2).rotateX(Math.PI/2),i.paint);u.position.set(t.s*c,ei-.004,e.z),this.body.add(u);let d=new lt(new sn(.06,.15,24).rotateX(Math.PI/2),n);return d.position.set(t.s*.64,ei-.008,e.z),this.body.add(d),u.castShadow=!0,{d:t,arch:e,span:h,skin:a(126,i.paint),sill:a(54,i.black),plate:u,port:d,xo:l,xi:c,cols:18,rows:7,k:-1,liner:this.liners[`${e.z}:${t.s}`]}}updateCover(t,e){if(Math.abs(e-t.k)<1e-4)return;t.k=e;let i=e>.002;if(t.skin.mesh.visible=t.sill.mesh.visible=t.plate.visible=t.port.visible=i,!i)return;let{d:n,arch:r,cols:o,rows:a}=t,l=t.skin.geo.attributes.position,c=t.sill.geo.attributes.position,h=t.span;t.liner&&(t.liner.visible=e<.999);for(let d=0;d<o;d++){let f=bt(-h,h,d/(o-1)),g=r.z+f,x=Math.max(ln,r.r+Math.sqrt(Math.max(0,r.a*r.a-f*f)))+.01,m=x-(x-ei)*e,p=Math.max(m,Math.min(x,ln));for(let v=0;v<a;v++){let y=bt(x,p,v/(a-1));l.setXYZ(v*o+d,n.s*(Ph(g,y)+.005),y,g)}let _=Math.min(p,ln);for(let v=0;v<3;v++){let y=bt(_,Math.min(m,_),v/2),R=Et((ln-y)/(ln-ei),0,1);c.setXYZ(v*o+d,n.s*(qr(g)-.05*R*R+.003),y,g)}}l.needsUpdate=c.needsUpdate=!0,t.skin.geo.computeVertexNormals(),t.sill.geo.computeVertexNormals();let u=(t.xo-t.xi)*e;t.plate.scale.x=Math.max(.001,u),t.plate.position.x=n.s*(t.xi+u/2),t.port.material=this.jetMat}setPaint(t){let e=this.mats.paint;e.color.set(t.color),e.metalness=t.metal,e.roughness=Math.max(t.rough,.14),e.clearcoat=t.coat,this.paint=t}pose(t,e,i,n){this.spinAngle+=i;let r=qt(0,.55,t),o=qt(.12,.55,t),a=qt(.5,1,t);for(let l of this.wheels)l.pivot.rotation.z=-l.s*r*Math.PI/2,l.pivot.position.set(bt(l.home.x,l.tuck.x,r),bt(l.home.y,l.tuck.y,o),l.home.z),l.steer.rotation.y=l.front?e*(1-r):0,l.spin.rotation.x=this.spinAngle*(1-r),l.pivot.visible=a<.999;if(t!==this.fold)for(let l of this.covers)this.updateCover(l,a);this.fold=t,this.jetMat.opacity=a*Math.max(n,.3)}setLights(t,e){let i=this.mats.tail.color,n=1+t*1.6+e*.3;i.setRGB(3.4*n,.07*n,.05*n);let r=3.2+e*3;this.mats.head.color.setRGB(r,r*1.03,r*1.12)}setThrust(t,e=t){let i=this.thrustTint||[.43,.71,1];this.mats.nozzle.color.setRGB(7*t*i[0],7*t*i[1],7*t*i[2]),this.flap+=((e>.04?1:0)-this.flap)*.18,this.shutter.position.y=this.shutterY-this.flap*.11,this.shutter.scale.y=1-this.flap*.85,this.shutter.visible=this.flap<.98}};var Oy=66,Hy=92,Da=100,Vy=15,Vd=23,Gy=15,Gd=720,Ih=2500,La=1,Wd=1.15,Lh=1.15,Ui=new Se(0,0,0,"YXZ"),Xd=new ce,Zr=new I,Oe={h:0,surf:"road",box:null,water:!1},Wy={h:0,surf:"road",box:null,water:!1},Ua=class{constructor(t){this.world=t,this.pos=new I,this.prev=new I,this.vel=new I,this.quat=new ce,this.angVel=new I,this.events=[],this.near=[],this.safe={x:Be.x,z:Be.z,yaw:Be.yaw},this.time=0,this.reset(Be.x,Be.z,Be.yaw)}reset(t,e,i){this.upg||(this.upg={fly:1,climb:1,regen:1,road:1}),this.world.ground(t,5e3,e,Oe),this.pos.set(t,Math.max(Oe.h,0),e),this.prev.copy(this.pos),this.vel.set(0,0,0),this.angVel.set(0,0,0),this.yaw=i,this.pitch=0,this.roll=0,this.yawRate=0,this.mode="drive",this.fold=0,this.foldTarget=0,this.steer=0,this.speed=0,this.slip=0,this.boost=1,this.boosting=!1,this.braking=!1,this.thrust=0,this.lift=0,this.offGround=0,this.airTime=0,this.flyTime=0,this.launchAssist=0,this.recover=0,this.rollTrick=0,this.rollDir=0,this.pitchLock=!1,this.launching=!1,this.lastThrottle=0,this.surf="road",this.groundY=this.pos.y,this.alt=0,this.overWater=!1,this.lastRamp=null,this.lastRampT=-9,this.underT=-9,this.underAward=-9,this.hitT=-9,this.safeT=0,this.syncQuat()}syncQuat(){Ui.set(this.pitch,this.yaw,this.roll+this.rollTrick,"YXZ"),this.quat.setFromEuler(Ui)}eulerFromQuat(){Ui.setFromQuaternion(this.quat,"YXZ"),this.yaw=Ui.y,this.pitch=Ui.x,this.roll=Ui.z}emit(t,e){this.events.push(Object.assign({type:t},e))}engageFlight(t=!1){if(this.mode==="fly")return;let e=this.mode==="drive";this.mode==="air"&&this.eulerFromQuat(),this.mode="fly",this.launching=!1,this.foldTarget=1,this.flyTime=0,this.rollTrick=0,this.launchAssist=t?1.5:0,e&&(this.pos.y+=.25,this.vel.y=Math.max(this.vel.y,7.5),this.launchAssist=.45),this.emit("engage",{fromRamp:t,wasGround:e})}dropFlight(){if(this.mode==="fly"){if(this.waterHover){this.emit("waterHover",{blocked:!0});return}this.syncQuat(),this.mode="air",this.foldTarget=0,this.airTime=0,this.angVel.set(0,0,0),this.emit("disengage",{})}}step(t,e){if(this.time+=t,this.prev.copy(this.pos),this.mode==="sunk"){this.vel.multiplyScalar(1-3*t),this.pos.addScaledVector(this.vel,t),this.thrust=this.lift=0,this.speed=0;return}e.fly&&(this.mode==="fly"?this.dropFlight():this.engageFlight(!1)),this.mode==="drive"?this.stepDrive(t,e):this.mode==="air"?this.stepAir(t,e):this.stepFly(t,e),this.collide(t),this.fold=Et(this.fold+Math.sign(this.foldTarget-this.fold)*t/.42,0,1),Math.abs(this.fold-this.foldTarget)<t/.42&&(this.fold=this.foldTarget);let i=Math.hypot(this.pos.x,this.pos.z);if(i>Ih){let n=Math.atan2(-this.pos.x,-this.pos.z);this.mode!=="air"?this.yaw=Xn(this.yaw,n,qt(Ih,Ih+500,i)*1.6,t):(this.vel.x-=this.pos.x/i*30*t,this.vel.z-=this.pos.z/i*30*t),this.time-(this.edgeT||-9)>6&&(this.edgeT=this.time,this.emit("edge",{}))}this.mode!=="air"&&this.syncQuat(),this.speed=Math.hypot(this.vel.x,this.vel.z)}stepDrive(t,e){let i=this.world,n=this.pos;this.lastThrottle=e.throttle,this.steer=te(this.steer,-e.steer,8,t);let r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vel.x*r+this.vel.z*o,l=this.offGround<.05,c=this.surf==="road"?1:this.surf==="grass"?.82:.66,h=e.shift&&Math.abs(a)>4,u=bt(.6,.075,qt(0,72,Math.abs(a))),d=a*Math.tan(this.steer*u)/de.wheelbase,f=(h?31:25)*c/Math.max(Math.abs(a),7);d=Et(d,-f,f)*(h?1.5:1),l&&(this.yaw+=d*t),this.yawRate=d,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vel.x*r+this.vel.z*o;let g=this.vel.x*o-this.vel.z*r,x=de.trackHalf,m=(B,q)=>i.ground(n.x+B*o+q*r,n.y,n.z-B*r+q*o,Wy).h,p=m(x,de.frontZ),_=m(-x,de.frontZ),v=m(x,de.rearZ),y=m(-x,de.rearZ);i.ground(n.x,n.y,n.z,Oe);let R=(p+_)/2,E=(v+y)/2,S=Math.max(Oe.h,(R+E)/2);this.surf=Oe.surf,this.groundY=S,this.alt=n.y-S,this.overWater=Oe.water,Oe.box&&Oe.box.kind==="ramp"&&(this.lastRamp=Oe.box,this.lastRampT=this.time);let A=0;Math.abs(R-E)<1.6&&(A=(R-E)/de.wheelbase,this.pitch=te(this.pitch,-Math.atan(A),l?14:3,t)),Math.abs(p+v-_-y)<2.4&&(this.roll=te(this.roll,Math.atan((p+v-_-y)/(4*x)),l?12:3,t)),this.boosting=e.boost&&this.boost>.01&&e.throttle>=0&&a>-1;let b=this.boosting?Hy*this.upg.road:Oy,M=0;if(this.braking=!1,this.boosting||e.throttle>0){let B=this.boosting?1:e.throttle;a<0?M=30*B:M=(this.boosting?27:16)*B*Et(1-Math.pow(a/b,2.2),-.4,1)}else e.throttle<0&&(a>.6?(M=36*e.throttle,this.braking=!0):M=10*e.throttle*Et(1+a/Gy,0,1));let L=this.surf==="road"?.35:this.surf==="grass"?2:3.4;M-=Math.sign(a)*L*Math.min(1,Math.abs(a)/2)+5e-4*a*Math.abs(a),h&&(M-=Math.sign(a)*5),!this.boosting&&e.throttle===0&&Math.abs(a)<.4&&(a=0),M-=Vd*.75*A/Math.sqrt(1+A*A),this.accel=l&&(this.boosting||e.throttle>0)?Math.max(0,M):0,l&&(a+=M*t*(this.surf==="road"?1:this.boosting?.9:.86),g*=Math.exp(-(h?2.3:11.5)*c*t)),this.slip=Math.abs(g),this.boost=Et(this.boost+(this.boosting?-.3:.085*this.upg.regen)*t,0,1),this.thrust=te(this.thrust,this.boosting?1:0,8,t),this.lift=te(this.lift,0,6,t),this.vel.x=r*a+o*g,this.vel.z=o*a-r*g,n.x+=this.vel.x*t,n.z+=this.vel.z*t;let N=this.vel.y-Vd*t,z=n.y+N*t;if(z>S+.015?(n.y=z,this.vel.y=N,this.offGround+=t,this.offGround>.085&&z-S>.4&&this.takeOff()):(this.vel.y=Et((S-n.y)/t,-30,45),this.offGround>.2&&this.emit("thump",{impact:-N}),n.y=S,this.offGround=0),this.overWater&&n.y<-.55)return this.sink();l&&!this.overWater&&S>1.5&&this.time-this.safeT>1.2&&Math.abs(a)>2&&this.time-this.hitT>1.5&&(this.safeT=this.time,this.safe.x=n.x-r*4,this.safe.z=n.z-o*4,this.safe.yaw=this.yaw)}sink(){this.mode="sunk",this.vel.y=Math.max(this.vel.y,-3),this.boosting=this.braking=!1,this.emit("splash",{})}takeOff(){this.mode="air",this.airTime=this.offGround,this.pitchLock=this.lastThrottle>0,this.angVel.set(0,this.yawRate*.35,0),this.syncQuat();let t=this.time-this.lastRampT<.25?this.lastRamp:null,e=Math.hypot(this.vel.x,this.vel.z);this.emit("jump",{ramp:t,speed:e}),t&&t.launch&&e>36&&this.emit("launch",{ramp:t,speed:e})}stepAir(t,e){let i=this.pos;if(this.airTime+=t,this.steer=te(this.steer,0,6,t),this.thrust=te(this.thrust,0,8,t),this.boosting=!1,this.braking=!1,e.boostPressed&&this.airTime>.12&&this.recover<=0)return this.engageFlight(!1);this.vel.y-=Vy*t;let n=1-.035*t;this.vel.x*=n,this.vel.z*=n,i.addScaledVector(this.vel,t),this.pitchLock&&e.throttle<=0&&(this.pitchLock=!1);let r=this.launching?0:1,o=this.pitchLock?0:e.throttle*r,a=o!==0||e.steer*r!==0||e.roll*r!==0;this.angVel.x=te(this.angVel.x,o*4.4,7,t),this.angVel.y=te(this.angVel.y,-e.steer*3.8*r,7,t),this.angVel.z=te(this.angVel.z,e.roll*6*r,7,t);let l=this.angVel,c=l.length();if(c>1e-4&&(Xd.setFromAxisAngle(Zr.copy(l).divideScalar(c),c*t),this.quat.multiply(Xd).normalize()),this.recover>0||!a&&this.airTime>.3){Ui.setFromQuaternion(this.quat,"YXZ");let h=this.recover>0?9:1.7;Ui.x=te(Ui.x,Et(-Math.atan2(this.vel.y,Math.max(8,Math.hypot(this.vel.x,this.vel.z)))*.35,-.3,.3),h,t),Ui.z=te(Ui.z,0,h,t),this.quat.setFromEuler(Ui),this.recover-=t}if(this.world.ground(i.x,i.y+.2,i.z,Oe),this.groundY=Oe.h,this.overWater=Oe.water,this.alt=i.y-Math.max(Oe.h,0),Oe.water&&i.y<-.5)return this.sink();if(i.y<=Oe.h){let h=-this.vel.y,u=Zr.set(0,1,0).applyQuaternion(this.quat).y;i.y=Oe.h,u>.5?(this.eulerFromQuat(),this.mode="drive",this.launching=!1,this.offGround=0,this.vel.y=0,this.surf=Oe.surf,this.emit("land",{impact:h,airTime:this.airTime,clean:u>.9,fromFlight:!1,x:i.x,y:i.y,z:i.z})):(this.vel.y=Et(h*.35,3.5,7),this.vel.x*=.6,this.vel.z*=.6,this.recover=.5,this.airTime=0,this.angVel.set(0,0,0),this.hitT=this.time,this.emit("crash",{impact:Math.max(h,8),flipped:!0}))}}stepFly(t,e){let i=this.pos,n=this.world;this.flyTime+=t,this.steer=te(this.steer,-e.steer,6,t);let r=Math.hypot(this.vel.x,this.vel.z),o=Et(r/Da,0,1);this.yawRate=te(this.yawRate,-e.steer*bt(1.75,.8,o),5.5,t),this.yaw+=this.yawRate*t;let a=Math.sin(this.yaw),l=Math.cos(this.yaw),c=this.vel.x*a+this.vel.z*l,h=this.vel.x*l-this.vel.z*a,u=Da*this.upg.fly;e.throttle>0?c+=26*this.upg.fly*e.throttle*Et(1-c/u,0,1)*t:e.throttle<0?c+=(c>0?34:12*Et(1+c/12,0,1))*e.throttle*t:c-=c*.2*t,h*=Math.exp(-3.4*t),this.vel.x=a*c+l*h,this.vel.z=l*c-a*h,this.braking=e.throttle<0&&c>1,this.boosting=!1,this.waterHover&&(e.boost||e.boostPressed)&&(this.vel.y=Math.max(this.vel.y,14),this.waterLift=.8,this.waterHover=!1),this.waterLift=Math.max(0,(this.waterLift||0)-t);let d=e.boost||this.waterLift>0?27*this.upg.climb:e.shift?-30:0;i.y>Gd-80&&(d=Math.min(d,(Gd-i.y)*.35));let f=-(2.5+this.alt*1.7);if(this.alt<14&&(d=Math.max(d,f)),this.launchAssist-=t,this.vel.y=te(this.vel.y,d,this.launchAssist>0&&!e.shift?.35:this.alt<14&&this.vel.y<f?11:3.3,t),i.addScaledVector(this.vel,t),this.thrust=te(this.thrust,.35+.65*Math.max(0,e.throttle)*(1-o*.4)+(e.boost?.3:0),6,t),this.lift=te(this.lift,.55+(e.boost?.45:0)-(e.shift?.25:0),6,t),this.pitch=te(this.pitch,Et(-Math.atan2(this.vel.y,Math.max(Math.abs(c),24))*.9+e.throttle*.035,-.7,.7),5,t),this.roll=te(this.roll,Et(-this.yawRate*(.3+.42*o),-1,1),5,t),this.rollDir===0&&e.roll!==0&&this.flyTime>.3&&(this.rollDir=e.roll,this.rollT=0),this.rollDir!==0){this.rollT+=t/.72;let y=Math.min(this.rollT,1),R=y*y*(3-2*y);this.rollTrick=this.rollDir*R*Math.PI*2,y>=1&&(this.rollTrick=0,this.emit("barrel",{}),this.rollDir=0)}n.ground(i.x,i.y+.6,i.z,Oe);let g=Oe.water,x=g?0:Oe.h;this.groundY=x,this.overWater=g,this.alt=i.y-x,this.surf=Oe.surf;let m=this.waterHover;this.waterHover=g&&this.alt<2.2&&this.waterLift<=0,this.waterHover&&(this.waterT=this.time),this.waterHover&&!m&&this.emit("waterHover",{});let p=!g&&this.time-(this.waterT??-99)<1.5&&this.alt<3&&!e.boost,_=!g&&this.rollDir===0&&(this.alt<4&&this.vel.y<-.6||e.shift&&this.alt<9||p);this.foldTarget=_?0:1;let v=g?.6:.5*this.fold;if(!g&&this.foldTarget===0&&this.fold<.4&&i.y<=x+.03){let y=-this.vel.y;i.y=x,this.mode="drive",this.offGround=0,this.vel.y=0,this.rollTrick=0,this.rollDir=0,this.waterHover=!1,this.emit("land",{impact:y,airTime:this.flyTime,clean:!0,fromFlight:!0,x:i.x,y:i.y,z:i.z,box:Oe.box});return}if(i.y<x+v){if((x+v-i.y)/t>46&&r>20&&!g){n.terrain.normalAt(i.x,i.z,Zr);let R=this.vel.dot(Zr);R<0&&this.vel.addScaledVector(Zr,-1.5*R),this.vel.multiplyScalar(.62),this.hitT=this.time,this.emit("crash",{impact:Math.max(10,-R)})}else this.vel.y<-17&&!g?(this.vel.y=5,this.vel.x*=.75,this.vel.z*=.75,this.hitT=this.time,this.emit("crash",{impact:12})):this.vel.y<0&&(this.vel.y=te(this.vel.y,0,14,t));i.y=Math.max(i.y,bt(i.y,x+v,1-Math.exp(-18*t))),i.y<x+.05&&(i.y=x+.05),this.skim=g?"water":"ground"}else this.skim=this.alt<3.2?g?"water":"ground":null}collide(t){let e=this.world,i=this.pos,n=Math.sin(this.yaw),r=Math.cos(this.yaw),o=e.colliders.near(i.x,i.z),a=i.y+.12,l=i.y+Lh,c=this.speed,h=this.stamp=(this.stamp||0)+1,u=!1,d=!1,f=0,g=0;if(o)for(let m=0;m<2;m++){let p=(m?-1:1)*Wd*n,_=(m?-1:1)*Wd*r;for(let v=0;v<o.length;v++){let y=o[v],R=i.x+p-y.x,E=i.z+_-y.z,S=R*y.c-E*y.s,A=R*y.s+E*y.c,b=Math.abs(S)-y.hx,M=Math.abs(A)-y.hz;if(b>6||M>6)continue;let L=ds.topAt(y,A);if(a>=L-.55)continue;let N=b<0&&M<0;if(l<=y.y0){N&&y.kind==="deck"&&y.y0-l<14&&(u=!0);continue}let z=N?-1:Math.hypot(Math.max(b,0),Math.max(M,0))-La;if(z>=0){if(z<4.2&&c>26&&!y.quiet){let xt=this.near.find(yt=>yt.box===y);xt||this.near.push(xt={box:y,gap:z,stamp:h}),xt.gap=Math.min(xt.gap,z),xt.stamp=h}continue}if(N&&this.prev.y+Lh<=y.y0+.3&&this.vel.y>0){i.y=y.y0-Lh-.02,this.vel.y=-1;continue}let B,q,V;if(N)-b<-M?(B=Math.sign(S)||1,q=0,V=-b+La):(B=0,q=Math.sign(A)||1,V=-M+La);else{let xt=S-Et(S,-y.hx,y.hx),yt=A-Et(A,-y.hz,y.hz),K=Math.hypot(xt,yt)||1e-6;B=xt/K,q=yt/K,V=La-K}let j=B*y.c+q*y.s,H=-B*y.s+q*y.c;i.x+=j*V,i.z+=H*V;let ht=this.vel.x*j+this.vel.z*H;if(d=!0,f+=j,g+=H,ht<0){let xt=this.mode==="fly"?1.4:1.22;this.vel.x-=j*ht*xt,this.vel.z-=H*ht*xt;let yt=-H,K=j,mt=this.vel.x*yt+this.vel.z*K,Pt=Math.min(Math.abs(mt),-ht*.22)*Math.sign(mt);this.vel.x-=yt*Pt,this.vel.z-=K*Pt,-ht>3.5&&this.time-this.hitT>.25&&(this.hitT=this.time,this.emit(-ht>9?"crash":"scrape",{impact:-ht,x:i.x+p-j,y:i.y+.5,z:i.z+_-H}))}let dt=n*j+r*H;if(dt<-.05&&this.mode!=="air"){let xt=n-j*dt,yt=r-H*dt;if(Math.hypot(xt,yt)<.25){let K=Math.abs(this.steer)>.1?Math.sign(this.steer):Math.abs(this.vel.x*-H+this.vel.z*j)>.3?Math.sign(this.vel.x*-H+this.vel.z*j):this.slideSide||1;this.slideSide=K,xt=-H*K,yt=j*K}this.yaw=Xn(this.yaw,Math.atan2(xt,yt),this.mode==="fly"?8:c<8?9:5,t)}let _t=this.near.findIndex(xt=>xt.box===y);_t>=0&&this.near.splice(_t,1)}}let x=Math.hypot(i.x-this.prev.x,i.z-this.prev.z)/t;if(d&&this.mode!=="air"&&x<2.5&&(Math.abs(this.lastThrottle||0)>.05||this.mode==="fly")?this.stuckT=(this.stuckT||0)+t:this.stuckT=Math.max(0,(this.stuckT||0)-t*2),this.stuckT>.3&&d){let m=Math.hypot(f,g)||1,p=f/m,_=g/m,v=this.slideSide||1;i.x+=p*.25,i.z+=_*.25,this.vel.x=p*3-_*v*5,this.vel.z=_*3+p*v*5,this.yaw=Math.atan2(-_*v+p*.5,p*v+_*.5),this.stuckT=0}for(let m=this.near.length-1;m>=0;m--){let p=this.near[m];p.stamp!==h&&(this.near.splice(m,1),this.time-this.hitT>.7&&this.time-(p.box.nearT||-9)>5&&(p.box.nearT=this.time,this.emit("near",{gap:p.gap,kind:p.box.kind})))}u?this.underT=this.time:this.time-this.underT<.1&&this.time-this.underAward>6&&c>22&&this.mode!=="drive"&&this.time-this.hitT>1&&(this.underAward=this.time,this.emit("under",{}));for(let m of e.spheres){let p=i.x-m.x,_=i.y+.6-m.y,v=i.z-m.z,y=m.r+1.1,R=p*p+_*_+v*v;if(R<y*y){let E=Math.sqrt(R)||1,S=p/E,A=_/E,b=v/E;i.x+=S*(y-E),i.y+=A*(y-E),i.z+=b*(y-E);let M=this.vel.x*S+this.vel.y*A+this.vel.z*b;M<0&&(this.vel.x-=S*M*1.5,this.vel.y-=A*M*1.5,this.vel.z-=b*M*1.5,this.time-this.hitT>.3&&(this.hitT=this.time,this.emit("crash",{impact:Math.max(9,-M),soft:!0})))}else R<(y+5)*(y+5)&&c>26&&this.time-(m.nearT||-9)>6&&this.time-this.hitT>1?m.pending=this.time:m.pending&&R>(y+9)*(y+9)&&(this.time-m.pending<2&&this.time-this.hitT>1&&(m.nearT=this.time,this.emit("near",{gap:2,kind:"balloon"})),m.pending=0)}}respawn(){let t=this.safe,e=this.boost;this.reset(t.x,t.z,t.yaw),this.boost=e}};var fi=new I,we=new I,Jr=new I,Rn={h:0},za=class{constructor(t,e){this.cam=t,this.world=e,this.yaw=0,this.orbitYaw=0,this.orbitPitch=0,this.manual=0,this.zoom=1,this.focus=new I,this.look=new I,this.fov=60,this.shake=0,this.kick=0,this.punch=0,this.roll=0,this.time=0,this.cine=null,this.orbit={yaw:.7,pitch:.16,dist:7,roll:0,fov:42,panX:0,panY:0,floor:null},this.sens=1,this.snapNext=!0}snap(t){this.yaw=t.yaw,this.focus.copy(t.pos).y+=1.05,this.orbitYaw=this.orbitPitch=0,this.snapNext=!0}addShake(t){this.shake=Math.min(1.2,this.shake+t)}aspectFov(t){let e=this.cam.aspect;if(e>=1.2)return t;let i=2*Math.atan(Math.tan(t*Math.PI/360)*1.2);return Et(2*Math.atan(Math.tan(i/2)/e)*180/Math.PI,t,96)}startCinematic(t,e){let i=this.world.sky.v.sunDir,n=Math.sin(t.yaw),r=Math.cos(t.yaw),o=i.x*r-i.z*n>0?1:-1;this.cine={t:0,duration:e,side:o,yaw:t.yaw,y:t.pos.y+.9}}update(t,e,i,n={}){this.time+=t;let r=this.cam,o=e.speed,a=e.mode==="fly",l=Et(o/Da,0,1),c=e.yaw;if(e.mode==="air")c=o>6?Math.atan2(e.vel.x,e.vel.z):this.yaw;else if(o>9&&e.mode==="drive"){let v=Math.atan2(e.vel.x,e.vel.z);c=Math.cos(v-e.yaw)>0?e.yaw+Et(Math.atan2(Math.sin(v-e.yaw),Math.cos(v-e.yaw)),-.6,.6)*.45:e.yaw}n.lookBack&&(c+=Math.PI),this.yaw=this.snapNext?c:Xn(this.yaw,c,n.lookBack?14:3.2+l*4,t),i&&(i.x||i.y)&&(this.orbitYaw-=i.x*.0052*this.sens,this.orbitPitch=Et(this.orbitPitch+i.y*.004*this.sens,-.5,1.15),this.manual=2.2),i&&i.zoom&&(this.zoom=Et(this.zoom+i.zoom*.1,.7,2.2)),this.manual-=t,this.manual<=0&&o>3&&(this.orbitYaw=Xn(this.orbitYaw,0,2.5,t),this.orbitPitch=te(this.orbitPitch,0,2.5,t));let h=r.aspect<1?1.22:1,u=(a?8.2+l*3:6.5+l*2.2)*this.zoom*h,d=Et(e.vel.y/40,-.5,.5),f=Et((a?.21:.19)+this.orbitPitch-(a||e.mode==="air"?d*.28:0),-.45,1.3),g=this.yaw+this.orbitYaw;fi.copy(e.pos),fi.y+=1.05,this.snapNext?this.focus.copy(fi):(this.focus.x=te(this.focus.x,fi.x,22,t),this.focus.z=te(this.focus.z,fi.z,22,t),this.focus.y=te(this.focus.y,fi.y,12,t)),we.set(this.focus.x-Math.sin(g)*Math.cos(f)*u,this.focus.y+Math.sin(f)*u+.25,this.focus.z-Math.cos(g)*Math.cos(f)*u);for(let v=0;v<5;v++){this.world.ground(we.x,we.y+400,we.z,Rn);let y=Rn.water?Math.max(Rn.h,0):Rn.h;if(we.y>=y+.9)break;if(v===4||y-we.y<3){we.y=y+.9;break}we.lerp(this.focus,.3)}let x=2+o*.035;Jr.set(this.focus.x+Math.sin(this.yaw)*x*(n.lookBack?-1:1),this.focus.y+.25+(a?d*2.2:0),this.focus.z+Math.cos(this.yaw)*x*(n.lookBack?-1:1)),this.kick=te(this.kick,e.boosting?1:0,5,t);let m=58+qt(0,1,l)*17+this.kick*6,p=a?e.roll*.22:-e.yawRate*.012*l;if(this.cine){let v=this.cine,y=n.realDt??t;v.t+=y;let R=v.t/v.duration,E=qt(.72,1,R),S=Math.sin(v.yaw),A=Math.cos(v.yaw),b=Math.cos(v.yaw)*v.side,M=-Math.sin(v.yaw)*v.side,L=bt(8.5,.5,Sd(Et(R/.78,0,1))),N=bt(9.5,7.2,qt(0,.8,R));v.y=te(v.y,e.pos.y+bt(1.4,1.8,R),6,y);let z=e.pos.x+S*L+b*N,B=e.pos.z+A*L+M*N;this.world.ground(z,v.y+50,B,Rn);let q=Math.max(v.y,Math.max(Rn.h,0)+1.2),V=fi.copy(e.pos);V.y+=.55,we.set(bt(z,we.x,E),bt(q,we.y,E),bt(B,we.z,E)),Jr.lerpVectors(V,Jr,E),m=bt(34-R*4,m,E),p=bt(0,p,E),R>=1&&(this.cine=null)}this.shake=Math.max(0,this.shake-t*2.4);let _=this.shake*this.shake*.35+(e.boosting?.012:0)+(a?l*.008:0);if(_>0){let v=this.time;we.x+=Math.sin(v*61)*_,we.y+=Math.sin(v*73+1)*_,we.z+=Math.sin(v*67+2)*_}r.position.copy(we),this.look.copy(Jr),r.up.set(0,1,0),r.lookAt(Jr),this.roll=this.snapNext?p:te(this.roll,p,4,t),r.rotateZ(this.roll),this.fov=this.snapNext?m:te(this.fov,m,5,t),r.fov=this.aspectFov(this.fov),r.near=bt(.6,3,qt(6,60,e.alt||0)),r.updateProjectionMatrix(),this.snapNext=!1}updateOrbit(t,e,i,n=0){let r=this.orbit,o=this.cam;i&&((i.x||i.y)&&(r.yaw-=i.x*.006,r.pitch=Et(r.pitch+i.y*.005,-.25,1.45)),i.zoom&&(r.dist=Et(r.dist*(1+i.zoom*.08),3.6,60))),r.yaw+=n*t;let a=e.yaw;fi.copy(e.pos),fi.y+=.62+r.panY;let l=a+r.yaw;fi.x-=Math.cos(l)*r.panX,fi.z+=Math.sin(l)*r.panX;let c=o.aspect<1?1.35:1,h=r.dist*c;we.set(fi.x+Math.sin(l)*Math.cos(r.pitch)*h,fi.y+Math.sin(r.pitch)*h,fi.z+Math.cos(l)*Math.cos(r.pitch)*h),r.floor!=null?we.y<r.floor&&(we.y=r.floor):(this.world.ground(we.x,we.y+400,we.z,Rn),we.y<Rn.h+.35&&(we.y=Rn.h+.35),we.y<.4&&(we.y=.4)),o.position.copy(we),o.up.set(0,1,0),o.lookAt(fi),o.rotateZ(r.roll),o.fov=o.aspect<1?Et(r.fov*1.25,20,100):r.fov,o.near=.3,o.updateProjectionMatrix(),this.snapNext=!0,this.yaw=e.yaw,this.focus.copy(e.pos).y+=1.05}};var Xy=`
attribute float size;
attribute vec4 tint;
uniform float uScale;
varying vec4 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,Yy=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.25, d) * vTint.a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Na=class{constructor(t,e){this.n=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.tint=new Float32Array(t*4),this.size=new Float32Array(t),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.next=0;let i=new Ht;i.setAttribute("position",new ye(this.pos,3).setUsage(wi)),i.setAttribute("tint",new ye(this.tint,4).setUsage(wi)),i.setAttribute("size",new ye(this.size,1).setUsage(wi)),this.mat=new Ae({vertexShader:Xy,fragmentShader:Yy,uniforms:{uScale:{value:600}},transparent:!0,depthWrite:!1,blending:e?le:kn}),this.points=new Ys(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=e?6:5}spawn(t,e,i,n,r,o,a,l,c,h,u,d,f,g=0,x=0){let m=this.next;this.next=(m+1)%this.n,this.pos[m*3]=t,this.pos[m*3+1]=e,this.pos[m*3+2]=i,this.vel[m*3]=n,this.vel[m*3+1]=r,this.vel[m*3+2]=o,this.tint[m*4]=h,this.tint[m*4+1]=u,this.tint[m*4+2]=d,this.tint[m*4+3]=f,this.life[m]=this.max[m]=a,this.s0[m]=l,this.s1[m]=c,this.a0[m]=f,this.grav[m]=g,this.drag[m]=x,this.size[m]=l}update(t){let{pos:e,vel:i,tint:n,size:r,life:o,max:a,n:l}=this;for(let h=0;h<l;h++){if(o[h]<=0)continue;if(o[h]-=t,o[h]<=0){r[h]=0,n[h*4+3]=0;continue}let u=1-o[h]/a[h],d=1-this.drag[h]*t;i[h*3]*=d,i[h*3+1]=i[h*3+1]*d-this.grav[h]*t,i[h*3+2]*=d,e[h*3]+=i[h*3]*t,e[h*3+1]+=i[h*3+1]*t,e[h*3+2]+=i[h*3+2]*t,r[h]=bt(this.s0[h],this.s1[h],u),n[h*4+3]=this.a0[h]*(1-u)*Math.min(1,u*12)}let c=this.points.geometry;c.attributes.position.needsUpdate=!0,c.attributes.tint.needsUpdate=!0,c.attributes.size.needsUpdate=!0}},qy=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,$y=`
uniform float uTime, uPower;
uniform vec3 uCore, uEdge;
varying vec2 vUv;
void main() {
  float t = 1.0 - vUv.y;
  float flick = 0.82 + 0.18 * sin(uTime * 55.0 + vUv.x * 19.0) * sin(uTime * 31.0 + t * 9.0);
  float a = pow(1.0 - t, 1.6) * flick * uPower;
  vec3 col = mix(uCore, uEdge, smoothstep(0.0, 0.55, t));
  gl_FragColor = vec4(col * a * 5.0, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,jt=s=>(Math.random()-.5)*2*s,Ge=new I,Yd=new I,qd=new ce,Fa=class{constructor(t,e){this.scene=t,this.model=e,this.add=new Na(700,!0),this.alpha=new Na(600,!1),t.add(this.add.points,this.alpha.points),this.time=0;let i=()=>new Ae({vertexShader:qy,fragmentShader:$y,transparent:!0,depthWrite:!1,blending:le,side:ie,uniforms:{uTime:{value:0},uPower:{value:0},uCore:{value:new it(1,1,1)},uEdge:{value:new it(.25,.6,1)}}});this.rearMat=i(),this.liftMat=i();let n=new fe(.085,.02,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5);{let h=n.attributes.uv,u=n.attributes.position;for(let d=0;d<h.count;d++)h.setY(d,1+u.getZ(d))}this.rear=[];for(let h of e.nozzles){let u=new lt(n,this.rearMat);u.position.copy(h),u.visible=!1,e.body.add(u),this.rear.push(u)}let r=new fe(.26,.06,1,12,1,!0).translate(0,-.5,0);{let h=r.attributes.uv,u=r.attributes.position;for(let d=0;d<h.count;d++)h.setY(d,1+u.getY(d))}this.lifts=[];for(let h of e.liftPoints){let u=new lt(r,this.liftMat);u.position.copy(h),u.visible=!1,e.body.add(u),this.lifts.push(u)}let o=this.trailN=26;this.trails=[],this.trailMat=new Lt({vertexColors:!0,transparent:!0,blending:le,depthWrite:!1,side:ie,fog:!1});for(let h=0;h<2;h++){let u=new Ht,d=new Float32Array(o*2*3),f=new Float32Array(o*2*3),g=[];for(let m=0;m<o-1;m++)g.push(m*2,m*2+1,m*2+2,m*2+2,m*2+1,m*2+3);u.setAttribute("position",new ye(d,3).setUsage(wi)),u.setAttribute("color",new ye(f,3).setUsage(wi)),u.setIndex(g);let x=new lt(u,this.trailMat);x.frustumCulled=!1,x.renderOrder=6,t.add(x),this.trails.push({mesh:x,pts:[],local:new I((h?-1:1)*.74,.757,-2.14)})}this.trailPower=0,this.trailAcc=0;let a=this.streakN=40;this.streakPos=new Float32Array(a*6),this.streakSeed=[];for(let h=0;h<a;h++)this.streakSeed.push(new I(jt(1),jt(1),Math.random()));let l=new Ht;l.setAttribute("position",new ye(this.streakPos,3).setUsage(wi)),this.streakMat=new En({color:16777215,transparent:!0,opacity:0,blending:le,depthWrite:!1,fog:!1}),this.streaks=new Gn(l,this.streakMat),this.streaks.frustumCulled=!1,this.streaks.renderOrder=7,t.add(this.streaks),this.waves=[];let c=new sn(.82,1,40);for(let h=0;h<3;h++){let u=new lt(c,new Lt({color:new it(2.2,3.2,4),transparent:!0,opacity:0,blending:le,depthWrite:!1,side:ie,fog:!1}));u.visible=!1,u.renderOrder=6,t.add(u),this.waves.push({m:u,t:1,size:8})}}reset(){for(let t of this.trails)t.pts.length=0}shockwave(t,e,i=9,n=12577279){let r=this.waves.find(o=>o.t>=1)||this.waves[0];r.t=0,r.size=i,r.m.position.copy(t),r.m.quaternion.setFromUnitVectors(Ge.set(0,0,1),Yd.copy(e).normalize()),r.m.visible=!0}burst(t,e,i,n,r=0,o=0,a=0,l=12){let c=this.add,h=this.alpha;for(let u=0;u<l;u++)t==="spark"?c.spawn(e,i,n,r*.4+jt(7),o*.4+Math.random()*6,a*.4+jt(7),.35+Math.random()*.4,.22,.05,3,1.6,.5,1,16,1.5):t==="dust"?h.spawn(e+jt(1.2),i+.2,n+jt(1.2),r*.25+jt(3),.6+Math.random()*2,a*.25+jt(3),.8+Math.random()*.7,.8,3.6,.78,.7,.6,.34,-.4,1.6):t==="splash"?h.spawn(e+jt(1.5),i,n+jt(1.5),r*.3+jt(5),4+Math.random()*9,a*.3+jt(5),.7+Math.random()*.6,.6,2.2,.92,.97,1,.6,14,.6):t==="ring"?c.spawn(e+jt(6),i+jt(6),n+jt(6),r*.5+jt(6),o*.5+jt(6),a*.5+jt(6),.5+Math.random()*.5,.5,.05,.5,2.2,3,1,0,1):t==="ignite"?c.spawn(e,i,n,r+jt(9),o+jt(9),a+jt(9),.3+Math.random()*.45,.9,.1,1.6,2.6,4,1,0,2.5):t==="confetti"&&c.spawn(e+jt(1),i+1,n+jt(1),jt(6),4+Math.random()*6,jt(6),.8+Math.random()*.6,.3,.1,1+Math.random()*2,1+Math.random()*2,1+Math.random()*2,1,9,1)}update(t,e,i,n){this.time+=t;let r=this.time,o=this.model.body,a=n/(2*Math.tan(i.fov*Math.PI/360));this.add.mat.uniforms.uScale.value=a,this.alpha.mat.uniforms.uScale.value=a;let l=e.thrust*(e.mode==="fly"?1:.85);this.rearMat.uniforms.uTime.value=r,this.rearMat.uniforms.uPower.value=Et(l*1.3,0,1.25);for(let _ of this.rear){_.visible=l>.02;let v=.5+l*(e.mode==="fly"?2.6:1.9)+Math.sin(r*47)*.08;_.scale.set(1+l*.5,1+l*.5,v)}let c=e.fold*e.lift;this.liftMat.uniforms.uTime.value=r+3,this.liftMat.uniforms.uPower.value=Et(c*1.1,0,1.1);for(let _ of this.lifts)_.visible=c>.02,_.scale.set(1,.5+c*1.5+Math.sin(r*41+_.position.z)*.06,1);this.model.setThrust(Math.max(l,c*.3),l);let h=e.speed,u=e.pos,d=Math.sin(e.yaw),f=Math.cos(e.yaw);if(l>.5&&Math.random()<t*60*l&&(Ge.set(jt(.3),.56,-2.3).applyQuaternion(e.quat).add(u),this.add.spawn(Ge.x,Ge.y,Ge.z,e.vel.x*.6-d*6+jt(1.5),e.vel.y*.6+jt(1.5),e.vel.z*.6-f*6+jt(1.5),.25+Math.random()*.25,.4,.05,.7,1.7,3.2,.9,0,2)),e.mode==="drive"&&e.offGround<.05&&h>4){let _=e.surf!=="road",v=e.slip>5.5,y=(_?qt(4,40,h)*34:0)+(v?44:0);if(y>0&&Math.random()<t*y){let R=Math.random()<.5?1:-1;Ge.set(R*de.trackHalf,.1,de.rearZ).applyQuaternion(e.quat).add(u);let E=_?e.surf==="sand"?[.86,.78,.62]:[.62,.58,.46]:[.85,.85,.88];this.alpha.spawn(Ge.x,Ge.y,Ge.z,e.vel.x*.25+jt(1.2),.8+Math.random()*1.6,e.vel.z*.25+jt(1.2),.7+Math.random()*.7,.7,_?3.4:2.6,E[0],E[1],E[2],_?.32:.22,-.3,1.4)}}if(e.mode==="fly"&&e.skim&&h>14&&e.alt<3.2){let _=qt(14,70,h)*(1-e.alt/3.4);if(Math.random()<t*90*_){let v=e.skim==="water",y=u.x-d*1.6+jt(.9),R=u.z-f*1.6+jt(.9),E=e.groundY+.15;v?this.alpha.spawn(y,E,R,e.vel.x*.35+jt(4),2.5+Math.random()*5,e.vel.z*.35+jt(4),.6+Math.random()*.6,.7,3,.9,.96,1,.5,9,.8):this.alpha.spawn(y,E,R,e.vel.x*.3+jt(3),1+Math.random()*2.5,e.vel.z*.3+jt(3),.7+Math.random()*.6,.8,3.6,.72,.66,.54,.3,-.2,1.2)}}if(e.mode==="fly"&&e.alt<5&&!e.overWater&&Math.random()<t*22*(1-e.alt/5)){let _=Math.random()*6.28;this.alpha.spawn(u.x+Math.cos(_)*1.3,e.groundY+.15,u.z+Math.sin(_)*1.3,Math.cos(_)*7,.6,Math.sin(_)*7,.6,.6,2.6,.75,.7,.6,.22,0,2.4)}this.add.update(t),this.alpha.update(t);let g=e.mode==="fly"?qt(20,60,h):e.boosting?1:qt(46,62,h)*.7;this.trailPower=bt(this.trailPower,g,1-Math.exp(-4*t)),this.trailAcc+=Math.hypot(e.vel.x,e.vel.y,e.vel.z)*t;let x=this.trailAcc>.3;x&&(this.trailAcc=0);let m=this.trailN;for(let _ of this.trails){if(Ge.copy(_.local).applyQuaternion(e.quat).add(u),_.pts.length===0)for(let R=0;R<m;R++)_.pts.push(Ge.clone());if(x){let R=_.pts.pop();R.copy(Ge),_.pts.unshift(R)}else _.pts[0].copy(Ge);let v=_.mesh.geometry.attributes.position,y=_.mesh.geometry.attributes.color;for(let R=0;R<m;R++){let E=_.pts[R],S=1-R/(m-1),A=S*S*this.trailPower;v.setXYZ(R*2,E.x,E.y-.02-.02*S,E.z),v.setXYZ(R*2+1,E.x,E.y+.02+.02*S,E.z),y.setXYZ(R*2,3.4*A,.2*A,.12*A),y.setXYZ(R*2+1,3.4*A,.2*A,.12*A)}v.needsUpdate=y.needsUpdate=!0,_.mesh.visible=this.trailPower>.01}let p=qt(58,100,h)*.22;if(this.streakMat.opacity=p,this.streaks.visible=p>.01,p>.01){let _=Math.hypot(e.vel.x,e.vel.y,e.vel.z)||1,v=e.vel.x/_,y=e.vel.y/_,R=e.vel.z/_;qd.setFromUnitVectors(Ge.set(0,0,1),Yd.set(v,y,R));let E=90,S=1+h*.035;for(let A=0;A<this.streakN;A++){let b=this.streakSeed[A];b.z-=h*t/E,b.z<0&&(b.z+=1,b.x=jt(1),b.y=jt(1));let M=9+Math.abs(b.x)*16;Ge.set(Math.cos(b.y*3.14159)*M,Math.sin(b.y*3.14159)*M*.7+1,(b.z-.35)*E).applyQuaternion(qd).add(u),this.streakPos[A*6]=Ge.x,this.streakPos[A*6+1]=Ge.y,this.streakPos[A*6+2]=Ge.z,this.streakPos[A*6+3]=Ge.x-v*S,this.streakPos[A*6+4]=Ge.y-y*S,this.streakPos[A*6+5]=Ge.z-R*S}this.streaks.geometry.attributes.position.needsUpdate=!0}for(let _ of this.waves){if(_.t>=1)continue;_.t+=t/.55;let v=Math.min(_.t,1),y=1-Math.pow(1-v,3);_.m.scale.setScalar(.6+y*_.size),_.m.material.opacity=(1-v)*.9,v>=1&&(_.m.visible=!1)}}};var ai={music:{loop:[1,116.86954648526077]},motor:{loop:[.25,4]},jet:{loop:[.25,4]},lift:{loop:[.25,4.6]},wind:{loop:[.25,5]},skid:{loop:[.25,1.7]},click:{},tick:{},ring:{},bank:{},bankBig:{},unlock:{},thud:{},land:{},crash:{},crash2:{},scrape:{},ignite:{},fold:{},unfold:{},whoosh:{},whoosh2:{},splash:{},shutter:{}};var Zy="assets/audio/",Jy=["motor","jet","lift","wind","skid"],ka=class{constructor(){this.ctx=null,this.vol={master:.8,music:.55,sfx:.9},this.muted=!1,this.userMute=!1,this.paused=!1,this.buffers={},this.layers=null,this.state="idle"}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain();let i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=4,i.attack.value=.005,i.release.value=.2,this.master.connect(i).connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.connect(this.master),this.world=e.createGain(),this.world.connect(this.sfx),this.world.gain.value=0,this.applyVolumes(),this.load()}async fetchBuffer(t){let e=await fetch(`${Zy}${t}.mp3`);if(!e.ok)throw new Error(`missing ${t}`);let i=await e.arrayBuffer();return new Promise((n,r)=>this.ctx.decodeAudioData(i,n,r))}async load(){if(this.state!=="idle")return;this.state="loading";let t=Object.keys(ai).filter(e=>e!=="music");await Promise.all(t.map(async e=>{try{this.buffers[e]=await this.fetchBuffer(e)}catch{}})),this.startLayers(),this.state="ready";try{let e=await this.fetchBuffer("music"),i=this.ctx.createGain();i.gain.value=0,i.gain.linearRampToValueAtTime(1,this.ctx.currentTime+3),this.loopSource(e,ai.music.loop,i).connect(this.music)}catch{}}loopSource(t,e,i){let n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.loopStart=e[0],n.loopEnd=e[0]+e[1],n.connect(i),n.start(0,e[0]),i}startLayers(){let t=this.ctx,e={};for(let i of Jy){let n=this.buffers[i];if(!n)continue;let r=t.createBufferSource();r.buffer=n,r.loop=!0,r.loopStart=ai[i].loop[0],r.loopEnd=ai[i].loop[0]+ai[i].loop[1];let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=18e3;let a=t.createGain();a.gain.value=0,r.connect(o).connect(a).connect(this.world),r.start(0,ai[i].loop[0]+Math.random()*ai[i].loop[1]*.5),e[i]={src:r,filter:o,gain:a}}if(e.motor&&(e.motor.filter.type="bandpass",e.motor.filter.Q.value=1.6,e.motor.filter.frequency.value=2400),this.buffers.wind){let i=t.createBufferSource();i.buffer=this.buffers.wind,i.loop=!0,i.loopStart=ai.wind.loop[0],i.loopEnd=ai.wind.loop[0]+ai.wind.loop[1],i.playbackRate.value=.5;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420;let r=t.createGain();r.gain.value=0,i.connect(n).connect(r).connect(this.world),i.start(0,ai.wind.loop[0]+1.3),e.road={src:i,filter:n,gain:r};let o=t.createBufferSource();o.buffer=this.buffers.wind,o.loop=!0,o.loopStart=ai.wind.loop[0],o.loopEnd=ai.wind.loop[0]+ai.wind.loop[1],o.playbackRate.value=1.7;let a=t.createBiquadFilter();a.type="highpass",a.frequency.value=1500;let l=t.createGain();l.gain.value=0,o.connect(a).connect(l).connect(this.sfx),o.start(0,ai.wind.loop[0]+3.1),e.rain={src:o,filter:a,gain:l}}this.layers=e}setVolumes(t){Object.assign(this.vol,t),this.applyVolumes()}setMuted(t){this.muted=!!t,this.applyVolumes()}setUserMute(t){this.userMute=!!t,this.applyVolumes()}get silent(){return this.muted||this.userMute}applyVolumes(){if(!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.silent?0:this.vol.master,t,.03),this.sfx.gain.setTargetAtTime(this.vol.sfx,t,.03),this.music.gain.setTargetAtTime(this.vol.music*.8,t,.05)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}play(t,e={}){if(!this.ctx||this.ctx.state!=="running"||this.silent)return;let i=this.buffers[t];if(!i)return;let n=this.ctx.createBufferSource();n.buffer=i,n.playbackRate.value=(e.rate||1)*(e.vary?1+(Math.random()-.5)*e.vary:1);let r=this.ctx.createGain();r.gain.value=e.gain??1,n.connect(r).connect(this.sfx),n.start()}update(t,e,i,n=1){let r=this.layers;if(!this.ctx||this.ctx.state!=="running"||!r)return;let o=this.ctx.currentTime,a=(f,g,x=.07)=>f.setTargetAtTime(g,o,x);a(this.world.gain,i?1:0,.12);let l=e.speed,c=Et(l/95,0,1),h=e.mode==="fly",u=e.mode==="drive"&&e.offGround<.08,d=bt(.6,1,n);if(r.motor){let f=u?Et(Math.abs(e.accel||0)/16,0,1)*.7+(e.boosting?.3:0):0;a(r.motor.src.playbackRate,(1.1+c*1.7)*d),a(r.motor.gain.gain,c>.01?(.012+c*.03)*f:0,.12),a(r.motor.filter.frequency,1900+c*3600)}r.road&&(a(r.road.gain.gain,u?c*(e.surf==="road"?.62:.95):0),a(r.road.filter.frequency,e.surf==="road"?320+c*380:220+c*200)),r.wind&&(a(r.wind.gain.gain,c*c*(h||!u?.75:.5)),a(r.wind.src.playbackRate,.75+c*.6)),r.jet&&(a(r.jet.gain.gain,e.thrust*.55),a(r.jet.src.playbackRate,(.8+e.thrust*.45)*d)),r.lift&&(a(r.lift.gain.gain,e.fold*e.lift*.4),a(r.lift.src.playbackRate,(.85+e.lift*.35)*d)),r.rain&&a(r.rain.gain.gain,(this.rain||0)*.3,.4),r.skid&&(a(r.skid.gain.gain,u&&e.surf==="road"?Et((e.slip-4)/11,0,1)*.5:0,.05),a(r.skid.src.playbackRate,.9+Et(e.slip,0,20)*.012))}};var $d=["Rookie","Cadet","Pilot","Wingman","Flight Lead","Captain","Ace","Sky Marshal","Legend"],cr=[{id:"ion",name:"Ion Blue",lv:1,core:[1,1,1],edge:[.25,.6,1]},{id:"plasma",name:"Plasma Pink",lv:3,core:[1,.92,1],edge:[1,.25,.72]},{id:"solar",name:"Solar Flare",lv:6,core:[1,.96,.82],edge:[1,.45,.08]},{id:"toxic",name:"Toxic Green",lv:10,core:[.92,1,.86],edge:[.3,1,.22]},{id:"void",name:"Void Violet",lv:15,core:[.96,.88,1],edge:[.55,.2,1]},{id:"royal",name:"Royal Gold",lv:20,core:[1,1,.86],edge:[1,.76,.2]}],Dh=s=>s<=1?0:Math.round(500*Math.pow(s-1,1.7)/10)*10;function zi(s){let t=1;for(;Dh(t+1)<=s&&t<99;)t++;let e=Dh(t),i=Dh(t+1);return{lv:t,title:$d[Math.min($d.length-1,Math.floor((t-1)/3))],frac:(s-e)/(i-e),next:i}}var $n=[{id:"liftoff",name:"Wheels Up",desc:"Take the big launch ramp and fly",n:1,v:s=>s.launches,reward:300},{id:"flyer",name:"Frequent Flyer",desc:"Launch off big ramps 10 times",n:10,v:s=>s.launches,reward:900},{id:"flip",name:"Head Over Wheels",desc:"Land a flip off any jump",n:1,v:s=>s.flips,reward:300},{id:"acro",name:"Acrobat",desc:"Land 25 flips, spins or rolls",n:25,v:s=>s.flips+s.spins+s.rolls,reward:1500},{id:"rings",name:"Ring Runner",desc:"Fly through 25 rings",n:25,v:s=>s.rings,reward:600},{id:"chain3",name:"Chain Gang",desc:"Complete 3 different ring chains",n:3,v:s=>s.chains.length,reward:1200},{id:"chainAll",name:"Thread Them All",desc:"Complete every ring chain",n:8,v:s=>s.chains.length,reward:4e3},{id:"pad",name:"Bullseye",desc:"Fly in and land on a landing pad",n:1,v:s=>s.pads.length,reward:400},{id:"padAll",name:"Pad Hopper",desc:"Land on all 11 landing pads",n:11,v:s=>s.pads.length,reward:3500},{id:"near",name:"Close Call",desc:"Pull off 10 near misses",n:10,v:s=>s.near,reward:600},{id:"under",name:"Bridge Dweller",desc:"Fly under the bay bridge",n:1,v:s=>s.under,reward:500},{id:"drift",name:"Sideways",desc:"Hold a 3 second drift",n:3,v:s=>s.driftBest,reward:500,dec:1,unit:"s"},{id:"skim",name:"Wave Skimmer",desc:"Skim the ground or water 5 times",n:5,v:s=>s.skim,reward:500},{id:"air",name:"Hang Time",desc:"Stay airborne for 6 seconds on wheels",n:6,v:s=>s.longestAir,reward:700,dec:1,unit:"s"},{id:"speed",name:"Light Speed",desc:"Hit 340 km/h",n:340,v:s=>s.topSpeed*3.6,reward:800,unit:"km/h"},{id:"alt",name:"Cloud Nine",desc:"Climb to 400 m altitude",n:400,v:s=>s.maxAlt,reward:800,unit:"m"},{id:"combo",name:"Showtime",desc:"Bank a single 5,000 point combo",n:5e3,v:s=>s.bestCombo,reward:1500},{id:"race1",name:"Green Flag",desc:"Finish any race",n:1,v:s=>s.races||0,reward:500},{id:"gold3",name:"Podium Regular",desc:"Win 3 gold medals",n:3,v:s=>s.golds||0,reward:2500},{id:"goldAll",name:"Ace of the Island",desc:"Win gold on every race",n:7,v:s=>s.golds||0,reward:6e3},{id:"courier5",name:"Rush Hour",desc:"Make 5 deliveries in one courier shift",n:5,v:s=>s.courierBest||0,reward:2e3},{id:"zone3",name:"Showboat",desc:"Earn three stars in a stunt zone",n:1,v:s=>s.zone3||0,reward:2e3},{id:"chase60",name:"Slippery",desc:"Survive 60 s in an interceptor chase",n:60,v:s=>s.chaseBest||0,reward:2500,dec:1,unit:"s"},{id:"rush5",name:"Rush Hour Hero",desc:"Complete 5 sky rushes",n:5,v:s=>s.rushes||0,reward:1500},{id:"level10",name:"Squadron Leader",desc:"Reach pilot level 10",n:10,v:(s,t)=>zi(t.points).lv,reward:3e3},{id:"cores12",name:"Scavenger",desc:"Collect 12 power cores",n:12,v:(s,t)=>(t.cores||[]).length,reward:1500},{id:"coresAll",name:"Core Hunter",desc:"Collect every power core",n:24,v:(s,t)=>(t.cores||[]).length,reward:4e3}];function Zd(s){let t=ct.data.stats;return Math.min(s.n,s.v(t,ct.data)||0)}function Jd(s){return ct.data.done.includes(s.id)}function Kd(){let s=ct.data,t=[];for(let e of $n)s.done.includes(e.id)||(e.v(s.stats,s)||0)>=e.n&&(s.done.push(e.id),t.push(e));return t}var Ba=[{id:"rings",text:"Fly through 12 rings",n:12},{id:"tricks",text:"Land 4 flips, spins or rolls",n:4},{id:"combo",text:"Bank a 2,500 point combo",n:2500,best:!0},{id:"near",text:"Pull off 6 near misses",n:6},{id:"pads",text:"Touch down on 2 landing pads",n:2},{id:"flight",text:"Stay in the air for 90 seconds",n:90},{id:"launch",text:"Take 3 big ramp launches",n:3},{id:"drift",text:"Drift for 10 seconds in total",n:10},{id:"deliver",text:"Make 3 courier deliveries",n:3},{id:"rush",text:"Complete 2 sky rushes",n:2},{id:"chase",text:"Survive 45 s in an interceptor chase",n:45,best:!0}],Oa=1500,Ky=(s=new Date)=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`,Uh=s=>{let[t,e,i]=s.split("-").map(Number);return Math.round(Date.UTC(t,e-1,i)/864e5)},Ji={start(){let s=ct.data,t=s.daily=Object.assign({last:"",streak:0,goal:"",prog:0,done:!1,paid:""},s.daily||{}),e=Ky();return t.last!==e&&(t.streak=t.last&&Uh(e)-Uh(t.last)===1?t.streak+1:1,t.last=e,t.goal=Ba[(Uh(e)*7+3)%Ba.length].id,t.prog=0,t.done=!1,ct.touch()),t.paid===e?0:this.streakBonus()},get state(){return ct.data.daily},get goal(){return Ba.find(s=>s.id===(ct.data.daily||{}).goal)||Ba[0]},streakBonus(){let s=(ct.data.daily||{}).streak||1;return 200+150*Math.min(s,7)},markPaid(){ct.data.daily.paid=ct.data.daily.last,ct.touch()},track(s,t){let e=ct.data.daily;if(!e||e.done||e.goal!==s)return!1;let i=this.goal;return e.prog=i.best?Math.max(e.prog,t):e.prog+t,e.prog>=i.n?(e.prog=i.n,e.done=!0,ct.touch(),!0):!1},label(){let s=ct.data.daily,t=this.goal;if(!s)return"";let e=t.id==="flight"||t.id==="drift"||t.id==="chase"?Math.floor(s.prog):ne(Math.floor(s.prog));return s.done?`Daily goal done \xB7 back tomorrow for day ${s.streak+1}`:`Daily: ${t.text} \xB7 ${e}/${ne(t.n)} \xB7 +${ne(Oa)}`}};var zh=Math.PI*2,Ha=class{constructor(t){this.game=t,this.pot=0,this.mult=1,this.timer=0,this.lines=[],this.rot={x:0,y:0,z:0},this.drift={t:0,pts:0,gap:0},this.skimT=0,this.chain=new Map,this.time=0,this.lastTouchdown=-99}add(t,e,i){e=Math.round(e),this.pot+=e,this.mult=Math.min(10,this.mult+(this.lines.length?1:0)),this.timer=4.2,this.lines.push({name:t,pts:e}),this.lines.length>4&&this.lines.shift(),this.game.car.boost=Math.min(1,this.game.car.boost+.06+e/4e3),this.game.ui.combo(this,!0),i||this.game.audio.play("tick",{rate:1+Math.min(this.mult,10)*.06})}bank(){if(this.pot<=0)return;let t=this.pot*this.mult,e=ct.data,i=t*(this.game.acts?this.game.acts.zoneBank(t):1),n=i>e.stats.bestCombo&&e.stats.bestCombo>=500;i>e.stats.bestCombo&&(e.stats.bestCombo=i),this.game.ui.banked(i,this.mult),n&&setTimeout(()=>this.game.ui.toast("New best combo","big",`${ne(i)} points`,2400),700),this.daily("combo",i),this.game.audio.play(i>=2e3?"bankBig":"bank"),this.pot=0,this.mult=1,this.lines=[],this.timer=0,this.game.ui.combo(this,!1),this.award(i),this.checkGoals()}award(t){let e=ct.data,i=e.points;e.points+=t;let n=zi(i).lv,r=zi(e.points).lv;if(r>n&&this.game.onLevelUp)for(let o=n+1;o<=r;o++)this.game.onLevelUp(o);for(let o of Ai)o.cost>i&&o.cost<=e.points&&!e.unlocked.includes(o.id)&&(e.unlocked.push(o.id),this.game.onUnlock(o));ct.touch()}daily(t,e){Ji.track(t,e)&&this.game.onDailyDone()}checkGoals(){let t=Kd();t.forEach((e,i)=>{setTimeout(()=>{this.game.ui.toast("Challenge complete","big",`${e.name} \xB7 +${ne(e.reward)}`,2600),this.game.audio.play("unlock",{rate:1.12})},900+i*1400),this.award(e.reward)}),t.length&&ct.touch()}fail(){this.pot>0&&(this.game.ui.toast("Combo lost","bad"),this.pot=0,this.mult=1,this.lines=[],this.timer=0,this.game.ui.combo(this,!1)),this.rot.x=this.rot.y=this.rot.z=0,this.drift.t=this.drift.pts=0}onEvent(t){let e=this.game.car,i=ct.data.stats;switch(t.type){case"jump":this.rot.x=this.rot.y=this.rot.z=0;break;case"launch":this.add("Lift-off",250),i.launches++,this.daily("launch",1);break;case"barrel":this.add("Barrel roll",120);break;case"near":i.near++,this.daily("near",1),t.gap<1.1?this.add("Paint-thin miss",160):this.add("Near miss",80);break;case"under":i.under++,this.add("Under the bridge",300);break;case"crash":this.fail();break;case"land":{if(t.fromFlight){let h=this.padAt(t);if(h){let u=!i.pads.includes(h.name);u&&i.pads.push(h.name),this.daily("pads",1),this.add(`Bullseye \xB7 ${h.name}`,(u?900:350)*(h.bonus||1)),this.game.fx.burst("confetti",t.x,t.y,t.z,0,0,0,26)}else this.time-this.lastTouchdown>12&&t.airTime>3&&this.add(t.impact<5?"Butter touchdown":"Touchdown",t.impact<5?150:80);this.lastTouchdown=this.time;break}let n=this.rot,r=Math.floor((Math.abs(n.x)+.9)/zh),o=Math.floor((Math.abs(n.y)+.9)/zh),a=Math.floor((Math.abs(n.z)+.9)/zh);if(t.airTime>i.longestAir&&i.longestAir>=2&&t.airTime>2.5&&this.game.ui.toast("New best air time","big",`${t.airTime.toFixed(1)} s`,2200),t.airTime>i.longestAir&&(i.longestAir=t.airTime),!t.clean&&(r||o||a)){this.game.ui.toast("Sketchy landing","bad"),n.x=n.y=n.z=0;break}t.airTime>.75&&this.add(`Air time ${t.airTime.toFixed(1)}s`,t.airTime*70,!0);let l=h=>h>1?["","","Double ","Triple ","Quad "][Math.min(h,4)]:"";i.flips+=r,i.spins+=o,i.rolls+=a,r+o+a&&this.daily("tricks",r+o+a),r&&this.add(l(r)+(n.x>0?"Front flip":"Backflip"),320*r*(r>1?1.3:1)),o&&this.add(`${o*360} Spin`,220*o),a&&this.add(l(a)+"Barrel roll",260*a),t.clean&&t.airTime>1.2&&t.impact<12&&this.add("Clean landing",60,!0);let c=this.padAt(t);c&&t.airTime>1&&this.add(`Bullseye \xB7 ${c.name}`,300),n.x=n.y=n.z=0;break}default:}}padAt(t){for(let e of this.game.world.pads)if(Math.abs(t.y-e.y)<1.2&&Math.hypot(t.x-e.x,t.z-e.z)<e.r+.8)return e;return null}update(t,e){this.time+=t;let i=ct.data.stats;e.speed>i.topSpeed&&(i.topSpeed=e.speed),e.alt>i.maxAlt&&e.mode==="fly"&&(i.maxAlt=e.alt),e.mode==="fly"&&(this.flyAcc=(this.flyAcc||0)+t,this.flyAcc>=1&&(this.daily("flight",this.flyAcc),this.flyAcc=0)),this.goalT=(this.goalT||0)+t,this.goalT>.5&&(this.goalT=0,this.checkGoals()),e.mode==="air"&&(this.rot.x+=e.angVel.x*t,this.rot.y+=e.angVel.y*t,this.rot.z+=e.angVel.z*t);let n=this.drift;e.mode==="drive"&&e.offGround<.05&&e.slip>5.5&&e.speed>13?(n.t+=t,n.pts+=e.slip*t*5,n.gap=0):n.t>0&&(n.gap+=t,n.gap>.35&&(n.t>i.driftBest&&(i.driftBest=n.t),n.t>.9&&this.daily("drift",n.t),n.t>.9&&this.add(`Drift ${n.t.toFixed(1)}s`,n.pts),n.t=n.pts=0)),e.mode==="fly"&&e.skim&&e.alt<3&&e.speed>38?(this.skimT+=t,this.skimT>1.1&&(this.skimT=0,i.skim++,this.add(e.skim==="water"?"Wave skimmer":"Ground hugger",60,!0))):this.skimT=Math.max(0,this.skimT-t),this.checkRings(e),this.pot>0&&(e.mode==="air"||n.t>0||(this.timer-=t),this.timer<=0?this.bank():this.game.ui.comboTimer(this.timer/4.2))}checkRings(t){let e=this.game.world.rings,i=t.prev,n=t.pos;for(let r=0;r<e.length;r++){let o=e[r];if(o.cooldown>0)continue;let a=n.x-o.pos.x,l=n.y+.6-o.pos.y,c=n.z-o.pos.z;if(a*a+l*l+c*c>900)continue;let h=a*o.dir.x+l*o.dir.y+c*o.dir.z,u=(i.x-o.pos.x)*o.dir.x+(i.y+.6-o.pos.y)*o.dir.y+(i.z-o.pos.z)*o.dir.z;if(u*h>0)continue;let d=u/(u-h||1e-6),f=i.x+(n.x-i.x)*d-o.pos.x,g=i.y+.6+(n.y-i.y)*d-o.pos.y,x=i.z+(n.z-i.z)*d-o.pos.z;if(f*f+g*g+x*x>o.r*o.r)continue;o.cooldown=30,o.pulse=1;let m=this.game.world.chains[o.chain],p=this.chain.get(o.chain);(!p||this.time-p.t>16)&&(p={n:0,t:0,seen:new Set}),p.seen.has(o.index)||(p.seen.add(o.index),p.n++),p.t=this.time,this.chain.set(o.chain,p),ct.data.stats.rings++,this.game.acts&&this.game.acts.hit("ring"),this.daily("rings",1),this.game.input.rumble(.18,60),this.add(`${m.name} ${p.n}/${m.count}`,100+40*(p.n-1),!0),this.game.audio.play("ring",{rate:1+(p.n-1)*.085}),this.game.fx.burst("ring",o.pos.x,o.pos.y,o.pos.z,t.vel.x*.3,t.vel.y*.3,t.vel.z*.3,22),p.n>=m.count&&(this.add(`${m.name} complete!`,500+m.count*60),ct.data.stats.chains.includes(m.name)||ct.data.stats.chains.push(m.name),this.game.audio.play("unlock"),this.chain.delete(o.chain))}}nextUnlock(){let t=ct.data;return Ai.find(e=>e.cost!=null&&!t.unlocked.includes(e.id))||null}label(){return`${ne(this.pot)}`}};var Va=class{constructor(t,e){this.canvas=t,this.world=e,this.ctx=t.getContext("2d"),this.base=this.render(e),this.frame=0}render(t){let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d"),r=t.terrain,o=r.n+1,a=n.createImageData(o,o),l=r.colors;for(let u=0;u<o*o;u++){let d=r.h[u],f=l[u*3],g=l[u*3+1],x=l[u*3+2];d<0&&(f=.07,g=.2,x=.3);let m=d<0?1:.85+Math.min(.3,d/600);a.data[u*4]=Math.min(255,Math.sqrt(f)*255*m*.8),a.data[u*4+1]=Math.min(255,Math.sqrt(g)*255*m*.8),a.data[u*4+2]=Math.min(255,Math.sqrt(x)*255*m*.8),a.data[u*4+3]=255}let c=document.createElement("canvas");c.width=c.height=o,c.getContext("2d").putImageData(a,0,0),n.imageSmoothingEnabled=!0,n.drawImage(c,0,0,512,512);let h=u=>(u+4e3/2)/4e3*512;n.fillStyle="rgba(70,74,84,0.9)",n.fillRect(h(Dt.x0),h(Dt.z0),h(Dt.x1)-h(Dt.x0),h(Dt.z1)-h(Dt.z0)),n.fillStyle="rgba(190,190,200,0.5)";for(let u of t.city.roofList)n.fillRect(h(u.x-u.hx),h(u.z-u.hz),u.hx*2/4e3*512,u.hz*2/4e3*512);n.fillStyle="#3a3d45",n.fillRect(h(re.x0),h(re.z-re.halfW),h(re.x1)-h(re.x0),re.halfW*2/4e3*512),n.lineCap=n.lineJoin="round";for(let u of[0,1])for(let d of t.roads.roads)n.strokeStyle=u?"#f3ead8":"rgba(20,22,28,0.8)",n.lineWidth=(d.lanes===4?3.2:2.2)+(u?0:1.6),n.beginPath(),d.pts.forEach((f,g)=>g?n.lineTo(h(f.x),h(f.z)):n.moveTo(h(f.x),h(f.z))),d.closed&&n.closePath(),n.stroke();for(let u of t.ramps)n.fillStyle=u.launch?"#ff4a3a":"#f0902e",n.beginPath(),n.arc(h(u.x),h(u.z),u.launch?4.2:2.6,0,7),n.fill();n.strokeStyle="#fff3e0",n.lineWidth=1.4;for(let u of t.pads)n.beginPath(),n.arc(h(u.x),h(u.z),3.2,0,7),n.stroke();return i}draw(t){if(this.frame++%2)return;let e=this.canvas,i=this.ctx,n=e.width,r=n/2,o=this.base.width,a=t.mode==="fly"?620:380;this.range=this.range?this.range+(a-this.range)*.06:a;let l=r/this.range/(o/4e3);i.clearRect(0,0,n,n),i.save(),i.beginPath(),i.arc(r,r,r-2,0,7),i.clip(),i.fillStyle="#12303f",i.fillRect(0,0,n,n),i.translate(r,r),i.rotate(t.yaw+Math.PI),i.scale(l,l);let c=(t.pos.x+4e3/2)/4e3*o,h=(t.pos.z+4e3/2)/4e3*o;i.drawImage(this.base,-c,-h);let u=o/4e3;for(let g of this.world.rings){if(g.cooldown>0)continue;let x=g.pos.x-t.pos.x,m=g.pos.z-t.pos.z;x*x+m*m>this.range*this.range*1.1||(i.fillStyle="#5fe6ff",i.beginPath(),i.arc(x*u,m*u,2.2/l,0,7),i.fill())}let d=this.extra?this.extra():null;if(d){let g=(x,m,p,_,v)=>{let y=x-t.pos.x,R=m-t.pos.z;if(!v&&y*y+R*R>this.range*this.range*1.1)return;let E=Math.hypot(y,R),S=this.range*.95,A=E>S?y/E*S:y,b=E>S?R/E*S:R;i.fillStyle=_,i.beginPath(),i.arc(A*u,b*u,p/l,0,7),i.fill()};for(let x of d.cores){let m=x.x-t.pos.x,p=x.z-t.pos.z;m*m+p*p<260*260&&g(x.x,x.z,2.6,"#ffd24a")}for(let x of d.markers)g(x.p.x,x.p.z,4.4,"#1a1206"),g(x.p.x,x.p.z,3.4,"#ffb21e");for(let x of d.drones||[])g(x.x,x.z,4.2,"#1a0606",!0),g(x.x,x.z,3.2,"#ff3030",!0);d.gate&&(g(d.gate.x,d.gate.z,5,"#1a1206",!0),g(d.gate.x,d.gate.z,4,"#ffe14a",!0))}i.restore(),i.save(),i.translate(r,r),i.fillStyle="#ff3b30",i.strokeStyle="#fff",i.lineWidth=n*.012;let f=n*.055;i.beginPath(),i.moveTo(0,-f*1.3),i.lineTo(f,f),i.lineTo(0,f*.5),i.lineTo(-f,f),i.closePath(),i.fill(),i.stroke(),i.restore(),i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=n*.02,i.beginPath(),i.arc(r,r,r-n*.012,0,7),i.stroke()}};var jy=[{id:"sprint",name:"Runway Sprint",desc:"Floor it down the runway, launch off the big ramp, thread the lift-off line",ground:!0,vAvg:69},{id:"downtown",name:"Downtown Slalom",desc:"Weave between the towers at rooftop height",chain:"Downtown Slalom",vAvg:30},{id:"bridge",name:"Bridge Dash",desc:"Skim under the bay bridge, swing round and race back along the deck",vAvg:46},{id:"coast",name:"Coast Run",desc:"Wave-top sprint along the south coast",chain:"Coast Skimmer",vAvg:70},{id:"summit",name:"Summit Climb",desc:"Spiral up the volcano to the crater rim",chain:"Summit Climb",vAvg:71},{id:"hangar",name:"Hangar Weave",desc:"Low and tight between the airfield hangars",chain:"Hangar Run",vAvg:32},{id:"cloud",name:"Cloud Nine",desc:"A full lap of the sky circuit, 400 m up",chain:"Cloud Nine",loop:!0,vAvg:78}],Qy=[["gold",.93,3e3],["silver",1.06,1500],["bronze",1.3,700]],ps=s=>{let t=Math.floor(s/60),e=s-t*60;return`${t}:${e<10?"0":""}${e.toFixed(2)}`};var hr=new I,A1=new ce,ur=new Se,R1=new Gt;function jd(s,t){let e=s.fold;s.pose(1,0,0,0);let i=s.root.clone(!0);s.pose(e,0,0,0);let n=new Lt({color:new it(.45,1.1,1.6),transparent:!0,opacity:.28,depthWrite:!1,blending:le}),r=s.mats.paint.clone();r.color.set(t==="rival"?12850207:16777215),r.metalness=.55,r.roughness=.28;let o=[];i.traverse(a=>{if(a.isMesh){if(a.material&&(a.material.isShaderMaterial||a.material===s.jetMat)){o.push(a);return}a.geometry&&a.geometry.attributes.position&&a.geometry.attributes.position.usage===wi&&(a.geometry=a.geometry.clone()),a.castShadow=!1,t==="ghost"?a.material=n:a.material===s.mats.paint&&(a.material=r)}});for(let a of o)a.parent.remove(a);return i.traverse(a=>{a.isGroup&&a.children.some(l=>l.isGroup)&&a.visible===!1&&(a.visible=!1)}),i.visible=!1,i}var Ga=class{constructor(t){this.game=t,this.state="idle",this.group=new Jt,t.scene.add(this.group),this.courses=jy.map(i=>this.buildCourse(i)).filter(Boolean),this.buildGates(),this.buildMarkers();let e=new lt(new ui(.42,1.25,4).rotateX(Math.PI/2),new Lt({color:new it(3.2,2.2,.5),fog:!1}));e.scale.set(1,.35,1),e.visible=!1,this.arrow=e,t.scene.add(e),this.quitT=-99,this.time=0}get active(){return this.state!=="idle"}buildCourse(t){let e=this.game.world,i={},n=f=>{let g=e.chains.find(x=>x.name===f);return g?e.rings.filter(x=>x.chain===g.id).sort((x,m)=>x.index-m.index).map(x=>({p:x.pos.clone(),r:x.r+2.2})):[]},r=[],o,a=!t.ground;if(t.id==="sprint"){e.ground(-1150,100,380,i);let f=i.h+1.7;r=[[-1010,f,380,8],[-860,f,380,8],[-700,f,380,8],[-470,40,380,12]].map(([g,x,m,p])=>({p:new I(g,x,m),r:p})),r.push(...n("Liftoff Line").slice(1)),o={p:new I(-1150,i.h,380),yaw:Math.PI/2}}else if(t.id==="bridge"){let f=n("Under the Deck"),g=n("Bridge Thread").reverse();if(!f.length||!g.length)return null;r=[...f,{p:new I(140,22,1045),r:13},...g]}else r=n(t.chain),t.loop&&r.length&&r.push({p:r[0].p.clone(),r:r[0].r});if(r.length<3)return null;if(!o){let f=hr.subVectors(r[0].p,r[1].p).setY(0).normalize(),g=r[0].p.clone().addScaledVector(f,75);g.y=r[0].p.y,e.ground(g.x,g.y+200,g.z,i),g.y=Math.max(g.y,(i.water?0:i.h)+6),o={p:g,yaw:Math.atan2(-f.x,-f.z)}}r[r.length-1].finish=!0;let l=0,c=o.p;for(let f of r)l+=f.p.distanceTo(c),f.cum=l,c=f.p;let h=[o.p.clone(),...r.map(f=>f.p.clone())];t.ground&&(h[0].y+=1.7);let u=new nn(h,!1,"centripetal",.5),d=l/t.vAvg;return{...t,gates:r,start:o,air:a,len:l,curve:u,curveLen:u.getLength(),par:d,medals:Qy.map(([f,g,x])=>({m:f,t:d*g,pts:x}))}}featured(){let t=Math.floor((Date.now()/864e5+3)/7);return this.courses[(t*5+2)%this.courses.length]}record(t){return(ct.data.races||{})[t]||null}buildGates(){let t=Math.max(...this.courses.map(n=>n.gates.length));this.gateMeshes=[];let e=new He(1,.06,8,48),i=new Ii(1,40);for(let n=0;n<t;n++){let r=new Jt,o=new lt(e,new Lt({color:16777215,fog:!1})),a=new lt(i,new Lt({color:16760896,transparent:!0,opacity:.08,blending:le,depthWrite:!1,side:ie,fog:!1})),l=new lt(new fe(.25,.25,1,6,1,!0).translate(0,.5,0),new Lt({color:new it(2.4,1.6,.4),transparent:!0,opacity:.5,blending:le,depthWrite:!1,fog:!1}));r.add(o,a),r.userData={ring:o,film:a,beam:l},r.visible=!1,this.group.add(r,l),l.visible=!1,this.gateMeshes.push(r)}}buildMarkers(){this.markers=[];let t=new fe(1.6,1.6,1,16,1,!0).translate(0,.5,0),e=this.game.world,i={};for(let n of this.courses){let r=new Lt({color:new it(2.6,1.7,.45),transparent:!0,opacity:.32,blending:le,depthWrite:!1,side:ie,fog:!1}),o=n.start.p.clone();n.ground&&(o.z+=42),e.ground(o.x,o.y+200,o.z,i);let a=Math.min(o.y-3,i.water?0:i.h),l=new lt(t,r);l.position.set(o.x,a,o.z),l.scale.set(1,o.y-a+45,1);let c=new lt(new He(5,.18,6,40).rotateX(Math.PI/2),new Lt({color:new it(3,2,.5),fog:!1}));c.position.set(o.x,n.ground?a+.4:o.y,o.z),this.group.add(l,c),this.markers.push({c:n,p:n.ground?new I(o.x,a+1,o.z):o,mesh:l,ring:c})}}showGates(){let t=this.course;this.gateMeshes.forEach((e,i)=>{let n=t&&t.gates[i];if(e.visible=!!n&&i>=this.idx,e.userData.beam.visible=!1,!n)return;let r=i?t.gates[i-1].p:t.start.p,o=t.gates[i+1]?t.gates[i+1].p:null,a=hr.subVectors(o||n.p,r);o?a.subVectors(o,r):a.subVectors(n.p,r),a.normalize(),e.position.copy(n.p),e.quaternion.setFromUnitVectors(new I(0,0,1),a),e.scale.setScalar(n.r)})}setMarkers(t){for(let e of this.markers)e.mesh.visible=t,e.ring.visible=t}ensureShadows(){this.rival||(this.rival=jd(this.game.model,"rival"),this.ghost=jd(this.game.model,"ghost"),this.game.scene.add(this.rival,this.ghost))}start(t){let e=this.courses.find(o=>o.id===t);if(!e)return;let i=this.game,n=i.car;this.ensureShadows(),i.acts&&(i.acts.quitAll(),i.acts.hit("race")),i.chase&&i.chase.end(null),i.rush&&i.rush.clear(),this.course=e,this.idx=0,this.t=0,this.count=3.2,this.lastBeep=4,this.state="count",this.frames=[],this.splits=[],this.recT=0;let r=this.record(e.id);this.best=r?r.t:null,this.bestSplits=r&&r.splits?r.splits:null,this.ghostData=r&&r.ghost?r.ghost:null,i.endCinematic(),i.stunts.fail(),this.place(e.start.p,e.start.yaw,e.air),this.setMarkers(!1),this.showGates(),this.rival.visible=!0,this.ghost.visible=!!this.ghostData,i.ui.raceHud(!0,e),i.audio.play("click"),i.state!=="play"&&i.setState("play")}place(t,e,i){let n=this.game,r=n.car;r.reset(t.x,t.z,e),i&&(r.engageFlight(!1),r.pos.copy(t),r.vel.set(0,0,0),r.launchAssist=0,r.fold=1),r.events.length=0,this.hold=t.clone(),this.holdAir=i,n.rig.snap(r),n.fx.reset()}respawn(){let t=this.course;if(!t)return;let e=this.idx?t.gates[this.idx-1].p:t.start.p,i=t.gates[this.idx].p,n=Math.atan2(i.x-e.x,i.z-e.z),r=this.idx>0||t.air;this.place(e,n,r),this.game.ui.toast("Back on track","","",1200)}quit(t){if(this.active){this.state="idle",this.course=null,this.quitT=this.time;for(let e of this.gateMeshes)e.visible=!1,e.userData.beam.visible=!1;this.arrow.visible=!1,this.rival&&(this.rival.visible=!1,this.ghost.visible=!1),this.setMarkers(!0),this.game.ui.raceHud(!1),t||this.game.ui.toast("Race abandoned","bad","",1400)}}update(t){this.time+=t;let e=this.game,i=e.car;if(!this.active){if(e.state!=="play"||this.time-this.quitT<6)return;for(let c of this.markers){let h=i.pos.x-c.p.x,u=i.pos.y+.6-c.p.y,d=i.pos.z-c.p.z;if(h*h+d*d<36&&Math.abs(u)<9){this.start(c.c.id);return}}return}let n=this.course;if(this.state==="count"){this.count-=t,i.pos.copy(this.hold),i.vel.set(0,0,0);let c=Math.ceil(this.count);c<this.lastBeep&&c>=0&&(this.lastBeep=c,c>0&&(e.audio.play("tick",{rate:.8,gain:1}),e.ui.countdown(String(c)))),this.count<=0&&(this.state="run",e.ui.countdown("GO"),e.audio.play("bankBig",{rate:1.2}),e.input.rumble(.4,150),n.air&&i.vel.set(Math.sin(i.yaw)*18,0,Math.cos(i.yaw)*18));return}this.t+=t;let r=n.gates[this.idx],o=i.pos.x-r.p.x,a=i.pos.y+.6-r.p.y,l=i.pos.z-r.p.z;o*o+a*a+l*l<r.r*r.r&&this.pass(),this.recT-=t,this.recT<=0&&(this.recT+=.1,ur.setFromQuaternion(i.quat,"YXZ"),this.frames.push(Math.round(i.pos.x*10),Math.round(i.pos.y*10),Math.round(i.pos.z*10),Math.round(ur.y*100),Math.round(ur.x*100),Math.round(ur.z*100)))}pass(){let t=this.game,e=this.course,i=e.gates[this.idx];this.splits.push(+this.t.toFixed(2));let n=this.bestSplits&&this.bestSplits[this.idx];if(this.idx++,t.fx.burst("ring",i.p.x,i.p.y,i.p.z,t.car.vel.x*.3,t.car.vel.y*.3,t.car.vel.z*.3,26),t.input.rumble(.25,70),this.idx>=e.gates.length)return this.finish();t.audio.play("ring",{rate:1+Math.min(this.idx,14)*.05}),n&&t.ui.raceSplit(this.t-n),this.showGates()}finish(){let t=this.game,e=this.course,i=this.t,n=ct.data.races=ct.data.races||{},r=n[e.id]||{t:null,medal:null,runs:0};r.runs=(r.runs||0)+1;let o=e.medals.find(x=>i<=x.t),a=x=>x?["bronze","silver","gold"].indexOf(x):-1,l=this.featured()===e?2:1,c=150*l,h=[];if(o&&a(o.m)>a(r.medal)){let x=e.medals.find(m=>m.m===r.medal);c+=(o.pts-(x?x.pts:0))*l,r.medal=o.m,h.push(`New ${o.m} medal`),o.m==="gold"&&ke.happytime()}let u=r.t==null||i<r.t;u&&(r.t=+i.toFixed(2),r.splits=this.splits.slice(),r.ghost=this.frames.length<9e3?this.frames:null,this.best!=null&&h.push(`New record (\u2212${(this.best-i).toFixed(2)} s)`)),n[e.id]=r;let d=ct.data.stats;d.races=(d.races||0)+1,d.golds=Object.values(n).filter(x=>x.medal==="gold").length;let f=i<e.par;f&&h.push("Beat ACE"),l>1&&h.push("Featured race \xB7 2\xD7 rewards"),t.stunts.award(c),t.stunts.checkGoals(),ct.flush(),t.audio.play(o?"unlock":"bankBig"),t.input.rumble(.6,260);let g={course:e,t:i,medal:o?o.m:null,best:r.t,newBest:u,reward:c,beatRival:f,lines:h,next:this.courses[(this.courses.indexOf(e)+1)%this.courses.length]};this.state="idle",this.quitT=this.time;for(let x of this.gateMeshes)x.visible=!1;this.arrow.visible=!1,this.rival.visible=!1,this.ghost.visible=!1,this.setMarkers(!0),this.course=null,t.ui.raceHud(!1),t.showResults(g)}frame(t){let e=this.game,i=e.car,n=this.course,r=performance.now()/1e3;for(let y of this.markers)y.ring.rotation.y=r*.6,y.ring.scale.setScalar(1+Math.sin(r*2.4)*.06);if(!this.active||!n)return;this.gateMeshes.forEach((y,R)=>{if(!y.visible)return;let E=y.userData,S=R===this.idx,A=R===this.idx+1,b=1+Math.sin(r*6)*.15,M=n.gates[R]&&n.gates[R].finish;E.ring.material.color.setRGB(...S?M?[3.2*b,.8,.6]:[3.2*b,2.2*b,.45]:A?[1.1,1.1,1.2]:[.5,.5,.55]),E.film.material.opacity=S?.12:.03,E.beam.visible=S,S&&(E.beam.position.set(y.position.x,y.position.y+n.gates[R].r,y.position.z),E.beam.scale.set(1,160,1))});let o=n.gates[Math.min(this.idx,n.gates.length-1)];this.arrow.visible=!0,this.arrow.position.set(i.pos.x,i.pos.y+2.6,i.pos.z),this.arrow.lookAt(o.p);let a=this.state==="run"?this.t:0,l=1.6,c=n.curveLen/Math.max(1,n.par-l),h=Math.max(0,c*(a-l*(1-Math.exp(-a/l)))),u=Et(h/n.curveLen,0,1),d=n.curve.getTangentAt(Math.min(u,.999)).clone();n.curve.getPointAt(u,hr);let f=Math.hypot(d.x,d.z)>.001?5/Math.hypot(d.x,d.z):0;this.rival.position.set(hr.x+d.z*f,hr.y,hr.z-d.x*f),this.rival.position.y-=n.ground&&u<.35?1.5:.6;let g=Math.atan2(d.x,d.z),x=-Math.asin(Et(d.y,-1,1)),m=n.curve.getTangentAt(Math.min(u+.01,.999)),p=Math.atan2(m.x,m.z)-g;if(this.rival.rotation.set(0,0,0),this.rival.quaternion.setFromEuler(ur.set(x*.6,g,Et(-Math.atan2(Math.sin(p),Math.cos(p))*18,-.7,.7),"YXZ")),this.rival.visible=u<1&&this.rival.position.distanceTo(e.camera.position)>6,this.ghostData){let y=this.ghostData,R=y.length/6,E=Et(a/.1,0,R-1.001),S=Math.floor(E),A=E-S,b=S*6,M=Math.min(R-1,S+1)*6;this.ghost.position.set(bt(y[b],y[M],A)/10,bt(y[b+1],y[M+1],A)/10,bt(y[b+2],y[M+2],A)/10),this.ghost.quaternion.setFromEuler(ur.set(y[b+4]/100,y[b+3]/100,y[b+5]/100,"YXZ")),this.ghost.visible=a/.1<R}let _=(this.idx?n.gates[this.idx-1].cum:0)+Math.max(0,n.gates[this.idx].cum-(this.idx?n.gates[this.idx-1].cum:0)-i.pos.distanceTo(n.gates[this.idx].p)),v=h*(n.len/n.curveLen);e.ui.raceTick({t:this.state==="run"?this.t:0,cp:this.idx,n:n.gates.length,pos:_>=v?1:2,count:this.state==="count"})}};var Wa=[{at:6,id:"fly",name:"Turbo thrusters",desc:"+8 % flight speed"},{at:12,id:"climb",name:"Lift fans",desc:"+25 % climb rate"},{at:18,id:"regen",name:"Fast-charge cell",desc:"+40 % boost recharge, faster road boost"},{at:24,id:"paint",name:"Aurum Leaf paint",desc:"exclusive finish"}],Xa=class{constructor(t){this.game=t;let e=t.world,i=[];for(let l of e.pads)i.push(new I(l.x,l.y+3.2,l.z));e.ramps.filter(l=>!l.launch&&l.lipY>4).filter((l,c)=>c%2===0).slice(0,8).forEach(l=>i.push(new I(l.lipX+Math.sin(l.yaw)*15,l.lipY+5.5,l.lipZ+Math.cos(l.yaw)*15)));let n=(l,c,h=0)=>{let u=e.chains.find(f=>f.name===l),d=u&&e.rings.find(f=>f.chain===u.id&&f.index===c);d&&i.push(d.pos.clone().add(new I(0,h,0)))};n("Under the Deck",2),n("Hangar Run",2),n("Cloud Nine",4,14),n("Coast Skimmer",3,4),n("Coast Skimmer",6,4),this.pts=i.slice(0,24),this.total=this.pts.length;let r=new qs(1.1,0),o=new Lt({color:new it(2.6,1.9,.5),fog:!1});this.mesh=new ci(r,o,this.total),this.mesh.frustumCulled=!1;let a=new Lt({color:new it(1.4,.9,.2),transparent:!0,opacity:.18,blending:le,depthWrite:!1,fog:!1});this.halo=new ci(new Sn(2.2,1),a,this.total),this.halo.frustumCulled=!1,t.scene.add(this.mesh,this.halo),this.m=new Gt,this.q=new ce,this.s=new I,this.p=new I,this.e=new Se,this.apply()}get got(){return(ct.data.cores||[]).length}has(t){return(ct.data.cores||[]).includes(t)}apply(){let t=this.got,e=this.game.car;e.upg={fly:t>=6?1.08:1,climb:t>=12?1.25:1,regen:t>=18?1.4:1,road:t>=18?1.05:1}}update(t){let e=this.game.car,i=this.t=(this.t||0)+t;for(let n=0;n<this.total;n++){let r=this.pts[n],o=this.has(n),a=o?0:1;if(this.p.copy(r),this.p.y+=Math.sin(i*2+n)*.35,this.q.setFromEuler(this.e.set(0,i*1.6+n,.3)),this.m.compose(this.p,this.q,this.s.setScalar(a)),this.mesh.setMatrixAt(n,this.m),this.m.compose(this.p,this.q,this.s.setScalar(a*(1+Math.sin(i*4+n)*.12))),this.halo.setMatrixAt(n,this.m),!o&&this.game.state==="play"){let l=e.pos.x-r.x,c=e.pos.y+.7-r.y,h=e.pos.z-r.z;l*l+c*c+h*h<4.6*4.6&&this.collect(n)}}this.mesh.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0}collect(t){let e=this.game,i=ct.data;if(i.cores=i.cores||[],i.cores.includes(t))return;i.cores.push(t);let n=i.cores.length,r=this.pts[t];e.acts&&e.acts.hit("core"),e.audio.play("ring",{rate:1.5}),e.audio.play("bank",{rate:1.3,gain:.7}),e.fx.burst("ring",r.x,r.y,r.z,0,0,0,30),e.input.rumble(.35,110);let o=Wa.find(a=>a.at===n);if(o)e.ui.toast(`Upgrade \xB7 ${o.name}`,"big",`${n}/${this.total} power cores \xB7 ${o.desc}`,3600),e.audio.play("unlock"),o.id==="paint"&&!i.unlocked.includes("aurum")&&i.unlocked.push("aurum");else{let a=Wa.find(l=>l.at>n);e.ui.toast(`Power core ${n}/${this.total}`,"good",a?`${a.at-n} more for ${a.name}`:"",2200)}e.stunts.award(250),e.stunts.checkGoals(),this.apply()}};var pt=s=>document.getElementById(s),Re=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},Ya=class{constructor(t){this.game=t,this.screens=["menu","pause","garage","settings","help","photo","challenges","races","results"],this.last={},this.hintTimer=null,document.querySelectorAll("[data-act]").forEach(e=>e.addEventListener("click",()=>{t.audio.play("click"),t.act(e.dataset.act)})),pt("btn-pause").addEventListener("click",()=>t.act("pause")),pt("btn-photo").addEventListener("click",()=>t.act("photo"));for(let e of["p-fov","p-roll","p-pan"])pt(e).addEventListener("input",()=>t.photoSliders(+pt("p-fov").value,+pt("p-roll").value,+pt("p-pan").value));pt("p-time").addEventListener("click",()=>{t.audio.play("click"),t.cycleTime()}),pt("p-weather").addEventListener("click",()=>{t.audio.play("click"),t.cycleWeather()}),pt("p-hide").addEventListener("click",()=>{document.body.classList.toggle("photo-clean"),pt("p-hide").textContent=document.body.classList.contains("photo-clean")?"SHOW UI":"HIDE UI"}),pt("p-shot").addEventListener("click",()=>t.takePhoto()),pt("p-exit").addEventListener("click",()=>{t.audio.play("click"),t.act("back")}),this.buildHelp()}show(t){this.current=t,document.body.classList.toggle("in-play",t===null);for(let r of this.screens)pt(r).classList.toggle("hidden",r!==t);t&&this.game.input&&this.game.input.device==="pad"&&setTimeout(()=>this.padFocusDefault(t),0),pt("hud").classList.toggle("hidden",t!==null),document.body.classList.remove("photo-clean"),pt("p-hide").textContent="HIDE UI",t==="menu"&&this.menuFoot(),t==="pause"&&this.pauseStats(),t==="garage"&&this.buildGarage(),t==="settings"&&this.buildSettings(),t==="photo"&&this.photoTime(),t==="challenges"&&this.buildChallenges(),t==="races"&&this.buildRaces(),t==="pause"&&pt("btn-quitrace").classList.toggle("hidden",!(this.game.race&&this.game.race.active));let e=Object.values(ct.data.races||{}).filter(r=>r.medal==="gold").length;this.game.race&&(pt("race-count-menu").textContent=`${e}/${this.game.race.courses.length}`);let i=ct.data.done.length,n=`${i}/${$n.length}`;pt("ch-count-menu").textContent=n,pt("ch-count-pause").textContent=n}buildChallenges(){let t=ct.data.done.length;pt("ch-sum").textContent=`${t} / ${$n.length}`;let e=ct.data.settings.units==="mph",i=(d,f)=>d.unit==="km/h"?e?`${Math.round(f/1.609)} mph`:`${Math.round(f)} km/h`:(d.dec?f.toFixed(d.dec):ne(Math.floor(f)))+(d.unit?` ${d.unit}`:""),n=$n.map(d=>{let f=Jd(d),g=f?d.n:Zd(d),x=d.unit==="km/h"&&e?"Hit 211 mph":d.desc;return`<div class="ch${f?" done":""}"><b>${d.name}</b><em>${f?"\u2713 DONE":`+${ne(d.reward)}`}</em><p>${x}</p>
        <div class="bar"><i style="width:${Math.round(g/d.n*100)}%"></i></div>${f||d.n===1?"":`<span class="num">${i(d,g)} / ${i(d,d.n)}</span>`}</div>`}),r=ct.data.daily||{},o=Ji.goal,a=`<div class="ch daily${r.done?" done":""}"><b>Today \xB7 ${o.text}</b><em>${r.done?"\u2713 DONE":`+${ne(1500)}`}</em><p>New goal every day${r.streak?` \xB7 streak: day ${r.streak}`:""}</p>
        <div class="bar"><i style="width:${Math.round((r.prog||0)/o.n*100)}%"></i></div></div>`,l=(ct.data.cores||[]).length,c=this.game.cores.total,h=Wa.map(d=>`${l>=d.at?"\u2713":`${d.at}`} ${d.name}`).join(" \xB7 "),u=`<div class="ch daily cores"><b>Power cores ${l}/${c}</b><em>${l>=c?"\u2713 ALL":"+250 each"}</em><p>Hidden on rooftops, past ramp lips, under the bridge and in the clouds. Upgrades: ${h}</p>
        <div class="bar"><i style="width:${Math.round(l/c*100)}%"></i></div></div>`;pt("ch-body").innerHTML=`<div class="ch-list">${a}${u}${n.join("")}</div>`}loading(t,e){pt("load-fill").style.width=`${Math.round(t*100)}%`,e&&(pt("load-tip").textContent=e)}loadingDone(){let t=pt("loading");t.classList.add("out"),setTimeout(()=>t.remove(),700)}hud(t,e){let i=this.last,n=ct.data.settings,r=Math.round(t.speed*(n.units==="mph"?2.23694:3.6));r!==i.v&&(i.v=r,pt("speed").textContent=r),n.units!==i.units&&(i.units=n.units,pt("unit").textContent=n.units==="mph"?"MPH":"KM/H");let o=t.mode==="fly"?t.waterHover?"hover":"fly":t.mode==="air"?"air":"drive";if(o!==i.mode){i.mode=o;let c=pt("mode");c.textContent=o==="fly"?"FLIGHT":o==="hover"?"WATER HOVER":o==="air"?"AIRBORNE":"DRIVE",c.className=o==="hover"?"fly":o,pt("alt").classList.toggle("on",o!=="drive"),document.body.classList.toggle("flying",o==="fly"||o==="hover"),pt("boost").classList.toggle("hot",o==="fly"||o==="hover"),pt("t-boost").textContent=o==="fly"||o==="hover"?"UP":o==="air"?"FLY":"BOOST",pt("t-shift").textContent=o==="fly"||o==="hover"?"DOWN":"DRIFT",pt("t-fly").textContent=o==="fly"||o==="hover"?"ROLL":"FLY"}if(o!=="drive"){let c=Math.max(0,Math.round(t.alt));c!==i.alt&&(i.alt=c,pt("alt").textContent=`ALT ${c} M`)}let a=o==="fly"||o==="hover"?1:t.boost;Math.abs(a-(i.boost??-1))>.004&&(i.boost=a,pt("boost-fill").style.transform=`scaleX(${a.toFixed(3)})`);let l=ct.data.points;if(l!==i.pts){i.pts=l,pt("score-val").textContent=ne(l);let c=zi(l).lv;if(c!==i.lv){let u=pt("lvl");u.textContent=`LV ${c}`,i.lv&&(u.classList.remove("up"),u.offsetWidth,u.classList.add("up")),i.lv=c}let h=e.nextUnlock();if(h){let u=[...Ai].reverse().find(f=>f.cost!=null&&f.cost<=l),d=u?u.cost:0;pt("next-fill").style.width=`${Et((l-d)/(h.cost-d)*100,0,100)}%`,pt("next-label").textContent=`${h.name} \xB7 ${ne(h.cost)}`}else pt("next-fill").style.width="100%",pt("next-label").textContent="All paints unlocked"}}combo(t,e){let i=pt("combo");if(t.pot<=0){i.classList.add("hidden");return}i.classList.remove("hidden");let n=pt("combo-lines");n.innerHTML="";for(let r of t.lines.slice(-3))n.appendChild(Re("div","",`${r.name}<span>+${ne(r.pts)}</span>`));if(pt("combo-pts").textContent=ne(t.pot),pt("combo-mult").textContent=`\xD7${t.mult}`,e){let r=pt("combo-pot");r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop")}}comboTimer(t){pt("combo-timer").firstElementChild.style.transform=`scaleX(${Et(t,0,1).toFixed(3)})`}banked(t,e){this.toast(`+${ne(t)}`,"good",e>1?`Combo \xD7${e} banked`:"Banked",1700);let i=pt("score");i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")}toast(t,e="",i="",n=2200){let r=pt("toasts");for(;r.children.length>2;)r.firstElementChild.remove();let o=Re("div",`toast ${e}`,i?`${t}<small>${i}</small>`:t);r.appendChild(o),setTimeout(()=>{o.classList.add("out"),setTimeout(()=>o.remove(),320)},n)}hint(t,e=7e3){let i=pt("hint");if(clearTimeout(this.hintTimer),!t){i.classList.add("hidden");return}i.innerHTML=t,i.classList.remove("hidden"),this.hintTimer=setTimeout(()=>i.classList.add("hidden"),e)}cinematic(t){document.body.classList.toggle("cine",t)}cineTitle(){let t=pt("cine-title");t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}flash(){let t=pt("flash");t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}fade(t){pt("fade").classList.toggle("on",t)}actHud(t,e){document.body.classList.toggle("racing",t),pt("race-hud").classList.toggle("hidden",!t),this.last.rt=this.last.rcp=this.last.rpos=null,t&&(pt("rh-name").textContent=e,pt("rh-split").className="rh-split")}actTick(t,e,i,n){let r=this.last;if(t!==r.rt&&(r.rt=t,pt("rh-time").textContent=t),e!==r.rcp&&(r.rcp=e,pt("rh-cp").textContent=e),i!==r.rpos){r.rpos=i;let o=pt("rh-pos");o.textContent=i,o.className=n||""}}rushTick(t){let e=pt("objective");e.classList.add("rush"),e.classList.remove("hidden"),e.querySelector("b").textContent="Sky rush",pt("objective-text").textContent=t}objective(t){let e=pt("objective");if(e.classList.contains("rush")&&(e.classList.remove("rush"),e.querySelector("b").textContent="Goal",pt("objective-text").textContent=""),!t){e.classList.add("hidden");return}pt("objective-text").textContent!==t&&(pt("objective-text").textContent=t,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")),e.classList.remove("hidden")}raceHud(t,e){document.body.classList.toggle("racing",t),pt("race-hud").classList.toggle("hidden",!t),t&&(pt("rh-name").textContent=e.name,this.last.rt=null,pt("rh-split").className="rh-split")}raceTick(t){let e=this.last,i=ps(t.t);i!==e.rt&&(e.rt=i,pt("rh-time").textContent=i);let n=`GATE ${Math.min(t.cp+1,t.n)}/${t.n}`;n!==e.rcp&&(e.rcp=n,pt("rh-cp").textContent=n);let r=t.count?"":t.pos===1?"1ST":"2ND";if(r!==e.rpos){e.rpos=r;let o=pt("rh-pos");o.textContent=r?`${r} vs ACE`:"READY",o.className=t.pos===1?"p1":"p2"}}raceSplit(t){let e=pt("rh-split");e.textContent=`${t<=0?"\u2212":"+"}${Math.abs(t).toFixed(2)}`,e.className=`rh-split on ${t<=0?"ahead":"behind"}`,clearTimeout(this.splitT),this.splitT=setTimeout(()=>e.classList.remove("on"),1600)}countdown(t){let e=pt("countdown");e.textContent=t,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}buildRaces(){let t=this.game.race,e=ct.data.races||{},i=Object.values(e).filter(u=>u.medal==="gold").length;pt("races-sum").textContent=`${i} / ${t.courses.length} gold`;let n=pt("races-body");n.innerHTML="";let r=Re("div","race-list"),o=t.featured(),a=ct.data.stats,l=Re("button","race-card courier",`<b>Courier Shift</b><span class="medal"></span><p>Land on rooftop pads against the clock. Every delivery adds time pressure and a bigger multiplier.</p>
        <div class="times">Record ${a.courierBest||0} deliveries \xB7 ${a.deliveries||0} total</div>`);l.addEventListener("click",()=>{this.game.audio.play("click"),this.game.act("courier")});let c=Re("button","race-card chase",`<b>Interceptor Chase</b><span class="medal"></span><p>Police drones lock on if they get within 10 m. Survive 75 s, they get faster and more of them join.</p>
        <div class="times">Record ${(a.chaseBest||0).toFixed(1)} s \xB7 \u2605 at 25 / 50 / 75 s</div>`);c.addEventListener("click",()=>{this.game.audio.play("click"),this.game.act("chase")});let h=[o,...t.courses.filter(u=>u!==o)];for(let u of h){let d=e[u.id]||{},f=Re("button",`race-card ${d.medal||""}${u===o?" featured":""}`,`<b>${u.name}${u===o?'<span class="feat">Featured \xB7 2\xD7</span>':""}</b><span class="medal ${d.medal||""}"></span><p>${u.desc}</p>
        <div class="times">${d.t!=null?`Best ${ps(d.t)}`:"Not raced yet"} \xB7 Gold ${ps(u.medals[0].t)} \xB7 ${u.gates.length} gates</div>`);f.addEventListener("click",()=>{this.game.audio.play("click"),this.game.race.start(u.id)}),r.appendChild(f),u===o&&(r.appendChild(l),r.appendChild(c))}n.appendChild(r)}buildResults(t){pt("res-title").textContent=t.course.name.toUpperCase();let e=t.medal;pt("res-body").innerHTML=`<div class="res-time">${ps(t.t)}</div>
      <div class="res-medal"><span class="medal ${e||""}"></span>${e?`${e} medal`:"No medal"}</div>
      <div class="res-lines">${t.lines.join("<br>")||"&nbsp;"}</div>
      <div class="res-sub">Best ${ps(t.best)} \xB7 +${ne(t.reward)} stunt points${t.medal!=="gold"?` \xB7 gold in ${ps(t.course.medals[0].t)}`:""}</div>`,pt("res-next").textContent=`NEXT \xB7 ${t.next.name.toUpperCase()}`}padItems(t){let e=pt(t);return e?[...e.querySelectorAll("button, input[type=range]")].filter(i=>i.offsetParent!==null&&!i.disabled):[]}padFocus(t){if(document.querySelectorAll(".pad-focus").forEach(e=>e.classList.remove("pad-focus")),this.navEl=t,!!t){t.classList.add("pad-focus");try{t.focus({preventScroll:!0})}catch{t.focus()}t.scrollIntoView({block:"nearest",inline:"nearest"})}}padFocusDefault(t){if(this.current!==t)return;let e=this.padItems(t);if(e.length){if(e.includes(document.activeElement))return this.padFocus(document.activeElement);if(e.includes(this.navEl))return this.padFocus(this.navEl);this.padFocus(e.find(i=>i.classList.contains("primary")||i.classList.contains("on"))||e[0])}}navigate(t,e){if(e.back){t==="pause"?this.game.act("resume"):t!=="menu"&&(this.game.audio.play("click"),this.game.act("back"));return}let i=this.padItems(t);if(!i.length)return;let n=i.includes(document.activeElement)?document.activeElement:i.includes(this.navEl)?this.navEl:null;if(!n){this.padFocusDefault(t);return}if(e.ok){n.tagName==="BUTTON"&&n.click();return}if((e.left||e.right)&&n.type==="range"){let d=(+n.max-+n.min)/20;n.value=Et(+n.value+(e.right?d:-d),+n.min,+n.max),n.dispatchEvent(new Event("input",{bubbles:!0}));return}let r=e.left?-1:e.right?1:0,o=e.up?-1:e.down?1:0,a=n.getBoundingClientRect(),l=a.left+a.width/2,c=a.top+a.height/2,h=null,u=1/0;for(let d of i){if(d===n)continue;let f=d.getBoundingClientRect(),g=f.left+f.width/2-l,x=f.top+f.height/2-c,m=g*r+x*o,p=Math.abs(g*o)+Math.abs(x*r);if(m<=4)continue;let _=m+p*2.2;_<u&&(u=_,h=d)}h&&(this.padFocus(h),this.game.audio.play("tick",{gain:.35,rate:1.4}))}touchMode(t){document.body.classList.toggle("touch",t),pt("touch").classList.toggle("hidden",!t)}joy(t,e,i,n){let r=pt("joy");r.classList.toggle("hidden",!n),pt("joy-ghost").classList.toggle("hidden",n),n&&t&&(r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.firstElementChild.style.transform=`translate(${e*40}px, ${i*40}px)`)}menuFoot(){let t=ct.data,e=t.daily||{},i=this.game.race?this.game.race.featured():null;pt("menu-foot").innerHTML=`${i?`<div class="daily-line"><i>This week</i> ${i.name} \xB7 2\xD7 race rewards</div>`:""}<div class="daily-line">${e.streak>1?`<i>Day ${e.streak} streak</i> `:""}${Ji.label()}</div>Stunt points <b>${ne(t.points)}</b> &nbsp;\xB7&nbsp; Paints <b>${t.unlocked.length}/${Ai.length}</b>`}pauseStats(){let t=ct.data,e=t.stats,i=t.settings.units==="mph";pt("pause-stats").innerHTML=`
      <div>Stunt points<b>${ne(t.points)}</b></div>
      <div>Best combo<b>${ne(e.bestCombo)}</b></div>
      <div>Top speed<b>${Math.round(e.topSpeed*(i?2.23694:3.6))} ${i?"mph":"km/h"}</b></div>
      <div>Longest air<b>${e.longestAir.toFixed(1)} s</b></div>
      <div>Rings<b>${ne(e.rings)}</b></div>
      <div>Landing pads<b>${e.pads.length}/${this.game.world.pads.length}</b></div>
      <div>Pilot level<b>${zi(t.points).lv} \xB7 ${zi(t.points).title}</b></div>
      <div>Power cores<b>${(t.cores||[]).length}/${this.game.cores.total}</b></div>
      <div>Race golds<b>${Object.values(t.races||{}).filter(n=>n.medal==="gold").length}/${this.game.race.courses.length}</b></div>`}buildGarage(){let t=pt("g-strip"),e=ct.data;t.innerHTML="",this.gSel=this.gSel&&Ai.some(l=>l.id===this.gSel)?this.gSel:e.paint;for(let l of Ai){let c=!e.unlocked.includes(l.id),h=Re("button",`swatch${c?" locked":""}${l.id===this.gSel?" on":""}`,"<i></i>");h.style.setProperty("--c",l.color),h.setAttribute("aria-label",l.name),h.addEventListener("click",()=>{this.game.audio.play("click"),this.gSel=l.id,this.game.previewPaint(l.id),this.buildGarage()}),t.appendChild(h),l.id===this.gSel&&setTimeout(()=>h.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),0)}let i=Ai.find(l=>l.id===this.gSel),n=!e.unlocked.includes(i.id);pt("g-name").textContent=i.name;let r=pt("g-state");r.classList.toggle("locked",n),r.textContent=n&&i.cores?`Locked \xB7 collect all ${this.game.cores?this.game.cores.total:24} power cores (${this.game.cores?this.game.cores.got:0} so far)`:n?`Locked \xB7 ${ne(i.cost)} stunt points (${ne(Math.max(0,i.cost-e.points))} to go)`:i.id===e.paint?"Equipped":"Unlocked \xB7 tap done to equip";let o=zi(e.points);pt("g-points").innerHTML=`\u2605 ${ne(e.points)} stunt points \xB7 LV ${o.lv} ${o.title}`;let a=pt("g-thr");a.innerHTML='<span class="lab">Thrusters</span>';for(let l of cr){let c=o.lv<l.lv,h=(e.thruster||"ion")===l.id,u=Re("button",`${h?"on":""}${c?" locked":""}`,`<i></i>${c?`LV ${l.lv}`:l.name}`);u.style.setProperty("--c",`rgb(${l.edge.map(d=>Math.round(d*255)).join(",")})`),u.addEventListener("click",()=>{if(c){this.toast(`Reach pilot level ${l.lv}`,"bad",`${l.name} thrusters`,1600);return}this.game.audio.play("click"),e.thruster=l.id,ct.touch(),this.game.applyThruster(l.id),this.game.show.preview=1.6,this.buildGarage()}),a.appendChild(u)}}buildSettings(){let t=pt("settings-body"),e=ct.data.settings,i=this.game;t.innerHTML="";let n=_=>{let v=Re("div","set-group",`<h3>${_}</h3>`);return t.appendChild(v),v},r=(_,v,y,R=0,E=1)=>{let S=Re("div","set-row",`<span>${v}</span>`),A=Re("input");A.type="range",A.min=R,A.max=E,A.step=.01,A.value=e[y],A.addEventListener("input",()=>{e[y]=+A.value,i.applySettings(),ct.touch()}),S.appendChild(A),_.appendChild(S)},o=(_,v,y,R)=>{let E=Re("div","set-row",`<span>${v}</span>`),S=Re("div","seg");for(let[A,b]of R){let M=Re("button",e[y]===A?"on":"",b);M.addEventListener("click",()=>{e[y]=A,i.audio.play("click"),i.applySettings(),ct.touch(),this.buildSettings()}),S.appendChild(M)}E.appendChild(S),_.appendChild(E)},a=n("Audio"),l=i.audio.muted;l&&a.appendChild(Re("p","set-note","Sound is muted by the site settings."));{let _=Re("div","set-row"+(l?" locked":""),"<span>Sound</span>"),v=Re("div","seg");for(let[y,R]of[[!1,"On"],[!0,"Muted"]]){let E=Re("button",(l?y:!!e.mute===y)?"on":"",R);E.addEventListener("click",()=>{l||!!e.mute===y||i.toggleMute()}),v.appendChild(E)}_.appendChild(v),a.appendChild(_)}let c=Re("div",l||e.mute?"locked-group":"");a.appendChild(c),r(c,"Master volume","master"),r(c,"Music","music"),r(c,"Sound effects","sfx"),l&&c.querySelectorAll(".set-row").forEach(_=>_.classList.add("locked"));let h=n("Graphics");o(h,"Quality","quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]]),o(h,"Time of day","time",or.map(_=>[_,Ta[_].label])),o(h,"Weather","weather",[["auto","Auto"],["clear","Clear"],["rain","Rain"],["fog","Fog"]]);let u=n("Gameplay");o(u,"Cinematic take-off","cinematic",[[!0,"On"],[!1,"Off"]]),o(u,"Camera shake","shake",[[!0,"On"],[!1,"Off"]]),o(u,"Speed units","units",[["kmh","km/h"],["mph","mph"]]),r(u,"Look sensitivity","sens",.4,2);let d=n("Keyboard controls"),f=Re("div","keys");for(let[_,v]of Rd){let y=Re("div","key-row",`<span>${v}</span>`),R=Re("div","slots");for(let E=0;E<2;E++){let S=Re("button","",us(ct.data.keys[_][E]));S.addEventListener("click",()=>{S.textContent="Press\u2026",S.classList.add("listen"),i.input.capture=A=>{if(A!=="Escape"||_==="pause"){for(let b in ct.data.keys)ct.data.keys[b]=ct.data.keys[b].map(M=>M===A?null:M);ct.data.keys[_][E]=A}ct.touch(),this.buildSettings()}}),R.appendChild(S)}y.appendChild(R),f.appendChild(y)}d.appendChild(f);let g=Re("button","link-btn","Restore default keys");g.style.marginTop="10px",g.addEventListener("click",()=>{for(let _ in Wr)ct.data.keys[_]=Wr[_].slice();ct.touch(),this.buildSettings()}),d.appendChild(g);let x=n("Progress"),m=Re("div","set-row","<span>Stunt points and unlocked paints</span>"),p=Re("button","link-btn","Reset progress");p.addEventListener("click",()=>{p.dataset.sure?(i.resetProgress(),this.buildSettings()):(p.dataset.sure="1",p.textContent="Tap again to confirm")}),m.appendChild(p),x.appendChild(m)}buildHelp(){let t=e=>us(ct.data.keys[e][0]);pt("help-body").innerHTML=`<div class="help-grid">
      <div><h3>The idea</h3>
        <p><b>Free play.</b> Floor it down the runway, hit the launch ramp, and the roadster folds its wheels, lights its thrusters and takes off. Fly anywhere, land anywhere, drive again.</p>
        <p>Stunts fill a combo pot. Stay in control for a moment to <b>bank</b> it \u2014 crash and it is gone. Stunt points unlock new paint, and <b>Challenges</b> pay big bonuses for milestones.</p></div>
      <div><h3>Driving</h3><ul>
        <li><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> or arrows \u2014 drive</li>
        <li><kbd>Space</kbd> \u2014 boost</li>
        <li><kbd>Shift</kbd> \u2014 handbrake drift</li>
        <li><kbd>F</kbd> \u2014 take off anywhere</li>
        <li><kbd>R</kbd> reset \xB7 <kbd>C</kbd> look back \xB7 drag mouse to look around</li></ul></div>
      <div><h3>In the air</h3><ul>
        <li>Off a ramp: <kbd>W</kbd>/<kbd>S</kbd> flip, <kbd>A</kbd>/<kbd>D</kbd> spin, <kbd>Q</kbd>/<kbd>E</kbd> roll</li>
        <li><kbd>Space</kbd> mid-air \u2014 thrusters on, start flying</li>
        <li>Flying: <kbd>Space</kbd> climb, <kbd>Shift</kbd> descend, <kbd>W</kbd>/<kbd>S</kbd> speed, <kbd>A</kbd>/<kbd>D</kbd> turn</li>
        <li>Hold <kbd>Shift</kbd> near the ground to drop the wheels and land</li>
        <li>No landing on water: the car hovers \u2014 <kbd>W</kbd> to drive it to the shore, where it touches down by itself</li>
        <li><kbd>Q</kbd>/<kbd>E</kbd> barrel roll \xB7 <kbd>F</kbd> cut thrusters</li></ul></div>
      <div><h3>Controller</h3><ul>
        <li><kbd class="pad t">RT</kbd> gas \xB7 <kbd class="pad t">LT</kbd> brake \xB7 left stick steers</li>
        <li><kbd class="pad a">A</kbd> boost / climb \xB7 <kbd class="pad b">B</kbd> drift / descend</li>
        <li><kbd class="pad x">X</kbd> flight on/off \xB7 <kbd class="pad t">LB</kbd><kbd class="pad t">RB</kbd> barrel roll \xB7 <kbd class="pad y">Y</kbd> look back</li>
        <li>Right stick camera \xB7 <kbd class="pad t">\u2630</kbd> pause \xB7 <kbd class="pad t">\u29C9</kbd> photo \xB7 menus: D-pad + <kbd class="pad a">A</kbd> / <kbd class="pad b">B</kbd></li></ul></div>
      <div><h3>Touch</h3><ul>
        <li>Left thumb: stick steers, push up for gas, pull down to brake</li>
        <li><b>BOOST / UP</b>, <b>DRIFT / DOWN</b> and <b>FLY</b> buttons on the right</li>
        <li>Drag anywhere else to look around</li></ul></div>
      <div><h3>Races &amp; cores</h3><ul>
        <li><b>RACES</b> in the menu, or drive into a <b>gold beacon</b>: fly the gates, beat ACE, win gold</li>
        <li>Your best run comes back as a <b>ghost</b> \xB7 <kbd>R</kbd> / reset puts you back at the last gate</li>
        <li>24 <b>power cores</b> hide on rooftops, past ramps, under the bridge and in the clouds; every 6 unlock an upgrade</li>
        <li><b>Courier shift</b>: drive into the blue beam at the airfield, then land on each glowing rooftop pad before time runs out</li>
        <li><b>Interceptor chase</b>: drive into the flashing red/blue beam in the east plaza and shake off the drones</li>
        <li><b>Sky rush</b>: golden rings pop up in free roam, reach them before the timer ends \xB7 stunt points raise your <b>pilot level</b> and unlock thruster colours</li>
        <li><b>Stunt zones</b> (orange circles): 40 s of double points, earn up to three stars \xB7 one <b>featured race</b> a week pays 2\xD7</li></ul></div>
      <div><h3>Stunt points</h3><ul>
        <li><b>Rings</b> \u2014 fly a whole chain for a bonus</li>
        <li><b>Near misses</b> \u2014 thread towers, bridge cables and hangars</li>
        <li><b>Flips, spins, rolls</b> \u2014 land them on your wheels</li>
        <li><b>Landing pads</b> \u2014 touch down on the bullseye</li>
        <li><b>Drifts and skimming</b> low over the water</li></ul></div>
      <div><h3>Extras</h3><ul>
        <li><kbd>P</kbd> \u2014 photo mode: orbit, zoom, tilt, change the time of day and save the shot</li>
        <li><kbd>Esc</kbd> \u2014 pause, garage and settings</li>
        <li>Keys can be remapped in Settings; gamepads work too</li></ul></div>
    </div>`}slide(t,e,i){let n=pt("showcase");pt("sc-num").textContent=`0${t+1} / 0${e}`,pt("sc-title").textContent=i.title,pt("sc-text").textContent=i.text,pt("sc-dots").innerHTML=Array.from({length:e},(r,o)=>`<i class="${o===t?"on":""}"></i>`).join(""),n.classList.remove("in"),n.offsetWidth,n.classList.add("in")}photoTime(){pt("p-time").textContent=Ta[this.game.world.sky.name].label.toUpperCase(),pt("p-weather").textContent=sr[this.game.world.sky.wname].label.toUpperCase()}};var Qd=-400,ms=Qd+.18;function tf(){let s=new Jt,t=(x,m,p)=>new Lt({color:new it(x,m,p),fog:!1}),e=new lt(new Ii(42,64).rotateX(-Math.PI/2),new Br({color:658190,specular:3158586,shininess:70,fog:!1}));e.receiveShadow=!0;let i=new lt(new fe(4.3,4.5,.18,64),new Br({color:1711138,specular:5593183,shininess:90,fog:!1}));i.position.y=.09,i.receiveShadow=!0,s.userData.stage=i;let n=new lt(new fe(42,42,26,64,1,!0),new Lt({color:460811,side:Xe,fog:!1}));n.position.y=13;let r=new lt(new Ii(42,48).rotateX(Math.PI/2),new Lt({color:263431,fog:!1}));r.position.y=26,s.add(e,i,n,r);let o=(x,m,p,_)=>{let v=new lt(new He(x,m,6,96).rotateX(Math.PI/2),_);return v.position.y=p,s.add(v),v};o(4.42,.035,.19,t(2.6,2.4,2.1)),o(9,.03,.02,t(2.6,.22,.16)),o(16,.03,.02,t(.5,.5,.55)),o(8,.1,13,t(2.2,2.1,1.9)),o(15,.06,16,t(1.3,1.25,1.2));let a=new Te(.35,15,.12);for(let x=0;x<24;x++){let m=x/24*Math.PI*2,p=new lt(a,x%3===0?t(3.2,.3,.22):t(1.5,1.45,1.4));p.position.set(Math.sin(m)*40,8.5,Math.cos(m)*40),p.rotation.y=m,s.add(p)}let l=document.createElement("canvas");l.width=2048,l.height=384;let c=l.getContext("2d");c.fillStyle="#07080b",c.fillRect(0,0,2048,384),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff3e0",c.font='italic 700 250px "Barlow Condensed", "Arial Narrow", Arial, sans-serif',c.fillText("FLYING ROADSTER",1024,200),c.fillStyle="#e2202c",c.fillRect(250,340,1548,14);let h=new hi(l);h.colorSpace=ze,h.anisotropy=8;for(let x of[0,Math.PI]){let m=new lt(new Je(40,7.5),new Lt({map:h,fog:!1}));m.position.set(Math.sin(x)*-38,11,Math.cos(x)*-38),m.rotation.y=x,s.add(m)}for(let[x,m,p,_]of[[5,9,6,110],[-7,7,-4,85],[0,12,-9,60]]){let v=new Ks(16777215,_,45,2);v.position.set(x,m,p),s.add(v)}let u=document.createElement("canvas");u.width=u.height=128;let d=u.getContext("2d"),f=d.createRadialGradient(64,64,4,64,64,64);f.addColorStop(0,"rgba(0,0,0,0.85)"),f.addColorStop(.55,"rgba(0,0,0,0.45)"),f.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=f,d.fillRect(0,0,128,128);let g=new lt(new Je(1,1).rotateX(-Math.PI/2),new Lt({map:new hi(u),transparent:!0,depthWrite:!1,fog:!1}));return g.position.y=.185,g.renderOrder=1,s.userData.shadow=g,s.add(g),s.name="showroom",e.name="hallFloor",s.position.y=Qd,s}var ef=(s,t,e,i=.32)=>new Lt({color:new it(s,t,e),transparent:!0,opacity:i,blending:le,depthWrite:!1,side:ie,fog:!1}),tv=new fe(1,1,1,18,1,!0).translate(0,.5,0),nf=s=>`0:${s<10?"0":""}${Math.max(0,s).toFixed(1)}`.replace(/^0:(\d{2,})/,(t,e)=>e>=60?`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`:t),gs=[{id:"ramp",kb:"Follow the gates down the runway and hit the launch ramp",pad:"Hold RT, follow the gates and hit the launch ramp",touch:"Push the stick up, follow the gates, hit the ramp"},{id:"ring",kb:"Fly through a glowing ring",pad:"Fly through a glowing ring",touch:"Fly through a glowing ring"},{id:"land",kb:s=>`Hold ${s("shift")} near the ground to land`,pad:"Hold B near the ground to land",touch:"Hold DOWN near the ground to land"},{id:"race",kb:"Race: fly into a gold beacon or open RACES",pad:"Race: fly into a gold beacon or open RACES",touch:"Race: fly into a gold beacon"},{id:"core",kb:"Find a glowing power core (gold dots on the map)",pad:"Find a glowing power core (gold dots on the map)",touch:"Find a power core (gold dots on the map)"}],qa=class{constructor(t){this.game=t,this.group=new Jt,t.scene.add(this.group);let e=ct.data;if(e.onboard==null){let n=e.stats;e.onboard=0;let r={ramp:n.launches>0,ring:n.rings>0,land:n.pads.length>0||n.launches>0&&e.points>2e3,race:!!(e.races&&Object.keys(e.races).length),core:!!(e.cores&&e.cores.length)};for(;e.onboard<gs.length&&r[gs[e.onboard].id];)e.onboard++}this.buildCourier(),this.buildZones();let i=new lt(new ui(.42,1.25,4).rotateX(Math.PI/2),new Lt({color:new it(.6,2.4,3.2),fog:!1}));i.scale.set(1,.35,1),i.visible=!1,this.arrow=i,t.scene.add(i),this.job=null,this.zone=null,this.cool=0,this.time=0}get busy(){return!!(this.job||this.zone)}goalText(){let t=ct.data.onboard;if(t==null||t>=gs.length)return"";let e=gs[t],i=this.game.input,n=i.device==="pad"?"pad":i.isTouch?"touch":"kb",r=e[n];return typeof r=="function"?r(o=>us(ct.data.keys[o][0])):r}hit(t){let e=ct.data;if(e.onboard==null||e.onboard>=gs.length||gs[e.onboard].id!==t)return;e.onboard++;let i=this.game;i.stunts.award(200),i.audio.play("bank",{rate:1.2}),e.onboard>=gs.length?i.ui.toast("All starter goals done","big","+200 \xB7 the island is yours",2600):i.ui.toast("Goal complete +200","good",this.goalText(),2600),i.ui.objective(this.goalText()),ct.touch()}buildCourier(){let t=this.game.world;this.pads=t.pads.filter(i=>i.name!=="Plaza"),this.depot=t.pads.find(i=>i.name==="Proving Ground")||this.pads[0];let e=i=>{let n=new lt(tv,ef(...i));return this.group.add(n),n};this.depotBeam=e([.4,1.8,2.6]),this.depotBeam.position.set(this.depot.x,this.depot.y,this.depot.z),this.depotBeam.scale.set(this.depot.r*.55,60,this.depot.r*.55),this.dropBeam=e([.5,2.2,3.2]),this.dropBeam.visible=!1,this.dropRing=new lt(new He(1,.05,6,48).rotateX(Math.PI/2),new Lt({color:new it(.6,2.6,3.4),fog:!1})),this.dropRing.visible=!1,this.group.add(this.dropRing)}startCourier(){let t=this.game;t.race.active&&t.race.quit(!0),this.endZone(!0),this.job={n:0,earned:0,from:this.depot,to:null,t:0,mult:1},this.nextJob(),t.ui.actHud(!0,"COURIER SHIFT"),t.ui.toast("Courier shift","big","Land on the glowing pad before the clock runs out",2600),t.audio.play("bankBig",{rate:1.15})}nextJob(){let t=this.job,e=t.to||t.from,i=this.pads.filter(o=>o!==e);i.sort((o,a)=>Math.abs(Math.hypot(o.x-e.x,o.z-e.z)-700)-Math.abs(Math.hypot(a.x-e.x,a.z-e.z)-700));let n=i[Math.floor(Math.random()*Math.min(4,i.length))];t.from=e,t.to=n;let r=Math.hypot(n.x-e.x,n.z-e.z,(n.y-e.y)*1.5);t.limit=Math.round(r/48+20-Math.min(8,t.n)),t.t=t.limit,this.dropBeam.visible=this.dropRing.visible=!0,this.dropBeam.position.set(n.x,n.y,n.z),this.dropBeam.scale.set(n.r*.9,220,n.r*.9),this.dropRing.position.set(n.x,n.y+.3,n.z),this.dropRing.scale.setScalar(n.r)}endCourier(t){let e=this.job;if(!e)return;this.job=null,this.dropBeam.visible=this.dropRing.visible=!1,this.arrow.visible=!1,this.cool=6;let i=this.game;if(i.ui.actHud(!1),t)return;let n=ct.data.stats,r=e.n>(n.courierBest||0);n.courierBest=Math.max(n.courierBest||0,e.n),n.deliveries=(n.deliveries||0)+e.n,i.ui.toast(`Shift over \xB7 ${e.n} deliver${e.n===1?"y":"ies"}`,"big",`+${ne(e.earned)}${r&&e.n?" \xB7 new record":""}`,3200),i.audio.play(e.n?"bankBig":"thud"),i.stunts.checkGoals(),ct.touch()}buildZones(){let t=this.game.world,e={},i=[{id:"ramps",name:"Ramp Park",x:-1250,z:500,r:95,stars:[2e3,5e3,1e4]},{id:"plaza",name:"Plaza Jam",x:652,z:335,r:72,stars:[1500,4e3,8e3]}];this.zones=i.map(n=>{t.ground(n.x,500,n.z,e);let r=Math.max(e.h,0)+.3,o=new lt(new sn(n.r-1.2,n.r,96,1).rotateX(-Math.PI/2),ef(2.4,1,.3,.55));return o.position.set(n.x,r,n.z),this.group.add(o),{...n,y:r,ring:o}})}startZone(t){let e=this.game;this.zone={z:t,t:40,score:0},e.ui.actHud(!0,`STUNT ZONE \xB7 ${t.name}`),e.ui.toast("Stunt zone \xB7 double points","big",`${t.stars.map(i=>ne(i)).join(" / ")} for \u2605 \u2605\u2605 \u2605\u2605\u2605`,2600),e.audio.play("bankBig",{rate:1.3})}zoneBank(t){return this.zone?(this.zone.score+=t*2,2):1}endZone(t){let e=this.zone;if(!e)return;this.zone=null,this.cool=8;let i=this.game;if(i.stunts.bank(),i.ui.actHud(!1),t)return;let n=ct.data.zones=ct.data.zones||{},r=n[e.z.id]||0,o=e.z.stars.filter(c=>e.score>=c).length,a=e.z.stars.filter(c=>r>=c).length;e.score>r&&(n[e.z.id]=e.score),ct.data.stats.zone3=this.zones.filter(c=>(n[c.id]||0)>=c.stars[2]).length;let l=Math.max(0,o-a)*600;l&&i.stunts.award(l),i.ui.toast(`${"\u2605".repeat(o)||"No stars"} \xB7 ${ne(e.score)}`,"big",`${e.z.name}${e.score>r?" \xB7 new record":` \xB7 record ${ne(r)}`}${l?` \xB7 +${ne(l)}`:""}`,3400),i.audio.play(o?"unlock":"bank"),i.stunts.checkGoals(),ct.touch()}update(t){this.time+=t;let e=this.game,i=e.car;if(e.state!=="play")return;this.cool=Math.max(0,this.cool-t);let n=e.race.active||e.chase&&e.chase.active;if(this.job){if(n){this.endCourier(!0);return}let r=this.job,o=r.to;if(r.t-=t,i.mode==="drive"&&Math.hypot(i.pos.x-o.x,i.pos.z-o.z)<o.r+1.5&&Math.abs(i.pos.y-o.y)<2.5){r.n++;let a=Math.round((300+r.t*25)*r.mult);r.earned+=a,r.mult=Math.min(3,r.mult+.25),e.stunts.award(a),e.audio.play("unlock",{rate:1.1}),e.input.rumble(.5,180),e.fx.burst("confetti",o.x,o.y,o.z,0,0,0,30),e.stunts.daily&&e.stunts.daily("deliver",1),e.ui.toast(`Delivered to ${o.name}`,"good",`+${ne(a)} \xB7 next job \xD7${r.mult.toFixed(2)}`,2200),this.nextJob()}else r.t<=0&&this.endCourier()}else if(!n&&!this.zone&&this.cool<=0){let r=this.depot;Math.hypot(i.pos.x-r.x,i.pos.z-r.z)<r.r*.55+1.5&&Math.abs(i.pos.y-r.y)<6&&this.startCourier()}if(this.zone){let r=this.zone,o=r.z;r.t-=t;let a=Math.hypot(i.pos.x-o.x,i.pos.z-o.z)>o.r+25||i.pos.y-o.y>80;(r.t<=0||a||n)&&this.endZone(n)}else if(!this.job&&!n&&this.cool<=0){for(let r of this.zones)if(Math.hypot(i.pos.x-r.x,i.pos.z-r.z)<r.r&&i.pos.y-r.y<30){this.startZone(r);break}}}frame(){let t=this.game,e=t.car,i=performance.now()/1e3;this.depotBeam.visible=!this.job&&!t.race.active;for(let n of this.zones)n.ring.material.opacity=(this.zone&&this.zone.z===n?.9:.45)*(.8+Math.sin(i*3)*.2);if(this.job){let n=this.job,r=n.to;this.dropRing.scale.setScalar(r.r*(1+Math.sin(i*5)*.06)),this.arrow.visible=!0,this.arrow.position.set(e.pos.x,e.pos.y+2.6,e.pos.z),this.arrow.lookAt(r.x,r.y,r.z);let o=Math.round(Math.hypot(e.pos.x-r.x,e.pos.z-r.z));t.ui.actTick(nf(n.t),`${r.name} \xB7 ${o} m`,`${n.n} delivered \xB7 \xD7${n.mult.toFixed(2)}`,n.t<8?"p2":"p1")}else if(this.zone){let n=this.zone,r=n.z.stars.filter(o=>n.score+t.stunts.pot*t.stunts.mult*2>=o).length;t.ui.actTick(nf(n.t),`${ne(n.score)} pts \xB7 \xD72`,`${"\u2605".repeat(r)}${"\u2606".repeat(3-r)}`,"p1")}}quitAll(){this.endCourier(!0),this.endZone(!0)}};var $a=75,sf=[25,50,75],ev=10,dr=new I,Za=new I,rf={};function iv(){let s=new Jt,t=new lt(new qs(1,0).scale(1.5,.55,1.9),new Ne({color:1711396,metalness:.7,roughness:.35})),e=new lt(new He(1.9,.09,6,28).rotateX(Math.PI/2),new Lt({color:new it(.25,.3,.4)})),i=new lt(new Te(.5,.18,.3),new Lt({color:16711680})),n=new lt(new Te(.5,.18,.3),new Lt({color:17663}));i.position.set(-.4,.55,0),n.position.set(.4,.55,0);let r=new lt(new rn(.28,10,8),new Lt({color:new it(4,.4,.2)}));r.position.set(0,-.1,1.75);let o=new lt(new ui(2.6,9,14,1,!0).translate(0,-4.5,0),new Lt({color:new it(1.2,.25,.2),transparent:!0,opacity:.09,blending:le,depthWrite:!1,side:ie}));return s.add(t,e,i,n,r,o),t.castShadow=!0,s.userData={red:i,blue:n,ring:e,beam:o},s.visible=!1,s}var Ja=class{constructor(t){this.game=t,this.drones=Array.from({length:5},()=>({mesh:iv(),pos:new I,vel:new I,on:!1,seed:Math.random()*10}));for(let r of this.drones)t.scene.add(r.mesh);let e=t.world,i=e.pads.filter(r=>r.name==="Plaza").sort((r,o)=>o.x-r.x)[0]||e.pads[0];this.start0=new I(i.x,i.y,i.z);let n=new Lt({color:new it(2.8,.4,.4),transparent:!0,opacity:.3,blending:le,depthWrite:!1,side:ie,fog:!1});this.beacon=new lt(new fe(4.5,4.5,1,18,1,!0).translate(0,.5,0),n),this.beacon.position.copy(this.start0),this.beacon.scale.y=140,t.scene.add(this.beacon),this.active=!1,this.cool=0}start(){let t=this.game,e=t.car;t.race.active&&t.race.quit(!0),t.acts.quitAll(),this.active=!0,this.t=0,this.lock=0,this.n=0,this.beepT=0,this.addDrone(),this.addDrone(),t.ui.actHud(!0,"INTERCEPTOR CHASE"),t.ui.toast("Interceptors inbound","big",`Stay out of their lock for ${$a} s \xB7 they get faster`,2800),t.audio.play("ignite",{rate:.7}),t.input.rumble(.5,200),this.beacon.visible=!1}addDrone(){let t=this.drones.find(n=>!n.on);if(!t)return;let e=this.game.car,i=Math.random()*Math.PI*2;t.pos.set(e.pos.x+Math.cos(i)*160,e.pos.y+35,e.pos.z+Math.sin(i)*160),t.vel.set(0,0,0),t.on=!0,t.mesh.visible=!0,this.n++}end(t){if(!this.active)return;let e=this.game;this.active=!1,this.cool=8;for(let h of this.drones)h.on=!1,h.mesh.visible=!1;if(document.body.classList.remove("danger"),e.ui.actHud(!1),this.beacon.visible=!0,!t)return;let i=Math.min(this.t,$a),n=ct.data.stats,r=sf.filter(h=>i>=h).length,o=n.chaseBest||0,a=sf.filter(h=>o>=h).length;n.chaseBest=Math.max(o,+i.toFixed(1));let l=150+Math.round(i*8)+Math.max(0,r-a)*700;e.stunts.award(l),e.stunts.checkGoals(),e.stunts.daily&&e.stunts.daily("chase",i);let c=t==="escaped"?"Escaped!":"Busted";e.ui.toast(`${c} \xB7 ${"\u2605".repeat(r)||"no stars"}`,t==="escaped"?"big":"bad",`${i.toFixed(1)} s${i>o?" \xB7 new record":` \xB7 record ${o.toFixed(1)} s`} \xB7 +${ne(l)}`,3600),e.audio.play(t==="escaped"?"unlock":"crash2",{rate:t==="escaped"?1:.7}),e.input.rumble(.8,300),ct.touch()}update(t){let e=this.game,i=e.car;if(this.cool=Math.max(0,this.cool-t),!this.active){e.state==="play"&&this.cool<=0&&!e.race.active&&!e.acts.busy&&i.pos.distanceTo(this.start0)<7&&this.start();return}if(e.race.active||e.state==="menu"){this.end(null);return}if(this.t+=t,this.t>=$a){this.end("escaped");return}this.n<5&&this.t>12*(this.n-1)&&this.addDrone();let n=52+this.t*.5,r=e.world,o=1/0;for(let l of this.drones){if(!l.on)continue;let c=l.pos.distanceTo(i.pos);o=Math.min(o,c);let h=Et(c/80,0,1.4);dr.copy(i.pos).addScaledVector(i.vel,h),dr.x+=Math.sin(l.seed+this.t*.7)*Math.min(14,c*.15),dr.z+=Math.cos(l.seed*1.7+this.t*.6)*Math.min(14,c*.15),dr.y+=2.5,Za.subVectors(dr,l.pos);let u=Za.length()||1;Za.multiplyScalar(Math.min(n,u*2.2)/u),l.vel.lerp(Za,Et(t*1.7,0,1));for(let f of this.drones){if(f===l||!f.on)continue;let g=l.pos.distanceTo(f.pos);g<7&&l.vel.addScaledVector(dr.subVectors(l.pos,f.pos).normalize(),(7-g)*3*t*10)}l.pos.addScaledVector(l.vel,t),r.ground(l.pos.x,l.pos.y+300,l.pos.z,rf);let d=Math.max(rf.h,0)+2.5;l.pos.y<d&&(l.pos.y+=(d-l.pos.y)*Et(t*8,0,1),l.vel.y=Math.max(l.vel.y,0))}let a=o<ev;if(this.lock=Et(this.lock+(a?t/1.6:-t/2.4),0,1),this.lock>=1){this.end("busted");return}this.beepT-=t,this.lock>.05&&this.beepT<=0&&(this.beepT=.5-this.lock*.35,e.audio.play("tick",{rate:1.6+this.lock,gain:.7})),this.closest=o}frame(){let t=this.game,e=performance.now()/1e3;if(this.beacon.material.opacity=.22+Math.sin(e*6)*.1,this.beacon.material.color.setRGB(Math.sin(e*6)>0?2.8:.4,.4,Math.sin(e*6)>0?.4:2.8),!this.active)return;for(let n of this.drones){if(!n.on)continue;let r=n.mesh,o=r.userData;r.position.copy(n.pos);let a=Math.hypot(n.vel.x,n.vel.z);r.rotation.set(Et(a/80,0,.5),Math.atan2(n.vel.x,n.vel.z),0,"YXZ");let l=Math.sin(e*14+n.seed)>0;o.red.material.color.setRGB(l?5:.3,0,0),o.blue.material.color.setRGB(0,.1,l?.3:5),o.ring.rotation.y=e*9,o.beam.material.opacity=.06+this.lock*.25}document.body.classList.toggle("danger",this.lock>.15);let i=Math.max(0,$a-this.t);this.game.ui.actTick(`0:${i<10?"0":""}${i.toFixed(1)}`,`${this.drones.filter(n=>n.on).length} drones \xB7 ${Math.round(this.closest||0)} m`,this.lock>.02?`LOCK ${Math.round(this.lock*100)}%`:"CLEAR",this.lock>.02?"p2":"p1")}};var Ka={},ja=class{constructor(t){this.game=t;let e=new Jt;this.ring=new lt(new He(9,.45,10,48),new Lt({color:new it(3.4,2.4,.5),fog:!1})),this.beam=new lt(new fe(.6,.6,1,8,1,!0).translate(0,.5,0),new Lt({color:new it(2.4,1.7,.3),transparent:!0,opacity:.45,blending:le,depthWrite:!1,fog:!1})),this.beam.scale.y=300,e.add(this.ring,this.beam),e.visible=!1,this.group=e,t.scene.add(e);let i=new lt(new ui(.42,1.25,4).rotateX(Math.PI/2),new Lt({color:new it(3.4,2.4,.5),fog:!1}));i.scale.set(1,.35,1),i.visible=!1,this.arrow=i,t.scene.add(i),this.wait=55,this.target=null}get busy(){return!!this.target}spawn(){let t=this.game,e=t.car;for(let i=0;i<12;i++){let n=e.yaw+(Math.random()-.5)*1.8,r=280+Math.random()*240,o=e.pos.x+Math.sin(n)*r,a=e.pos.z+Math.cos(n)*r;if(Math.hypot(o,a)>2100)continue;t.world.ground(o,2e3,a,Ka);let l=Math.max(Ka.h,0)+22+Math.random()*45;this.target={p:new I(o,l,a),t:Math.round(12+r/45),yaw:n},this.group.position.copy(this.target.p),this.group.rotation.y=n,this.beam.position.y=-l+Math.max(Ka.h,0),this.beam.scale.y=l-Math.max(Ka.h,0)+200,this.group.visible=!0,t.ui.toast("Sky rush!","big",`Reach the golden ring in ${this.target.t} s`,2400),t.audio.play("ring",{rate:.7});return}this.wait=20}clear(){let t=!!this.target;this.target=null,this.group.visible=!1,this.arrow.visible=!1,t&&this.game.acts&&this.game.ui.objective(this.game.state==="play"?this.game.acts.goalText():"")}update(t){let e=this.game,i=e.car;if(e.state!=="play")return;let n=e.race.active||e.chase.active||e.acts.busy;if(!this.target){if(n||e.playTime<40)return;this.wait-=t,this.wait<=0&&(this.wait=60+Math.random()*45,this.spawn());return}if(n){this.clear();return}let r=this.target;if(r.t-=t,i.pos.distanceTo(r.p)<11){let o=500+Math.round(r.t*40),a=ct.data.stats;a.rushes=(a.rushes||0)+1,e.stunts.award(o),e.stunts.checkGoals(),e.stunts.daily&&e.stunts.daily("rush",1),e.ui.toast("Rush complete","good",`+${ne(o)} \xB7 ${r.t.toFixed(1)} s to spare`,2200),e.audio.play("unlock",{rate:1.2}),e.fx.burst("ring",r.p.x,r.p.y,r.p.z,i.vel.x*.3,i.vel.y*.3,i.vel.z*.3,40),e.input.rumble(.45,160),this.clear()}else r.t<=0&&(e.ui.toast("Rush missed","bad","",1400),this.clear())}frame(){if(!this.target)return;let t=this.game.car,e=performance.now()/1e3,i=this.target;this.ring.rotation.z=e*1.4,this.ring.scale.setScalar(1+Math.sin(e*5)*.05),this.arrow.visible=!0,this.arrow.position.set(t.pos.x,t.pos.y+3.2,t.pos.z),this.arrow.lookAt(i.p),this.game.ui.rushTick(`${Math.max(0,i.t).toFixed(1)} s \xB7 ${Math.round(t.pos.distanceTo(i.p))} m`)}};var Qa=[{title:"MEET THE ROADSTER",text:"All-electric, near silent and absurdly quick. One car, one island, no rules.",yaw:2.45,pitch:.11,dist:7.6,fly:0},{title:"HIT THE RAMP",text:"Floor it down the runway and take the launch ramp for a slow-motion lift-off.",yaw:.75,pitch:.16,dist:8.2,fly:0},{title:"WHEELS UP",text:"The wheels fold away, the cold-gas thrusters fire and the roadster simply flies.",yaw:3.95,pitch:.08,dist:8.6,fly:1},{title:"FLY ANYWHERE",text:"Thread the ring chains, skim the bay, slip under the bridge, land on a rooftop.",yaw:1.5,pitch:.3,dist:8.4,fly:1},{title:"STUNT FOR PAINT",text:"Flips, drifts, near misses and combos earn points that unlock 13 more colours.",yaw:5.3,pitch:.14,dist:7.8,fly:0},{title:"RACE THE ACE",text:"Six time trials through city, sea and sky. Beat the rival, chase your ghost, win gold.",yaw:.4,pitch:.1,dist:8,fly:1},{title:"HUNT THE CORES",text:"24 power cores hidden around the island unlock thruster upgrades and a gold finish.",yaw:4.4,pitch:.2,dist:8.4,fly:0},{title:"ESCAPE THE DRONES",text:"Interceptor chases, courier shifts, sky rushes and stunt zones: always something to chase.",yaw:5.9,pitch:.12,dist:8.2,fly:1},{title:"FRAME THE SHOT",text:"Photo mode with golden hour, clear day and night. Save it and show it off.",yaw:2.9,pitch:.42,dist:9,fly:0}],Ki=1/120,fr=()=>new Promise(s=>requestAnimationFrame(()=>s())),pr=new I,of=new I,Nh=class{constructor(){this.state="loading",this.returnTo="menu",this.acc=0,this.last=0,this.launch=null,this.cine=null,this.timeScale=1,this.liftFx=0,this.pend={fly:!1,boostPressed:!1},this.respawning=!1,this.playTime=0,this.hinted={},this.show={pos:new I(0,ms,0),quat:new ce,vel:new I,yaw:0,speed:0,mode:"show",fold:0,lift:0,thrust:0,hover:0,alt:0,groundY:ms,slide:-1,t:99},this.showCam={pos:new I(0,ms,0),yaw:0}}async boot(){let t=document.getElementById("game");this.audio=new ka,this.ui=new Ya(this),this.ui.loading(.08,"Charging the thrusters\u2026"),await fr(),ke.onRetry=n=>this.ui.loading(.08,n>1?`Connecting to CrazyGames\u2026 (retry ${n})`:"Connecting to CrazyGames\u2026"),await ke.init(),ke.loadingStart(),ct.load(),this.dailyBonus=Ji.start(),this.ui.buildHelp();try{await Promise.race([document.fonts.load('italic 700 40px "Barlow Condensed"'),new Promise(n=>setTimeout(n,1500))])}catch{}this.ui.loading(.2,"Raising the island\u2026"),await fr(),this.gfx=new ga(t),this.scene=new Vn,this.camera=new ri(60,innerWidth/innerHeight,.6,9e3),this.world=new Aa(this.scene,this.gfx.renderer);for(let n of $n)n.id==="chainAll"&&(n.n=this.world.chains.length,n.desc=`Complete all ${n.n} ring chains`),n.id==="padAll"&&(n.n=this.world.pads.length,n.desc=`Land on all ${n.n} landing pads`);this.ui.loading(.62,"Polishing the paint\u2026"),await fr(),this.model=new Ia,this.scene.add(this.model.root),this.hall=tf(),this.scene.add(this.hall),this.car=new Ua(this.world),this.rig=new za(this.camera,this.world),this.fx=new Fa(this.scene,this.model),this.input=new ha(t,ct.data.keys),this.stunts=new Ha(this),this.race=new Ga(this),this.cores=new Xa(this),this.acts=new qa(this),this.chase=new Ja(this),this.rush=new ja(this),this.rain=new ba(this.scene),this.applyThruster(ct.data.thruster||"ion");for(let n of $n)n.id==="coresAll"&&(n.n=this.cores.total,n.desc=`Collect all ${n.n} power cores`),n.id==="goldAll"&&(n.n=this.race.courses.length);this.minimap=new Va(document.getElementById("minimap"),this.world),this.minimap.extra=()=>({markers:this.race.active?[]:this.race.markers,cores:this.cores.pts.filter((n,r)=>!this.cores.has(r)),gate:this.race.active&&this.race.course?this.race.course.gates[this.race.idx].p:this.rush.target?this.rush.target.p:null,drones:this.chase.active?this.chase.drones.filter(n=>n.on).map(n=>n.pos):[]}),this.input.onTouchMode=n=>this.ui.touchMode(n),this.input.onDevice=n=>this.onDevice(n),this.input.onJoy=(n,r,o,a)=>this.ui.joy(n,r,o,a),this.input.bindButton(document.getElementById("t-boost"),"boost"),this.input.bindButton(document.getElementById("t-shift"),"shift"),this.input.bindButton(document.getElementById("t-fly"),"fly"),(ke.active&&ke.device?ke.device!=="desktop":matchMedia("(pointer: coarse)").matches&&("ontouchstart"in window||navigator.maxTouchPoints>0))&&(this.input.isTouch=!0,this.ui.touchMode(!0)),this.gfx.onTier=n=>this.model.setGlassQuality(n!=="low"&&!this.gfx.mobile),this.gfx.init(this.scene,this.camera,this.world),this.applySettings(!0),this.setPaint(ct.data.paint),this.rig.orbit.yaw=2.45,this.rig.orbit.pitch=.12,this.rig.orbit.dist=7.6,this.rig.orbit.floor=ms+.25,this.ui.loading(.85,"Warming up the shaders\u2026"),await fr(),this.syncModel(0),this.rig.snap(this.car),this.rig.update(1/60,this.car,null,{}),this.world.update(0,this.camera,this.car.pos);try{let n=this.gfx.renderer;n.compileAsync&&n.extensions.has("KHR_parallel_shader_compile")?await n.compileAsync(this.scene,this.camera):n.compile(this.scene,this.camera)}catch{}this.gfx.render(),await fr(),this.gfx.render(),this.gfx.benchmark(),this.updateShow(0,!1);try{this.gfx.renderer.compile(this.scene,this.camera)}catch{}this.gfx.render(),this.ui.loading(1,"Ready for take-off"),await fr(),ke.onMute=n=>{this.audio.setMuted(n),this.syncMute()},this.audio.setMuted(ke.muted),this.syncMute(),document.getElementById("btn-mute").addEventListener("click",()=>this.toggleMute());let i=()=>this.audio.unlock();addEventListener("pointerdown",i),addEventListener("keydown",i),addEventListener("touchend",i),document.addEventListener("visibilitychange",()=>{document.hidden?(this.audio.suspend(!0),ct.flush()):this.audio.suspend(!1)}),addEventListener("pagehide",()=>ct.flush()),addEventListener("resize",()=>this.gfx.resize(!0)),ke.loadingStop(),this.ui.loadingDone(),this.setState("menu"),this.last=performance.now(),requestAnimationFrame(n=>this.frame(n))}setState(t){let e=this.state;if(this.state=t,this.ui.show(t==="play"?null:t),t==="play"?ke.gameplayStart():ke.gameplayStop(),this.acts&&this.ui.objective(t==="play"?this.acts.goalText():""),t==="play"){let i=document.activeElement;i&&i!==document.body&&i.blur&&i.blur()}if(t==="menu"||t==="garage"?this.inHall=!0:(t==="play"||t==="pause"||t==="photo")&&(this.inHall=!1),this.rig.orbit.floor=this.inHall?ms+.25:null,this.world.sky.setStudio(!!this.inHall),this.fx&&this.fx.reset(),t==="menu"&&(this.show.slide=-1,this.show.t=99),t==="menu"||t==="garage"){let i=this.rig.orbit;i.roll=0,i.panY=0,i.fov=40,t==="garage"?(i.dist=6.6,i.pitch=.2,i.panX=0):(i.dist=7.6,i.pitch=.11,i.panX=this.camera.aspect>1?2.1:0,e==="loading"&&(i.yaw=2.45))}t==="pause"&&e==="garage"&&(this.syncModel(0),this.rig.snap(this.car),this.rig.update(1/60,this.car,null,{})),t!=="play"&&(this.ui.cinematic(!1),this.ui.hint(null)),t!=="play"&&t!=="photo"&&ct.flush()}act(t){switch(t){case"play":this.audio.unlock(),(this.car.mode!=="drive"||this.car.overWater)&&this.car.reset(Be.x,Be.z,Be.yaw),this.rig.snap(this.car),this.fx.reset(),this.setState("play"),this.firstHints(),this.payDailyBonus();break;case"resume":this.setState("play");break;case"pause":this.state==="play"&&(this.endCinematic(),this.setState("pause"));break;case"garage":this.returnTo=this.state,this.setState("garage");break;case"settings":this.returnTo=this.state,this.setState("settings");break;case"help":this.returnTo=this.state,this.setState("help");break;case"challenges":this.returnTo=this.state,this.setState("challenges");break;case"races":this.returnTo=this.state,this.setState("races");break;case"quitrace":this.race.quit(),this.setState("play");break;case"retry":this.lastResult&&this.race.start(this.lastResult.course.id);break;case"nextrace":this.lastResult&&this.race.start(this.lastResult.next.id);break;case"freeroam":this.setState("play");break;case"chase":{this.race.quit(!0),this.acts.quitAll();let e=this.chase.start0;this.car.reset(e.x-40,e.z,Math.PI/2),this.rig.snap(this.car),this.fx.reset(),this.setState("play"),this.chase.start();break}case"courier":{this.race.quit(!0);let e=this.acts.depot;this.car.reset(e.x-30,e.z,Math.PI/2),this.rig.snap(this.car),this.fx.reset(),this.setState("play"),this.acts.startCourier();break}case"photo":if(this.state==="play"||this.state==="pause"){this.endCinematic();let e=this.rig.orbit;e.yaw=Math.atan2(this.camera.position.x-this.car.pos.x,this.camera.position.z-this.car.pos.z)-this.car.yaw,e.pitch=.16,e.dist=8,e.roll=0,e.fov=42,e.panX=0,e.panY=0,document.getElementById("p-fov").value=42,document.getElementById("p-roll").value=0,document.getElementById("p-pan").value=0,this.setState("photo")}break;case"menu":this.race.quit(!0),this.acts.quitAll(),this.chase.end(null),this.rush.clear(),this.stunts.bank(),this.car.reset(Be.x,Be.z,Be.yaw),this.syncModel(0),this.setState("menu");break;case"respawn":this.race.quit(!0),this.acts.quitAll(),this.chase.end(null),this.rush.clear(),this.stunts.fail(),this.car.reset(Be.x,Be.z,Be.yaw),this.rig.snap(this.car),this.fx.reset(),this.setState("play");break;case"back":if(this.state==="garage"){let e=this.ui.gSel;e&&ct.data.unlocked.includes(e)&&(ct.data.paint=e,ct.touch()),this.setPaint(ct.data.paint),this.ui.gSel=null}this.setState(this.state==="photo"||this.state==="results"?"play":this.returnTo==="pause"?"pause":"menu");break;default:}}applySettings(t){let e=ct.data.settings;this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),(t||e.quality!==this.gfx.setting)&&this.gfx.setQuality(e.quality),(e.time!==this.world.sky.name||t)&&this.world.sky.setTime(e.time,!!t),this.rig.sens=e.sens,this.applyWeather(),this.audio.setUserMute(e.mute),this.ui&&this.syncMute()}applyWeather(){let t=ct.data.settings.weather||"auto";this.world.sky.setWeather(t==="auto"?Dd():t)}cycleWeather(){let t=["clear","rain","fog"],e=ct.data.settings,i=this.world.sky.wname;e.weather=t[(t.indexOf(i)+1)%t.length],this.applyWeather(),this.ui.photoTime(),ct.touch()}applyThruster(t){let e=cr.find(i=>i.id===t)||cr[0];this.thruster=e;for(let i of[this.fx.rearMat,this.fx.liftMat])i.uniforms.uCore.value.setRGB(...e.core),i.uniforms.uEdge.value.setRGB(...e.edge);this.model.jetMat.color.setRGB(e.edge[0]*3,e.edge[1]*3,e.edge[2]*3),this.model.thrustTint=e.edge}onLevelUp(t){let e=zi(ct.data.points),i=cr.find(n=>n.lv===t);this.ui.toast(`Pilot level ${t} \xB7 ${e.title}`,"big",i?`New thruster colour \xB7 ${i.name} (garage)`:"Keep flying for the next rank",3200),this.audio.play("unlock",{rate:.9}),this.input.rumble(.6,240),this.state==="play"&&this.fx.burst("confetti",this.car.pos.x,this.car.pos.y,this.car.pos.z,0,0,0,30)}toggleMute(){if(ke.muted){this.ui.toast("Sound is muted by the site","","",1600);return}let t=ct.data.settings;t.mute=!t.mute,this.audio.setUserMute(t.mute),t.mute||this.audio.play("click"),ct.touch(),this.syncMute(),this.state==="settings"&&this.ui.buildSettings()}syncMute(){document.body.classList.toggle("muted",ke.muted||!!ct.data.settings.mute),document.body.classList.toggle("platform-muted",!!ke.muted)}cycleTime(){let t=ct.data.settings;t.time=or[(or.indexOf(t.time)+1)%or.length],this.world.sky.setTime(t.time,!1),this.ui.photoTime(),ct.touch()}setPaint(t){let e=Ai.find(i=>i.id===t)||Ai[0];this.model.setPaint(e)}previewPaint(t){this.setPaint(t)}saveData(){return ct.data}dailyStart(){return Ji.start()}payDailyBonus(){if(!this.dailyBonus)return;let t=this.dailyBonus,e=Ji.state.streak;this.dailyBonus=0,Ji.markPaid(),setTimeout(()=>{this.ui.toast(e>1?`Day ${e} streak`:"Welcome back","big",`Daily bonus +${t.toLocaleString("en-US")} \xB7 ${Ji.goal.text}`,4200),this.audio.play("bankBig"),this.input.rumble(.5,220),this.stunts.award(t)},1400)}showResults(t){this.lastResult=t,this.setState("results"),this.ui.buildResults(t)}onDailyDone(){this.ui.toast("Daily goal complete","big",`+${Oa.toLocaleString("en-US")} \xB7 new goal tomorrow`,3600),this.audio.play("unlock",{rate:1.06}),this.input.rumble(.6,260),this.fx.burst("confetti",this.car.pos.x,this.car.pos.y,this.car.pos.z,0,0,0,34),this.stunts.award(Oa)}onUnlock(t){this.input.rumble(.6,220),this.ui.toast(`New paint \xB7 ${t.name}`,"big","Open the garage to equip it",3600),this.audio.play("unlock"),this.fx.burst("confetti",this.car.pos.x,this.car.pos.y,this.car.pos.z,0,0,0,40),ke.happytime()}resetProgress(){ct.reset(),this.setPaint(ct.data.paint),this.ui.last={}}photoSliders(t,e,i){let n=this.rig.orbit;n.fov=t,n.roll=e*Math.PI/180,n.panY=i/10}takePhoto(){document.body.classList.add("photo-clean"),this.audio.play("shutter");let t=this.gfx.snapshot(),e=t.getContext("2d"),i=t.width,n=t.height,r=Math.max(12,n/46),o=e.createRadialGradient(i/2,n*.46,n*.45,i/2,n*.46,Math.hypot(i,n)*.62);o.addColorStop(0,"rgba(10,4,8,0)"),o.addColorStop(1,"rgba(10,4,8,0.32)"),e.fillStyle=o,e.fillRect(0,0,i,n),e.font=`italic 700 ${r*1.5}px "Barlow Condensed", Arial, sans-serif`,e.textAlign="right",e.textBaseline="alphabetic",e.fillStyle="rgba(255,255,255,0.92)",e.shadowColor="rgba(0,0,0,0.5)",e.shadowBlur=r*.5,e.fillText("FLYING ROADSTER",i-r*1.2,n-r*1.1),this.ui.flash(),t.toBlob(async a=>{if(document.body.classList.remove("photo-clean"),document.getElementById("p-hide").textContent="HIDE UI",!a)return;let l=new File([a],"flying-roadster.png",{type:"image/png"});try{if(this.input.isTouch&&navigator.canShare&&navigator.canShare({files:[l]})){await navigator.share({files:[l],title:"Flying Roadster"});return}}catch{}let c=document.createElement("a");c.href=URL.createObjectURL(a),c.download=`flying-roadster-${Date.now()}.png`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(c.href),4e3)},"image/png")}firstHints(){this.hinted.start||(this.hinted.start=!0,this.showHint("start",1e4))}hintMarkup(t){let e=this.input.device==="pad"?"pad":this.input.isTouch?"touch":"kb",i=a=>`<kbd>${us(ct.data.keys[a][0])}</kbd>`,n=(a,l="t")=>`<kbd class="pad ${l}">${a}</kbd>`,r=(...a)=>a.map(l=>`<span>${l}</span>`).join("");return({start:{kb:r(`${i("forward")}Accelerate`,`${i("left")}${i("right")}Steer`,`${i("boost")}Boost`,"<b>Hit the ramp at full speed</b>"),pad:r(`${n("RT")}Accelerate`,`${n("LS")}Steer`,`${n("A","a")}Boost`,"<b>Hit the ramp at full speed</b>"),touch:r("Push the stick <b>up</b> for gas","<b>BOOST</b> down the runway","Hit the <b>ramp</b>")},fly:{kb:r(`${i("boost")}Climb`,`${i("shift")}Descend &amp; land`,`${i("rollL")}${i("rollR")}Roll`,"Fly through the <b>rings</b>"),pad:r(`${n("A","a")}Climb`,`${n("B","b")}Descend &amp; land`,`${n("LB")}${n("RB")}Roll`,"Fly through the <b>rings</b>"),touch:r("<b>UP</b> climb","<b>DOWN</b> descend &amp; land","Fly through the <b>rings</b>")},land:{kb:r(`${i("fly")}Take off again anywhere`),pad:r(`${n("X","x")}Take off again anywhere`),touch:r("Tap <b>FLY</b> to take off anywhere")},water:{kb:r("<b>Water hover</b> \u2014 no landing on water",`${i("forward")}Drive to the shore`,`${i("boost")}Climb`),pad:r("<b>Water hover</b> \u2014 no landing on water",`${n("RT")}Drive to the shore`,`${n("A","a")}Climb`),touch:r("<b>Water hover</b> \u2014 no landing on water","Stick <b>up</b> to drive to the shore","<b>UP</b> to climb")}}[t]||{})[e]||""}showHint(t,e=7e3){this.hintKind=t,this.hintUntil=performance.now()+e,this.ui.hint(this.hintMarkup(t),e)}onDevice(t){this.acts&&this.ui.objective(this.state==="play"?this.acts.goalText():""),document.body.classList.toggle("pad",t==="pad"),t==="pad"&&document.body.classList.contains("touch")&&this.ui.touchMode(!1),t==="touch"&&this.input.isTouch&&this.ui.touchMode(!0);let e=(this.hintUntil||0)-performance.now();this.hintKind&&e>300&&this.state==="play"&&this.ui.hint(this.hintMarkup(this.hintKind),e),t==="pad"&&this.state!=="play"&&this.state!=="loading"&&this.ui.padFocusDefault(this.state)}handle(t){let e=this.car,i=this.fx,n=this.audio,r=e.pos,o=ct.data.settings.shake?1:0;switch(this.stunts.onEvent(t),t.type){case"launch":this.acts.hit("ramp"),e.foldTarget=1,e.launching=!0,n.play("fold",{rate:.7}),n.play("whoosh2",{rate:.55,gain:.8}),this.launch={t:0},this.liftFx=Math.max(this.liftFx,.35),ct.data.settings.cinematic&&!this.race.active&&(this.cine={t:0,dur:2.8},this.rig.startCinematic(e,2.8),this.ui.cinematic(!0));break;case"engage":{of.set(-Math.sin(e.yaw),.15,-Math.cos(e.yaw)),pr.set(0,.6,-2.3).applyQuaternion(e.quat).add(r),i.shockwave(pr,of,t.fromRamp?this.cine?7:12:7),i.burst("ignite",pr.x,pr.y,pr.z,e.vel.x*.5,e.vel.y*.5,e.vel.z*.5,t.fromRamp?34:18),n.play("ignite",{gain:t.fromRamp?1:.7}),t.fromRamp||n.play("fold"),this.rig.addShake(.5*o),t.fromRamp&&(this.liftFx=1.25,this.rig.punch=1,n.play("whoosh",{rate:.8,gain:.9}),this.ui.flash(),this.cine?this.ui.cineTitle():this.ui.toast("Lift-off","big","Wheels up \xB7 thrusters on",1800)),t.wasGround&&i.burst("dust",r.x,r.y,r.z,0,0,0,14),this.hinted.fly||(this.hinted.fly=!0,setTimeout(()=>{this.state==="play"&&this.showHint("fly",9e3)},t.fromRamp?2600:600));break}case"disengage":n.play("unfold");break;case"waterHover":{let a=this.playTime;if(a-(this.waterHint||-99)<8)break;this.waterHint=a,this.showHint("water",6e3);break}case"land":n.play("land",{gain:Et(.4+t.impact/20,.4,1)}),t.fromFlight&&n.play("unfold",{gain:.6}),i.burst("dust",r.x,r.y,r.z,e.vel.x,0,e.vel.z,t.fromFlight?10:Et(Math.round(t.impact),6,20)),this.rig.addShake(Et(t.impact/28,.1,.7)*o),this.input.rumble(Et(.2+t.impact/30,.2,.7),90),t.fromFlight&&this.acts.hit("land"),t.fromFlight&&!this.hinted.land&&(this.hinted.land=!0,this.showHint("land",6e3)),this.launch=null;break;case"thump":t.impact>5&&(n.play("thud",{gain:Et(t.impact/22,.25,.9),vary:.2}),this.rig.addShake(Et(t.impact/50,0,.4)*o));break;case"crash":n.play("crash",{gain:Et(t.impact/26,.5,1),vary:.15}),n.play("crash2",{gain:Et(t.impact/30,.4,.9),rate:.8,vary:.2}),i.burst("spark",t.x??r.x,t.y??r.y+.5,t.z??r.z,e.vel.x,2,e.vel.z,22),this.rig.addShake(.9*o),this.input.rumble(Et(t.impact/14,.5,1),200),this.launch=null,e.launching=!1,this.endCinematic();break;case"scrape":n.play("scrape",{gain:Et(t.impact/9,.3,.9),vary:.3}),i.burst("spark",t.x,t.y,t.z,e.vel.x,1,e.vel.z,8),this.rig.addShake(.25*o);break;case"near":case"under":n.play("whoosh",{rate:.55,vary:.2});break;case"barrel":n.play("whoosh2",{rate:.5});break;case"jump":t.speed>30&&n.play("whoosh",{gain:.5,rate:.42});break;case"edge":this.ui.toast("Turning back to the island","","",1800);break;case"splash":if(this.respawning)break;this.respawning=!0,n.play("splash"),i.burst("splash",r.x,.2,r.z,e.vel.x,0,e.vel.z,36),this.stunts.fail(),this.endCinematic(),this.launch=null,this.ui.toast("Splashdown","bad","Back to dry land",1600),setTimeout(()=>this.ui.fade(!0),250),setTimeout(()=>{this.race.active?this.race.respawn():this.car.respawn(),this.rig.snap(this.car),this.fx.reset(),this.syncModel(0),this.ui.fade(!1),this.respawning=!1},640);break;default:}}tick(t){let e=this.car;if(e.step(Ki,t),this.launch&&(this.launch.t+=Ki,e.mode!=="air"?this.launch=null:this.launch.t>=.34&&(e.engageFlight(!0),this.launch=null)),e.events.length){let i=e.events.splice(0);for(let n of i)this.handle(n)}this.stunts.update(Ki,e),this.race.update(Ki),this.acts.update(Ki),this.chase.update(Ki),this.rush.update(Ki)}debugAdvance(t,e={}){let i=Object.assign({steer:0,throttle:0,boost:!1,shift:!1,roll:0,fly:!1,boostPressed:!1,look:!1},e);for(let n=Math.round(t/Ki);n>0;n--)this.tick(i),i.fly=i.boostPressed=!1;this.syncModel(Ki)}endCinematic(){this.cine&&(this.cine=null,this.rig.cine=null,this.timeScale=1,this.ui.cinematic(!1))}syncModel(t){let e=this.car,i=this.model;i.root.position.copy(e.pos),i.root.quaternion.copy(e.quat);let n=e.mode==="fly"?Math.sin(this.world.time*2.1)*.05*(1-Et(e.speed/30,0,1)):0,r=e.mode==="drive"?Et(e.yawRate*e.speed*.0024,-.06,.06):0,o=e.mode==="drive"?e.boosting?-.022:e.braking?.02:0:0;i.body.rotation.z=bt(i.body.rotation.z,r,1-Math.exp(-8*t)),i.body.rotation.x=bt(i.body.rotation.x,o,1-Math.exp(-8*t)),i.body.position.y=n;let a=Math.sin(e.yaw),l=Math.cos(e.yaw),c=e.vel.x*a+e.vel.z*l;i.pose(e.fold,e.steer*bt(.5,.12,Et(e.speed/60,0,1)),c*t/.35,e.lift),i.setLights(e.braking?1:0,this.world.sky.v.lamps>1.2?1:this.world.sky.v.lamps*.5)}updateShow(t,e,i){let n=this.show,r=this.rig.orbit,o=this.model;n.t+=t,!e&&n.t>4.6&&(n.t=0,n.slide=(n.slide+1)%Qa.length,this.ui.slide(n.slide,Qa.length,Qa[n.slide]));let a=e?{fly:0}:Qa[Math.max(0,n.slide)];if(!e){r.yaw=Xn(r.yaw,a.yaw,1.6,t)+t*.05,r.pitch=te(r.pitch,a.pitch,1.6,t);let h=this.camera.aspect<1;r.dist=te(r.dist,a.dist*(h?1.18:1),1.6,t),r.panY=te(r.panY,h?.75:0,3,t)}n.fold=n.override!=null?n.override:Et(n.fold+(a.fly?1:-1)*t/.7,0,1),n.lift=te(n.lift,a.fly?.4:0,3,t),n.preview=Math.max(0,(n.preview||0)-t),n.thrust=te(n.thrust,a.fly?.3:n.preview>0?.85:0,n.preview>0?8:3,t),n.hover=te(n.hover,a.fly?.85:0,2.2,t),n.yaw+=t*(e?.12:.22),n.pos.y=ms+n.hover+Math.sin(this.world.time*2)*.04*n.hover,n.quat.setFromAxisAngle(pr.set(0,1,0),n.yaw),o.root.position.copy(n.pos),o.root.quaternion.copy(n.quat);let l=this.hall.userData.shadow,c=1+n.hover*.5;l.rotation.y=n.yaw,l.scale.set(2.5*c,1,5.6*c),l.material.opacity=1-n.hover*.55,o.body.rotation.set(Math.sin(this.world.time*1.3)*.02*n.hover,0,0),o.body.position.y=0,o.pose(n.fold,0,0,n.lift),o.setLights(0,1),this.rig.updateOrbit(t,this.showCam,e?i:null,0),this.world.update(t,this.camera,n.pos),this.fx.update(t,n,this.camera,this.gfx.h)}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.min((t-this.last)/1e3,.1);this.last=t,this.manual||this.step(e)}step(t,e){let i=this.input.poll(this.car.mode==="fly");e&&Object.assign(this.input.state,e),i.nav&&this.state!=="play"&&this.state!=="loading"&&this.ui.navigate(this.state,i.nav);let n=this.input.takeDrag(),r=this.car,o=this.input.state,a=0;if(this.state==="play"?i.pause?this.act("pause"):i.photo?this.act("photo"):i.reset&&!this.respawning&&(this.stunts.fail(),this.race.active?this.race.respawn():r.respawn(),this.rig.snap(r),this.fx.reset()):i.pause?this.state==="pause"?this.act("resume"):["photo","garage","settings","help","challenges","races","results"].includes(this.state)&&this.act("back"):this.state==="photo"&&i.photo&&this.act("back"),this.state==="play"){if(this.gfx.adapt(t),this.playTime+=t,this.cine){let h=this.cine;h.t+=t;let u=h.t/h.dur;this.timeScale=u<.07?bt(1,.17,u/.07):u<.74?.17:bt(.17,1,qt(.74,1,u)),u>=1&&this.endCinematic()}a=t*this.timeScale,o.fly&&(this.pend.fly=!0),o.boostPressed&&(this.pend.boostPressed=!0),this.acc+=a;let c=0;for(;this.acc>=Ki&&c<14;)o.fly=this.pend.fly,o.boostPressed=this.pend.boostPressed,this.pend.fly=this.pend.boostPressed=!1,this.respawning&&(o.fly=!1,o.boostPressed=!1),this.tick(o),this.acc-=Ki,c++;c===14&&(this.acc=0),o.fly=o.boostPressed=!1,this.syncModel(a),this.rig.update(t,r,n,{lookBack:o.look,realDt:t}),r.waterHover&&o.shift&&r.speed<4&&this.handle({type:"waterHover"}),this.world.guideFocus=r.pos,this.guideDim=te(this.guideDim||0,r.mode==="fly"||r.alt>30?1:0,2,t),this.world.guideDim=this.guideDim,this.world.update(a,this.camera,r.pos),this.race.frame(t),this.cores.update(t),this.acts.frame(),this.chase.frame(),this.rush.frame(),this.world.guide.passed>=0&&(this.audio.play("whoosh2",{rate:1.1+this.world.guide.passed*.06,gain:.55}),this.audio.play("tick",{rate:.8+this.world.guide.passed*.1,gain:.6})),this.liftFx=Math.max(0,(this.liftFx||0)-t*1.5),this.gfx.radial=Math.min(1,this.liftFx),this.fx.update(a,r,this.camera,this.gfx.h),this.ui.hud(r,this.stunts),this.minimap.draw(r),this.hinted.start&&!this.hinted.startDone&&(r.speed>28||r.mode!=="drive")&&(this.hinted.startDone=!0,this.hintKind=null,this.ui.hint(null))}else this.state==="menu"||this.state==="garage"?(this.world.guideFocus=null,this.gfx.radial=0,this.updateShow(t,this.state==="garage",n)):this.state==="photo"?(this.rig.updateOrbit(t,r,n,0),this.world.update(0,this.camera,r.pos),this.world.sky.update(t,this.camera,r.pos)):this.world.update(0,this.camera,r.pos);let l=this.world.sky;this.weatherT=(this.weatherT||0)+t,this.weatherT>60&&(this.weatherT=0,ct.data.settings.weather==="auto"&&this.applyWeather()),this.rain.update(t,this.camera,l.studio?0:l.weather.rain,l.studio),this.audio.rain=this.state==="play"?this.rain.amount:0,this.audio.update(t,r,this.state==="play",this.timeScale),this.gfx.render()}},af=new Nh;try{(/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)||/[?&]debug\b/.test(location.search))&&!ke.platform&&(window.__game=af)}catch{}af.boot().catch(s=>{console.error(s);let t=document.getElementById("load-tip");if(!t)return;let e=String(s&&(s.message||s)||"unknown error"),i=/webgl|context/i.test(e)||!window.WebGLRenderingContext;t.textContent=i?`Could not start: WebGL is not available (${e}). Try enabling hardware acceleration or another browser.`:`Could not start: ${e}`});})();
